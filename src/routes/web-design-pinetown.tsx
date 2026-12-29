import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "../components/site/Reveal";
import { AuditCta } from "../components/site/AuditCta";
import { FaqAccordion, buildFaqJsonLd } from "../components/site/FaqAccordion";
import { SITE_URL, buildBreadcrumbJsonLd } from "../lib/site-content";

const FAQS = [
  {
    q: "Is Pinetown mainly an industrial area, or does this apply to retail and services too?",
    a: "Both — Pinetown's industrial base drives a lot of the local economy, but the area also has a strong retail, trades, and professional-services presence built around serving that industrial workforce and the surrounding suburbs.",
  },
  {
    q: "Do you serve businesses in Westmead and New Germany specifically?",
    a: "Yes — they're effectively part of the same market as Pinetown, and we build your content and Google Business Profile to reflect the specific industrial nodes and suburbs you actually serve.",
  },
  {
    q: "We're a supplier to other businesses, not the public — does SEO still matter?",
    a: "Yes, though the approach shifts — B2B searches tend to be more specific (product, service, or trade terms) and less about consumer trust signals, but showing up for those specific searches and having a credible, informative site still directly affects whether a buyer picks up the phone.",
  },
  {
    q: "Can you help us compete with bigger businesses that have more marketing budget?",
    a: "A smaller business can improve its visibility with a fast site, accurate listings and useful service pages.",
  },
];

export const Route = createFileRoute("/web-design-pinetown")({
  head: () => ({
    meta: [
      { title: "Web Design Pinetown Built for Calls & Leads | Meridian" },
      {
        name: "description",
        content:
          "Fast, professional websites for Pinetown trades, manufacturers and SMEs. Earn trust online and turn local searches into calls.",
      },
      { property: "og:title", content: "Web Design in Pinetown | Meridian Digital" },
      {
        property: "og:description",
        content: "Websites built for Pinetown's trades, manufacturing, and SME market.",
      },
      { property: "og:url", content: `${SITE_URL}/web-design-pinetown` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/web-design-pinetown` }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(buildFaqJsonLd(FAQS)) },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Web Design Pinetown", path: "/web-design-pinetown" },
          ]),
        ),
      },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <section className="py-28 px-6">
        <div className="detail-layout">
          <Reveal>
            <div className="label-eyebrow mb-4">Pinetown</div>
            <h1 className="font-serif text-ivory text-4xl md:text-5xl mb-6 leading-tight">
              Web design for Pinetown businesses
            </h1>
            <p className="text-ivory/75 leading-relaxed text-lg">
              Spend less time chasing missing details. We build sites for trades, suppliers and
              manufacturers that show specifications and collect the job size, location and timeline
              you need to quote.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/pricing" hash="website-packages" className="btn-gold btn-gold-hover">
                Compare website packages
              </Link>
            </div>
          </Reveal>

          <div className="space-y-5">
            <Reveal delay={0.1}>
              <div className="surface-panel p-6 md:p-8">
                <h2 className="font-serif text-ivory text-2xl md:text-3xl mb-4">
                  Websites for trades, suppliers and manufacturers
                </h2>
                <p className="text-ivory/70 leading-relaxed font-light">
                  Put services, capabilities and the areas you cover where buyers can find them
                  quickly.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="surface-panel p-6 md:p-8">
                <h2 className="font-serif text-ivory text-2xl md:text-3xl mb-4">
                  Make quoting easier
                </h2>
                <p className="text-ivory/70 leading-relaxed font-light">
                  Show the information you need for a quote, such as the job type, materials,
                  quantities or site location.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="surface-panel p-6 md:p-8">
                <h2 className="font-serif text-ivory text-2xl md:text-3xl mb-4">
                  Describe your service area
                </h2>
                <p className="text-ivory/70 leading-relaxed font-light">
                  List the suburbs and industrial areas you genuinely serve, with a phone number or
                  form that reaches the right person.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="surface-panel p-6 md:p-8">
                <h2 className="font-serif text-ivory text-2xl md:text-3xl mb-4">
                  Keep the website current
                </h2>
                <p className="text-ivory/70 leading-relaxed font-light">
                  Update opening hours, capabilities and contact details so buyers know what you can
                  take on.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="surface-panel accent-panel p-6 md:p-8">
                <h2 className="font-serif text-ivory text-xl mb-3">How we build it</h2>
                <p className="text-ivory/70 leading-relaxed font-light">
                  We confirm the scope and timeline before work starts. Get Online is R10,000
                  once-off plus R999/month Meridian Care; visibility packages start at R7,500
                  once-off plus R3,500/month. See the full breakdown on the{" "}
                  <a
                    href="/services/web-design"
                    className="text-gold hover:text-gold-soft underline underline-offset-2 transition-colors"
                  >
                    web design page
                  </a>
                  .
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-navy-deep">
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <h2 className="font-serif text-ivory text-3xl md:text-4xl text-center mb-12">
              Pinetown <span className="text-gold-soft">questions.</span>
            </h2>
          </Reveal>
          <FaqAccordion items={FAQS} />
        </div>
      </section>

      <AuditCta heading="Are your quote requests missing key details?" />
    </>
  );
}
