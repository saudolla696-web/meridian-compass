import { Link } from "@tanstack/react-router";

const logoMarkUrl = "/logo-mark.png";

const linkClass =
  "flex min-h-11 items-center text-sm leading-relaxed text-slate-muted transition-colors hover:text-gold-soft lg:block lg:min-h-0";
const headingClass =
  "mb-1 font-sans text-sm font-semibold uppercase tracking-[0.1em] text-ivory lg:mb-5";

export function Footer({ showLocalOffers = true }: { showLocalOffers?: boolean }) {
  const email = showLocalOffers ? "info@meridiandigital.co.za" : "sales@meridiandigital.co.za";

  return (
    <footer className="border-t border-white/5 bg-[#060D18] px-4 py-12 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-x-5 gap-y-7 lg:grid-cols-[1.55fr_1fr_1fr_1fr_1fr] lg:gap-x-8 xl:gap-x-12">
          <div className="col-span-2 max-w-sm lg:col-span-1">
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
            <p className="mt-4 text-base leading-relaxed text-slate-muted lg:mt-7">
              Run by Saud Zeyn Olla · Durban, KZN
            </p>
            <div className="mt-3 lg:mt-6 lg:space-y-2">
              <a href={`mailto:${email}`} className={linkClass}>
                {email}
              </a>
              {showLocalOffers && (
                <a href="tel:+27658839408" className={linkClass}>
                  065 883 9408
                </a>
              )}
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
            <div className="lg:space-y-3">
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
            <div className="lg:space-y-3">
              <Link to="/about" className={linkClass}>
                About
              </Link>
              <Link to="/case-studies" className={linkClass}>
                Case Studies
              </Link>
              {showLocalOffers && (
                <>
                  <Link to="/pricing" className={linkClass}>
                    Pricing
                  </Link>
                  <Link to="/contact" className={linkClass}>
                    Contact
                  </Link>
                </>
              )}
            </div>
          </nav>

          <nav aria-label="Resources">
            <h2 className={headingClass}>Resources</h2>
            <div className="lg:space-y-3">
              <Link to="/insights" className={linkClass}>
                Insights
              </Link>
              <Link to="/faq" className={linkClass}>
                FAQ
              </Link>
              <Link to="/privacy" className={linkClass}>
                Privacy Policy
              </Link>
              <Link to="/terms" className={linkClass}>
                Business Details & Terms
              </Link>
            </div>
          </nav>

          <nav aria-label="Service areas">
            <h2 className={headingClass}>
              <Link to="/service-areas" className="hover:text-gold-soft">
                Areas
              </Link>
            </h2>
            <div className="lg:space-y-3">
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

        <div className="mt-9 flex flex-col gap-2 border-t border-white/10 pt-6 text-sm leading-relaxed text-slate-muted lg:mt-14 lg:flex-row lg:items-center lg:justify-between lg:text-xs">
          <p>© 2026 Meridian Digital</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <a
              href="https://www.linkedin.com/company/meridian-digital-holdings/"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              LinkedIn
            </a>
            <a
              href="https://www.instagram.com/meridian_digital_/"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              Instagram
            </a>
            {showLocalOffers && (
              <Link
                to="/contact"
                className="flex min-h-11 items-center text-gold-soft transition-colors hover:text-ivory lg:min-h-0"
              >
                Book a Visibility Audit
              </Link>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
