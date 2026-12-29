import { useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [shouldAnimate, setShouldAnimate] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduce || typeof IntersectionObserver === "undefined") return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShouldAnimate(true);
            obs.disconnect();
          }
        });
      },
      // Start just before the section arrives so visible text never jumps back down.
      { rootMargin: "0px 0px 48px", threshold: 0 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [reduce]);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        animation:
          shouldAnimate && !reduce
            ? `content-reveal 550ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}s both`
            : undefined,
      }}
    >
      {children}
    </div>
  );
}
