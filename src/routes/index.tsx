import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "../components/site/Reveal";
import { FaqAccordion, buildFaqJsonLd } from "../components/site/FaqAccordion";
import { AUDIT_CREDIT, AUDIT_LABEL, FAQS, HOME_URL, SERVICES, STEPS } from "../lib/site-content";
import { PROOF_CONTENT } from "../lib/proof-content";

const HOME_FAQ_QUESTIONS = [
  "What is the Visibility Audit?",
  "Do you only work with businesses in KwaZulu-Natal?",
  "Can you improve my existing website?",
  "Do you guarantee Google rankings?",
];
const HOME_FAQS = FAQS.filter((faq) => HOME_FAQ_QUESTIONS.includes(faq.q));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Web Design, SEO & AEO for KZN Businesses | Meridian Digital" },
      {
        name: "description",
        content:
          "Websites that get found on Google and AI search, and turn visitors into enquiries, for KwaZulu-Natal businesses.",
      },
      { property: "og:title", content: "Meridian Digital — Web Design, SEO & AEO in KZN" },
      {
        property: "og:description",
        content:
          "Websites that get found on Google and AI search, and turn visitors into enquiries, for KwaZulu-Natal businesses.",
      },
      { property: "og:url", content: HOME_URL },
    ],
    links: [{ rel: "canonical", href: HOME_URL }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(buildFaqJsonLd(HOME_FAQS)) }],
  }),
  component: HomePage,
});

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-6 pb-16 pt-28 md:pb-28 md:pt-40">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_15%,rgba(195,151,80,0.18),transparent_32rem)]" />
      <div className="relative mx-auto max-w-5xl text-center">
        <div className="label-eyebrow mb-6">Meridian Digital · Durban, KwaZulu-Natal</div>
        <h1 className="mx-auto max-w-3xl text-balance font-serif text-[clamp(2.25rem,5.5vw,4.5rem)] leading-[1.12] text-ivory">
          Web design and search visibility for KwaZulu-Natal businesses
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-ivory/80 md:text-lg">
          We build websites and improve how customers find you on Google, Maps and AI search. Based
          in Durban, with remote delivery available.
        </p>
        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link to="/pricing" hash="website-packages" className="btn-gold btn-gold-hover">
            I need a website
          </Link>
          <Link to="/contact" className="btn-ghost-gold">
            {AUDIT_LABEL}
          </Link>
          <a
            href="https://wa.me/27658839408"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-sm text-gold-soft underline underline-offset-4"
          >
            WhatsApp Us
          </a>
        </div>
        <p className="mt-5 text-sm text-ivory/75">{AUDIT_CREDIT}</p>
        <p className="mt-2 text-sm text-slate-muted">Run by Saud Zeyn Olla · Durban, KZN</p>
        {PROOF_CONTENT.caseStudy.permissionConfirmed && (
          <Link
            to="/case-studies/$id"
            params={{ id: "interceptor-rapid-response" }}
            className="mt-2 inline-flex min-h-11 items-center text-sm text-gold-soft underline underline-offset-4"
          >
            See the website built for Interceptor Rapid Response
          </Link>
        )}
      </div>
    </section>
  );
}

function Proof() {
  const proof = PROOF_CONTENT.caseStudy;
  if (!proof.permissionConfirmed) return null;
  return (
    <section className="bg-[#0c1a30]/70 px-6 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="order-2 md:order-first">
          <div className="mx-auto max-w-[20rem] overflow-hidden border border-gold/25 bg-[#060D18] p-2">
            <img
              src={proof.screenshot.src}
              width={proof.screenshot.width}
              height={proof.screenshot.height}
              alt="Mobile website built for Interceptor Rapid Response"
              className="h-auto w-full"
              loading="lazy"
              decoding="async"
            />
          </div>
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
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {proof.work.map((item) => (
              <div
                key={item}
                className="border border-white/10 bg-[#08192b] px-4 py-3 text-sm text-ivory/80"
              >
                {item}
              </div>
            ))}
          </div>
          <div className="mt-7 border-l-2 border-gold bg-[#08192b]/70 px-5 py-4">
            <p className="text-xs uppercase tracking-[0.16em] text-gold-soft">
              {proof.metrics.source} · {proof.metrics.dateRange}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ivory/80">
              {proof.metrics.items.join(" · ")}
            </p>
          </div>
          <Link
            to="/case-studies/$id"
            params={{ id: "interceptor-rapid-response" }}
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
            <div className="label-eyebrow mb-4">Services</div>
            <h2 className="font-serif text-4xl text-ivory md:text-5xl">What we do</h2>
          </div>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, index) => (
            <Reveal key={service.title} delay={index * 0.06}>
              <Link
                to={service.to}
                className="block h-full border border-white/10 bg-[#0c1a30]/80 p-6 transition-colors hover:border-gold/50"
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
          <div className="label-eyebrow mb-4">Start here</div>
          <h2 className="font-serif text-4xl text-ivory md:text-5xl">
            Get a clear view of what your website needs.
          </h2>
          <p className="mx-auto mt-5 max-w-xl font-light leading-relaxed text-ivory/70">
            A Visibility Audit reviews your existing website, local search presence and AI
            visibility before a plan is recommended.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to="/contact" className="btn-gold btn-gold-hover">
              {AUDIT_LABEL}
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
            <div className="label-eyebrow mb-4">FAQ</div>
            <h2 className="font-serif text-4xl text-ivory md:text-5xl">Straight answers.</h2>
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
      <section className="px-6 py-12">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-5 font-serif text-3xl text-ivory">What you can expect</h2>
          <ul className="grid list-disc gap-4 pl-5 leading-relaxed text-ivory/80 md:grid-cols-3 md:gap-8">
            <li>You see and approve your site before it goes live.</li>
            <li>You work directly with Saud throughout the project.</li>
            <li>
              On monthly plans, reports explain what we did and what changed in plain English.
            </li>
          </ul>
        </div>
      </section>
      <Services />
      <HowItWorks />
      <AuditCta />
      <HomeFaq />
    </>
  );
}
