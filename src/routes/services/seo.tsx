import { ServiceTopic, ServiceCosts } from "../../components/site/ServiceDetails";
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
    a: "You’ll see the searches and pages that gained visibility, changes in clicks, the work completed and the next priority.",
  },
  {
    q: "Do you guarantee a specific ranking?",
    a: "Search rankings can change. We improve technical health, service content and local business information, then report what changes.",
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
      <section className="service-detail">
        <div className="detail-layout">
          <Reveal>
            <div className="label-eyebrow mb-4">SEO</div>
            <h1 className="font-serif text-ivory text-4xl md:text-5xl mb-6 leading-tight">
              Get found when buyers are ready.
            </h1>
            <p className="text-ivory/70 leading-relaxed font-light text-lg">
              When someone searches for your service in KwaZulu-Natal, they should land on a page
              that answers their questions. We help them find your work, check your coverage and ask
              for a quote.
            </p>
            <Link
              className="btn-gold btn-gold-hover mt-7"
              to="/contact"
              search={{ service: "seo" }}
            >
              Request an SEO plan
            </Link>
          </Reveal>

          <div className="service-outline">
            <ServiceTopic title="What local SEO actually means" expanded>
              <p className="text-ivory/70 leading-relaxed font-light">
                We check which pages Google can index, how services and locations are described, and
                whether your Google Business Profile and website agree. We then improve the pages
                that answer real searches and make it easy to call, message or submit an enquiry.
              </p>
            </ServiceTopic>

            <ServiceTopic title="A realistic timeline">
              <p className="text-ivory/70 leading-relaxed font-light">
                The first phase establishes a Search Console baseline and fixes crawl and indexing
                issues. We then review how key pages perform as Google revisits them. We report on
                changes over comparable periods and account for seasonal demand and small samples.
              </p>
            </ServiceTopic>

            <ServiceTopic title="Reporting you can actually read">
              <p className="text-ivory/70 leading-relaxed font-light">
                Each monthly update shows the searches and landing pages gaining visibility,
                relevant changes in impressions and clicks, the work completed and the next
                priority. Where tracking is available, we report enquiries separately from traffic.
              </p>
            </ServiceTopic>

            <ServiceTopic title="What we usually find on an existing site">
              <p className="text-ivory/70 leading-relaxed font-light">
                A visibility audit checks for practical issues such as missing titles, duplicate
                pages, weak internal links and an incomplete sitemap. It also checks whether
                customers can find a relevant service page and take the next step on a phone.
              </p>
            </ServiceTopic>

            <ServiceCosts service="/services/seo">
              <p className="text-ivory/70 leading-relaxed font-light">
                Existing sites begin with a{" "}
                <Link to="/pricing" hash="existing-website">
                  R1,500 Visibility Audit
                </Link>
                , credited toward the first month if you proceed. SEO Essentials is R3,500/month
                with{" "}
                <Link
                  to="/services/google-business-profile"
                  className="text-gold-soft underline underline-offset-4"
                >
                  Google Business Profile management
                </Link>{" "}
                and local optimisation. SEO + AI Growth is R6,500/month, adding AI visibility, local
                map ranking and lead tracking.
              </p>
            </ServiceCosts>
          </div>
        </div>
      </section>

      <Reveal>
        <div className="service-resources">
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
        </div>
      </Reveal>

      <section className="mt-12 py-24 px-6 bg-navy-deep">
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <h2 className="font-serif text-ivory text-3xl md:text-4xl text-center mb-12">
              SEO <span className="text-gold-soft">questions.</span>
            </h2>
          </Reveal>
          <FaqAccordion items={FAQS} />
        </div>
      </section>

      <AuditCta heading="Which searches could bring you more enquiries?" />
    </>
  );
}
