import assert from "node:assert/strict";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import path from "node:path";
import ts from "typescript";
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";

const base = new URL(process.env.QA_BASE_URL || "http://127.0.0.1:3018").origin;
const output = process.env.QA_GROWTH_OUTPUT || "qa-output/growth-2";
const service = JSON.parse(await readFile("data/services.json", "utf8")).find(
  (item) => item.slug === "growth",
);
const source = (await readFile("data/growth-engine.ts", "utf8")).replace(
  '"./project-enquiry.mjs"',
  JSON.stringify(pathToFileURL(path.resolve("data/project-enquiry.mjs")).href),
);
const module = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.ESNext,
    target: ts.ScriptTarget.ES2022,
  },
}).outputText;
const {
  growthDiagnosticOptions: options,
  growthRecommendation,
  growthWorkstreams: workstreams,
} = await import(
  "data:text/javascript;base64," + Buffer.from(module).toString("base64")
);
const art = JSON.parse(await readFile("data/growth-artwork.json", "utf8"));
const report = { base, checks: [], layouts: [], images: [], runtimeErrors: [] };
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
  executablePath:
    process.env.BROWSER_PATH ||
    (process.platform === "win32"
      ? "C:/Program Files/Google/Chrome/Application/chrome.exe"
      : chromium.executablePath()),
  headless: true,
});
const root = "[data-growth-overview]";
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
async function context(overrides = {}) {
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
    ...overrides,
  });
  await ctx.addInitScript(() => {
    try {
      sessionStorage.setItem("hamid-origin-v1", "seen");
    } catch {}
  });
  await ctx.route(
    (url) => url.origin !== base,
    (route) => route.abort(),
  );
  return ctx;
}
async function visit(page, suffix = "") {
  const response = await page.goto(base + "/growth/" + suffix);
  if (response) assert.equal(response.status(), 200);
  assert.equal(page.url(), base + "/growth/" + suffix);
  await page.evaluate(() => document.fonts.ready);
  await page.locator(root).waitFor();
  const decline = page.getByRole("button", { name: "Decline", exact: true });
  if (await decline.isVisible()) await decline.click();
}
async function decodeAll(page) {
  for (const section of await page.locator("main > section, main > div").all())
    await section.scrollIntoViewIfNeeded();
  await page
    .locator("main img")
    .evaluateAll((images) =>
      Promise.all(images.map((image) => image.decode())),
    );
  await page.evaluate(() => scrollTo(0, 0));
}
const ctx = await context(),
  page = await ctx.newPage();
