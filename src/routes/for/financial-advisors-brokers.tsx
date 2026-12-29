import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "../../components/site/Reveal";
import { AuditCta } from "../../components/site/AuditCta";
import { FaqAccordion, buildFaqJsonLd } from "../../components/site/FaqAccordion";
import { SITE_URL, buildBreadcrumbJsonLd } from "../../lib/site-content";

const FAQS = [
  {
    q: "Why does displaying our FSP licence number matter so much?",
    a: "Because a client considering handing you their money is, reasonably, checking whether you're allowed to give them financial advice in the first place. A clearly displayed FSP number — not buried in a PDF disclosure nobody reads — answers that question immediately instead of leaving it as a nagging doubt.",
  },
  {
    q: "Our clients mostly come from referrals. Why do we need a strong website?",
    a: "Referrals get you the introduction. What happens next is the referred person searching your name or your firm's name to check you out before they call — and increasingly, asking an AI assistant the same thing. A thin or outdated website undermines a referral that was otherwise a warm lead.",
  },
  {
    q: "How do you handle compliance-aware content?",
    a: "We write plainly about what you do and how you work without making performance claims, guarantees, or anything that could read as advice rather than information — content that describes your process and credentials rather than promising outcomes.",
  },
  {
    q: "Can the site help with referral checking specifically?",
    a: "Yes — clear credentials, a straightforward explanation of your process, and genuine information about your background (not stock photography and vague mission statements) all give a referred prospect the specific reassurance they're looking for before the first call.",
  },
  {
    q: "Do you work with independent financial brokers as well as advisory firms?",
    a: "Yes — the approach is the same whether you're an independent financial broker or a small advisory firm: license displayed prominently, credibility built through real information rather than marketing language, and a site that works as hard checking you out as your referral network does recommending you.",
  },
];

export const Route = createFileRoute("/for/financial-advisors-brokers")({
  head: () => ({
    meta: [
      { title: "Web Design for Financial Advisors & Brokers | Meridian" },
      {
        name: "description",
        content:
          "Websites for South African financial advisors and brokers that showcase FSP credibility, explain services clearly and earn enquiries.",
      },
      {
        property: "og:title",
        content: "Websites for Financial Brokers & Advisors | Meridian Digital",
      },
      {
        property: "og:description",
        content: "FSP licence displayed, compliance-aware content, built for referral checking.",
      },
      { property: "og:url", content: `${SITE_URL}/for/financial-advisors-brokers` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/for/financial-advisors-brokers` }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(buildFaqJsonLd(FAQS)) },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Financial Advisors & Brokers", path: "/for/financial-advisors-brokers" },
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
            <div className="label-eyebrow mb-4">Financial Advisors & Brokers</div>
            <h1 className="font-serif text-ivory text-4xl md:text-5xl mb-6 leading-tight">
              Give referrals a reason to book.
            </h1>
            <p className="text-ivory/70 leading-relaxed font-light text-lg">
              A personal recommendation gets a prospective client interested. We build websites that
              explain your advice, credentials and fees clearly, then make it easy to request a
              first meeting.
            </p>
            <Link
              className="btn-gold btn-gold-hover mt-7"
              to="/contact"
              search={{ service: "web-design" }}
            >
              Plan my practice website
            </Link>
          </Reveal>

          <div className="space-y-5">
            <Reveal delay={0.1}>
              <div className="surface-panel p-6 md:p-8">
                <h2 className="font-serif text-ivory text-2xl md:text-3xl mb-4">
                  Make credentials easy to check
                </h2>
                <p className="text-ivory/70 leading-relaxed font-light">
                  Show your applicable licence, scope of services and contact details where
                  prospects can verify them.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="surface-panel p-6 md:p-8">
                <h2 className="font-serif text-ivory text-2xl md:text-3xl mb-4">
                  Give referrals a place to learn about you
                </h2>
                <p className="text-ivory/70 leading-relaxed font-light">
                  Explain who you help, how an initial meeting works and how to book it.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="surface-panel p-6 md:p-8">
                <h2 className="font-serif text-ivory text-2xl md:text-3xl mb-4">
                  Keep claims within your approved wording
                </h2>
                <p className="text-ivory/70 leading-relaxed font-light">
                  We draft plain-language copy about your services and process for your review
                  before publication.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="surface-panel p-6 md:p-8">
                <h2 className="font-serif text-ivory text-2xl md:text-3xl mb-4">
                  Make enquiries straightforward
                </h2>
                <p className="text-ivory/70 leading-relaxed font-light">
                  Give prospects a clear route to your team and explain what to bring to a first
                  consultation.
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
                    to="/for/plumbers-electricians"
                    className="text-gold hover:text-gold-soft underline underline-offset-2 transition-colors"
                  >
                    licensed trade business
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
              Questions from <span className="text-gold-soft">advisors and brokers.</span>
            </h2>
          </Reveal>
          <FaqAccordion items={FAQS} />
        </div>
      </section>

      <AuditCta heading="What does a referral see when they search for you?" />
    </>
  );
}
