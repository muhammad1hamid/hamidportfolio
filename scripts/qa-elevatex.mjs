import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";
import sharp from "sharp";
import {
  projects,
  storyProjects,
  homepageProjects,
} from "./lib/project-inventory.mjs";

const base = (process.env.QA_BASE_URL || "http://127.0.0.1:3011").replace(
  /\/$/,
  "",
);
const output = process.env.QA_ELEVATEX_OUTPUT || "qa-output/elevatex-release";
const path = "/work/elevate-x/";
const checks = [],
  layouts = [],
  errors = [];
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
async function open(options = {}) {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 960 },
    reducedMotion: "reduce",
    ...options,
  });
  await context.addInitScript(() =>
    sessionStorage.setItem("hamid-origin-v1", "seen"),
  );
  await context.route(
    (url) => url.origin !== new URL(base).origin,
    (route) => route.abort(),
  );
  const page = await context.newPage();
  page.on("pageerror", (error) => errors.push(error.message));
  return { context, page };
}
try {
  const response = await fetch(base + path);
  assert.equal(response.status, 200);
  assert.doesNotMatch(response.headers.get("x-robots-tag") || "", /noindex/);
  const html = await response.text();
  for (const phrase of [
    "Official agency website",
    "Agency founder and website owner",
    "2026-12-06",
    "Is ElevateX Lab Hamid’s own agency website?",
  ])
    assert.ok(html.includes(phrase), phrase);
  assert.doesNotMatch(
    html,
    /elevatexlab\.com|currently unavailable|expiry notice/,
  );
  const { context, page } = await open();
  await page.goto(base + path);
  assert.equal(await page.locator("h1").count(), 1);
  assert.equal(await page.locator("h1").innerText(), "ElevateX Lab");
  assert.match(await page.title(), /Digital Agency Website/);
  assert.equal(
    await page.locator('link[rel="canonical"]').getAttribute("href"),
    "https://itshamid.com" + path,
  );
  assert.doesNotMatch(
    await page.locator('meta[name="robots"]').getAttribute("content"),
    /noindex/,
  );
  assert.equal(
    await page.locator(".story-project-questions article").count(),
    4,
  );
  assert.equal(await page.locator(".story-capture-grid figure").count(), 3);
  const nodes = (
    await page.locator('script[type="application/ld+json"]').allTextContents()
  ).flatMap((text) => {
    const node = JSON.parse(text);
    return node["@graph"] || [node];
  });
  const agency = nodes.filter(
    (n) => n["@id"] === "https://elevatexlab.org/#organization",
  );
  assert.equal(agency.length, 1);
  assert.equal(agency[0]["@type"], "Organization");
  assert.equal(agency[0].alternateName, "ElevateX Lab");
  assert.equal(agency[0].founder["@id"], "https://itshamid.com/#person");
  const webPage = nodes.find(
    (n) => n["@id"] === "https://itshamid.com" + path + "#webpage",
  );
  assert.equal(webPage.mainEntity["@id"], agency[0]["@id"]);
  assert.ok(
    !nodes.some((n) =>
      ["Review", "AggregateRating", "FAQPage", "CreativeWork"].includes(
        n["@type"],
      ),
    ),
  );
  assert.equal(
    await page
      .locator('.story-header-actions a[href="https://elevatexlab.org/"]')
      .count(),
    1,
  );
  for (const image of await page
    .locator(".story-screens img, .story-capture-grid img")
    .all()) {
    await image.scrollIntoViewIfNeeded();
    await image.evaluate((el) => el.decode());
    assert.ok(
      await image.evaluate((el) => el.naturalWidth > 0 && el.alt.length > 25),
    );
  }
  const imageURL = await page
    .locator('meta[property="og:image"]')
    .getAttribute("content");
  assert.match(imageURL, /hamid-work-elevate-x-v3\.jpg$/);
  const imageResponse = await fetch(base + new URL(imageURL).pathname);
  assert.equal(imageResponse.status, 200);
  const imageMeta = await sharp(
    Buffer.from(await imageResponse.arrayBuffer()),
  ).metadata();
  assert.equal(imageMeta.width, 1200);
  assert.equal(imageMeta.height, 630);
  assert.equal(imageMeta.format, "jpeg");
  const oldImage = await fetch(
    base + "/images/social/hamid-work-elevate-x-v2.jpg",
  );
  assert.equal(oldImage.status, 200);
  const internalLinks = await page
    .locator('#main a[href^="/"]')
    .evaluateAll((elements) => [
      ...new Set(elements.map((e) => e.getAttribute("href").split("#")[0])),
    ]);
  for (const href of internalLinks)
    assert.equal((await fetch(base + href)).status, 200, href);
  checks.push(
    "Server HTML, ownership/role, direct answers, official external link, canonical, entity references, five real images and new v3 social JPEG verified; prior v2 remains available.",
  );

  for (const width of (
    process.env.QA_ELEVATEX_WIDTHS || "320,360,375,390,414,430,768,1024,1440"
  )
    .split(",")
    .map(Number)) {
    await page.setViewportSize({ width, height: width < 768 ? 844 : 960 });
    await page.goto(base + path);
    for (const anchor of [
      "#screens",
      "#decisions",
      "#journey",
      "#evidence",
      "#project-questions",
    ]) {
      await page.locator(anchor).scrollIntoViewIfNeeded();
      assert.equal(
        await page.evaluate(
          () =>
            Math.max(
              document.documentElement.scrollWidth,
              document.body.scrollWidth,
            ) >
            innerWidth + 1,
        ),
        false,
        `${width}: ${anchor}`,
      );
    }
    if ([320, 390, 768, 1440].includes(width)) {
      const axe = await new AxeBuilder({ page })
        .include("#main")
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      assert.deepEqual(
        axe.violations.map((v) => ({ id: v.id, nodes: v.nodes.length })),
        [],
      );
    }
    if ([390, 768, 1440].includes(width)) {
      await page.evaluate(() => scrollTo(0, 0));
      await page.screenshot({ path: `${output}/story-${width}.png` });
    }
    layouts.push(width);
  }
  await page.locator('a[href="#project-questions"]').focus();
  await page.keyboard.press("Enter");
  assert.equal(new URL(page.url()).hash, "#project-questions");
  await page
    .getByRole("link", { name: "Discuss a similar project", exact: true })
    .click();
  await page.waitForURL(base + "/contact/?service=website&source=work");
  checks.push(
    `${layouts.length} responsive widths, ${layouts.filter((width) => [320, 390, 768, 1440].includes(width)).length} scoped WCAG A/AA scans, keyboard question navigation and contextual contact CTA verified.`,
  );

  assert.equal(projects.length, 20);
  assert.equal(storyProjects.length, projects.length);
  assert.equal(homepageProjects.length, 6);
  await page.goto(base + "/case-studies/");
  const card = page.locator('.story-index-item[data-project="elevate-x"]');
  assert.equal(await card.count(), 1);
  assert.equal(
    await card.locator('[data-proof="own-agency-website"]').count(),
    1,
  );
  assert.equal(await card.locator('a[href="/work/elevate-x/"]').count(), 1);
  await page.goto(base + "/work/?view=list");
  assert.equal(
    await page.locator('.project-entry[data-project="elevate-x"]').count(),
    1,
  );
  assert.equal(
    await page
      .locator(
        '.project-entry[data-project="elevate-x"] [data-proof="self-directed-demo"]',
      )
      .count(),
    0,
  );
  await page.goto(base + "/about/");
  assert.equal(
    await page.locator('#main a[href="https://elevatexlab.org/"]').count(),
    1,
  );
  for (const file of ["/sitemap.xml", "/llms.txt"]) {
    const res = await fetch(base + file);
    assert.equal(res.status, 200);
    const text = await res.text();
    assert.ok(text.includes("https://itshamid.com" + path));
    assert.doesNotMatch(text, /elevatexlab\.com/);
  }
  checks.push(
    `Existing project URL retained once across archive/story indexes; ${projects.length} projects, ${storyProjects.length} stories and six homepage cards remain. About link and discovery files use current data.`,
  );
  await context.close();

  const plain = await open({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  await plain.page.goto(base + path);
  assert.equal(await plain.page.locator("h1").innerText(), "ElevateX Lab");
  assert.equal(
    await plain.page.locator(".story-project-questions article").count(),
    4,
  );
  await plain.page.goto(base + "/work/");
  assert.equal(
    await plain.page.locator(".project-entry").count(),
    projects.length,
  );
  await plain.context.close();
  checks.push(
    "The complete official-agency story and full archive remain readable without JavaScript.",
  );
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  await writeFile(
    `${output}/results.json`,
    JSON.stringify({ checks, layouts, errors }, null, 2),
  );
}
console.log(JSON.stringify({ checks, layouts, errors }, null, 2));
