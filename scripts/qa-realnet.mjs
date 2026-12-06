import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";
import {
  projects,
  storyProjects,
  corridorProjects,
  demoProjects,
} from "./lib/project-inventory.mjs";

const base = (process.env.QA_BASE_URL || "http://127.0.0.1:3000").replace(
  /\/$/,
  "",
);
const output = process.env.QA_REALNET_OUTPUT || "qa-output/realnet-release";
const pathname = "/work/realnet-property/";
await mkdir(output, { recursive: true });
const checks = [],
  layouts = [],
  errors = [];
const browser = await chromium.launch({
  executablePath:
    process.env.BROWSER_PATH ||
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
});
async function context(options = {}) {
  const ctx = await browser.newContext(options);
  await ctx.addInitScript(() =>
    sessionStorage.setItem("hamid-origin-v1", "seen"),
  );
  await ctx.route(
    (url) => url.origin !== new URL(base).origin,
    (route) => route.abort(),
  );
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push(e.message));
  return { ctx, page };
}
try {
  const raw = await fetch(base + pathname);
  assert.equal(raw.status, 200);
  assert.ok(!/noindex/i.test(raw.headers.get("x-robots-tag") || ""));
  const html = await raw.text();
  assert.match(html, /Who designed and developed RealNet Property/);
  assert.match(html, /Website design and development by Hamid/);
  assert.match(html, /fictional Demo Net/);
  assert.match(html, /2026-12-05/);
  checks.push(
    "Server HTML includes the direct answers, truthful role, fictional brand and actual review date; HTTP 200 without noindex header",
  );

  const { ctx, page } = await context({
    viewport: { width: 1440, height: 960 },
    reducedMotion: "reduce",
  });
  await page.goto(base + pathname, { waitUntil: "networkidle" });
  assert.equal(await page.locator("h1").count(), 1);
  assert.equal(await page.locator("h1").innerText(), "RealNet Property");
  assert.match(await page.title(), /Real Estate Website Design Demo/);
  const description = await page
    .locator('meta[name="description"]')
    .getAttribute("content");
  assert.ok(description.length >= 100 && description.length <= 170);
  assert.equal(
    await page.locator('link[rel="canonical"]').getAttribute("href"),
    "https://itshamid.com" + pathname,
  );
  assert.ok(
    !/noindex/i.test(
      await page.locator('meta[name="robots"]').getAttribute("content"),
    ),
  );
  const schemas = (
    await page.locator('script[type="application/ld+json"]').allTextContents()
  ).flatMap((text) => {
    const j = JSON.parse(text);
    return j["@graph"] || [j];
  });
  const work = schemas.find((x) => x["@type"] === "CreativeWork");
  assert.equal(work.creator["@id"], "https://itshamid.com/#person");
  assert.equal(work.genre, "Self-directed website demonstration");
  const webpage = schemas.find(
    (x) => x["@id"] === "https://itshamid.com" + pathname + "#webpage",
  );
  assert.equal(webpage.mainEntity["@id"], work["@id"]);
  assert.ok(schemas.some((x) => x["@type"] === "BreadcrumbList"));
  assert.ok(
    !schemas.some((x) =>
      [
        "FAQPage",
        "Review",
        "AggregateRating",
        "RealEstateAgent",
        "Product",
        "Offer",
      ].includes(x["@type"]),
    ),
  );
  const main = page.locator("#main");
  assert.match(
    await main.innerText(),
    /no delivery or confirmed appointments/i,
  );
  assert.equal(
    await page.locator(".story-project-questions article").count(),
    3,
  );
  assert.equal(await page.locator(".story-capture-grid figure").count(), 3);
  for (const img of await page
    .locator(".story-screens img, .story-capture-grid img")
    .all()) {
    await img.scrollIntoViewIfNeeded();
    await img.evaluate((el) => el.decode());
    assert.ok(
      await img.evaluate((el) => el.naturalWidth > 0 && el.alt.length > 25),
    );
  }
  const share = await page
    .locator('meta[property="og:image"]')
    .getAttribute("content");
  assert.match(share, /hamid-work-realnet-property-v2\.jpg$/);
  const imageResponse = await fetch(base + new URL(share).pathname);
  assert.equal(imageResponse.status, 200);
  assert.match(imageResponse.headers.get("content-type"), /image\/jpeg/);
  const links = [
    ...new Set(
      await main
        .locator('a[href^="/"]')
        .evaluateAll((els) =>
          els.map((el) => el.getAttribute("href").split("#")[0]),
        ),
    ),
  ];
  for (const href of links)
    assert.equal((await fetch(base + href)).status, 200, href);
  checks.push(
    "Canonical, concise search description, real share image, linked Person/CreativeWork/WebPage/Breadcrumb graph, three visible answers, five genuine screenshots and internal destinations verified",
  );

  for (const width of [320, 360, 375, 390, 414, 430, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: width < 768 ? 844 : 960 });
    await page.goto(base + pathname, { waitUntil: "networkidle" });
    for (const anchor of [
      "#screens",
      "#decisions",
      "#evidence",
      "#project-questions",
    ]) {
      await page.locator(anchor).scrollIntoViewIfNeeded();
      assert.ok(
        await page.evaluate(
          () =>
            Math.max(
              document.documentElement.scrollWidth,
              document.body.scrollWidth,
            ) <=
            innerWidth + 1,
        ),
        `${width}px overflow at ${anchor}`,
      );
    }
    const boxes = await page
      .locator(
        ".story-screens figure, .story-decisions article, .story-capture-grid figure, .story-project-questions",
      )
      .evaluateAll((els) =>
        els.map((el) => {
          const r = el.getBoundingClientRect();
          return { left: r.left, right: r.right };
        }),
      );
    assert.ok(
      boxes.every((r) => r.left >= 0 && r.right <= width + 1),
      `${width}px clipped content`,
    );
    if ([320, 390, 768, 1440].includes(width)) {
      const a11y = await new AxeBuilder({ page })
        .include("#main")
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      assert.deepEqual(
        a11y.violations.map((x) => ({ id: x.id, nodes: x.nodes.length })),
        [],
      );
    }
    if ([390, 768, 1440].includes(width)) {
      await page.evaluate(() => scrollTo(0, 0));
      await page.screenshot({ path: `${output}/realnet-${width}.png` });
      await page.locator("#screens").scrollIntoViewIfNeeded();
      await page.screenshot({ path: `${output}/screens-${width}.png` });
    }
    layouts.push({ width, overflow: 0 });
  }
  checks.push(
    "Nine widths from 320–1440px without clipped content or horizontal overflow; four WCAG A/AA scans with zero violations; desktop/tablet/mobile screenshots captured",
  );

  await page.goto(base + pathname);
  const questions = page.getByRole("link", {
    name: "Project questions",
    exact: true,
  });
  await questions.focus();
  await page.keyboard.press("Enter");
  assert.equal(new URL(page.url()).hash, "#project-questions");
  const full = page.locator(".story-capture-grid a").first();
  assert.equal(await full.getAttribute("target"), "_blank");
  assert.match(await full.getAttribute("rel"), /noopener/);
  assert.equal(
    await page
      .getByRole("link", { name: "Discuss a similar project" })
      .getAttribute("href"),
    "/contact/?service=website&source=work",
  );
  checks.push(
    "Keyboard-operated question jump, full-size screenshot links and contextual project enquiry destination work",
  );

  await page.goto(base + "/work/?view=list");
  assert.equal(
    await page.locator(".project-archive-grid .project-entry").count(),
    projects.length,
  );
  const card = page.locator(
    '.project-archive-grid [data-project="realnet-property"]',
  );
  assert.match(await card.innerText(), /Self-directed demo/);
  await card
    .getByRole("button", { name: "View RealNet Property screenshots" })
    .click();
  await page.getByRole("dialog").waitFor();
  assert.match(await page.getByRole("dialog").innerText(), /RealNet Property/);
  await page.keyboard.press("Escape");
  assert.equal(await page.locator("dialog[open]").count(), 0);
  for (const [name, expected] of [
    ["With stories", storyProjects.length],
    ["Self-directed demos", demoProjects.length],
  ]) {
    await page.getByRole("button", { name: new RegExp("^" + name) }).click();
    assert.equal(
      await page.locator(".project-archive-grid .project-entry").count(),
      expected,
    );
    assert.equal(
      await page
        .locator('.project-archive-grid [data-project="realnet-property"]')
        .count(),
      1,
    );
  }
  await page.goto(base + "/case-studies/");
  assert.equal(
    await page.locator(".story-index-item").count(),
    storyProjects.length,
  );
  assert.equal(
    await page
      .locator('[data-project="realnet-property"] a[href="' + pathname + '"]')
      .count(),
    1,
  );
  await page.goto(base);
  assert.equal(
    await page
      .locator(
        '.selected-project-grid [data-project="realnet-property"] a[href="' +
          pathname +
          '"]',
      )
      .count(),
    1,
  );
  checks.push(
    "New project appears once in the archive, story/demo filters, case-study index and homepage link; screenshot dialog opens and closes",
  );

  const sitemap = await (await fetch(base + "/sitemap.xml")).text();
  assert.match(sitemap, /https:\/\/itshamid\.com\/work\/realnet-property\//);
  assert.match(sitemap, /2026-12-05/);
  const llms = await (await fetch(base + "/llms.txt")).text();
  assert.match(llms, /RealNet Property/);
  assert.match(llms, /\/work\/realnet-property\//);
  checks.push(
    "Dated sitemap entry and factual machine-readable project overview are present",
  );
  await ctx.close();

  const { ctx: nojs, page: staticPage } = await context({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  await staticPage.goto(base + pathname);
  assert.equal(await staticPage.locator("h1").innerText(), "RealNet Property");
  assert.equal(
    await staticPage.locator(".story-project-questions article").count(),
    3,
  );
  await staticPage.goto(base + "/work/");
  assert.equal(
    await staticPage.locator(".project-entry").count(),
    projects.length,
  );
  assert.ok(
    (await staticPage.locator('a[href="' + pathname + '"]').count()) >= 1,
  );
  await nojs.close();
  checks.push(
    "JavaScript-disabled mobile retains the complete case study, direct answers and crawlable archive link",
  );
  // Verify this project's longer story and its own frame, beyond inventory counts.
  const realnet = corridorProjects.find(
    (project) => project.id === "realnet-property",
  );
  assert.ok(corridorProjects.every((project) => project.distance <= 80.5));
  for (const width of [1440, 390]) {
    const { ctx: immersive, page: gallery } = await context({
      viewport: { width, height: width < 768 ? 844 : 900 },
      reducedMotion: "no-preference",
      isMobile: width < 768,
      hasTouch: width < 768,
    });
    try {
      await gallery.goto(base + "/work/?curve=1", { waitUntil: "networkidle" });
      await gallery.locator('[data-mode="WALK"]').waitFor();
      const progress = Math.max(0, (realnet.distance - 7) / 84);
      await gallery.evaluate((progress) => {
        const stage = document.querySelector(".curve-stage");
        let distance = progress * 12000;
        while (distance > 0) {
          const delta = Math.min(distance, 1200);
          stage.dispatchEvent(
            new WheelEvent("wheel", {
              deltaY: delta,
              bubbles: true,
              cancelable: true,
            }),
          );
          distance -= delta;
        }
      }, progress);
      await gallery.waitForFunction(
        (progress) =>
          Math.abs(
            Number(document.querySelector(".curve-canvas").dataset.progress) -
              progress,
          ) < 1e-5,
        progress,
      );
      const before = Number(
        await gallery.locator(".curve-canvas").getAttribute("data-progress"),
      );
      await gallery
        .getByRole("button", { name: "Preview RealNet Property", exact: true })
        .focus();
      await gallery.locator('[data-mode="PREVIEW"]').waitFor();
      assert.match(
        await gallery.locator(".curve-preview-info").innerText(),
        /RealNet Property/,
      );
      await gallery
        .getByRole("button", { name: "View Project", exact: true })
        .click();
      await gallery.locator('[data-mode="DETAIL"]').waitFor();
      assert.match(
        await gallery.locator(".curve-shared-cover").getAttribute("src"),
        /realnet-property/,
      );
      const chapters = gallery.locator(".curve-story-track > section");
      assert.equal(await chapters.count(), 8);
      for (let index = 0; index < (await chapters.count()); index++) {
        await gallery
          .locator(".curve-story-track")
          .evaluate(
            (el, index) =>
              el.scrollTo({
                left: index * el.clientWidth,
                behavior: "instant",
              }),
            index,
          );
        const overflow = await chapters
          .nth(index)
          .evaluate((el) => el.scrollWidth > el.clientWidth + 1);
        assert.equal(
          overflow,
          false,
          `${width}px chapter ${index} horizontal overflow`,
        );
      }
      await gallery
        .locator(".curve-story-track")
        .evaluate((el) => el.scrollTo({ left: 0, behavior: "instant" }));
      await gallery.screenshot({
        path: `${output}/curve-realnet-${width}.png`,
      });
      await gallery
        .getByRole("button", { name: "Close project", exact: true })
        .click();
      await gallery.locator('[data-mode="WALK"]').waitFor();
      assert.ok(
        Math.abs(
          Number(
            await gallery
              .locator(".curve-canvas")
              .getAttribute("data-progress"),
          ) - before,
        ) < 1e-6,
      );
      assert.equal(await gallery.locator("dialog[open]").count(), 0);
    } finally {
      await immersive.close();
    }
  }
  checks.push(
    "RealNet's own 3D frame opens its eight-chapter story at 1440px and 390px, uses the same project image and reverses to the exact camera progress; every chapter fits horizontally",
  );
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  await writeFile(
    `${output}/results.json`,
    JSON.stringify({ checks, layouts, errors }, null, 2),
  );
}
console.log(
  JSON.stringify({ checks: checks.length, widths: layouts.length, errors }),
);
