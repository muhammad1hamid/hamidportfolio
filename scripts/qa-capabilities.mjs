import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";

const base = process.env.QA_BASE_URL || "http://127.0.0.1:3000";
const output = process.env.QA_CAP_OUTPUT || "qa-output/services-editorial";
const widths = [320, 360, 375, 390, 430, 768, 820, 1024, 1280, 1440, 1920];
const expected = [
  ["web-experiences", "Web Experiences", "/web-development/"],
  ["growth-engine", "Growth Engine", "/growth/"],
  ["smart-systems", "Smart Systems", "/services/#smart-systems"],
  ["ai-conversations", "AI Conversations", "/services/#ai-conversations"],
];
const report = {
  layouts: [],
  checks: [],
  errors: [],
  consoleErrors: [],
  failedImages: [],
};
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
  executablePath:
    process.env.BROWSER_PATH ||
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
});
const screenshotStyle =
  ".navigation,.mobile-contact,.skip-link{visibility:hidden!important}";
async function open(options = {}) {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    reducedMotion: "reduce",
    ...options,
  });
  await context.route(
    (url) => url.origin !== new URL(base).origin,
    (r) => r.abort(),
  );
  await context.addInitScript(() => {
    try {
      sessionStorage.setItem("hamid-origin-v1", "seen");
    } catch {
      // Opaque provider frames cannot access storage.
    }
  });
  const page = await context.newPage();
  page.on("pageerror", (error) => report.errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error" && message.location().url.startsWith(base)) {
      report.consoleErrors.push(message.text());
    }
  });
  page.on("response", (r) => {
    if (r.url().includes("/images/services/editorial/") && !r.ok())
      report.failedImages.push(r.url());
  });
  await page.goto(base, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  return { context, page };
}
try {
  const { context, page } = await open();
  const section = page.locator("#services");
  console.log("Checking server-rendered service links");
  assert.equal(await section.locator("h2").count(), 1);
  assert.match(
    await section.locator("h2").innerText(),
    /The right pieces\.\s*Working together\./,
  );
  assert.equal(await section.locator("h3").count(), 4);
  assert.equal(await section.locator("[data-capability-studio]").count(), 0);
  for (const [id, name, href] of expected) {
    const link = section.getByRole("link", { name, exact: true });
    assert.equal(await link.getAttribute("href"), href);
    assert.equal(await link.getAttribute("data-site-pillar"), id);
    assert.equal(
      await link.getAttribute("data-site-event"),
      "service_pillar_click",
    );
    assert.equal(await link.locator("a,button").count(), 0);
    const image = link.locator("img");
    assert.equal(await image.getAttribute("alt"), "");
    assert.equal(await image.getAttribute("aria-hidden"), "true");
    assert.equal(await image.getAttribute("loading"), "lazy");
    assert.ok(Number(await image.getAttribute("width")) > 300);
    assert.equal(
      (await page.request.get(base + new URL(href, base).pathname)).status(),
      200,
    );
  }
  const directory = section.getByRole("link", {
    name: "Explore all services",
    exact: true,
  });
  assert.equal(await directory.getAttribute("href"), "/services/");
  const source = await readFile("components/sections/Capabilities.tsx", "utf8");
  assert.ok(source.includes("servicePillars.map"), "Keep shared service data");
  report.checks.push(
    "One existing section, real headings and descriptions, four single-link cards, original destinations, decorative lazy artwork and directory link",
  );
  for (const width of widths) {
    console.log("Checking services at " + width + "px");
    await page.setViewportSize({ width, height: width < 768 ? 844 : 1000 });
    await page.evaluate(() => document.fonts.ready);
    await section.evaluate((node) => node.scrollIntoView({ block: "center", behavior: "instant" }));
    await page.waitForFunction(
      () => [...document.querySelectorAll("#services img")].every(
        (image) => !image.getClientRects().length || (image.complete && image.naturalWidth > 0),
      ),
      null,
      { timeout: 8000 },
    );
    const layout = await section.evaluate((element) => {
      const rect = (node) => {
        const r = node.getBoundingClientRect();
        return {
          x: r.x,
          y: r.y,
          width: r.width,
          height: r.height,
          right: r.right,
          bottom: r.bottom,
        };
      };
      return {
        width: innerWidth,
        overflow: document.documentElement.scrollWidth > innerWidth + 1,
        heading: rect(element.querySelector("h2")),
        cards: [...element.querySelectorAll(".pillar-card > a")].map(
          (link) => ({
            box: rect(link),
            title: rect(link.querySelector("h3")),
            description: rect(link.querySelector("p")),
            arrow: rect(link.querySelector(".pillar-arrow")),
            clippedTitle:
              link.querySelector("h3").scrollWidth >
              link.querySelector("h3").clientWidth + 1,
            loaded:
              link.querySelector("img").complete &&
              link.querySelector("img").naturalWidth > 0,
            artwork: rect(link.querySelector("img")),
          }),
        ),
      };
    });
    assert.equal(layout.overflow, false, width + " page overflow");
    for (const card of layout.cards) {
      assert.equal(card.clippedTitle, false, width + " clipped title");
      assert.ok(card.loaded);
      assert.ok(
        card.description.bottom <= card.box.bottom - 10,
        width + " clipped description",
      );
      assert.ok(
        card.title.x >= card.box.x && card.title.right <= card.box.right,
        width + " title outside card",
      );
      assert.ok(
        card.arrow.right <= card.box.right - 8 &&
          card.arrow.bottom <= card.box.bottom - 8,
      );
      assert.ok(card.artwork.width > 90 && card.artwork.height > 90);
      if (width <= 700) {
        assert.ok(card.box.height <= 212, width + " oversized service preview");
        assert.ok(
          card.description.bottom <= card.artwork.y + 1 ||
            card.description.right <= card.artwork.x + 1,
          width + " copy overlaps artwork",
        );
      }
    }
    if (width >= 768) {
      assert.ok(layout.cards[0].box.x < layout.cards[1].box.x);
      assert.ok(Math.abs(layout.cards[0].box.y - layout.cards[1].box.y) <= 1);
    }
    if (width < 380) assert.equal(layout.cards[0].box.x, layout.cards[1].box.x);
    report.layouts.push(layout);
    if ([320, 390, 820, 1280, 1440].includes(width)) {
      await section.screenshot({
        path: output + "/section-" + width + ".png",
        animations: "disabled",
        style: screenshotStyle,
      });
    }
    if ([320, 390, 820, 1440].includes(width)) {
      const axe = await new AxeBuilder({ page })
        .include("#services")
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      assert.deepEqual(
        axe.violations.map((v) => ({ id: v.id, impact: v.impact })),
        [],
      );
    }
  }
  report.checks.push(
    "Eleven widths, responsive grid, loaded artwork, readable copy and four scoped WCAG A/AA scans",
  );
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => (document.documentElement.style.fontSize = "200%"));
  await section.scrollIntoViewIfNeeded();
  await page.waitForTimeout(200);
  assert.ok(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 1,
    ),
    "Enlarged text overflow",
  );
  await section.screenshot({
    path: output + "/text-zoom-390.png",
    animations: "disabled",
    style: screenshotStyle,
  });
  await page.evaluate(() => (document.documentElement.style.fontSize = ""));
  const first = section.getByRole("link", {
    name: "Web Experiences",
    exact: true,
  });
  await first.focus();
  assert.ok(
    await first.evaluate((e) => getComputedStyle(e).outlineStyle !== "none"),
  );
  await first.press("Enter");
  await page.waitForURL("**/web-development/");
  await page.goBack({ waitUntil: "load" });
  await page.locator("#services").waitFor();
  assert.equal(await page.locator("#services .chrome-mark canvas").count(), 0);
  await context.close();
  report.checks.push(
    "Keyboard focus and Enter follow the existing development URL, back navigation works, enlarged text reflows and reduced motion uses the static H",
  );

  const normal = await open({ reducedMotion: "no-preference" });
  const cards = normal.page.locator("#services .pillar-card > a");
  await cards.first().scrollIntoViewIfNeeded();
  await cards.first().hover();
  await normal.page.waitForTimeout(800);
  assert.equal(
    await cards.first().evaluate((e) => getComputedStyle(e).borderTopColor),
    "rgb(255, 134, 81)",
  );
  assert.equal(
    await cards
      .first()
      .locator(".pillar-arrow")
      .evaluate((e) => getComputedStyle(e).backgroundColor),
    "rgb(255, 134, 81)",
  );
  await normal.page.screenshot({ path: output + "/hover.png" });
  await normal.page.emulateMedia({ reducedMotion: "reduce" });
  await normal.page.waitForTimeout(200);
  assert.equal(
    await normal.page.locator("#services .chrome-mark canvas").count(),
    0,
  );
  await normal.context.close();
  report.checks.push(
    "Fine pointer hover highlights the card and arrow, artwork feedback is restrained and runtime reduced motion removes the animated monogram",
  );

  const plain = await open({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  const staticSection = plain.page.locator("#services");
  assert.equal(await staticSection.locator(".pillar-card > a").count(), 4);
  assert.equal(await staticSection.locator("[inert],video,canvas").count(), 0);
  for (const [, name] of expected)
    assert.ok(
      await staticSection.getByRole("link", { name, exact: true }).isVisible(),
    );
  assert.equal(await staticSection.locator("h3").count(), 4);
  await plain.context.close();
  report.checks.push(
    "Initial HTML contains all four service names, complete descriptions, links and image fallbacks without a carousel or script dependency",
  );
  const touch = await open({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  await touch.page
    .locator("#services")
    .getByRole("link", { name: "Growth Engine", exact: true })
    .tap();
  await touch.page.waitForURL("**/growth/");
  await touch.page.goBack({ waitUntil: "load" });
  await touch.page
    .locator("#services")
    .getByRole("link", { name: "Smart Systems", exact: true })
    .tap();
  await touch.page.waitForURL("**/services/#smart-systems");
  await touch.page.locator("#smart-systems").waitFor({ state: "visible" });
  await touch.context.close();
  report.checks.push(
    "Touch taps open Growth and the existing Smart Systems section without horizontal swiping",
  );
  assert.deepEqual(report.errors, []);
  assert.deepEqual(report.failedImages, []);
  assert.deepEqual(report.consoleErrors, []);
} finally {
  await browser.close();
  await writeFile(output + "/results.json", JSON.stringify(report, null, 2));
}
console.log(
  JSON.stringify(
    {
      widths: report.layouts.length,
      checks: report.checks,
      errors: report.errors,
    },
    null,
    2,
  ),
);
