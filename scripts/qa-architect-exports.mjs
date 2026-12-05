import assert from "node:assert/strict";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import path from "node:path";
import ts from "typescript";
import sharp from "sharp";

// Run the engine suite first; its isolated transpilation is reused for real exports.
const root = path.resolve("qa-output/architect-engine");
const out = path.resolve("qa-output/architect/exports");
await mkdir(out, { recursive: true });
await mkdir(path.join(root, "exports"), { recursive: true });
for (const name of ["pdf", "diagram"]) {
  const source = await readFile(
    `automation-architect/exports/${name}.ts`,
    "utf8",
  );
  const code = ts
    .transpileModule(source, {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
      },
    })
    .outputText.replace(
      /require\("(\.\.?\/[^".]+(?:\/[^".]+)*)"\)/g,
      'require("$1.cjs")',
    );
  await writeFile(path.join(root, "exports", `${name}.cjs`), code);
}
const require = createRequire(import.meta.url);
const { sampleProject, createProject } = require(
  path.join(root, "project.cjs"),
);
const { newNode } = require(path.join(root, "engine/workflow.cjs"));
const { startSimulation, runSimulation, baseSimulationInputs } = require(
  path.join(root, "engine/simulation.cjs"),
);
const { serializeProject } = require(
  path.join(root, "persistence/project-storage.cjs"),
);
const { createBlueprintPdf } = require(path.join(root, "exports/pdf.cjs"));
const { workflowSvg } = require(path.join(root, "exports/diagram.cjs"));
const font = (await readFile("public/fonts/architect/Manrope.ttf")).toString(
  "base64",
);
const restaurant = sampleProject("restaurant");
restaurant.simulations[restaurant.workflows[0].id] = runSimulation(
  restaurant.workflows[0],
  startSimulation(restaurant.workflows[0], baseSimulationInputs),
);
const clinic = sampleProject("clinic");
clinic.impact.currency = "EUR";
const long = createProject();
long.profile.industry = "other";
long.name =
  "A long, editable custom process with explicit operational boundaries";
