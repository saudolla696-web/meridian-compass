import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "../../components/site/Reveal";
import { AuditCta } from "../../components/site/AuditCta";
import { FaqAccordion, buildFaqJsonLd } from "../../components/site/FaqAccordion";
import { SITE_URL, buildBreadcrumbJsonLd } from "../../lib/site-content";

const FAQS = [
  {
    q: "Why do practice-area pages matter more than one general services page?",
    a: "Because people search for what they specifically need — 'conveyancing attorney Durban,' 'divorce attorney Pietermaritzburg' — not a generic 'attorneys near me.' A single page that vaguely lists every practice area you handle ranks for none of those specific searches. A dedicated page per practice area gives each one a real chance.",
  },
  {
    q: "What does 'professional presentation' actually mean for a law firm site?",
    a: "Clear information about who you are, your admission and any specialisation, straightforward language instead of dense legal jargon, and a design that looks considered rather than templated. It's the difference between a site that reads as a serious practice and one that reads as an afterthought.",
  },
  {
    q: "Can this help us rank for a specific town, not just 'near me'?",
    a: "Yes — being explicit about the towns and areas you serve, both in your content and your Google Business Profile, is what lets you show up for 'conveyancing attorney [town]' searches specifically, rather than relying on generic proximity searches alone.",
  },
  {
    q: "Do you write the practice-area content, or do we need to provide it?",
    a: "We draft it in plain language based on what you tell us about how you actually work, then you review and approve it before anything goes live — nothing published without your sign-off, especially given how carefully law firms need to manage what's said publicly.",
  },
  {
    q: "How is this different from a generic law-firm website template?",
    a: "A template gives every firm using it the same structure and the same weak search performance. We build around your actual practice areas, actual service towns, and actual credentials — the specific information that lets search engines and AI assistants match you to the specific searches that matter to your firm.",
  },
];

export const Route = createFileRoute("/for/attorneys")({
  head: () => ({
    meta: [
      { title: "Web Design for Attorneys & Law Firms in SA | Meridian" },
      {
        name: "description",
        content:
          "Professional law firm websites that build confidence, clarify practice areas and improve visibility for the legal services clients search for.",
      },
      { property: "og:title", content: "Websites for Attorneys | Meridian Digital" },
      {
        property: "og:description",
        content: "Practice-area pages and professional presentation that get you found.",
      },
      { property: "og:url", content: `${SITE_URL}/for/attorneys` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/for/attorneys` }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(buildFaqJsonLd(FAQS)) },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Attorneys", path: "/for/attorneys" },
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
            <div className="label-eyebrow mb-4">Attorneys & Law Firms</div>
            <h1 className="font-serif text-ivory text-4xl md:text-5xl mb-6 leading-tight">
              Turn referrals into consultations.
            </h1>
            <p className="text-ivory/70 leading-relaxed font-light text-lg">
              Give prospective clients a reason to call your firm. We build law firm websites that
              explain the matters you handle, introduce your attorneys and make the first
              consultation easy to arrange.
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
                  Explain your practice areas
                </h2>
                <p className="text-ivory/70 leading-relaxed font-light">
                  Give each core practice area a useful page that explains the work you handle and
                  how to enquire.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="surface-panel p-6 md:p-8">
                <h2 className="font-serif text-ivory text-2xl md:text-3xl mb-4">
                  Make credentials easy to find
                </h2>
                <p className="text-ivory/70 leading-relaxed font-light">
                  Show the team, relevant admissions and experience, with the firm’s approval before
                  publication.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="surface-panel p-6 md:p-8">
                <h2 className="font-serif text-ivory text-2xl md:text-3xl mb-4">
                  Show where you serve clients
                </h2>
                <p className="text-ivory/70 leading-relaxed font-light">
                  List the towns or areas you serve and make office and consultation details easy to
                  find.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="surface-panel p-6 md:p-8">
                <h2 className="font-serif text-ivory text-2xl md:text-3xl mb-4">
                  Explain what happens next
                </h2>
                <p className="text-ivory/70 leading-relaxed font-light">
                  Tell prospects how to contact the firm and what information to have ready for an
                  initial conversation.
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
                  . The same practice-area and location-specific thinking also applies to our{" "}
                  <Link
                    to="/web-design-durban"
                    className="text-gold hover:text-gold-soft underline underline-offset-2 transition-colors"
                  >
                    Durban
                  </Link>{" "}
                  and{" "}
                  <Link
                    to="/web-design-pietermaritzburg"
                    className="text-gold hover:text-gold-soft underline underline-offset-2 transition-colors"
                  >
                    Pietermaritzburg
                  </Link>{" "}
                  location pages.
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
              Questions from <span className="text-gold-soft">law firms.</span>
            </h2>
          </Reveal>
          <FaqAccordion items={FAQS} />
        </div>
      </section>

      <AuditCta heading="Can local clients find the right attorney at your firm?" />
    </>
  );
}
