import assert from "node:assert/strict";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";

const base = process.env.QA_BASE_URL || "http://127.0.0.1:3000";
const output = process.env.QA_TOOLKIT_OUTPUT || "qa-output/article-toolkit";
const route = "/insights/ai-web-design-toolkit/";
const article = JSON.parse(await readFile("data/insights.json", "utf8")).find(
  (item) => item.slug === "ai-web-design-toolkit",
);
const blocks = article.sections.flatMap((section) => section.codeBlocks || []);
const full = blocks.find((block) => block.id === "full-toolkit-prompt");
const report = { route, checks: [], viewports: [] };
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
  executablePath:
    process.env.BROWSER_PATH ||
    (process.platform === "win32"
      ? "C:/Program Files/Google/Chrome/Application/chrome.exe"
      : chromium.executablePath()),
  headless: true,
});

try {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    reducedMotion: "reduce",
    permissions: ["clipboard-read", "clipboard-write"],
  });
  await context.addInitScript(() =>
    sessionStorage.setItem("hamid-origin-v1", "seen"),
  );
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const response = await page.goto(base + route, { waitUntil: "networkidle" });
  assert.equal(response.status(), 200);
  assert.equal(await page.locator("h1").textContent(), article.title);
  assert.equal(
    await page.locator('link[rel="canonical"]').getAttribute("href"),
    "https://itshamid.com" + route,
  );
  const schema = await page
    .locator('script[type="application/ld+json"]')
    .allTextContents();
  assert.ok(
    schema.some((json) => {
      const record = JSON.parse(json);
      return (
        record["@type"] === "BlogPosting" &&
        record.datePublished === article.date
      );
    }),
  );
  const sitemap = await (await fetch(base + "/sitemap.xml")).text();
  assert.ok(sitemap.includes("https://itshamid.com" + route));
  report.checks.push(
    "Canonical article, date, BlogPosting and sitemap are connected.",
  );

  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.evaluate(
      () =>
        new Promise((resolve) => {
          requestAnimationFrame(() => requestAnimationFrame(resolve));
        }),
    );
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    const jump = page.locator(".article-shortcuts .article-feature");
    assert.equal(await jump.getAttribute("href"), "#installation-prompt");
    assert.ok((await jump.boundingBox()).y < 550);
    const highlighted = page.locator(".article-toc .article-feature");
    assert.equal(await highlighted.getAttribute("href"), "#installation-prompt");
    assert.ok(await highlighted.evaluate((a) => {
      const style = getComputedStyle(a);
      const other = getComputedStyle(document.querySelector(".article-toc a:not(.article-feature)"));
      const minSize = window.innerWidth <= 767 ? 16 : 15;
      return parseFloat(other.fontSize) >= minSize && parseFloat(style.fontSize) >= minSize &&
        parseInt(style.fontWeight) >= 700 && other.color !== style.color &&
        other.color === getComputedStyle(document.querySelector(".article-toc h2")).color;
    }));
    await jump.click();
    const copy = page.locator("#installation-prompt button").first();
    await page.waitForFunction(() => {
      const button = document.querySelector("#installation-prompt button");
      const box = button.getBoundingClientRect();
      return box.top > 65 && box.bottom < 520;
    }, null, { timeout: 3000 });
    assert.ok(await copy.isVisible());
    const layout = await page.evaluate(() => ({
      width: window.innerWidth,
      document: document.documentElement.scrollWidth,
      regions: [...document.querySelectorAll(".article-body pre")].map(
        (pre) => ({
          client: pre.clientWidth,
          scroll: pre.scrollWidth,
          height: pre.clientHeight,
          contentHeight: pre.scrollHeight,
        }),
      ),
      buttons: [
        ...document.querySelectorAll(".article-body figure button"),
      ].map((button) => ({
        width: button.getBoundingClientRect().width,
        height: button.getBoundingClientRect().height,
      })),
    }));
    assert.ok(
      layout.document <= width + 1,
      `No document overflow at ${width}px`,
    );
    assert.ok(layout.regions.every((pre) => pre.scroll <= pre.client + 1));
    assert.ok(
      layout.buttons.every(
        (button) => button.width >= 44 && button.height >= 44,
      ),
    );
    const fullRegion = page.locator(`#${full.id} pre`);
    assert.ok(
      await fullRegion.evaluate((pre) => pre.scrollHeight > pre.clientHeight),
    );
    await fullRegion.focus();
    await fullRegion.scrollIntoViewIfNeeded();
    await page.screenshot({ path: `${output}/prompt-${width}.png` });
    report.viewports.push(layout);
  }
  report.checks.push(
    "320/390/768/1440px: no page or code overflow; 44px copy controls and bounded prompt scrolling.",
  );

  await page.setViewportSize({ width: 1440, height: 1000 });
  for (const block of blocks) {
    const figure = page.locator(`[id="${block.id}"]`);
    await figure
      .getByRole("button", { name: `Copy ${block.title}`, exact: true })
      .click();
    const clipboard = await page.evaluate(() => navigator.clipboard.readText());
    // The Windows clipboard canonicalizes newlines to CRLF.
    assert.equal(clipboard.replaceAll("\r\n", "\n"), block.code);
    assert.equal(
      await figure.getByRole("status").textContent(),
      "Complete text copied.",
    );
  }
  report.checks.push(
    `All ${blocks.length} controls copied their complete source text through the browser clipboard.`,
  );

  const region = page.locator(`#${full.id} pre`);
  await region.evaluate((pre) => {
    pre.scrollTop = 0;
  });
  await region.scrollIntoViewIfNeeded();
  await region.hover();
  const before = await page.evaluate(() => window.scrollY);
  await page.mouse.wheel(0, 380);
  await page.waitForFunction(
    () => document.querySelector("#full-toolkit-prompt pre").scrollTop > 0,
  );
  assert.ok(Math.abs((await page.evaluate(() => window.scrollY)) - before) < 3);
  await region.evaluate((pre) => {
    pre.scrollTop = pre.scrollHeight;
  });
  await page.mouse.wheel(0, 380);
  await page.waitForTimeout(200);
  assert.ok(Math.abs((await page.evaluate(() => window.scrollY)) - before) < 3);
  await region.evaluate((pre) => {
    pre.scrollTop = 0;
  });
  await region.focus();
  await page.keyboard.press("PageDown");
  await page.waitForFunction(
    () => document.querySelector("#full-toolkit-prompt pre").scrollTop > 0,
  );
  report.checks.push(
    "Wheel and keyboard scroll inside the prompt; reaching its edge does not move the page.",
  );

  await page.evaluate(() => {
    Object.defineProperty(navigator.clipboard, "writeText", {
      configurable: true,
      value: async () => {
        throw new DOMException("Permission denied", "NotAllowedError");
      },
    });
  });
  const fullFigure = page.locator(`#${full.id}`);
  await fullFigure
    .getByRole("button", { name: `Copy ${full.title}`, exact: true })
    .focus();
  await page.keyboard.press("Enter");
  await page.waitForFunction(() =>
    document.activeElement?.matches("#full-toolkit-prompt pre"),
  );
  assert.equal(
    await page.evaluate(() => window.getSelection().toString()),
    full.code,
  );
  assert.match(
    await fullFigure.getByRole("status").textContent(),
    /Text selected/,
  );
  report.checks.push(
    "Clipboard denial selects the entire prompt and announces manual-copy instructions; no false success.",
  );

  await page.setViewportSize({ width: 390, height: 844 });
  const accessibility = await new AxeBuilder({ page })
    .include("main")
    .analyze();
  assert.deepEqual(accessibility.violations, []);
  assert.deepEqual(errors, []);
  report.checks.push(
    "Article main content has no axe violations or browser page errors.",
  );
  const noJs = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  const staticPage = await noJs.newPage();
  await staticPage.goto(base + route);
  assert.equal(
    await staticPage.locator(`#${full.id} code`).textContent(),
    full.code,
  );
  assert.ok(
    (await staticPage.locator(".article-body").innerText()).includes(
      "The part that matters most",
    ),
  );
  for (const link of await page
    .locator('.article-body a[href^="https://"]')
    .all()) {
    assert.equal(await link.getAttribute("target"), "_blank");
    assert.match(await link.getAttribute("rel"), /noopener/);
  }
  report.checks.push(
    "Full article and prompt remain in JavaScript-disabled HTML; external resources open safely in new tabs.",
  );
  await noJs.close();
  await context.close();
  report.passed = true;
} finally {
  await browser.close();
  await writeFile(
    `${output}/report.json`,
    JSON.stringify(report, null, 2) + "\n",
  );
}
console.log(
  JSON.stringify(
    {
      route,
      checks: report.checks,
      widths: report.viewports.map((v) => v.width),
      passed: report.passed,
    },
    null,
    2,
  ),
);
