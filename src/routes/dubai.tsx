import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "../components/site/Reveal";
import { FaqAccordion, buildFaqJsonLd } from "../components/site/FaqAccordion";
import { ORGANIZATION_ID, SITE_URL, buildBreadcrumbJsonLd } from "../lib/site-content";

const WHATSAPP_NUMBER = "27658839408";
const CONTACT_EMAIL = "info@meridiandigital.co.za";

const whatsappLink = (text: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

const CALL_LINK = whatsappLink(
  "Hi Meridian Digital, I run a business in Dubai / the UAE and would like a 15-minute call about search and AI visibility.",
);
const SNAPSHOT_LINK = whatsappLink(
  "Hi Meridian Digital, I run a business in Dubai / the UAE. I'd like an AI visibility snapshot. My website is: ",
);

const SERVICES = [
  {
    title: "Website",
    body: "A fast, credible, mobile-first site with clear enquiry paths, including WhatsApp, built in English and structured so it can grow into other languages.",
    to: "/services/web-design",
  },
  {
    title: "SEO",
    body: "On-page and technical SEO for the searches your customers actually run, reported monthly in plain language.",
    to: "/services/seo",
  },
  {
    title: "Google Business Profile",
    body: "The Maps listing that drives calls and messages, set up properly, kept accurate and kept active.",
    to: "/services/google-business-profile",
  },
  {
    title: "AI search (AEO)",
    body: "Structuring your site and listings so ChatGPT, Perplexity and Google's AI Overviews have a clear, correct answer to give about your business.",
    to: "/services/aeo",
  },
] as const;

const SECTORS = [
  {
    name: "Real estate",
    angle:
      "Area and property-type pages, listing structure, and enquiries routed straight to WhatsApp.",
  },
  {
    name: "Clinics and dental",
    angle:
      "Accurate Maps listings, one page per treatment, and credentials shown where patients decide.",
  },
  {
    name: "Hospitality",
    angle: "Maps, menus, hours and booking paths that work for someone searching on the move.",
  },
  {
    name: "Professional services",
    angle: "Credibility pages and structured data so you are named when buyers ask who to trust.",
  },
  {
    name: "E-commerce",
    angle: "Category and product structure that search engines and AI assistants can read.",
  },
] as const;

const FAQS = [
  {
    q: "Can a South African agency really work with a Dubai business?",
    a: "Yes. Web design, SEO and AI search work is delivered remotely: you review the build before launch, nothing goes live without your sign-off, and reporting is monthly and in plain language. We work from South Africa. If your procurement requires a UAE-licensed supplier, tell us at the start so neither side wastes time.",
  },
  {
    q: "Do you build in Arabic?",
    a: "We build English-first. If you need an Arabic version, we will scope it with you before quoting, including whether we are the right fit for that part of the work.",
  },
  {
    q: "How do calls and communication work across the time difference?",
    a: "Dubai (GST, UTC+4) is two hours ahead of South Africa (SAST, UTC+2), and neither country changes its clocks. 9:00 to 17:00 in Dubai is 7:00 to 15:00 for us, so calls sit comfortably inside your working day. Day-to-day communication runs on WhatsApp or email, whichever you prefer.",
  },
  {
    q: "What currency and payment terms do you work in?",
    a: "Scope, currency and payment terms are agreed in writing before any work starts. We would rather settle that in the first conversation than in the first invoice.",
  },
  {
    q: "What is an AI visibility snapshot?",
    a: "We ask the AI assistants the questions your customers ask, such as 'best [service] in [your area]', and record whether your business is named, who is named instead, and what is missing from your site and listings. You get the findings in a short written summary you can use whether or not you work with us.",
  },
  {
    q: "Do you guarantee Google or AI assistant rankings?",
    a: "No. Nobody can honestly guarantee a position on Google, and AI assistants vary their answers. We commit to the work and the reporting: each month you see what we did and what moved.",
  },
];

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Web design, SEO and AI search optimisation for Dubai and UAE businesses",
  serviceType: "Web design, SEO, Google Business Profile management and AI search optimisation",
  provider: { "@id": ORGANIZATION_ID },
  areaServed: [
    { "@type": "City", name: "Dubai" },
    { "@type": "Country", name: "United Arab Emirates" },
  ],
  availableLanguage: "English",
  url: `${SITE_URL}/dubai`,
};

