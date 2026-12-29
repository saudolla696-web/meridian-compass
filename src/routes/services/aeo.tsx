import { ServiceTopic, ServiceCosts } from "../../components/site/ServiceDetails";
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
    a: "Structured data helps search systems read facts such as your business name, service areas and contact details.",
  },
  {
    q: "Is AEO a replacement for SEO?",
    a: "AEO builds on SEO. Both benefit from accurate, crawlable pages that answer real customer questions.",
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
      <section className="service-detail">
        <div className="detail-layout">
          <Reveal>
            <div className="label-eyebrow mb-4">AI search optimisation · South Africa</div>
            <h1 className="font-serif text-ivory text-4xl md:text-5xl mb-6 leading-tight">
              Be part of the buyer’s shortlist.
            </h1>
            <p className="text-ivory/70 leading-relaxed font-light text-lg">
              Buyers ask AI assistants who offers a service, what it costs and who they can trust.
              We make those answers clear on your website so search tools can understand and cite
              your business. Each tool decides which sources to use.
            </p>
            <Link
              className="btn-gold btn-gold-hover mt-7"
              to="/contact"
              search={{ service: "aeo" }}
            >
              Request an AI search review
            </Link>
          </Reveal>

          <div className="service-outline">
            <ServiceTopic title="Why served HTML matters" expanded>
              <p className="text-ivory/70 leading-relaxed font-light">
                We check the first HTML response for the page's headings, services, links and FAQs.
                That content is available to crawlers that read HTML, even if they skip JavaScript.
                We also check where indexing or crawler settings could prevent discovery.
              </p>
            </ServiceTopic>

            <ServiceTopic title="Why schema markup matters">
              <p className="text-ivory/70 leading-relaxed font-light">
                Schema markup is a small, structured block of code that states plain facts about
                your business — your name, phone number, the areas you serve, your FAQ answers — in
                a format machines can read directly, rather than inferring them from paragraphs of
                prose. It's the difference between a search engine guessing your hours from a
                sentence buried on a contact page, and being told exactly what they are in a format
                built for that purpose.
              </p>
            </ServiceTopic>

            <ServiceTopic title="What we measure">
              <p className="text-ivory/70 leading-relaxed font-light">
                We test repeatable questions about a service or location and record the date,
                wording and any citation. We check referrals where the source is available. A
                citation, a visit and an enquiry are different measures and can change
                independently.
              </p>
            </ServiceTopic>

            <ServiceCosts service="/services/aeo">
              <p>
                Every{" "}
                <Link to="/pricing" hash="website-packages">
                  website package
                </Link>{" "}
                includes AEO. Ongoing AI search work is included in Get Chosen and SEO + AI Growth
                at R6,500/month.
              </p>
            </ServiceCosts>
          </div>
        </div>
      </section>

      <Reveal>
        <div className="service-resources">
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
        </div>
      </Reveal>

      <section className="mt-12 py-24 px-6 bg-navy-deep">
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <h2 className="font-serif text-ivory text-3xl md:text-4xl text-center mb-12">
              AEO <span className="text-gold-soft">questions.</span>
            </h2>
          </Reveal>
          <FaqAccordion items={FAQS} />
        </div>
      </section>

      <AuditCta heading="Can AI search tools understand what you sell?" />
    </>
  );
}
