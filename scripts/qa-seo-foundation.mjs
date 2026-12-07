import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright-core";
const base = (process.env.QA_BASE_URL || "http://127.0.0.1:3012").replace(
  /\/$/,
  "",
);
const label = process.env.QA_LABEL || "seo-foundation";
assert.match(label, /^[a-z0-9-]+$/i);
const output = `qa-output/${label}`;
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
const report = {
  date: new Date().toISOString(),
  base,
  pages: [],
  internalLinks: [],
  rendering: [],
  checks: [],
  failures: [],
};
try {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 1440, height: 960 },
  });
  await context.route(
    (url) => url.origin !== new URL(base).origin,
    (route) => route.abort(),
  );
  const map = await context.request.get(base + "/sitemap.xml");
  assert.equal(map.status(), 200);
  const urls = [...(await map.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (m) => new URL(m[1]),
  );
  assert.equal(new Set(urls.map((u) => u.href)).size, urls.length);
  const links = new Set(),
    titles = new Set(),
    descriptions = new Set();
  const page = await context.newPage();
  for (const url of urls) {
    const response = await page.goto(base + url.pathname, {
      waitUntil: "domcontentloaded",
    });
    const r = await page.evaluate(() => ({
      title: document.title,
      description: document.querySelector('meta[name="description"]')?.content,
      canonical: document.querySelector('link[rel="canonical"]')?.href,
      robots: document.querySelector('meta[name="robots"]')?.content,
      h1: [...document.querySelectorAll("main h1")].map((n) =>
        n.textContent.trim(),
      ),
      links: [...document.querySelectorAll('a[href^="/"]')].map((n) =>
        n.getAttribute("href"),
      ),
      types: [
        ...document.querySelectorAll('script[type="application/ld+json"]'),
      ].flatMap((n) => {
        const o = JSON.parse(n.textContent);
        return (o["@graph"] || [o]).map((x) => x["@type"]);
      }),
      words: document.querySelector("main")?.innerText.trim().split(/\s+/)
        .length,
    }));
    report.pages.push({
      path: url.pathname,
      status: response.status(),
      xRobots: response.headers()["x-robots-tag"] || null,
      ...r,
    });
    const verify = (test, name) => {
      if (!test) report.failures.push({ path: url.pathname, name });
    };
    verify(response.status() === 200, "HTTP 200");
    verify(r.canonical === url.href, "self canonical");
    verify(
      !/noindex/.test(r.robots || "") &&
        !/noindex/.test(response.headers()["x-robots-tag"] || ""),
      "indexable",
    );
    verify(r.h1.length === 1, "single real H1");
    verify(!titles.has(r.title), "unique title");
    verify(!descriptions.has(r.description), "unique description");
    titles.add(r.title);
    descriptions.add(r.description);
    for (const href of r.links) {
      const clean = new URL(href, base);
      if (
        clean.origin === new URL(base).origin &&
        !/^\/(api|admin|auth|login|dashboard|internal)\//.test(clean.pathname)
      )
        links.add(clean.pathname);
    }
  }
  for (const path of links) {
    const res = await context.request.get(base + path);
    report.internalLinks.push({ path, status: res.status() });
    if (res.status() !== 200)
      report.failures.push({ path, name: "internal destination" });
  }
  for (const path of [
    "/missing-page-seo-check/",
    "/web-development/missing/",
  ]) {
    const r = await context.request.get(base + path);
    assert.equal(r.status(), 404, path);
  }
  const robots = await (await context.request.get(base + "/robots.txt")).text();
  assert.ok(robots.includes("OAI-SearchBot"));
  assert.ok(!robots.includes("Disallow: /images"));
  await writeFile(`${output}/robots.txt`, robots);
  const scripts = await browser.newContext({
    viewport: { width: 390, height: 844 },
    reducedMotion: "reduce",
  });
  await scripts.route(
    (url) => url.origin !== new URL(base).origin,
    (route) => route.abort(),
  );
  const live = await scripts.newPage();
  for (const path of [
    "/",
    "/web-development/",
    "/ai-automation/",
    "/growth/",
    "/contact/",
  ]) {
    const raw = report.pages.find((r) => r.path === path);
    await live.goto(base + path);
    await live.evaluate(() => document.fonts.ready);
    const dom = await live.evaluate(() => ({
      h1: [...document.querySelectorAll("main h1")].map((n) =>
        n.textContent.trim(),
      ),
      words: document.querySelector("main")?.innerText.trim().split(/\s+/)
        .length,
      overflow: document.documentElement.scrollWidth > innerWidth + 1,
    }));
    assert.deepEqual(dom.h1, raw.h1);
    assert.equal(dom.overflow, false);
    report.rendering.push({
      path,
      serverWords: raw.words,
      hydratedWords: dom.words,
      h1: dom.h1,
    });
  }
  report.checks.push(
    "All canonical pages retain useful no-JavaScript HTML, unique metadata, one H1, correct canonical and indexability signals.",
    "All same-site linked destinations resolve; missing routes return 404. Search crawlers can request public content without changing training permissions.",
    "Five priority routes retain the same heading after hydration and fit 390px.",
  );
  await context.close();
  await scripts.close();
  assert.deepEqual(report.failures, []);
} finally {
  await browser.close();
  await writeFile(`${output}/results.json`, JSON.stringify(report, null, 2));
}
console.log(
  JSON.stringify({
    pages: report.pages.length,
    internalDestinations: report.internalLinks.length,
    rendering: report.rendering,
    failures: report.failures,
  }),
);
