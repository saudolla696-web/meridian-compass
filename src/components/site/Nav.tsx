import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Link, useLocation } from "@tanstack/react-router";

const logoMarkUrl = "/logo-mark.png";

const NAV_LINKS = [
  { to: "/pricing" as const, label: "Pricing" },
  { to: "/service-areas" as const, label: "Locations" },
  { to: "/case-studies" as const, label: "Case Studies" },
  { to: "/about" as const, label: "About" },
  { to: "/insights" as const, label: "Insights" },
  { to: "/faq" as const, label: "FAQ" },
];

export function Nav({ showLocalOffers = true }: { showLocalOffers?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation({ select: (current) => current.href });
  const menuButton = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const animate =
    !reduce && (typeof document === "undefined" || !document.body.hasAttribute("data-still"));
  const links = showLocalOffers ? NAV_LINKS : NAV_LINKS.filter(({ to }) => to !== "/pricing");

  useEffect(() => {
    let previous = false;
    const onScroll = () => {
      const next = window.scrollY > 24;
      if (next === previous) return;
      previous = next;
      setScrolled(next);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const previousLocation = useRef(location);
  useLayoutEffect(() => {
    if (previousLocation.current === location) return;
    previousLocation.current = location;
    if (!open) return;
    setOpen(false);
    const main = document.querySelector("main");
    if (animate) {
      main?.animate?.([{ opacity: 0.35 }, { opacity: 1 }], { duration: 220, easing: "ease-out" });
    }
    requestAnimationFrame(() => main?.focus({ preventScroll: true }));
  }, [location, open, animate]);

  // Keep focus and scrolling inside the navigation while the menu is expanded.
  useLayoutEffect(() => {
    if (!open) return;
    const background = document.querySelectorAll<HTMLElement>(
      "body > main:not([inert]), body > footer:not([inert]), body > .motion-switch:not([inert])",
    );
    background.forEach((element) => {
      element.inert = true;
    });
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      background.forEach((element) => {
        element.inert = false;
      });
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 motion-safe:transition-colors motion-safe:duration-300 ${scrolled || open ? "bg-navy-deep" : "bg-transparent"}`}
    >
      <div className="studio-width h-[76px] flex items-center justify-between">
        <Link
          to="/"
          onClick={() => {
            setOpen(false);
            if (location === "/") window.scrollTo({ top: 0 });
          }}
          className="wordmark"
        >
          <img src={logoMarkUrl} width="202" height="311" alt="" className="h-7 w-auto" />
          <span className="font-serif text-ivory text-xl tracking-wide leading-none">MERIDIAN</span>
          <span className="text-slate-muted text-[0.6rem] tracking-[0.25em] uppercase mt-1">
            Digital
          </span>
        </Link>
        <div className="flex items-center gap-2 lg:gap-4">
          <button
            ref={menuButton}
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((o) => !o)}
            className="menu-toggle relative z-[60] -mr-1 grid min-h-11 min-w-11 place-content-center p-2 text-ivory"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div
        className="menu-backdrop"
        hidden={!open}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      <nav
        id="site-menu"
        aria-label="Site menu"
        hidden={!open}
        inert={!open}
        className="site-drawer"
      >
        {links.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            preload="intent"
            onClick={() => {
              if (location === item.to) {
                setOpen(false);
                window.scrollTo({ top: 0, behavior: animate ? "smooth" : "instant" });
              }
            }}
          >
            {item.label}
          </Link>
        ))}
        <a
          href="https://wa.me/27658839408"
          className="menu-contact"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setOpen(false)}
        >
          Chat on WhatsApp <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  );
}
