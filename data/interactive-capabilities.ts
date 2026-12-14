import { servicePillars } from "./services";

type ImagePreview = {
  type: "image";
  src: string;
  srcSet?: string;
  width: number;
  height: number;
  alt: string;
  position?: string;
};

type VideoPreview = {
  type: "video";
  src: string;
  poster: string;
  width: number;
  height: number;
  alt: string;
  position?: string;
} & (
  | { hasAudio?: false; captions?: CaptionTrack; transcriptHref?: string }
  | { hasAudio: true; captions: CaptionTrack; transcriptHref?: string }
  | { hasAudio: true; captions?: CaptionTrack; transcriptHref: string }
);

type CaptionTrack = { src: string; language: string; label: string };

export type CapabilityMedia = ImagePreview | VideoPreview;
export type InteractiveCapability = {
  id: string;
  index: string;
  title: string;
  description: string;
  href: string;
  media: CapabilityMedia;
};

const pillar = (id: string) => servicePillars.find((item) => item.id === id)!;
const image = (
  name: string,
  alt: string,
  width = 800,
  height = 600,
  position = "50% 50%",
): ImagePreview => ({
  type: "image",
  src: `/images/capabilities/${name}.webp`,
  ...(width === 800 && {
    srcSet: `/images/capabilities/${name}-480.webp 480w, /images/capabilities/${name}.webp 800w`,
  }),
  width,
  height,
  alt,
  position,
});

export const interactiveCapabilities: readonly InteractiveCapability[] = [
  {
    id: "web-experiences",
    index: "01",
    title: pillar("web-experiences").name,
    href: pillar("web-experiences").href,
    description:
      "Distinctive websites, focused digital experiences and custom interfaces shaped around your business.",
    media: image(
      "01-web-experiences",
      "Concept illustration of a laptop and phone showing responsive layouts beside an orange architectural portal.",
      800,
      600,
      "50% 62%",
    ),
  },
  {
    id: "growth-engine",
    index: "02",
    title: pillar("growth-engine").name,
    href: pillar("growth-engine").href,
    description:
      "Technical search foundations, content and visibility systems that help businesses become easier to discover across search and AI.",
    media: image(
      "02-growth-engine",
      "Concept illustration of a magnifying glass highlighting an orange form among charcoal shapes.",
    ),
  },
  {
    id: "smart-systems",
    index: "03",
    title: pillar("smart-systems").name,
    href: pillar("smart-systems").href,
    description:
      "Connected tools and practical automation that reduce repetitive work and simplify business processes.",
    media: image(
      "03-smart-systems",
      "Concept illustration of tangled cables passing through a mechanical unit into orderly orange conduits.",
      800,
      600,
      "50% 60%",
    ),
  },
  {
    id: "ai-conversations",
    index: "04",
    title: pillar("ai-conversations").name,
    href: pillar("ai-conversations").href,
    description:
      "Intelligent conversations that answer common questions and guide customer enquiries through your website or WhatsApp.",
    media: image(
      "04-ai-conversations",
      "Concept illustration of a phone surrounded by orange and ivory conversation bubbles.",
    ),
  },
  {
    id: "dashboards",
    index: "05",
    title: "Dashboards",
    href: "/business-dashboards/",
    description:
      "Purpose-built interfaces that help businesses organize information, monitor activity and manage everyday operations.",
    media: image(
      "05-dashboards",
      "Illustrative dashboard with connected workflow nodes on a dark interface.",
      444,
      333,
    ),
  },
  {
    id: "landing-pages",
    index: "06",
    title: "Landing Pages",
    href: "/landing-page-development/",
    description:
      "Focused website experiences designed around a clear message, a specific audience and a meaningful next action.",
    media: image(
      "06-landing-pages",
      "Concept illustration of a laptop presenting a focused landing page with a prominent orange action.",
      528,
      396,
      "50% 58%",
    ),
  },
];
