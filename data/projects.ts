export const projectProofLabels = {
  "verified-client-case-study": "Client case study",
  "experience-notes": "Experience notes",
  "own-agency-website": "Official agency website",
  "self-directed-demo": "Self-directed demo",
  "portfolio-preview": "Portfolio preview",
} as const;

export type ProjectProofType = keyof typeof projectProofLabels;

export type Project = {
  id: string;
  title: string;
  slug: string;
  industry: string;
  proofType: ProjectProofType;
  featuredRank?: number;
  scrollPreview?: { src: string; height: number };
  featuredDescription?: string;
  thumbnail: string;
  mobileThumbnail: string;
  screenSubject: string;
  crop?: { desktop: number; mobile: number };
  description: string;
  liveUrl: string;
  liveStatus?: "unavailable";
  detailUrl?: string;
};

export function projectScreenshotAlt(
  project: Pick<Project, "title" | "screenSubject">,
  device: "desktop" | "mobile",
  extended = false,
) {
  return `${device === "mobile" ? "Mobile" : "Desktop"} screenshot of ${project.title}, showing ${project.screenSubject}${extended ? "; extended page preview" : ""}.`;
}

type WebsiteInput = Pick<
  Project,
  | "id"
  | "title"
  | "industry"
  | "description"
  | "featuredRank"
  | "scrollPreview"
  | "featuredDescription"
  | "screenSubject"
  | "crop"
  | "liveUrl"
  | "liveStatus"
> & { proofType?: Exclude<ProjectProofType, "verified-client-case-study"> };

function website(input: WebsiteInput): Project {
  const proofType = input.proofType ?? "portfolio-preview";
  return {
    ...input,
    proofType,
    slug: input.id,
    thumbnail: `/images/projects/${input.id}.webp`,
    mobileThumbnail: `/images/projects/${input.id}-mobile.webp`,
    detailUrl:
      proofType === "portfolio-preview" ? undefined : `/work/${input.id}/`,
  };
}

