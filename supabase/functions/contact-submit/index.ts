import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const allowedOrigins = new Set([
  "https://www.meridiandigital.co.za",
  "https://meridiandigital.co.za",
  "http://127.0.0.1:5173",
  "http://localhost:5173",
  "http://127.0.0.1:8080",
  "http://localhost:8080",
]);

function corsHeaders(origin: string | null) {
  return {
    "Access-Control-Allow-Origin":
      origin && allowedOrigins.has(origin) ? origin : "https://www.meridiandigital.co.za",
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    Vary: "Origin",
  };
}

function json(body: unknown, status: number, headers: Record<string, string>) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...headers, "Content-Type": "application/json; charset=utf-8" },
  });
}

function value(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function escapeHtml(value: string) {
  return value.replace(
    /[&<>"]/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
      })[character] ?? character,
  );
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

Deno.serve(async (request) => {
  const origin = request.headers.get("Origin");
  const headers = corsHeaders(origin);

  if (request.method === "OPTIONS") {
    return new Response("ok", { headers });
  }

  if (request.method !== "POST") {
    return json({ ok: false, error: "Method not allowed" }, 405, headers);
  }

  if (origin && !allowedOrigins.has(origin)) {
    return json({ ok: false, error: "Origin is not allowed" }, 403, headers);
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid request" }, 400, headers);
  }

  const name = value(body.name, 160);
  const business = value(body.business, 200);
  const website = value(body.website, 2048);
  const contact = value(body.contact, 320);
  const message = value(body.message, 4000);
  const honeypot = value(body._hp, 200);
  const loadedAt = Number(body._loadedAt);

  // Silently accept obvious automated submissions without storing them.
  if (
    honeypot ||
    (Number.isFinite(loadedAt) && Date.now() - loadedAt >= 0 && Date.now() - loadedAt < 1000)
  ) {
    return json({ ok: true }, 200, headers);
  }

  if (!name || !business || !contact) {
    return json({ ok: false, error: "Missing required fields" }, 400, headers);
  }

  const projectUrl = Deno.env.get("SUPABASE_URL") ?? "";
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
  if (!projectUrl || !serviceRoleKey) {
    console.error("Supabase service credentials are missing");
    return json({ ok: false, error: "Unable to save submission" }, 500, headers);
  }

  const supabase = createClient(projectUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const { error: insertError } = await supabase.from("contact_submissions").insert({
    name,
    business,
    website: website || null,
    contact,
    message: message || null,
    source_url: request.headers.get("referer") || null,
  });

  if (insertError) {
    console.error("Unable to save contact submission", insertError);
    return json({ ok: false, error: "Unable to save submission" }, 500, headers);
  }

  const resendApiKey = Deno.env.get("RESEND_API_KEY");
  const toEmail = Deno.env.get("CONTACT_TO_EMAIL");
  const fromEmail =
    Deno.env.get("CONTACT_FROM_EMAIL") ?? "Meridian Digital <onboarding@resend.dev>";
  if (resendApiKey && toEmail) {
    const requestLabel = body.requestType === "quote" ? "Project quote" : "Visibility Audit";
    const html = [
      `<h2>New ${requestLabel} request</h2>`,
      `<p><strong>Name:</strong> ${escapeHtml(name)}</p>`,
      `<p><strong>Business:</strong> ${escapeHtml(business)}</p>`,
      `<p><strong>Website / Facebook page:</strong> ${escapeHtml(website) || "(none given)"}</p>`,
      `<p><strong>Phone or email:</strong> ${escapeHtml(contact)}</p>`,
      `<p><strong>Message:</strong><br>${escapeHtml(message).replace(/\n/g, "<br>") || "(none given)"}</p>`,
    ].join("\n");

    try {
      const email = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          ...(isEmail(contact) ? { reply_to: contact } : {}),
          subject: `${requestLabel} request from ${business}`,
          html,
        }),
      });
      if (!email.ok) console.error("Unable to send notification", await email.text());
    } catch (error) {
      console.error("Unable to send notification", error);
    }
  }

  return json({ ok: true }, 200, headers);
});
