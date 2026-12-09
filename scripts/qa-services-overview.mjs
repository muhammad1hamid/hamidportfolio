import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";

const base = new URL(process.env.QA_BASE_URL || "http://127.0.0.1:3017").origin;
const output = process.env.QA_SERVICES_OUTPUT || "qa-output/services-2";
const catalog = JSON.parse(await readFile("data/services.json", "utf8"));
const artwork = JSON.parse(
  await readFile("data/services-artwork.json", "utf8"),
);
const report = { checks: [], layouts: [], runtimeErrors: [], images: [] };
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
  executablePath:
    process.env.BROWSER_PATH ||
    (process.platform === "win32"
      ? "C:/Program Files/Google/Chrome/Application/chrome.exe"
      : chromium.executablePath()),
  headless: true,
});
async function check(name, run) {
  try {
    await run();
    report.checks.push({ name, passed: true });
    console.log("PASS", name);
  } catch (error) {
    report.checks.push({ name, passed: false, error: error.message });
    console.error("FAIL", name, error.message);
  }
}
async function context(options = {}) {
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
    ...options,
  });
  await ctx.addInitScript(() => {
    try {
      sessionStorage.setItem("hamid-origin-v1", "seen");
    } catch {}
    window.__servicesCLS = 0;
    new PerformanceObserver((list) => {
      for (const item of list.getEntries())
        if (!item.hadRecentInput) window.__servicesCLS += item.value;
    }).observe({ type: "layout-shift", buffered: true });
  });
  // Avoid sending real analytics or following external services during local QA.
  await ctx.route(
    (url) => url.origin !== base,
    (route) => route.abort(),
  );
  return ctx;
}
async function visit(page) {
  assert.equal((await page.goto(`${base}/services/`)).status(), 200);
  await page.evaluate(() => document.fonts.ready);
  await page.locator("[data-service-grid]").waitFor();
  const decline = page.getByRole("button", { name: "Decline", exact: true });
  if (await decline.isVisible()) await decline.click();
}
async function revealAndDecode(page) {
  for (const section of await page
    .locator("main > header, main > section, main > aside")
    .all()) {
    await section.scrollIntoViewIfNeeded();
  }
  await page
    .locator("main picture img")
    .evaluateAll((images) =>
      Promise.all(images.map((image) => image.decode())),
    );
  await page.evaluate(() => scrollTo(0, 0));
}
const ctx = await context();
const page = await ctx.newPage();
page.on("pageerror", (error) => report.runtimeErrors.push(error.message));
try {
  await check(
    "Metadata, breadcrumb and all eleven published destinations remain in server HTML",
    async () => {
      const response = await fetch(`${base}/services/`);
      const html = await response.text();
      for (const service of catalog)
        assert.ok(html.includes(`href="/${service.slug}/"`), service.slug);
      await visit(page);
      assert.equal(await page.locator("main h1").count(), 1);
      assert.match(
        await page.locator("main h1").innerText(),
        /Digital solutions\s+for real business growth\./,
      );
      assert.equal(
        await page.title(),
        "Web Development, SEO & AI Automation Services | Hamid",
      );
      assert.equal(
        await page.locator('link[rel="canonical"]').getAttribute("href"),
        "https://itshamid.com/services/",
      );
      const graphs = await page
        .locator('script[type="application/ld+json"]')
        .evaluateAll((nodes) =>
          nodes.map((node) => JSON.parse(node.textContent)),
        );
      assert.ok(graphs.some((graph) => graph["@type"] === "CollectionPage"));
      assert.ok(graphs.some((graph) => graph["@type"] === "BreadcrumbList"));
      for (const id of [
        "web-experiences",
        "growth-engine",
        "smart-systems",
        "ai-conversations",
        "services-agency-title",
      ])
        assert.equal(await page.locator(`#${id}`).count(), 1);
      for (const path of [
        "/labs/",
        "/plan/",
        "/blog/ai-agent-chatbot-workflow/",
        "/for-agencies/",
      ])
        assert.equal(await page.locator(`main a[href="${path}"]`).count(), 1);
      assert.equal(
        await page.locator('main a[href="https://wa.me/923356709222"]').count(),
        1,
      );
    },
  );

  await check(
    "Keyboard disclosures, one open group, collapse and direct Growth navigation",
    async () => {
      const web = page.locator("#web-experiences details");
      const control = web.locator("summary");
      await control.focus();
      await page.keyboard.press("Enter");
      assert.equal(await web.getAttribute("open"), "");
      await page.waitForFunction(
        () =>
          document
            .querySelector("#web-experiences summary")
            .getAttribute("aria-expanded") === "true",
      );
      assert.equal(await control.getAttribute("aria-expanded"), "true");
      assert.equal(await web.locator("a:visible").count(), 3);
      assert.equal(
        await control.getAttribute("aria-controls"),
        "web-experiences-services",
      );
      await page.keyboard.press("Tab");
      assert.equal(
        await page.evaluate(() => document.activeElement.getAttribute("href")),
        "/web-development/",
      );
      const smart = page.locator("#smart-systems details");
      await smart.locator("summary").click();
      assert.equal(
        await page.locator("[data-service-grid] details[open]").count(),
        1,
      );
      assert.equal(await web.getAttribute("open"), null);
      await smart.locator("summary").focus();
      await page.keyboard.press("Space");
      assert.equal(await smart.getAttribute("open"), null);
      assert.equal(
        await page.locator("#growth-engine > a").getAttribute("href"),
        "/growth/",
      );
      await page.locator("#ai-conversations summary").click();
      assert.equal(
        await page.locator("#ai-conversations details a:visible").count(),
        4,
      );
      await page.locator("#ai-conversations summary").click();
    },
  );

  await check(
    "320–1920px: readable copy, equal card faces, touch targets and no horizontal overflow",
    async () => {
      for (const width of [
        320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920,
      ]) {
        await page.setViewportSize({ width, height: 900 });
        await revealAndDecode(page);
        const layout = await page.evaluate(() => {
          const box = (el) => {
            const r = el.getBoundingClientRect();
            return {
              x: r.x,
              y: r.y + scrollY,
              width: r.width,
              height: r.height,
              right: r.right,
              bottom: r.bottom + scrollY,
            };
          };
          const cards = [
            ...document.querySelectorAll("[data-service-grid] article"),
          ].map((card) => {
            const copy = card.querySelector("h3").parentElement;
            const action = card.querySelector("summary, :scope > a");
            const image = card.querySelector("img");
            return {
              id: card.id,
              face: box(card.firstElementChild),
              copy: box(copy),
              action: box(action),
              image: box(image),
              title: box(card.querySelector("h3")),
              text: box(card.querySelector("p")),
            };
          });
          return {
            width: innerWidth,
            scrollWidth: document.documentElement.scrollWidth,
            hero: box(document.querySelector("main > header")),
            cards,
            cls: window.__servicesCLS,
          };
        });
        report.layouts.push(layout);
        assert.ok(layout.scrollWidth <= width + 1, `overflow ${width}`);
        assert.equal(
          new Set(layout.cards.map((card) => Math.round(card.face.height)))
            .size,
          1,
        );
        for (const card of layout.cards) {
          assert.ok(
            card.action.width >= 44 && card.action.height >= 44,
            `${card.id} tap target at ${width}`,
          );
          assert.ok(
            card.text.bottom <= card.action.y - 3,
            `${card.id} description/action collision at ${width}: ${card.text.bottom} / ${card.action.y}`,
          );
          assert.ok(
            card.title.right <= width,
            `${card.id} title clipped at ${width}`,
          );
          assert.ok(
            card.image.width > 90 && card.image.height > 90,
            `${card.id} missing artwork at ${width}`,
          );
        }
        if (width >= 1280) {
          assert.equal(layout.cards[0].face.y, layout.cards[1].face.y);
          assert.ok(layout.hero.height >= 520 && layout.hero.height <= 680);
        }
        if ([320, 390, 768, 1440, 1920].includes(width)) {
          await page.screenshot({
            path: `${output}/services-${width}.jpg`,
            fullPage: true,
            type: "jpeg",
            quality: 85,
          });
          await page.locator("[data-service-grid]").screenshot({
            path: `${output}/cards-${width}.jpg`,
            type: "jpeg",
            quality: 88,
          });
        }
      }
    },
  );

  await check(
    "Responsive WebP sources, intrinsic sizes, lazy below-fold imagery and no duplicate image requests",
    async () => {
      await page.setViewportSize({ width: 390, height: 844 });
      await visit(page);
      await revealAndDecode(page);
      const images = await page
        .locator("main picture img")
        .evaluateAll((nodes) =>
          nodes.map((image) => ({
            src: image.getAttribute("src"),
            currentSrc: image.currentSrc,
            width: image.getAttribute("width"),
            height: image.getAttribute("height"),
            loading: image.loading,
            complete: image.complete && image.naturalWidth > 0,
            alt: image.alt,
          })),
        );
      report.images = images;
      assert.equal(images.length, 6);
      assert.ok(
        images.every(
          (image) =>
            image.complete &&
            image.width &&
            image.height &&
            image.currentSrc.endsWith(".webp"),
        ),
      );
      assert.equal(images[0].loading, "eager");
      assert.equal(
        await page
          .locator("main picture img")
          .first()
          .getAttribute("fetchpriority"),
        "high",
      );
      assert.ok(
        images
          .slice(1)
          .every((image) => image.loading === "lazy" && image.alt.length > 20),
      );
      for (const asset of Object.values(artwork)) {
        assert.ok(asset.bytes < 200000);
        for (const src of [
          asset.src,
          ...asset.variants.map((variant) => variant.src),
        ])
          assert.equal((await fetch(base + src)).status, 200);
      }
      const requested = await page.evaluate(() =>
        performance
          .getEntriesByType("resource")
          .filter((item) => item.name.includes("/images/services/"))
          .map((item) => new URL(item.name).pathname),
      );
      for (const asset of Object.values(artwork)) {
        const candidates = new Set([
          asset.src,
          ...asset.variants.map((variant) => variant.src),
        ]);
        assert.equal(
          requested.filter((src) => candidates.has(src)).length,
          1,
          `duplicate ${asset.src}`,
        );
      }
    },
  );

  await check(
    "Closed and expanded states pass WCAG A/AA axe checks",
    async () => {
      await page.setViewportSize({ width: 1440, height: 900 });
      for (const state of ["closed", "expanded"]) {
        if (state === "expanded")
          await page.locator("#web-experiences summary").click();
        const result = await new AxeBuilder({ page })
          .include("main")
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
          .analyze();
        assert.deepEqual(
          result.violations.map((item) => ({
            id: item.id,
            nodes: item.nodes.map((node) => node.target),
          })),
          [],
          state,
        );
      }
      await page.locator("#web-experiences summary").click();
    },
  );

  await check(
    "Consented analytics are bounded, private and do not report clicks as leads",
    async () => {
      await visit(page);
      await page.evaluate(() => {
        window.__servicesEvents = [];
        window.gtag = (...args) => window.__servicesEvents.push(args);
        window.hamidGoogleAnalyticsAllowed = false;
      });
      await page.locator("#web-experiences summary").click();
      assert.deepEqual(await page.evaluate(() => window.__servicesEvents), []);
      await page.locator("#web-experiences summary").click();
      await page.evaluate(() => {
        window.hamidGoogleAnalyticsAllowed = true;
      });
      await page.locator("#web-experiences summary").click();
      await page
        .locator('#web-experiences a[href="/web-development/"]')
        .evaluate((link) =>
          link.addEventListener("click", (event) => event.preventDefault(), {
            once: true,
          }),
        );
      await page
        .locator('#web-experiences a[href="/web-development/"]')
        .click();
      await page.locator('a[data-services-action="labs"]').evaluate((link) =>
        link.addEventListener("click", (event) => event.preventDefault(), {
          once: true,
        }),
      );
      await page.locator('a[data-services-action="labs"]').click();
      const events = await page.evaluate(() => window.__servicesEvents);
      assert.equal(
        events.filter((item) => item[1] === "services_category_expand").length,
        1,
      );
      assert.equal(
        events.filter((item) => item[1] === "services_detail_click").length,
        1,
      );
      assert.equal(
        events.filter((item) => item[1] === "services_resource_click").length,
        1,
      );
      assert.ok(!events.some((item) => item[1] === "generate_lead"));
      assert.ok(events.every((item) => !JSON.stringify(item[2]).includes("?")));
      await page.evaluate(() => {
        window.hamidGoogleAnalyticsAllowed = false;
      });
    },
  );

  await check(
    "Native disclosure works without JavaScript and service copy remains visible",
    async () => {
      const nojs = await browser.newContext({
        javaScriptEnabled: false,
        viewport: { width: 390, height: 844 },
      });
      const staticPage = await nojs.newPage();
      await staticPage.goto(`${base}/services/`);
      assert.equal(await staticPage.locator("main h1:visible").count(), 1);
      for (const id of [
        "web-experiences",
        "smart-systems",
        "ai-conversations",
      ]) {
        const details = staticPage.locator(`#${id} details`);
        await details.locator("summary").click();
        assert.ok(await details.locator("a").first().isVisible());
        assert.equal(await staticPage.locator("details[open]").count(), 1);
      }
      await staticPage.screenshot({
        path: `${output}/services-no-js.jpg`,
        fullPage: true,
        type: "jpeg",
      });
      await nojs.close();
    },
  );

  await check(
    "Reduced motion and real mobile taps preserve layout and navigation",
    async () => {
      const touch = await context({
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
        deviceScaleFactor: 2,
      });
      const mobile = await touch.newPage();
      await visit(mobile);
      const action = mobile.locator("#smart-systems summary");
      await action.tap();
      await mobile.waitForFunction(
        () =>
          document
            .querySelector("#smart-systems summary")
            .getAttribute("aria-expanded") === "true",
      );
      assert.equal(await action.getAttribute("aria-expanded"), "true");
      await action.tap();
      await mobile.waitForFunction(
        () =>
          document
            .querySelector("#smart-systems summary")
            .getAttribute("aria-expanded") === "false",
      );
      assert.equal(await action.getAttribute("aria-expanded"), "false");
      assert.equal(
        await mobile
          .locator("main h1")
          .evaluate((node) => getComputedStyle(node).animationName),
        "none",
      );
      const menu = mobile.getByRole("button", {
        name: "Open navigation",
        exact: true,
      });
      if (await menu.count()) {
        await menu.tap();
        assert.equal(await mobile.locator("dialog[open]").count(), 1);
        await mobile
          .getByRole("button", { name: "Close navigation", exact: true })
          .tap();
      } else throw new Error("Mobile menu control missing");
      await touch.close();
    },
  );
  await check("No client runtime exceptions", async () => {
    assert.deepEqual(report.runtimeErrors, []);
  });
} finally {
  await ctx.close();
  await browser.close();
  report.passed = report.checks.every((check) => check.passed);
  await writeFile(
    `${output}/report.json`,
    JSON.stringify(report, null, 2) + "\n",
  );
}
if (!report.passed) process.exitCode = 1;
