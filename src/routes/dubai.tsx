import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { ShieldHero } from "../components/site/ShieldHero";
import { FaqAccordion } from "../components/site/FaqAccordion";
import { PricingPackageCard } from "../components/site/PricingPackageCard";
import { Reveal } from "../components/site/Reveal";
import { WebsiteShowcase } from "../components/site/WebsiteShowcase";
import { DUBAI_PACKAGES, DUBAI_VISIBILITY_PACKAGE } from "../lib/pricing";
import { GHOST_HOMEPAGE, PROOF_CONTENT } from "../lib/proof-content";
import { SITE_URL, buildBreadcrumbJsonLd } from "../lib/site-content";

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Dubai", path: "/dubai" },
]);

export const Route = createFileRoute("/dubai")({
  head: () => ({
    meta: [
      { title: "Web Design, E-commerce & SEO in Dubai | Meridian Digital" },
      {
        name: "description",
        content:
          "Websites, bilingual English and Arabic builds, and Google Maps and AI visibility for Dubai businesses, delivered remotely from Durban, South Africa. Prices in AED.",
      },
      { property: "og:title", content: "Web Design, E-commerce & SEO in Dubai | Meridian Digital" },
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
    title: "Plan your site",
    body: "Tell us what customers should be able to do, from booking a consultation to checking out. We agree on the pages, price and timeline with you.",
  },
  {
    title: "Review the build",
    body: "Work directly with your designer over WhatsApp or video. Our Durban team is two hours behind Dubai, so we can review changes during your working day.",
  },
  {
    title: "Approve the launch",
    body: "Try the site on your phone and check each step your customers will take. We publish once you approve it.",
  },
];

const FAQS = [
  {
    q: "Who will I work with?",
    a: "You work directly with Saud Zeyn Olla, Meridian’s founder in Durban, South Africa. We handle Dubai projects remotely and schedule reviews during your working day.",
  },
  {
    q: "How do I pay from Dubai?",
    a: "We invoice in AED and confirm payment instructions before work begins.",
  },
  {
    q: "What if I already have a site?",
    a: "Send us your URL and tell us where customers tend to drop off. We can start with an audit to see which problems you can fix on your current site.",
  },
  {
    q: "Can you guarantee a Google ranking?",
    a: "No. Rankings change. With the SEO + AI Visibility plan, you get a monthly report showing the work completed and how your target keywords performed.",
  },
];

function DubaiPage() {
  return (
    <>
      <ShieldHero label="Web design &amp; marketing · Dubai">
        <h1>
          Turn clicks <em>into bookings.</em>
        </h1>
        <p className="hero-intro">
          Help Dubai customers find you on Google Maps, book a service or shop online. We build
          mobile websites and stores with English and Arabic options.
        </p>
        <div className="cta-row">
          <a href="#dubai-pricing" className="btn-gold btn-gold-hover">
            See AED pricing <ArrowDown size={16} aria-hidden="true" />
          </a>
          <Link to="/contact" search={{ service: "dubai" }} className="btn-ghost-gold">
            Get a quote <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </ShieldHero>
      <section className="dubai-needs px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl md:text-5xl">Make it easy to buy in Dubai</h2>
          <div className="mt-8 grid gap-7 md:grid-cols-3">
            <div>
              <h3>Local bookings</h3>
              <p>
                Help someone searching for a clinic in Jumeirah or a salon in Dubai Marina see your
                services, find the right branch and request a slot on WhatsApp.
              </p>
            </div>
            <div>
              <h3>English and Arabic</h3>
              <p>
                Give customers a language switcher and a right-to-left Arabic layout. We check
                navigation, forms and calls to action in both languages on phones.
              </p>
            </div>
            <div>
              <h3>Online orders</h3>
              <p>
                Show prices in AED, explain delivery across the emirates and connect your payment
                gateway so shoppers can complete their order on mobile.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section id="dubai-pricing" className="scroll-mt-[76px] px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="text-center">
              <div className="label-eyebrow mb-4">Dubai · Pricing in AED</div>
              <h2 className="font-serif text-4xl text-ivory md:text-5xl">Choose your package</h2>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {[...DUBAI_PACKAGES, DUBAI_VISIBILITY_PACKAGE].map((pkg, index) => (
              <Reveal key={pkg.name} delay={(index % 2) * 0.08}>
                <PricingPackageCard pkg={pkg} />
              </Reveal>
            ))}
          </div>
          <p className="mx-auto mt-6 max-w-3xl text-sm leading-relaxed text-slate-muted sm:text-center">
            You pay domain renewals and third-party subscriptions directly to the provider.
          </p>
        </div>
      </section>
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="mb-10 text-center">
              <div className="label-eyebrow mb-4">How it works</div>
              <h2 className="font-serif text-4xl text-ivory md:text-5xl">From brief to launch</h2>
            </div>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-3">
            {HOW_IT_WORKS.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06}>
                <div className="h-full surface-panel p-6">
                  <span className="text-xs tracking-widest text-gold-soft" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <h3 className="mt-5 font-serif text-3xl text-ivory">{item.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-ivory/80">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden px-6 py-20">
        <div className="relative mx-auto max-w-6xl">
          <Reveal>
            <div className="text-center">
              <div className="label-eyebrow mb-4">Selected work · South Africa</div>
              <h2 className="font-serif text-3xl text-ivory md:text-4xl">See the sites we built</h2>
            </div>
          </Reveal>
          <div className="mt-8 space-y-10 md:mt-12">
            <Reveal>
              <WebsiteShowcase
                id="dubai-ghost-showcase"
                title="Ghost Portuguese Inspired"
                description="A Ballito restaurant where diners can browse the menu and book a table."
                websiteUrl="https://www.ghostportugueseinspired.co.za/"
                screenshot={GHOST_HOMEPAGE}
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
                description="A KwaZulu-Natal security company where businesses can check coverage and request a site assessment."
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

      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="surface-panel accent-panel p-5 text-center sm:p-7 md:p-10">
              <div className="label-eyebrow mb-3">Already have a website?</div>
              <h2 className="font-serif text-3xl text-ivory">
                Visibility Audit — AED 400 once-off
              </h2>
              <p className="mx-auto mt-4 max-w-2xl font-light leading-relaxed text-ivory/70">
                Find out what’s keeping customers from finding you in local and AI search. We check
                your site for technical issues and prioritise the fixes. Start a monthly plan and
                we’ll credit the audit fee towards your first month.
              </p>
              <a
                href={
                  "https://wa.me/27658839408?text=" +
                  encodeURIComponent(
                    "Hi Saud, I’d like to book the AED 400 Visibility Audit for my Dubai business.",
                  )
                }
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold btn-gold-hover mt-7"
              >
                Book an audit on WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-navy-deep px-6 py-20 md:py-28">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <div className="mb-12 text-center">
              <h2 className="font-serif text-4xl text-ivory md:text-5xl">
                Before you start your project
              </h2>
            </div>
          </Reveal>
          <FaqAccordion items={FAQS} />
        </div>
      </section>
    </>
  );
}
