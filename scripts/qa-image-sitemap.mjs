import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdir, readFile, writeFile, access } from "node:fs/promises";
import path from "node:path";
import { informativeImages, createImageSitemap } from "./image-sitemap.mjs";

test("image discovery retains descriptive rendered images and decodes escaped URLs", () => {
  const html = `<main><img src="/images/a&amp;b.webp" alt="A website &amp; mobile preview"><img alt="A second use" src="/images/a&amp;b.webp"><img src="/images/decoration.webp" alt=""><img src="/images/hidden.webp" alt="Hidden artwork" aria-hidden="true"><img src="https://unverified.example/image.webp" alt="External"><img src="/private/image.webp" alt="Private"></main>`;
  assert.deepEqual(informativeImages(html, "https://itshamid.com/work/"), [
    "https://itshamid.com/images/a&b.webp",
  ]);
});

test("image sitemap follows real canonical HTML and excludes noindex/decorative entries", async () => {
  const directory = path.resolve("qa-output/image-seo/sitemap-fixture");
  for (const folder of ["one", "private", "images"])
    await mkdir(path.join(directory, folder), { recursive: true });
  await writeFile(path.join(directory, "images/a&b.webp"), "fixture image");
  await writeFile(
    path.join(directory, "one/index.html"),
    `<html><head><meta name="robots" content="index, follow"></head><body><main><img src="/images/a&amp;b.webp" alt="Actual project preview"><img src="/images/nonexistent-decoration.webp" alt=""></main></body></html>`,
  );
  await writeFile(
    path.join(directory, "private/index.html"),
    `<html><head><meta name="robots" content="noindex, nofollow"></head><body><img src="/images/private.webp" alt="Private"></body></html>`,
  );
  const result = await createImageSitemap(
    "https://itshamid.com",
    ["https://itshamid.com/one/", "https://itshamid.com/private/"],
    { directory },
  );
  assert.deepEqual(result, { pages: 1, images: 1, private: false });
  const xml = await readFile(path.join(directory, "image-sitemap.xml"), "utf8");
  assert.match(
    xml,
    /xmlns:image="http:\/\/www.google.com\/schemas\/sitemap-image\/1.1"/,
  );
  assert.match(
    xml,
    /<image:loc>https:\/\/itshamid.com\/images\/a&amp;b.webp<\/image:loc>/,
  );
  assert.doesNotMatch(xml, /private|decoration|image:caption|image:title/);
  await assert.rejects(
    createImageSitemap("https://itshamid.com", ["https://other.example/one/"], {
      directory,
    }),
  );
  await writeFile(
    path.join(directory, "image-sitemap.xml.br"),
    "old compressed fixture",
  );
  await writeFile(
    path.join(directory, "image-sitemap.xml.gz"),
    "old compressed fixture",
  );
  await createImageSitemap("https://itshamid.com", [], {
    noindex: true,
    directory,
  });
  await assert.rejects(access(path.join(directory, "image-sitemap.xml")));
  await assert.rejects(access(path.join(directory, "image-sitemap.xml.br")));
  await assert.rejects(access(path.join(directory, "image-sitemap.xml.gz")));
  await access(path.join(directory, "one/index.html"));
});
