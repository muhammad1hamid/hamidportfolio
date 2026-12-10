import { mkdir, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import path from "node:path";

// Optional diagnostic tool, deliberately not a production dependency or CI gate.
// Point LIGHTHOUSE_ENTRY to an already installed Lighthouse core/index.js.
const entry = process.env.LIGHTHOUSE_ENTRY;
if (!entry)
  throw new Error(
    "Set LIGHTHOUSE_ENTRY to an existing Lighthouse installation; no package is installed by this command.",
  );
const require = createRequire(path.resolve(entry));
const { launch } = require("chrome-launcher");
const { default: lighthouse } = await import(
  pathToFileURL(path.resolve(entry)).href
);
const { default: desktopConfig } = await import(
  pathToFileURL(path.resolve(path.dirname(entry), "config/desktop-config.js"))
    .href
);
const base = process.env.QA_BASE_URL || "http://127.0.0.1:3018";
const label = process.env.QA_LABEL || "engineering-baseline";
if (!/^[a-z0-9-]+$/i.test(label)) throw new Error("Invalid label");
const routes = (
  process.env.QA_ROUTES ||
  "/,/web-development/,/work/,/work/realnet-property/,/insights/measure-whatsapp-enquiries/,/contact/"
).split(",");
const output = `qa-output/${label}/lighthouse`;
await mkdir(output, { recursive: true });
const chrome = await launch({
  chromePath:
    process.env.BROWSER_PATH ||
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
  chromeFlags: ["--headless=new", "--no-sandbox", "--disable-dev-shm-usage"],
});
const results = [];
try {
  for (const profile of ["mobile", "desktop"])
    for (const route of routes) {
      const url = new URL(route, base);
      if (url.origin !== new URL(base).origin)
        throw new Error("Routes must stay on the diagnostic host");
      const run = await lighthouse(
        url.href,
        {
          port: chrome.port,
          output: "json",
          logLevel: "error",
          onlyCategories: [
            "performance",
            "accessibility",
            "best-practices",
            "seo",
          ],
          blockedUrlPatterns: [
            "*analytics.ahrefs.com/*",
            "*googletagmanager.com/*",
            "*google-analytics.com/*",
            "*clarity.ms/*",
            "*hcaptcha.com/*",
            "*drive.google.com/*",
          ],
          maxWaitForLoad: 45000,
        },
        {
          ...(profile === "desktop"
            ? desktopConfig
            : { extends: "lighthouse:default" }),
          settings: {
            ...(profile === "desktop" ? desktopConfig.settings : {}),
            disableFullPageScreenshot: true,
          },
        },
      );
      const lhr = run.lhr;
      const metrics = Object.fromEntries(
        [
          "largest-contentful-paint",
          "cumulative-layout-shift",
          "total-blocking-time",
          "first-contentful-paint",
          "speed-index",
        ].map((key) => [key, lhr.audits[key].numericValue]),
      );
      const row = {
        route,
        profile,
        version: lhr.lighthouseVersion,
        checkedAt: lhr.fetchTime,
        scores: Object.fromEntries(
          Object.entries(lhr.categories).map(([key, value]) => [
            key,
            value.score,
          ]),
        ),
        metrics,
        runtimeError: lhr.runtimeError || null,
        warnings: lhr.runWarnings,
      };
      results.push(row);
      await writeFile(
        `${output}/${profile}-${route.split("/").filter(Boolean).join("-") || "home"}.json`,
        run.report,
      );
      console.log(JSON.stringify(row));
    }
} finally {
  await chrome.kill();
  await writeFile(
    `${output}/summary.json`,
    JSON.stringify(
      {
        base,
        label,
        note: "Local Lighthouse lab diagnostic; third-party requests blocked, one run per route/profile. No field INP or real-user p75 is measured.",
        results,
      },
      null,
      2,
    ),
  );
}
