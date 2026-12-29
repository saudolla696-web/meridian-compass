import { Link } from "@tanstack/react-router";
import { Reveal } from "./Reveal";

export function AuditCta({
  heading = "Which changes would help your business most?",
}: {
  heading?: string;
}) {
  return (
    <section className="audit-glow py-24 px-6 text-center">
      <Reveal>
        <h2 className="font-serif text-ivory mx-auto max-w-3xl text-3xl md:text-4xl mb-5">
          {heading}
        </h2>
        <p className="mx-auto mb-8 max-w-xl leading-relaxed">
          Our R1,500 Visibility Audit shows where customers struggle to find you or get in touch.
          You’ll know what to fix first. If you choose a monthly plan, we credit the fee towards
          your first month.
        </p>
        <div className="cta-row">
          <Link to="/contact" search={{ service: "audit" }} className="btn-gold btn-gold-hover">
            Book a Visibility Audit
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
