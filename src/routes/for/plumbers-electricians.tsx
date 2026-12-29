import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "../../components/site/Reveal";
import { AuditCta } from "../../components/site/AuditCta";
import { FaqAccordion, buildFaqJsonLd } from "../../components/site/FaqAccordion";
import { SITE_URL, buildBreadcrumbJsonLd } from "../../lib/site-content";

const FAQS = [
  {
    q: "We already get work through word of mouth. Do we really need a website?",
    a: "Word of mouth is how people hear your name. A website is what happens next — when someone searches your name, or searches 'emergency plumber near me' with no name at all, to check you're legitimate before they call. Without one, you're relying entirely on the referral closing the deal by itself.",
  },
  {
    q: "How does displaying our PIRB or DoL registration actually help?",
    a: "It answers the question every cautious customer is already asking silently: 'is this person actually licensed to do this?' Displaying registration details prominently — not buried on a contact page — turns a trust question into a non-issue before it's even asked.",
  },
  {
    q: "Can people actually find us for emergency call-outs?",
    a: "That depends on whether your site and Google Business Profile are built around how people actually search during an emergency — short, urgent, location-specific phrases, usually on a phone, usually wanting a phone number immediately. That's a different build to a general 'about us' website.",
  },
  {
    q: "Why WhatsApp instead of just a contact form?",
    a: "Because that's how your customers already prefer to communicate for urgent, practical jobs. A contact form with a 2-day reply time loses a burst pipe emergency. A WhatsApp link that opens with your number pre-filled removes friction at the exact moment someone's ready to reach out.",
  },
  {
    q: "What if we're a two-person operation, not a big company?",
    a: "That's most of who we build for. The site doesn't need to look like a national franchise — it needs to look credible, load fast on a phone, and make it obvious you're licensed, local, and reachable right now.",
  },
];

export const Route = createFileRoute("/for/plumbers-electricians")({
  head: () => ({
    meta: [
      { title: "Web Design & SEO for Plumbers and Electricians | Meridian" },
      {
        name: "description",
        content:
          "Win more local plumbing and electrical enquiries with a trust-building website, Google visibility and WhatsApp-first conversion paths.",
      },
      {
        property: "og:title",
        content: "Digital Marketing for Plumbers & Electricians | Meridian Digital",
      },
      {
        property: "og:description",
        content: "Licensing displayed, emergency-search built for, WhatsApp-first enquiries.",
      },
      { property: "og:url", content: `${SITE_URL}/for/plumbers-electricians` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/for/plumbers-electricians` }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(buildFaqJsonLd(FAQS)) },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Plumbers & Electricians", path: "/for/plumbers-electricians" },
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
            <div className="label-eyebrow mb-4">Plumbers & Electricians</div>
            <h1 className="font-serif text-ivory text-4xl md:text-5xl mb-6 leading-tight">
              Win the call when the job is urgent.
            </h1>
            <p className="text-ivory/70 leading-relaxed font-light text-lg">
              A homeowner with a burst pipe needs your number and proof you cover their suburb. We
              build sites with one-tap calling for urgent jobs and short quote forms for planned
              work.
            </p>
            <Link
              className="btn-gold btn-gold-hover mt-7"
              to="/contact"
              search={{ service: "web-design" }}
            >
              Get a website quote
            </Link>
          </Reveal>

          <div className="space-y-5">
            <Reveal delay={0.1}>
              <div className="surface-panel p-6 md:p-8">
                <h2 className="font-serif text-ivory text-2xl md:text-3xl mb-4">
                  Show relevant credentials
                </h2>
                <p className="text-ivory/70 leading-relaxed font-light">
                  Display the registrations or qualifications you hold, alongside the services they
                  apply to.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="surface-panel p-6 md:p-8">
                <h2 className="font-serif text-ivory text-2xl md:text-3xl mb-4">
                  Explain urgent call-outs
                </h2>
                <p className="text-ivory/70 leading-relaxed font-light">
                  Show the areas you cover, your call-out hours and the number to use for urgent
                  jobs.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="surface-panel p-6 md:p-8">
                <h2 className="font-serif text-ivory text-2xl md:text-3xl mb-4">
                  Make quote requests useful
                </h2>
                <p className="text-ivory/70 leading-relaxed font-light">
                  Use WhatsApp or a short form to collect the suburb, job type, timing and a photo
                  when helpful.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="surface-panel p-6 md:p-8">
                <h2 className="font-serif text-ivory text-2xl md:text-3xl mb-4">
                  Keep practical details up to date
                </h2>
                <p className="text-ivory/70 leading-relaxed font-light">
                  Check your listed services, coverage and contact details so customers can tell if
                  you’re the right fit.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.25}>
              <div className="surface-panel accent-panel p-6 md:p-8">
                <h2 className="font-serif text-ivory text-xl mb-3">See how we build this</h2>
                <p className="text-ivory/70 leading-relaxed font-light">
                  The full build approach — pricing, process, and what's included — is on the{" "}
                  <Link
                    to="/services/web-design"
                    className="text-gold hover:text-gold-soft underline underline-offset-2 transition-colors"
                  >
                    web design page
                  </Link>
                  . The same regulatory-trust-signal approach also applies if you're an{" "}
                  <Link
                    to="/for/attorneys"
                    className="text-gold hover:text-gold-soft underline underline-offset-2 transition-colors"
                  >
                    attorney
                  </Link>{" "}
                  or a{" "}
                  <Link
                    to="/for/financial-advisors-brokers"
                    className="text-gold hover:text-gold-soft underline underline-offset-2 transition-colors"
                  >
                    financial adviser or broker
                  </Link>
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
              Questions from <span className="text-gold-soft">trades businesses.</span>
            </h2>
          </Reveal>
          <FaqAccordion items={FAQS} />
        </div>
      </section>

      <AuditCta heading="How easy is it to call you in an emergency?" />
    </>
  );
}
