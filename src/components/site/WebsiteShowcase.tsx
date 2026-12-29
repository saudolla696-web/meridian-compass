import { cn } from "../../lib/utils";
import type { WebsiteScreenshot } from "../../lib/proof-content";

type WebsiteShowcaseProps = {
  id: string;
  title: string;
  headingAs?: "h2" | "h3";
  description: string;
  websiteUrl: string;
  screenshot: WebsiteScreenshot;
  sizes?: string;
  alt: string;
  loading?: "eager" | "lazy";
  className?: string;
};

export function WebsiteShowcase({
  id,
  title,
  headingAs: Heading = "h3",
  description,
  websiteUrl,
  screenshot,
  sizes = "(min-width: 1200px) 1152px, calc(100vw - 2rem)",
  alt,
  loading,
  className,
}: WebsiteShowcaseProps) {
  const descriptionId = `${id}-help`;
  const mobile = screenshot.mobile;
  const captureLink = "min-h-11 items-center text-sm font-semibold underline underline-offset-4";

  return (
    <div className={cn(className, "overflow-hidden surface-panel text-ivory shadow-lg")}>
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 px-4 py-5 sm:px-7">
        <div>
          <Heading id={id} className="font-serif text-3xl">
            {title}
          </Heading>
          <p id={descriptionId} className="mt-1 text-sm leading-relaxed text-slate-muted">
            {description}
          </p>
        </div>
        <div className="flex flex-wrap gap-x-5">
          <a
            href={screenshot.src}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(captureLink, mobile ? "hidden sm:inline-flex" : "inline-flex")}
          >
            View full page
          </a>
          {mobile && (
            <a
              href={mobile.src}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(captureLink, "inline-flex sm:hidden")}
            >
              View full page
            </a>
          )}
          <a
            href={websiteUrl}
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
        aria-labelledby={id}
        aria-describedby={descriptionId}
        className="max-h-[min(76svh,46rem)] overflow-y-auto border-t border-white/15 [color-scheme:dark] [scrollbar-gutter:stable] focus-visible:outline-offset-[-3px]"
      >
        <picture>
          {mobile && (
            <source
              media="(width < 40rem)"
              srcSet={mobile.src}
              width={mobile.width}
              height={mobile.height}
            />
          )}
          <img
            src={screenshot.src}
            srcSet={`${screenshot.smallSrc} ${screenshot.smallWidth}w, ${screenshot.src} ${screenshot.width}w`}
            sizes={sizes}
            width={screenshot.width}
            height={screenshot.height}
            alt={alt}
            className="block h-auto w-full"
            decoding="async"
            loading={loading}
          />
        </picture>
      </div>
    </div>
  );
}
