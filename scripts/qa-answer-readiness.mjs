import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";

const base = (process.env.QA_BASE_URL || "http://127.0.0.1:3014").replace(
  /\/$/,
  "",
);
const output = "qa-output/answer-readiness";
const report = {
  base,
  date: new Date().toISOString(),
  pages: [],
  fragments: [],
  responsive: [],
  checks: [],
  failures: [],
  runtimeErrors: [],
};
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
  executablePath:
    process.env.BROWSER_PATH ||
    (process.platform === "win32"
      ? "C:/Program Files/Google/Chrome/Application/chrome.exe"
      : chromium.executablePath()),
});
try {
  const context = await browser.newContext({ javaScriptEnabled: false });
  await context.route(
    (url) => url.origin !== new URL(base).origin,
    (route) => route.abort(),
  );
  const sitemap = await context.request.get(`${base}/sitemap.xml`);
  assert.equal(sitemap.status(), 200);
  const urls = [...(await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (match) => new URL(match[1]),
  );
  const origin = urls[0].origin;
  const pages = new Map(),
    links = new Map();
  const page = await context.newPage();
  for (const url of urls) {
    const response = await page.goto(base + url.pathname, {
      waitUntil: "domcontentloaded",
    });
    assert.equal(response.status(), 200, url.pathname);
    const content = await page.evaluate(() => ({
      ids: [...document.querySelectorAll("[id]")].map((n) => n.id),
      links: [...document.querySelectorAll("a[href]")].map((n) =>
        n.getAttribute("href"),
      ),
      schema: [
        ...document.querySelectorAll('script[type="application/ld+json"]'),
      ].flatMap((n) => {
        const x = JSON.parse(n.textContent);
        return x["@graph"] || [x];
      }),
      headings: [...document.querySelectorAll("main h2[id], main h3[id]")].map(
        (n) => n.id,
      ),
      breadcrumbs: !!document.querySelector('[aria-label="Breadcrumb"]'),
    }));
    pages.set(url.pathname, content);
    const record = {
      path: url.pathname,
      headingsWithIds: content.headings.length,
    };
    report.pages.push(record);
    assert.equal(
      new Set(content.ids).size,
      content.ids.length,
      `Unique IDs: ${url.pathname}`,
    );
    const definitions = content.schema.filter((n) => n["@id"]);
    assert.equal(
      new Set(definitions.map((n) => n["@id"])).size,
      definitions.length,
      `Unique schema IDs: ${url.pathname}`,
    );
    const webpage = content.schema.find(
      (n) => n["@id"] === `${url.href}#webpage`,
    );
    assert.ok(webpage?.about?.["@id"], `WebPage about: ${url.pathname}`);
    assert.ok(
      definitions.some((n) => n["@id"] === webpage.about["@id"]),
      `Resolved about node: ${url.pathname}`,
    );
    if (content.breadcrumbs) {
      const breadcrumb = content.schema.find(
        (n) => n["@type"] === "BreadcrumbList",
      );
      assert.equal(
        breadcrumb?.["@id"],
        `${url.href}#breadcrumb`,
        `Breadcrumb identity: ${url.pathname}`,
      );
      assert.equal(
        webpage.breadcrumb?.["@id"],
        breadcrumb["@id"],
        `Breadcrumb relationship: ${url.pathname}`,
      );
      assert.equal(
        breadcrumb.itemListElement.at(-1).item,
        url.href,
        `Breadcrumb canonical: ${url.pathname}`,
      );
    } else
      assert.equal(
        webpage.breadcrumb,
        undefined,
        `No dangling breadcrumb: ${url.pathname}`,
      );
    for (const href of content.links) {
      const destination = new URL(href, base + url.pathname);
      if (
        ![origin, new URL(base).origin].includes(destination.origin) ||
        !destination.hash
      )
        continue;
      const key = destination.pathname + destination.hash;
      if (!links.has(key))
        links.set(key, {
          path: destination.pathname,
          id: decodeURIComponent(destination.hash.slice(1)),
          from: url.pathname,
        });
    }
  }
  for (const [key, link] of links) {
    let target = pages.get(link.path);
    if (!target) {
      const response = await page.goto(base + link.path, {
        waitUntil: "domcontentloaded",
      });
      assert.equal(response.status(), 200, `Fragment destination: ${key}`);
      target = {
        ids: await page
          .locator("[id]")
          .evaluateAll((nodes) => nodes.map((n) => n.id)),
      };
    }
    const found = target.ids.includes(link.id);
    report.fragments.push({ ...link, found });
    if (!found)
      report.failures.push(`Missing fragment ${key}, linked from ${link.from}`);
  }
  const markets = JSON.parse(
    await readFile("data/service-markets.json", "utf8"),
  );
  for (const [slug, market] of Object.entries(markets)) {
    const target = pages.get(`/${slug}/`);
    for (const id of [
      "service-market-title",
      "quote-factors",
      ...market.questions.map((q) => q.id),
    ])
      assert.ok(target.headings.includes(id), `${slug}: stable answer ${id}`);
  }
  await context.close();

  const enhanced = await browser.newContext({
    reducedMotion: "reduce",
    viewport: { width: 390, height: 844 },
  });
  await enhanced.route(
    (url) => url.origin !== new URL(base).origin,
    (route) => route.abort(),
  );
  await enhanced.addInitScript(() =>
    sessionStorage.setItem("hamid-origin-v1", "seen"),
  );
  const live = await enhanced.newPage();
  live.on("pageerror", (error) => report.runtimeErrors.push(error.message));
  const widths = [320, 360, 375, 390, 414, 430, 768, 1440];
  for (const path of [
    "/web-development/",
    "/ai-automation/",
    "/answers/",
    "/about/",
  ]) {
    await live.goto(base + path, { waitUntil: "networkidle" });
    await live.evaluate(() => document.fonts.ready);
    for (const width of widths) {
      await live.setViewportSize({ width, height: 960 });
      // Let responsive observers and browser layout settle before measuring.
      await live.evaluate(
        () =>
          new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(resolve)),
          ),
      );
      const layout = await live.evaluate(() => ({
        viewport: innerWidth,
        width: document.documentElement.scrollWidth,
        outside: [...document.querySelectorAll("body *")]
          .filter((node) => {
            const rect = node.getBoundingClientRect();
            return rect.width && rect.right > innerWidth + 1;
          })
          .slice(0, 15)
          .map((node) => ({
            tag: node.tagName,
            id: node.id,
            className: node.getAttribute("class"),
            right: node.getBoundingClientRect().right,
            width: node.getBoundingClientRect().width,
            text: node.textContent?.trim().slice(0, 80),
          })),
      }));
      if (layout.width > width + 1) {
        await live.screenshot({
          path: `${output}/${path.split("/")[1]}-${width}-overflow.png`,
        });
        await writeFile(
          `${output}/overflow.json`,
          JSON.stringify({ path, ...layout }, null, 2),
        );
      }
      assert.ok(
        layout.width <= width + 1,
        `${path}: page overflow at ${width}px: ${JSON.stringify(layout)}`,
      );
      report.responsive.push({ path, width, overflow: false });
    }
    const a11y = await new AxeBuilder({ page: live })
      .include("main")
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    assert.deepEqual(
      a11y.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        nodes: v.nodes.length,
      })),
      [],
      `${path}: scoped Axe`,
    );
    if (path === "/web-development/" || path === "/ai-automation/") {
      await live.setViewportSize({ width: 390, height: 844 });
      await live.locator('a[href="#compare-approaches"]').click();
      assert.ok(
        await live.locator("#compare-approaches").evaluate((n) => {
          const r = n.getBoundingClientRect();
          return r.top >= 75 && r.top < innerHeight;
        }),
        `${path}: direct link clears header`,
      );
      const region = live.locator(".service-buyer-guide .comparison-table");
      await region.press("ArrowRight");
      await live.waitForFunction(
        () => {
          const region = document.querySelector(
            ".service-buyer-guide .comparison-table",
          );
          return (
            region &&
            (region.scrollWidth <= region.clientWidth || region.scrollLeft > 0)
          );
        },
        undefined,
        { timeout: 3000 },
      );
      assert.ok(
        await region.evaluate(
          (n) => n.scrollWidth <= n.clientWidth || n.scrollLeft > 0,
        ),
        `${path}: table keyboard scroll`,
      );
      await region.evaluate((node) => {
        node.scrollLeft = 0;
      });
      await region.screenshot({
        path: `${output}/${path.split("/")[1]}-390-table.png`,
      });
      await live.setViewportSize({ width: 1440, height: 960 });
      await live.locator("#buyer-questions").scrollIntoViewIfNeeded();
      await live.screenshot({
        path: `${output}/${path.split("/")[1]}-desktop-answers.png`,
      });
    }
  }
  await live.goto(base + "/answers/#automation-failure", {
    waitUntil: "networkidle",
  });
  const target = live.locator("#automation-failure");
  await target.getByRole("button").waitFor();
  assert.equal(
    await target.getByRole("button").getAttribute("aria-expanded"),
    "true",
    "Deep-linked answer opens after hydration",
  );
  assert.ok(
    await target
      .innerText()
      .then((t) => t.includes("A failed or uncertain step")),
  );
  await enhanced.close();
  report.checks.push(
    "All canonical HTML has resolved WebPage about/breadcrumb relationships and unique IDs.",
    "All linked same-site fragments exist in initial HTML, including 22 stable local buyer answers.",
    "Four changed routes fit eight viewport widths; four scoped Axe scans pass.",
    "Both new tables support keyboard scrolling; direct links clear the header and linked FAQ answers open after hydration.",
  );
  assert.deepEqual(report.failures, []);
  assert.deepEqual(report.runtimeErrors, []);
} catch (error) {
  report.failures.push(error.stack);
  throw error;
} finally {
  await browser.close();
  await writeFile(`${output}/results.json`, JSON.stringify(report, null, 2));
  console.log(
    JSON.stringify({
      pages: report.pages.length,
      fragments: report.fragments.length,
      responsive: report.responsive.length,
      checks: report.checks,
      failures: report.failures,
      runtimeErrors: report.runtimeErrors,
    }),
  );
}
