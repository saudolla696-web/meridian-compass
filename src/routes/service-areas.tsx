import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "../components/site/Reveal";
import { SITE_URL, buildBreadcrumbJsonLd } from "../lib/site-content";

const title = "Web Design in KwaZulu-Natal and Dubai | Meridian Digital";
const description =
  "Find web design and search services for businesses in Durban, Pietermaritzburg, Umhlanga, Pinetown, Ballito and Dubai.";
const url = `${SITE_URL}/service-areas`;

const areas = [
  { label: "Durban", to: "/web-design-durban" },
  { label: "Pietermaritzburg", to: "/web-design-pietermaritzburg" },
  { label: "Umhlanga", to: "/web-design-umhlanga" },
  { label: "Pinetown", to: "/web-design-pinetown" },
  { label: "Ballito", to: "/web-design-ballito" },
  { label: "Dubai", to: "/dubai" },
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
            Web design in KwaZulu-Natal and Dubai
          </h1>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-ivory/80">
            Choose your location to see how we help local customers find your business and get in
            touch.
          </p>
          <nav
            aria-label="Choose your service area"
            className="mx-auto mt-7 grid max-w-xl gap-2 sm:grid-cols-2"
          >
            {areas.map(({ label, to }) => (
              <Link
                key={to}
                to={to}
                className="flex min-h-12 items-center justify-between gap-3 surface-panel px-4 py-3 text-left text-base font-semibold text-gold-soft sm:text-sm"
              >
                {label}
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </nav>
        </Reveal>
        <div className="mt-14 text-center">
          <h2 className="mb-6 font-serif text-3xl text-ivory">
            Based elsewhere? We also work remotely across South Africa.
          </h2>
          <Link
            to="/contact"
            search={{ service: "web-design" }}
            className="btn-gold btn-gold-hover"
          >
            Get a quote
          </Link>
        </div>
      </div>
    </section>
  );
}
