import { readFile } from "node:fs/promises";
import ts from "typescript";

// Exercise the published inventory without duplicating its counts in fixtures.
async function sourceUrl(filename, imports = {}) {
  let source = ts.transpileModule(await readFile(filename, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.ESNext },
  }).outputText;
  for (const [name, url] of Object.entries(imports))
    source = source.replaceAll(`"${name}"`, JSON.stringify(url));
  return `data:text/javascript;base64,${Buffer.from(source).toString("base64")}`;
}
const projectUrl = await sourceUrl("data/projects.ts");
const detailsUrl = await sourceUrl("data/project-details.ts");
export const { projects, storyProjects, homepageProjects, projectProofLabels } =
  await import(projectUrl);
export const { projectDetails } = await import(detailsUrl);
export const { corridorProjects } = await import(
  await sourceUrl("components/curve/projects.ts", {
    "@/data/projects": projectUrl,
    "@/data/project-details": detailsUrl,
  })
);
export const demoDetails = JSON.parse(
  await readFile("data/demo-projects.json", "utf8"),
);
export const demoProjects = projects.filter(
  (project) => project.proofType === "self-directed-demo",
);
