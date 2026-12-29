import {
  GHOST_HOMEPAGE,
  GHOST_PROOF,
  PROOF_CONTENT,
  type WebsiteScreenshot,
} from "./proof-content";

export const SITE_URL = "https://www.meridiandigital.co.za";
export const HOME_URL = `${SITE_URL}/`;
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const FOUNDER_ID = `${SITE_URL}/about#saud-zeyn-olla`;
export const POSITIONING = "Web design, Google and AI search for KwaZulu-Natal businesses.";
export const AUDIT_LABEL = "Book a Visibility Audit (R1,500)";

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export const SERVICES = [
  {
    title: "Web Design",
    body: "Turn visits into quote requests. We put your best work, service areas and contact options where buyers can find them on a phone.",
    to: "/services/web-design",
    action: "Plan my website",
    pricing: "website-packages",
  },
  {
    title: "E-commerce",
    body: "Let customers buy while your doors are closed. We build mobile stores with clear delivery costs and a simple checkout.",
    to: "/services/e-commerce",
    action: "Plan my store",
    pricing: "online-stores",
  },
  {
    title: "SEO",
    body: "Reach people searching for the work you want. We build pages around the services you sell and the areas you serve.",
    to: "/services/seo",
    action: "See how SEO works",
    pricing: "seo-aeo",
  },
  {
    title: "Google Business Profile",
    body: "Turn nearby searches into calls. We keep your services, hours and contact details accurate on Google Maps.",
    to: "/services/google-business-profile",
    action: "Improve my listing",
    pricing: "seo-essentials",
  },
  {
    title: "AI Search (AEO)",
    body: "Give AI search tools clear answers to the questions buyers ask about your services, prices and expertise.",
    to: "/services/aeo",
    action: "Improve my AI visibility",
    pricing: "seo-ai-growth",
  },
] as const;

export const STEPS = [
  {
    title: "Audit",
    body: "We follow a buyer from their first search to your enquiry form or checkout. You’ll see where they get stuck and what to fix first. Starting from scratch? We plan that journey with you.",
  },
  {
    title: "Build",
    body: "We design your pages around the decision you want buyers to make. We test calls, forms and checkout on mobile and desktop, then you approve the site before launch.",
  },
  {
    title: "Grow",
    body: "On a monthly plan, we track which searches bring buyers to your site. Your report shows what changed and where we’ll focus next.",
  },
];

export const FAQS = [
  {
    q: "How long does a website build take?",
    a: "We agree the timeline after reviewing your scope, content and feedback needs. You approve the site before it goes live.",
  },
  {
    q: "What is the Visibility Audit?",
    a: "It is a R1,500 once-off review for businesses with an existing website. We check technical health, local search presence and AI visibility before recommending a monthly plan. If you proceed, the fee is credited toward your first month.",
    link: { href: "/contact?service=audit", label: "Book a Visibility Audit" },
  },
  {
    q: "Do you guarantee Google rankings?",
    a: "No. Google decides where pages rank. Each month we show you what we changed and how your search visibility and clicks compare with previous months.",
  },
  {
    q: "Do you build online stores?",
    a: "Yes. Starter shops start at R14,000 once-off and growth shops at R28,000, with optional monthly care from R1,800.",
    link: { href: "/pricing#online-stores", label: "Compare online store packages" },
  },
  {
    q: "What is Answer Engine Optimisation (AEO), in plain terms?",
    a: "AEO makes your services, location and business information easier for AI assistants to understand. We structure that information clearly so it can be used when relevant. Mentions and recommendations vary by search.",
    link: { href: "/services/aeo", label: "See our AI search optimisation service" },
  },
  {
    q: "Do you have client case studies?",
    a: "Yes. See the websites we built for Ghost Portuguese Inspired in Ballito and Interceptor Rapid Response in Durban.",
  },
  {
    q: "Do you only work with businesses in KwaZulu-Natal?",
    a: "KwaZulu-Natal is home turf and where we meet clients in person. We also build and optimise remotely for businesses elsewhere in South Africa.",
  },
  {
    q: "Can you improve my existing website?",
    a: "Yes. If your site is sound, we can improve the pages, navigation or enquiry process you already have. We’ll explain when a rebuild makes better sense.",
  },
  {
    q: "Is there a contract on the monthly plans?",
    a: "SEO Essentials is R3,500 per month with no lock-in: you can cancel anytime. We’ll explain the terms of any other package clearly before work begins.",
  },
];

