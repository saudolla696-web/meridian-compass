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
      <section className="px-6 pb-6 pt-32 text-center md:pb-8">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <div className="label-eyebrow mb-5">Packages & Pricing</div>
            <h1 className="font-serif text-4xl leading-tight text-ivory md:text-6xl">
              What will your project cost?
            </h1>
            <p className="mx-auto mt-7 max-w-2xl text-base font-light leading-relaxed text-ivory/70 md:text-[1.05rem]">
              Compare the build fee with the monthly cost of care and marketing. Select a package to
              discuss it directly with Saud.
            </p>
          </Reveal>
        </div>
      </section>

      <section id="website-packages" className="scroll-mt-24 bg-navy-deep px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="text-center">
              <div className="label-eyebrow mb-4">Website + Visibility</div>
              <h2 className="font-serif text-3xl text-ivory md:text-4xl">Website packages</h2>
              <p className="mx-auto mt-4 max-w-2xl font-light leading-relaxed text-ivory/65">
                Each website includes ongoing care. Choose how much help you need with local search,
                AI visibility and call tracking.
              </p>
            </div>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-4 md:mt-12 md:gap-5 lg:grid-cols-3">
            {WEBSITE_PACKAGES.map((pkg, index) => (
              <Reveal key={pkg.name} delay={index * 0.08}>
                <PricingPackageCard
                  pkg={pkg}
                  recommendation={index === 1 ? "Our pick for local leads" : undefined}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="online-stores" className="scroll-mt-24 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="text-center">
              <div className="label-eyebrow mb-4">Online Stores</div>
              <h2 className="font-serif text-3xl text-ivory md:text-4xl">Online store builds</h2>
              <p className="mx-auto mt-4 max-w-2xl font-light leading-relaxed text-ivory/65">
                Start taking orders online. Choose by catalogue size, from your first 30 products to
                a store connected to your stock system.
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
            <div id="store-care" className="mt-16 text-center scroll-mt-28">
              <div className="label-eyebrow mb-4">Store Care</div>
              <h3 className="font-serif text-2xl text-ivory md:text-3xl">Monthly store care</h3>
              <p className="mx-auto mt-4 max-w-2xl font-light leading-relaxed text-ivory/65">
                Keep your store secure and your products up to date while you focus on orders. Care
                is optional, month to month, for stores we build.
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

      <section id="existing-website" className="scroll-mt-24 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="surface-panel accent-panel p-5 text-center sm:p-7 md:p-10">
              <div className="label-eyebrow mb-3">Existing Website?</div>
              <h2 className="font-serif text-3xl text-ivory">Visibility Audit — R1,500 once-off</h2>
              <p className="mx-auto mt-4 max-w-2xl font-light leading-relaxed text-ivory/70">
                Find out what’s holding back enquiries before you pay for a rebuild. We review your
                site, local search and AI visibility. When you start a monthly plan, the audit is
                credited toward your first month.
              </p>
              <Link
                to="/contact"
                search={{ service: "audit" }}
                className="btn-gold btn-gold-hover mt-7"
              >
                Book a Visibility Audit
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="seo-aeo" className="scroll-mt-24 bg-navy-deep px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <div className="text-center">
              <div className="label-eyebrow mb-4">SEO &amp; AEO</div>
              <h2 className="font-serif text-3xl text-ivory md:text-4xl">
                Search visibility plans
              </h2>
              <p className="mx-auto mt-4 max-w-2xl font-light leading-relaxed text-ivory/65">
                Already have a website? Reach buyers searching for your services on Google and Maps.
                Add AI search and call tracking with SEO + AI Growth.
              </p>
            </div>
          </Reveal>
          <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-5 md:grid-cols-2">
            {VISIBILITY_PACKAGES.map((pkg, index) => (
              <Reveal key={pkg.name} delay={index * 0.08}>
                <PricingPackageCard
                  pkg={pkg}
                  id={index === 0 ? "seo-essentials" : "seo-ai-growth"}
                />
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.18}>
            <div className="mt-10 text-center">
              <Link to="/contact" className="btn-gold btn-gold-hover">
                Help me choose a plan
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
