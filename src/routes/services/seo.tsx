import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "../../components/site/Reveal";
import { AuditCta } from "../../components/site/AuditCta";
import { FaqAccordion, buildFaqJsonLd } from "../../components/site/FaqAccordion";
import { SITE_URL, ORGANIZATION_ID, buildBreadcrumbJsonLd } from "../../lib/site-content";

const FAQS = [
  {
    q: "How long until we see results?",
    a: "We establish a baseline first. Search engines can take weeks or months to revisit pages and show measurable changes. The starting point, competition and demand all affect that timing.",
  },
  {
    q: "What does the monthly reporting actually look like?",
    a: "Plain language, not a wall of dashboard screenshots. You'll see which searches you're showing up for, whether your ranking is moving up or down, and what we changed that month — not jargon you have to decode yourself.",
  },
  {
    q: "Do you guarantee a specific ranking?",
    a: "No, and you should be wary of anyone who does — Google's algorithm isn't something any agency controls. What we can control is doing the work properly: technical health, content that answers real searches, and local signals like your Google Business Profile.",
  },
  {
    q: "Is SEO different from paid ads?",
    a: "Yes. SEO earns your place in the free/organic results through site quality and relevance. Paid ads buy a temporary slot at the top and stop working the moment you stop paying. SEO takes longer to build but keeps working after it's built.",
  },
  {
    q: "What are the SEO package options?",
    a: "For an existing site, start with the R1,500 Visibility Audit. SEO Essentials is R3,500/month with no lock-in. SEO + AI Growth is R6,500/month and adds AI visibility, local map ranking, lead tracking and quarterly strategy reviews.",
  },
];

export const Route = createFileRoute("/services/seo")({
  head: () => ({
    meta: [
      { title: "Local SEO Services in KwaZulu-Natal | Meridian Digital" },
      {
        name: "description",
        content:
          "Improve Google and Maps visibility with practical local SEO, clear reporting and no lock-in SEO Essentials for KZN businesses.",
      },
      { property: "og:title", content: "SEO | Meridian Digital" },
      {
        property: "og:description",
        content: "Show up when people in your area search for what you do.",
      },
      { property: "og:url", content: `${SITE_URL}/services/seo` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/services/seo` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Local SEO",
          provider: { "@id": ORGANIZATION_ID },
          areaServed: ["South Africa", "Durban", "Pietermaritzburg"],
          description: "Show up when people in your area search for what you do.",
        }),
      },
      { type: "application/ld+json", children: JSON.stringify(buildFaqJsonLd(FAQS)) },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "SEO", path: "/services/seo" },
          ]),
        ),
      },
    ],
  }),
  component: SeoPage,
});

function SeoPage() {
  return (
    <>
      <section className="py-28 px-6">
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <div className="label-eyebrow mb-4">SEO</div>
            <h1 className="font-serif text-ivory text-4xl md:text-5xl mb-6 leading-tight">
              Help customers find you on Google
            </h1>
            <p className="text-ivory/70 leading-relaxed font-light text-lg">
              We help KwaZulu-Natal businesses improve the pages people find when searching for a
              service locally. We start with what Google can crawl and what customers can find, then
              prioritise fixes that make it easier to enquire.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-16">
              <h2 className="font-serif text-ivory text-2xl md:text-3xl mb-4">
                What local SEO actually means
              </h2>
              <p className="text-ivory/70 leading-relaxed font-light">
                We check which pages Google can index, how services and locations are described, and
                whether your Google Business Profile and website agree. We then improve the pages
                that answer real searches and make it easy to call, message or submit an enquiry.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-12">
              <h2 className="font-serif text-ivory text-2xl md:text-3xl mb-4">
                A realistic timeline
              </h2>
              <p className="text-ivory/70 leading-relaxed font-light">
                The first phase establishes a Search Console baseline and fixes crawl and indexing
                issues. We then review how key pages perform as Google revisits them. We report on
                changes over comparable periods and account for seasonal demand and small samples.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-12">
              <h2 className="font-serif text-ivory text-2xl md:text-3xl mb-4">
                Reporting you can actually read
              </h2>
              <p className="text-ivory/70 leading-relaxed font-light">
                Each monthly update shows the searches and landing pages gaining visibility,
                relevant changes in impressions and clicks, the work completed and the next
                priority. Where tracking is available, we report enquiries separately from traffic.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.22}>
            <div className="mt-12">
              <h2 className="font-serif text-ivory text-2xl md:text-3xl mb-4">
                What we usually find on an existing site
              </h2>
              <p className="text-ivory/70 leading-relaxed font-light">
                A visibility audit checks for practical issues such as missing titles, duplicate
                pages, weak internal links and an incomplete sitemap. It also checks whether
                customers can find a relevant service page and take the next step on a phone.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="mt-12 bg-[#0c1a30] border border-white/8 p-8">
              <h2 className="font-serif text-ivory text-xl mb-3">How it's priced</h2>
              <p className="text-ivory/70 leading-relaxed font-light">
                Existing sites begin with a R1,500 Visibility Audit, credited toward the first month
                if you proceed. SEO Essentials is R3,500/month with{" "}
                <Link
                  to="/services/google-business-profile"
                  className="text-gold-soft underline underline-offset-4"
                >
                  Google Business Profile management
                </Link>{" "}
                and local optimisation. SEO + AI Growth is R6,500/month, adding AI visibility, local
                map ranking and lead tracking.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <Reveal>
        <div className="mx-auto max-w-3xl space-y-4 px-6 pt-12 text-base leading-relaxed text-ivory/75">
          <p>
            Start with practical checks for your service pages, profile and search visibility.{" "}
            <Link
              to="/insights/$slug"
              params={{ slug: "local-seo-checklist-kzn-businesses" }}
              className="text-gold-soft underline underline-offset-4"
            >
              Use the KwaZulu-Natal local SEO checklist
            </Link>
            .
          </p>
          <p>
            <Link
              to="/case-studies/$id"
              params={{ id: "interceptor-rapid-response" }}
              className="text-gold-soft underline underline-offset-4"
            >
              See Interceptor’s website Search Console figures and reporting period
            </Link>
            .
          </p>
          <Link to="/pricing" className="btn-ghost-gold">
            Compare packages
          </Link>
        </div>
      </Reveal>

      <section className="mt-12 py-24 px-6 bg-[#060D18]">
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <h2 className="font-serif text-ivory text-3xl md:text-4xl text-center mb-12">
              SEO <span className="italic text-gold-soft">questions.</span>
            </h2>
          </Reveal>
          <FaqAccordion items={FAQS} />
        </div>
      </section>

      <AuditCta heading="Want to know where you actually rank right now?" />
    </>
  );
}
