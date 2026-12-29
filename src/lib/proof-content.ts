export type WebsiteScreenshot = {
  src: string;
  smallSrc: string;
  smallWidth: number;
  width: number;
  height: number;
  mobile?: { src: string; width: number; height: number };
};

/**
 * Publish only verified evidence. `null` means the related UI must remain hidden.
 */
export const GHOST_HOMEPAGE = {
  src: "/proof-ghost-homepage.jpg",
  smallSrc: "/proof-ghost-homepage-780.jpg",
  smallWidth: 780,
  width: 1280,
  height: 5117,
  mobile: {
    src: "/proof-ghost-mobile-homepage.jpg",
    width: 390,
    height: 7357,
  },
} as const;

export const GHOST_PROOF = {
  id: "ghost-portuguese-inspired",
  name: "Ghost Portuguese Inspired",
  domain: "ghostportugueseinspired.co.za",
  description: "Portuguese restaurant in Gregory Park, Ballito",
  websiteUrl: "https://www.ghostportugueseinspired.co.za/",
  thumbnail: "/proof-ghost-desktop.jpg",
  alt: "Ghost homepage with the seafood platter, signature dishes and prices, Halaal certification, opening hours and reservation options.",
  before: "Ghost did not have a website before Meridian Digital built its first site.",
  metrics: {
    source: "Google Search Console",
    dateRange: "Three months of web search data supplied 8 December 2026",
    items: ["1.31K clicks", "20K impressions", "6.5% average CTR", "6.6 average position"],
  },
} as const;

export const PROOF_CONTENT = {
  founder: {
    name: "Saud Zeyn Olla",
    photo: null as string | null,
    bio: null as string | null,
    directDealing: true,
  },
  company: {
    registrationNumber: null as string | null,
  },
  caseStudy: {
    name: "Interceptor Rapid Response",
    permissionConfirmed: true,
    description: "PSIRA-registered commercial security company in KwaZulu-Natal.",
    before: "Interceptor Rapid Response did not have a website before this work.",
    work: ["Website build", "SEO optimisation", "AEO optimisation", "Company email setup"],
    screenshot: { src: "/proof-interceptor-mobile-640.jpg", width: 640, height: 1210 },
    fullPageScreenshot: {
      src: "/proof-interceptor-homepage.jpg",
      smallSrc: "/proof-interceptor-homepage-780.jpg",
      smallWidth: 780,
      width: 1269,
      height: 5848,
    },
    metrics: {
      source: "Google Search Console",
      dateRange: "Three-month report supplied 4 December 2026",
      items: ["20 clicks", "1.17K impressions", "1.7% average CTR", "8.3 average position"],
    },
    quote: null as { text: string; attribution: string } | null,
  },
} as const;
