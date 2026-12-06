import { createFileRoute, Link } from "@tanstack/react-router";
import { PricingPackageCard } from "../components/site/PricingPackageCard";
import { Reveal } from "../components/site/Reveal";
import {
  ECOMMERCE_BUILDS,
  ECOMMERCE_CARE,
  VISIBILITY_PACKAGES,
  WEBSITE_PACKAGES,
} from "../lib/pricing";
import { buildBreadcrumbJsonLd, SITE_URL } from "../lib/site-content";

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Pricing", path: "/pricing" },
]);

const pricingSections = [
  { href: "#online-stores", label: "Online store" },
  { href: "#website-packages", label: "New website" },
  { href: "#existing-website", label: "Improve an existing site" },
  { href: "#seo-aeo", label: "SEO & AEO" },
] as const;

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Website Design & SEO Pricing | Meridian Digital" },
      {
        name: "description",
        content:
          "Clear website design, online store, SEO and AI visibility pricing for South African businesses. Choose a package that fits where you are today.",
      },
      { property: "og:title", content: "Packages & Pricing | Meridian Digital" },
      {
        property: "og:description",
        content: "Website design, SEO and AI visibility packages with clear monthly retainers.",
      },
      { property: "og:url", content: `${SITE_URL}/pricing` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/pricing` }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(breadcrumbJsonLd) }],
  }),
  component: PricingPage,
});

function PricingPage() {
  return (
    <>
      <section className="px-6 pb-16 pt-32 text-center md:pb-20">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <div className="label-eyebrow mb-5">Packages & Pricing</div>
            <h1 className="font-serif text-4xl leading-tight text-ivory md:text-6xl">
              Website and search packages
            </h1>
            <p className="mx-auto mt-7 max-w-2xl text-base font-light leading-relaxed text-ivory/70 md:text-[1.05rem]">
              Compare once-off builds, monthly plans and the Visibility Audit. Each package shows
              the price and what’s included.
            </p>
            <nav
              aria-label="Choose a pricing section"
              className="mx-auto mt-7 grid gap-2 sm:grid-cols-2 md:grid-cols-4"
            >
              {pricingSections.map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  className="flex min-h-12 items-center justify-between gap-3 border border-gold/35 bg-navy-deep/35 px-4 py-3 text-left text-base font-semibold text-gold-soft transition-colors hover:border-gold hover:bg-navy-deep/70 sm:text-sm"
                >
                  {label}
                  <span aria-hidden="true">↓</span>
                </a>
              ))}
            </nav>
          </Reveal>
        </div>
      </section>

      <section id="online-stores" className="scroll-mt-24 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="text-center">
              <div className="label-eyebrow mb-4">Online Stores</div>
              <h2 className="font-serif text-3xl text-ivory md:text-4xl">
                Sell online, without the guesswork.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl font-light leading-relaxed text-ivory/65">
                E-commerce websites for South African businesses. Pick the build that matches your
                catalogue, then decide whether you want us to look after the store once it is live.
              </p>
            </div>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-4 md:mt-12 md:gap-5 lg:grid-cols-3">
            {ECOMMERCE_BUILDS.map((pkg, index) => (
              <Reveal key={pkg.name} delay={index * 0.08}>
                <PricingPackageCard pkg={pkg} />
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="mt-16 text-center">
              <div className="label-eyebrow mb-4">Store Care</div>
              <h3 className="font-serif text-2xl text-ivory md:text-3xl">
                Keep the store safe, current and selling.
              </h3>
              <p className="mx-auto mt-4 max-w-2xl font-light leading-relaxed text-ivory/65">
                Optional monthly care for stores we build. Month-to-month, with a plain monthly
                summary of what we did.
              </p>
            </div>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-4 md:mt-10 md:gap-5 lg:grid-cols-3">
            {ECOMMERCE_CARE.map((pkg, index) => (
              <Reveal key={pkg.name} delay={index * 0.08}>
                <PricingPackageCard pkg={pkg} />
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-8 max-w-3xl text-sm leading-relaxed text-slate-muted sm:text-center">
              Extra work beyond the included hours is R550 an hour, quoted before we start. Unused
              hours do not roll over. Platform subscriptions, payment gateway fees, domain renewals
              and premium plugin licences are paid by you directly to the provider.
            </p>
          </Reveal>
        </div>
      </section>

      <section id="website-packages" className="scroll-mt-24 bg-[#0c1a30]/70 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="text-center">
              <div className="label-eyebrow mb-4">Website + Visibility</div>
              <h2 className="font-serif text-3xl text-ivory md:text-4xl">
                Start with the right foundation.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl font-light leading-relaxed text-ivory/65">
                For a new website or one that needs replacing. Get Online includes monthly website
                care. Get Found and Get Chosen have a lower upfront build fee and a higher monthly
                fee for ongoing search work.
              </p>
            </div>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-4 md:mt-12 md:gap-5 lg:grid-cols-3">
            {WEBSITE_PACKAGES.map((pkg, index) => (
              <Reveal key={pkg.name} delay={index * 0.08}>
                <PricingPackageCard pkg={pkg} />
              </Reveal>
            ))}
          </div>
          <div className="mt-8 text-center">
            <a
              href="mailto:saud@meridiandigital.co.za?subject=New%20website%20enquiry"
              className="btn-gold btn-gold-hover"
            >
              Discuss a new website
            </a>
          </div>
        </div>
      </section>

      <section id="existing-website" className="scroll-mt-24 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="border border-gold/30 bg-[#11203A] p-5 text-center sm:p-7 md:p-10">
              <div className="label-eyebrow mb-3">Existing Website?</div>
              <h2 className="font-serif text-3xl text-ivory">Visibility Audit — R1,500 once-off</h2>
              <p className="mx-auto mt-4 max-w-2xl font-light leading-relaxed text-ivory/70">
                We check your technical health, local search presence and AI visibility before we
                recommend a plan. If you proceed, the audit is credited toward your first month.
              </p>
              <Link to="/contact" className="btn-gold btn-gold-hover mt-7">
                Book a Visibility Audit
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="seo-aeo" className="scroll-mt-24 bg-[#0c1a30]/70 px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <div className="text-center">
              <div className="label-eyebrow mb-4">SEO &amp; AEO</div>
              <h2 className="font-serif text-3xl text-ivory md:text-4xl">
                Grow what you already have.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl font-light leading-relaxed text-ivory/65">
                For existing sites that need to show up more consistently in Google, Maps and AI
                search results.
              </p>
            </div>
          </Reveal>
          <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-5 md:grid-cols-2">
            {VISIBILITY_PACKAGES.map((pkg, index) => (
              <Reveal key={pkg.name} delay={index * 0.08}>
                <PricingPackageCard pkg={pkg} />
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.18}>
            <div className="mt-10 text-center">
              <Link to="/contact" className="btn-gold btn-gold-hover">
                Talk Through Your Package
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
