import { ServiceTopic, ServiceCosts } from "../../components/site/ServiceDetails";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "../../components/site/Reveal";
import { AuditCta } from "../../components/site/AuditCta";
import { FaqAccordion, buildFaqJsonLd } from "../../components/site/FaqAccordion";
import { SITE_URL, ORGANIZATION_ID, buildBreadcrumbJsonLd } from "../../lib/site-content";

const FAQS = [
  {
    q: "How long does a website build take?",
    a: "We agree a schedule based on the scope, content and feedback. You approve the site before launch.",
  },
  {
    q: "Do I own the site once it's built?",
    a: "Yes. The domain and hosting arrangement is set up in your name or your business's name, not held hostage on our account. If you ever want to leave, you take the site with you.",
  },
  {
    q: "Can you match my existing branding?",
    a: "If you already have a logo, colours, and fonts, we build around them. If you don't, we'll set brand-true basics as part of the build so the site actually looks like your business, not a template.",
  },
  {
    q: "What happens after launch — is it a one-time thing?",
    a: "Choose the package that fits your next step: Get Online is R10,000 once-off plus R999/month Meridian Care; Get Found and Get Chosen start at R7,500 once-off with visibility retainers. Every package includes a custom build; the difference is the ongoing visibility support.",
  },
  {
    q: "What if I need changes after the site is live?",
    a: "You message us directly — not a support ticket queue. Small changes are part of the monthly retainer; larger changes get a plain-language quote before we start.",
  },
];

