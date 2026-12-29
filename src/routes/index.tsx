import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldHero } from "../components/site/ShieldHero";
import { SelectedWork } from "../components/site/SelectedWork";
import { Founder } from "../components/site/Founder";
import { ContactForm } from "../components/site/ContactForm";
import { AuditCta } from "../components/site/AuditCta";
import {
  ArrowDown,
  ArrowUpRight,
  PanelsTopLeft,
  Search,
  MapPin,
  Sparkles,
  ShoppingBag,
  ScanLine,
  CodeXml,
  ChartNoAxesCombined,
} from "lucide-react";
import { HOME_URL, SERVICES, STEPS } from "../lib/site-content";

const title = "Web Design, E-commerce & SEO in Durban | Meridian Digital";
const description =
  "Win enquiries and online orders with web design, e-commerce and SEO from Meridian Digital in Durban, KwaZulu-Natal. Compare packages or request a quote.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: HOME_URL },
    ],
    links: [{ rel: "canonical", href: HOME_URL }],
  }),
  component: HomePage,
});

function Hero() {
  return (
    <ShieldHero label="Web design · E-commerce · Digital marketing">
      <h1>
        Turn searches <em>into sales.</em>
      </h1>
      <p className="hero-intro">
        Your next customer is already searching. We build websites, online stores and search
        strategies that help people find you, choose you and buy from you.
      </p>
      <div className="cta-row">
        <Link to="/contact" className="btn-gold btn-gold-hover">
          Get a quote <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
        <a href="#services" className="btn-ghost-gold">
          Explore services <ArrowDown size={16} aria-hidden="true" />
        </a>
      </div>
    </ShieldHero>
  );
}

const serviceIcons = {
  "/services/web-design": PanelsTopLeft,
  "/services/e-commerce": ShoppingBag,
  "/services/seo": Search,
  "/services/google-business-profile": MapPin,
  "/services/aeo": Sparkles,
};
const boards = SERVICES.map((service) => ({ ...service, icon: serviceIcons[service.to] }));

function Services() {
  return (
    <section className="chapter services-chapter" id="services">
      <div className="studio-width chapter-layout">
        <div className="chapter-heading">
          <h2>Our services</h2>
          <nav className="chapter-index" aria-label="Jump to a service">
            {boards.map((item, i) => (
              <a key={item.to} href={`#service-${i + 1}`}>
                <span>0{i + 1}</span>
                {item.title}
              </a>
            ))}
          </nav>
          <Link to="/services" className="studio-link">
            Compare services <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="chapter-flow">
          {boards.map(({ icon: Icon, ...item }, i) => (
            <article key={item.to} id={`service-${i + 1}`} className="board-slot">
              <div className="glass-board">
                <div className="board-cap">
                  <div className="glass-icon" aria-hidden="true">
                    <i />
                    <i />
                    <Icon size={43} strokeWidth={1.25} />
                  </div>
                  <span aria-hidden="true">
                    0{i + 1} <b /> 0{boards.length}
                  </span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <Link to={item.to} className="board-link">
                  {item.action}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="process" className="chapter process-chapter">
      <div className="studio-width chapter-layout">
        <div className="chapter-heading">
          <h2>How it works</h2>
          <div className="layer-art" aria-hidden="true">
            <div className="plate-stack">
              {[ScanLine, CodeXml, ChartNoAxesCombined].map((Icon, i) => (
                <div className="plate" key={i}>
                  <Icon strokeWidth={1.15} />
                </div>
              ))}
            </div>
          </div>
        </div>
        <ol className="chapter-flow">
          {STEPS.map((step, i) => (
            <li className="board-slot" key={step.title}>
              <div className="glass-board">
                <div className="board-cap">
                  <span>
                    Step 0{i + 1} <b /> 03
                  </span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function StartProject() {
  return (
    <section id="project" className="project-section">
      <div className="studio-width project-layout">
        <div className="project-intro">
          <p className="studio-label">Start a project</p>
          <h2>Work directly with the founder.</h2>
          <p>
            I’m Saud. Tell me which customers you want to reach and what you want them to do next.
            I’ll recommend a starting point, explain the costs and work with you through launch.
          </p>
          <Founder />
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <SelectedWork />
      <HowItWorks />
      <AuditCta heading="Plenty of visits. Too few enquiries?" />
      <StartProject />
    </>
  );
}
