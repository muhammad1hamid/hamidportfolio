import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";

const base = new URL(process.env.QA_BASE_URL || "http://127.0.0.1:3026").origin;
const canonical = "https://itshamid.com";
const output = "qa-output/audit-priorities";
const report = {
  base,
  checkedAt: new Date().toISOString(),
  checks: [],
  layouts: [],
  consent: [],
  errors: [],
};
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
  executablePath:
    process.env.BROWSER_PATH ||
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
  args: [
    "--disable-background-networking",
    "--disable-component-update",
    "--disable-sync",
  ],
});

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

async function session(width, consent = false) {
  const context = await browser.newContext({
    viewport: { width, height: 844 },
    reducedMotion: "reduce",
  });
  const external = [];
  await context.addInitScript(
    ({ consent }) => {
      sessionStorage.setItem("hamid-origin-v1", "seen");
      if (consent)
        localStorage.setItem(
          "hamid-analytics-preferences",
          JSON.stringify({ google: false, clarity: false }),
        );
    },
    { consent },
  );
  await context.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.origin === canonical) {
      const response = await fetch(base + url.pathname + url.search);
      return route.fulfill({
        status: response.status,
        contentType: response.headers.get("content-type") || undefined,
        body: Buffer.from(await response.arrayBuffer()),
      });
    }
    external.push(url.origin + url.pathname);
    return route.abort();
  });
  const page = await context.newPage();
  page.on("pageerror", (error) => report.errors.push(error.message));
  return { context, page, external };
}

