import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "../components/site/Reveal";
import { AuditCta } from "../components/site/AuditCta";
import { FaqAccordion, buildFaqJsonLd } from "../components/site/FaqAccordion";
import { SITE_URL, buildBreadcrumbJsonLd } from "../lib/site-content";

const FAQS = [
  {
    q: "Is Ballito part of the Durban metro for search purposes?",
    a: "No — it falls under KwaDukuza municipality, genuinely separate from the eThekwini metro that covers Durban and Umhlanga. We build your Google Business Profile and content around Ballito and the North Coast specifically, not as a Durban suburb.",
  },
  {
    q: "Do you cover the wider North Coast, like Salt Rock and Sheffield Beach?",
    a: "Yes — they're part of the same effective market as Ballito, and we name the specific towns you actually serve rather than relying on 'Ballito' alone to carry every nearby search.",
  },
  {
    q: "Does the December holiday surge actually affect our SEO approach?",
    a: "It affects what matters most in that window specifically — an accurate, fast, mobile-friendly Google Business Profile and site become disproportionately valuable when search volume spikes with visitors who have no prior familiarity with local businesses.",
  },
  {
    q: "We're a newer business without years of reputation — does that put us at a disadvantage?",
    a: "Less than you'd think in Ballito specifically — with so many new residents, a lot of the market is making first-time choices with no existing loyalty to established businesses, which narrows the gap a strong website can close.",
  },
];

export const Route = createFileRoute("/web-design-ballito")({
  head: () => ({
    meta: [
      { title: "Web Design Ballito That Gets You Chosen | Meridian" },
      {
        name: "description",
        content:
          "Custom Ballito web design for businesses that need to stand out on the North Coast, build trust quickly and attract more enquiries.",
      },
      { property: "og:title", content: "Web Design in Ballito | Meridian Digital" },
      {
        property: "og:description",
        content: "Websites built for Ballito and the North Coast's fast-growing market.",
      },
      { property: "og:url", content: `${SITE_URL}/web-design-ballito` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/web-design-ballito` }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(buildFaqJsonLd(FAQS)) },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Web Design Ballito", path: "/web-design-ballito" },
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
            <div className="label-eyebrow mb-4">Ballito</div>
            <h1 className="font-serif text-ivory text-4xl md:text-5xl mb-6 leading-tight">
              Web design for Ballito businesses
            </h1>
            <p className="text-ivory/75 leading-relaxed text-lg">
              A visitor looking for dinner wants a menu and a booking link. A homeowner needs a
              local team and a quote. We build your site around the decision your North Coast
              customers are ready to make.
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
                  Show your North Coast coverage
                </h2>
                <p className="text-ivory/70 leading-relaxed font-light">
                  Name Ballito and the nearby areas you actually serve. Use the same coverage on
                  your website and Google Business Profile.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="surface-panel p-6 md:p-8">
                <h2 className="font-serif text-ivory text-2xl md:text-3xl mb-4">
                  Help new customers decide
                </h2>
                <p className="text-ivory/70 leading-relaxed font-light">
                  Show real photos, explain what you offer and give visitors a clear next step,
                  whether it’s a booking or a quote.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="surface-panel p-6 md:p-8">
                <h2 className="font-serif text-ivory text-2xl md:text-3xl mb-4">
                  Prepare for holiday enquiries
                </h2>
                <p className="text-ivory/70 leading-relaxed font-light">
                  Keep menus, holiday hours and booking links current so visitors can make plans
                  from their phones.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="surface-panel p-6 md:p-8">
                <h2 className="font-serif text-ivory text-2xl md:text-3xl mb-4">
                  See a Ballito example
                </h2>
                <p className="text-ivory/70 leading-relaxed font-light">
                  Ghost Portuguese Inspired’s website puts menu links, table enquiries and
                  directions within reach.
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
              Ballito <span className="text-gold-soft">questions.</span>
            </h2>
          </Reveal>
          <FaqAccordion items={FAQS} />
        </div>
      </section>

      <AuditCta heading="What stops a North Coast search becoming a booking?" />
    </>
  );
}
