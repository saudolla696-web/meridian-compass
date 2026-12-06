import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "../components/site/Reveal";
import { AuditCta } from "../components/site/AuditCta";
import { FaqAccordion, buildFaqJsonLd } from "../components/site/FaqAccordion";
import { SITE_URL, buildBreadcrumbJsonLd } from "../lib/site-content";

const FAQS = [
  {
    q: "Do you build websites for businesses outside Pietermaritzburg?",
    a: "Yes. Meridian works with businesses in Pietermaritzburg, Hilton, Howick and the wider Midlands from Durban. We can review the site and agree changes remotely.",
  },
  {
    q: "Can I review the website before it goes live?",
    a: "Yes. You review the draft, check the content and enquiry options, and approve the site before launch.",
  },
  {
    q: "Can you work with my existing website?",
    a: "Yes. The Visibility Audit is the starting point if you want to know what to keep, what to improve and whether a rebuild makes sense.",
  },
];

export const Route = createFileRoute("/web-design-pietermaritzburg")({
  head: () => ({
    meta: [
      {
        title: "Web Design Pietermaritzburg | Meridian Digital",
      },
      {
        name: "description",
        content:
          "Custom websites for Pietermaritzburg and Midlands businesses. Review your site before launch, compare packages, or discuss a rebuild with Meridian Digital.",
      },
      { property: "og:title", content: "Web Design Pietermaritzburg | Meridian Digital" },
      {
        property: "og:description",
        content:
          "Custom websites for Pietermaritzburg and Midlands businesses. Review your site before launch, compare packages, or discuss a rebuild with Meridian Digital.",
      },
      { property: "og:url", content: `${SITE_URL}/web-design-pietermaritzburg` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/web-design-pietermaritzburg` }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(buildFaqJsonLd(FAQS)) },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Web Design Pietermaritzburg", path: "/web-design-pietermaritzburg" },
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
      <section className="px-6 pb-16 pt-28 md:pt-36">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-serif text-4xl leading-tight text-ivory md:text-5xl">
            Web design for Pietermaritzburg businesses
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ivory/80">
            Meridian builds mobile-friendly websites for established service businesses, practices
            and hospitality teams in Pietermaritzburg and the Midlands. We work from Durban and
            review the build with you remotely.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link to="/pricing" hash="website-packages" className="btn-gold btn-gold-hover">
              Compare website packages
            </Link>
            <Link to="/contact" className="btn-ghost-gold">
              Book a Visibility Audit
            </Link>
          </div>
          <div className="mt-10 space-y-8">
            <Reveal>
              <h2 className="font-serif text-3xl text-ivory">From brief to launch</h2>
              <p className="mt-3 leading-relaxed text-ivory/75">
                We agree which services to feature, where you work and how customers should enquire.
                You review the draft and test the contact options before signing off. Ongoing care
                and search work follow the package you choose.
              </p>
              <Link
                to="/services/web-design"
                className="mt-3 inline-flex min-h-11 items-center text-gold-soft underline underline-offset-4"
              >
                See what Meridian’s website design service includes
              </Link>
            </Reveal>
            <Reveal>
              <h2 className="font-serif text-3xl text-ivory">See a KwaZulu-Natal website build</h2>
              <p className="mt-3 leading-relaxed text-ivory/75">
                Interceptor Rapid Response is a commercial security business based in Durban, with
                service coverage that includes Pietermaritzburg. The website gives visitors a clear
                way to review its services, check coverage and request a site assessment.
              </p>
              <Link
                to="/case-studies/$id"
                params={{ id: "interceptor-rapid-response" }}
                className="mt-3 inline-flex min-h-11 items-center text-gold-soft underline underline-offset-4"
              >
                Explore the Interceptor website
              </Link>
            </Reveal>
            <Reveal>
              <h2 className="font-serif text-3xl text-ivory">Make your service area clear</h2>
              <p className="mt-3 leading-relaxed text-ivory/75">
                A Midlands trades business might show which jobs it accepts, whether it covers
                Hilton or Howick, and what to include in a quote request. A professional practice
                might lead with its specialisms, credentials and appointment process. The right page
                structure depends on what your customers need to know before they get in touch.
              </p>
              <Link
                to="/insights/$slug"
                params={{ slug: "what-makes-a-small-business-website-convert" }}
                className="mt-3 inline-flex min-h-11 items-center text-gold-soft underline underline-offset-4"
              >
                Read the guide to turning website visits into enquiries
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="bg-[#060D18] px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 font-serif text-3xl text-ivory">Pietermaritzburg web design FAQs</h2>
          <FaqAccordion items={FAQS} />
        </div>
      </section>
      <AuditCta heading="Already have a website? Find out what needs attention." />
    </>
  );
}
