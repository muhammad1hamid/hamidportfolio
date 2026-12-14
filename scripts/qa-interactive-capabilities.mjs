import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import ts from "typescript";

const base = (process.env.QA_BASE_URL || "http://127.0.0.1:3000").replace(
  /\/$/,
  "",
);
const out =
  process.env.QA_INTERACTIVE_OUTPUT || "qa-output/interactive-capabilities";
await mkdir(out, { recursive: true });
const ids = [
  "web-experiences",
  "growth-engine",
  "smart-systems",
  "ai-conversations",
  "dashboards",
  "landing-pages",
];
const hrefs = [
  "/web-development/",
  "/growth/",
  "/services/#smart-systems",
  "/services/#ai-conversations",
  "/business-dashboards/",
  "/landing-page-development/",
];
const widths = [320, 360, 375, 390, 430, 768, 820, 1024, 1280, 1440, 1920];
const hideChrome =
  ".navigation,.mobile-contact,.skip-link{visibility:hidden!important}";
const report = {
  checks: [],
  layouts: [],
  errors: [],
  requests: [],
  failedRequests: [],
};
const geometry = ts.transpileModule(
  await readFile("components/sections/capability-preview-geometry.ts", "utf8"),
  { compilerOptions: { module: ts.ModuleKind.ESNext } },
).outputText;
const { capabilityPreviewBounds, capabilityPreviewTarget } = await import(
  "data:text/javascript;base64," + Buffer.from(geometry).toString("base64")
);
for (const w of [1024, 1280, 1440, 1920]) {
  const bounds = capabilityPreviewBounds({
    width: 400,
    height: 390,
    viewportWidth: w,
    viewportHeight: 900,
  });
  assert.ok(bounds);
  for (const x of [-100, 0, w / 2, w, w * 2])
    for (const y of [-100, 0, 400, 900, 2000]) {
      const p = capabilityPreviewTarget(
        bounds,
        { width: 400, height: 390 },
        { x, y },
      );
      assert.ok(
        p.x >= bounds.minX &&
          p.x <= bounds.maxX &&
          p.y >= bounds.minY &&
          p.y <= bounds.maxY,
      );
    }
}
assert.equal(
  capabilityPreviewBounds({
    width: 440,
    height: 400,
    viewportWidth: 400,
    viewportHeight: 800,
  }),
  null,
);
report.checks.push(
  "Geometry clamps extreme pointer inputs to viewport bounds; impossible viewport space returns a fallback",
);

