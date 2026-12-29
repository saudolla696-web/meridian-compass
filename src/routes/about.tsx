import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "../components/site/Reveal";
import { ORGANIZATION_ID, SITE_URL, STEPS, buildBreadcrumbJsonLd } from "../lib/site-content";

import { Founder } from "../components/site/Founder";

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
]);

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  url: `${SITE_URL}/about`,
  name: "About Meridian Digital",
  mainEntity: { "@id": ORGANIZATION_ID },
};

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Meridian Digital | Web Design, SEO & AEO in KwaZulu-Natal" },
      {
        name: "description",
        content:
          "Meet the person behind Meridian Digital: who runs it, where it is based, how we work, and what we are upfront about.",
      },
      { property: "og:title", content: "About Meridian Digital" },
      {
        property: "og:description",
        content: "Who runs Meridian Digital, where we are based and how we work.",
      },
      { property: "og:url", content: `${SITE_URL}/about` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/about` }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(breadcrumbJsonLd) },
      { type: "application/ld+json", children: JSON.stringify(aboutJsonLd) },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="px-6 pb-16 pt-32 md:pb-20">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <div className="label-eyebrow mb-5">About</div>
            <h1
              id="saud-zeyn-olla"
              className="scroll-mt-28 font-serif text-4xl leading-tight text-ivory md:text-6xl"
            >
              Work directly with <span className="text-gold-soft">Meridian’s founder.</span>
            </h1>
            <Founder />
            <p className="mt-7 text-base leading-relaxed text-ivory/80 md:text-lg">
              I’m Saud Zeyn Olla. When you hire Meridian, you work with me from the first
              conversation to launch. We’ll agree on what the site needs to do, what it will cost
              and how we’ll measure progress.
            </p>
            <Link to="/contact" className="btn-gold btn-gold-hover mt-7">
              Discuss my project
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="bg-navy-deep px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <h2 className="font-serif text-3xl text-ivory md:text-4xl">
              What should your website earn you?
            </h2>
            <p className="mt-5 font-light leading-relaxed text-ivory/70">
              A booked consultation, a request for a site visit or a paid order gives us a clear
              goal for your website. We work backwards from that goal to the search that brings a
              buyer to you, then build the pages they need to decide.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <h2 className="font-serif text-3xl text-ivory md:text-4xl">Business details</h2>
            <dl className="surface-panel mt-8 grid gap-6 p-7 text-sm sm:grid-cols-2 font-light leading-relaxed text-ivory/75">
              <div>
                <dt className="label-eyebrow mb-1">Trading as</dt>
                <dd>Meridian Digital</dd>
              </div>
              <div>
                <dt className="label-eyebrow mb-1">Operated by</dt>
                <dd>Saud Zeyn Olla, sole proprietor</dd>
              </div>
              <div>
                <dt className="label-eyebrow mb-1">Based in</dt>
                <dd>Durban, KwaZulu-Natal, South Africa</dd>
              </div>
              <div>
                <dt className="label-eyebrow mb-1">Contact</dt>
                <dd>
                  <a href="tel:+27658839408" className="text-gold hover:text-gold-soft">
                    065 883 9408
                  </a>{" "}
                  ·{" "}
                  <a
                    href="mailto:info@meridiandigital.co.za"
                    className="text-gold hover:text-gold-soft"
                  >
                    info@meridiandigital.co.za
                  </a>
                </dd>
              </div>
              <div>
                <dt className="label-eyebrow mb-1">Reach Saud directly</dt>
                <dd>
                  <a
                    href="mailto:saud@meridiandigital.co.za"
                    className="text-gold hover:text-gold-soft"
                  >
                    saud@meridiandigital.co.za
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="bg-navy-deep px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <h2 className="font-serif text-3xl text-ivory md:text-4xl">How we work</h2>
          </Reveal>
          <ol className="mt-8 space-y-6">
            {STEPS.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.06}>
                <li className="surface-panel flex gap-5 p-6">
                  <span className="font-serif text-2xl text-gold">{i + 1}</span>
                  <div>
                    <h3 className="font-serif text-xl text-ivory">{step.title}</h3>
                    <p className="mt-1 text-sm font-light leading-relaxed text-ivory/65">
                      {step.body}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <h2 className="font-serif text-3xl text-ivory md:text-4xl">What you can expect</h2>
            <ul className="mt-8 space-y-4 font-light leading-relaxed text-ivory/70">
              <li>You’ll review the site on your own devices before you approve the launch.</li>
              <li>
                See how we built a first website for a KwaZulu-Natal security company in the{" "}
                <Link
                  to="/case-studies/$id"
                  params={{ id: "interceptor-rapid-response" }}
                  className="text-gold hover:text-gold-soft underline underline-offset-2"
                >
                  Interceptor Rapid Response case study
                </Link>
                .
              </li>
              <li>
                SEO Essentials is month-to-month with no lock-in. We explain the terms of any other
                package before work begins.
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-navy-deep px-6 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <div className="surface-panel accent-panel p-7 md:p-10">
              <h2 className="font-serif text-3xl text-ivory">
                Start with a R1,500 Visibility Audit
              </h2>
              <p className="mx-auto mt-4 max-w-xl font-light leading-relaxed text-ivory/70">
                A clear, honest look at your website, local search and AI visibility, credited
                toward your first month if you proceed.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-4">
                <Link
                  to="/contact"
                  search={{ service: "audit" }}
                  className="btn-gold btn-gold-hover"
                >
                  Book a Visibility Audit
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
