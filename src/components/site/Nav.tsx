import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Link } from "@tanstack/react-router";

const logoMarkUrl = "/logo-mark.png";

const NAV_LINKS = [
  { to: "/services" as const, label: "Services" },
  { to: "/case-studies" as const, label: "Case Studies" },
  { to: "/about" as const, label: "About" },
  { to: "/insights" as const, label: "Insights" },
  { to: "/pricing" as const, label: "Pricing" },
  { to: "/faq" as const, label: "FAQ" },
];

const SERVICE_AREA_LINKS = [
  { to: "/web-design-durban" as const, label: "Web Design Durban" },
  { to: "/web-design-pietermaritzburg" as const, label: "Web Design Pietermaritzburg" },
  { to: "/web-design-umhlanga" as const, label: "Web Design Umhlanga" },
  { to: "/web-design-pinetown" as const, label: "Web Design Pinetown" },
  { to: "/web-design-ballito" as const, label: "Web Design Ballito" },
];

export function Nav({ showLocalOffers = true }: { showLocalOffers?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const links = showLocalOffers ? NAV_LINKS : NAV_LINKS.filter(({ to }) => to !== "/pricing");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock background scroll while the mobile menu is open
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 motion-safe:transition-colors motion-safe:duration-300 ${scrolled ? "bg-[#0A1628]/85 backdrop-blur-md border-b border-white/5" : "bg-transparent"}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-[68px] flex items-center justify-between">
        <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-2.5">
          <img src={logoMarkUrl} alt="" className="h-7 w-auto" />
          <span className="font-serif text-ivory text-xl tracking-wide leading-none">MERIDIAN</span>
          <span className="text-slate-muted text-[0.6rem] tracking-[0.25em] uppercase mt-1">
            Digital
          </span>
        </Link>
        <div className="flex items-center gap-2 lg:gap-4">
          <nav className="hidden lg:flex items-center gap-6">
            {links.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                className="text-ivory/80 hover:text-gold text-sm tracking-wide transition-colors"
              >
                {l.label}
              </Link>
            ))}
            {showLocalOffers && (
              <Link to="/contact" className="btn-ghost-gold">
                Book a Visibility Audit
              </Link>
            )}
          </nav>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls={open ? "site-menu" : undefined}
            onClick={() => setOpen((o) => !o)}
            className="relative z-[60] -mr-1 grid min-h-11 min-w-11 place-content-center p-2 text-ivory"
          >
            <div
              className="w-6 h-[2px] bg-ivory mb-1.5"
              style={{
                transform: open ? "translateY(7px) rotate(45deg)" : "none",
                transition: reduce ? "none" : "transform .25s",
              }}
            />
            <div
              className="w-6 h-[2px] bg-ivory mb-1.5"
              style={{ opacity: open ? 0 : 1, transition: reduce ? "none" : "opacity .2s" }}
            />
            <div
              className="w-6 h-[2px] bg-ivory"
              style={{
                transform: open ? "translateY(-7px) rotate(-45deg)" : "none",
                transition: reduce ? "none" : "transform .25s",
              }}
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.2 }}
              className="fixed inset-0 top-[68px] bg-black/40 z-[55]"
              onClick={() => setOpen(false)}
              aria-hidden
            />
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: reduce ? 0 : 0.24, ease: "easeOut" }}
              className="fixed inset-x-0 top-[68px] z-[56] max-h-[calc(100dvh-68px)] overflow-x-hidden overflow-y-auto overscroll-contain border-t border-white/5 bg-[#060D18] shadow-2xl xl:inset-x-auto xl:right-6 xl:w-[23rem] xl:border xl:border-white/10"
            >
              <nav
                id="site-menu"
                aria-label="Site menu"
                className="flex flex-col px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6"
              >
                {links.map((l) => (
                  <Link
                    key={l.label}
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className="flex min-h-12 items-center border-b border-white/10 py-2.5 text-base font-medium text-ivory transition-colors active:bg-white/5"
                  >
                    {l.label}
                  </Link>
                ))}
                <div className="pt-5 pb-1 text-xs font-semibold tracking-[0.12em] text-slate-muted uppercase">
                  Service Areas
                </div>
                {SERVICE_AREA_LINKS.map((l) => (
                  <Link
                    key={l.label}
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className="flex min-h-11 items-center border-b border-white/10 py-2.5 text-base text-ivory/85 transition-colors active:bg-white/5"
                  >
                    {l.label}
                  </Link>
                ))}
                <div className="mt-3">
                  <Link
                    to="/admin/login"
                    onClick={() => setOpen(false)}
                    className="inline-flex min-h-11 items-center gap-2 text-base text-ivory/85 transition-colors hover:text-gold-soft"
                  >
                    <span aria-hidden="true">↗</span>
                    Admin sign in
                  </Link>
                </div>
                {showLocalOffers && (
                  <Link
                    to="/contact"
                    onClick={() => setOpen(false)}
                    className="btn-ghost-gold self-start mt-5 mb-2"
                  >
                    Book a Visibility Audit
                  </Link>
                )}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
