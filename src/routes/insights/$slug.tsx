import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { Reveal } from "../../components/site/Reveal";
import { AuditCta } from "../../components/site/AuditCta";
import { INSIGHTS } from "../../lib/insights-content";
import {
  SITE_URL,
  ORGANIZATION_ID,
  FOUNDER_ID,
  buildBreadcrumbJsonLd,
} from "../../lib/site-content";

export const Route = createFileRoute("/insights/$slug")({
  loader: ({ params }) => {
    const post = INSIGHTS.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const title = `${loaderData.title} | Meridian Digital Insights`;
    const url = `${SITE_URL}/insights/${loaderData.slug}`;
    const blogPostingJsonLd = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: loaderData.title,
      description: loaderData.excerpt,
      datePublished: loaderData.date,
      dateModified: loaderData.updatedOn,
      author: { "@type": "Person", "@id": FOUNDER_ID, name: "Saud Zeyn Olla", url: FOUNDER_ID },
      publisher: { "@id": ORGANIZATION_ID },
      mainEntityOfPage: url,
      url,
    };
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.excerpt },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.excerpt },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        { type: "application/ld+json", children: JSON.stringify(blogPostingJsonLd) },
        {
          type: "application/ld+json",
          children: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Insights", path: "/insights" },
              { name: loaderData.title, path: `/insights/${loaderData.slug}` },
            ]),
          ),
        },
      ],
    };
  },
  component: InsightPost,
});

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-ZA", {
    timeZone: "Africa/Johannesburg",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function InsightPost() {
  const post = Route.useLoaderData();
  return (
    <>
      <section className="py-28 px-6">
        <article className="max-w-2xl mx-auto">
          <Reveal>
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-4 text-xs uppercase tracking-[0.2em] text-slate-muted">
                <span>{post.category}</span>
                <span aria-hidden>·</span>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
              </div>
              <h1 className="font-serif text-ivory text-4xl md:text-5xl leading-tight">
                {post.title}
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-ivory/75">
                By{" "}
                <Link
                  to="/about"
                  hash="saud-zeyn-olla"
                  className="text-gold-soft underline underline-offset-4"
                >
                  Saud Zeyn Olla
                </Link>
                , founder of Meridian Digital. Updated{" "}
                <time dateTime={post.updatedOn}>{formatDate(post.updatedOn)}</time>.
              </p>
            </div>
          </Reveal>

          <div className="space-y-6">
            {post.body.map((paragraph, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <p className="text-ivory/70 leading-relaxed font-light text-lg">{paragraph}</p>
              </Reveal>
            ))}
            <h2 className="font-serif text-2xl text-ivory">A practical example</h2>
            <p className="text-lg font-light leading-relaxed text-ivory/75">
              {post.example}
              {post.exampleLink && (
                <>
                  {" "}
                  <a
                    href={post.exampleLink.href}
                    className="text-gold-soft underline underline-offset-4"
                  >
                    {post.exampleLink.label}
                  </a>
                  .
                </>
              )}
            </p>
            <p className="text-ivory/75">
              <Link to={post.serviceTo} className="text-gold-soft underline underline-offset-4">
                {post.serviceLabel}
              </Link>
              .
            </p>
            <p className="text-sm text-ivory/75">
              Further reading{" "}
              <a href={post.source.href} className="text-gold-soft underline underline-offset-4">
                {post.source.label}
              </a>
              .
            </p>
          </div>

          <Reveal delay={0.1}>
            <div className="mt-14 pt-8 border-t border-white/5">
              <Link
                to="/insights"
                className="text-gold hover:text-gold-soft text-sm tracking-wide transition-colors"
              >
                ← Back to Insights
              </Link>
            </div>
          </Reveal>
        </article>
      </section>

      <AuditCta />
    </>
  );
}
