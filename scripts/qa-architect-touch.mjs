import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { mkdir, writeFile } from "node:fs/promises";

const base = process.env.QA_BASE_URL || "http://127.0.0.1:3004";
const browser = await chromium.launch({
  executablePath:
    process.env.BROWSER_PATH ||
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
});
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
  reducedMotion: "reduce",
  acceptDownloads: true,
});
await context.route(/https?:\/\/(?!127\.0\.0\.1|localhost)/, (route) =>
  route.abort(),
);
const page = await context.newPage();
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
await mkdir("qa-output/architect/screens", { recursive: true });
const report = {
  input: "Chromium phone emulation, touch events, 390×844, DPR 2",
  checks: [],
  errors,
};
async function nav(name) {
  await page.evaluate(() => scrollTo(0, 0));
  await page.getByRole("button", { name: "Open workspace navigation" }).tap();
  await page
    .getByRole("navigation", { name: "Automation workspace" })
    .getByRole("button", { name, exact: true })
    .tap();
}
try {
  await page.goto(base + "/labs/automation-architect/studio/", {
    waitUntil: "networkidle",
  });
  assert.ok(await page.evaluate(() => navigator.maxTouchPoints > 0));
  await nav("Business discovery");
  await page
    .locator(".aa-industry")
    .filter({ hasText: "Restaurant & café" })
    .tap();
  await page.getByRole("button", { name: "Continue", exact: true }).tap();
  await page
    .getByLabel("Operating model", { exact: true })
    .selectOption("Mixed operations");
  await page.getByLabel("Team size", { exact: true }).fill("3");
  await page.getByLabel("Daily enquiries / tasks", { exact: true }).fill("18");
  await page.getByLabel("Working days per month", { exact: true }).fill("24");
  await page.getByRole("button", { name: "Continue", exact: true }).tap();
  await page.getByRole("button", { name: "Continue", exact: true }).tap();
  await page
    .getByRole("button", { name: "Find bottlenecks", exact: true })
    .tap();
  await page
    .locator(".aa-bottleneck")
    .filter({ hasText: "Manual appointment coordination" })
    .getByRole("checkbox")
    .tap();
  await page
    .getByRole("button", { name: "Review opportunities", exact: true })
    .tap();
  const recommendation = page.locator(".aa-recommendation").filter({
    has: page.getByRole("heading", {
      name: "Table reservation requests",
      exact: true,
    }),
  });
  await recommendation
    .getByRole("button", { name: "Add to blueprint", exact: true })
    .tap();
  await recommendation
    .getByRole("button", { name: "Open workflow", exact: true })
    .tap();
  await page.locator(".aa-explorer-node").first().tap();
  await page
    .getByLabel("Step title", { exact: true })
    .fill("Enquiry edited on touch screen");
  await page.getByRole("button", { name: "Close step settings" }).tap();
  report.checks.push(
    "Discovery and accepted workflow edited with touch controls",
  );
  await page.getByRole("button", { name: "Canvas", exact: true }).tap();
  await page.locator(".aa-flow-node").first().waitFor();
  await page.locator(".aa-canvas").scrollIntoViewIfNeeded();
  const before = await page
    .locator(".react-flow__viewport")
    .getAttribute("style");
  const box = await page.locator(".aa-canvas").boundingBox();
  const x = box.x + 30;
  const y = Math.min(box.y + box.height / 2, 680);
  const session = await context.newCDPSession(page);
  await session.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [{ x, y }],
  });
  for (let step = 1; step <= 10; step++)
    await session.send("Input.dispatchTouchEvent", {
      type: "touchMove",
      touchPoints: [{ x: x + step * 5, y: y + step * 7 }],
    });
  await session.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });
  const after = await page
    .locator(".react-flow__viewport")
    .getAttribute("style");
  assert.notEqual(
    after,
    before,
    "real touch panning changes the graph viewport",
  );
  const scaleBefore = await page
    .locator(".react-flow__viewport")
    .evaluate(
      (element) => new DOMMatrix(getComputedStyle(element).transform).a,
    );
  const centerX = box.x + box.width / 2;
  const centerY = Math.min(box.y + box.height / 2, 650);
  await session.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [
      { x: centerX - 25, y: centerY },
      { x: centerX + 25, y: centerY },
    ],
  });
  for (let step = 1; step <= 10; step++)
    await session.send("Input.dispatchTouchEvent", {
      type: "touchMove",
      touchPoints: [
        { x: centerX - 25 - step * 4, y: centerY },
        { x: centerX + 25 + step * 4, y: centerY },
      ],
    });
  await session.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });
  const scaleAfter = await page
    .locator(".react-flow__viewport")
    .evaluate(
      (element) => new DOMMatrix(getComputedStyle(element).transform).a,
    );
  assert.ok(
    scaleAfter > scaleBefore,
    "two-finger touch pinch increases canvas zoom",
  );
  await page.getByRole("button", { name: "Fit workflow", exact: true }).tap();
  report.checks.push(
    "Canvas responds to native browser touch panning, pinch zoom and explicit fit",
  );
  await nav("Simulator");
  await page.getByRole("button", { name: "Run scenario", exact: true }).tap();
  await page.waitForFunction(
    () =>
      document.querySelector(".aa-simulation-controls strong")?.textContent ===
      "handoff",
  );
  report.checks.push(
    "Graph-driven simulation reaches a named human handoff on mobile",
  );
  await nav("Impact & readiness");
  await page
    .getByLabel("Daily tasks in this shared pool", { exact: true })
    .fill("18");
  await nav("Blueprint");
  const waiting = page.waitForEvent("download");
  await page
    .getByRole("button", { name: "Download blueprint PDF", exact: true })
    .tap();
  const file = await waiting;
  assert.equal(await file.failure(), null);
  await file.saveAs("qa-output/architect/touch-blueprint.pdf");
  assert.ok(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 1,
    ),
  );
  report.checks.push(
    "Impact editing and actual PDF download work on an emulated phone",
  );
  assert.deepEqual(errors, []);
  console.log(
    "PASS Four touch interaction checks: onboarding/editing, native canvas pan/fit, simulation and real PDF export.",
  );
} finally {
  await writeFile(
    "qa-output/architect/touch-report.json",
    JSON.stringify(report, null, 2),
  );
  await browser.close();
}
