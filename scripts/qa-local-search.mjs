import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";
import ts from "typescript";

const base = (process.env.QA_BASE_URL || "http://127.0.0.1:3013").replace(
  /\/$/,
  "",
);
const output = "qa-output/local-search";
const services = JSON.parse(await readFile("data/services.json", "utf8"));
const markets = JSON.parse(await readFile("data/service-markets.json", "utf8"));
const report = { services: [], checks: [], runtimeErrors: [] };
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
try {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 960 },
    reducedMotion: "reduce",
  });
  await context.route(
    (url) => url.origin !== new URL(base).origin,
    (route) => route.abort(),
  );
  await context.addInitScript(() =>
    sessionStorage.setItem("hamid-origin-v1", "seen"),
  );
  const page = await context.newPage();
  page.on("pageerror", (e) => report.runtimeErrors.push(e.message));
  for (const service of services) {
    const response = await page.goto(base + `/${service.slug}/`);
    assert.equal(response.status(), 200);
    assert.equal(await page.title(), service.title);
    await page.evaluate(() => document.fonts.ready);
    assert.equal(
      await page
        .locator(
          'link[rel="preload"][as="font"][href="/fonts/manrope-latin-wght-normal.woff2"]',
        )
        .count(),
      1,
      "The main font is preloaded once in the document",
    );
    assert.equal(
      await page.evaluate(
        () =>
          performance
            .getEntriesByType("resource")
            .filter(
              (entry) =>
                new URL(entry.name).pathname ===
                "/fonts/manrope-latin-wght-normal.woff2",
            ).length,
      ),
      1,
      "CSS and preload share one main-font request",
    );
    const raw = await response.text();
    assert.ok(raw.includes(markets[service.slug].heading));
    assert.equal(await page.locator(".service-local-context").count(), 1);
    assert.equal(await page.locator(".service-local-context h3").count(), 3);
    const schema = (
      await page.locator('script[type="application/ld+json"]').allTextContents()
    ).flatMap((s) => {
      const o = JSON.parse(s);
      return o["@graph"] || [o];
    });
    const org = schema.find(
      (n) => n["@id"] === "https://itshamid.com/#organization",
    );
    const offered = schema.find((n) => n["@type"] === "Service");
    assert.ok(
      offered.areaServed.some(
        (n) => n["@type"] === "City" && n.name === "Islamabad",
      ),
    );
    assert.equal(org.contactPoint.email, "hamidwork360@gmail.com");
    assert.equal(org.contactPoint.telephone, "+923356709222");
    assert.ok(
      !schema.some((n) =>
        [
          "FAQPage",
          "LocalBusiness",
          "ProfessionalService",
          "AggregateRating",
        ].includes(n["@type"]),
      ),
    );
    assert.ok(!org.address && !org.geo && !org.openingHours);
    for (const width of [320, 360, 390, 430, 768, 1440]) {
      await page.setViewportSize({ width, height: width < 768 ? 844 : 960 });
      await page.locator(".service-local-context").scrollIntoViewIfNeeded();
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
        `${service.slug} ${width}`,
      );
      if (width === 390) {
        const axe = await new AxeBuilder({ page })
          .include(".service-local-context")
          .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
          .analyze();
        assert.deepEqual(
          axe.violations.map((v) => v.id),
          [],
          service.slug,
        );
      }
      if (
        ["web-development", "ai-automation", "growth"].includes(service.slug) &&
        [390, 1440].includes(width)
      )
        await page.screenshot({
          path: `${output}/${service.slug}-${width}.png`,
        });
    }
    report.services.push(service.slug);
    console.log("PASS local service", service.slug);
  }
  await page.goto(base + "/contact/");
  assert.ok(
    (await page.locator(".contact-meeting-note").innerText()).includes(
      "by arrangement",
    ),
  );
  const localSource = ts.transpileModule(
    await readFile("data/web-vitals.ts", "utf8"),
    { compilerOptions: { module: ts.ModuleKind.ESNext } },
  ).outputText;
  const { vitalParameters } = await import(
    `data:text/javascript;base64,${Buffer.from(localSource).toString("base64")}`
  );
  const loc = { origin: base, pathname: "/web-development/" };
  const metric = {
    name: "CLS",
    value: 0.023,
    delta: 0.023,
    rating: "good",
    navigationType: "navigate",
    navigationURL: base + "/contact/?email=private@example.invalid#secret",
  };
  const p = vitalParameters(metric, loc);
  assert.equal(p.value, 23);
  assert.equal(p.metric_value, 0.023);
  assert.equal(p.page_location, base + "/contact/");
  assert.doesNotMatch(JSON.stringify(p), /private|secret|@|\?/);
  for (const change of [
    { value: NaN },
    { value: -1 },
    { delta: Infinity },
    { name: "custom" },
    { rating: "unknown" },
    { navigationURL: "https://other.invalid/" },
    { navigationURL: base + "/labs/automation-architect/studio/" },
    { navigationURL: base + "/api/enquiry/" },
    { navigationURL: "http://[" },
  ])
    assert.equal(vitalParameters({ ...metric, ...change }, loc), null);
  assert.equal(
    vitalParameters(metric, {
      ...loc,
      pathname: "/labs/automation-architect/studio/",
    }),
    null,
    "A previous public observation cannot report after entering the private studio",
  );
  await context.close();

  const analytics = await browser.newContext({
    viewport: { width: 390, height: 844 },
    reducedMotion: "reduce",
  });
  await analytics.route(
    (url) => url.origin !== new URL(base).origin,
    (route) => route.abort(),
  );
  await analytics.addInitScript(() => {
    window.__searchEvents = [];
    window.hamidGoogleAnalyticsAllowed = false;
    window.gtag = (...args) => window.__searchEvents.push(args);
  });
  const tracking = await analytics.newPage();
  tracking.on("pageerror", (e) => report.runtimeErrors.push(e.message));
  await tracking.goto(base + "/contact/?email=private@example.invalid");
  const contactClicks = () =>
    tracking.evaluate(() =>
      window.__searchEvents.filter(
        (a) => a[0] === "event" && a[1] === "contact_click",
      ),
    );
  async function activateLinks() {
    await tracking.evaluate(() => {
      for (const href of [
        "mailto:test@example.invalid?subject=private",
        "tel:+921234567",
      ]) {
        const a = document.createElement("a");
        a.href = href;
        a.innerHTML = "<span>Test contact</span>";
        a.addEventListener("click", (e) => e.preventDefault());
        document.body.append(a);
        a.querySelector("span").click();
        a.remove();
      }
    });
  }
  await activateLinks();
  assert.equal((await contactClicks()).length, 0);
  assert.equal(
    await tracking.evaluate(
      () => window.__searchEvents.filter((a) => a[1] === "web_vital").length,
    ),
    0,
  );
  await tracking.evaluate(() => {
    window.hamidGoogleAnalyticsAllowed = true;
    window.dispatchEvent(new Event("hamid-google-consent"));
  });
  await activateLinks();
  const clicks = await contactClicks();
  assert.deepEqual(
    clicks.map((a) => a[2].method),
    ["email", "phone"],
  );
  assert.doesNotMatch(JSON.stringify(clicks), /test@|private|subject|\+921/);
  await tracking.waitForFunction(
    () =>
      window.__searchEvents.some(
        (a) => a[0] === "event" && a[1] === "web_vital",
      ),
    undefined,
    { timeout: 15000 },
  );
  const vitals = await tracking.evaluate(() =>
    window.__searchEvents.filter((a) => a[1] === "web_vital"),
  );
  assert.ok(vitals.length > 0);
  assert.doesNotMatch(JSON.stringify(vitals), /private|secret|@|\?/);
  await tracking.evaluate(() => {
    window.hamidGoogleAnalyticsAllowed = false;
    window.dispatchEvent(new Event("hamid-google-consent"));
  });
  await activateLinks();
  assert.equal((await contactClicks()).length, 2);
  await tracking.goto("about:blank");
  await analytics.close();
  const canonical = await browser.newContext({ reducedMotion: "reduce" });
  let tagRequests = 0;
  await canonical.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.hostname === "www.googletagmanager.com") {
      tagRequests++;
      return route.fulfill({
        contentType: "text/javascript",
        body: "/* controlled tag transport */",
      });
    }
    if (url.origin !== "https://itshamid.com") return route.abort();
    const response = await route.fetch({
      url: base + url.pathname + url.search,
    });
    return route.fulfill({ response });
  });
  const tagged = await canonical.newPage();
  await tagged.goto(
    "https://itshamid.com/contact/?email=private@example.invalid&utm_source=google&utm_medium=organic&utm_campaign=business-profile",
  );
  assert.equal(tagRequests, 0);
  await tagged.evaluate(() => window.hamidSetGoogleAnalyticsConsent(true));
  await tagged.waitForFunction(() =>
    document.querySelector("#hamid-gtm-container"),
  );
  await tagged.waitForTimeout(100);
  const settings = await tagged.evaluate(() =>
    window.dataLayer.filter((row) => row[0] === "set").map((row) => row[1]),
  );
  assert.equal(settings.length, 1);
  assert.equal(
    settings[0].page_location,
    "https://itshamid.com/contact/?utm_source=google&utm_medium=organic&utm_campaign=business-profile",
  );
  assert.doesNotMatch(JSON.stringify(settings), /private|email=|@/);
  await tagged.evaluate(() => {
    window.hamidSetGoogleAnalyticsConsent(false);
    window.hamidSetGoogleAnalyticsConsent(true);
  });
  assert.equal(await tagged.locator("#hamid-gtm-container").count(), 1);
  assert.equal(tagRequests, 1);
  // Complete in-flight local transport fixtures before disposing API responses.
  await canonical.unrouteAll({ behavior: "wait" });
  await canonical.close();
  report.checks.push(
    "11 unique service contexts, 66 responsive combinations and 11 scoped accessibility scans; factual service area and provider identities; no fabricated local-business or FAQ markup.",
    "Web Vitals parameters reject invalid/private inputs and remove queries/fragments; actual consented native metric events were observed locally. Email/phone actions produce one intent event each after opt-in, with no destination or form data.",
    "Canonical-origin transport fixture confirms that GTM is absent before opt-in, receives a query-cleaned initial location with known GBP campaign values and loads only once across consent changes. No real Google transport is used.",
  );
  assert.deepEqual(report.runtimeErrors, []);
} finally {
  await browser.close();
  await writeFile(`${output}/results.json`, JSON.stringify(report, null, 2));
}
console.log(JSON.stringify(report));
