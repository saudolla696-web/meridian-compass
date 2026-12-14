export type Insight = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  updatedOn: string;
  serviceTo:
    | "/services/web-design"
    | "/services/seo"
    | "/services/google-business-profile"
    | "/services/aeo";
  serviceLabel: string;
  example: string;
  exampleLink?: { href: string; label: string };
  source: { href: string; label: string };
  category: string;
  body: string[];
};

export const INSIGHTS: Insight[] = [
  {
    slug: "what-makes-a-small-business-website-convert",
    title: "What Makes a Small Business Website Turn Visits Into Enquiries?",
    excerpt:
      "Five practical elements that help a South African service-business website earn trust and make the next step obvious.",
    date: "2026-10-19",
    updatedOn: "2026-12-14",
    serviceTo: "/services/web-design",
    serviceLabel: "See what our web design service includes",
    example:
      "For a security company, state the type of guarding, the areas covered and what happens after a site assessment request. Interceptor Rapid Response is a working example of that approach.",
    source: {
      href: "/case-studies/interceptor-rapid-response",
      label: "Interceptor Rapid Response case study",
    },
    category: "Web Design",
    body: [
      "Make four things clear on a phone: what you do, where you work, why customers can trust you and how to enquire.",
      "Start with a specific headline, a clear call or WhatsApp action, proof such as reviews or qualifications, and pages for the services people actually search for. Add fast loading, real photos and contact details that match your Google Business Profile.",
      "Before paying for more traffic, test the enquiry route on a phone.",
    ],
  },
  {
    slug: "local-seo-checklist-kzn-businesses",
    title: "Local SEO Checklist for KwaZulu-Natal Businesses",
    excerpt:
      "The local-search essentials that help your business appear when customers search for your service in Durban, Ballito, Umhlanga and beyond.",
    date: "2026-10-16",
    updatedOn: "2026-12-14",
    serviceTo: "/services/seo",
    serviceLabel: "See what a local SEO audit and monthly plan cover",
    example:
      "A Pietermaritzburg electrician could give compliance certificates their own page with the areas covered, the information needed for a quote and a link from the main electrical services page.",
    exampleLink: {
      href: "/web-design-pietermaritzburg",
      label: "See how we plan websites for Pietermaritzburg businesses",
    },
    source: {
      href: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
      label: "Google Search Central’s SEO Starter Guide",
    },
    category: "Local SEO",
    body: [
      "Local SEO starts with consistency. Your business name, address, phone number, service areas and opening hours should match on your website, Google Business Profile and reputable directories.",
      "Give each core service a useful page. Add a location page when you have distinct local information, recent work or specific coverage to share.",
      "Review your Google Business Profile regularly. Choose accurate categories, add current images, answer questions and invite customers to leave honest reviews.",
    ],
  },
  {
    slug: "how-google-business-profile-drives-local-calls",
    title: "How a Google Business Profile Can Drive More Local Calls",
    excerpt:
      "Your Maps listing is often the first impression. Here is what to fix before customers choose a competitor.",
    date: "2026-10-10",
    updatedOn: "2026-12-14",
    serviceTo: "/services/google-business-profile",
    serviceLabel: "See how we set up and manage Google Business Profiles",
    example:
      "A Ballito restaurant can set holiday hours in its profile and check that its menu and reservation links open the right mobile pages. This gives visitors a way to check availability before travelling.",
    source: {
      href: "https://support.google.com/business/answer/7091",
      label: "Google’s guidance on local ranking and Business Profiles",
    },
    category: "Google Business Profile",
    body: [
      "Customers use your Google Business Profile to check hours, reviews, services and contact details.",
      "Use the correct primary category, complete every service and service-area field, add recent photos and keep opening hours accurate. Link to the most relevant service page on your site, not only the home page.",
      "Test the phone number and links, answer questions and keep the profile current.",
    ],
  },
  {
    slug: "what-is-aeo-and-why-it-matters-for-local-businesses",
    title: "What Is AEO and Why Does It Matter for Local Businesses?",
    excerpt:
      "Answer Engine Optimisation helps AI tools understand what your business does, where you operate and why you are a credible answer.",
    date: "2026-10-03",
    updatedOn: "2026-12-14",
    serviceTo: "/services/aeo",
    serviceLabel: "See how Meridian Digital approaches AI search optimisation",
    example:
      "A commercial security page can describe what a site assessment covers, name the areas served and include evidence from an approved project. An answer engine can use those details to assess relevance to a question about securing a business park.",
    source: {
      href: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide",
      label: "Google Search Central’s guide to AI features and your website",
    },
    category: "AEO",
    body: [
      "Answer Engine Optimisation makes your site easier for AI-assisted search to understand. It builds on the same useful content and crawlable pages as SEO.",
      "Use precise service descriptions, location information, helpful FAQs, authoritatively written pages and structured data where it fits. Make sure the facts on your website agree with trusted sources such as your Google Business Profile.",
      "Give search systems accurate facts and evidence to use when your business is relevant to a question.",
    ],
  },
];
