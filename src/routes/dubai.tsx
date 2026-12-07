import { createFileRoute, Link } from "@tanstack/react-router";
import { AmbientBackdrop } from "../components/site/AmbientBackdrop";
import { FaqAccordion } from "../components/site/FaqAccordion";
import { PricingPackageCard } from "../components/site/PricingPackageCard";
import { Reveal } from "../components/site/Reveal";
import { WebsiteShowcase } from "../components/site/WebsiteShowcase";
import { DUBAI_PACKAGES, DUBAI_VISIBILITY_PACKAGE } from "../lib/pricing";
import { PROOF_CONTENT } from "../lib/proof-content";
import { SITE_URL, buildBreadcrumbJsonLd } from "../lib/site-content";

const WHATSAPP_URL =
  "https://wa.me/27658839408?text=" +
  encodeURIComponent("Hi Saud, I'm a business in Dubai and I'd like to talk about a website.");

const ghostHomepage = {
  src: "/proof-ghost-homepage.jpg",
  smallSrc: "/proof-ghost-homepage-780.jpg",
  smallWidth: 780,
  width: 1280,
  height: 4248,
};

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Dubai", path: "/dubai" },
]);

export const Route = createFileRoute("/dubai")({
  head: () => ({
    meta: [
      { title: "Websites for Dubai Businesses | Meridian Digital" },
      {
        name: "description",
        content:
          "Websites, bilingual English and Arabic builds, and Google Maps and AI visibility for Dubai businesses, delivered remotely from Durban, South Africa. Prices in AED.",
      },
      { name: "robots", content: "noindex, follow" },
      { property: "og:title", content: "Websites for Dubai Businesses | Meridian Digital" },
      {
        property: "og:description",
        content: "Websites and visibility for Dubai businesses, with prices in AED.",
      },
      { property: "og:url", content: `${SITE_URL}/dubai` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/dubai` }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(breadcrumbJsonLd) }],
  }),
  component: DubaiPage,
});

const HOW_IT_WORKS = [
  {
    title: "Close working hours",
    body: "We work from Durban, South Africa, two hours behind Dubai, so your working day and ours overlap.",
  },
  {
    title: "WhatsApp and video calls",
    body: "You talk directly to the person building your site, by WhatsApp or video call, not through an account manager.",
  },
  {
    title: "You approve before launch",
    body: "You see the site before it goes live and nothing is published without your sign-off.",
  },
  {
    title: "A monthly report",
    body: "On monthly plans, each month you see what we did and what moved.",
  },
];

const FAQS = [
  {
    q: "Where are you based?",
    a: "Durban, KwaZulu-Natal, South Africa. Meridian Digital is run by Saud Zeyn Olla. We do not have a Dubai office. We work with Dubai businesses remotely.",
  },
  {
    q: "How do I pay?",
    a: "We quote and invoice in AED. We confirm the payment method and instructions with you before work begins.",
  },
  {
    q: "Do you build in Arabic?",
    a: "Yes. The Bilingual Website includes English and Arabic versions of every page with a right-to-left Arabic layout and a language switcher.",
  },
  {
    q: "How long does a build take?",
    a: "Most builds go live within the first week. You see the site before it launches and nothing goes live without your sign-off.",
  },
  {
    q: "Do you guarantee Google rankings?",
    a: "No. Nobody can honestly guarantee a position on Google. We commit to the work and the reporting: each month you see what we did and what moved.",
  },
  {
    q: "What if I already have a website?",
    a: "Start with a Visibility Audit. We check technical health, local search presence and AI visibility and tell you plainly what is working. If you go ahead with a monthly plan, the audit fee is credited toward your first month.",
  },
];

function DubaiPage() {
  return (
    <>
      <section className="relative overflow-hidden px-6 pb-16 pt-28 md:pb-28 md:pt-40">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_15%,rgba(195,151,80,0.18),transparent_32rem)]" />
        <div className="relative mx-auto max-w-5xl text-center">
          <Reveal>
            <div className="label-eyebrow mb-6">For Dubai businesses</div>
            <h1 className="mx-auto max-w-3xl text-balance font-serif text-[clamp(2.25rem,5.5vw,4.5rem)] leading-[1.12] text-ivory">
              Websites for Dubai businesses,{" "}
              <span className="italic text-gold-soft">built properly.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-ivory/80 md:text-lg">
              We build English and bilingual English–Arabic websites for Dubai businesses, with
              clear ways for customers to enquire, book or buy. We also help businesses improve
              visibility on Google, Maps and AI search. We work remotely from Durban, South Africa,
              and price our work in AED.
            </p>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold btn-gold-hover"
              >
                WhatsApp Us
              </a>
              <a href="mailto:sales@meridiandigital.co.za" className="btn-ghost-gold">
                sales@meridiandigital.co.za
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-white/5 bg-[#0c1a30]/70 px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <div className="text-center">
              <div className="label-eyebrow mb-4">How it works</div>
              <h2 className="font-serif text-3xl text-ivory md:text-4xl">
                Working with us from Durban.
              </h2>
            </div>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
            {HOW_IT_WORKS.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06}>
                <div className="h-full border border-white/10 bg-[#0c1a30] p-6">
                  <h3 className="font-serif text-xl text-ivory">{item.title}</h3>
                  <p className="mt-2 text-sm font-light leading-relaxed text-ivory/65">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden px-6 py-20">
        <AmbientBackdrop />
        <div className="relative mx-auto max-w-6xl">
          <Reveal>
            <div className="text-center">
              <div className="label-eyebrow mb-4">Our work so far, in South Africa</div>
              <h2 className="font-serif text-3xl text-ivory md:text-4xl">Explore our websites</h2>
            </div>
          </Reveal>
          <div className="mt-8 space-y-10 md:mt-12">
            <Reveal>
              <WebsiteShowcase
                id="dubai-ghost-showcase"
                title="Ghost Portuguese Inspired"
                description="Restaurant in Ballito, South Africa. Scroll inside to see the full homepage."
                websiteUrl="https://www.ghostportugueseinspired.co.za/"
                screenshot={ghostHomepage}
                alt="Full Ghost homepage capture, including menu links, the restaurant story, location, reservations and footer."
                loading="lazy"
              />
              <div className="mt-2">
                <Link
                  to="/case-studies/$id"
                  params={{ id: "ghost-portuguese-inspired" }}
                  className="inline-flex min-h-11 items-center text-gold-soft underline underline-offset-4"
                >
                  Read the Ghost case study
                </Link>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <WebsiteShowcase
                id="dubai-interceptor-showcase"
                title="Interceptor Rapid Response"
                description="Commercial security in KwaZulu-Natal, South Africa. Scroll inside to see the full homepage. Phone numbers are redacted."
                websiteUrl="https://interceptorsecurity.co.za/"
                screenshot={PROOF_CONTENT.caseStudy.fullPageScreenshot}
                alt="Full Interceptor homepage capture, including services, coverage, site assessments and footer."
                loading="lazy"
              />
              <div className="mt-2">
                <Link
                  to="/case-studies/$id"
                  params={{ id: "interceptor-rapid-response" }}
                  className="inline-flex min-h-11 items-center text-gold-soft underline underline-offset-4"
                >
                  Read the Interceptor case study
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-white/5 bg-[#0c1a30]/70 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="text-center">
              <div className="label-eyebrow mb-4">Pricing in AED</div>
              <h2 className="font-serif text-3xl text-ivory md:text-4xl">
                Know what you are paying, in your currency.
              </h2>
            </div>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-4 md:mt-12 md:gap-5 lg:grid-cols-3">
            {DUBAI_PACKAGES.map((pkg, index) => (
              <Reveal key={pkg.name} delay={index * 0.08}>
                <PricingPackageCard pkg={pkg} />
              </Reveal>
            ))}
          </div>
          <div className="mx-auto mt-5 max-w-md">
            <Reveal delay={0.1}>
              <PricingPackageCard pkg={DUBAI_VISIBILITY_PACKAGE} />
            </Reveal>
          </div>
          <Reveal delay={0.12}>
            <p className="mx-auto mt-8 max-w-3xl text-sm leading-relaxed text-slate-muted sm:text-center">
              All prices are in UAE dirhams (AED). Domain renewals and third-party subscriptions are
              paid by you directly to the provider.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="border border-gold/30 bg-[#11203A] p-5 text-center sm:p-7 md:p-10">
              <div className="label-eyebrow mb-3">Existing Website?</div>
              <h2 className="font-serif text-3xl text-ivory">
                Visibility Audit — AED 400 once-off
              </h2>
              <p className="mx-auto mt-4 max-w-2xl font-light leading-relaxed text-ivory/70">
                We check your technical health, local search presence and AI visibility before we
                recommend a plan. If you proceed with a monthly plan, the audit is credited toward
                your first month.
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold btn-gold-hover mt-7"
              >
                Book a Visibility Audit on WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#060D18] px-6 py-20 md:py-28">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <div className="mb-12 text-center">
              <div className="label-eyebrow mb-4">Questions</div>
              <h2 className="font-serif text-4xl text-ivory md:text-5xl">Straight answers.</h2>
            </div>
          </Reveal>
          <FaqAccordion items={FAQS} />
        </div>
      </section>
    </>
  );
}