const nodes = Array.from({ length: 60 }, (_, i) => {
  const node = newNode(
    i === 0 ? "trigger" : i === 59 ? "complete" : "transform",
    `long-step-${i}`,
    { x: 80, y: i * 164 },
  );
  node.title =
    `${i + 1}. ${"A documented processing responsibility with a clear owner and output. ".repeat(2)}`.slice(
      0,
      140,
    );
  node.description =
    "Long narrative for the operational owner: confirm the source, retain only permitted fields, inspect the prepared output and route an exception to a responsible person. "
      .repeat(4)
      .slice(0, 700);
  return node;
});
long.workflows = [
  {
    id: "long-custom",
    templateId: null,
    templateVersion: 1,
    name: "Long custom workflow",
    industry: "other",
    requiresHuman: false,
    nodes,
    edges: nodes.slice(1).map((node, i) => ({
      id: `long-edge-${i}`,
      source: nodes[i].id,
      target: node.id,
      port: "next",
    })),
    customized: true,
    inputFingerprint: "custom",
  },
];
const checks = [];
for (const [name, project] of [
  ["restaurant", restaurant],
  ["clinic", clinic],
  ["long-custom", long],
]) {
  serializeProject(project);
  const blob = await createBlueprintPdf(project, font);
  const pdf = path.join(out, `${name}.pdf`);
  const bytes = Buffer.from(await blob.arrayBuffer());
  assert.ok(bytes.length > 30000);
  assert.equal(bytes.subarray(0, 5).toString(), "%PDF-");
  await writeFile(pdf, bytes);
  const info = execFileSync("pdfinfo", [pdf], { encoding: "utf8" });
  const pages = Number(info.match(/Pages:\s+(\d+)/)?.[1]);
  assert.ok(pages >= 8);
  const extracted = JSON.parse(
    execFileSync(
      "python",
      [
        "-c",
        `import json,sys
from pypdf import PdfReader
r=PdfReader(sys.argv[1]); runs=[]; texts=[]
for i,p in enumerate(r.pages):
 def visit(t,cm,tm,font,size):
  if t.strip(): runs.append({"page":i+1,"x":tm[4],"y":tm[5],"size":size,"text":t})
 texts.append(p.extract_text(visitor_text=visit))
print(json.dumps({"text":"\\n".join(texts),"runs":runs},ensure_ascii=True))`,
        pdf,
      ],
      { encoding: "utf8", maxBuffer: 12000000 },
    ),
  );
  const text = extracted.text;
  await writeFile(path.join(out, `${name}.txt`), text);
  for (const section of [
    "Business profile",
    "Recommended systems",
    "Connections",
    "Operational impact",
    "Readiness assessment",
    "Implementation roadmap",
    "itshamid.com",
  ])
    assert.ok(text.includes(section), section);
  assert.ok(text.includes("not necessarily cash savings"));
  for (let i = 1; i <= pages; i++)
    assert.ok(text.includes(`${i} / ${pages}`), `page numbering ${i}`);
  if (name === "restaurant")
    assert.ok(text.includes("handoff"), "real simulation evidence");
  if (name === "clinic")
    assert.ok(text.includes("administrative"), "healthcare boundary");
  if (name === "long-custom") {
    assert.ok(text.includes("60."));
    assert.ok(pages > 20, "long content paginates");
  }
  const words = text.split(/\s+/).length;
  for (const run of extracted.runs)
    assert.ok(
      run.x >= 45 && run.x <= 550 && run.y >= 20 && run.y <= 815,
      `${name} text baseline inside page: ${JSON.stringify(run)}`,
    );
  await writeFile(
    path.join(out, `${name}-baselines.json`),
    JSON.stringify(extracted.runs, null, 2),
  );
  assert.ok(words > 500);
  // Every page is rasterized; contact sheets support a complete visual inspection.
  const imagePrefix = path.join(out, name);
  execFileSync("pdftoppm", ["-scale-to", "1000", "-png", pdf, imagePrefix]);
  const tiles = [];
  for (let i = 1; i <= pages; i++) {
    const number = String(i).padStart(String(pages).length, "0");
    const source = `${imagePrefix}-${number}.png`;
    const resized = await sharp(source).resize({ width: 200 }).toBuffer();
    tiles.push({
      input: resized,
      left: ((i - 1) % 5) * 210,
      top: Math.floor((i - 1) / 5) * 295,
    });
  }
  await sharp({
    create: {
      width: 1050,
      height: Math.ceil(pages / 5) * 295,
      channels: 3,
      background: "#d9d5cd",
    },
  })
    .composite(tiles)
    .png()
    .toFile(path.join(out, `${name}-all-pages.png`));
  const svg = workflowSvg(project.workflows[0]);
  assert.match(svg, /<svg/);
  assert.ok(!/<script|foreignObject|onload|javascript:/i.test(svg));
  await writeFile(path.join(out, `${name}-workflow.svg`), svg);
  checks.push({
    name,
    pages,
    bytes: bytes.length,
    words,
    rasterizedPages: pages,
  });
  console.log("PASS", name, { pages, bytes: bytes.length, words });
}
const dangerous = structuredClone(restaurant.workflows[0]);
dangerous.name = '<script>alert("x")</script>';
assert.ok(
  !workflowSvg(dangerous).includes("<script>"),
  "SVG escapes arbitrary title text",
);
const unsupported = structuredClone(restaurant);
unsupported.name = "حمید";
await assert.rejects(
  () => createBlueprintPdf(unsupported, font),
  /outside the PDF report font/,
);
await writeFile(
  path.join(out, "report.json"),
  JSON.stringify({ checks, svgEscaping: true }, null, 2),
);
console.log(
  "PDF bytes, extracted content, text baselines, numbering and SVG checks passed; rendered images await visual review.",
);
