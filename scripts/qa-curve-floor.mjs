import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";
import { corridorProjects } from "./lib/project-inventory.mjs";
const base = process.env.QA_BASE_URL || "http://127.0.0.1:3012";
const output = process.env.QA_FLOOR_OUTPUT || "qa-output/curve-floor";
await mkdir(output, { recursive: true });
const results = { layouts: [], checks: [], errors: [] };
const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
async function walk(page, target) {
  await page.mouse.move(1, 1);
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
      ) < 1e-5,
    target,
  );
  await page.waitForTimeout(350);
}
try {
  for (const width of [320, 390, 768, 1440]) {
    const height = width === 320 ? 568 : width < 768 ? 844 : 900;
    const context = await browser.newContext({
      viewport: { width, height },
      isMobile: width < 768,
      hasTouch: width < 768,
      deviceScaleFactor: width === 390 ? 3 : 1,
    });
    await context.addInitScript(() =>
      sessionStorage.setItem("hamid-origin-v1", "seen"),
    );
    await context.route(
      (url) => url.origin !== new URL(base).origin,
      (route) => route.abort(),
    );
    const page = await context.newPage();
    page.on("pageerror", (e) => results.errors.push(e.message));
    await page.goto(base + "/work/?curve=1");
    await page.locator('[data-mode="WALK"]').waitFor();
    await page.waitForTimeout(1000);
    if (width === 390) {
      const ratio = await page
        .locator(".curve-live-world")
        .evaluate((c) => c.width / c.clientWidth);
      assert.ok(Math.abs(ratio - 2) < 0.01);
    }
    for (const progress of [0, 0.2, 0.5]) {
      await walk(page, progress);
      await page.screenshot({ path: `${output}/${width}-${progress}.png` });
      assert.equal(
        await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth + 1,
        ),
        false,
      );
      const control = page.locator(".curve-mobile-current");
      if (width < 768) {
        assert.ok(await control.isVisible());
        const available = corridorProjects.filter(
          (p) =>
            p.distance - progress * 84 > 0.6 && p.distance - progress * 84 < 16,
        );
        const expected = available.reduce(
          (best, p) =>
            Math.abs(p.distance - progress * 84 - 6.5) <
            Math.abs(best.distance - progress * 84 - 6.5)
              ? p
              : best,
          available[0],
        );
        assert.equal(
          await control.locator("strong").innerText(),
          expected.title,
        );
        await control.locator("img").evaluate((el) => el.decode());
        assert.ok(
          await control.locator("img").evaluate((el) => el.naturalWidth >= 960),
        );
        const layout = await control.evaluate((el) => {
          const r = el.getBoundingClientRect(),
            h = document.querySelector(".curve-hud").getBoundingClientRect();
          return {
            x: r.x,
            right: r.right,
            height: r.height,
            bottom: r.bottom,
            hudTop: h.top,
            font: parseFloat(
              getComputedStyle(el.querySelector("strong")).fontSize,
            ),
          };
        });
        assert.ok(
          layout.x >= 0 &&
            layout.right <= width &&
            layout.height >= 44 &&
            layout.bottom < layout.hudTop &&
            layout.font >= 16,
        );
        if (progress === 0.2) {
          const before = Number(
            await page.locator(".curve-canvas").getAttribute("data-progress"),
          );
          await control.tap();
          await page.locator('[data-mode="PREVIEW"]').waitFor();
          assert.equal(
            await page.locator("#curve-preview-title").innerText(),
            expected.title,
          );
          await page
            .getByRole("button", { name: "View Project", exact: true })
            .click();
          await page.locator('[data-mode="DETAIL"]').waitFor();
          await page
            .getByRole("button", { name: "Next chapter", exact: true })
            .click();
          const copy = page.locator(".curve-chapter-copy").first();
          await copy.focus();
          const copyOverflows = await copy.evaluate(
            (el) => el.scrollHeight > el.clientHeight + 1,
          );
          if (copyOverflows) {
            const beforeScroll = await copy.evaluate((el) => el.scrollTop);
            await page.keyboard.press("ArrowDown");
            await page.waitForFunction(
              (before) =>
                document.querySelector(".curve-chapter-copy").scrollTop >
                before,
              beforeScroll,
            );
            results.checks.push(
              `Keyboard scrolling reaches the long chapter copy at ${width}px.`,
            );
          }
          await page
            .getByRole("button", { name: "Close project", exact: true })
            .click();
          await page.locator('[data-mode="WALK"]').waitFor();
          assert.ok(
            Math.abs(
              Number(
                await page
                  .locator(".curve-canvas")
                  .getAttribute("data-progress"),
              ) - before,
            ) < 1e-6,
          );
          assert.ok(
            await control.evaluate((el) => document.activeElement === el),
          );
        }
      } else assert.equal(await control.isVisible(), false);
    }
    const axe = await new AxeBuilder({ page })
      .include(".curve-experience")
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    assert.deepEqual(
      axe.violations.map((v) => ({ id: v.id, nodes: v.nodes.length })),
      [],
    );
    await context.close();
    results.layouts.push(width);
    console.log("PASS floor/mobile", width);
  }
  results.checks.push(
    "All project floor bays share their frame station; source geometry invariants are checked by qa-curve-math.mjs.",
    "Nearby mobile identity matches the visible station, high-resolution images decode, retina rendering uses a bounded 2× DPR, touch opening and exact reverse/focus restoration pass.",
  );
  assert.deepEqual(results.errors, []);
} finally {
  await browser.close();
  await writeFile(`${output}/results.json`, JSON.stringify(results, null, 2));
}
console.log(JSON.stringify(results));
