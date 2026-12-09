import { servicePillars } from "./services";

export type ServiceCategory = {
  id: string;
  name: string;
  description: string;
  icon: "browser" | "chart" | "workflow" | "chat";
  artwork:
    "web-experiences" | "growth-engine" | "smart-systems" | "ai-conversations";
  artworkAlt: string;
  services: { slug: string; name: string; description: string; href: string }[];
};

const presentation = {
  "web-experiences": {
    description:
      "Custom websites, focused landing pages and business dashboards.",
    icon: "browser",
    artworkAlt:
      "A laptop displaying a mountain-inspired website on a dark stone plinth.",
  },
  "growth-engine": {
    description:
      "Improve your visibility and help the right people discover your business through SEO, AEO and GEO.",
    icon: "chart",
    artworkAlt: "An orange chess king standing among dark chess pieces.",
  },
  "smart-systems": {
    description:
      "Connect tools, automate repetitive work and create efficient workflows.",
    icon: "workflow",
    artworkAlt: "A sculptural metallic gear with a warm orange interior.",
  },
  "ai-conversations": {
    description:
      "Website and WhatsApp assistants that answer, guide and capture enquiries for your business.",
    icon: "chat",
    artworkAlt: "A dark smartphone with orange and ivory conversation bubbles.",
  },
} as const;

// Pass presentation and destinations, rather than the full page catalog, to the client.
export const serviceCategories: ServiceCategory[] = servicePillars.map(
  (pillar) => {
    const id = pillar.id as keyof typeof presentation;
    return {
      id,
      name: pillar.name,
      ...presentation[id],
      artwork: id,
      services: pillar.services.map((service) => ({
        slug: service.slug,
        name: service.displayName,
        description: service.descriptor,
        href: `/${service.slug}/`,
      })),
    };
  },
);
