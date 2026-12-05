import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { pathToRegexp } = require("next/dist/compiled/path-to-regexp");
const config = JSON.parse(await readFile("vercel.json", "utf8"));
const rules = config.headers.map((rule) => ({
  ...rule,
  expression: pathToRegexp(rule.source, [], { strict: true }),
}));
for (const route of [
  "/labs/automation-architect/studio",
  "/labs/automation-architect/studio/",
  "/labs/automation-architect/studio/index.html",
]) {
  const headers = Object.fromEntries(
    rules
      .filter((rule) => rule.expression.test(route))
      .flatMap((rule) =>
        rule.headers.map((header) => [header.key.toLowerCase(), header.value]),
      ),
  );
  assert.match(headers["x-robots-tag"], /noindex/);
  assert.equal(headers["cache-control"], "no-store");
}
for (const route of [
  "/",
  "/labs/",
  "/labs/automation-architect/",
  "/contact/",
]) {
  assert.ok(
    !rules.some(
      (rule) =>
        rule.expression.test(route) &&
        rule.headers.some((header) => header.key === "X-Robots-Tag"),
    ),
    `${route} stays public`,
  );
}
console.log(
  "PASS Strict host patterns protect the studio with and without the trailing slash, while public pages stay indexable.",
);
if (process.env.QA_HOSTING_BASE_URL) {
  const base = process.env.QA_HOSTING_BASE_URL.replace(/\/$/, "");
  const response = await fetch(base + "/labs/automation-architect/studio/", {
    cache: "no-store",
    signal: AbortSignal.timeout(20000),
  });
  assert.equal(response.status, 200);
  assert.match(response.headers.get("x-robots-tag") || "", /noindex/);
  assert.match(response.headers.get("cache-control") || "", /no-store/);
  assert.match(await response.text(), /name="robots" content="[^"]*noindex/);
  const sitemap = await (await fetch(base + "/sitemap.xml")).text();
  assert.ok(!sitemap.includes("/studio/"));
  console.log(
    "PASS Actual live studio sends noindex/no-store HTTP headers and noindex HTML, and stays outside the sitemap.",
  );
}
