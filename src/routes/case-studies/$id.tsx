import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Reveal } from "../../components/site/Reveal";
import { WebsiteShowcase } from "../../components/site/WebsiteShowcase";
import { CASE_STUDIES, SITE_URL, buildBreadcrumbJsonLd } from "../../lib/site-content";

export const Route = createFileRoute("/case-studies/$id")({
  loader: ({ params }) => {
    const study = CASE_STUDIES.find((c) => c.id === params.id);
    if (!study) throw notFound();
    return study;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const title =
      loaderData.pageTitle ?? `${loaderData.name} Website Case Study | Meridian Digital`;
    const description =
      loaderData.id === "interceptor-rapid-response"
        ? "How Meridian Digital built Interceptor Rapid Response’s first website, set up company email and prepared the site for Google and AI search."
        : loaderData.body;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: `${SITE_URL}/case-studies/${loaderData.id}` },
        ...(loaderData.image
          ? [
              { property: "og:image", content: `${SITE_URL}${loaderData.image}` },
              { property: "og:image:alt", content: `${loaderData.name} website capture` },
            ]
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
  return (
    <section className="px-4 py-28 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mx-auto mb-10 max-w-4xl">
            <div className="label-eyebrow mb-4">Case Study</div>
            <h1 className="font-serif text-ivory text-4xl md:text-5xl mb-3">{study.name}</h1>
            <p className="text-slate-muted text-sm tracking-wide">{study.meta}</p>
            <p className="mt-4 max-w-2xl leading-relaxed text-ivory/75">
              {isInterceptor
                ? "We built the Durban commercial security company’s first website so businesses across KwaZulu-Natal could check its guarding and site coverage and request a site assessment."
                : study.body}
            </p>
          </div>
        </Reveal>
        <WebsiteShowcase
          {...study.showcase}
          headingAs="h2"
          websiteUrl={study.websiteUrl ?? `https://${study.domain}`}
          className="mb-10"
        />
        {study.disclosure && (
          <Reveal delay={0.15}>
            <div className="surface-panel accent-panel p-6 mb-10">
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
                  <h2 className="font-serif text-ivory text-xl mb-2">How the site builds trust</h2>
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
          <Link
            to="/contact"
            search={{ service: "web-design" }}
            className="btn-gold btn-gold-hover"
          >
            Get a quote for my website
          </Link>
          {isInterceptor ? (
            <Link to="/web-design-pietermaritzburg" className="btn-ghost-gold">
              Web design for Pietermaritzburg businesses
            </Link>
          ) : (
            <Link to="/web-design-ballito" className="btn-ghost-gold">
              Web design for Ballito businesses
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
