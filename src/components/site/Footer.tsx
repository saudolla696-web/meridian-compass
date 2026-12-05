import { Link } from "@tanstack/react-router";

const logoMarkUrl = "/logo-mark.png";

const linkClass =
  "block text-sm leading-relaxed text-slate-muted transition-colors hover:text-gold-soft";
const headingClass = "mb-5 text-sm font-semibold uppercase tracking-[0.12em] text-ivory";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#060D18] px-6 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-x-8 gap-y-12 md:grid-cols-[1.55fr_1fr_1fr_1fr_1fr] md:gap-y-0 lg:gap-x-12">
          <div className="max-w-sm">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5"
              aria-label="Meridian Digital home"
            >
              <img src={logoMarkUrl} alt="" className="h-8 w-auto" />
              <span className="font-serif text-2xl tracking-wide text-ivory">MERIDIAN</span>
              <span className="mt-1 text-[0.6rem] uppercase tracking-[0.25em] text-slate-muted">
                Digital
              </span>
            </Link>
            <p className="mt-7 text-base font-light leading-relaxed text-slate-muted">
              Websites, Google visibility and AI search for KwaZulu-Natal businesses that need to be
              found and chosen.
            </p>
            <div className="mt-6 space-y-2">
              <a href="mailto:info@meridiandigital.co.za" className={linkClass}>
                info@meridiandigital.co.za
              </a>
              <a href="tel:+27658839408" className={linkClass}>
                065 883 9408
              </a>
              <a
                href="https://wa.me/27658839408"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                WhatsApp Meridian
              </a>
            </div>
          </div>

          <nav aria-label="Services">
            <h2 className={headingClass}>Services</h2>
            <div className="space-y-3">
              <Link to="/services/web-design" className={linkClass}>
                Web Design
              </Link>
              <Link to="/services/seo" className={linkClass}>
                SEO
              </Link>
              <Link to="/services/google-business-profile" className={linkClass}>
                Google Business Profile
              </Link>
              <Link to="/services/aeo" className={linkClass}>
                AEO
              </Link>
            </div>
          </nav>

          <nav aria-label="Explore">
            <h2 className={headingClass}>Explore</h2>
            <div className="space-y-3">
              <Link to="/about" className={linkClass}>
                About
              </Link>
              <Link to="/case-studies" className={linkClass}>
                Case Studies
              </Link>
              <Link to="/pricing" className={linkClass}>
                Pricing
              </Link>
              <Link to="/contact" className={linkClass}>
                Contact
              </Link>
            </div>
          </nav>

          <nav aria-label="Resources">
            <h2 className={headingClass}>Resources</h2>
            <div className="space-y-3">
              <Link to="/insights" className={linkClass}>
                Insights
              </Link>
              <Link to="/faq" className={linkClass}>
                FAQ
              </Link>
              <Link to="/privacy" className={linkClass}>
                Privacy Policy
              </Link>
            </div>
          </nav>

          <nav aria-label="Service areas">
            <h2 className={headingClass}>Areas</h2>
            <div className="space-y-3">
              <Link to="/web-design-durban" className={linkClass}>
                Durban
              </Link>
              <Link to="/web-design-pietermaritzburg" className={linkClass}>
                Pietermaritzburg
              </Link>
              <Link to="/web-design-umhlanga" className={linkClass}>
                Umhlanga
              </Link>
              <Link to="/web-design-pinetown" className={linkClass}>
                Pinetown
              </Link>
              <Link to="/web-design-ballito" className={linkClass}>
                Ballito
              </Link>
            </div>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-white/10 pt-6 text-xs leading-relaxed text-slate-muted md:flex-row md:items-center md:justify-between">
          <p>
            © 2026 Meridian Digital. Operated by Saud Zeyn Olla. Durban, KwaZulu-Natal, South
            Africa.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <a
              href="https://www.linkedin.com/company/meridian-digital-holdings/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-gold-soft"
            >
              LinkedIn
            </a>
            <a
              href="https://www.instagram.com/meridian_digital_/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-gold-soft"
            >
              Instagram
            </a>
            <Link to="/contact" className="text-gold transition-colors hover:text-gold-soft">
              Book a Visibility Audit
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
