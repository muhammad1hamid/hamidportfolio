import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright-core";
import sharp from "sharp";

const base = new URL(process.env.QA_BASE_URL || "http://127.0.0.1:3000");
const label = process.env.IMAGE_SEO_LABEL || "current";
if (!/^[a-z0-9-]+$/i.test(label)) throw new Error("Invalid image audit label");
const baseline = process.env.IMAGE_SEO_BASELINE === "true";
const output = `qa-output/image-seo/${label}`;
await mkdir(output, { recursive: true });
const get = async (url) => {
  for (let attempt = 0; ; attempt++) {
    try {
      return await fetch(url, { signal: AbortSignal.timeout(30000) });
    } catch (error) {
      if (attempt === 2) throw error;
    }
  }
};
const sitemap = await (await get(new URL("/sitemap.xml", base))).text();
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
assert.ok(urls.length, "Canonical page sitemap is not empty");
const origin = new URL(urls[0]).origin;
const paths = urls.map((url) => new URL(url).pathname);
const images = [],
  metadata = [],
  backgrounds = [],
  dialogs = [],
  failures = [],
  warnings = [];
const resources = new Map();
const csv = (columns, rows) =>
  [columns, ...rows]
    .map((row) =>
      row
        .map((cell) => `"${String(cell ?? "").replaceAll('"', '""')}"`)
        .join(","),
    )
    .join("\n") + "\n";

function inspectImages() {
  const text = (node) => (node?.textContent || "").replace(/\s+/g, " ").trim();
  return [...document.images].map((img, index) => {
    const namedGroup = img.closest('[role="img"][aria-label]');
    const namedControl = img.closest("button[aria-label],a[aria-label]");
    const hidden = !!img.closest('[aria-hidden="true"]');
    const namedIdentity = img
      .closest(".agency-founder")
      ?.querySelector("strong");
    const section = img.closest("figure,article,section");
    return {
      index,
      src: img.getAttribute("src"),
      alt: img.getAttribute("alt"),
      hidden,
      purpose: img.alt.trim()
        ? "informative"
        : hidden
          ? "decorative; hidden artwork"
          : namedGroup
            ? "redundant; named image group"
            : namedControl
              ? "redundant; named control"
              : namedIdentity
                ? "redundant; adjacent person name"
                : "unexplained empty alt",
      groupLabel: namedGroup?.getAttribute("aria-label") || "",
      heading: text(section?.querySelector("h1,h2,h3")),
      caption: text(img.closest("figure")?.querySelector("figcaption")),
      context: img.closest(".curve-dialog")
        ? "corridor story"
        : img.closest(".curve-mobile-current")
          ? "corridor control"
          : "page",
      width: img.getAttribute("width"),
      height: img.getAttribute("height"),
      loading: img.loading,
      fetchPriority: img.fetchPriority,
      srcset: img.getAttribute("srcset") || "",
      sizes: img.getAttribute("sizes") || "",
      sources: [
        ...(img.closest("picture")?.querySelectorAll("source") || []),
      ].map((source) => ({
        srcset: source.getAttribute("srcset") || "",
        sizes: source.getAttribute("sizes") || "",
        type: source.type,
      })),
    };
  });
}

