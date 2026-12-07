import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Reveal } from "../../components/site/Reveal";
import { PROOF_CONTENT } from "../../lib/proof-content";
import {
  CASE_STUDIES,
  SITE_URL,
  buildBreadcrumbJsonLd,
  type CaseStudy,
} from "../../lib/site-content";

const ghostCaseStudy: CaseStudy = {
  id: "ghost-portuguese-inspired",
  domain: "ghostportugueseinspired.co.za",
  initials: "GPI",
  name: "Ghost Portuguese Inspired",
  meta: "Portuguese-Inspired Restaurant · Ballito, KwaZulu-Natal",
  body: "Restaurant website built for Ghost Portuguese Inspired in Ballito, with the menu, table enquiries, location and WhatsApp contact on the first screen.",
  image: "/proof-ghost-portuguese-inspired.png",
};

export const Route = createFileRoute("/case-studies/$id")({
  loader: ({ params }) => {
    if (params.id === ghostCaseStudy.id) {
      return ghostCaseStudy;
    }
    const study = CASE_STUDIES.find((c) => c.id === params.id);
    if (!study) throw notFound();
    return study;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const title = `${loaderData.name} Website Case Study | Meridian Digital`;
    const isGhost = loaderData.id === ghostCaseStudy.id;
    const description = isGhost
      ? loaderData.body
      : "How Meridian Digital built Interceptor Rapid Response’s first website, set up company email and prepared the site for Google and AI search.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        ...(isGhost ? [{ name: "robots", content: "noindex, follow" }] : []),
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: `${SITE_URL}/case-studies/${loaderData.id}` },
        ...(loaderData.image
          ? [{ property: "og:image", content: `${SITE_URL}${loaderData.image}` }]
          : []),
      ],
      links: [{ rel: "canonical", href: `${SITE_URL}/case-studies/${loaderData.id}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Case Studies", path: "/case-studies" },
              { name: loaderData.name, path: `/case-studies/${loaderData.id}` },
            ]),
          ),
        },
      ],
    };
  },
  component: CaseStudyPage,
});

function CaseStudyPage() {
  const study = Route.useLoaderData();
  const isInterceptor = study.id === "interceptor-rapid-response";
  const homepage = PROOF_CONTENT.caseStudy.fullPageScreenshot;
  return (
    <section className="px-4 py-28 sm:px-6">
      <div className={isInterceptor ? "mx-auto max-w-6xl" : "mx-auto max-w-4xl"}>
        <Reveal>
          <div className="mx-auto mb-10 max-w-4xl">
            <div className="label-eyebrow mb-4">Case Study</div>
            <h1 className="font-serif text-ivory text-4xl md:text-5xl mb-3">{study.name}</h1>
            <p className="text-slate-muted text-sm tracking-wide">{study.meta}</p>
            {isInterceptor && (
              <p className="mt-4 max-w-2xl leading-relaxed text-ivory/75">
                We built the Durban commercial security company’s first website so businesses across
                KwaZulu-Natal could check its guarding and site coverage and request a site
                assessment.
              </p>
            )}
          </div>
        </Reveal>
        {isInterceptor ? (
          <div className="mb-10 overflow-hidden rounded-xl border border-white/15 bg-navy text-ivory shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 px-4 py-5 sm:px-7">
              <div>
                <h2 id="interceptor-showcase" className="font-serif text-3xl">
                  Interceptor website showcase
                </h2>
                <p
                  id="interceptor-showcase-help"
                  className="mt-1 text-sm leading-relaxed text-slate-muted"
                >
                  Scroll inside to see the full homepage. Phone numbers are redacted.
                </p>
              </div>
              <div className="flex flex-wrap gap-x-5">
                <a
                  href={homepage.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4"
                >
                  View full-size capture
                </a>
                <a
                  href={`https://${study.domain}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4"
                >
                  Open live website
                </a>
              </div>
            </div>
            <div
              role="region"
              tabIndex={0}
              aria-labelledby="interceptor-showcase"
              aria-describedby="interceptor-showcase-help"
              className="max-h-[min(76svh,46rem)] overflow-y-auto border-t border-white/15 [color-scheme:dark] [scrollbar-gutter:stable] focus-visible:outline-offset-[-3px]"
            >
              <img
                src={homepage.src}
                srcSet={`${homepage.smallSrc} ${homepage.smallWidth}w, ${homepage.src} ${homepage.width}w`}
                sizes="(min-width: 1200px) 1152px, calc(100vw - 2rem)"
                width={homepage.width}
                height={homepage.height}
                alt="Full desktop capture of the Interceptor homepage, from its navigation and hero through services, coverage, site assessment and footer."
                className="block h-auto w-full"
                decoding="async"
              />
            </div>
          </div>
        ) : (
          <Reveal delay={0.1}>
            <div className="bg-[#0c1a30] border border-white/8 overflow-hidden mb-10">
              <div className="bg-[#060D18] border-b border-white/8 px-4 py-2.5 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#3a4a60]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#3a4a60]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#3a4a60]" />
                <div className="ml-3 flex-1 bg-[#0A1628] rounded-sm px-3 py-1 text-[0.7rem] text-slate-muted truncate font-mono">
                  {study.domain}
                </div>
              </div>
              <div
                className="relative aspect-[16/9] flex items-center justify-center overflow-hidden"
                style={{
                  background: "linear-gradient(135deg, #0A1628 0%, #11203A 60%, #0c1a30 100%)",
                }}
              >
                {study.image ? (
                  <img
                    src={study.image}
                    alt={`${study.name} website screenshot`}
                    className="absolute inset-0 w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                ) : (
                  <span className="font-serif italic text-gold-soft/40 text-8xl select-none">
                    {study.initials}
                  </span>
                )}
              </div>
            </div>
          </Reveal>
        )}
        {study.disclosure && (
          <Reveal delay={0.15}>
            <div className="bg-[#11203A] border border-gold/25 p-6 mb-10">
              <p className="text-ivory/85 leading-relaxed font-light text-[0.95rem]">
                {study.disclosure}
              </p>
            </div>
          </Reveal>
        )}

        {study.brief || study.whatWeBuilt || study.trustEngineering || study.results ? (
          <div className="mx-auto max-w-4xl space-y-10">
            {study.brief && (
              <Reveal delay={0.2}>
                <div>
                  <h2 className="font-serif text-ivory text-xl mb-2">Before the build</h2>
                  <p className="text-ivory/70 leading-relaxed font-light">{study.brief}</p>
                </div>
              </Reveal>
            )}
            {study.whatWeBuilt && (
              <Reveal delay={0.25}>
                <div>
                  <h2 className="font-serif text-ivory text-xl mb-2">What we built</h2>
                  <p className="text-ivory/70 leading-relaxed font-light">{study.whatWeBuilt}</p>
                </div>
              </Reveal>
            )}
            {study.trustEngineering && (
              <Reveal delay={0.3}>
                <div>
                  <h2 className="font-serif text-ivory text-xl mb-2">Trust engineering</h2>
                  <p className="text-ivory/70 leading-relaxed font-light">
                    {study.trustEngineering}
                  </p>
                </div>
              </Reveal>
            )}
            {study.results && (
              <Reveal delay={0.35}>
                <div>
                  <h2 className="font-serif text-ivory text-xl mb-2">Results</h2>
                  <p className="text-ivory/70 leading-relaxed font-light">{study.results}</p>
                  {isInterceptor && (
                    <p className="mt-3 text-sm leading-relaxed text-ivory/75">
                      These figures describe visibility and clicks in Google web search during the
                      supplied three-month report. The separate 17 July snapshot is a single day.
                      Enquiry counts and AI citations were outside this report.
                    </p>
                  )}
                </div>
              </Reveal>
            )}
          </div>
        ) : (
          <Reveal delay={0.2}>
            <p className="text-ivory/70 leading-relaxed font-light text-lg">{study.body}</p>
          </Reveal>
        )}
        <div className="mx-auto mt-10 flex max-w-4xl flex-col items-start gap-3 sm:flex-row">
          {!isInterceptor && (
            <a
              href={`https://${study.domain}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost-gold"
            >
              Visit the live website
            </a>
          )}
          <Link to="/contact" className="btn-gold btn-gold-hover">
            Discuss your website
          </Link>
          {isInterceptor && (
            <Link to="/web-design-pietermaritzburg" className="btn-ghost-gold">
              Web design for Pietermaritzburg businesses
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
