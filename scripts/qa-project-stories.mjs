import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";
import {
  projects,
  storyProjects,
  demoDetails,
  projectDetails,
  projectProofLabels,
} from "./lib/project-inventory.mjs";

const base = (process.env.QA_BASE_URL || "http://127.0.0.1:3012").replace(
  /\/$/,
  "",
);
const output = process.env.QA_STORIES_OUTPUT || "qa-output/project-stories";
const widths = (process.env.QA_STORIES_WIDTHS || "320,390,768,1440")
  .split(",")
  .map(Number);
const previews = JSON.parse(await readFile("data/social-images.json", "utf8"));
const results = { pages: [], checks: [], errors: [] };
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
try {
  assert.equal(projects.length, 20);
  assert.equal(storyProjects.length, projects.length);
  assert.equal(
    projects.filter((p) => p.proofType === "self-directed-demo").length,
    18,
  );
  assert.equal(
    projects.filter((p) => p.proofType === "experience-notes").length,
    1,
  );
  assert.equal(
    projects.filter((p) => p.proofType === "own-agency-website").length,
    1,
  );
  const context = await browser.newContext({
    viewport: { width: 1440, height: 960 },
    reducedMotion: "reduce",
  });
  await context.addInitScript(() =>
    sessionStorage.setItem("hamid-origin-v1", "seen"),
  );
  await context.route(
    (url) => url.origin !== new URL(base).origin,
    (route) => route.abort(),
  );
  const page = await context.newPage();
  page.on("pageerror", (error) => results.errors.push(error.message));
  const titles = new Set(),
    descriptions = new Set(),
    internal = new Set();
  for (const project of storyProjects) {
    const notes = projectDetails[project.id];
    const response = await page.goto(base + project.detailUrl);
    assert.equal(response.status(), 200, project.id);
    const html = await response.text();
    assert.doesNotMatch(response.headers()["x-robots-tag"] || "", /noindex/);
    assert.ok(html.includes(notes.answers[0].question));
    assert.equal(await page.locator("h1").count(), 1);
    assert.equal(await page.locator("h1").innerText(), project.title);
    const title = await page.title();
    const description = await page
      .locator('meta[name="description"]')
      .getAttribute("content");
    assert.equal(title, notes.metaTitle);
    assert.ok(title.length >= 30 && title.length <= 75);
    assert.ok(description.length >= 100 && description.length <= 175);
    assert.ok(!titles.has(title));
    assert.ok(!descriptions.has(description));
    titles.add(title);
    descriptions.add(description);
    assert.equal(
      await page.locator('link[rel="canonical"]').getAttribute("href"),
      "https://itshamid.com" + project.detailUrl,
    );
    assert.equal(
      await page.locator('meta[property="og:image"]').getAttribute("content"),
      "https://itshamid.com" + previews[project.detailUrl].image,
    );
    assert.equal(
      (await page.locator(".content-hero .eyebrow").innerText()).trim(),
      projectProofLabels[project.proofType] + " / Hamid",
    );
    assert.equal(
      await page.locator(".story-decisions article").count(),
      notes.decisions.length,
    );
    assert.equal(
      await page.locator(".story-project-questions article").count(),
      notes.answers.length,
    );
    assert.ok(notes.answers.length >= 3);
    assert.ok(
      (await page.locator(".story-section").allTextContents())
        .join(" ")
        .split(/\s+/).length >= 300,
    );
    assert.equal(
      await page.locator(".story-capture-grid figure").count(),
      notes.captures.length,
    );
    assert.ok(notes.captures.length >= 2);
    for (const img of await page
      .locator(".story-screens img, .story-capture-grid img")
      .all()) {
      await img.scrollIntoViewIfNeeded();
      await img.evaluate((el) => el.decode());
      assert.ok(
        await img.evaluate((el) => el.naturalWidth > 0 && el.alt.length > 25),
      );
    }
    const nodes = (
      await page.locator('script[type="application/ld+json"]').allTextContents()
    ).flatMap((text) => {
      const n = JSON.parse(text);
      return n["@graph"] || [n];
    });
    assert.ok(
      !nodes.some((n) =>
        [
          "FAQPage",
          "Review",
          "AggregateRating",
          "Product",
          "Dentist",
          "MedicalClinic",
        ].includes(n["@type"]),
      ),
    );
    if (project.proofType === "self-directed-demo") {
      assert.equal(
        await page
          .locator(".story-facts")
          .getByText(demoDetails[project.id].role, { exact: true })
          .count(),
        1,
      );
      const work = nodes.find(
        (n) =>
          n["@id"] === "https://itshamid.com" + project.detailUrl + "#project",
      );
      assert.equal(work["@type"], "CreativeWork");
      assert.equal(work.creator["@id"], "https://itshamid.com/#person");
      assert.equal(work.genre, "Self-directed website demonstration");
    } else assert.ok(!nodes.some((n) => n["@type"] === "CreativeWork"));
    for (const href of await page
      .locator('#main a[href^="/"]')
      .evaluateAll((els) =>
        els.map((el) => el.getAttribute("href").split("#")[0]),
      ))
      internal.add(href);
    let axe = false;
    for (const width of widths) {
      await page.setViewportSize({ width, height: width < 768 ? 844 : 960 });
      for (const selector of [
        "#screens",
        "#decisions",
        "#evidence",
        "#project-questions",
      ]) {
        await page.locator(selector).scrollIntoViewIfNeeded();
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
          `${project.id} at ${width}`,
        );
      }
      if (width === 390) {
        const a11y = await new AxeBuilder({ page })
          .include("#main")
          .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
          .analyze();
        assert.deepEqual(
          a11y.violations.map((v) => ({ id: v.id, nodes: v.nodes.length })),
          [],
          project.id,
        );
        axe = true;
      }
      if (
        [
          "classic-detailers",
          "luxury-florist",
          "davis-portfolio",
          "editing-julian",
        ].includes(project.id) &&
        [390, 1440].includes(width)
      ) {
        await page.evaluate(() => scrollTo(0, 0));
        await page.screenshot({ path: `${output}/${project.id}-${width}.png` });
      }
    }
    results.pages.push({
      id: project.id,
      path: project.detailUrl,
      title,
      description,
      widths,
      accessibilityScan: axe,
    });
    console.log("PASS story", project.id);
  }
  for (const href of internal)
    assert.equal((await fetch(base + href)).status, 200, href);
  await page.goto(base + "/case-studies/");
  assert.equal(await page.locator(".story-index-item").count(), 20);
  assert.equal(
    await page.locator('[data-proof="self-directed-demo"]').count(),
    18,
  );
  const paths = await page
    .locator(".story-index-item .project-overview-link")
    .evaluateAll((els) => els.map((el) => el.getAttribute("href")));
  assert.equal(new Set(paths).size, 20);
  const sitemap = await (await fetch(base + "/sitemap.xml")).text();
  const overview = await (await fetch(base + "/llms.txt")).text();
  for (const project of projects) {
    assert.ok(sitemap.includes("https://itshamid.com" + project.detailUrl));
    assert.ok(overview.includes("https://itshamid.com" + project.detailUrl));
  }
  await context.close();
  const plain = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  const plainPage = await plain.newPage();
  for (const project of projects) {
    await plainPage.goto(base + project.detailUrl);
    assert.equal(await plainPage.locator("h1").innerText(), project.title);
    assert.ok(
      (await plainPage.locator(".story-project-questions article").count()) >=
        3,
    );
  }
  await plainPage.goto(base + "/work/");
  assert.equal(await plainPage.locator(".project-entry").count(), 20);
  await plain.close();
  results.checks.push(
    "All 20 stories have unique search metadata, original evidence, truthful classifications, relevant answers, consistent entities and working internal destinations.",
    "Every project is represented once in the story index, sitemap and overview; complete story content and archive links survive without JavaScript.",
  );
  assert.deepEqual(results.errors, []);
} finally {
  await browser.close();
  await writeFile(`${output}/results.json`, JSON.stringify(results, null, 2));
}
console.log(
  JSON.stringify({
    pages: results.pages.length,
    checks: results.checks,
    errors: results.errors,
  }),
);