export const Route = createFileRoute("/dubai")({
  head: () => ({
    meta: [
      { title: "Web Design, SEO & AI Search for Dubai Businesses | Meridian Digital" },
      {
        name: "description",
        content:
          "Websites, SEO, Google Business Profile and AI search visibility for Dubai and UAE businesses. Delivered remotely in English, with WhatsApp-first communication and plain-language reporting.",
      },
      {
        property: "og:title",
        content: "Web Design, SEO & AI Search for Dubai Businesses | Meridian Digital",
      },
      {
        property: "og:description",
        content:
          "Be found on Google and named by AI assistants. Remote delivery for Dubai and UAE businesses.",
      },
      { property: "og:locale", content: "en_AE" },
      { property: "og:url", content: `${SITE_URL}/dubai` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/dubai` }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(serviceJsonLd) },
      { type: "application/ld+json", children: JSON.stringify(buildFaqJsonLd(FAQS)) },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Dubai & UAE", path: "/dubai" },
          ]),
        ),
      },
    ],
  }),
  component: Page,
});

function CtaButtons() {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-5">
      <a
        href={CALL_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-gold btn-gold-hover"
      >
        Book a 15-minute call
      </a>
      <a
        href={SNAPSHOT_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="text-ivory/70 hover:text-gold text-sm tracking-wide transition-colors"
      >
        Request an AI visibility snapshot
      </a>
    </div>
  );
}

function Page() {
  return (
    <>
      <section className="py-28 px-6">
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <div className="label-eyebrow mb-4">Dubai &amp; the UAE</div>
            <h1 className="font-serif text-ivory text-4xl md:text-5xl mb-6 leading-tight">
              Be the business Dubai finds,{" "}
              <span className="italic text-gold-soft">and the one AI recommends.</span>
            </h1>
            <p className="text-ivory/70 leading-relaxed font-light text-lg">
              More and more buyers compare options on Google Maps, ask AI assistants like ChatGPT,
              Perplexity and Google's AI Overviews who to trust, and then reach out on WhatsApp.
              Meridian Digital builds the website, search presence and AI visibility that put your
              business on that shortlist, delivered remotely from South Africa, in English, inside
              your working day.
            </p>
            <div className="mt-10">
              <CtaButtons />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-20">
              <h2 className="font-serif text-ivory text-2xl md:text-3xl mb-6">
                What we do for UAE businesses
              </h2>
              <div className="grid gap-px bg-white/8 border border-white/8 sm:grid-cols-2">
                {SERVICES.map((s) => (
                  <Link
                    key={s.title}
                    to={s.to}
                    className="bg-[#0A1628] p-6 hover:bg-[#0c1a30] transition-colors"
                  >
                    <h3 className="font-serif text-ivory text-xl mb-2">{s.title}</h3>
                    <p className="text-ivory/70 leading-relaxed font-light text-sm">{s.body}</p>
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="mt-16">
              <h2 className="font-serif text-ivory text-2xl md:text-3xl mb-4">
                We start with AI visibility, because that is where most gaps are
              </h2>
              <p className="text-ivory/70 leading-relaxed font-light">
                Most Dubai businesses have never checked what an AI assistant says about them. We
                ask the questions your customers ask, such as "best clinic in Jumeirah" or "who
                should I use for property management", and record whether you are named, who is
                named instead, and what is missing from your site and listings. That snapshot is the
                starting point for everything else we recommend.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-16">
              <h2 className="font-serif text-ivory text-2xl md:text-3xl mb-6">
                Where we focus in the UAE
              </h2>
              <ul className="divide-y divide-white/10 border-y border-white/10">
                {SECTORS.map((s) => (
                  <li
                    key={s.name}
                    className="py-4 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6"
                  >
                    <span className="font-serif text-ivory text-lg sm:w-52 shrink-0">{s.name}</span>
                    <span className="text-ivory/70 font-light text-sm leading-relaxed">
                      {s.angle}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-16">
              <h2 className="font-serif text-ivory text-2xl md:text-3xl mb-4">
                How remote delivery works
              </h2>
              <ul className="space-y-3 text-ivory/70 leading-relaxed font-light">
                <li>
                  <span className="text-gold-soft">Your hours.</span> Dubai is two hours ahead of
                  South Africa, with no clock changes on either side. Your 9:00 to 17:00 is our 7:00
                  to 15:00.
                </li>
                <li>
                  <span className="text-gold-soft">WhatsApp or email.</span> Whichever you already
                  use for business.
                </li>
                <li>
                  <span className="text-gold-soft">Written scope.</span> What we will do, what it
                  costs, the currency and the payment terms are agreed in writing before work
                  starts.
                </li>
                <li>
                  <span className="text-gold-soft">Your sign-off.</span> You see the site before
                  launch and nothing goes live without your approval.
                </li>
                <li>
                  <span className="text-gold-soft">Plain-language reporting.</span> Each month you
                  see what we did and what moved. Our SEO plan has no lock-in contract.
                </li>
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-16 bg-[#0c1a30] border border-white/8 p-8">
              <h2 className="font-serif text-ivory text-xl mb-3">
                Our track record, stated plainly
              </h2>
              <p className="text-ivory/70 leading-relaxed font-light">
                Our published{" "}
                <Link
                  to="/case-studies"
                  className="text-gold hover:text-gold-soft underline underline-offset-2 transition-colors"
                >
                  case studies
                </Link>{" "}
                are South African builds, and one of them is owned by a member of our founder's
                family, which we disclose on its page. We do not have a UAE case study to show you
                yet, and we will not pretend otherwise. What we hold ourselves to is the same
                standard everywhere: real figures only, reported openly.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-24 px-6 bg-[#060D18]">
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <h2 className="font-serif text-ivory text-3xl md:text-4xl text-center mb-12">
              Questions from <span className="italic text-gold-soft">UAE businesses.</span>
            </h2>
          </Reveal>
          <FaqAccordion items={FAQS} />
        </div>
      </section>

      <section className="py-24 px-6 text-center border-t border-white/5">
        <Reveal>
          <h2 className="font-serif text-ivory text-3xl md:text-4xl mb-8">
            Want to know what AI says about your business today?
          </h2>
          <div className="flex justify-center">
            <CtaButtons />
          </div>
          <p className="text-slate-muted text-xs tracking-wide mt-8">
            Prefer email?{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="underline underline-offset-2 hover:text-gold transition-colors"
            >
              {CONTACT_EMAIL}
            </a>
          </p>
        </Reveal>
      </section>
    </>
  );
}
