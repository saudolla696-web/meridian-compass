import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { submitContactForm } from "../../lib/supabase";
import { projectTypes, type Interest, type Project } from "../../lib/enquiries";

export function ContactForm({ interest = "advice" }: { interest?: Interest }) {
  const audit = interest === "audit";
  const dubai = interest === "dubai";
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const loadedAt = useRef(0);
  useEffect(() => {
    loadedAt.current = Date.now();
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const data = new FormData(event.currentTarget);
    const read = (field: string) => String(data.get(field) ?? "").trim();
    const subject = audit
      ? "Visibility Audit"
      : (dubai ? "Dubai quote (AED)" : "Project quote") +
        " — " +
        projectTypes[read("service") as Project];
    setStatus("sending");
    try {
      const result = await submitContactForm({
        name: read("name"),
        business: read("business"),
        website: read("website"),
        contact: read("contact"),
        message: [subject, read("message")].filter(Boolean).join("\n"),
        requestType: audit ? "audit" : "quote",
        _hp: read("_hp"),
        _loadedAt: String(loadedAt.current),
      });
      setStatus(result.ok ? "ok" : "err");
    } catch {
      setStatus("err");
    }
  }

  if (status === "ok") {
    return (
      <div role="status" className="surface-panel p-7 text-ivory">
        <CheckCircle2 className="mb-4 text-cyan-200" aria-hidden="true" />
        <strong>{audit ? "Audit request received." : "Quote request received."}</strong>
        <p className="mt-3 leading-relaxed">
          {audit
            ? "We’ll contact you about your Visibility Audit within two business days."
            : "Saud will review your brief and contact you to confirm the scope and costs."}
        </p>
      </div>
    );
  }

  return (
    <form
      method="post"
      className="surface-panel enquiry-form"
      onSubmit={onSubmit}
      data-enquiry={interest}
      aria-label={audit ? "Request an audit" : "Request a quote"}
    >
      <div className="sr-only" aria-hidden="true">
        <label>
          Leave empty
          <input type="text" name="_hp" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {!audit && (
        <label>
          What do you need?
          <select name="service" defaultValue={dubai ? "advice" : interest}>
            {Object.entries(projectTypes).map(([key, label]) => (
              <option value={key} key={key}>
                {label}
              </option>
            ))}
          </select>
        </label>
      )}
      <div className="enquiry-pair">
        <label>
          Your name
          <input name="name" autoComplete="name" required pattern=".*\S.*" maxLength={160} />
        </label>
        <label>
          Business name
          <input
            name="business"
            autoComplete="organization"
            required
            pattern=".*\S.*"
            maxLength={200}
          />
        </label>
      </div>
      <label>
        Phone or email
        <input name="contact" required pattern=".*\S.*" maxLength={320} autoCapitalize="none" />
      </label>
      {audit && (
        <label>
          Website or Facebook page <span>(optional)</span>
          <input
            name="website"
            inputMode="url"
            autoCapitalize="none"
            maxLength={2048}
            placeholder="yourbusiness.co.za"
          />
        </label>
      )}
      <label>
        {audit ? "Where are you losing customers?" : "What would you like to achieve?"}{" "}
        <span>(optional)</span>
        <textarea
          name="message"
          rows={3}
          maxLength={3500}
          placeholder={
            audit
              ? "We get website visits but very few calls."
              : "Tell us about your project, timeline or current site."
          }
        />
      </label>
      <p className="text-sm leading-relaxed text-slate-muted">
        We’ll use your details to respond to your enquiry.{" "}
        <Link to="/privacy" className="underline underline-offset-4">
          Privacy policy
        </Link>
      </p>
      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-gold btn-gold-hover w-full disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : audit ? "Request my audit" : "Request my quote"}{" "}
        <ArrowUpRight size={17} aria-hidden="true" />
      </button>
      {status === "err" && (
        <p role="alert" className="text-amber-200 text-sm">
          We couldn’t send your request. Try again or{" "}
          <a className="underline" href="mailto:saud@meridiandigital.co.za">
            email Saud
          </a>
          .
        </p>
      )}
    </form>
  );
}
