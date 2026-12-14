import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "../components/site/Reveal";
import { SITE_URL, buildBreadcrumbJsonLd } from "../lib/site-content";

const title = "Service Areas in KwaZulu-Natal | Meridian Digital";
const description =
  "Find web design and search services for businesses in Durban, Pietermaritzburg, Umhlanga, Pinetown and Ballito.";
const url = `${SITE_URL}/service-areas`;

const areas = [
  { label: "Durban", to: "/web-design-durban" },
  { label: "Pietermaritzburg", to: "/web-design-pietermaritzburg" },
  { label: "Umhlanga", to: "/web-design-umhlanga" },
  { label: "Pinetown", to: "/web-design-pinetown" },
  { label: "Ballito", to: "/web-design-ballito" },
] as const;

export const Route = createFileRoute("/service-areas")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Service Areas", path: "/service-areas" },
          ]),
        ),
      },
    ],
  }),
  component: ServiceAreasPage,
});

function ServiceAreasPage() {
  return (
    <section className="px-6 pb-20 pt-32 text-center">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <h1 className="font-serif text-4xl leading-tight text-ivory md:text-6xl">
            Service areas
          </h1>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-ivory/80">
            We build websites and improve search visibility for KwaZulu-Natal businesses. Choose
            your area to see how we can help.
          </p>
          <nav
            aria-label="Choose your service area"
            className="mx-auto mt-7 grid max-w-xl gap-2 sm:grid-cols-2"
          >
            {areas.map(({ label, to }) => (
              <Link
                key={to}
                to={to}
                className="flex min-h-12 items-center justify-between gap-3 border border-gold/35 bg-navy-deep/35 px-4 py-3 text-left text-base font-semibold text-gold-soft transition-colors hover:border-gold hover:bg-navy-deep/70 sm:text-sm"
              >
                {label}
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </nav>
        </Reveal>
      </div>
    </section>
  );
}
