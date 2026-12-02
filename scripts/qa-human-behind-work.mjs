import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";
import sharp from "sharp";

const base = new URL(process.env.QA_BASE_URL || "http://127.0.0.1:3000").origin;
const output = process.env.QA_HUMAN_OUTPUT || "qa-output/human-behind-work";
const root = "[data-human-behind-work]";
const report = { checks: [], layouts: [], runtimeErrors: [] };
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
  executablePath:
    process.env.CHROME_PATH ||
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
});
const check = async (name, run) => {
  try {
    await run();
    report.checks.push({ name, passed: true });
    console.log("PASS", name);
  } catch (error) {
    report.checks.push({ name, passed: false, error: error.message });
    console.error("FAIL", name, error.message);
  }
};
async function context(options = {}) {
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    reducedMotion: "reduce",
    ...options,
  });
  await ctx.addInitScript(() => {
    try {
      sessionStorage.setItem("hamid-origin-v1", "seen");
    } catch {
      // Embedded third-party frames may have an opaque origin.
    }
  });
  await ctx.route(
    (url) => url.origin !== base,
    (route) => route.abort(),
  );
  return ctx;
}
async function visit(page) {
  assert.equal((await page.goto(base + "/")).status(), 200);
  await page.evaluate(() => document.fonts.ready);
  const decline = page.getByRole("button", { name: "Decline", exact: true });
  if (await decline.isVisible()) await decline.click();
  const section = page.locator(root);
  await section.scrollIntoViewIfNeeded();
  await section
    .locator("img")
    .evaluateAll((images) =>
      Promise.all(images.map((image) => image.decode())),
    );
  return section;
}
const ctx = await context();
const page = await ctx.newPage();
page.on("pageerror", (error) => report.runtimeErrors.push(error.message));
try {
  await check(
    "Existing real portrait, accurate demo link and clearly illustrative metric",
    async () => {
      const section = await visit(page);
      assert.equal(await section.count(), 1);
      assert.equal(await page.locator("#about").count(), 1);
      assert.equal(await page.locator("main h1").count(), 1);
      assert.match(
        await section.innerText(),
        /Beyond the screen\.\s*Behind the work\./,
      );
      assert.match(
        await section.innerText(),
        /Based in Pakistan · Working worldwide/,
      );
      const portrait = section.locator("[data-human-portrait]");
      assert.equal(
        await portrait.getAttribute("src"),
        "/images/hamid-hero-warm.webp",
      );
      assert.match(await portrait.getAttribute("alt"), /Muhammad Hamid/);
      assert.match(
        await portrait.evaluate((image) => getComputedStyle(image).filter),
        /grayscale\(1\)/,
      );
      assert.doesNotMatch(
        await section.innerHTML(),
        /editorial-portrait-v1|eye-strip|brush|<canvas/,
      );
      const image = await sharp(
        "public/images/hamid-hero-warm.webp",
      ).metadata();
      assert.deepEqual(
        [image.width, image.height, image.hasAlpha],
        [1100, 1100, true],
      );
      report.portraitSha256 = createHash("sha256")
        .update(await readFile("public/images/hamid-hero-warm.webp"))
        .digest("hex");
      const demo = section.getByRole("link", {
        name: "Explore Bridal House, a self-directed website demo",
      });
      assert.equal(await demo.getAttribute("href"), "/work/bridal-house/");
      assert.match(await demo.innerText(), /Self-directed demo/);
      assert.equal(
        await demo.locator("img").getAttribute("src"),
        "/images/projects/bridal-house.webp",
      );
      const concept = section.getByRole("img", {
        name: /Illustrative SEO concept/,
      });
      assert.equal(await concept.count(), 1);
      assert.match(await concept.innerText(), /Illustrative SEO concept/);
      assert.match(await concept.innerText(), /Sample data/);
      assert.match(
        await concept.getAttribute("aria-label"),
        /not a measured client result/,
      );
    },
  );

  for (const width of [
    320, 360, 375, 390, 414, 430, 768, 1001, 1024, 1083, 1280, 1440, 1920,
  ]) {
    await check(
      `Responsive composition and readable, unobscured content at ${width}px`,
      async () => {
        await page.setViewportSize({ width, height: 1000 });
        const section = await visit(page);
        const layout = await section.evaluate((node) => {
          const box = (el) => {
            const r = el.getBoundingClientRect();
            return {
              x: r.x,
              y: r.y,
              right: r.right,
              bottom: r.bottom,
              width: r.width,
              height: r.height,
            };
          };
          const copy = node.firstElementChild.firstElementChild;
          const collage = copy.nextElementSibling;
          const photo = node.querySelector("[data-human-portrait]");
          const image = box(photo);
          // The original photo's central eyes/nose/mouth region. Foreground notes
          // must stay outside it; the project preview is behind the photo.
          const face = {
            x: image.x + image.width * 0.4,
            right: image.x + image.width * 0.65,
            y: image.y + image.height * 0.28,
            bottom: image.y + image.height * 0.56,
          };
          const intersects = (r) =>
            r.x < face.right &&
            r.right > face.x &&
            r.y < face.bottom &&
            r.bottom > face.y;
          const foreground = [...collage.children].filter(
            (el) =>
              Number(getComputedStyle(el).zIndex) > 3 &&
              getComputedStyle(el).display !== "none",
          );
          return {
            viewport: innerWidth,
            height: node.getBoundingClientRect().height,
            overflow: document.documentElement.scrollWidth > innerWidth + 1,
            headingLinesFit: [...node.querySelector("h2").children].every(
              (el) => el.scrollWidth <= el.clientWidth + 1,
            ),
            copy: box(copy),
            collage: box(collage),
            foregroundCoversFeatures: foreground.some((el) =>
              intersects(box(el)),
            ),
            notes: {
              wireframe: box(node.querySelector("[data-human-wireframe]")),
              analytics: box(node.querySelector('figure[role="img"]')),
              plan: box(node.querySelector("[data-human-plan]")),
              project: box(node.querySelector('a[href="/work/bridal-house/"]')),
            },
            links: [...node.querySelectorAll("a")].map((el) => ({
              href: el.getAttribute("href"),
              ...box(el),
            })),
          };
        });
        assert.equal(layout.overflow, false, "Page overflow");
        assert.equal(layout.headingLinesFit, true, "Headline overflow");
        assert.equal(
          layout.foregroundCoversFeatures,
          false,
          "Foreground covers facial features",
        );
        if (width <= 1000) {
          assert.ok(
            layout.copy.bottom <= layout.collage.y + 1,
            "Visual overlaps mobile copy",
          );
          assert.ok(
            layout.height < (width <= 480 ? 950 : 1150),
            "Excessive mobile scroll length",
          );
        } else {
          assert.ok(
            layout.copy.right <= layout.collage.x + 1,
            "Desktop columns overlap",
          );
          assert.ok(
            layout.notes.wireframe.bottom + 10 <= layout.notes.analytics.y,
            "Wireframe note is covered by the analytics card",
          );
          assert.ok(
            layout.notes.plan.right <= layout.collage.right - 6,
            "Plan annotation extends beyond the composition",
          );
          assert.ok(
            layout.notes.plan.bottom + 12 <= layout.notes.project.y,
            "Plan annotation overlaps the project card",
          );
        }
        for (const link of layout.links)
          assert.ok(
            link.height >= 44 && link.width >= 44,
            "Small touch target",
          );
        report.layouts.push(layout);
        if ([320, 390, 768, 1001, 1024, 1083, 1440, 1920].includes(width))
          await section.screenshot({
            path: `${output}/final-${width}.png`,
            style:
              ".navigation,.skip-link,.mobile-contact{visibility:hidden!important}",
          });
      },
    );
  }

  await check(
    "Automated accessible reading and contrast on mobile and desktop",
    async () => {
      for (const width of [390, 1440]) {
        await page.setViewportSize({ width, height: 1000 });
        await visit(page);
        const { violations } = await new AxeBuilder({ page })
          .include(root)
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
          .analyze();
        assert.deepEqual(
          violations.map(({ id, nodes }) => ({
            id,
            targets: nodes.map((node) => node.target),
          })),
          [],
        );
      }
    },
  );

  await check(
    "Keyboard CTAs reach the original About, agency and project pages",
    async () => {
      const destinations = [
        { name: /^Behind the work/, path: "/about/" },
        { name: /^For agencies/, path: "/for-agencies/" },
        { name: /^Explore Bridal House/, path: "/work/bridal-house/" },
      ];
      for (const target of destinations) {
        const section = await visit(page);
        const link = section.getByRole("link", { name: target.name });
        await link.focus();
        assert.equal(
          await link.evaluate((el) => el === document.activeElement),
          true,
        );
        await page.keyboard.press("Enter");
        await page.waitForURL(base + target.path);
        assert.equal(new URL(page.url()).pathname, target.path);
        assert.equal(await page.locator("html[data-origin-intro]").count(), 0);
      }
    },
  );

  await check(
    "No JavaScript retains the portrait, copy, links and truthful graphic labels",
    async () => {
      const noJs = await context({
        javaScriptEnabled: false,
        viewport: { width: 390, height: 844 },
      });
      const staticPage = await noJs.newPage();
      try {
        const section = await visit(staticPage);
        assert.ok(
          await section
            .getByRole("heading", { name: /Beyond the screen/ })
            .isVisible(),
        );
        assert.ok(await section.locator("[data-human-portrait]").isVisible());
        assert.ok(
          await section
            .getByRole("link", { name: /^Behind the work/ })
            .isVisible(),
        );
        assert.match(await section.innerText(), /Sample data/);
      } finally {
        await noJs.close();
      }
    },
  );

  await check(
    "Reduced motion keeps every layer visible with no animated transitions",
    async () => {
      const section = await visit(page);
      assert.ok(
        await section
          .locator("[data-reveal]")
          .evaluateAll((els) =>
            els.every((el) => getComputedStyle(el).opacity === "1"),
          ),
      );
      const duration = await section
        .getByRole("link", { name: /^Behind the work/ })
        .evaluate((el) =>
          Number.parseFloat(getComputedStyle(el).transitionDuration),
        );
      assert.ok(duration <= 0.001, "Reduced-motion transition is perceptible");
    },
  );

  await check(
    "Normal desktop motion reveals all layers and keeps CTA hover restrained",
    async () => {
      const animated = await context({ reducedMotion: "no-preference" });
      const motionPage = await animated.newPage();
      motionPage.on("pageerror", (error) =>
        report.runtimeErrors.push(error.message),
      );
      try {
        await motionPage.goto(base + "/");
        await motionPage.waitForFunction(
          () =>
            document.querySelector("[data-human-behind-work] [data-reveal]")
              ?.style.opacity === "0",
          undefined,
          { timeout: 10000 },
        );
        const section = motionPage.locator(root);
        await section.scrollIntoViewIfNeeded();
        await motionPage.waitForFunction(
          () =>
            [
              ...document.querySelectorAll(
                "[data-human-behind-work] [data-reveal]",
              ),
            ].every((el) => getComputedStyle(el).opacity === "1"),
          undefined,
          { timeout: 10000 },
        );
        const cta = section.getByRole("link", { name: /^Behind the work/ });
        await cta.hover();
        await motionPage.waitForFunction(() => {
          const link = document.querySelector(
            '[data-human-behind-work] a[href="/about/"]',
          );
          return new DOMMatrix(getComputedStyle(link).transform).m42 < -2;
        });
        await section.screenshot({
          path: `${output}/normal-motion-1440.png`,
          style: ".navigation,.skip-link{visibility:hidden!important}",
        });
      } finally {
        await animated.close();
      }
    },
  );

  await check("No new browser runtime errors", async () =>
    assert.deepEqual(report.runtimeErrors, []),
  );
} finally {
  await ctx.close();
  await browser.close();
  await writeFile(`${output}/results.json`, JSON.stringify(report, null, 2));
}
console.log(
  `${report.checks.filter((row) => row.passed).length}/${report.checks.length} human-behind-work checks passed.`,
);
if (report.checks.some((row) => !row.passed)) process.exitCode = 1;
