import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";

const base = process.env.QA_BASE_URL || "http://127.0.0.1:3000";
const output = "qa-output/seo-engineering/ux";
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
  executablePath:
    process.env.BROWSER_PATH ||
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
const checks = [],
  failures = [];
const routes = [
  "/",
  "/web-development/",
  "/work/",
  "/work/realnet-property/",
  "/insights/measure-whatsapp-enquiries/",
  "/contact/",
];
const tags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
try {
  for (const width of [390, 1440]) {
    const context = await browser.newContext({
      viewport: { width, height: 960 },
      reducedMotion: "reduce",
    });
    await context.route("**/*", (route) =>
      new URL(route.request().url()).origin === new URL(base).origin
        ? route.continue()
        : route.abort(),
    );
    const page = await context.newPage();
    for (const route of routes) {
      await page.goto(base + route, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      const result = await new AxeBuilder({ page })
        .include("#main")
        .withTags(tags)
        .analyze();
      const violations = result.violations.map((v) => ({
        id: v.id,
        targets: v.nodes.map((n) => n.target),
      }));
      checks.push({ route, width, violations });
      if (violations.length) failures.push({ route, width, violations });
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
      );
    }
    await page.goto(base + "/work/", { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const hydrated = await page.locator(".archive-heading").boundingBox();
    const staticContext = await browser.newContext({
      javaScriptEnabled: false,
      viewport: { width, height: 960 },
    });
    const staticPage = await staticContext.newPage();
    await staticPage.goto(base + "/work/", { waitUntil: "load" });
    await staticPage.evaluate(() => document.fonts.ready);
    const initial = await staticPage.locator(".archive-heading").boundingBox();
    for (const key of ["x", "y", "width", "height"])
      assert.ok(
        Math.abs(initial[key] - hydrated[key]) < 1,
        `Work initial/hydrated ${key} at ${width}`,
      );
    assert.equal(
      await staticPage
        .getByRole("button", { name: "Enter the 3D corridor" })
        .isDisabled(),
      true,
    );
    checks.push({
      name: "Work reserves final gallery-control geometry without JavaScript",
      width,
      initial,
      hydrated,
    });
    await staticContext.close();
    const trigger = page.locator(".project-trigger").first();
    await trigger.focus();
    await page.keyboard.press("Enter");
    await page.locator("dialog.project-dialog[open]").waitFor();
    await page.keyboard.press("Escape");
    await page.waitForFunction(() =>
      document.activeElement?.classList.contains("project-trigger"),
    );
    checks.push({
      name: "Project preview opens with keyboard, Escape closes and restores focus",
      width,
    });
    await context.close();
  }
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    reducedMotion: "no-preference",
  });
  await context.addInitScript(() =>
    sessionStorage.setItem("hamid-origin-v1", "seen"),
  );
  await context.route("**/*", (route) =>
    new URL(route.request().url()).origin === new URL(base).origin
      ? route.continue()
      : route.abort(),
  );
  const page = await context.newPage();
  await page.goto(base + "/work/", { waitUntil: "load" });
  await page
    .locator('.curve-experience[data-mode="WALK"]')
    .waitFor({ timeout: 30000 });
  const result = await new AxeBuilder({ page })
    .include(".curve-walk")
    .withTags(tags)
    .analyze();
  const violations = result.violations.map((v) => ({
    id: v.id,
    targets: v.nodes.map((n) => n.target),
  }));
  checks.push({
    name: "Normal-motion mobile corridor controls remain accessible",
    violations,
  });
  if (violations.length)
    failures.push({ route: "/work/ normal motion", violations });
  await page
    .getByRole("button", { name: "List view", exact: true })
    .first()
    .click();
  await page.locator('.curve-experience[data-mode="FALLBACK"]').waitFor();
  assert.equal(await page.locator(".project-trigger").count(), 20);
  checks.push({
    name: "Normal corridor can return to the 20-project native list",
  });
} finally {
  await browser.close();
  await writeFile(
    `${output}/report.json`,
    JSON.stringify(
      {
        base,
        checkedAt: new Date().toISOString(),
        tags,
        checks,
        failures,
        limitation:
          "Automated scans and keyboard checks do not certify full WCAG conformance.",
      },
      null,
      2,
    ),
  );
}
console.log(JSON.stringify({ groups: checks.length, failures }, null, 2));
assert.equal(failures.length, 0);
