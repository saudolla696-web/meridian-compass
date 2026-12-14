import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "../components/site/Reveal";
import { AuditCta } from "../components/site/AuditCta";
import { FaqAccordion, buildFaqJsonLd } from "../components/site/FaqAccordion";
import { SITE_URL, buildBreadcrumbJsonLd } from "../lib/site-content";

const FAQS = [
  {
    q: "Do you work with businesses across greater Durban, or just the CBD?",
    a: "Durban CBD, Umhlanga, Westville, Pinetown, Amanzimtoti and the surrounding areas. Most of the work happens remotely.",
  },
  {
    q: "Is Durban's market more competitive than smaller KZN towns?",
    a: "Generally, yes — Durban has a larger population and more businesses competing for the same searches, which makes ranking properly matter more, not less. A thin or slow site gets buried faster in a crowded metro than it would in a smaller town.",
  },
  {
    q: "Can you help us show up for a specific Durban suburb search?",
    a: "Yes — being explicit about which suburbs you actually serve, both on the site and in your Google Business Profile, is what lets you show up for suburb-specific searches like 'plumber Westville' rather than only the generic 'plumber Durban.'",
  },
  {
    q: "We're based outside Durban but serve the metro. Does that matter?",
    a: "It's common, and it's something we account for directly — your Google Business Profile service-area settings and your site's location content both need to reflect where you actually operate, not just where your office happens to be.",
  },
];

export const Route = createFileRoute("/web-design-durban")({
  head: () => ({
    meta: [
      { title: "Web Design Durban That Turns Visits Into Leads | Meridian" },
      {
        name: "description",
        content:
          "Custom web design for Durban businesses that need a fast, credible site and better Google visibility. Built to turn searches into enquiries.",
      },
      { property: "og:title", content: "Web Design in Durban | Meridian Digital" },
      {
        property: "og:description",
        content: "Websites and search visibility built for Durban's competitive local market.",
      },
      { property: "og:url", content: `${SITE_URL}/web-design-durban` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/web-design-durban` }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(buildFaqJsonLd(FAQS)) },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Web Design Durban", path: "/web-design-durban" },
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
            <div className="label-eyebrow mb-4">Durban</div>
            <h1 className="font-serif text-ivory text-4xl md:text-5xl mb-6 leading-tight">
              Web design for <span className="italic text-gold-soft">greater Durban.</span>
            </h1>
            <p className="text-ivory/75 leading-relaxed text-lg">
              We build websites for Durban businesses that need to show where they work and make
              quote requests easy. A commercial team might need separate pages for guarding and
              access control, a clear coverage area and one site assessment form.
            </p>
            <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row">
              <Link to="/pricing" hash="website-packages" className="btn-gold btn-gold-hover">
                Compare website packages
              </Link>
              <Link to="/services/web-design" className="btn-ghost-gold">
                See what a website includes
              </Link>
            </div>
            <Link
              to="/case-studies/$id"
              params={{ id: "interceptor-rapid-response" }}
              className="mt-4 inline-flex min-h-11 items-center text-gold-soft underline underline-offset-4"
            >
              See the website we built for Durban’s Interceptor Rapid Response
            </Link>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-16">
              <h2 className="font-serif text-ivory text-2xl md:text-3xl mb-4">
                Show where you work
              </h2>
              <p className="text-ivory/70 leading-relaxed font-light">
                Name the Durban suburbs you serve and make it easy to check coverage before
                requesting a quote.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="mt-12">
              <h2 className="font-serif text-ivory text-2xl md:text-3xl mb-4">
                Give each service its own page
              </h2>
              <p className="text-ivory/70 leading-relaxed font-light">
                A Westville customer looking for a repair should find the service, its coverage and
                a clear way to contact you.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-12">
              <h2 className="font-serif text-ivory text-2xl md:text-3xl mb-4">
                Make the next step obvious
              </h2>
              <p className="text-ivory/70 leading-relaxed font-light">
                Put a call, WhatsApp or quote option near the service details. Keep the mobile page
                quick to use.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-12">
              <h2 className="font-serif text-ivory text-2xl md:text-3xl mb-4">
                Keep your details consistent
              </h2>
              <p className="text-ivory/70 leading-relaxed font-light">
                Use the same current phone number, hours and service information on your website and
                Google Business Profile.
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
              Durban <span className="italic text-gold-soft">questions.</span>
            </h2>
          </Reveal>
          <FaqAccordion items={FAQS} />
        </div>
      </section>

      <AuditCta heading="Want to know how findable you are across Durban right now?" />
    </>
  );
}
