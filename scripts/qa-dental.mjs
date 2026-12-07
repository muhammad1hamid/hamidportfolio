import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";
import {
  projects,
  storyProjects,
  demoProjects,
  homepageProjects,
  corridorProjects,
} from "./lib/project-inventory.mjs";

const base = (process.env.QA_BASE_URL || "http://127.0.0.1:3010").replace(
  /\/$/,
  "",
);
const output = process.env.QA_DENTAL_OUTPUT || "qa-output/dental-release";
const path = "/work/lumora-dental/";
const checks = [],
  layouts = [],
  errors = [];
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
async function open(settings = {}) {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 960 },
    reducedMotion: "reduce",
    ...settings,
  });
  await context.addInitScript((origin) => {
    if (location.origin === origin)
      sessionStorage.setItem("hamid-origin-v1", "seen");
  }, new URL(base).origin);
  await context.route(
    (url) => url.origin !== new URL(base).origin,
    (route) => route.abort(),
  );
  const page = await context.newPage();
  page.on("pageerror", (e) => errors.push(e.message));
  return { context, page };
}
try {
  assert.equal(projects.length, 20);
  assert.equal(storyProjects.length, projects.length);
  assert.equal(homepageProjects.length, 6);
  const response = await fetch(base + path);
  assert.equal(response.status, 200);
  assert.ok(!/noindex/i.test(response.headers.get("x-robots-tag") ?? ""));
  const html = await response.text();
  for (const phrase of [
    "Who designed and developed the Lumora dental website?",
    "Website design and development by Hamid",
    "2026-12-06",
    "Self-directed demo",
    "About this dental clinic website demo.",
  ])
    assert.ok(html.includes(phrase), phrase);
  assert.ok(!html.includes("About this property website demo."));
  checks.push(
    "Raw server HTML contains direct answers, the actual role/date, dental-specific heading and explicit demo status; returns indexable HTTP 200.",
  );
  const { context, page } = await open();
  await page.goto(base + path);
  assert.equal(await page.locator("h1").count(), 1);
  assert.equal(await page.locator("h1").innerText(), "Lumora Dental Clinic");
  assert.match(await page.title(), /Dental Clinic Website Design/);
  assert.equal(
    await page.locator('link[rel="canonical"]').getAttribute("href"),
    "https://itshamid.com" + path,
  );
  assert.ok(
    !/noindex/i.test(
      await page.locator('meta[name="robots"]').getAttribute("content"),
    ),
  );
  const description = await page
    .locator('meta[name="description"]')
    .getAttribute("content");
  assert.ok(description.length >= 100 && description.length <= 170);
  assert.equal(
    await page.locator(".story-project-questions article").count(),
    4,
  );
  assert.equal(await page.locator(".story-capture-grid figure").count(), 3);
  assert.match(
    await page.locator("#main").innerText(),
    /no real appointment is booked/i,
  );
  assert.match(
    await page.locator("#main").innerText(),
    /patient stories are explicitly fictional/i,
  );
  const nodes = (
    await page.locator('script[type="application/ld+json"]').allTextContents()
  ).flatMap((text) => {
    const data = JSON.parse(text);
    return data["@graph"] || [data];
  });
  const work = nodes.find((node) => node["@type"] === "CreativeWork");
  assert.equal(work.genre, "Self-directed website demonstration");
  assert.equal(work.creator["@id"], "https://itshamid.com/#person");
  const webpage = nodes.find(
    (node) => node["@id"] === "https://itshamid.com" + path + "#webpage",
  );
  assert.equal(webpage.mainEntity["@id"], work["@id"]);
  assert.ok(nodes.some((node) => node["@type"] === "BreadcrumbList"));
  assert.ok(
    !nodes.some((node) =>
      [
        "Dentist",
        "MedicalClinic",
        "LocalBusiness",
        "FAQPage",
        "Review",
        "AggregateRating",
        "MedicalProcedure",
      ].includes(node["@type"]),
    ),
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
  const share = await page
    .locator('meta[property="og:image"]')
    .getAttribute("content");
  assert.match(share, /hamid-work-lumora-dental-v2\.jpg$/);
  const jpeg = await fetch(base + new URL(share).pathname);
  assert.equal(jpeg.status, 200);
  assert.match(jpeg.headers.get("content-type"), /image\/jpeg/);
  const links = await page
    .locator('#main a[href^="/"]')
    .evaluateAll((elements) => [
      ...new Set(elements.map((el) => el.getAttribute("href").split("#")[0])),
    ]);
  for (const href of links)
    assert.equal((await fetch(base + href)).status, 200, href);
  checks.push(
    "Metadata, canonical, five decoded screenshots, real share image, linked Person/CreativeWork/WebPage/Breadcrumb graph and contextual destinations verified; no fictional clinic/review schema.",
  );

  const widths = (
    process.env.QA_DENTAL_WIDTHS || "320,360,375,390,414,430,768,1024,1440"
  )
    .split(",")
    .map(Number);
  for (const width of widths) {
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
      const a11y = await new AxeBuilder({ page })
        .include("#main")
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      assert.deepEqual(
        a11y.violations.map((v) => ({ id: v.id, nodes: v.nodes.length })),
        [],
      );
    }
    if ([390, 768, 1440].includes(width)) {
      await page.evaluate(() => scrollTo(0, 0));
      await page.screenshot({ path: `${output}/lumora-${width}.png` });
      await page.locator("#screens").scrollIntoViewIfNeeded();
      await page.screenshot({ path: `${output}/screens-${width}.png` });
    }
    layouts.push(width);
  }
  const jump = page.getByRole("link", {
    name: "Project questions",
    exact: true,
  });
  await jump.focus();
  await page.keyboard.press("Enter");
  assert.equal(new URL(page.url()).hash, "#project-questions");
  const enquire = page.getByRole("link", {
    name: "Discuss a similar project",
    exact: true,
  });
  assert.equal(
    await enquire.getAttribute("href"),
    "/contact/?service=website&source=work",
  );
  checks.push(
    "Responsive story at all requested widths, four WCAG A/AA scans, keyboard question jump and contextual contact CTA pass.",
  );

  await page.goto(base + "/work/?view=list");
  assert.equal(
    await page.locator(".project-archive-grid article").count(),
    projects.length,
  );
  const card = page.locator(
    '.project-archive-grid [data-project="lumora-dental"]',
  );
  assert.match(await card.innerText(), /Self-directed demo/);
  await card
    .getByRole("button", { name: "View Lumora Dental Clinic screenshots" })
    .click();
  await page.getByRole("dialog").waitFor();
  assert.equal(
    await page.locator("#project-dialog-title").innerText(),
    "Lumora Dental Clinic",
  );
  await page.keyboard.press("Escape");
  for (const [filter, count] of [
    ["With stories", storyProjects.length],
    ["Self-directed demos", demoProjects.length],
  ]) {
    await page.getByRole("button", { name: new RegExp("^" + filter) }).click();
    assert.equal(
      await page.locator(".project-archive-grid article").count(),
      count,
    );
    assert.equal(
      await page
        .locator('.project-archive-grid [data-project="lumora-dental"]')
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
    await page.locator(`.story-index-item a[href="${path}"]`).count(),
    1,
  );
  await page.goto(base);
  assert.equal(
    await page.locator(".selected-project-grid article").count(),
    homepageProjects.length,
  );
  assert.equal(
    await page
      .locator('.selected-project-grid [data-project="editing-julian"]')
      .count(),
    0,
  );
  for (const resource of ["/sitemap.xml", "/llms.txt"]) {
    const res = await fetch(base + resource);
    assert.equal(res.status, 200);
    assert.ok((await res.text()).includes("https://itshamid.com" + path));
  }
  const realnet = await (await fetch(base + "/work/realnet-property/")).text();
  assert.ok(realnet.includes("About this property website demo."));
  checks.push(
    `Archive/story/demo filters include Lumora once; ${storyProjects.length} stories and ${projects.length} projects, six homepage cards retained; sitemap/overview and RealNet heading remain correct.`,
  );
  await context.close();

  const plain = await open({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  await plain.page.goto(base + path);
  assert.equal(
    await plain.page.locator("h1").innerText(),
    "Lumora Dental Clinic",
  );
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
    "JavaScript-disabled mobile retains the complete story, direct answers and all 20 archive entries.",
  );

  const project = corridorProjects.find((p) => p.id === "lumora-dental");
  for (const width of [1440, 390]) {
    const gallery = await open({
      viewport: { width, height: width < 768 ? 844 : 900 },
      reducedMotion: "no-preference",
      isMobile: width < 768,
      hasTouch: width < 768,
    });
    const page = gallery.page;
    await page.goto(base + "/work/?curve=1");
    await page.locator('[data-mode="WALK"]').waitFor();
    const progress = (project.distance - 7) / 84;
    await page.mouse.move(1, page.viewportSize().height - 1);
    await page.evaluate((progress) => {
      let delta = progress * 12000;
      while (delta > 0) {
        const step = Math.min(1200, delta);
        document.querySelector(".curve-stage").dispatchEvent(
          new WheelEvent("wheel", {
            deltaY: step,
            bubbles: true,
            cancelable: true,
          }),
        );
        delta -= step;
      }
    }, progress);
    await page.waitForFunction(
      (p) =>
        Math.abs(
          Number(document.querySelector(".curve-canvas").dataset.progress) - p,
        ) < 1e-5,
      progress,
    );
    const before = await page
      .locator(".curve-canvas")
      .getAttribute("data-progress");
    await page
      .getByRole("button", {
        name: "Preview Lumora Dental Clinic",
        exact: true,
      })
      .focus();
    await page.locator('[data-mode="PREVIEW"]').waitFor();
    await page
      .getByRole("button", { name: "View Project", exact: true })
      .click();
    await page.locator('[data-mode="DETAIL"]').waitFor();
    assert.match(
      await page.locator(".curve-shared-cover").getAttribute("src"),
      /lumora-dental/,
    );
    const chapters = page.locator(".curve-story-track > section");
    assert.equal(await chapters.count(), 8);
    for (let chapter = 0; chapter < 8; chapter++) {
      await page
        .locator(".curve-story-track")
        .evaluate(
          (el, n) =>
            el.scrollTo({ left: n * el.clientWidth, behavior: "instant" }),
          chapter,
        );
      assert.equal(
        await chapters
          .nth(chapter)
          .evaluate((el) => el.scrollWidth > el.clientWidth + 1),
        false,
      );
    }
    await page
      .locator(".curve-story-track")
      .evaluate((el) => el.scrollTo({ left: 0, behavior: "instant" }));
    await page.screenshot({ path: `${output}/curve-lumora-${width}.png` });
    await page
      .getByRole("button", { name: "Close project", exact: true })
      .click();
    await page.locator('[data-mode="WALK"]').waitFor();
    assert.ok(
      Math.abs(
        Number(
          await page.locator(".curve-canvas").getAttribute("data-progress"),
        ) - Number(before),
      ) < 1e-6,
    );
    await gallery.context.close();
  }
  checks.push(
    "Lumora’s actual gallery frame opens all eight chapters with the same image and reverses to exact camera progress on desktop and touch-mobile layouts.",
  );
  assert.deepEqual(errors, []);
} finally {
  await writeFile(
    `${output}/results.json`,
    JSON.stringify({ checks, layouts, errors }, null, 2),
  );
  await browser.close();
}
console.log(JSON.stringify({ checks, layouts, errors }, null, 2));
