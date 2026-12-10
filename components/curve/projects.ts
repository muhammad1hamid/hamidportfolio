import {
  projects,
  projectProofLabels,
  projectScreenshotAlt,
} from "@/data/projects";
import { projectDetails } from "@/data/project-details";

// Editorial placement only. All published facts come from the existing inventory.
const sequence = [
  "bridal-house",
  "ink-grail",
  "dylan-seedin",
  "qadeer-jewellers",
  "realnet-property",
  "lumora-dental",
  "classic-detailers",
  "editing-julian",
  "aurelia-beauty",
  "bespoke-tailors",
  "fortress-events",
  "carpe-diem",
  "luxury-florist",
  "iron-lodge",
  "infinity-salon",
  "davis-portfolio",
  "defence-marquee",
  "luxwatch",
  "hamid-design-services",
  "elevate-x",
];

// Invitation lines describe the work, never invented results or client claims.
const invitations: Record<string, string> = {
  "bridal-house": "A closer look at bridal elegance.",
  "ink-grail": "Every mark has a story.",
  "dylan-seedin": "Step inside the photographer’s eye.",
  "qadeer-jewellers": "Discover the detail in every piece.",
  "realnet-property": "From a first look to a shortlist.",
  "lumora-dental": "Discover a more considered patient journey.",
  "classic-detailers": "Get closer to the finish.",
  "editing-julian": "See how the story comes together.",
  "aurelia-beauty": "Explore a quieter kind of luxury.",
  "bespoke-tailors": "Look closer at a considered fit.",
  "fortress-events": "Picture the occasion. Explore the space.",
  "carpe-diem": "A fresh look starts here.",
  "luxury-florist": "Find the arrangement for the moment.",
  "iron-lodge": "Step into a space built for strength.",
  "infinity-salon": "Discover the details of a new look.",
  "davis-portfolio": "Meet the work behind the designer.",
  "defence-marquee": "Take a look around your next occasion.",
  luxwatch: "Make time for the finer details.",
  "hamid-design-services": "Explore a different side of the work.",
  "elevate-x": "Step inside Hamid’s own agency.",
};
// Preserve the gallery's end clearance as the inventory grows. The last frame
// stays at or before its original 80.5m station, inside the 84m camera walk.
export const frameSpacing = Math.min(4.3, 73.1 / (sequence.length - 1));

export const corridorProjects = sequence.map((id, index) => {
  const project = projects.find((item) => item.id === id);
  if (!project) throw new Error(`Missing corridor project ${id}`);
  const distance = 7.4 + index * frameSpacing;
  return {
    ...project,
    typeLabel: projectProofLabels[project.proofType],
    notes: projectDetails[id],
    imageAspect: 1440 / (project.crop?.desktop ?? 960),
    thumbnailAlt: projectScreenshotAlt(project, "desktop"),
    mobileAlt: projectScreenshotAlt(project, "mobile"),
    wallSide: index % 2 === 0 ? ("left" as const) : ("right" as const),
    invitation: invitations[id],
    distance,
    floorBay: {
      start: distance - frameSpacing / 2,
      center: distance,
      end: distance + frameSpacing / 2,
    },
    rank: index,
  };
});

if (
  new Set(sequence).size !== projects.length ||
  sequence.length !== projects.length ||
  sequence.some((id) => !invitations[id])
)
  throw new Error(
    "The corridor must account for every portfolio project exactly once",
  );

export type CorridorProject = (typeof corridorProjects)[number];
