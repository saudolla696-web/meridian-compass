import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "../components/site/Reveal";
import { ORGANIZATION_ID, SITE_URL, buildBreadcrumbJsonLd } from "../lib/site-content";

/** Set to the founder headshot path once the photo is in /public. */
const FOUNDER_PHOTO: string | null = null;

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

const STEPS = [
  {
    title: "Start with a R1,500 Visibility Audit",
    body: "If you already have a website, we review its technical health, local search presence and AI visibility. If you go ahead with a monthly plan, the audit is credited toward your first month.",
  },
  {
    title: "Get a plain-English plan",
    body: "We tell you what is working, what is not, and whether the site needs rebuilding, before recommending anything.",
  },
  {
    title: "Nothing goes live without your sign-off",
    body: "You see the work before it launches and you approve it.",
  },
  {
    title: "Get a monthly report",
    body: "On monthly plans, each month you see what we did and what moved.",
  },
];

function AboutPage() {
  return (
    <>
      <section className="px-6 pb-16 pt-32 md:pb-20">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <div className="label-eyebrow mb-5">About</div>
            <h1 className="font-serif text-4xl leading-tight text-ivory md:text-6xl">
              Who runs <span className="italic text-gold-soft">Meridian Digital</span>
            </h1>
            <div className={FOUNDER_PHOTO ? "mt-8 flex flex-col gap-8 md:flex-row" : "mt-8"}>
              {FOUNDER_PHOTO ? (
                <img
                  src={FOUNDER_PHOTO}
                  alt="Saud Zeyn Olla, founder of Meridian Digital"
                  width={220}
                  height={220}
                  className="h-[220px] w-[220px] shrink-0 object-cover"
                />
              ) : null}
              <p className="text-base font-light leading-relaxed text-ivory/70 md:text-[1.05rem]">
                Meridian Digital is run by Saud Zeyn Olla from Durban, KwaZulu-Natal. If you contact
                us, you are dealing with the person who runs the business, not a call centre.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-white/5 bg-[#0c1a30]/70 px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <h2 className="font-serif text-3xl text-ivory md:text-4xl">
              Why Meridian Digital exists
            </h2>
            <p className="mt-5 font-light leading-relaxed text-ivory/70">
              A common story among small businesses: a website that was built once, never found by
              anyone, and never explained. Meridian Digital exists to build sites that load fast,
              work on every phone, and show up when people nearby search for what you do, in Google,
              on the map and in AI assistants, with every step explained in plain language.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <h2 className="font-serif text-3xl text-ivory md:text-4xl">Who you are paying</h2>
            <dl className="mt-8 space-y-4 text-sm font-light leading-relaxed text-ivory/75">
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
                    href="https://wa.me/27658839408"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gold hover:text-gold-soft"
                  >
                    WhatsApp
                  </a>{" "}
                  ·{" "}
                  <a
                    href="mailto:sales@meridiandigital.co.za"
                    className="text-gold hover:text-gold-soft"
                  >
                    sales@meridiandigital.co.za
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
                  . For general questions:{" "}
                  <a
                    href="mailto:info@meridiandigital.co.za"
                    className="text-gold hover:text-gold-soft"
                  >
                    info@meridiandigital.co.za
                  </a>
                  .
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-white/5 bg-[#0c1a30]/70 px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <h2 className="font-serif text-3xl text-ivory md:text-4xl">How we work</h2>
          </Reveal>
          <ol className="mt-8 space-y-6">
            {STEPS.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.06}>
                <li className="flex gap-5">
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
            <h2 className="font-serif text-3xl text-ivory md:text-4xl">
              What we are upfront about
            </h2>
            <ul className="mt-8 space-y-4 font-light leading-relaxed text-ivory/70">
              <li>
                Meridian Digital is a young agency. We would rather say so than pretend otherwise.
              </li>
              <li>
                Interceptor Rapid Response, a PSIRA-registered security company, is a paying client
                owned by a member of our founder&apos;s family. We show it because it is a real,
                live build, and we disclose the relationship on{" "}
                <Link
                  to="/case-studies/$id"
                  params={{ id: "interceptor-rapid-response" }}
                  className="text-gold hover:text-gold-soft underline underline-offset-2"
                >
                  its case study page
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

      <section className="border-t border-white/5 bg-[#0c1a30]/70 px-6 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <div className="border border-gold/30 bg-[#11203A] p-7 md:p-10">
              <h2 className="font-serif text-3xl text-ivory">
                Start with a R1,500 Visibility Audit
              </h2>
              <p className="mx-auto mt-4 max-w-xl font-light leading-relaxed text-ivory/70">
                A clear, honest look at your website, local search and AI visibility, credited
                toward your first month if you proceed.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-4">
                <Link to="/contact" className="btn-gold btn-gold-hover">
                  Book a Visibility Audit
                </Link>
                <a
                  href="https://wa.me/27658839408"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost-gold"
                >
                  WhatsApp Us
                </a>
                <a href="tel:+27658839408" className="btn-ghost-gold">
                  065 883 9408
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
