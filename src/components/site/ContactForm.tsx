import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { submitContactForm } from "../../lib/supabase";
import { Reveal } from "./Reveal";

function Field({
  label,
  name,
  required,
  placeholder,
}: {
  label: string;
  name: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-base font-medium text-ivory/90">
        {label}
      </label>
      <input
        id={name}
        name={name}
        autoComplete={name === "name" ? "name" : name === "business" ? "organization" : undefined}
        inputMode={name === "website" ? "url" : undefined}
        required={required}
        placeholder={placeholder}
        type="text"
        className="min-h-11 w-full bg-[#0A1628] border border-white/20 px-4 py-3 text-ivory text-base focus:border-gold transition-colors placeholder:text-slate-muted"
      />
    </div>
  );
}

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const loadedAt = useRef<string>(String(Date.now()));
  useEffect(() => {
    loadedAt.current = String(Date.now());
  }, []);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: String(fd.get("name") || ""),
      business: String(fd.get("business") || ""),
      website: String(fd.get("website") || ""),
      contact: String(fd.get("contact") || ""),
      message: String(fd.get("message") || ""),
      _hp: String(fd.get("_hp") || ""),
      _loadedAt: loadedAt.current,
    };
    setStatus("sending");
    try {
      const result = await submitContactForm(payload);
      if (result.ok) {
        setStatus("ok");
        form.reset();
      } else setStatus("err");
    } catch {
      setStatus("err");
    }
  };

  return (
    <Reveal delay={0.1}>
      <form
        onSubmit={onSubmit}
        className="bg-[#0c1a30] border border-white/10 p-5 sm:p-8 md:p-10 space-y-5"
      >
        {/* honeypot - off-screen, not display:none */}
        <div
          style={{
            position: "absolute",
            left: "-9999px",
            top: "auto",
            width: 1,
            height: 1,
            overflow: "hidden",
          }}
          aria-hidden
        >
          <label>
            Leave empty
            <input type="text" name="_hp" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <Field label="Your name" name="name" required />
        <Field label="Business name" name="business" required />
        <Field
          label="Website or Facebook page URL"
          name="website"
          placeholder="Leave blank if you don't have one — that's fine"
        />
        <Field label="Phone or email" name="contact" required />
        <div>
          <label htmlFor="message" className="mb-2 block text-base font-medium text-ivory/90">
            What would you like to improve?
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            className="w-full resize-y bg-[#0A1628] border border-white/20 px-4 py-3 text-ivory text-base focus:border-gold transition-colors"
          />
        </div>
        <p className="text-sm leading-relaxed text-slate-muted">
          By submitting this form you agree that Meridian Digital may use your details to reply to
          your enquiry. See our{" "}
          <Link
            to="/privacy"
            className="text-gold hover:text-gold-soft underline underline-offset-2 transition-colors"
          >
            Privacy Policy
          </Link>
          .
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="btn-gold btn-gold-hover w-full disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Book My Visibility Audit"}
        </button>
        {status === "ok" && (
          <p role="status" className="text-teal text-sm">
            Got it. We’ll be in touch about your Visibility Audit within 2 business days. If you
            gave us a phone number, it'll arrive on WhatsApp.
          </p>
        )}
        {status === "err" && (
          <p role="alert" className="text-amber text-sm">
            We couldn’t send your request. Please try again,{" "}
            <a className="underline underline-offset-4" href="mailto:saud@meridiandigital.co.za">
              email Saud
            </a>{" "}
            or{" "}
            <a className="underline underline-offset-4" href="https://wa.me/27658839408">
              message us on WhatsApp
            </a>
            .
          </p>
        )}
      </form>
    </Reveal>
  );
}
