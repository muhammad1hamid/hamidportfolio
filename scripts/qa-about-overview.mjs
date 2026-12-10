import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";

const base = new URL(process.env.QA_BASE_URL || "http://127.0.0.1:3018").origin;
const output = process.env.QA_ABOUT_OUTPUT || "qa-output/about-2/production";
await mkdir(output, { recursive: true });
const report = {
  base,
  checks: [],
  layouts: [],
  ctaRoutes: [],
  runtimeErrors: [],
};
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
      localStorage.setItem(
        "hamid-analytics-preferences",
        JSON.stringify({ google: false, clarity: false }),
      );
    } catch {}
  });
  await ctx.route("**/*", (route) =>
    new URL(route.request().url()).origin === base
      ? route.continue()
      : route.abort(),
  );
  return ctx;
}
async function visit(ctx, pathname) {
  const page = await ctx.newPage();
  page.on("pageerror", (error) =>
    report.runtimeErrors.push({ pathname, message: error.message }),
  );
  const response = await page.goto(`${base}${pathname}`, {
    waitUntil: "networkidle",
    timeout: 60000,
  });
  assert.equal(response.status(), 200, pathname);
  await page.evaluate(() => document.fonts.ready);
  return page;
}
async function loadImages(page) {
  for (
    let y = 0;
    y < (await page.evaluate(() => document.documentElement.scrollHeight));
    y += 750
  ) {
    await page.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), y);
    await page.waitForTimeout(70);
  }
  const missing = await page.evaluate(async () => {
    await Promise.all(
      [...document.querySelectorAll("main img")].map((image) =>
        image.decode().catch(() => {}),
      ),
    );
    return [...document.querySelectorAll("main img")]
      .filter((image) => !image.complete || !image.naturalWidth)
      .map((image) => image.src);
  });
  assert.deepEqual(missing, []);
}
try {
  await check(
    "Canonical CTA inventory across the published route registry",
    async () => {
      const response = await fetch(`${base}/sitemap.xml`);
      assert.equal(response.status, 200);
      const routes = [
        ...(await response.text()).matchAll(/<loc>(.*?)<\/loc>/g),
      ].map((match) => new URL(match[1]).pathname);
      for (let index = 0; index < routes.length; index += 8) {
        await Promise.all(
          routes.slice(index, index + 8).map(async (pathname) => {
            const response = await fetch(`${base}${pathname}`);
            assert.equal(response.status, 200, pathname);
            const html = await response.text();
            const ctas = (html.match(/data-project-conversion="true"/g) || [])
              .length;
            const oldMarkers = (
              html.match(/class="[^"]*\bcontent-cta\b/g) || []
            ).length;
            assert.equal(
              oldMarkers,
              ctas,
              `${pathname}: conversion banners must use the shared component`,
            );
            if (ctas) {
              assert.equal(ctas, 1, `${pathname}: duplicate conversion banner`);
              assert(
                html.includes("/images/shared/project-cta-dartboard.webp"),
                pathname,
              );
              assert(html.includes("https://wa.me/923356709222"), pathname);
              report.ctaRoutes.push(pathname);
            }
          }),
        );
      }
      for (const pathname of [
        "/",
        "/about/",
        "/services/",
        "/growth/",
        "/work/",
        "/web-development/",
        "/work/lumora-dental/",
        "/blog/",
        "/answers/",
      ])
        assert(report.ctaRoutes.includes(pathname), pathname);
      report.ctaRoutes.sort();
      assert(report.ctaRoutes.length >= 50);
    },
  );
  await check(
    "About layout, loaded artwork and readable controls at ten breakpoints",
    async () => {
      const ctx = await context();
      const page = await visit(ctx, "/about/");
      for (const width of [
        320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920,
      ]) {
        await page.setViewportSize({
          width,
          height: width === 768 ? 1024 : 900,
        });
        await loadImages(page);
        assert(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth + 1,
          ),
          `overflow at ${width}`,
        );
        assert.equal(await page.locator("main h1").count(), 1);
        assert.equal(
          await page.locator("[data-authentic-portrait]").getAttribute("src"),
          "/images/hamid-hero-warm.webp",
        );
        assert.equal(
          await page.locator("[data-project-conversion]").count(),
          1,
        );
        const controls = await page
          .locator("[data-project-conversion] a")
          .evaluateAll((links) =>
            links.map((link) => link.getBoundingClientRect().height),
          );
        assert(
          controls.every((height) => height >= 44),
          `CTA targets at ${width}`,
        );
        const layout = await page.evaluate(() => {
          const main = document.querySelector("main");
          const hero = main.querySelector("header").getBoundingClientRect();
          const title = main.querySelector("h1").getBoundingClientRect();
          const cta = main
            .querySelector("[data-project-conversion]")
            .getBoundingClientRect();
          return {
            width: innerWidth,
            height: main.offsetHeight,
            heroHeight: hero.height,
            titleWidth: title.width,
            ctaHeight: cta.height,
          };
        });
        report.layouts.push(layout);
        if ([1440, 768, 390].includes(width)) {
          await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
          await page.screenshot({
            path: `${output}/about-${width}.png`,
            fullPage: true,
          });
          await page.screenshot({ path: `${output}/hero-${width}.png` });
          await page
            .locator("[data-project-conversion]")
            .screenshot({ path: `${output}/cta-${width}.png` });
        }
      }
      await ctx.close();
    },
  );
  await check(
    "Real portfolio previews, proof labels, dialog devices and keyboard return",
    async () => {
      const ctx = await context();
      const page = await visit(ctx, "/about/");
      const cards = page.locator(".about-selected-work [data-project]");
      assert.equal(await cards.count(), 3);
      for (const [slug, proof] of [
        ["lumora-dental", "self-directed-demo"],
        ["realnet-property", "self-directed-demo"],
        ["elevate-x", "own-agency-website"],
      ]) {
        const card = page.locator(
          `.about-selected-work [data-project="${slug}"]`,
        );
        assert.equal(
          await card.locator("[data-proof]").getAttribute("data-proof"),
          proof,
        );
        assert.equal(
          await card.locator(".project-overview-link").getAttribute("href"),
          `/work/${slug}/`,
        );
        const trigger = card.locator(".project-trigger");
        await trigger.click();
        const dialog = page.locator(".project-dialog[open]");
        await dialog.waitFor();
        for (const device of ["Desktop", "Mobile"]) {
          await dialog
            .getByRole("button", { name: device, exact: true })
            .click();
          await dialog
            .locator(`.device-${device.toLowerCase()}`)
            .waitFor({ state: "visible" });
          await dialog
            .locator(".project-image")
            .evaluate((image) => image.decode());
          await page.waitForFunction(
            (mobile) => {
              const screen = document.querySelector(
                `.project-dialog[open] .device-${mobile ? "mobile" : "desktop"} .capture-screen`,
              );
              if (!screen) return false;
              const rect = screen.getBoundingClientRect();
              return (
                rect.width > 0 &&
                (mobile
                  ? rect.width / rect.height < 0.75
                  : rect.width / rect.height > 1)
              );
            },
            device === "Mobile",
            { timeout: 5000 },
          );
          const screen = await dialog.locator(".capture-screen").boundingBox();
          assert(
            device === "Mobile"
              ? screen.width / screen.height < 0.75
              : screen.width / screen.height > 1,
            `${slug}: ${device} preview proportions`,
          );
        }
        await page.keyboard.press("Escape");
        assert.equal(await page.locator(".project-dialog[open]").count(), 0);
        assert(
          await trigger.evaluate((button) => button === document.activeElement),
        );
      }
      await ctx.close();
    },
  );
  await check(
    "Preserved contact context, WhatsApp intent and Growth analytics attributes",
    async () => {
      const ctx = await context();
      for (const pathname of [
        "/",
        "/services/",
        "/growth/",
        "/web-development/",
        "/work/lumora-dental/",
        "/insights/ai-generated-content-seo/",
      ]) {
        const page = await visit(ctx, pathname);
        const banner = page.locator("[data-project-conversion]");
        const first = banner.locator("a").first();
        const href = await first.getAttribute("href");
        if (pathname === "/") assert.equal(href, "/contact/?source=home");
        else if (pathname === "/growth/") {
          assert.equal(href, "/contact/#growth-enquiry");
          assert.equal(
            await first.getAttribute("data-site-event"),
            "growth_cta_click",
          );
          assert.equal(
            await first.getAttribute("data-growth-placement"),
            "closing",
          );
          assert.equal(
            await banner
              .locator('a[href^="https://wa.me/"]')
              .getAttribute("data-contact-context"),
            "growth_engine",
          );
        } else if (pathname.startsWith("/insights/")) {
          const url = new URL(href);
          assert.equal(url.origin + url.pathname, "https://wa.me/923356709222");
          assert(url.searchParams.get("text").length > 20);
          assert.equal(
            await first.getAttribute("data-contact-context"),
            "insight",
          );
        } else {
          const url = new URL(href, base);
          assert.equal(url.pathname, "/contact/");
          assert(url.searchParams.has("source"), pathname);
        }
        for (const width of [1440, 390]) {
          await page.setViewportSize({ width, height: 900 });
          await banner.scrollIntoViewIfNeeded();
          await banner.locator("img").evaluate((image) => image.decode());
          assert(
            await page.evaluate(
              () => document.documentElement.scrollWidth <= innerWidth + 1,
            ),
            pathname,
          );
          await banner.screenshot({
            path: `${output}/banner-${pathname.replaceAll("/", "_") || "home"}-${width}.png`,
          });
        }
        await page.close();
      }
      await ctx.close();
    },
  );
  await check(
    "About entity, biography anchors, no invented experience, and service links",
    async () => {
      const ctx = await context({ javaScriptEnabled: false });
      const page = await visit(ctx, "/about/");
      assert.equal(
        await page.locator('link[rel="canonical"]').getAttribute("href"),
        "https://itshamid.com/about/",
      );
      const schemas = await page
        .locator('script[type="application/ld+json"]')
        .allTextContents();
      assert(
        schemas.some(
          (text) => text.includes('"AboutPage"') && text.includes("/#person"),
        ),
      );
      assert(schemas.some((text) => text.includes('"BreadcrumbList"')));
      for (const id of [
        "working-together",
        "independent-practice",
        "portfolio-proof",
      ])
        assert.equal(await page.locator(`#${id}`).count(), 1);
      const text = await page.locator("main").innerText();
      assert(
        text.includes("Muhammad Hamid") &&
          text.includes("Islamabad") &&
          text.includes("by arrangement"),
      );
      assert(!/8\+ years|guaranteed rankings|lifetime support/i.test(text));
      for (const href of [
        "/web-development/",
        "/growth/",
        "/for-agencies/",
        "/testimonials/",
        "/editorial-policy/",
        "/plan/",
      ])
        assert(await page.locator(`main a[href="${href}"]`).count(), href);
      assert.equal(
        await page.locator('main a[href="#independent-practice"]').count(),
        1,
      );
      await ctx.close();
    },
  );
  await check(
    "Homepage brief download remains private and functional",
    async () => {
      const ctx = await context();
      const page = await visit(ctx, "/");
      await page.locator(".contact-brief-link").click();
      const dialog = page.locator(".brief-dialog[open]");
      await dialog.locator('[name="name"]').fill("Local QA preview");
      await dialog
        .locator('[name="idea"]')
        .fill(
          "Preview the locally prepared project brief without sending an enquiry.",
        );
      const downloadPromise = page.waitForEvent("download");
      await dialog.getByRole("button", { name: /Download my brief/ }).click();
      const download = await downloadPromise;
      assert.equal(download.suggestedFilename(), "project-brief-for-hamid.txt");
      assert(
        (await dialog.locator('[role="status"]').innerText()).includes(
          "Share the file",
        ),
      );
      await page.keyboard.press("Escape");
      assert.equal(await page.locator(".brief-dialog[open]").count(), 0);
      await ctx.close();
    },
  );
  await check(
    "New About content and canonical banner accessibility",
    async () => {
      const ctx = await context();
      const page = await visit(ctx, "/about/");
      for (const width of [1440, 390]) {
        await page.setViewportSize({ width, height: 900 });
        await loadImages(page);
        const results = await new AxeBuilder({ page })
          .include("main")
          .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
          .analyze();
        assert.deepEqual(
          results.violations.map((item) => ({
            id: item.id,
            nodes: item.nodes.map((node) => node.target),
          })),
          [],
        );
      }
      await ctx.close();
    },
  );
  await check(
    "Motion preference, working hover feedback and no runtime errors",
    async () => {
      const ctx = await context({ reducedMotion: "no-preference" });
      const page = await visit(ctx, "/about/");
      await page.waitForTimeout(1100);
      assert.equal(
        await page
          .locator("h1")
          .evaluate((node) => getComputedStyle(node).opacity),
        "1",
      );
      const image = page.locator(
        '.about-selected-work [data-project="lumora-dental"] .project-image',
      );
      await page
        .locator(
          '.about-selected-work [data-project="lumora-dental"] .project-trigger',
        )
        .hover();
      await page.waitForTimeout(1000);
      assert(
        await image.evaluate(
          (node) => new DOMMatrix(getComputedStyle(node).transform).m42 < 0,
        ),
      );
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(`${base}/about/`, { waitUntil: "networkidle" });
      assert.equal(
        await page
          .locator("h1")
          .evaluate((node) => getComputedStyle(node).animationName),
        "none",
      );
      assert.deepEqual(report.runtimeErrors, []);
      await ctx.close();
    },
  );
} finally {
  await browser.close();
  await writeFile(
    `${output}/results.json`,
    `${JSON.stringify(report, null, 2)}\n`,
  );
}
console.log(
  `${report.checks.filter((item) => item.passed).length}/${report.checks.length} checks passed; ${report.ctaRoutes.length} CTA routes.`,
);
if (report.checks.some((item) => !item.passed)) process.exitCode = 1;
