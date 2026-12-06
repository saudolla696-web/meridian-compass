import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "../components/site/Reveal";
import { ContactForm } from "../components/site/ContactForm";
import { SITE_URL, buildBreadcrumbJsonLd } from "../lib/site-content";

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact" },
]);

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Book a Website Visibility Audit in KZN | Meridian Digital" },
      {
        name: "description",
        content:
          "Get clear answers on your website, Google Maps and AI visibility. Book a R1,500 Visibility Audit, credited toward your first month.",
      },
      { property: "og:title", content: "Book a Visibility Audit | Meridian Digital" },
      {
        property: "og:description",
        content: "An honest R1,500 audit of your website, local search and AI visibility.",
      },
      { property: "og:url", content: `${SITE_URL}/contact` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/contact` }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(breadcrumbJsonLd) }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <section className="py-28 px-6">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-24">
        <Reveal>
          <div>
            <div className="label-eyebrow mb-4">Visibility Audit</div>
            <h1 className="font-serif text-ivory text-4xl md:text-5xl mb-6 leading-tight">
              Book a Visibility Audit
            </h1>
            <p className="text-ivory/70 leading-relaxed font-light text-[1.02rem] max-w-md mb-5">
              For R1,500 once-off, we check your existing site’s technical health, local search
              presence and AI visibility. If you proceed with a monthly plan, the audit is credited
              toward your first month.
            </p>
            <p className="text-ivory/70 leading-relaxed font-light text-[1.02rem] max-w-md">
              We’ll tell you plainly what is working, what needs attention, and whether your site
              needs rebuilding before we recommend a plan.
            </p>
            <p className="mt-5 max-w-md text-sm font-light leading-relaxed text-slate-muted">
              Meridian Digital is run by{" "}
              <Link to="/about" className="text-gold hover:text-gold-soft transition-colors">
                Saud Zeyn Olla
              </Link>{" "}
              in Durban, KwaZulu-Natal. For general questions, email{" "}
              <a
                href="mailto:info@meridiandigital.co.za"
                className="text-gold hover:text-gold-soft transition-colors"
              >
                info@meridiandigital.co.za
              </a>
              .
            </p>
            <div className="mt-7 grid gap-2 sm:flex sm:flex-wrap sm:gap-3 lg:mt-10">
              <a href="tel:+27658839408" className="btn-ghost-gold">
                065 883 9408
              </a>
              <a href="mailto:saud@meridiandigital.co.za" className="btn-ghost-gold">
                Email Saud directly
              </a>
              <a
                href="https://wa.me/27658839408"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-gold"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </Reveal>
        <div>
          <ContactForm />
          <p className="text-slate-muted text-sm mt-6 text-center">
            Prefer to talk? Call or WhatsApp{" "}
            <a
              href="https://wa.me/27658839408"
              className="text-gold hover:text-gold-soft transition-colors"
            >
              065 883 9408
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
