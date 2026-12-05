import { projects, projectProofLabels } from "@/data/projects";
import { projectDetails } from "@/data/project-details";

// Editorial placement only. All published facts come from the existing inventory.
const sequence = [
  "bridal-house",
  "ink-grail",
  "dylan-seedin",
  "qadeer-jewellers",
  "realnet-property",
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

// A curated, deterministic rhythm. Neighbours never share a path station.
const walls = [
  "left",
  "right",
  "left",
  "left",
  "right",
  "right",
  "left",
  "right",
  "right",
  "left",
  "right",
  "left",
  "left",
  "right",
  "left",
  "right",
  "right",
  "left",
  "right",
] as const;
// Preserve the gallery's end clearance as the inventory grows. The last frame
// stays at or before its original 80.5m station, inside the 84m camera walk.
export const frameSpacing = Math.min(4.3, 73.1 / (sequence.length - 1));

export const corridorProjects = sequence.map((id, index) => {
  const project = projects.find((item) => item.id === id);
  if (!project) throw new Error(`Missing corridor project ${id}`);
  return {
    ...project,
    typeLabel: projectProofLabels[project.proofType],
    notes: projectDetails[id],
    imageAspect: 1440 / (project.crop?.desktop ?? 960),
    thumbnailAlt: `Desktop screenshot of ${project.title}${project.screenSubject ? `, showing ${project.screenSubject}` : ""}`,
    wallSide: walls[index],
    distance: 7.4 + index * frameSpacing,
    rank: index,
  };
});

if (
  new Set(sequence).size !== projects.length ||
  sequence.length !== projects.length ||
  walls.length !== sequence.length
)
  throw new Error(
    "The corridor must account for every portfolio project exactly once",
  );

export type CorridorProject = (typeof corridorProjects)[number];