function register(src, role, expectedWidth) {
  if (!src) return;
  const url = new URL(src, origin);
  // Interactive scene textures resolve to the audited host. Local production
  // exports keep their public canonical origin in metadata and the sitemap.
  if (url.origin !== origin && url.origin !== base.origin) {
    failures.push(`Unverified external image ${url.origin}${url.pathname}`);
    return;
  }
  const key = url.pathname;
  if (!resources.has(key))
    resources.set(key, {
      path: key,
      roles: new Set(),
      expectedWidths: new Set(),
    });
  const resource = resources.get(key);
  resource.roles.add(role);
  if (expectedWidth) resource.expectedWidths.add(expectedWidth);
}
function registerImage(row) {
  register(row.src, row.purpose);
  for (const set of [
    row.srcset,
    ...row.sources.map((source) => source.srcset),
  ]) {
    for (const item of set
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean)) {
      const [src, descriptor] = item.split(/\s+/);
      register(
        src,
        "responsive candidate",
        /^\d+w$/.test(descriptor) ? Number(descriptor.slice(0, -1)) : undefined,
      );
    }
  }
}
function checkImage(row, phase) {
  if (row.src) {
    const source = new URL(row.src, base);
    if (source.origin === base.origin)
      row.src = source.pathname + source.search;
  }
  if (row.alt === null) failures.push(`${row.page}: missing alt on ${row.src}`);
  if (row.purpose === "unexplained empty alt")
    failures.push(
      `${row.page}: empty alt without decorative/named-group context on ${row.src}`,
    );
  if (!(Number(row.width) > 0 && Number(row.height) > 0))
    failures.push(`${row.page}: missing reserved dimensions on ${row.src}`);
  if (
    row.alt?.trim() &&
    /^(?:image|picture|photo|screenshot|icon|img\d+)(?:\.[a-z]+)?$/i.test(
      row.alt.trim(),
    )
  )
    failures.push(`${row.page}: generic alt on ${row.src}`);
  // A project opening image should identify actual interface content, not only a brand.
  if (
    /^\/(?:images\/projects\/)[^/]+(?:-mobile)?\.webp$/.test(row.src || "") &&
    /^(?:Desktop|Mobile) screenshot of [^,;]+$/.test(row.alt || "")
  ) {
    const message = `${row.page}: project screenshot lacks a subject description: ${row.src}`;
    (baseline ? warnings : failures).push(message);
  }
  if (
    row.sources.some((source) => source.srcset && !source.sizes) ||
    (row.srcset && !row.sizes)
  )
    failures.push(`${row.page}: responsive image lacks sizes: ${row.src}`);
  registerImage(row);
  if (phase === "initial") images.push(row);
  else dialogs.push(row);
}

