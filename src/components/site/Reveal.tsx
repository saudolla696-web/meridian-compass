import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

let observer: IntersectionObserver | undefined;

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    observer ??= new IntersectionObserver(
      (entries, observer) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          // Skip initial viewport content and jumps straight to a deep link.
          if (
            entry.boundingClientRect.top >= window.innerHeight - 24 &&
            !document.body.classList.contains("motion-paused")
          ) {
            entry.target.classList.add("reveal-in");
          }
        }
      },
      { rootMargin: "0px 0px 72px" },
    );
    // Discard the one-shot class so toggling motion cannot replay old reveals.
    const finish = (event: AnimationEvent) => {
      if (event.target === el) el.classList.remove("reveal-in");
    };
    el.addEventListener("animationend", finish);
    el.addEventListener("animationcancel", finish);
    observer.observe(el);
    return () => {
      observer?.unobserve(el);
      el.removeEventListener("animationend", finish);
      el.removeEventListener("animationcancel", finish);
    };
  }, []);
  return (
    <div
      ref={ref}
      className={className}
      style={{ "--delay": Math.min(delay, 0.12) + "s" } as CSSProperties}
    >
      {children}
    </div>
  );
}
