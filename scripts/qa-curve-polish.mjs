import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";
import { corridorProjects } from "./lib/project-inventory.mjs";

const base = process.env.QA_BASE_URL || "http://127.0.0.1:3006";
const output =
  process.env.QA_CURVE_POLISH_OUTPUT || "qa-output/curve-polish/after";
const widths = (
  process.env.QA_WIDTHS || "320,360,375,390,414,430,768,1024,1440,1920"
)
  .split(",")
  .map(Number);
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
const results = { layouts: [], architecture: [], errors: [], checks: [] };
for (const [index, project] of corridorProjects.entries()) {
  assert.equal(project.wallSide, index % 2 === 0 ? "left" : "right");
  assert.ok(project.invitation?.length > 15 && project.invitation.length < 65);
}
results.checks.push(
  `All ${corridorProjects.length} frames alternate left/right and have a project-specific invitation.`,
);
async function walk(page, target) {
  await page.mouse.move(2, page.viewportSize().height - 2);
  await page.evaluate((p) => {
    const host = document.querySelector(".curve-canvas");
    let delta =
      (p - Number(host.dataset.target ?? host.dataset.progress)) * 12000;
    while (Math.abs(delta) > 0.01) {
      const step = Math.sign(delta) * Math.min(1200, Math.abs(delta));
      document.querySelector(".curve-stage").dispatchEvent(
        new WheelEvent("wheel", {
          deltaY: step,
          bubbles: true,
          cancelable: true,
        }),
      );
      delta -= step;
    }
  }, target);
  await page.waitForFunction(
    (p) =>
      Math.abs(
        Number(document.querySelector(".curve-canvas").dataset.progress) - p,
      ) < 0.00001,
    target,
  );
  await page.waitForTimeout(200);
}
try {
  for (const width of widths) {
    const height =
      width === 844 ? 390 : width < 768 ? (width === 320 ? 568 : 844) : 900;
    const context = await browser.newContext({
      viewport: { width, height },
      isMobile: width < 768,
      hasTouch: width < 768,
    });
    await context.addInitScript(() =>
      sessionStorage.setItem("hamid-origin-v1", "seen"),
    );
    await context.route(
      (url) => url.origin !== base,
      (route) => route.abort(),
    );
    const page = await context.newPage();
    const artResponses = new Map();
    page.on("response", (response) => {
      if (
        /\/images\/curve\/(hero-mark-|hamid-gallery-hero)/.test(response.url())
      )
        artResponses.set(response.url(), response.status());
    });
    page.on("pageerror", (error) => results.errors.push(error.message));
    await page.goto(`${base}/work/?curve=1`, { timeout: 120000 });
    await page.waitForSelector('[data-mode="WALK"]', { timeout: 90000 });
    await page.waitForTimeout(1200);
    assert.equal(
      artResponses.size,
      5,
      "All four original hero marks and the end artwork load",
    );
    assert.ok([...artResponses.values()].every((status) => status === 200));
    await page.screenshot({ path: `${output}/walk-${width}.png` });
    const diagnostics = await page.evaluate(() => window.curveDebug?.inspect());
    if (diagnostics) {
      assert.equal(
        diagnostics.architecture.floorTitles,
        corridorProjects.length,
      );
      assert.equal(
        diagnostics.architecture.wallArt.length,
        corridorProjects.length,
      );
      assert.equal(diagnostics.architecture.endArtwork.loaded, true);
      assert.equal(
        new Set(diagnostics.architecture.wallArt.map((x) => x.kind)).size,
        4,
      );
      assert.deepEqual(
        diagnostics.frames.map((f) => f.side),
        corridorProjects.map((p) => p.wallSide),
      );
      results.architecture.push({
        width,
        ...diagnostics.architecture,
        drawCalls: diagnostics.drawCalls,
        triangles: diagnostics.triangles,
      });
    }
    // Includes both Read More destinations: a real case-study link and the in-place story button.
    for (const index of [0, 5, 15]) {
      await walk(
        page,
        Math.max(0, (corridorProjects[index].distance - 7) / 84),
      );
      await page
        .locator(".curve-frame-control")
        .filter({ hasText: corridorProjects[index].title })
        .evaluate((el) => el.click());
      await page.waitForSelector('[data-mode="PREVIEW"]');
      await page.waitForTimeout(350);
      const alignment = await page
        .locator(".curve-preview-info")
        .evaluate((el) => {
          const rect = el.getBoundingClientRect();
          const buttons = [...el.querySelectorAll("button, a")].map((b) => {
            const r = b.getBoundingClientRect();
            const range = document.createRange();
            range.selectNodeContents(b);
            const text = range.getBoundingClientRect();
            const style = getComputedStyle(b);
            const focusExtent =
              parseFloat(style.outlineWidth) + parseFloat(style.outlineOffset);
            return {
              x: r.x,
              y: r.y,
              width: r.width,
              height: r.height,
              focusContained: r.bottom + focusExtent <= rect.bottom + 1,
              textXOffset: Math.abs(
                text.x + text.width / 2 - r.x - r.width / 2,
              ),
              textYOffset: Math.abs(
                text.y + text.height / 2 - r.y - r.height / 2,
              ),
            };
          });
          return {
            bottom: rect.bottom,
            viewport: innerHeight,
            overflow: document.documentElement.scrollWidth > innerWidth,
            buttons,
          };
        });
      if (index === 0)
        await page.screenshot({ path: `${output}/preview-${width}.png` });
      assert.equal(alignment.overflow, false);
      assert.ok(
        alignment.bottom <= height + 1,
        `preview fits ${width}px: ${JSON.stringify(alignment)}`,
      );
      for (const button of alignment.buttons) {
        assert.ok(button.height >= 44);
        if (height < 560)
          assert.ok(
            button.focusContained,
            "Short-screen focus ring is not clipped",
          );
        assert.ok(
          button.textXOffset < 1,
          `text horizontally centered at ${width}px`,
        );
        assert.ok(
          button.textYOffset < 3,
          `text optically centered at ${width}px`,
        );
      }
      if (width >= 768)
        assert.ok(
          Math.abs(alignment.buttons[0].y - alignment.buttons[1].y) < 1,
        );
      else
        assert.ok(
          Math.abs(alignment.buttons[0].x - alignment.buttons[1].x) < 1,
        );
      results.layouts.push({
        width,
        height,
        project: corridorProjects[index].id,
        ...alignment,
      });
      await page.getByRole("button", { name: "Close preview" }).click();
      await page.waitForSelector('[data-mode="WALK"]');
    }
    if ([390, 768, 1440].includes(width)) {
      await walk(page, 0.35);
      await page.screenshot({ path: `${output}/middle-${width}.png` });
      await walk(page, 0.96);
      await page.screenshot({ path: `${output}/end-approach-${width}.png` });
      await walk(page, 1);
      await page.screenshot({ path: `${output}/end-${width}.png` });
      if (diagnostics) {
        const end = await page.evaluate(() => window.curveDebug.inspect());
        assert.deepEqual(
          end.architecture.endArtwork.world,
          diagnostics.architecture.endArtwork.world,
          "Art remains fixed to the end wall while walking",
        );
      }
      const axe = await new AxeBuilder({ page })
        .include(".curve-experience")
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      assert.equal(axe.violations.length, 0, JSON.stringify(axe.violations));
    }
    await context.close();
    console.log(`Curve polish checked ${width} × ${height}`);
  }
  assert.deepEqual(results.errors, []);
} finally {
  await writeFile(`${output}/results.json`, JSON.stringify(results, null, 2));
  await browser.close();
}
console.log(
  "Preview alignment, alternating frames, artwork attachment and responsive checks passed.",
);
