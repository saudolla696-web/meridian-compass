import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "../../components/site/Reveal";
import { AuditCta } from "../../components/site/AuditCta";
import { FaqAccordion, buildFaqJsonLd } from "../../components/site/FaqAccordion";
import { SITE_URL, ORGANIZATION_ID, buildBreadcrumbJsonLd } from "../../lib/site-content";

const FAQS = [
  {
    q: "What does the Visibility Audit check for AI search?",
    a: "The R1,500 Visibility Audit checks technical health, local search and AI visibility on your existing site. We review whether key pages and answers can be crawled, whether business details agree and what can be observed in search checks. The audit is credited toward your first month when you proceed.",
  },
  {
    q: "What is Answer Engine Optimisation (AEO), in plain terms?",
    a: "AEO makes your services, coverage and evidence easier for AI-assisted search to understand. It builds on sound SEO. Each search system decides what it shows or cites.",
  },
  {
    q: "Why does it matter if my content is 'server-rendered'?",
    a: "Server-rendered HTML includes important content in the first response. Crawlers that read HTML can see service descriptions, links and FAQs without waiting for JavaScript.",
  },
  {
    q: "What is structured data / schema markup, and why does it help?",
    a: "It's a small block of code on each page that states facts about your business in a format machines can parse directly — your name, phone number, service area, FAQ answers — instead of making a system guess by reading paragraphs. It's the difference between telling someone your hours and hoping they infer it from a sentence.",
  },
  {
    q: "Is AEO a replacement for SEO?",
    a: "No — they work together. Good AEO structure (clean HTML, clear answers, schema markup) tends to help traditional SEO too, and a technically solid SEO foundation is what makes AEO possible in the first place. We don't treat them as separate budgets.",
  },
  {
    q: "How do you check whether the work is helping?",
    a: "We check that your key pages can be crawled, then log dated search and citation checks. Where data is available, we report search clicks, referral traffic and enquiries separately.",
  },
];

export const Route = createFileRoute("/services/aeo")({
  head: () => ({
    meta: [
      { title: "AI Search Optimisation (AEO) for SA Businesses | Meridian Digital" },
      {
        name: "description",
        content:
          "AI search optimisation for KZN businesses. Make your services, coverage and evidence clear to search systems and learn how to measure visibility.",
      },
      { property: "og:title", content: "AEO | Meridian Digital" },
      {
        property: "og:description",
        content: "Clear site content and structured data for AI-assisted search.",
      },
      { property: "og:url", content: `${SITE_URL}/services/aeo` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/services/aeo` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Answer Engine Optimisation",
          provider: { "@id": ORGANIZATION_ID },
          areaServed: ["South Africa", "Durban", "Pietermaritzburg"],
          description:
            "Answer Engine Optimisation for clear, crawlable service content and accurate structured data.",
        }),
      },
      { type: "application/ld+json", children: JSON.stringify(buildFaqJsonLd(FAQS)) },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "AEO", path: "/services/aeo" },
          ]),
        ),
      },
    ],
  }),
  component: AeoPage,
});

function AeoPage() {
  return (
    <>
      <section className="py-28 px-6">
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <div className="label-eyebrow mb-4">AEO Agency — South Africa</div>
            <h1 className="font-serif text-ivory text-4xl md:text-5xl mb-6 leading-tight">
              Make your business easier to find in AI search
            </h1>
            <p className="text-ivory/70 leading-relaxed font-light text-lg">
              Answer Engine Optimisation helps search systems understand what you offer, where you
              work and what supports your claims. We start with clear service pages, direct answers
              to customer questions and crawlable content. AI search tools choose when to cite a
              source.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-16">
              <h2 className="font-serif text-ivory text-2xl md:text-3xl mb-4">
                Why served HTML matters
              </h2>
              <p className="text-ivory/70 leading-relaxed font-light">
                We check the first HTML response for the page's headings, services, links and FAQs.
                That content is available to crawlers that read HTML, even if they skip JavaScript.
                We also check where indexing or crawler settings could prevent discovery.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-12">
              <h2 className="font-serif text-ivory text-2xl md:text-3xl mb-4">
                Why schema markup matters
              </h2>
              <p className="text-ivory/70 leading-relaxed font-light">
                Schema markup is a small, structured block of code that states plain facts about
                your business — your name, phone number, the areas you serve, your FAQ answers — in
                a format machines can read directly, rather than inferring them from paragraphs of
                prose. It's the difference between a search engine guessing your hours from a
                sentence buried on a contact page, and being told exactly what they are in a format
                built for that purpose.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-12">
              <h2 className="font-serif text-ivory text-2xl md:text-3xl mb-4">What we measure</h2>
              <p className="text-ivory/70 leading-relaxed font-light">
                We test repeatable questions about a service or location and record the date,
                wording and any citation. We check referrals where the source is available. A
                citation, a visit and an enquiry are different measures and can change
                independently.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="mt-12 bg-[#0c1a30] border border-white/8 p-8">
              <h2 className="font-serif text-ivory text-xl mb-3">How it's priced</h2>
              <p className="text-ivory/70 leading-relaxed font-light">
                AEO is built into every website package. Ongoing AI search visibility is included in
                Get Chosen and SEO + AI Growth, our R6,500/month visibility packages with growth
                tracking — it is not sold as a separate add-on.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <Reveal>
        <div className="mx-auto max-w-3xl space-y-4 px-6 pt-12 text-base leading-relaxed text-ivory/75">
          <p>
            See how clear service descriptions and FAQs make a page easier to understand.{" "}
            <Link
              to="/insights/$slug"
              params={{ slug: "what-is-aeo-and-why-it-matters-for-local-businesses" }}
              className="text-gold-soft underline underline-offset-4"
            >
              Read the guide to AI search optimisation
            </Link>
            .
          </p>
          <p>
            <Link
              to="/case-studies/$id"
              params={{ id: "interceptor-rapid-response" }}
              className="text-gold-soft underline underline-offset-4"
            >
              See how we built clear service and coverage information into Interceptor’s website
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
              AEO <span className="italic text-gold-soft">questions.</span>
            </h2>
          </Reveal>
          <FaqAccordion items={FAQS} />
        </div>
      </section>

      <AuditCta heading="Want to know if AI assistants can currently find you at all?" />
    </>
  );
}
