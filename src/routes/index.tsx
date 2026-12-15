import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "../components/site/Reveal";
import { FaqAccordion, buildFaqJsonLd } from "../components/site/FaqAccordion";
import { HeroSilk } from "../components/site/HeroSilk";
import { WebsiteShowcase } from "../components/site/WebsiteShowcase";
import { FAQS, HOME_URL, SERVICES, STEPS } from "../lib/site-content";
import { GHOST_PROOF } from "../lib/proof-content";

const HOME_FAQ_QUESTIONS = [
  "What is the Visibility Audit?",
  "Do you only work with businesses in KwaZulu-Natal?",
  "Can you improve my existing website?",
  "Do you guarantee Google rankings?",
];
const HOME_FAQS = FAQS.filter((faq) => HOME_FAQ_QUESTIONS.includes(faq.q)).map((faq) =>
  faq.q === "What is the Visibility Audit?"
    ? {
        ...faq,
        a: "A R1,500 review of your website, local search and AI visibility. You get practical next steps.",
      }
    : faq,
);

const title = "Web Design and Search in KwaZulu-Natal | Meridian Digital";
const description =
  "Meridian Digital builds websites for KwaZulu-Natal businesses and helps customers find them on Google, Maps and AI search.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: HOME_URL },
    ],
    links: [{ rel: "canonical", href: HOME_URL }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(buildFaqJsonLd(HOME_FAQS)) }],
  }),
  component: HomePage,
});

function Hero() {
  return (
    <section
      id="top"
      className="relative grid min-h-svh items-center overflow-hidden px-6 pb-16 pt-28 md:pb-[clamp(4rem,14svh,7rem)] md:pt-[clamp(7rem,20svh,10rem)]"
    >
      <HeroSilk />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_15%,rgba(195,151,80,0.14),transparent_32rem)]" />
      <div className="relative mx-auto w-full max-w-[100rem] text-center">
        <h1 className="mx-auto max-w-3xl text-balance font-serif text-[clamp(2.25rem,5.5vw,4.5rem)] leading-[1.12] text-ivory lg:max-w-none lg:text-[clamp(3rem,5.7vw,7rem)] lg:whitespace-nowrap">
          Websites for KwaZulu-Natal businesses
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-ivory/80 md:text-lg">
          We design websites that make it easy to enquire and help customers find you on Google,
          Maps and AI search.
        </p>
        <div className="cta-row mt-7">
          <Link to="/pricing" hash="website-packages" className="btn-gold btn-gold-hover">
            View packages
          </Link>
          <Link to="/contact" className="btn-ghost-gold">
            Book an audit
          </Link>
        </div>
        <a
          href="#featured-work"
          className="mt-2 inline-flex min-h-11 items-center text-sm text-gold-soft underline underline-offset-4"
        >
          See our work
        </a>
      </div>
    </section>
  );
}

function Proof() {
  const proof = GHOST_PROOF;
  return (
    <section id="featured-work" className="scroll-mt-16 bg-[#0c1a30]/70 px-6 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="order-2 md:order-first">
          <WebsiteShowcase
            id="ghost-mobile-showcase"
            title="Ghost on mobile"
            description="Scroll inside to see the mobile homepage from header to footer."
            websiteUrl={`https://www.${proof.domain}/`}
            screenshot={proof.mobileHomepage}
            sizes="(min-width: 26rem) 24rem, calc(100vw - 2rem)"
            alt="Ghost’s mobile homepage showing its navigation, menu links, restaurant story, directions, reservations and footer."
            loading="lazy"
            className="mx-auto max-w-sm"
          />
        </Reveal>
        <Reveal delay={0.1}>
          <div className="label-eyebrow mb-4">Verified work</div>
          <h2 className="font-serif text-4xl leading-tight text-ivory md:text-5xl">
            Website built for <span className="italic text-gold-soft">{proof.name}</span>
          </h2>
          <p className="mt-5 text-base font-light leading-relaxed text-ivory/75">
            {proof.description}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-ivory/65">{proof.before}</p>
          <div className="mt-7 bg-[#08192b]/70 px-5 py-4">
            <p className="text-xs uppercase tracking-[0.16em] text-gold-soft">
              {proof.metrics.source} · {proof.metrics.dateRange}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ivory/80">
              {proof.metrics.items.join(" · ")}
            </p>
          </div>
          <Link
            to="/case-studies/$id"
            params={{ id: proof.id }}
            className="mt-4 inline-flex min-h-11 items-center text-gold-soft underline underline-offset-4"
          >
            Read the case study
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-12 text-center">
            <h2 className="font-serif text-4xl text-ivory md:text-5xl">Services</h2>
          </div>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, index) => (
            <Reveal key={service.title} delay={index * 0.06}>
              <Link
                to={service.to}
                className="block h-full bg-[#0c1a30]/80 p-6 transition-colors hover:bg-navy-soft"
              >
                <h3 className="font-serif text-2xl text-ivory">{service.title}</h3>
                <p className="mt-3 leading-relaxed text-ivory/75">{service.body}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="bg-[#060D18] px-5 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-8 text-center font-serif text-4xl text-ivory">How it works</h2>
        <ol className="grid gap-4 md:grid-cols-3">
          {STEPS.map((step) => (
            <li key={step.title} className="bg-[#0c1a30] p-6">
              <h3 className="font-serif text-3xl text-ivory">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-ivory/75">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function AuditCta() {
  return (
    <section className="px-6 py-20 text-center md:py-28">
      <Reveal>
        <div className="mx-auto max-w-2xl">
          <h2 className="font-serif text-4xl text-ivory md:text-5xl">Already have a website?</h2>
          <p className="mx-auto mt-5 max-w-xl font-light leading-relaxed text-ivory/70">
            A Visibility Audit shows what’s working and where to improve.
          </p>
          <div className="cta-row mt-8">
            <Link to="/contact" className="btn-gold btn-gold-hover">
              Book an audit
            </Link>
            <a href="tel:+27658839408" className="btn-ghost-gold">
              065 883 9408
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function HomeFaq() {
  return (
    <section className="bg-[#060D18] px-6 py-20 md:py-28">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <div className="mb-12 text-center">
            <h2 className="font-serif text-4xl text-ivory md:text-5xl">Common questions</h2>
          </div>
        </Reveal>
        <FaqAccordion items={HOME_FAQS} />
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <>
      <Hero />
      <Proof />
      <Services />
      <HowItWorks />
      <AuditCta />
      <HomeFaq />
    </>
  );
}
