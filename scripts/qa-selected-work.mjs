import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";
import { homepageProjects, projects } from "./lib/project-inventory.mjs";

const base = process.env.QA_BASE_URL || "http://127.0.0.1:3009";
const output =
  process.env.QA_SELECTED_OUTPUT || "qa-output/selected-work/final";
const widths = (
  process.env.QA_SELECTED_WIDTHS || "320,360,375,390,414,430,768,1024,1440,1920"
)
  .split(",")
  .map(Number);
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
const results = { layouts: [], checks: [], errors: [] };
assert.equal(homepageProjects.length, 6);
assert.ok(!homepageProjects.some((p) => p.id === "editing-julian"));
assert.ok(homepageProjects.some((p) => p.id === "realnet-property"));
async function open(width, options = {}) {
  const context = await browser.newContext({
    viewport: { width, height: width < 768 ? 844 : 1000 },
    ...options,
  });
  await context.addInitScript((origin) => {
    if (location.origin === origin)
      sessionStorage.setItem("hamid-origin-v1", "seen");
  }, new URL(base).origin);
  await context.route(
    (url) => url.origin !== base,
    (route) => route.abort(),
  );
  const page = await context.newPage();
  page.on("pageerror", (e) => results.errors.push(e.message));
  await page.goto(base, { waitUntil: "domcontentloaded" });
  await page.evaluate(() => document.fonts.ready);
  return { context, page };
}
async function loadCards(page) {
  for (const card of await page
    .locator(".selected-project-grid article")
    .all()) {
    await card.scrollIntoViewIfNeeded();
    await card.locator(".project-image").evaluate((i) => i.decode());
  }
}
const translate = (image) =>
  image.evaluate(
    (i) => new DOMMatrixReadOnly(getComputedStyle(i).transform).m42,
  );
