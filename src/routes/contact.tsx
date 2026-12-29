import { createFileRoute, Link, useLocation } from "@tanstack/react-router";
import { parseInterest, type Interest } from "../lib/enquiries";
import { ContactForm } from "../components/site/ContactForm";
import { SITE_URL, buildBreadcrumbJsonLd } from "../lib/site-content";

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact" },
]);

export const Route = createFileRoute("/contact")({
  validateSearch: (search): { service?: Interest } => ({ service: parseInterest(search.service) }),
  head: () => ({
    meta: [
      { title: "Get a Website Quote or Visibility Audit | Meridian Digital" },
      {
        name: "description",
        content:
          "Talk to Saud about your website, online store or SEO. Request a quote or book a R1,500 Visibility Audit, credited toward your first month on a monthly plan.",
      },
      { property: "og:title", content: "Request a Quote or Audit | Meridian Digital" },
      {
        property: "og:description",
        content:
          "Get a project quote or book a R1,500 audit of your website and search visibility.",
      },
      { property: "og:url", content: `${SITE_URL}/contact` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/contact` }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(breadcrumbJsonLd) }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { service } = Route.useSearch();
  const legacyAudit = useLocation({ select: (location) => location.hash === "audit" });
  const interest = service ?? (legacyAudit ? "audit" : "advice");
  const audit = interest === "audit";
  const dubai = interest === "dubai";
  const whatsapp =
    "https://wa.me/27658839408?text=" +
    encodeURIComponent(
      audit
        ? "Hi Saud, I’d like to book a Visibility Audit."
        : dubai
          ? "Hi Saud, I’d like a quote in AED for a Dubai project."
          : "Hi Saud, I’d like a project quote.",
    );
  return (
    <section className="contact-section">
      <div className="studio-width project-layout">
        <div className="project-intro">
          <p className="studio-label">
            {audit ? "Existing website" : dubai ? "Dubai · Prices in AED" : "Project enquiry"}
          </p>
          <h1>
            {audit
              ? "Book a Visibility Audit"
              : dubai
                ? "Request a Dubai quote"
                : "Get a project quote"}
          </h1>
          <p>
            {audit
              ? "For R1,500 once-off, we review your website, local search and AI visibility. You get a prioritised list of fixes. The audit is credited toward your first month on a monthly plan."
              : dubai
                ? "Tell Saud what you need, which languages you use and when you want to launch. You’ll receive a proposal in AED."
                : "Tell us what you want to build. Saud will recommend a package and explain the costs before you commit."}
          </p>
          <div className="direct-links">
            <a href={whatsapp} target="_blank" rel="noopener noreferrer">
              WhatsApp Saud ↗
            </a>
            <a href="mailto:saud@meridiandigital.co.za">Email Saud directly</a>
            <a href="tel:+27658839408">{dubai ? "+27 65 883 9408" : "065 883 9408"}</a>
          </div>
        </div>
        <ContactForm key={interest} interest={interest} />
        {!dubai && (
          <div className="other-enquiry">
            {audit ? (
              <>
                <h2>Planning a new project?</h2>
                <Link to="/contact" search={{}} className="studio-link">
                  Request a project quote →
                </Link>
              </>
            ) : (
              <>
                <h2>Need a review of your current site?</h2>
                <p>
                  For R1,500 once-off, we’ll identify issues with your website and search
                  visibility. The audit is credited toward your first month on a monthly plan.
                </p>
                <Link to="/contact" search={{ service: "audit" }} className="studio-link">
                  Book a Visibility Audit →
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
