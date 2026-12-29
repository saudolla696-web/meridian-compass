import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { CASE_STUDIES } from "../../lib/site-content";
import { GHOST_PROOF } from "../../lib/proof-content";
import { Reveal } from "./Reveal";

export function SelectedWork() {
  return (
    <section className="selected-work">
      <div className="studio-width">
        <h2>Selected work</h2>
        <div className="work-grid">
          {CASE_STUDIES.map(({ id, name, showcase }, index) => (
            <Reveal key={id} delay={index * 0.06}>
              <Link to="/case-studies/$id" params={{ id }} className="work-card">
                <div className="work-screen">
                  <img
                    src={
                      id === GHOST_PROOF.id ? GHOST_PROOF.thumbnail : showcase.screenshot.smallSrc
                    }
                    loading="lazy"
                    decoding="async"
                    alt={`${name} website`}
                  />
                </div>
                <div className="work-caption">
                  <h3>
                    {name}
                    <ArrowUpRight size={22} aria-hidden="true" />
                  </h3>
                  <p>
                    {id === GHOST_PROOF.id
                      ? "Diners can see dish prices, check opening hours and request a table on WhatsApp."
                      : "Businesses can check local security coverage and request a site assessment."}
                  </p>
                  {id === GHOST_PROOF.id && (
                    <small>
                      {GHOST_PROOF.metrics.items.slice(0, 2).join(" · ")} in three months on Google
                      Search
                    </small>
                  )}
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
