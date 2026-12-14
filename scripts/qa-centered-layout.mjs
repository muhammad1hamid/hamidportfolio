import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { mkdir, writeFile } from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
const base = process.env.QA_BASE_URL || "http://127.0.0.1:3033";
const out = process.env.QA_POLISH_OUTPUT || "qa-output/centered-polish";
await mkdir(out, { recursive: true });
const report = { layouts: [], errors: [], checks: [] };
const browser = await chromium.launch({
  headless: true,
  executablePath:
    process.env.BROWSER_PATH ||
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
try {
  const context = await browser.newContext({
    reducedMotion: "reduce",
    viewport: { width: 1440, height: 1100 },
  });
  await context.route(
    (u) => u.host !== new URL(base).host,
    (r) => r.abort(),
  );
  await context.addInitScript(() => {
    try {
      sessionStorage.setItem("hamid-origin-v1", "seen");
    } catch {}
  });
  const page = await context.newPage();
  page.on("pageerror", (e) => report.errors.push(e.message));
  for (const path of ["/growth/", "/about/"]) {
    await page.goto(base + path, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    for (const width of [
      320, 360, 375, 390, 430, 768, 820, 1024, 1280, 1440, 1920,
    ]) {
      await page.setViewportSize({ width, height: width < 768 ? 844 : 1100 });
      await page.evaluate(() => scrollTo(0, 0));
      await page.waitForTimeout(100);
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
        path + " overflow " + width,
      );
      if (path === "/growth/" && width < 768) {
        const hero = await page.locator(".growth-hero").evaluate((el) => {
          const art = el.querySelector("picture"),
            h = el.getBoundingClientRect(),
            b = art.getBoundingClientRect();
          return {
            center: getComputedStyle(el.querySelector("h1")).textAlign,
            position: getComputedStyle(art).position,
            hero: { top: h.top, bottom: h.bottom },
            image: { top: b.top, bottom: b.bottom },
          };
        });
        assert.equal(hero.center, "center");
        assert.equal(hero.position, "absolute");
        assert.ok(
          hero.image.top >= hero.hero.top - 1 &&
            hero.image.bottom <= hero.hero.bottom + 1,
        );
      }
      if (path === "/about/") {
        assert.equal(await page.locator('img[src*="role-chess"]').count(), 0);
        const hero = await page.locator("main > header").evaluate((el) => {
          const photo = el
            .querySelector("[data-authentic-portrait]")
            .getBoundingClientRect();
          const identity = el
            .querySelector('ul[aria-label="About Hamid"]')
            .getBoundingClientRect();
          return {
            photoBottom: photo.bottom,
            identityTop: identity.top,
            alignment: getComputedStyle(el.querySelector("h1")).textAlign,
          };
        });
        assert.equal(hero.alignment, "center");
        assert.ok(hero.identityTop >= hero.photoBottom - 1);
        for (const heading of await page.locator("main h2").all())
          assert.equal(
            await heading.evaluate((el) => getComputedStyle(el).textAlign),
            "center",
          );
      }
      if ([390, 820, 1440].includes(width)) {
        for (const image of await page
          .locator("main img[loading='eager']")
          .all())
          await image.evaluate((i) => i.decode().catch(() => {}));
        if (path === "/about/") {
          for (
            let y = 0;
            y <
            (await page.evaluate(() => document.documentElement.scrollHeight));
            y += 700
          ) {
            await page.evaluate(
              (y) => scrollTo({ top: y, behavior: "instant" }),
              y,
            );
            await page.waitForTimeout(90);
          }
          await page
            .locator("main img")
            .evaluateAll((images) =>
              Promise.all(images.map((i) => i.decode().catch(() => {}))),
            );
          await page.evaluate(() => scrollTo(0, 0));
        }
        await page.screenshot({
          path: out + "/" + path.slice(1, -1) + "-" + width + ".png",
          fullPage: path === "/about/",
        });
        const result = await new AxeBuilder({ page })
          .include("main")
          .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
          .analyze();
        assert.deepEqual(
          result.violations.map((v) => ({
            id: v.id,
            targets: v.nodes.map((n) => n.target),
          })),
          [],
        );
      }
      report.layouts.push({ path, width });
    }
  }
  assert.deepEqual(report.errors, []);
  report.checks.push(
    "Growth mobile image remains inside its centered hero at all five phone widths",
    "About intro and every h2 are centered, portrait precedes identity and decorative chess is absent",
    "Both pages fit all eleven widths; six WCAG A/AA scans pass with no runtime exceptions",
  );
} finally {
  await browser.close();
  await writeFile(out + "/results.json", JSON.stringify(report, null, 2));
}
console.log(JSON.stringify(report, null, 2));
