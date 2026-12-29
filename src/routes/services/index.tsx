import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import {
  AUDIT_LABEL,
  SERVICES,
  STEPS,
  SITE_URL,
  buildBreadcrumbJsonLd,
} from "../../lib/site-content";

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
]);

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Web Design, E-commerce & Search Services in KZN | Meridian Digital" },
      {
        name: "description",
        content:
          "Explore web design, e-commerce, SEO, Google Business Profile management and AI search services in KwaZulu-Natal.",
      },
      { property: "og:title", content: "Services | Meridian Digital" },
      {
        property: "og:description",
        content:
          "Website design, online stores and search visibility for KwaZulu-Natal businesses.",
      },
      { property: "og:url", content: `${SITE_URL}/services` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/services` }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(breadcrumbJsonLd) }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <section className="service-catalogue">
        <div className="studio-width">
          <h1>Our services</h1>
          <ul className="service-options">
            {SERVICES.map((service) => (
              <li key={service.to}>
                <h2>
                  <Link to={service.to}>
                    {service.title}
                    <ArrowUpRight aria-hidden="true" size={21} />
                  </Link>
                </h2>
                <p>{service.body}</p>
                <Link
                  className="cost-link"
                  to="/pricing"
                  hash={service.pricing}
                  aria-label={`What it costs for ${service.title}`}
                >
                  What it costs <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section id="process" className="service-process">
        <div className="studio-width">
          <h2>From first search to first sale</h2>
          <ol>
            {STEPS.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
          <Link to="/contact" search={{ service: "audit" }} className="btn-gold btn-gold-hover">
            {AUDIT_LABEL}
          </Link>
        </div>
      </section>
    </>
  );
}
