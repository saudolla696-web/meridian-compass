import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "../../components/site/Reveal";
import {
  AUDIT_LABEL,
  POSITIONING,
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
      { title: "Web Design, SEO & AEO Services in KZN | Meridian Digital" },
      {
        name: "description",
        content:
          "Choose a website, SEO, Google Business Profile or AEO service built to earn trust, improve visibility and generate enquiries in KZN.",
      },
      { property: "og:title", content: "Services | Meridian Digital" },
      {
        property: "og:description",
        content: POSITIONING,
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
      <section className="px-5 pb-16 pt-28 sm:px-6 md:pb-24 md:pt-36">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <h1 className="font-serif text-4xl leading-tight text-ivory md:text-6xl">
                Web design and search services
              </h1>
              <p className="mt-5 leading-relaxed text-ivory/75">{POSITIONING}</p>
            </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {SERVICES.map((service) => (
              <Link
                key={service.to}
                to={service.to}
                className="block border border-white/10 bg-[#0c1a30] p-6 transition-colors hover:border-gold/50 md:p-8"
              >
                <h2 className="font-serif text-3xl text-ivory">{service.title}</h2>
                <p className="mt-3 max-w-md leading-relaxed text-ivory/75">{service.body}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section id="process" className="bg-[#060D18] px-5 py-16 sm:px-6 md:py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-8 text-center font-serif text-4xl text-ivory">How it works</h2>
          <ol className="grid gap-6 md:grid-cols-3">
            {STEPS.map((step) => (
              <li key={step.title} className="bg-[#0c1a30] p-6">
                <h3 className="font-serif text-3xl text-ivory">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-ivory/75">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="px-5 py-16 text-center md:py-24">
        <h2 className="mb-6 font-serif text-4xl text-ivory">Find the right starting point</h2>
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link to="/contact" className="btn-gold btn-gold-hover">
            {AUDIT_LABEL}
          </Link>
          <Link to="/pricing" className="btn-ghost-gold">
            See pricing
          </Link>
        </div>
      </section>
    </>
  );
}