const browser = await chromium.launch({
  executablePath:
    process.env.BROWSER_PATH ||
    (process.platform === "win32"
      ? "C:/Program Files/Google/Chrome/Application/chrome.exe"
      : chromium.executablePath()),
  headless: true,
});
let imageSitemap = { present: false, pages: 0, images: 0 };
try {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 1440, height: 960 },
  });
  await context.route("**/*", (route) =>
    new URL(route.request().url()).origin === base.origin
      ? route.continue()
      : route.abort(),
  );
  const page = await context.newPage();
  for (const pathname of paths) {
    const response = await page.goto(new URL(pathname, base).href, {
      waitUntil: "load",
    });
    assert.equal(response.status(), 200, pathname);
    for (const row of await page.evaluate(inspectImages))
      checkImage({ page: pathname, ...row }, "initial");
    const record = await page.evaluate(() => {
      const meta = (name) =>
        document.querySelector(`meta[name="${name}"],meta[property="${name}"]`)
          ?.content || "";
      return {
        image: meta("og:image"),
        alt: meta("og:image:alt"),
        type: meta("og:image:type"),
        width: Number(meta("og:image:width")),
        height: Number(meta("og:image:height")),
        twitterImage: meta("twitter:image"),
        twitterAlt: meta("twitter:image:alt"),
        robots: meta("robots"),
        schemas: [
          ...document.querySelectorAll('script[type="application/ld+json"]'),
        ].map((s) => JSON.parse(s.textContent)),
      };
    });
    if (!record.image || !record.alt || !record.twitterAlt)
      failures.push(`${pathname}: missing social image/alternative text`);
    if (/noimageindex|noindex/.test(record.robots))
      failures.push(`${pathname}: image/page indexing blocked`);
    if (
      record.width !== 1200 ||
      record.height !== 630 ||
      record.twitterImage !== record.image
    )
      failures.push(`${pathname}: inconsistent social preview image`);
    register(record.image, "social preview", 1200);
    function inspectSchema(value) {
      if (!value || typeof value !== "object") return;
      if (value["@type"] === "ImageObject" && value.url)
        register(value.url, "structured image");
      for (const [key, child] of Object.entries(value)) {
        if (
          ["image", "logo", "thumbnailUrl"].includes(key) &&
          typeof child === "string"
        )
          register(child, "structured image");
        if (Array.isArray(child)) child.forEach(inspectSchema);
        else inspectSchema(child);
      }
    }
    record.schemas.forEach(inspectSchema);
    metadata.push({ page: pathname, ...record });
    if (metadata.length % 10 === 0 || metadata.length === paths.length)
      console.log(`Image HTML audit: ${metadata.length}/${paths.length} pages`);
    if (["/", "/about/", "/services/", "/growth/"].includes(pathname)) {
      const rows = await page.evaluate(() => {
        const result = [];
        for (const element of document.querySelectorAll("main *")) {
          const background = getComputedStyle(element).backgroundImage;
          if (!background.includes("url(")) continue;
          result.push({
            className: element.className,
            background,
            hidden: !!element.closest('[aria-hidden="true"]'),
          });
        }
        return result;
      });
      for (const row of rows) {
        backgrounds.push({ page: pathname, ...row });
        for (const match of row.background.matchAll(
          /url\(["']?([^"')]+)["']?\)/g,
        ))
          register(new URL(match[1]).pathname, "CSS decorative artwork");
        if (!row.hidden)
          warnings.push(
            `${pathname}: review CSS background purpose ${row.className}`,
          );
      }
    }
  }
  for (const pathname of ["/", "/services/", "/growth/", "/about/"]) {
    const hero = images.find((img) => img.page === pathname);
    if (!hero || hero.loading === "lazy" || hero.fetchPriority !== "high")
      failures.push(
        `${pathname}: primary hero image is not eagerly prioritized`,
      );
  }
  const sitemapReply = await get(new URL("/image-sitemap.xml", base));
  if (sitemapReply.status === 200) {
    const xml = await sitemapReply.text();
    const entries = await page.evaluate((xml) => {
      const doc = new DOMParser().parseFromString(xml, "application/xml");
      if (doc.querySelector("parsererror"))
        throw new Error("Invalid image sitemap XML");
      return [
        ...doc.getElementsByTagNameNS(
          "http://www.sitemaps.org/schemas/sitemap/0.9",
          "url",
        ),
      ].map((entry) => ({
        page: entry.getElementsByTagNameNS(
          "http://www.sitemaps.org/schemas/sitemap/0.9",
          "loc",
        )[0]?.textContent,
        images: [
          ...entry.getElementsByTagNameNS(
            "http://www.google.com/schemas/sitemap-image/1.1",
            "loc",
          ),
        ].map((node) => node.textContent),
      }));
    }, xml);
    assert.equal(
      new Set(entries.map((entry) => entry.page)).size,
      entries.length,
    );
    for (const entry of entries) {
      assert.ok(
        urls.includes(entry.page),
        `Image sitemap contains an unregistered/noindex page: ${entry.page}`,
      );
      assert.ok(entry.images.length && entry.images.length <= 1000);
      const pathname = new URL(entry.page).pathname;
      const expected = [
        ...new Set(
          images
            .filter((row) => row.page === pathname && row.alt?.trim())
            .map((row) => new URL(row.src, origin).href),
        ),
      ];
      assert.deepEqual(
        [...entry.images].sort(),
        expected.sort(),
        `Image sitemap matches rendered informative media: ${pathname}`,
      );
      entry.images.forEach((src) => register(src, "image sitemap"));
    }
    for (const pathname of paths)
      if (images.some((row) => row.page === pathname && row.alt?.trim()))
        assert.ok(
          entries.some((entry) => entry.page === origin + pathname),
          `Missing image sitemap page ${pathname}`,
        );
    imageSitemap = {
      present: true,
      pages: entries.length,
      images: new Set(entries.flatMap((entry) => entry.images)).size,
    };
    const robots = await (await get(new URL("/robots.txt", base))).text();
    assert.ok(robots.includes(`Sitemap: ${origin}/image-sitemap.xml`));
  } else {
    (baseline ? warnings : failures).push(
      `Image sitemap is not available (HTTP ${sitemapReply.status})`,
    );
  }
  await context.close();

  const interactive = await browser.newContext({
    viewport: { width: 390, height: 844 },
    reducedMotion: "reduce",
  });
  await interactive.route("**/*", (route) =>
    new URL(route.request().url()).origin === base.origin
      ? route.continue()
      : route.abort(),
  );
  const archive = await interactive.newPage();
  await archive.goto(new URL("/work/?view=list", base).href, {
    waitUntil: "networkidle",
  });
  const triggers = archive.locator(".project-trigger");
  for (let i = 0; i < (await triggers.count()); i++) {
    const slug = await triggers.nth(i).getAttribute("data-project-slug");
    register(`/images/curve/${slug}-960.webp`, "3D project capture", 960);
    await triggers.nth(i).click();
    const dialog = archive.locator("dialog.project-dialog[open]");
    await dialog.waitFor();
    for (const device of ["Desktop", "Mobile"]) {
      await dialog.getByRole("button", { name: device, exact: true }).click();
      const rows = await dialog
        .locator(".capture-screen img")
        .evaluateAll((items) =>
          items.map((img) => ({
            src: img.getAttribute("src"),
            alt: img.getAttribute("alt"),
            width: img.getAttribute("width"),
            height: img.getAttribute("height"),
            loading: img.loading,
            fetchPriority: img.fetchPriority,
            srcset: img.getAttribute("srcset") || "",
            sizes: img.getAttribute("sizes") || "",
            sources: [],
            purpose: "informative; interactive project screenshot",
            hidden: false,
          })),
        );
      assert.equal(rows.length, 1);
      assert.ok(rows[0].alt.startsWith(device + " screenshot of "));
      checkImage(
        {
          page: `/work/ (dialog ${i + 1}, ${device.toLowerCase()})`,
          ...rows[0],
        },
        "interactive",
      );
    }
    await archive.keyboard.press("Escape");
  }
  console.log(`Interactive image audit: ${dialogs.length} project screenshots`);
  await interactive.close();
  for (const width of [390, 1440]) {
    const context = await browser.newContext({
      viewport: { width, height: 900 },
      reducedMotion: "no-preference",
    });
    await context.addInitScript(() =>
      sessionStorage.setItem("hamid-origin-v1", "seen"),
    );
    await context.route("**/*", (route) =>
      new URL(route.request().url()).origin === base.origin
        ? route.continue()
        : route.abort(),
    );
    const page = await context.newPage();
    await page.goto(new URL("/work/?curve=1", base).href, {
      waitUntil: "load",
    });
    await page
      .locator('.curve-experience[data-mode="WALK"]')
      .waitFor({ timeout: 30000 });
    for (const row of (await page.evaluate(inspectImages)).filter(
      (row) => row.context === "corridor control",
    ))
      checkImage(
        { page: `/work/ (3D control, ${width}px)`, ...row },
        "interactive",
      );
    await page
      .locator('[data-project-index="0"]')
      .evaluate((button) => button.click());
    await page.locator('.curve-experience[data-mode="PREVIEW"]').waitFor();
    await page
      .getByRole("button", { name: "View Project", exact: true })
      .click();
    await page.locator('.curve-experience[data-mode="DETAIL"]').waitFor();
    const rows = (await page.evaluate(inspectImages)).filter(
      (row) => row.context === "corridor story",
    );
    assert.ok(
      rows.length > 1,
      "Immersive story has inspected screenshot media",
    );
    for (const row of rows)
      checkImage(
        { page: `/work/ (3D story, ${width}px)`, ...row },
        "interactive",
      );
    await context.close();
  }
  console.log(`All interactive media: ${dialogs.length} image uses`);
} finally {
  await browser.close();
}

