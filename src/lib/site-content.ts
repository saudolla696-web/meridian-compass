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
export const AUDIT_CREDIT = "Credited toward your first month when you proceed.";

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
    body: "Give customers a clear idea of what you do and an easy way to enquire from their phones.",
    to: "/services/web-design",
  },
  {
    title: "SEO",
    body: "Help people find your services when they search on Google. See what changed in plain-English reports.",
    to: "/services/seo",
  },
  {
    title: "Google Business Profile",
    body: "Make it easy for people on Google Maps to find your hours, location and contact details.",
    to: "/services/google-business-profile",
  },
  {
    title: "AI Search (AEO)",
    body: "Make your services easier for AI assistants to understand when people ask about businesses like yours.",
    to: "/services/aeo",
  },
] as const;

export const STEPS = [
  {
    title: "Audit",
    body: "If you have a site, we review what works and what needs attention. Starting from scratch? We agree on what the new site needs.",
  },
  {
    title: "Build",
    body: "We build the site and make it easy to enquire. You review the work and approve it before launch.",
  },
  {
    title: "Grow",
    body: "On a monthly plan, we improve your visibility and explain what we did and what changed.",
  },
];

export const FAQS = [
  {
    q: "How fast is 'days, not months'?",
    a: "Most builds go live within the first week. Speed comes from a modern toolchain and a tight process, not from cutting corners — you'll see the site before it launches and nothing goes live without your sign-off.",
  },
  {
    q: "What is the Visibility Audit?",
    a: "It is a R1,500 once-off review for businesses with an existing website. We check technical health, local search presence and AI visibility before recommending a monthly plan. If you proceed, the fee is credited toward your first month.",
    link: { href: "/contact", label: "Book a Visibility Audit" },
  },
  {
    q: "Do you guarantee Google rankings?",
    a: "No. Nobody can honestly guarantee a position on Google. What we commit to is the work and the reporting: each month you see what we did and what moved.",
  },
  {
    q: "Do you build online stores?",
    a: "Yes. Starter shops start at R14,000 once-off and growth shops at R28,000, with optional monthly care from R1,800. The full breakdown is in the online stores section of our pricing page.",
    link: { href: "/pricing#online-stores", label: "Compare online store packages" },
  },
  {
    q: "What is Answer Engine Optimisation (AEO), in plain terms?",
    a: "AEO makes your services, location and business information easier for AI assistants to understand. We structure that information clearly so it can be used when relevant. Mentions and recommendations vary by search.",
    link: { href: "/services/aeo", label: "See our AI search optimisation service" },
  },
  {
    q: "Do you have client case studies?",
    a: "Yes. We have permission to show the website built for Interceptor Rapid Response, a PSIRA-registered commercial security company in KwaZulu-Natal.",
    link: {
      href: "/case-studies/interceptor-rapid-response",
      label: "Read the Interceptor case study",
    },
  },
  {
    q: "Do you only work with businesses in KwaZulu-Natal?",
    a: "KwaZulu-Natal is home turf and where we meet clients in person. We also build and optimise remotely for businesses elsewhere in South Africa.",
  },
  {
    q: "Can you improve my existing website?",
    a: "Yes. The R1,500 Visibility Audit shows what is working and what needs attention. We use it to recommend targeted improvements or a rebuild, depending on what your site needs.",
    link: { href: "/contact", label: "Request a website review" },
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
    meta: "Portuguese-Inspired Restaurant · Ballito, KwaZulu-Natal",
    body: "A website for Ghost Portuguese Inspired in Ballito, with menu links, table enquiries, directions and WhatsApp contact.",
    image: "/proof-ghost-desktop.jpg",
    showcase: {
      id: "ghost-showcase",
      title: "Ghost website showcase",
      description: "Scroll inside to see the full homepage.",
      screenshot: GHOST_HOMEPAGE,
      alt: "Full desktop capture of the Ghost homepage, from its navigation and menu links through the restaurant story, location, reservations and footer.",
    },
    brief: `${GHOST_PROOF.before} The new site gives diners a clear way to browse the menu, find the restaurant in Ballito and enquire about a table.`,
    whatWeBuilt:
      "A mobile-friendly restaurant website with prominent menu and reservation links, the restaurant’s story, opening hours, directions and a direct WhatsApp enquiry option.",
    results: `${GHOST_PROOF.metrics.source} · ${GHOST_PROOF.metrics.dateRange}: ${GHOST_PROOF.metrics.items.join(" · ")}.`,
  },
];
