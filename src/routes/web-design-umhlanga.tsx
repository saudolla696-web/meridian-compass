import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "../components/site/Reveal";
import { AuditCta } from "../components/site/AuditCta";
import { FaqAccordion, buildFaqJsonLd } from "../components/site/FaqAccordion";
import { SITE_URL, buildBreadcrumbJsonLd } from "../lib/site-content";

const FAQS = [
  {
    q: "Is Umhlanga's market really different from Durban CBD's?",
    a: "Yes — it skews more corporate and hospitality-driven, with a customer base that expects a more polished presentation than a purely local trades market would. The fundamentals are the same; the bar on presentation is higher.",
  },
  {
    q: "Do you serve businesses in La Lucia and Mount Edgecombe too?",
    a: "Yes. We can include the nearby areas you serve on your website and Google Business Profile.",
  },
  {
    q: "We're a hospitality business — does that change the approach?",
    a: "It shapes the priorities: a strong mobile experience for visitors searching on the move, clear booking or contact paths, and a Google Business Profile that's actively managed with current hours and photos, since hospitality searches are usually immediate-intent.",
  },
  {
    q: "Can you help us compete against Durban CBD businesses for the same searches?",
    a: "Yes — being specific about Umhlanga, and the corridor up toward Ballito, in your content and listings is what lets you compete on local relevance rather than going head-to-head with every CBD business for a generic citywide term.",
  },
];

export const Route = createFileRoute("/web-design-umhlanga")({
  head: () => ({
    meta: [
      { title: "Web Design Umhlanga for More Qualified Leads | Meridian" },
      {
        name: "description",
        content:
          "Premium, mobile-first web design for Umhlanga businesses. Build trust, improve Google visibility and make it easy for customers to enquire.",
      },
      { property: "og:title", content: "Web Design in Umhlanga | Meridian Digital" },
      {
        property: "og:description",
        content: "Websites built for Umhlanga's corporate and hospitality market.",
      },
      { property: "og:url", content: `${SITE_URL}/web-design-umhlanga` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/web-design-umhlanga` }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(buildFaqJsonLd(FAQS)) },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Web Design Umhlanga", path: "/web-design-umhlanga" },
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
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <div className="label-eyebrow mb-4">Umhlanga</div>
            <h1 className="font-serif text-ivory text-4xl md:text-5xl mb-6 leading-tight">
              Web design for Umhlanga businesses
            </h1>
            <p className="text-ivory/75 leading-relaxed text-lg">
              We build websites for Umhlanga businesses that rely on consultations, appointments or
              bookings. A professional practice can explain what to bring to a first appointment. A
              hotel or restaurant can make directions and reservations easy to find on a phone.
            </p>
            <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row">
              <Link to="/pricing" hash="website-packages" className="btn-gold btn-gold-hover">
                Compare website packages
              </Link>
              <Link to="/services/web-design" className="btn-ghost-gold">
                See what a website includes
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-16">
              <h2 className="font-serif text-ivory text-2xl md:text-3xl mb-4">
                Make your business easy to check
              </h2>
              <p className="text-ivory/70 leading-relaxed font-light">
                Give clients clear service information, relevant credentials and a way to arrange a
                first appointment.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="mt-12">
              <h2 className="font-serif text-ivory text-2xl md:text-3xl mb-4">
                Put bookings within reach
              </h2>
              <p className="text-ivory/70 leading-relaxed font-light">
                For hospitality, keep the menu, hours, directions and booking link easy to find on a
                phone.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-12">
              <h2 className="font-serif text-ivory text-2xl md:text-3xl mb-4">
                Show where you serve customers
              </h2>
              <p className="text-ivory/70 leading-relaxed font-light">
                Explain whether you serve Umhlanga, nearby suburbs or the wider North Coast, and
                keep your listings consistent.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-12">
              <h2 className="font-serif text-ivory text-2xl md:text-3xl mb-4">
                Keep contact details current
              </h2>
              <p className="text-ivory/70 leading-relaxed font-light">
                Check that enquiries reach the right person and that customers can get the same
                answer from your website and Google profile.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-12 bg-[#0c1a30] border border-white/8 p-8">
              <h2 className="font-serif text-ivory text-xl mb-3">How we build it</h2>
              <p className="text-ivory/70 leading-relaxed font-light">
                We confirm the scope and timeline before work starts. Get Online is R10,000 once-off
                plus R999/month Meridian Care; visibility packages start at R7,500 once-off plus
                R3,500/month. See the full breakdown on the{" "}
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
      </section>

      <section className="py-24 px-6 bg-[#060D18]">
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <h2 className="font-serif text-ivory text-3xl md:text-4xl text-center mb-12">
              Umhlanga <span className="italic text-gold-soft">questions.</span>
            </h2>
          </Reveal>
          <FaqAccordion items={FAQS} />
        </div>
      </section>

      <AuditCta heading="Want to know how findable you are in Umhlanga right now?" />
    </>
  );
}