const browser = await chromium.launch({
  headless: true,
  executablePath:
    process.env.BROWSER_PATH ||
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
async function open(options = {}, missing = false) {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1400 },
    reducedMotion: "no-preference",
    ...options,
  });
  await context.route(
    (u) => u.origin !== new URL(base).origin,
    (r) => r.abort(),
  );
  if (missing)
    await context.route("**/images/capabilities/06-landing-pages.webp", (r) =>
      r.fulfill({ status: 404, body: "Missing test image" }),
    );
  await context.addInitScript(() => {
    try {
      sessionStorage.setItem("hamid-origin-v1", "seen");
    } catch {}
    window.hamidGoogleAnalyticsAllowed = true;
    window.dataLayer = [];
    window.gtag = () => {};
  });
  const page = await context.newPage();
  page.setDefaultTimeout(15000);
  page.on("pageerror", (e) => report.errors.push(e.message));
  if (!missing)
    page.on("response", (r) => {
      if (r.url().includes("/images/capabilities/")) {
        report.requests.push(new URL(r.url()).pathname);
        if (!r.ok()) report.failedRequests.push(r.url());
      }
    });
  await page.goto(base, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  return { context, page };
}
const stage = (p) => p.locator("[data-interactive-capabilities]");
const row = (p, id) => p.locator('[data-capability-row="' + id + '"]');
const link = (p, id) => row(p, id).locator("[data-preview-link]");
const floating = (p) => p.locator("[data-floating-preview]");
async function ready(p, id) {
  await p.waitForFunction((id) => {
    const host = document.querySelector("[data-floating-preview]");
    const card = host.querySelector("[data-floating-media]");
    return (
      host.dataset.visible === "true" &&
      card.dataset.floatingMedia === id &&
      card.dataset.ready === "true"
    );
  }, id);
  await p.waitForTimeout(250);
}
async function bounds(p) {
  const data = await p.evaluate(() => {
    const root = document.querySelector("[data-interactive-capabilities]");
    const preview = document
      .querySelector("[data-floating-preview]")
      .getBoundingClientRect();
    const box = root.getBoundingClientRect();
    const names = [
      ...root.querySelectorAll("[data-preview-link] [data-row-name]"),
    ].map((n) => n.getBoundingClientRect().right);
    const numbers = [
      ...root.querySelectorAll("[data-preview-link] [data-row-number]"),
    ].map((n) => n.getBoundingClientRect().left);
    const nav =
      document.querySelector(".navigation")?.getBoundingClientRect().bottom ||
      0;
    return {
      left: preview.left,
      right: preview.right,
      top: preview.top,
      bottom: preview.bottom,
      listTop: box.top,
      listBottom: box.bottom,
      nameRight: Math.max(...names),
      numberLeft: Math.min(...numbers),
      width: innerWidth,
      height: innerHeight,
      nav,
    };
  });
  assert.ok(
    data.top >= data.nav + 8 && data.bottom <= data.height - 12,
    JSON.stringify(data),
  );
  assert.ok(
    await floating(p).evaluate(
      (host) =>
        host.parentElement === document.body &&
        getComputedStyle(host).position === "fixed" &&
        getComputedStyle(host).pointerEvents === "none",
    ),
    "Preview floats in a body-level layer without intercepting service links",
  );
  assert.ok(data.left >= 0 && data.right <= data.width, JSON.stringify(data));
  return data;
}
try {
  const main = await open();
  const page = main.page;
  await page.locator("#capabilities").scrollIntoViewIfNeeded();
  await stage(page)
    .locator("[data-preview-link]")
    .first()
    .waitFor({ state: "visible" });
  await page.waitForTimeout(700);
  assert.equal(
    await page
      .locator("#capabilities h2")
      .evaluate((e) => getComputedStyle(e).textAlign),
    "center",
  );
  assert.equal(
    await page
      .locator('section[aria-labelledby="process-title"],.scroll-timeline')
      .count(),
    0,
  );
  assert.equal(await page.locator("#services .pillar-card").count(), 4);
  assert.equal(await page.locator("#capabilities h2").count(), 1);
  assert.match(
    await page.locator("#capabilities h2").innerText(),
    /What I build\.\s*See it in context\./,
  );
  assert.equal(await floating(page).count(), 1);
  assert.equal(await floating(page).getAttribute("data-visible"), "false");
  assert.equal(await stage(page).getAttribute("data-active"), null);
  assert.equal(await page.locator("#capabilities video").count(), 0);
  await page
    .locator("#capabilities")
    .screenshot({ path: out + "/desktop-default.png", style: hideChrome });
  const order = await page.evaluate(() =>
    [...document.querySelector("main").children]
      .filter((e) => e.tagName === "SECTION")
      .map((e) => e.id || e.className),
  );
  assert.ok(
    order.findIndex((s) => s === "capabilities") >
      order.findIndex((s) => s.includes("testimonial")),
  );
  for (let i = 0; i < ids.length; i++) {
    assert.equal(await link(page, ids[i]).getAttribute("href"), hrefs[i]);
    const u = new URL(hrefs[i], base);
    const r = await page.request.get(u.origin + u.pathname);
    assert.equal(r.status(), 200);
    if (u.hash)
      assert.ok((await r.text()).includes('id="' + u.hash.slice(1) + '"'));
  }
  const beforeHover = await page.evaluate(() => window.dataLayer.length);
  await floating(page).evaluate((n) => (window.__samePreview = n));
  for (const id of ids) {
    await link(page, id).hover({ position: { x: 180, y: 40 } });
    await ready(page, id);
    const geometry = await bounds(page);
    if (id === "web-experiences")
      assert.ok(
        geometry.top < geometry.listTop - 20,
        "Preview can move above the list instead of remaining in its old lane",
      );
    assert.equal(
      await floating(page)
        .locator("p")
        .first()
        .evaluate((e) => {
          const text = e.getBoundingClientRect(),
            image = document
              .querySelector("[data-floating-preview] img")
              .getBoundingClientRect();
          return text.top >= image.top && text.bottom <= image.bottom;
        }),
      true,
      "Copy overlays the artwork without an extra footer panel",
    );
    assert.equal(await stage(page).getAttribute("data-active"), id);
    assert.ok(await floating(page).evaluate((n) => n === window.__samePreview));
    await page
      .locator("#capabilities")
      .screenshot({ path: out + "/desktop-" + id + ".png", style: hideChrome });
  }
  assert.equal(
    await page.evaluate(() => window.dataLayer.length),
    beforeHover,
    "Hover never counts as a click or lead",
  );
  report.checks.push(
    "Centered section, six real routes, correct media, artwork overlay copy, free viewport movement, persistent preview and no hover analytics",
  );

  await link(page, "growth-engine").hover({ position: { x: 140, y: 40 } });
  await page.waitForFunction(
    () =>
      document.querySelector("[data-interactive-capabilities]")?.dataset
        .active === "growth-engine",
  );
  const name = link(page, "growth-engine").locator("[data-row-name]");
  const early = await name.evaluate((el) => getComputedStyle(el).color);
  const beforeSize = await name.boundingBox();
  await page.waitForTimeout(80);
  const middle = await name.evaluate((el) => getComputedStyle(el).color);
  await page.waitForTimeout(360);
  const finalColor = await name.evaluate((el) => getComputedStyle(el).color);
  const afterSize = await name.boundingBox();
  assert.ok(
    early !== finalColor || middle !== finalColor,
    "Highlight passes through intermediate colors",
  );
  assert.ok(
    Math.abs(beforeSize.width - afterSize.width) < 1 &&
      Math.abs(beforeSize.height - afterSize.height) < 1,
    "Highlight never changes text size",
  );
  report.illumination = { early, middle, final: finalColor };
  report.checks.push(
    "Row emphasis passes through intermediate colors without changing type size; dividers and text illuminate gradually",
  );

  // Synchronous pointer dispatch exposes a real intermediate frame of the damped motion.
  const r = await link(page, "growth-engine").boundingBox();
  await page.mouse.move(r.x + 100, r.y + r.height / 2);
  await ready(page, "growth-engine");
  await page.waitForTimeout(350);
  const motion = await link(page, "growth-engine").evaluate(async (el) => {
    const host = document.querySelector("[data-floating-preview]");
    const start = host.getBoundingClientRect().left;
    const row = el.getBoundingClientRect();
    el.dispatchEvent(
      new PointerEvent("pointermove", {
        bubbles: true,
        pointerType: "mouse",
        clientX: row.right - 160,
        clientY: row.y + row.height / 2,
      }),
    );
    const immediate = host.getBoundingClientRect().left;
    await new Promise((r) =>
      requestAnimationFrame(() => requestAnimationFrame(r)),
    );
    const intermediate = host.getBoundingClientRect().left;
    await new Promise((r) => setTimeout(r, 550));
    return {
      start,
      immediate,
      intermediate,
      end: host.getBoundingClientRect().left,
    };
  });
  assert.ok(motion.end > motion.start + 20, JSON.stringify(motion));
  assert.ok(
    motion.immediate < motion.end - 5 && motion.intermediate < motion.end - 1,
    JSON.stringify(motion),
  );
  assert.ok(motion.intermediate > motion.start, JSON.stringify(motion));
  await bounds(page);
  for (const id of ids)
    await link(page, id).hover({ position: { x: 200, y: 30 } });
  await ready(page, "landing-pages");
  assert.equal(await stage(page).getAttribute("data-active"), "landing-pages");
  await page.mouse.move(5, 80);
  await page.waitForTimeout(300);
  assert.equal(await floating(page).getAttribute("data-visible"), "false");
  assert.equal(await stage(page).getAttribute("data-active"), null);
  report.checks.push(
    "Measured intermediate pointer movement confirms inertia, rapid switching settles on the final asset, and mouse leave resets the list",
  );

  await page.keyboard.press("Tab");
  await link(page, "web-experiences").focus();
  await ready(page, "web-experiences");
  assert.equal(
    await stage(page).getAttribute("data-preview-source"),
    "keyboard",
  );
  assert.ok(
    await link(page, "web-experiences").evaluate(
      (e) => getComputedStyle(e).outlineStyle !== "none",
    ),
  );
  await page.keyboard.press("Escape");
  assert.equal(await floating(page).getAttribute("data-visible"), "false");
  await page.keyboard.press("Enter");
  await page.waitForURL("**/web-development/");
  await page.goBack({ waitUntil: "load" });
  await page.locator("#capabilities").scrollIntoViewIfNeeded();
  await link(page, "growth-engine").hover({ position: { x: 180, y: 40 } });
  await ready(page, "growth-engine");
  const pointer = await link(page, "growth-engine").boundingBox();
  const px = pointer.x + 180,
    py = pointer.y + 40;
  await page.evaluate(() => window.scrollBy({ top: 93, behavior: "instant" }));
  await page.waitForTimeout(200);
  const under = await page.evaluate(
    ({ x, y }) =>
      document.elementFromPoint(x, y)?.closest("[data-capability-row]")?.dataset
        .capabilityRow ?? null,
    { x: px, y: py },
  );
  assert.equal(await stage(page).getAttribute("data-active"), under);
  if ((await floating(page).getAttribute("data-visible")) === "true")
    await bounds(page);
  await page.evaluate(() =>
    window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }),
  );
  await page.waitForTimeout(250);
  assert.equal(await floating(page).getAttribute("data-visible"), "false");
  report.checks.push(
    "Keyboard preview, visible focus, Escape and Enter work; scroll updates the row under a stationary pointer and clears offscreen media",
  );

  for (let i = 0; i < ids.length; i++) {
    // Native reveal animations keep offscreen rows hidden after browser back.
    // Bring the list into view before testing its real, unforced navigation.
    await stage(page).scrollIntoViewIfNeeded();
    try {
      await link(page, ids[i]).click();
    } catch (error) {
      report.navigationFailure = await page.evaluate(() => ({
        url: location.href,
        viewport: { width: innerWidth, height: innerHeight },
        mode: document.querySelector("[data-interactive-capabilities]")?.dataset
          .mode,
        active: document.querySelector("[data-interactive-capabilities]")
          ?.dataset.active,
        names: [
          ...document.querySelectorAll("[data-preview-link] [data-row-name]"),
        ].map((name) => ({
          text: name.textContent,
          box: name.getBoundingClientRect().toJSON(),
          font: getComputedStyle(name).fontSize,
        })),
        numbers: [
          ...document.querySelectorAll("[data-preview-link] [data-row-number]"),
        ].map((name) => name.getBoundingClientRect().toJSON()),
        list: document
          .querySelector("[data-interactive-capabilities]")
          ?.getBoundingClientRect()
          .toJSON(),
      }));
      console.log(JSON.stringify(report.navigationFailure));
      throw error;
    }
    const destination = new URL(hrefs[i], base);
    await page.waitForURL(
      (url) =>
        url.pathname === destination.pathname && url.hash === destination.hash,
    );
    await page.goBack({ waitUntil: "load" });
    await stage(page).waitFor({ state: "visible" });
    await page.waitForFunction(
      () =>
        document.querySelector("[data-interactive-capabilities]")?.dataset
          .mode === "floating",
    );
  }
  report.checks.push(
    "All six desktop service links navigate to their original routes and anchors, and browser back returns to the showcase",
  );

  for (const width of widths) {
    console.log("Responsive capabilities", width);
    await page.setViewportSize({ width, height: width < 768 ? 844 : 1100 });
    await page.locator("#capabilities").scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    const state = await page.locator("#capabilities").evaluate((e) => ({
      width: innerWidth,
      overflow: document.documentElement.scrollWidth > innerWidth + 1,
      mode: e.querySelector("[data-interactive-capabilities]").dataset.mode,
      names: [...e.querySelectorAll("[data-capability-row]")].map((r) => {
        const n = r.querySelector(
          e.querySelector("[data-interactive-capabilities]").dataset.mode ===
            "floating"
            ? "[data-preview-link] [data-row-name]"
            : "summary ." + r.querySelector("summary span").className,
        );
        return { width: n.clientWidth, scroll: n.scrollWidth };
      }),
    }));
    assert.equal(state.overflow, false, width + " overflow");
    assert.ok(
      state.names.every((n) => n.scroll <= n.width + 1),
      width + " clipped title",
    );
    report.layouts.push(state);
    if ([390, 820, 1440].includes(width)) {
      const axe = await new AxeBuilder({ page })
        .include("#capabilities")
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      assert.deepEqual(
        axe.violations.map((v) => ({
          id: v.id,
          targets: v.nodes.map((n) => n.target),
        })),
        [],
      );
    }
    if ([820, 1280].includes(width))
      await page.locator("#capabilities").screenshot({
        path: out + "/layout-" + width + ".png",
        style: hideChrome,
      });
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => (document.documentElement.style.fontSize = "200%"));
  await page.locator("#capabilities").scrollIntoViewIfNeeded();
  assert.ok(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 1,
    ),
  );
  await page.evaluate(() => (document.documentElement.style.fontSize = ""));
  await main.context.close();
  report.checks.push(
    "Eleven responsive widths, three WCAG A/AA scans and enlarged text fit without horizontal overflow",
  );

  const mobile = await open({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    reducedMotion: "reduce",
  });
  const p = mobile.page;
  await p.locator("#capabilities").scrollIntoViewIfNeeded();
  assert.equal(await stage(p).getAttribute("data-mode"), "inline");
  assert.equal(await p.locator("#capabilities details[open]").count(), 0);
  await p
    .locator("#capabilities")
    .screenshot({ path: out + "/mobile-collapsed.png", style: hideChrome });
  const summary = (id) => row(p, id).locator("summary");
  await summary("growth-engine").tap();
  await p.waitForFunction(
    () =>
      document.querySelector('[data-capability-row="growth-engine"] details')
        ?.open &&
      document
        .querySelector('[data-capability-row="growth-engine"] summary')
        ?.getAttribute("aria-expanded") === "true",
  );
  assert.equal(
    await summary("growth-engine").getAttribute("aria-expanded"),
    "true",
  );
  await row(p, "growth-engine")
    .locator("img")
    .evaluate((i) => i.decode());
  await p
    .locator("#capabilities")
    .screenshot({ path: out + "/mobile-expanded.png", style: hideChrome });
  await summary("smart-systems").tap();
  await p.waitForFunction(
    () =>
      document
        .querySelector('[data-capability-row="smart-systems"] summary')
        ?.getAttribute("aria-expanded") === "true" &&
      document
        .querySelector('[data-capability-row="growth-engine"] summary')
        ?.getAttribute("aria-expanded") === "false",
  );
  assert.equal(await p.locator("#capabilities details[open]").count(), 1);
  assert.equal(
    await row(p, "growth-engine").locator("details").getAttribute("open"),
    null,
  );
  await row(p, "smart-systems")
    .getByRole("link", { name: "Explore Smart Systems", exact: true })
    .tap();
  await p.waitForURL("**/services/#smart-systems");
  await p.goBack({ waitUntil: "load" });
  await summary("dashboards").focus();
  await p.keyboard.press("Enter");
  await row(p, "dashboards")
    .getByRole("link", { name: "Explore Dashboards", exact: true })
    .waitFor();
  const axe = await new AxeBuilder({ page: p })
    .include("#capabilities")
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  assert.deepEqual(
    axe.violations.map((v) => v.id),
    [],
  );
  await mobile.context.close();
  report.checks.push(
    "Real touch taps open one inline panel, keep aria-expanded in sync, navigate to the original destination and allow keyboard expansion",
  );

  const reduced = await open({ reducedMotion: "reduce" });
  await reduced.page.locator("#capabilities").scrollIntoViewIfNeeded();
  await link(reduced.page, "growth-engine").hover({
    position: { x: 100, y: 40 },
  });
  await ready(reduced.page, "growth-engine");
  const x = (await floating(reduced.page).boundingBox()).x;
  await link(reduced.page, "growth-engine").hover({
    position: { x: 900, y: 40 },
  });
  await reduced.page.waitForTimeout(150);
  assert.ok(Math.abs((await floating(reduced.page).boundingBox()).x - x) < 1);
  assert.equal(await reduced.page.locator("#capabilities video").count(), 0);
  await reduced.context.close();
  const wideTouch = await open({
    viewport: { width: 1280, height: 900 },
    hasTouch: true,
    isMobile: true,
  });
  assert.equal(await stage(wideTouch.page).getAttribute("data-mode"), "inline");
  await wideTouch.context.close();
  report.checks.push(
    "Reduced motion uses a stable preview with no inertia, while a wide touch-only device keeps native expansion",
  );

  const failed = await open({ reducedMotion: "reduce" }, true);
  await failed.page.locator("#capabilities").scrollIntoViewIfNeeded();
  await link(failed.page, "landing-pages").hover({
    position: { x: 100, y: 35 },
  });
  await ready(failed.page, "landing-pages");
  assert.match(await floating(failed.page).innerText(), /Preview unavailable/);
  assert.equal(
    await link(failed.page, "landing-pages").getAttribute("href"),
    "/landing-page-development/",
  );
  await failed.context.close();
  const plain = await open({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  const native = row(plain.page, "web-experiences").locator("details");
  await native.locator("summary").click();
  assert.ok(await native.evaluate((n) => n.open));
  assert.equal(
    await native
      .getByRole("link", { name: "Explore Web Experiences", exact: true })
      .getAttribute("href"),
    "/web-development/",
  );
  for (const id of ids)
    assert.ok(
      (await row(plain.page, id).locator("p").textContent()).length > 40,
    );
  await plain.context.close();
  report.checks.push(
    "Missing media shows a stable factual fallback, and native no-JavaScript disclosures retain descriptions and real service links",
  );
  assert.deepEqual(report.errors, []);
  assert.deepEqual(report.failedRequests, []);
} finally {
  await browser.close();
  await writeFile(out + "/results.json", JSON.stringify(report, null, 2));
}
console.log(
  JSON.stringify(
    {
      checks: report.checks,
      widths: report.layouts.length,
      errors: report.errors,
    },
    null,
    2,
  ),
);
