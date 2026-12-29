import { ServiceTopic, ServiceCosts } from "../../components/site/ServiceDetails";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "../../components/site/Reveal";
import { AuditCta } from "../../components/site/AuditCta";
import { FaqAccordion, buildFaqJsonLd } from "../../components/site/FaqAccordion";
import { SITE_URL, ORGANIZATION_ID, buildBreadcrumbJsonLd } from "../../lib/site-content";

const FAQS = [
  {
    q: "I already have a Google Business Profile. Why would I need help with it?",
    a: "We check whether your categories, services, photos, hours and contact details still match the business.",
  },
  {
    q: "How do reviews affect ranking?",
    a: "Google says review count and positive ratings can help local ranking. Relevance, distance and prominence also play a role. Thoughtful replies help customers see how you handle feedback.",
  },
  {
    q: "What's the difference between setup and ongoing management?",
    a: "Setup is a once-off job: claiming and verifying the listing, filling in every field correctly, adding photos, setting the right categories. Management is what keeps it working — posts, review responses, keeping hours and services current, and watching for competitor or duplicate-listing issues.",
  },
  {
    q: "Can you help if my listing was suspended or flagged?",
    a: "We can review your profile and the notice Google sent, help correct policy issues and explain the appeal options. Google decides whether to reinstate a listing.",
  },
  {
    q: "Do you handle review responses for me?",
    a: "Yes. The monthly plan includes thoughtful responses to customer reviews.",
  },
];

export const Route = createFileRoute("/services/google-business-profile")({
  head: () => ({
    meta: [
      { title: "Google Business Profile Management in KZN | Meridian Digital" },
      {
        name: "description",
        content:
          "Turn your Google Maps listing into more local calls. We set up, optimise and manage Google Business Profiles for KZN businesses.",
      },
      { property: "og:title", content: "Google Business Profile | Meridian Digital" },
      {
        property: "og:description",
        content: "The map listing that drives local calls, set up properly and kept active.",
      },
      { property: "og:url", content: `${SITE_URL}/services/google-business-profile` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/services/google-business-profile` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Google Business Profile Management",
          provider: { "@id": ORGANIZATION_ID },
          areaServed: ["South Africa", "Durban", "Pietermaritzburg"],
          description: "The Google map listing that drives local calls, set up and kept active.",
        }),
      },
      { type: "application/ld+json", children: JSON.stringify(buildFaqJsonLd(FAQS)) },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "Google Business Profile", path: "/services/google-business-profile" },
          ]),
        ),
      },
    ],
  }),
  component: GbpPage,
});

function GbpPage() {
  return (
    <>
      <section className="service-detail">
        <div className="detail-layout">
          <Reveal>
            <div className="label-eyebrow mb-4">Google Business Profile</div>
            <h1 className="font-serif text-ivory text-4xl md:text-5xl mb-6 leading-tight">
              Turn Google Maps searches into calls.
            </h1>
            <p className="text-ivory/70 leading-relaxed font-light text-lg">
              When someone nearby needs your service today, opening hours, reviews and a working
              phone number can decide who gets the call. We set up and manage your profile so buyers
              have the details they need.
            </p>
            <Link
              className="btn-gold btn-gold-hover mt-7"
              to="/contact"
              search={{ service: "google-business-profile" }}
            >
              Get help with my listing
            </Link>
          </Reveal>

          <div className="service-outline">
            <ServiceTopic title="How Maps and your website work together" expanded>
              <p className="text-ivory/70 leading-relaxed font-light">
                Your profile answers quick questions about location, availability and how to reach
                you. Your website can explain the job, share examples and take an enquiry. Accurate
                details across both help customers move from a local search to a decision.
              </p>
            </ServiceTopic>

            <ServiceTopic title="Setup versus ongoing management">
              <p className="text-ivory/70 leading-relaxed font-light mb-4">
                <strong className="text-ivory">Setup</strong> is a once-off job done properly:
                claiming and verifying the listing if it isn't already, correcting the business
                category and service list, adding real photos, and making sure your name, address,
                and phone number match exactly across your website and every other place they appear
                online — inconsistencies here quietly hurt your ranking.
              </p>
              <p className="text-ivory/70 leading-relaxed font-light">
                <strong className="text-ivory">Ongoing management</strong> is what keeps a profile
                working instead of going stale: regular posts, responding to reviews, updating hours
                around holidays, and watching for duplicate or fake competitor listings that can
                siphon off calls that should be coming to you.
              </p>
            </ServiceTopic>

            <ServiceTopic title="A straightforward review process">
              <p className="text-ivory/70 leading-relaxed font-light">
                We help set up a consistent way to invite genuine customers to leave honest
                feedback. We respond to positive and critical reviews with the same care. This gives
                prospects a clearer picture of the work and how you handle concerns.
              </p>
            </ServiceTopic>

            <ServiceTopic title="The most common mistakes we see">
              <p className="text-ivory/70 leading-relaxed font-light">
                We check your primary category, service areas, holiday hours, working phone number
                and website link. Each should reflect how your business operates today. For a
                service-area business, we check whether the address should be hidden under Google's
                guidelines.
              </p>
            </ServiceTopic>

            <ServiceCosts service="/services/google-business-profile">
              <p>
                Profile management is included in SEO Essentials and SEO + AI Growth. For a new
                website, choose{" "}
                <Link to="/pricing" hash="website-packages">
                  Get Found or Get Chosen
                </Link>
                .
              </p>
            </ServiceCosts>
          </div>
        </div>
      </section>

      <Reveal>
        <div className="service-resources">
          <p>
            Use the guide to review categories, hours and contact details before updating your
            listing.{" "}
            <Link
              to="/insights/$slug"
              params={{ slug: "how-google-business-profile-drives-local-calls" }}
              className="text-gold-soft underline underline-offset-4"
            >
              Read the Google Business Profile guide
            </Link>
            .
          </p>
          <p>
            <Link to="/services/seo" className="text-gold-soft underline underline-offset-4">
              See how profile management fits into local SEO
            </Link>
            .
          </p>
        </div>
      </Reveal>

      <section className="mt-12 py-24 px-6 bg-navy-deep">
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <h2 className="font-serif text-ivory text-3xl md:text-4xl text-center mb-12">
              Google Business Profile <span className="text-gold-soft">questions.</span>
            </h2>
          </Reveal>
          <FaqAccordion items={FAQS} />
        </div>
      </section>

      <AuditCta heading="What do customers see before they call?" />
    </>
  );
}