try {
  for (const width of widths) {
    const { page, context } = await open(width, {
      reducedMotion: "reduce",
      isMobile: width < 768,
      hasTouch: width < 768,
    });
    await loadCards(page);
    const layout = await page
      .locator(".selected-project-grid")
      .evaluate((grid) => {
        const cards = [...grid.children].map((card) => {
          const bounds = card.getBoundingClientRect();
          const image = card.querySelector(".project-image");
          const picture = card
            .querySelector(".capture-screen")
            .getBoundingClientRect();
          const copy = card.querySelector(".project-entry-copy");
          const actions = card.querySelector(".project-entry-actions");
          return {
            id: card.dataset.project,
            x: bounds.x,
            y: bounds.y,
            width: bounds.width,
            height: bounds.height,
            pictureWidth: picture.width,
            copyAlignment: getComputedStyle(copy).textAlign,
            actionsAlignment: getComputedStyle(actions).justifyContent,
            naturalWidth: image.naturalWidth,
            naturalHeight: image.naturalHeight,
            src: image.currentSrc,
          };
        });
        return {
          width: innerWidth,
          columns: getComputedStyle(grid).gridTemplateColumns.split(" ").length,
          overflow: document.documentElement.scrollWidth > innerWidth,
          cards,
        };
      });
    assert.equal(layout.cards.length, 6);
    assert.equal(layout.columns, width < 768 ? 1 : 2);
    assert.equal(layout.overflow, false);
    assert.ok(
      Math.max(...layout.cards.map((c) => c.width)) -
        Math.min(...layout.cards.map((c) => c.width)) <
        1,
    );
    for (const card of layout.cards) {
      assert.match(card.src, /\/projects\/scroll\//);
      assert.ok(
        Math.abs(card.naturalHeight - card.naturalWidth * 2) <= 1,
        "Real long screenshot, not a scaled opening capture",
      );
      assert.ok(card.x >= 15 && card.x + card.width <= width - 15);
      if (width < 768) {
        assert.equal(card.copyAlignment, "center");
        assert.equal(card.actionsAlignment, "center");
      }
    }
    if ([390, 768, 1440].includes(width)) {
      await page.locator("#work").screenshot({
        path: `${output}/selected-${width}.png`,
        animations: "disabled",
        style:
          ".navigation, .skip-link, .mobile-contact { visibility: hidden !important; }",
      });
      const axe = await new AxeBuilder({ page })
        .include("#work")
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      assert.deepEqual(axe.violations, []);
    }
    // Every card retains the correct project dialog and desktop/mobile captures.
    if ([390, 1440].includes(width))
      for (const project of homepageProjects) {
        const card = page.locator(
          `.selected-project-grid [data-project="${project.id}"]`,
        );
        const trigger = card.locator(".project-trigger");
        await trigger.click();
        await page.locator("dialog[open]").waitFor();
        assert.equal(
          await page.locator("#project-dialog-title").innerText(),
          project.title,
        );
        assert.equal(
          await page
            .locator(
              ".project-dialog .project-live-link, .project-dialog a.button",
            )
            .getAttribute("href"),
          project.liveUrl,
        );
        assert.equal(
          await page
            .locator(".project-dialog .project-image")
            .getAttribute("src"),
          width < 768 ? project.mobileThumbnail : project.thumbnail,
        );
        await page.keyboard.press("Escape");
        assert.equal(await page.locator("dialog[open]").count(), 0);
        assert.ok(
          await trigger.evaluate((el) => el === document.activeElement),
        );
      }
    results.layouts.push(layout);
    console.log(`PASS selected layout ${width}`);
    await context.close();
  }
  results.checks.push(
    "Six curated cards; equal two-column desktop and single-column centered mobile; 12 correct dialog journeys and focus restoration; three accessibility scans.",
  );

  const { page, context } = await open(1440, {
    reducedMotion: "no-preference",
  });
  for (const project of homepageProjects) {
    const button = page.locator(
      `.selected-project-grid [data-project="${project.id}"] .project-trigger`,
    );
    const image = button.locator(".project-image");
    await button.scrollIntoViewIfNeeded();
    await image.evaluate((i) => i.decode());
    await page.mouse.move(1, 1);
    await button.hover();
    await page.waitForTimeout(1600);
    assert.ok(
      (await translate(image)) < -30,
      `${project.id} actually scrolls on hover`,
    );
    if (project.id === "realnet-property") {
      await page.waitForTimeout(5000);
      const bottom = await image.evaluate((i) => ({
        image: i.getBoundingClientRect().bottom,
        viewport: i.parentElement.getBoundingClientRect().bottom,
      }));
      assert.ok(
        Math.abs(bottom.image - bottom.viewport) < 2,
        "Hover settles at the end without a blank gap",
      );
      await button.screenshot({ path: `${output}/hover-realnet.png` });
    }
    await page.mouse.move(1, 1);
    await page.waitForTimeout(1100);
    assert.ok(
      Math.abs(await translate(image)) < 1,
      "Mouseleave smoothly restores the opening",
    );
  }
  const first = page.locator(".selected-project-grid .project-trigger").first();
  await first.focus();
  await page.waitForTimeout(1300);
  assert.ok(
    (await translate(first.locator(".project-image"))) < -30,
    "Keyboard focus gets the same preview",
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.waitForTimeout(1000);
  assert.equal(await translate(first.locator(".project-image")), 0);
  await context.close();
  results.checks.push(
    "All six hover previews move; complete hover stops at the image bottom; mouseleave resets; keyboard focus works; runtime reduced motion stops movement.",
  );

  const phone = await open(390, {
    isMobile: true,
    hasTouch: true,
    reducedMotion: "no-preference",
  });
  const tap = phone.page
    .locator(".selected-project-grid .project-trigger")
    .first();
  await tap.scrollIntoViewIfNeeded();
  await tap.tap();
  await phone.page.locator("dialog[open]").waitFor();
  await phone.page.getByRole("button", { name: "Close project details" }).tap();
  assert.equal(await translate(tap.locator(".project-image")), 0);
  await phone.context.close();
  const staticView = await open(390, { javaScriptEnabled: false });
  assert.equal(
    await staticView.page.locator(".selected-project-grid article").count(),
    6,
  );
  assert.equal(
    await staticView.page
      .locator(".selected-project-grid .project-live-link")
      .count(),
    6,
  );
  await staticView.page.goto(`${base}/work/?view=list`);
  assert.equal(
    await staticView.page.locator(".project-archive-grid article").count(),
    projects.length,
  );
  assert.equal(
    await staticView.page
      .locator('.project-archive-grid [data-project="editing-julian"]')
      .count(),
    1,
  );
  await staticView.context.close();
  results.checks.push(
    `Touch opens the screenshot dialog without hover; no-JavaScript retains six cards, real source links and ${projects.length}-project archive destination.`,
  );
  assert.deepEqual(results.errors, []);
} finally {
  await writeFile(`${output}/results.json`, JSON.stringify(results, null, 2));
  await browser.close();
}
console.log(
  JSON.stringify(
    {
      widths: results.layouts.map((l) => l.width),
      checks: results.checks,
      errors: results.errors,
    },
    null,
    2,
  ),
);