try {
  await check(
    "Branded consent at 320, 390 and 1440px, equal-size choices and no pre-consent analytics",
    async () => {
      for (const width of [320, 390, 1440]) {
        const { context, page, external } = await session(width);
        try {
          await page.goto(canonical + "/growth/");
          const panel = page.locator("#analytics-choice");
          await panel.waitFor();
          await page.evaluate(() => document.fonts.ready);
          const box = await panel.boundingBox();
          assert.ok(
            box.height <= 250,
            `${width}px initial panel is ${box.height}px high`,
          );
          const decline = await panel
            .getByRole("button", { name: "Decline", exact: true })
            .boundingBox();
          const allow = await panel
            .getByRole("button", { name: "Allow analytics", exact: true })
            .boundingBox();
          assert.ok(decline.height >= 44 && allow.height >= 44);
          assert.ok(Math.abs(decline.width - allow.width) <= 1);
          assert.equal(
            external.some((url) =>
              /googletagmanager|clarity\.ms|google-analytics/.test(url),
            ),
            false,
          );
          const customize = panel.getByRole("button", {
            name: "Customize",
            exact: true,
          });
          const details = panel.locator("summary");
          await details.focus();
          await page.keyboard.press("Enter");
          assert.equal(await panel.locator("details").getAttribute("open"), "");
          assert.ok(
            await panel
              .getByRole("link", { name: "Google privacy" })
              .isVisible(),
          );
          await page.keyboard.press("Enter");
          await customize.click();
          await page.waitForFunction(
            () => document.activeElement?.type === "checkbox",
          );
          assert.equal(
            await panel
              .getByRole("checkbox", { name: "Google Analytics", exact: true })
              .isChecked(),
            false,
          );
          assert.equal(
            await panel
              .getByRole("checkbox", { name: "Microsoft Clarity", exact: true })
              .isChecked(),
            false,
          );
          await page.keyboard.press("Escape");
          await page.waitForFunction(
            () => document.activeElement?.textContent.trim() === "Customize",
          );
          const axe = await new AxeBuilder({ page })
            .include("#analytics-choice")
            .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
            .analyze();
          assert.deepEqual(
            axe.violations.map(({ id }) => id),
            [],
          );
          await page.screenshot({
            path: `${output}/growth-first-visit-${width}.png`,
          });
          report.consent.push({
            width,
            height: box.height,
            equallySizedChoices: true,
            axeViolations: 0,
          });
        } finally {
          await context.close();
        }
      }
    },
  );

  await check(
    "Choice persistence, independent tools, withdrawal and keyboard focus",
    async () => {
      const { context, page } = await session(390);
      try {
        await page.goto(canonical + "/");
        const panel = page.locator("#analytics-choice");
        await page.locator(".hero-primary").waitFor();
        assert.equal(await panel.isVisible(), false);
        assert.equal(await page.evaluate(() => window.hamidGoogleAnalyticsAllowed), false);
        await page.evaluate(() => window.scrollTo({ top: 150, behavior: "instant" }));
        await panel.waitFor({ state: "visible" });
        await panel
          .getByRole("button", { name: "Customize", exact: true })
          .click();
        await panel
          .getByRole("checkbox", { name: "Google Analytics", exact: true })
          .check();
        await panel.getByRole("button", { name: "Save choices" }).click();
        await page.waitForFunction(
          () => window.hamidGoogleAnalyticsAllowed === true,
        );
        assert.deepEqual(
          await page.evaluate(() =>
            JSON.parse(localStorage.getItem("hamid-analytics-preferences")),
          ),
          { google: true, clarity: false },
        );
        await page.reload();
        await page
          .getByRole("button", { name: "Analytics settings", exact: true })
          .waitFor();
        assert.equal(await panel.isVisible(), false);
        await page
          .getByRole("button", { name: "Analytics settings", exact: true })
          .click();
        const google = panel.getByRole("checkbox", {
          name: "Google Analytics",
          exact: true,
        });
        assert.ok(await google.isChecked());
        await google.uncheck();
        await panel.getByRole("button", { name: "Save choices" }).click();
        await page.waitForFunction(
          () => window.hamidGoogleAnalyticsAllowed === false,
        );
        await page.waitForFunction(
          () =>
            document.activeElement?.textContent.trim() === "Analytics settings",
        );
        await page.reload();
        await page
          .getByRole("button", { name: "Analytics settings", exact: true })
          .waitFor();
        assert.equal(await panel.isVisible(), false);
      } finally {
        await context.close();
      }
    },
  );

  await check(
    "Agency action identifies its real channel before the visitor activates it",
    async () => {
      const { context, page } = await session(390, true);
      try {
        await page.goto(canonical + "/for-agencies/");
        const hero = page.locator(
          'a[data-agency-placement="hero"][data-agency-destination="enquiry"]',
        );
        const hasForm = await page
          .getByRole("form", { name: "Agency enquiry" })
          .count();
        assert.match(await hero.innerText(), hasForm ? /brief/i : /WhatsApp/);
        await hero.click();
        await page.waitForURL("**/#agency-enquiry");
        if (!hasForm) {
          assert.ok(
            await page
              .getByRole("heading", { name: "Start your brief on WhatsApp" })
              .isVisible(),
          );
          const target = new URL(
            await page
              .getByRole("link", {
                name: "Open WhatsApp for your agency project",
              })
              .getAttribute("href"),
          );
          assert.equal(target.origin, "https://wa.me");
          assert.match(
            target.searchParams.get("text"),
            /white-label agency project/,
          );
        }
      } finally {
        await context.close();
      }
    },
  );

  await check(
    "Growth copy is self-contained and workstream outputs are no longer repeated",
    async () => {
      const { context, page } = await session(390, true);
      try {
        await page.goto(canonical + "/growth/");
        const opening = await page.locator(".growth-hero-copy").innerText();
        for (const term of ["Hamid", "Pakistan", "Islamabad", "SEO", "enquiry"])
          assert.ok(opening.includes(term), term);
        const count = await page.locator("main").evaluate((main) => {
          const clone = main.cloneNode(true);
          clone
            .querySelectorAll("script, style")
            .forEach((node) => node.remove());
          return (
            clone.textContent.split(
              "Prioritized findings with affected URLs, proposed fixes and a check for each shipped change.",
            ).length - 1
          );
        });
        assert.equal(count, 1);
        for (const id of [
          "deliverables",
          "growth-method-title",
          "growth-engagement-title",
          "service-market-title",
        ])
          assert.equal(await page.locator(`[id="${id}"]`).count(), 1);
        const evidence = page.locator('[data-delivery-evidence="search"]');
        const receipt = await (
          await fetch(
            base +
              (await evidence.locator('a[href$=".json"]').getAttribute("href")),
          )
        ).json();
        assert.equal(receipt.scope.distinctPagesInspected, 19);
        assert.equal(receipt.scope.sitemapMembersNotInspected, 56);
        assert.ok(receipt.limitations.length);
      } finally {
        await context.close();
      }
    },
  );

  await check(
    "Service guidance links, dated proof and mobile/desktop reflow",
    async () => {
      for (const width of [320, 390, 768, 1440]) {
        const { context, page } = await session(width, true);
        try {
          for (const path of [
            "/growth/",
            "/services/",
            "/for-agencies/",
            "/web-development/",
            "/workflow-automation/",
          ]) {
            await page.goto(canonical + path);
            await page.locator("main").waitFor();
            await page.evaluate(() => document.fonts.ready);
            const geometry = await page.evaluate(() => ({
              viewport: innerWidth,
              scroll: document.documentElement.scrollWidth,
            }));
            assert.ok(
              geometry.scroll <= width + 1,
              `${path} overflows at ${width}px`,
            );
            assert.equal(await page.locator("h1").count(), 1);
            if (path === "/services/") {
              const guidance = page.locator('[class*="choiceGuide"]');
              assert.equal(await guidance.locator("a").count(), 4);
              for (const a of await guidance.locator("a").all()) {
                const href = await a.getAttribute("href");
                if (href.startsWith("#"))
                  assert.equal(
                    await page.locator(`[id="${href.slice(1)}"]`).count(),
                    1,
                  );
              }
            }
            const record = page.locator("[data-delivery-evidence]");
            if (await record.count()) {
              assert.equal(await record.locator("time[datetime]").count(), 1);
              const receiptUrl = await record
                .locator('a[href$=".json"]')
                .getAttribute("href");
              const response = await fetch(base + receiptUrl);
              assert.equal(response.status, 200);
              assert.match(response.headers.get("content-type"), /json/);
              const receipt = await response.json();
              assert.ok(receipt.limitations || receipt.limitation);
            }
            if ([390, 1440].includes(width)) {
              if (await record.count()) await record.scrollIntoViewIfNeeded();
              await page.screenshot({
                path: `${output}/${path.replaceAll("/", "")}-${width}.png`,
              });
            }
            report.layouts.push({ path, width, ...geometry });
          }
        } finally {
          await context.close();
        }
      }
    },
  );
  assert.deepEqual(report.errors, []);
} finally {
  await writeFile(`${output}/report.json`, JSON.stringify(report, null, 2));
  await browser.close();
}
if (report.checks.some((check) => !check.passed)) process.exitCode = 1;
