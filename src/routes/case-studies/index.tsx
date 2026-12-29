import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "../../components/site/Reveal";
import { AmbientBackdrop } from "../../components/site/AmbientBackdrop";
import { BrowserCard } from "../../components/site/BrowserCard";
import { CASE_STUDIES, SITE_URL, buildBreadcrumbJsonLd } from "../../lib/site-content";

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Case Studies", path: "/case-studies" },
]);

export const Route = createFileRoute("/case-studies/")({
  head: () => ({
    meta: [
      { title: "Web Design & SEO Case Studies | Meridian Digital" },
      {
        name: "description",
        content:
          "See how Meridian Digital builds trust, visibility and conversion paths for South African businesses — including real KZN client work.",
      },
      { property: "og:title", content: "Case Studies | Meridian Digital" },
      {
        property: "og:description",
        content:
          "Explore Meridian Digital’s website builds for Interceptor Rapid Response and Ghost Portuguese Inspired.",
      },
      { property: "og:url", content: `${SITE_URL}/case-studies` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/case-studies` }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(breadcrumbJsonLd) }],
  }),
  component: CaseStudiesIndex,
});

function CaseStudiesIndex() {
  return (
    <section className="relative isolate py-28 px-6 overflow-hidden">
      <AmbientBackdrop />
      <div className="relative max-w-6xl mx-auto">
        <Reveal>
          <div className="text-center mb-16">
            <div className="label-eyebrow mb-4">Case Studies</div>
            <h1 className="font-serif text-ivory text-4xl md:text-5xl max-w-3xl mx-auto leading-tight">
              From a first visit to an enquiry
            </h1>
          </div>
        </Reveal>
        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-6">
          {CASE_STUDIES.map((p, i) => (
            <div key={p.id} className="min-w-0">
              <BrowserCard p={p} i={i} />
            </div>
          ))}
        </div>
        <div className="mt-14 text-center">
          <h2 className="mb-6 font-serif text-3xl text-ivory">
            Ready to put your own work on display?
          </h2>
          <Link
            to="/contact"
            search={{ service: "web-design" }}
            className="btn-gold btn-gold-hover"
          >
            Plan my website
          </Link>
        </div>
      </div>
    </section>
  );
}