// Names and descriptions reflect the supplied live websites.
export const projects: Project[] = [
  website({
    id: "lumora-dental",
    title: "Lumora Dental Clinic",
    industry: "Dental & healthcare",
    description:
      "A dental clinic website design demo with treatment guidance, four service pages and a four-step appointment preview. Designed and developed by Hamid.",
    liveUrl: "https://dental-projeect-itshamid-com.vercel.app/",
    proofType: "self-directed-demo",
    featuredRank: 6,
    featuredDescription:
      "A dental website demo with clear treatment guidance and a four-step appointment preview.",
    scrollPreview: {
      src: "/images/projects/scroll/lumora-dental.webp",
      height: 2880,
    },
    screenSubject:
      "the Lumora wordmark, dental care headline, concept clinic imagery and appointment action",
  }),
  website({
    id: "realnet-property",
    title: "RealNet Property",
    industry: "Real estate",
    description:
      "A real estate website demo with property filters, a saved shortlist and a guided preferences flow. Designed and developed by Hamid.",
    liveUrl: "https://realnetproperty-itshamid.vercel.app/",
    proofType: "self-directed-demo",
    featuredRank: 2,
    featuredDescription:
      "A property discovery demo with focused search, saved homes and a guided preferences flow.",
    scrollPreview: {
      src: "/images/projects/scroll/realnet-property.webp",
      height: 2880,
    },
    screenSubject:
      "the fictional Demo Net brand, architectural hero and property discovery controls",
  }),
  website({
    id: "bridal-house",
    title: "Bridal House",
    industry: "Bridal & fashion",
    description:
      "A photography-led bridal concept that connects collection browsing with a consultation enquiry.",
    liveUrl: "https://bridal-house-canvas-main.vercel.app/",
    proofType: "self-directed-demo",
    featuredRank: 1,
    scrollPreview: {
      src: "/images/projects/scroll/bridal-house.webp",
      height: 2880,
    },
    screenSubject: "bridal couture photography and collection navigation",
  }),
  website({
    id: "ink-grail",
    title: "Ink Grail Tattoos",
    industry: "Tattoo studio",
    description:
      "A tattoo studio website showcasing custom artwork, tattoo styles, the artist, and consultation enquiries.",
    liveUrl: "https://ink-grail-canvas.vercel.app/",
    proofType: "experience-notes",
    featuredRank: 3,
    scrollPreview: {
      src: "/images/projects/scroll/ink-grail.webp",
      height: 2880,
    },
    screenSubject: "black-and-white tattoo artwork and studio typography",
  }),
  website({
    id: "qadeer-jewellers",
    title: "Qadeer Jewellers",
    industry: "Fine jewellery",
    description:
      "A showroom concept for exploring gold, diamond and bridal collections and planning a visit.",
    liveUrl: "https://qadeerjewellers.vercel.app/",
    proofType: "self-directed-demo",
    featuredRank: 4,
    scrollPreview: {
      src: "/images/projects/scroll/qadeer-jewellers.webp",
      height: 2880,
    },
    screenSubject: "jewellery photography and collection browsing",
  }),
  website({
    id: "classic-detailers",
    proofType: "self-directed-demo",
    title: "Classic Detailers",
    industry: "Automotive",
    description:
      "A car detailing website demo with coating and PPF services, transformation comparisons, gallery categories and a guided quote interface.",
    liveUrl: "https://apex-detailing-studio-phi.vercel.app/",
    featuredDescription:
      "An automotive detailing website for exploring treatments, transformations and custom quotes.",
    scrollPreview: {
      src: "/images/projects/scroll/classic-detailers.webp",
      height: 2880,
    },
    screenSubject:
      "a black SUV, paint protection and ceramic coating messaging, and a quote action",
  }),
  website({
    id: "aurelia-beauty",
    proofType: "self-directed-demo",
    title: "Aurelia Beauty Lounge",
    industry: "Beauty & wellness",
    description:
      "A beauty salon website demo combining hair, skin, nails and bridal services with lookbook browsing, branch choices and appointment requests.",
    liveUrl: "https://safa-s-beauty-unveiled.vercel.app/",
    screenSubject:
      "a portrait-led beauty salon hero with service and booking actions",
  }),
  website({
    id: "carpe-diem",
    proofType: "self-directed-demo",
    title: "Carpe Diem Barbershop",
    industry: "Men’s grooming",
    description:
      "A barbershop website demo with grooming services, sample barber profiles, gallery categories and booking entry points.",
    liveUrl: "https://carpe-diem-digital.vercel.app/",
    screenSubject:
      "a barbershop interior, grooming headline, and booking and service links",
  }),
  website({
    id: "dylan-seedin",
    title: "Dylan Seedin Photography",
    industry: "Photography",
    description:
      "A photography portfolio website demo connecting image-led work discovery, services and a date-enquiry entry.",
    liveUrl: "https://photography-studio-green.vercel.app/",
    proofType: "self-directed-demo",
    featuredRank: 5,
    scrollPreview: {
      src: "/images/projects/scroll/dylan-seedin.webp",
      height: 2880,
    },
    screenSubject:
      "a wedding couple at sunset, the photographer’s name, and work and enquiry links",
  }),
  website({
    id: "fortress-events",
    proofType: "self-directed-demo",
    title: "Fortress Events Complex",
    industry: "Weddings & events",
    description:
      "A wedding venue website demo with hall discovery, event categories, venue imagery and a structured event enquiry.",
    liveUrl: "https://fortress-vision.vercel.app/",
    screenSubject:
      "a chandelier-lit wedding hall, venue headline, and event-planning actions",
  }),
  website({
    id: "infinity-salon",
    proofType: "self-directed-demo",
    title: "Infinity Salon",
    industry: "Beauty & wellness",
    description:
      "A hair and beauty salon website demo with a detailed treatment menu, studio imagery and an appointment-request interface.",
    liveUrl: "https://infinity-salon-swart.vercel.app/",
    screenSubject:
      "a hair stylist at work, salon service messaging, and an appointment action",
  }),
  website({
    id: "defence-marquee",
    proofType: "self-directed-demo",
    title: "Defence Marquee & Event Complex",
    industry: "Weddings & events",
    description:
      "A wedding marquee website demo with event categories, a filtered venue gallery and a visit-enquiry form.",
    liveUrl: "https://defence-marquee.vercel.app/",
    screenSubject:
      "a decorated wedding marquee with venue information and visit-booking actions",
  }),
  website({
    id: "bespoke-tailors",
    proofType: "self-directed-demo",
    title: "Bespoke Tailors Islamabad",
    industry: "Bespoke menswear",
    description:
      "A bespoke tailor website demo with suit collections, fabric browsing, lookbook references and a style-direction exercise.",
    liveUrl: "https://islamabad-tailors-main.vercel.app/",
    screenSubject:
      "a tailored suit portrait with fitting, fabric and lookbook messaging",
  }),
  website({
    id: "luxury-florist",
    proofType: "self-directed-demo",
    title: "The Luxury Florist",
    industry: "Flowers & gifts",
    description:
      "A florist website demo with occasion-led browsing, sample arrangements, gift preferences and a personalised request builder.",
    liveUrl: "https://bloom-boutique-smoky.vercel.app/",
    screenSubject:
      "a flower bouquet, collection headline, and gift and collection actions",
  }),
  website({
    id: "iron-lodge",
    proofType: "self-directed-demo",
    title: "Iron Lodge Gym",
    industry: "Fitness",
    description:
      "A gym website demo with training zones, membership comparisons, coach-profile layouts and a trial-pass enquiry interface.",
    liveUrl: "https://iron-lodge-ascend.vercel.app/",
    screenSubject:
      "strength-training messaging with trial-pass and gym membership actions",
  }),
  website({
    id: "davis-portfolio",
    proofType: "self-directed-demo",
    title: "Davis — Designer Portfolio",
    industry: "Personal portfolio",
    description:
      "A designer portfolio website demo connecting a fictional persona, service information, project entries, résumé and contact.",
    liveUrl: "https://friendly-haupia-a1f91e.netlify.app/",
    screenSubject:
      "a fictional designer’s portrait, visual-design introduction and hire action",
  }),
  website({
    id: "editing-julian",
    title: "Editing Julian",
    industry: "Video production",
    description:
      "A video editor’s portfolio concept that connects featured edits with services and an enquiry path.",
    liveUrl: "https://editingjulian.com/",
    proofType: "self-directed-demo",
    screenSubject: "the editor’s opening headline and portfolio links",
    crop: { desktop: 600, mobile: 470 },
  }),
  website({
    id: "hamid-design-services",
    proofType: "self-directed-demo",
    title: "M. Hamid — Design Services",
    industry: "Design & digital products",
    description:
      "A graphic design services website demo with portfolio imagery, a process overview, offer-card layouts and contact actions.",
    liveUrl: "https://service-site-project1.netlify.app/",
    screenSubject:
      "a graphic-design headline, portfolio preview tile and hire action",
  }),
  website({
    id: "luxwatch",
    proofType: "self-directed-demo",
    title: "LuxWatch",
    industry: "Watches & retail",
    description:
      "A watch store website demo with featured collections, new arrivals, product-card controls and retail storytelling.",
    liveUrl: "https://watch-project4.netlify.app/",
    screenSubject:
      "a red-dial luxury watch, collection navigation and shop action",
  }),
  website({
    id: "elevate-x",
    title: "ElevateX Lab",
    industry: "Digital agency",
    description:
      "Hamid’s official agency website, bringing web development, AI automation, chatbots and landing pages into a clear service-to-enquiry journey.",
    liveUrl: "https://elevatexlab.org/",
    proofType: "own-agency-website",
    screenSubject:
      "the ElevateX headline, warm gold laptop composition and project enquiry actions",
  }),
];

export const homepageProjects = projects
  .filter((project) => project.featuredRank !== undefined)
  .sort((a, b) => (a.featuredRank ?? Infinity) - (b.featuredRank ?? Infinity));

export const storyProjects = projects.filter(
  (project): project is Project & { detailUrl: string } =>
    Boolean(project.detailUrl),
);