const assetResults = [];
await writeFile(
  `${output}/html-checkpoint.json`,
  JSON.stringify(
    {
      images,
      dialogs,
      metadata,
      backgrounds,
      imageSitemap,
      failures,
      warnings,
    },
    null,
    2,
  ),
);
const queue = [...resources.values()];
await Promise.all(
  Array.from({ length: 4 }, async () => {
    while (queue.length) {
      const resource = queue.shift();
      try {
        const response = await get(new URL(resource.path, base));
        if (response.status !== 200) throw new Error(`HTTP ${response.status}`);
        if (
          !/^(image\/|application\/octet-stream)/.test(
            response.headers.get("content-type") || "",
          )
        )
          throw new Error("Incorrect image content type");
        if (
          /noindex|noimageindex/.test(
            response.headers.get("x-robots-tag") || "",
          )
        )
          throw new Error("Image indexing blocked by response header");
        const buffer = Buffer.from(await response.arrayBuffer());
        const info = await sharp(buffer).metadata();
        if (!(info.width > 0 && info.height > 0))
          throw new Error("Undecodable image dimensions");
        // Decode all pixels as well as reading the header, so a truncated
        // payload cannot pass merely because its dimensions are readable.
        await sharp(buffer, { failOn: "error" }).stats();
        for (const width of resource.expectedWidths)
          if (info.width !== width)
            failures.push(
              `${resource.path}: srcset/social width says ${width}, actual ${info.width}`,
            );
        assetResults.push({
          path: resource.path,
          status: response.status,
          format: info.format,
          width: info.width,
          height: info.height,
          bytes: buffer.length,
          decoded: true,
          roles: [...resource.roles],
        });
        if (assetResults.length % 50 === 0 || !queue.length)
          console.log(
            `Image resource audit: ${assetResults.length}/${resources.size} files`,
          );
      } catch (error) {
        failures.push(`${resource.path}: ${error.message}`);
        assetResults.push({ path: resource.path, error: error.message });
      }
    }
  }),
);
const report = {
  checkedAt: new Date().toISOString(),
  base: base.origin,
  origin,
  label,
  baseline,
  pages: paths.length,
  imageUses: images.length,
  informativeUses: images.filter((i) => i.alt?.trim()).length,
  intentionalEmptyUses: images.filter((i) => i.alt === "").length,
  uniqueImageSources: new Set(images.map((i) => i.src)).size,
  dialogImages: dialogs.length,
  assets: assetResults.length,
  imageSitemap,
  failures: [...new Set(failures)],
  warnings: [...new Set(warnings)],
  images,
  dialogs,
  metadata,
  backgrounds,
  assetResults,
};
await writeFile(`${output}/report.json`, JSON.stringify(report, null, 2));
const inventory = csv(
  [
    "page",
    "src",
    "alt",
    "purpose",
    "heading",
    "caption",
    "width",
    "height",
    "loading",
    "fetch_priority",
    "srcset",
    "sizes",
  ],
  [...images, ...dialogs].map((i) => [
    i.page,
    i.src,
    i.alt,
    i.purpose,
    i.heading,
    i.caption,
    i.width,
    i.height,
    i.loading,
    i.fetchPriority,
    i.srcset || i.sources.map((s) => s.srcset).join(" | "),
    i.sizes || i.sources.map((s) => s.sizes).join(" | "),
  ]),
);
await writeFile(`${output}/image-alt-inventory.csv`, inventory);
if (process.env.IMAGE_SEO_WRITE_DOCS === "true")
  await writeFile("docs/seo/image-alt-inventory.csv", inventory);
console.log(
  JSON.stringify(
    {
      pages: report.pages,
      imageUses: report.imageUses,
      informativeUses: report.informativeUses,
      intentionalEmptyUses: report.intentionalEmptyUses,
      uniqueImageSources: report.uniqueImageSources,
      dialogImages: report.dialogImages,
      assets: report.assets,
      imageSitemap,
      failures: report.failures,
      warnings: report.warnings,
    },
    null,
    2,
  ),
);
assert.equal(
  report.failures.length,
  0,
  `Image SEO failures: see ${output}/report.json`,
);