page.on("pageerror", (error) => report.runtimeErrors.push(error.message));
try {
  await check(
    "Five deterministic diagnostic outcomes and safe unknown-input fallback",
    async () => {
      const expected = [
        "Search Foundations",
        "Answer Readiness + AI Discovery",
        "Conversion Paths",
        "Measurement & Iteration",
        "Initial Growth Engine review",
      ];
      options.forEach((option, i) =>
        assert.equal(
          growthRecommendation(option.id).recommendation,
          expected[i],
        ),
      );
      for (const value of [null, undefined, "<script>", "", {}, 99])
        assert.equal(growthRecommendation(value).id, "search");
    },
  );
  await check(
    "Original metadata, connected schema, eight FAQs and published routes/fragments",
    async () => {
      await visit(page);
      assert.equal(await page.title(), service.title);
      assert.equal(
        await page.locator('meta[name="description"]').getAttribute("content"),
        service.description,
      );
      assert.equal(
        await page.locator('link[rel="canonical"]').getAttribute("href"),
        "https://itshamid.com/growth/",
      );
      assert.equal(await page.locator("main h1").count(), 1);
      assert.match(
        await page.locator("main h1").innerText(),
        /Be found\.\s*Be understood\.\s*Be chosen\./,
      );
      const schema = await page
        .locator('script[type="application/ld+json"]')
        .evaluateAll((nodes) =>
          nodes.flatMap((node) => {
            const data = JSON.parse(node.textContent);
            return data["@graph"] || [data];
          }),
        );
      const entity = schema.find((item) => item["@type"] === "Service");
      assert.equal(entity["@id"], "https://itshamid.com/growth/#service");
      assert.equal(
        entity.provider["@id"],
        "https://itshamid.com/#organization",
      );
      assert.ok(
        !schema.some((item) =>
          ["FAQPage", "AggregateRating", "LocalBusiness"].includes(
            item["@type"],
          ),
        ),
      );
      assert.equal(
        await page
          .locator('[data-editorial-faq="growth"] [data-faq-item]')
          .count(),
        8,
      );
      const published = [
        "growth-problem",
        "growth-map-title",
        "whats-included",
        "growth-workstreams-title",
        "search-foundations",
        "answer-readiness",
        "ai-discoverability",
        "conversion-paths",
        "measurement",
        "sample-journey",
        "growth-journey-title",
        "journey-founder",
        "journey-business",
        "journey-agency",
        "deliverables",
        "growth-delivery-title",
        "example-audit",
        "growth-audience-title",
        "growth-method-title",
        "growth-proof-title",
        "growth-engagement-title",
        "service-market-title",
        "quote-factors",
        "can-local-seo-help-without-a-public-office-address",
        "how-do-seo-aeo-and-geo-changes-get-evaluated",
        "growth-faq-title",
        "growth-reading-title",
        "growth-close-title",
      ];
      for (const id of published)
        assert.equal(await page.locator(`#${id}`).count(), 1, id);
      const originalLinks = [
        "/about/",
        "/services/",
        "/contact/#growth-enquiry",
        "/work/bridal-house/",
        "/work/editing-julian/",
        "/work/",
        "/testimonials/",
        "/sitemap.xml",
        "/robots.txt",
        "/insights/portfolio-search-readiness/",
        "/insights/ai-search-service-page-checklist/",
        "/insights/measure-whatsapp-enquiries/",
        "/insights/mobile-website-launch-checklist/",
        "/blog/business-website-brief/",
        "/web-development/",
        "/landing-page-development/",
        "/business-dashboards/",
        "/plan/",
      ];
      for (const href of originalLinks)
        assert.ok(await page.locator(`main a[href="${href}"]`).count(), href);
    },
  );
  await check(
    "Workstream scope toggles by keyboard, grouped collapse, and direct detail fragment",
    async () => {
      for (const item of workstreams) {
        const details = page.locator(`#${item.id}-details`),
          summary = details.locator("summary");
        await summary.focus();
        await page.keyboard.press("Enter");
        await page.waitForFunction(
          (id) =>
            document
              .querySelector(`#${id}-details summary`)
              .getAttribute("aria-expanded") === "true",
          item.id,
        );
        assert.equal(
          await page.locator("[data-growth-grid] details[open]").count(),
          1,
        );
        assert.ok(
          await details.getByText(item.output, { exact: true }).isVisible(),
        );
        assert.ok(
          await details
            .getByRole("heading", { name: item.title, exact: true })
            .isVisible(),
        );
        assert.ok(
          await details
            .getByText(item.description, { exact: true })
            .isVisible(),
        );
        assert.ok(
          await details
            .getByRole("link", { name: "Discuss this workstream" })
            .isVisible(),
        );
        await summary.focus();
        await page.keyboard.press("Space");
        assert.equal(await details.getAttribute("open"), null);
      }
      await visit(page, "#ai-discoverability-details");
      await page.waitForFunction(
        () => document.querySelector("#ai-discoverability-details").open,
      );
      await page.locator("#ai-discoverability-details summary").click();
    },
  );
  await check(
    "All diagnostic choices update recommendation, linked workstreams and explicit contact context",
    async () => {
      await visit(page);
      for (const item of options) {
        await page
          .getByRole("radio", { name: item.label, exact: true })
          .check();
        const panel = page.getByRole("region", {
          name: "Suggested starting point",
          exact: true,
        });
        assert.equal(
          await panel.locator("h3").innerText(),
          item.recommendation,
        );
        assert.ok((await panel.innerText()).includes(item.description));
        assert.deepEqual(
          await panel
            .locator('a[href^="#"]')
            .evaluateAll((links) => links.map((a) => a.getAttribute("href"))),
          item.workstreams.map((id) => `#${id}`),
        );
        const contact = new URL(
          await panel
            .getByRole("link", { name: "Discuss your growth" })
            .getAttribute("href"),
          base,
        );
        assert.equal(contact.searchParams.get("service"), "growth-engine");
        assert.equal(contact.searchParams.get("source"), "growth");
        assert.equal(contact.searchParams.size, 2);
        assert.match(await panel.innerText(), /answer is not sent/);
      }
      await page
        .getByRole("radio", { name: options[0].label, exact: true })
        .focus();
      await page.keyboard.press("ArrowDown");
      assert.equal(
        await page
          .getByRole("radio", { name: options[1].label, exact: true })
          .isChecked(),
        true,
      );
      assert.match(
        await page.locator('#growth-diagnostic [role="status"]').innerText(),
        /Answer Readiness \+ AI Discovery/,
      );
      await page
        .getByRole("region", { name: "Suggested starting point", exact: true })
        .getByRole("link", { name: "Discuss your growth" })
        .click();
      await page.waitForURL("**/contact/?service=growth-engine&source=growth");
      await page.waitForFunction(
        () => document.querySelector('input[value="growth"]')?.checked,
      );
      assert.equal(
        await page
          .getByRole("textbox", { name: /What are you building/ })
          .inputValue(),
        "",
      );
      await visit(page);
    },
  );
  await check(
    "Existing buyer examples, local answers, real proof links and canonical FAQ remain usable",
    async () => {
      const examples = page.locator("details").filter({
        has: page
          .locator("summary")
          .filter({ hasText: "See a buyer journey in practice" }),
      });
      await examples.locator("summary").click();
      await page.getByRole("radio", { name: "Launching a website" }).focus();
      await page.keyboard.press("ArrowRight");
      assert.ok(await page.locator("#journey-business").isVisible());
      await page.keyboard.press("ArrowRight");
      assert.ok(await page.locator("#journey-agency").isVisible());
      await examples.locator("summary").click();
      await page
        .locator("summary")
        .filter({ hasText: "Local search scope and common questions" })
        .click();
      assert.ok(await page.locator("#quote-factors").isVisible());
      await page
        .locator("summary")
        .filter({ hasText: "Local search scope and common questions" })
        .click();
      const faq = page.locator('[data-editorial-faq="growth"]');
      const question = faq.locator("button").nth(1);
      await question.click();
      assert.equal(await question.getAttribute("aria-expanded"), "true");
      assert.equal(
        await faq.locator('button[aria-expanded="true"]').count(),
        1,
      );
      await question.focus();
      await page.keyboard.press("End");
      assert.equal(
        await faq
          .locator("button")
          .last()
          .evaluate((node) => document.activeElement === node),
        true,
      );
      await page.keyboard.press("Enter");
      assert.equal(
        await faq.locator("button").last().getAttribute("aria-expanded"),
        "true",
      );
      await faq.locator("button").first().click();
    },
  );
  await check(
    "Ten viewport widths, compact poster-only cards, centered fifth poster and minimum tap targets",
    async () => {
      await visit(page);
      for (const width of [
        320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920,
      ]) {
        await page.setViewportSize({ width, height: 900 });
        await decodeAll(page);
        const layout = await page.evaluate(() => {
          const rect = (node) => {
            const r = node.getBoundingClientRect();
            return {
              x: r.x,
              y: r.y + scrollY,
              width: r.width,
              height: r.height,
              right: r.right,
              bottom: r.bottom + scrollY,
            };
          };
          return {
            width: innerWidth,
            scrollWidth: document.documentElement.scrollWidth,
            hero: rect(document.querySelector(".growth-hero")),
            faq: rect(document.querySelector('[data-editorial-faq="growth"]')),
            cards: [
              ...document.querySelectorAll("[data-growth-grid] article"),
            ].map((card) => ({
              id: card.id,
              ...rect(card),
              image: rect(card.querySelector("img")),
              action: rect(card.querySelector("summary")),
              arrow: rect(card.querySelector("summary > span:has(svg)")),
              closedCopyVisible: card.querySelector("h3").checkVisibility(),
            })),
            controlSizes: [
              ...document.querySelectorAll(
                "#growth-diagnostic label,[data-growth-grid] summary",
              ),
            ].map(rect),
          };
        });
        report.layouts.push(layout);
        assert.ok(layout.scrollWidth <= width + 1, `overflow ${width}`);
        assert.equal(
          layout.faq.x,
          0,
          `FAQ must reach the left viewport edge at ${width}`,
        );
        assert.equal(
          layout.faq.width,
          width,
          `FAQ must span the viewport at ${width}`,
        );
        for (const card of layout.cards) {
          const asset =
            art[workstreams.find((item) => item.id === card.id).artwork];
          assert.ok(
            Math.abs(
              card.image.width / card.image.height - asset.width / asset.height,
            ) < 0.01,
            `${card.id} distorted ${width}`,
          );
          assert.ok(
            Math.abs(card.height - card.image.height) <= 3,
            `${card.id} must end at the poster edge when closed at ${width}`,
          );
          assert.equal(
            card.closedCopyVisible,
            false,
            `${card.id} copy belongs in the disclosure`,
          );
          assert.ok(card.action.height >= 44 && card.action.width >= 44);
          assert.ok(card.arrow.height >= 44 && card.arrow.width >= 44);
          assert.ok(
            card.arrow.right <= card.right && card.arrow.bottom <= card.bottom,
          );
          assert.ok(
            card.right - card.arrow.right <= 18 &&
              card.bottom - card.arrow.bottom <= 18,
            `${card.id} arrow must sit in the bottom right corner`,
          );
        }
        if (width >= 1024) {
          assert.equal(layout.cards[0].y, layout.cards[1].y);
          assert.equal(layout.cards[2].y, layout.cards[3].y);
          assert.ok(
            Math.abs(layout.cards[4].width - layout.cards[0].width) < 1,
          );
          assert.ok(
            Math.abs(
              layout.cards[4].x + layout.cards[4].width / 2 - width / 2,
            ) < 1,
            "Fifth poster is centered without stretching",
          );
        } else
          for (let i = 1; i < 5; i++)
            assert.ok(layout.cards[i].y > layout.cards[i - 1].y);
        assert.ok(
          layout.controlSizes.every(
            (control) => control.height >= 44 && control.width >= 44,
          ),
        );
        if ([320, 390, 768, 1440, 1920].includes(width)) {
          await page.screenshot({
            path: `${output}/growth-${width}.jpg`,
            type: "jpeg",
            quality: 85,
            fullPage: true,
          });
          await page.locator("[data-growth-grid]").screenshot({
            path: `${output}/workstreams-${width}.jpg`,
            type: "jpeg",
            quality: 88,
          });
        }
      }
      const home = await ctx.newPage();
      try {
        await home.goto(base + "/");
        for (const width of [1440, 390]) {
          await page.setViewportSize({ width, height: 900 });
          await home.setViewportSize({ width, height: 900 });
          const metrics = (section) => {
            const heading = getComputedStyle(section.querySelector("h2"));
            const inner = getComputedStyle(section.children[1]);
            return {
              background: getComputedStyle(section).backgroundColor,
              headingSize: heading.fontSize,
              headingLineHeight: heading.lineHeight,
              innerPaddingTop: inner.paddingTop,
              innerPaddingBottom: inner.paddingBottom,
            };
          };
          assert.deepEqual(
            await page
              .locator('[data-editorial-faq="growth"]')
              .evaluate(metrics),
            await home.locator('[data-editorial-faq="home"]').evaluate(metrics),
            `Growth FAQ must reuse the homepage surface, type and spacing at ${width}`,
          );
        }
      } finally {
        await home.close();
      }
    },
  );
  await check(
    "Six responsive artwork sources, high-priority hero and no duplicate image candidate downloads",
    async () => {
      await page.setViewportSize({ width: 390, height: 844 });
      await visit(page);
      await decodeAll(page);
      const images = await page
        .locator("main picture img")
        .evaluateAll((nodes) =>
          nodes.map((image) => ({
            src: image.getAttribute("src"),
            currentSrc: image.currentSrc,
            width: image.width,
            height: image.height,
            naturalWidth: image.naturalWidth,
            loading: image.loading,
            priority: image.fetchPriority,
            alt: image.alt,
          })),
        );
      report.images = images;
      assert.equal(images.length, 6);
      assert.ok(
        images.every(
          (image) =>
            image.naturalWidth > 0 &&
            image.alt.length > 25 &&
            image.currentSrc.endsWith(".webp"),
        ),
      );
      assert.equal(images[0].priority, "high");
      assert.equal(images[0].loading, "eager");
      assert.ok(images.slice(1).every((image) => image.loading === "lazy"));
      const requests = await page.evaluate(() =>
        performance
          .getEntriesByType("resource")
          .filter((item) => item.name.includes("/images/growth-engine/"))
          .map((item) => new URL(item.name).pathname),
      );
      for (const asset of Object.values(art)) {
        const variants = [asset.src, ...asset.variants.map((item) => item.src)];
        assert.equal(
          requests.filter((item) => variants.includes(item)).length,
          1,
          asset.src,
        );
        for (const file of variants)
          assert.equal((await fetch(base + file)).status, 200, file);
      }
    },
  );
  await check(
    "WCAG A/AA axe scans for closed, expanded and mobile diagnostic/FAQ states",
    async () => {
      for (const width of [1440, 390]) {
        await page.setViewportSize({ width, height: 900 });
        await visit(page);
        await page.locator("#search-foundations-details summary").click();
        await page
          .locator("summary")
          .filter({
            hasText: "See sample findings and how the work is delivered",
          })
          .click();
        const result = await new AxeBuilder({ page })
          .include(root)
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
          .analyze();
        assert.deepEqual(
          result.violations.map((item) => ({
            id: item.id,
            nodes: item.nodes.map((n) => n.target),
          })),
          [],
          `${width}`,
        );
      }
    },
  );
  await check(
    "Private consented diagnostic/workstream analytics; no click reported as a lead",
    async () => {
      await visit(page, "?utm_term=private%40example.test");
      await page.evaluate(() => {
        window.__growthEvents = [];
        window.gtag = (...args) => window.__growthEvents.push(args);
        window.hamidGoogleAnalyticsAllowed = false;
      });
      await page
        .getByRole("radio", { name: options[1].label, exact: true })
        .check();
      assert.deepEqual(await page.evaluate(() => window.__growthEvents), []);
      await page
        .locator("#search-foundations-details summary")
        .evaluate((node) => {
          node.click();
          window.hamidGoogleAnalyticsAllowed = true;
        });
      await page.evaluate(
        () =>
          new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(resolve)),
          ),
      );
      assert.equal(
        await page.evaluate(
          () =>
            window.__growthEvents.filter(
              (item) => item[1] === "growth_engine_workstream_expand",
            ).length,
        ),
        0,
        "An interaction before consent must not be tracked by a delayed native toggle event after consent changes",
      );
      await page
        .getByRole("radio", { name: options[2].label, exact: true })
        .check();
      await page.locator("#answer-readiness-details summary").click();
      await page
        .getByRole("region", { name: "Suggested starting point", exact: true })
        .getByRole("link", { name: "Explore Conversion Paths" })
        .click();
      const events = await page.evaluate(() => window.__growthEvents);
      assert.equal(
        events.filter((item) => item[1] === "growth_engine_diagnostic_select")
          .length,
        1,
        "One diagnostic selection event per consented choice",
      );
      assert.equal(
        events.filter((item) => item[1] === "growth_engine_diagnostic_action")
          .length,
        1,
        "One diagnostic action event per consented link click",
      );
      assert.equal(
        events.filter((item) => item[1] === "growth_engine_workstream_expand")
          .length,
        1,
        "One workstream expansion event per consented activation",
      );
      assert.ok(!JSON.stringify(events).includes("private@example.test"));
      assert.ok(!events.some((item) => item[1] === "generate_lead"));
      await page.locator('[data-editorial-faq="growth"] button').nth(1).click();
      for (const href of ["/labs/", "/work/bridal-house/"]) {
        const link = page.locator(`main a[href="${href}"]`).first();
        await link.evaluate((node) =>
          node.addEventListener("click", (event) => event.preventDefault(), {
            once: true,
          }),
        );
        await link.click();
      }
      const later = await page.evaluate(() => window.__growthEvents);
      assert.equal(
        later.filter((item) => item[1] === "growth_engine_faq_interaction")
          .length,
        1,
        "One FAQ interaction event per consented activation",
      );
      assert.equal(
        later.filter(
          (item) =>
            item[1] === "growth_engine_resource_click" &&
            item[2].destination === "/labs/",
        ).length,
        1,
        "One resource event per consented link click",
      );
      assert.equal(
        later.filter(
          (item) =>
            item[1] === "project_open" &&
            item[2].entry_section === "growth_evidence",
        ).length,
        1,
        "One project event per consented link click",
      );
      assert.ok(!later.some((item) => item[1] === "generate_lead"));
      await page.evaluate(() => {
        window.hamidGoogleAnalyticsAllowed = false;
      });
    },
  );
  await check(
    "No-JavaScript service scopes, buyer scenarios and full FAQ content",
    async () => {
      const nojs = await browser.newContext({
        javaScriptEnabled: false,
        viewport: { width: 390, height: 844 },
      });
      const staticPage = await nojs.newPage();
      await staticPage.goto(base + "/growth/");
      assert.ok(await staticPage.locator("main h1").isVisible());
      await staticPage.locator("#search-foundations-details summary").click();
      assert.ok(
        await staticPage
          .getByText(workstreams[0].output, { exact: true })
          .first()
          .isVisible(),
      );
      await staticPage
        .locator("summary")
        .filter({ hasText: "See a buyer journey in practice" })
        .click();
      await staticPage
        .getByRole("radio", { name: "Implementing a roadmap" })
        .check();
      assert.ok(await staticPage.locator("#journey-agency").isVisible());
      assert.equal(
        await staticPage
          .locator('[data-editorial-faq="growth"] [role="region"]:visible')
          .count(),
        8,
      );
      assert.equal(
        await staticPage.locator("#growth-diagnostic input:visible").count(),
        0,
      );
      await nojs.close();
    },
  );
  await check(
    "Reduced-motion touch interaction and original mobile navigation",
    async () => {
      const touch = await context({
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
      });
      const mobile = await touch.newPage();
      await visit(mobile);
      await mobile
        .getByRole("radio", { name: options[4].label, exact: true })
        .tap();
      assert.equal(
        await mobile.locator("#growth-recommendation h3").innerText(),
        options[4].recommendation,
      );
      await mobile
        .getByRole("button", { name: "Open navigation", exact: true })
        .tap();
      assert.equal(await mobile.locator("dialog[open]").count(), 1);
      await mobile
        .getByRole("button", { name: "Close navigation", exact: true })
        .tap();
      assert.equal(
        await mobile
          .locator("main h1")
          .evaluate((node) => getComputedStyle(node).animationName),
        "none",
      );
      await touch.close();
    },
  );
  await check("No client runtime exceptions", async () =>
    assert.deepEqual(report.runtimeErrors, []),
  );
} finally {
  await ctx.close();
  await browser.close();
  report.passed = report.checks.every((item) => item.passed);
  await writeFile(
    `${output}/report.json`,
    JSON.stringify(report, null, 2) + "\n",
  );
}
if (!report.passed) process.exitCode = 1;
