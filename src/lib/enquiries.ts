export const projectTypes = {
  "web-design": "Website design or redesign",
  "e-commerce": "Online store",
  seo: "Search engine optimisation",
  "google-business-profile": "Google Business Profile",
  aeo: "AI search visibility",
  growth: "Digital marketing and growth",
  advice: "Help me choose",
};

export type Project = keyof typeof projectTypes;
export type Interest = Project | "audit" | "dubai";

export function parseInterest(value: unknown): Interest | undefined {
  if (value === "audit" || value === "dubai") return value;
  if (typeof value === "string" && Object.hasOwn(projectTypes, value)) return value as Project;
}
