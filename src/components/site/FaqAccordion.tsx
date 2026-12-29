import { useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "./Reveal";

export type FaqItem = { q: string; a: string; link?: { href: string; label: string } };

export function buildFaqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const panelPrefix = useId();
  const reduce = useReducedMotion();
  return (
    <div className="faq-list space-y-3">
      {items.map((f, i) => {
        const isOpen = open === i;
        const panelId = `${panelPrefix}-${i}`;
        return (
          <Reveal key={f.q} className="surface-panel px-5 sm:px-7">
            <div>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="w-full flex items-start justify-between gap-6 text-left py-5 group"
              >
                <span className="font-serif text-ivory text-lg md:text-xl group-hover:text-gold-soft transition-colors">
                  {f.q}
                </span>
                <span
                  aria-hidden="true"
                  className="text-gold text-2xl leading-none mt-1 shrink-0 motion-safe:transition-transform motion-safe:duration-300"
                  style={{ transform: isOpen ? "rotate(45deg)" : "rotate(0deg)" }}
                >
                  +
                </span>
              </button>
              <motion.div
                id={panelId}
                initial={false}
                animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                transition={{ duration: reduce ? 0 : 0.3 }}
                className="overflow-hidden"
                aria-hidden={!isOpen}
                inert={!isOpen}
              >
                <p className="text-ivory/70 leading-relaxed font-light pb-6 pr-10 text-[0.95rem]">
                  {f.a}
                  {f.link && (
                    <>
                      {" "}
                      <a href={f.link.href} className="text-gold-soft underline underline-offset-4">
                        {f.link.label}
                      </a>
                    </>
                  )}
                </p>
              </motion.div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
