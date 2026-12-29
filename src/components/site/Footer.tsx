import { Link, useLocation } from "@tanstack/react-router";

const linkClass = "inline-flex min-h-11 items-center hover:text-gold-soft transition-colors";

export function Footer() {
  const path = useLocation({ select: (location) => location.pathname });
  return (
    <footer className="border-t border-white/10 py-8 text-sm text-slate-muted">
      <div className="studio-width flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <p>© 2026 Meridian Digital</p>
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6">
          {path !== "/" && path !== "/services" && (
            <Link to="/services" className={linkClass}>
              All services
            </Link>
          )}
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
          {path !== "/terms" && path !== "/privacy" && (
            <Link to="/privacy" className={linkClass}>
              Privacy
            </Link>
          )}
          {path !== "/terms" && (
            <Link to="/terms" className={linkClass}>
              Terms
            </Link>
          )}
          <Link to="/admin/login" className={linkClass}>
            Admin sign in
          </Link>
        </nav>
      </div>
    </footer>
  );
}
