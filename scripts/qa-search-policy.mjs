import { test } from "node:test";
import assert from "node:assert/strict";
import { isSearchPrivate } from "../data/search-policy.mjs";
import { searchFingerprint } from "./search-fingerprint.mjs";

test("search policy keeps production public and every preview/custom target private", () => {
  for (const env of [
    {},
    { SEO_NOINDEX: "false" },
    { VERCEL_ENV: "production", VERCEL_TARGET_ENV: "production" },
  ])
    assert.equal(isSearchPrivate(env), false);
  for (const env of [
    { SEO_NOINDEX: "true" },
    { SEO_NOINDEX: "false", VERCEL_ENV: "preview" },
    { VERCEL_ENV: "development" },
    { VERCEL_ENV: "production", VERCEL_TARGET_ENV: "staging" },
    { VERCEL_TARGET_ENV: "preview" },
  ])
    assert.equal(isSearchPrivate(env), true);
});

const html = (
  build,
  {
    title = "A real page",
    copy = "Read the project",
    href = "/work/",
    image = "/images/project.webp",
    schema = "Original",
  } = {},
) =>
  `<!doctype html><html><head><title>${title}</title><meta name="description" content="Useful page description"><link rel="canonical" href="https://itshamid.com/work/"><link rel="stylesheet" href="/_next/static/${build}.css"><script src="/_next/static/${build}.js"></script></head><body><main id="main"><h1>Actual project</h1><a href="${href}">${copy}</a><img src="${image}" alt="Project screenshot" width="600" height="400"><script>self.__next_f.push(["${build}"])</script></main><script type="application/ld+json">{"@type":"CreativeWork","name":"${schema}"}</script></body></html>`;

test("IndexNow ignores unrelated Next build IDs and hydration payloads", () => {
  assert.equal(
    searchFingerprint(html("build-one")),
    searchFingerprint(html("build-two")),
  );
});

test("IndexNow detects meaningful metadata, content, links, images and schema changes", () => {
  const baseline = searchFingerprint(html("one"));
  for (const change of [
    { title: "New title" },
    { copy: "Updated project decisions" },
    { href: "/case-studies/" },
    { image: "/images/new-project.webp" },
    { schema: "Updated" },
  ])
    assert.notEqual(searchFingerprint(html("two", change)), baseline);
  assert.throws(() => searchFingerprint("<html>No exported page</html>"));
});
