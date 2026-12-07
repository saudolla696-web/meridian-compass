export type PricingPackage = {
  name: string;
  price: string;
  sub: string;
  items: readonly string[];
  best: string;
};

export const WEBSITE_PACKAGES: readonly PricingPackage[] = [
  {
    name: "Get Online",
    price: "R10,000",
    sub: "once-off build + R999/month Meridian Care",
    items: [
      "Custom site, up to 6 pages",
      "Mobile-first, fast-loading design",
      "Domain, SSL & managed hosting",
      "Backups, security & maintenance",
      "Google Analytics & technical support",
    ],
    best: "A professional website with ongoing care.",
  },
  {
    name: "Get Found",
    price: "R7,500",
    sub: "once-off build + R3,500/month visibility retainer",
    items: [
      "Everything in Get Online",
      "Monthly on-page SEO",
      "Google Business Profile management",
      "Keyword tracking & monthly report",
      "Local search improvements",
    ],
    best: "Businesses ready to rank on Google and Maps consistently.",
  },
  {
    name: "Get Chosen",
    price: "R7,500",
    sub: "once-off build + R6,500/month",
    items: [
      "Everything in Get Found",
      "AI search visibility",
      "Local map ranking optimisation",
      "Dedicated tracked call & lead number",
      "Quarterly strategy review",
    ],
    best: "Full SEO, AI visibility and growth tracking.",
  },
];

export const ECOMMERCE_BUILDS: readonly PricingPackage[] = [
  {
    name: "Shop Starter",
    price: "R14,000",
    sub: "once-off build",
    items: [
      "Up to 30 products",
      "Theme-based, mobile-first design",
      "South African payment gateway set up",
      "Shipping rules and shop policy pages",
      "Analytics set up",
      "2 rounds of revisions",
    ],
    best: "A first online store with a focused product range.",
  },
  {
    name: "Shop Growth",
    price: "R28,000",
    sub: "once-off build",
    items: [
      "Up to 150 products",
      "Custom on-brand design",
      "Product import, categories and filters",
      "Abandoned-cart emails",
      "Product and category SEO",
      "Courier integration",
      "3 rounds of revisions",
    ],
    best: "Established businesses moving more of their sales online.",
  },
  {
    name: "Shop Custom",
    price: "From R60,000",
    sub: "quoted after a scoping call",
    items: [
      "More than 150 products",
      "Accounting or stock integrations",
      "Marketplace feeds",
      "B2B pricing",
      "Custom features",
    ],
    best: "Large catalogues and stores that need to connect to other systems.",
  },
];

export const ECOMMERCE_CARE: readonly PricingPackage[] = [
  {
    name: "Shop Care Essential",
    price: "R1,800",
    sub: "per month",
    items: [
      "Software and plugin updates",
      "Security scans",
      "Off-site backups",
      "Uptime monitoring",
      "2 hours of changes a month",
    ],
    best: "Keeping a small store safe, up to date and online.",
  },
  {
    name: "Shop Care Plus",
    price: "R3,200",
    sub: "per month",
    items: [
      "Everything in Shop Care Essential",
      "5 hours of changes a month",
      "Monthly performance report",
      "Checkout and payment test",
    ],
    best: "Stores that add products and run promotions regularly.",
  },
  {
    name: "Shop Care Pro",
    price: "R5,500",
    sub: "per month",
    items: [
      "Everything in Shop Care Plus",
      "10 hours of changes a month",
      "Sale and campaign page set-up",
      "Quarterly conversion review",
    ],
    best: "Busy stores where uptime and steady improvement matter.",
  },
];

export const VISIBILITY_PACKAGES: readonly PricingPackage[] = [
  {
    name: "SEO Essentials",
    price: "R3,500",
    sub: "per month · no lock-in",
    items: [
      "Monthly on-page SEO",
      "Google Business Profile management",
      "Keyword tracking & monthly report",
      "Local search improvements",
      "Cancel anytime, no contract",
    ],
    best: "Existing sites seeking Google and Maps visibility.",
  },
  {
    name: "SEO + AI Growth",
    price: "R6,500",
    sub: "per month",
    items: [
      "Everything in SEO Essentials",
      "AI search visibility",
      "Local map ranking optimisation",
      "Dedicated tracked call & lead number",
      "Quarterly strategy review",
    ],
    best: "Businesses that want full visibility and growth tracking.",
  },
];

export const DUBAI_PACKAGES: readonly PricingPackage[] = [
  {
    name: "Business Website",
    price: "AED 4,500",
    sub: "once-off build + AED 1,500/month Meridian Care",
    items: [
      "Custom site, up to 6 pages",
      "Mobile-first, fast-loading design",
      "Domain, SSL & managed hosting",
      "Backups, security & maintenance",
      "Google Analytics & technical support",
    ],
    best: "A professional website with ongoing care.",
  },
  {
    name: "Bilingual Website",
    price: "AED 6,500",
    sub: "once-off build + AED 1,500/month Meridian Care",
    items: [
      "Everything in Business Website",
      "English and Arabic versions of every page",
      "Right-to-left Arabic layout",
      "Language switcher",
    ],
    best: "Reaching both English and Arabic-speaking customers.",
  },
  {
    name: "Online Store",
    price: "AED 9,000",
    sub: "once-off build",
    items: [
      "Up to 30 products",
      "Theme-based, mobile-first design",
      "Payment gateway set up",
      "Shipping rules and shop policy pages",
      "Analytics set up",
      "2 rounds of revisions",
    ],
    best: "A first online store with a focused product range.",
  },
];

export const DUBAI_VISIBILITY_PACKAGE: PricingPackage = {
  name: "SEO + AI Visibility",
  price: "From AED 3,500",
  sub: "per month",
  items: [
    "Monthly on-page SEO",
    "Google Business Profile management",
    "AI search visibility",
    "Keyword tracking & monthly report",
    "Month-to-month, no lock-in",
  ],
  best: "Businesses that want to be found on Google, Maps and in AI assistants.",
};