export type CaseStudy = {
  id: string;
  domain: string;
  initials: string;
  name: string;
  meta: string;
  body: string;
  image?: string;
  pageTitle?: string;
  websiteUrl?: string;
  showcase: {
    id: string;
    title: string;
    description: string;
    screenshot: WebsiteScreenshot;
    alt: string;
  };
  /** One-line affiliation disclosure shown on the case-studies index card. */
  disclosureLine?: string;
  /** Full-page structured content. If present, the case-study page renders
   * these sections instead of the plain `body` paragraph. */
  disclosure?: string;
  brief?: string;
  whatWeBuilt?: string;
  trustEngineering?: string;
  results?: string;
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "interceptor-rapid-response",
    domain: "interceptorsecurity.co.za",
    initials: "IRR",
    name: "Interceptor Rapid Response",
    meta: "PSIRA-Registered Commercial Security · KwaZulu-Natal",
    body: "Website built for Interceptor Rapid Response, a PSIRA-registered commercial security company in KwaZulu-Natal.",
    image: "/proof-interceptor-desktop.png",
    showcase: {
      id: "interceptor-showcase",
      title: "Interceptor website showcase",
      description: "Scroll inside to see the full homepage. Phone numbers are redacted.",
      screenshot: PROOF_CONTENT.caseStudy.fullPageScreenshot,
      alt: "Full desktop capture of the Interceptor homepage, from its navigation and hero through services, coverage, site assessment and footer.",
    },
    brief: "Interceptor Rapid Response did not have a website before this work.",
    whatWeBuilt: "Website build, SEO optimisation, AEO optimisation and company email setup.",
    results: `${PROOF_CONTENT.caseStudy.metrics.source} · ${PROOF_CONTENT.caseStudy.metrics.dateRange}: ${PROOF_CONTENT.caseStudy.metrics.items.join(" · ")}.`,
  },
  {
    id: GHOST_PROOF.id,
    domain: GHOST_PROOF.domain,
    initials: "GPI",
    name: GHOST_PROOF.name,
    pageTitle: "Ghost Portuguese Inspired | Restaurant Website by Meridian Digital",
    websiteUrl: GHOST_PROOF.websiteUrl,
    meta: GHOST_PROOF.description,
    body: "We built Ghost’s first website so diners in Ballito can compare menu prices, check Halaal certification and request a table from their phone.",
    image: GHOST_PROOF.thumbnail,
    showcase: {
      id: "ghost-showcase",
      title: "Explore the Ghost homepage",
      description: "Scroll through the menu highlights, gallery and booking options.",
      screenshot: GHOST_HOMEPAGE,
      alt: GHOST_PROOF.alt,
    },
    brief: `${GHOST_PROOF.before} Diners needed one place to see what was on the menu, how much a meal would cost and when the restaurant was open.`,
    whatWeBuilt:
      "The homepage pairs Ghost’s signature chicken and seafood dishes with prices and links to the full menu. A photo gallery shows the food, and a dedicated Halaal page links to the restaurant’s SANHA listing. On mobile, a quick access bar lets diners open the menu, call, get directions or request a table. Ghost confirms reservations directly.",
    results: `${GHOST_PROOF.metrics.source} · ${GHOST_PROOF.metrics.dateRange}: ${GHOST_PROOF.metrics.items.join(" · ")}.`,
  },
];