export const Route = createFileRoute("/services/web-design")({
  head: () => ({
    meta: [
      { title: "Web Design in KwaZulu-Natal | Meridian Digital" },
      {
        name: "description",
        content:
          "Get a fast, mobile-first website built to earn trust and turn visitors into calls. Custom web design for KwaZulu-Natal businesses.",
      },
      { property: "og:title", content: "Web Design | Meridian Digital" },
      {
        property: "og:description",
        content: "Mobile-friendly websites with clear services and easy ways to enquire.",
      },
      { property: "og:url", content: `${SITE_URL}/services/web-design` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/services/web-design` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Web Design",
          provider: { "@id": ORGANIZATION_ID },
          areaServed: ["South Africa", "Durban", "Pietermaritzburg"],
          description:
            "A fast, professional website that works on every phone and turns visitors into phone calls.",
        }),
      },
      { type: "application/ld+json", children: JSON.stringify(buildFaqJsonLd(FAQS)) },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "Web Design", path: "/services/web-design" },
          ]),
        ),
      },
    ],
  }),
  component: WebDesignPage,
});

function WebDesignPage() {
  return (
    <>
      <section className="service-detail">
        <div className="detail-layout">
          <Reveal>
            <div className="label-eyebrow mb-4">Web Design</div>
            <h1 className="font-serif text-ivory text-4xl md:text-5xl mb-6 leading-tight">
              Turn visitors into customers.
            </h1>
            <p className="text-ivory/70 leading-relaxed font-light text-lg">
              When a buyer compares you with two competitors, your website has to earn the call. We
              put your services, proof of work and quote request within easy reach on any phone.
            </p>
            <Link
              className="btn-gold btn-gold-hover mt-7"
              to="/contact"
              search={{ service: "web-design" }}
            >
              Get a website quote
            </Link>
          </Reveal>

          <div className="service-outline">
            <ServiceTopic title="Know what you’re paying for" expanded>
              <p className="text-ivory/70 leading-relaxed font-light">
                We confirm your pages, costs and launch schedule before we start. You review the
                site on your own devices and approve it before launch.
              </p>
            </ServiceTopic>

            <ServiceTopic title="Discovery, build, launch, care">
              <p className="text-ivory/70 leading-relaxed font-light mb-4">
                <strong className="text-ivory">Discovery</strong>. We agree who the site serves,
                what it needs to say and how customers will enquire.
              </p>
              <p className="text-ivory/70 leading-relaxed font-light mb-4">
                <strong className="text-ivory">Build</strong>. We design and build the pages, write
                the agreed copy and check the site on mobile.
              </p>
              <p className="text-ivory/70 leading-relaxed font-light mb-4">
                <strong className="text-ivory">Launch</strong>. We check the site, enquiry links and
                search setup with you before it goes live.
              </p>
              <p className="text-ivory/70 leading-relaxed font-light">
                <strong className="text-ivory">Monthly care</strong>. Hosting, maintenance and
                ongoing search work follow the package you choose.
              </p>
            </ServiceTopic>

            <ServiceTopic title="What's included">
              <p className="text-ivory/70 leading-relaxed font-light">
                We agree on the pages, services and enquiry options before we build. The site
                includes a design tailored to your business, mobile layouts, contact actions and
                search foundations such as a sitemap and relevant structured data.
              </p>
              <p className="mt-4 text-ivory/70 leading-relaxed font-light">
                You review the site before launch. At handover we confirm how to request changes and
                what hosting, maintenance and support your package covers. We agree any additional
                work with you before it starts.
              </p>
            </ServiceTopic>

            <ServiceTopic title="Who this is built for">
              <p className="text-ivory/70 leading-relaxed font-light">
                For a trade business, the best enquiry includes the job and suburb. For a practice,
                it might be a booking for the right service. We design your pages and forms around
                the details your team needs to win that work.
              </p>
            </ServiceTopic>

            <ServiceCosts service="/services/web-design">
              <p className="text-ivory/70 leading-relaxed font-light">
                Get Online is R10,000 once-off plus R999/month Meridian Care. If visibility is the
                priority, Get Found is R7,500 once-off plus R3,500/month, while Get Chosen is R7,500
                once-off plus R6,500/month.
              </p>
            </ServiceCosts>

            <Reveal delay={0.28}>
              <div className="mt-8">
                <p className="text-ivory/60 text-sm leading-relaxed font-light">
                  Built for a specific trade or profession? See how this applies to{" "}
                  <Link
                    to="/for/plumbers-electricians"
                    className="text-gold hover:text-gold-soft underline underline-offset-2 transition-colors"
                  >
                    digital marketing for plumbers and electricians
                  </Link>
                  ,{" "}
                  <Link
                    to="/for/financial-advisors-brokers"
                    className="text-gold hover:text-gold-soft underline underline-offset-2 transition-colors"
                  >
                    financial advisors and brokers
                  </Link>
                  , and{" "}
                  <Link
                    to="/for/attorneys"
                    className="text-gold hover:text-gold-soft underline underline-offset-2 transition-colors"
                  >
                    attorneys
                  </Link>
                  .
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Reveal>
        <div className="service-resources">
          <p>
            Use the guide to plan your homepage message, proof and contact options.{" "}
            <Link
              to="/insights/$slug"
              params={{ slug: "what-makes-a-small-business-website-convert" }}
              className="text-gold-soft underline underline-offset-4"
            >
              See what helps a small-business website turn visits into enquiries
            </Link>
            .
          </p>
          <p>
            <Link
              to="/web-design-pietermaritzburg"
              className="text-gold-soft underline underline-offset-4"
            >
              Explore web design for Pietermaritzburg businesses
            </Link>{" "}
            or{" "}
            <Link
              to="/case-studies/$id"
              params={{ id: "interceptor-rapid-response" }}
              className="text-gold-soft underline underline-offset-4"
            >
              see the Interceptor website
            </Link>
            .
          </p>
        </div>
      </Reveal>

      <section className="mt-12 py-24 px-6 bg-navy-deep">
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <h2 className="font-serif text-ivory text-3xl md:text-4xl text-center mb-12">
              Web design <span className="text-gold-soft">questions.</span>
            </h2>
          </Reveal>
          <FaqAccordion items={FAQS} />
        </div>
      </section>

      <AuditCta heading="Where are you losing potential customers?" />
    </>
  );
}
