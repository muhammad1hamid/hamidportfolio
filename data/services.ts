import catalog from "./services.json";

export const servicePages = catalog;
export const serviceBySlug = (slug: string) =>
  servicePages.find((service) => service.slug === slug);

export type GrowthService = Extract<
  (typeof servicePages)[number],
  { deliverables: unknown }
>;

export const servicePillars = [
  {
    id: "web-experiences",
    name: "Web Experiences",
    action: "Build",
    summary:
      "Websites, landing pages and dashboards built around your business.",
    href: "/web-development/",
  },
  {
    id: "growth-engine",
    name: "Growth Engine",
    action: "Get discovered",
    summary:
      "Help customers find you in search results and AI answers.",
    href: "/growth/",
  },
  {
    id: "smart-systems",
    name: "Smart Systems",
    action: "Automate",
    summary:
      "Connect your tools and automate routine follow-ups.",
    href: "/services/#smart-systems",
  },
  {
    id: "ai-conversations",
    name: "AI Conversations",
    action: "Connect",
    summary:
      "Answer questions on your website or WhatsApp.",
    href: "/services/#ai-conversations",
  },
].map((pillar) => ({
  ...pillar,
  services: servicePages.filter((service) => service.pillar === pillar.id),
}));
