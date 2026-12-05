import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { createRequire } from "node:module";

const base = process.env.QA_BASE_URL || "http://127.0.0.1:3003";
const require = createRequire(import.meta.url);
const { sampleProject } = require(
  path.resolve("qa-output/architect-engine/project.cjs"),
);
const directory = "out/_next/static/chunks";
const flow = [],
  pdf = [];
for (const file of await readdir(directory, { recursive: true })) {
  if (!file.endsWith(".js")) continue;
  const source = await readFile(path.join(directory, file), "utf8");
  if (source.includes("react-flow__renderer"))
    flow.push(file.replaceAll("\\", "/"));
  if (source.includes("jsPDF PubSub Error"))
    pdf.push(file.replaceAll("\\", "/"));
}
assert.ok(
  flow.length > 0 && pdf.length > 0,
  "identify actual installed-library chunks",
);
const browser = await chromium.launch({
  executablePath:
    process.env.BROWSER_PATH ||
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
});
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  reducedMotion: "no-preference",
  acceptDownloads: true,
});
await context.route(/https?:\/\/(?!127\.0\.0\.1|localhost)/, (r) => r.abort());
const page = await context.newPage();
const observations = [];
async function snapshot(label, prohibited) {
  const state = await page.evaluate(() => {
    const resources = performance
      .getEntriesByType("resource")
      .filter((r) => /\.js(?:\?|$)/.test(r.name));
    const navigation = performance.getEntriesByType("navigation")[0];
    return {
      url: location.pathname,
      domInteractiveMs: navigation.domInteractive,
      jsTransferredBytes: resources.reduce((s, r) => s + r.transferSize, 0),
      resources: resources.map((r) => r.name),
      intro: Boolean(
        window.hamidOrigin || document.documentElement.dataset.originIntro,
      ),
    };
  });
  const foundFlow = flow.filter((file) =>
    state.resources.some((url) => url.includes(file)),
  );
  const foundPdf = pdf.filter((file) =>
    state.resources.some((url) => url.includes(file)),
  );
  if (prohibited.includes("flow"))
    assert.deepEqual(foundFlow, [], `${label}: graph code stays lazy`);
  if (prohibited.includes("pdf"))
    assert.deepEqual(foundPdf, [], `${label}: PDF code stays lazy`);
  observations.push({ label, ...state, foundFlow, foundPdf });
  return observations.at(-1);
}
try {
  await page.goto(base + "/", { waitUntil: "networkidle" });
  await snapshot("Existing homepage", ["flow", "pdf"]);
  await page.goto(base + "/labs/automation-architect/", {
    waitUntil: "networkidle",
  });
  const publicPage = await snapshot("Public product", ["flow", "pdf"]);
  assert.equal(publicPage.intro, false);
  await page.goto(base + "/labs/automation-architect/studio/", {
    waitUntil: "networkidle",
  });
  await page.locator(".aa-module h1").waitFor();
  const project = sampleProject();
  project.preferences.module = "workflow";
  await page
    .locator('input[type="file"]')
    .setInputFiles({
      name: "fixture.json",
      mimeType: "application/json",
      buffer: Buffer.from(JSON.stringify(project)),
    });
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Replace workspace", exact: true })
    .click();
  await page.getByRole("button", { name: "Canvas", exact: true }).waitFor();
  const explorer = await snapshot("Studio explorer", ["flow", "pdf"]);
  assert.equal(explorer.intro, false);
  await page.getByRole("button", { name: "Canvas", exact: true }).click();
  await page.locator(".aa-flow-node").first().waitFor();
  assert.ok((await snapshot("Canvas requested", ["pdf"])).foundFlow.length);
  await page.getByRole("button", { name: "Open workspace navigation" }).click();
  await page
    .getByRole("navigation", { name: "Automation workspace" })
    .getByRole("button", { name: "Blueprint", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Download blueprint PDF", exact: true })
    .waitFor();
  await snapshot("Blueprint before download", ["pdf"]);
  const waiting = page.waitForEvent("download");
  await page
    .getByRole("button", { name: "Download blueprint PDF", exact: true })
    .click();
  assert.equal(await (await waiting).failure(), null);
  assert.ok((await snapshot("PDF requested", [])).foundPdf.length);
  console.log(
    "PASS Existing homepage and product exclude graph/PDF vendor code; explorer excludes both; canvas and PDF load only on request.",
  );
} finally {
  await writeFile(
    "qa-output/architect/performance.json",
    JSON.stringify(
      {
        base,
        flowChunks: flow,
        pdfChunks: pdf,
        observations,
        note: "Local lab resource observations, not field Core Web Vitals or a Lighthouse score.",
      },
      null,
      2,
    ),
  );
  await browser.close();
}
