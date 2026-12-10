import { chromium } from "playwright-core";
import { mkdir, readFile, writeFile } from "node:fs/promises";

// Read-only HTTP/HTML audit. It never submits a form or loads third-party tags.
const base = new URL(process.env.QA_BASE_URL || "http://127.0.0.1:3000");
const label = process.env.SEO_AUDIT_LABEL || "current";
if (!/^[a-z0-9-]+$/i.test(label)) throw new Error("Invalid audit label");
const output = `qa-output/seo-engineering/${label}`;
await mkdir(output, { recursive: true });
const intents = JSON.parse(
  await readFile("docs/seo/intent-register.json", "utf8"),
);
const get = async (url, options = {}) => {
  for (let attempt = 0; ; attempt++) {
    try {
      return await fetch(url, {
        signal: AbortSignal.timeout(30000),
        ...options,
      });
    } catch (error) {
      if (attempt >= 2) throw error;
    }
  }
};
const sitemapReply = await get(new URL("/sitemap.xml", base));
if (sitemapReply.status !== 200)
  throw new Error("Sitemap must return HTTP 200");
const sitemap = await sitemapReply.text();
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
if (!urls.length) throw new Error("Empty sitemap");
const origin = new URL(urls[0]).origin;
if (urls.some((url) => new URL(url).origin !== origin))
  throw new Error("Mixed canonical origins in sitemap");
const paths = urls.map((url) => new URL(url).pathname);
if (new Set(paths).size !== paths.length)
  throw new Error("Duplicate sitemap URLs");
const headers = (response) =>
  Object.fromEntries(
    [
      "x-robots-tag",
      "content-type",
      "cache-control",
      "content-encoding",
      "location",
    ].map((key) => [key, response.headers.get(key)]),
  );

function inspect({ html, url }) {
  const doc =
    html === null
      ? document
      : new DOMParser().parseFromString(html, "text/html");
  const clean = (text) => (text || "").replace(/\s+/g, " ").trim();
  const meta = (name) =>
    doc.querySelector(`meta[name="${name}"],meta[property="${name}"]`)
      ?.content || "";
  const schemas = [],
    schemaErrors = [];
  for (const node of doc.querySelectorAll(
    'script[type="application/ld+json"]',
  )) {
    try {
      schemas.push(JSON.parse(node.textContent));
    } catch (error) {
      schemaErrors.push(error.message);
    }
  }
  const main = doc.querySelector("main");
  const content = main?.cloneNode(true);
  content
    ?.querySelectorAll("script,style,template")
    .forEach((node) => node.remove());
  const text = clean(content?.textContent);
  const links = [...doc.querySelectorAll("a[href]")].map((a) => ({
    href: new URL(a.getAttribute("href"), url).href,
    text: clean(a.textContent || a.getAttribute("aria-label")),
    content: !!a.closest("main"),
  }));
  return {
    title: doc.title,
    description: meta("description"),
    canonical:
      doc.querySelector('link[rel="canonical"]')?.getAttribute("href") || "",
    robots: meta("robots"),
    lang: doc.documentElement.lang,
    h1: [...doc.querySelectorAll("main h1")].map((node) =>
      clean(node.textContent),
    ),
    h2: [...doc.querySelectorAll("main h2")].map((node) =>
      clean(node.textContent),
    ),
    text,
    words: text.split(/\s+/).filter(Boolean).length,
    og: Object.fromEntries(
      ["title", "description", "url", "image"].map((key) => [
        key,
        meta(`og:${key}`),
      ]),
    ),
    twitter: meta("twitter:card"),
    schemas,
    schemaErrors,
    links,
    ids: [...doc.querySelectorAll("[id]")].map((node) => node.id),
    images: [...doc.images].map((img) => ({
      src: img.getAttribute("src"),
      alt: img.getAttribute("alt"),
      width: img.getAttribute("width"),
      height: img.getAttribute("height"),
      style: img.getAttribute("style"),
    })),
    ctas: links
      .filter((a) => /\/contact\/|^mailto:|wa\.me\//.test(a.href))
      .map((a) => ({ href: a.href, text: a.text })),
  };
}

const browser = await chromium.launch({
  executablePath:
    process.env.BROWSER_PATH ||
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  headless: true,
});
const records = [],
  failures = [],
  warnings = [],
  assets = new Set();
const checkedAt = new Date().toISOString();
let utility;
try {
  if (process.env.SEO_AUDIT_RESUME === "true") {
    const saved = JSON.parse(
      await readFile(`${output}/browser-records.json`, "utf8"),
    );
    records.push(...saved.records);
    utility = saved.utility;
    failures.push(...saved.failures);
  } else {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 960 },
      reducedMotion: "reduce",
    });
    await context.route("**/*", (route) =>
      new URL(route.request().url()).origin === base.origin
        ? route.continue()
        : route.abort(),
    );
    await context.addInitScript(() => {
      try {
        sessionStorage.setItem("hamid-intro-seen", "true");
      } catch {
        /* blocked storage */
      }
    });
    const page = await context.newPage();
    for (const pathname of paths) {
      const reply = await get(new URL(pathname, base), { redirect: "manual" });
      const html = await reply.text();
      const raw = await page.evaluate(inspect, {
        html,
        url: origin + pathname,
      });
      const nodes = raw.schemas.flatMap((s) => s["@graph"] || [s]);
      const types = [...new Set(nodes.flatMap((node) => node["@type"] || []))];
      const defined = new Map(),
        references = new Set();
      function visit(value) {
        if (!value || typeof value !== "object") return;
        if (value["@id"]) {
          if (Object.keys(value).some((key) => key !== "@id"))
            defined.set(value["@id"], value);
          else references.add(value["@id"]);
        }
        for (const child of Object.values(value)) {
          if (Array.isArray(child)) child.forEach(visit);
          else visit(child);
        }
      }
      raw.schemas.forEach(visit);
      const unresolved = [...references].filter(
        (id) =>
          (id.startsWith(origin + "/#") ||
            id.startsWith(origin + pathname + "#")) &&
          !defined.has(id),
      );
      const issues = [];
      if (reply.status !== 200) issues.push(`HTTP ${reply.status}`);
      if (!raw.title || !raw.description)
        issues.push("Missing title/description");
      if (raw.canonical !== origin + pathname)
        issues.push("Canonical mismatch");
      if (
        /\b(noindex|none)\b/i.test(
          raw.robots + " " + (reply.headers.get("x-robots-tag") || ""),
        )
      )
        issues.push("Unexpected noindex");
      if (raw.h1.length !== 1) issues.push(`H1 count ${raw.h1.length}`);
      if (raw.lang !== "en") issues.push("Incorrect language");
      if (raw.words < 50)
        issues.push("Critical content missing in initial HTML");
      if (raw.schemaErrors.length || unresolved.length)
        issues.push("Invalid JSON-LD/references");
      if (
        !raw.og.image ||
        raw.og.url !== raw.canonical ||
        raw.twitter !== "summary_large_image"
      )
        issues.push("Sharing metadata incomplete");
      for (const img of raw.images) {
        if (img.alt === null) issues.push("Image without alt attribute");
        if (
          !(img.width && img.height) &&
          !/position:\s*absolute/.test(img.style || "")
        )
          issues.push("Image without reserved dimensions");
        if (img.src?.startsWith("/")) assets.add(img.src);
      }
      if (raw.og.image) assets.add(new URL(raw.og.image).pathname);
      await page.goto(new URL(pathname, base).href, {
        waitUntil: "load",
        timeout: 45000,
      });
      await page.locator("main").waitFor();
      const rendered = await page.evaluate(inspect, {
        html: null,
        url: origin + pathname,
      });
      const parity =
        raw.title === rendered.title &&
        raw.canonical === rendered.canonical &&
        JSON.stringify(raw.h1) === JSON.stringify(rendered.h1);
      if (!parity) issues.push("Initial/rendered metadata or H1 mismatch");
      const row = {
        path: pathname,
        url: origin + pathname,
        status: reply.status,
        headers: headers(reply),
        sitemap: true,
        ...raw,
        types,
        unresolved,
        rendering: "build-time static HTML + React hydration",
        parity,
        renderedWords: rendered.words,
        renderedOpeningMatches: rendered.text.includes(raw.text.slice(0, 160)),
        incoming: [],
        contentIncoming: [],
        depth: null,
        issues: [...new Set(issues)],
      };
      records.push(row);
      failures.push(...row.issues.map((issue) => `${pathname}: ${issue}`));
      console.log(`Audited ${records.length}/${paths.length} ${pathname}`);
    }
    const utilityReply = await get(
      new URL("/labs/automation-architect/studio/", base),
    );
    const utilityRaw = await page.evaluate(inspect, {
      html: await utilityReply.text(),
      url: origin + "/labs/automation-architect/studio/",
    });
    utility = {
      ...utilityRaw,
      url: origin + "/labs/automation-architect/studio/",
      path: "/labs/automation-architect/studio/",
      status: utilityReply.status,
      robots: utilityRaw.robots,
      headers: headers(utilityReply),
      sitemap: false,
    };
    if (!/noindex/.test(utility.robots))
      failures.push("Utility studio lacks noindex");
    await context.close();
    await writeFile(
      `${output}/browser-records.json`,
      JSON.stringify({ checkedAt, records, utility, failures }, null, 2),
    );
  }
} finally {
  await browser.close();
}

for (const key of ["title", "description", "canonical"]) {
  if (new Set(records.map((r) => r[key])).size !== records.length)
    failures.push(`Duplicate ${key}`);
}
const graph = new Map(records.map((r) => [r.path, new Set()]));
for (const row of records) {
  for (const link of row.links) {
    const url = new URL(link.href);
    if (url.origin !== origin) continue;
    const target = records.find((r) => r.path === url.pathname);
    if (!target) {
      if (url.pathname === utility.path) continue;
      if (/\.(webp|png|jpe?g|svg|json|txt|xml|pdf)$/i.test(url.pathname)) {
        assets.add(url.pathname);
        continue;
      }
      failures.push(
        `${row.path}: internal route absent from sitemap ${url.pathname}`,
      );
      continue;
    }
    graph.get(row.path).add(target.path);
    if (row.path !== target.path) {
      if (!target.incoming.includes(row.path)) target.incoming.push(row.path);
      if (link.content && !target.contentIncoming.includes(row.path))
        target.contentIncoming.push(row.path);
    }
    if (url.hash && !target.ids.includes(decodeURIComponent(url.hash.slice(1))))
      failures.push(`${row.path}: broken fragment ${link.href}`);
  }
}
const queue = ["/"];
records.find((r) => r.path === "/").depth = 0;
while (queue.length) {
  const pathname = queue.shift();
  const parent = records.find((r) => r.path === pathname);
  for (const child of graph.get(parent.path)) {
    const row = records.find((r) => r.path === child);
    if (row.depth === null) {
      row.depth = parent.depth + 1;
      queue.push(child);
    }
  }
}
for (const row of records) {
  for (const img of row.images)
    if (img.src?.startsWith("/")) assets.add(img.src);
  if (row.og.image) assets.add(new URL(row.og.image).pathname);
  if (row.depth === null) failures.push(`${row.path}: orphan page`);
  if (!row.contentIncoming.length && row.path !== "/")
    warnings.push(`${row.path}: no main-content incoming link`);
  if (!row.renderedOpeningMatches)
    warnings.push(
      `${row.path}: rendered opening changed; inspect interactive content`,
    );
}
const assetChecks = [];
for (const path of assets) {
  const reply = await get(new URL(path, base), { method: "HEAD" });
  assetChecks.push({ path, status: reply.status });
  if (reply.status !== 200)
    failures.push(`Broken asset ${path}: ${reply.status}`);
}
const probes = [];
for (const pathname of [
  "/index.html",
  "/portfolio",
  "/portfolio/",
  "/portfolio/index.html",
  "/work",
  "/work/index.html",
  "/web-development?utm_source=google",
  "/__seo-missing-page__/",
  "/work/__seo-missing-project__/",
  "/insights/__seo-missing-article__/",
]) {
  const reply = await get(new URL(pathname, base), { redirect: "manual" });
  probes.push({ path: pathname, status: reply.status, ...headers(reply) });
  if (pathname.includes("__seo-missing")) {
    if (reply.status !== 404)
      failures.push(`Soft 404 ${pathname}: ${reply.status}`);
  } else if (![301, 308].includes(reply.status))
    failures.push(`Missing permanent redirect ${pathname}`);
}
const tracked = await (
  await get(new URL("/web-development/?utm_source=google", base))
).text();
if (!tracked.includes(`rel="canonical" href="${origin}/web-development/"`))
  failures.push("Campaign query canonical is not clean");
const robotsReply = await get(new URL("/robots.txt", base));
const robots = await robotsReply.text();
if (
  robotsReply.status !== 200 ||
  !robots.includes(`Sitemap: ${origin}/sitemap.xml`)
)
  failures.push("Robots/sitemap mismatch");
const uaProbes = [];
for (const name of ["Googlebot", "bingbot", "OAI-SearchBot", "PerplexityBot"]) {
  const reply = await get(new URL("/", base), {
    headers: { "User-Agent": name },
  });
  uaProbes.push({
    name,
    status: reply.status,
    robots: reply.headers.get("x-robots-tag"),
  });
}
for (const pathname of [...paths, utility.path])
  if (!intents[pathname])
    failures.push(`Intent assignment missing: ${pathname}`);
const summary = {
  checkedAt,
  base: base.origin,
  origin,
  label,
  pages: records.length,
  assets: assets.size,
  initialRenderedChecks: records.filter((r) => r.parity).length,
  orphanPages: records.filter((r) => r.depth === null).map((r) => r.path),
  failures: [...new Set(failures)],
  warnings: [...new Set(warnings)],
  utility,
  probes,
  uaProbes,
  uaProbeLimitation:
    "Synthetic user agents test only HTTP responses; legitimate crawler access requires server logs and current published IP verification.",
  sitemapHasPriority: /<priority>/.test(sitemap),
  records,
  assetChecks,
  robots,
};
await writeFile(`${output}/audit.json`, JSON.stringify(summary, null, 2));
const csv = (columns, rows) =>
  [columns, ...rows]
    .map((row) =>
      row
        .map((cell) => `"${String(cell ?? "").replaceAll('"', '""')}"`)
        .join(","),
    )
    .join("\n") + "\n";
const utilityIncoming = records.filter((r) =>
  r.links.some((a) => new URL(a.href).pathname === utility.path),
);
const inventoryRecords = [
  ...records,
  {
    ...utility,
    rendering: "build-time shell + local client workspace",
    types: (utility.schemas || []).flatMap((s) =>
      (s["@graph"] || [s]).flatMap((n) => n["@type"] || []),
    ),
    incoming: utilityIncoming.map((r) => r.path),
    contentIncoming: utilityIncoming
      .filter((r) =>
        r.links.some(
          (a) => a.content && new URL(a.href).pathname === utility.path,
        ),
      )
      .map((r) => r.path),
    depth: utilityIncoming.length
      ? Math.min(...utilityIncoming.map((r) => r.depth + 1))
      : null,
    renderedWords: null,
    parity: null,
    issues: [],
  },
];
const routeCsv = csv(
  [
    "url",
    "status",
    "redirect_destination",
    "indexability",
    "robots",
    "canonical",
    "title",
    "description",
    "h1",
    "rendering",
    "schema_types",
    "incoming_pages",
    "main_content_incoming_pages",
    "depth_from_home",
    "in_sitemap",
    "initial_words",
    "rendered_words",
    "cta_destinations",
    "primary_search_intent",
    "primary_query_theme",
    "content_completeness",
    "recommended_action",
    "issues",
  ],
  inventoryRecords.map((r) => [
    r.url,
    r.status,
    r.headers.location || "",
    /noindex/.test(r.robots) ? "noindex" : "indexable",
    r.robots,
    r.canonical,
    r.title,
    r.description,
    r.h1.join(" | "),
    r.rendering,
    r.types.join(" | "),
    r.incoming.join(" | "),
    r.contentIncoming.join(" | "),
    r.depth,
    r.sitemap,
    r.words,
    r.renderedWords,
    [...new Set(r.ctas.map((a) => a.href))].join(" | "),
    intents[r.path]?.primaryIntent,
    intents[r.path]?.primaryKeyword,
    intents[r.path]?.contentCompleteness,
    intents[r.path]?.recommendation,
    r.issues.join(" | "),
  ]),
);
const metaCsv = csv(
  [
    "url",
    "title",
    "description",
    "canonical",
    "og_title",
    "og_description",
    "og_url",
    "og_image",
    "twitter_card",
    "lang",
    "initial_rendered_parity",
  ],
  inventoryRecords.map((r) => [
    r.url,
    r.title,
    r.description,
    r.canonical,
    r.og.title,
    r.og.description,
    r.og.url,
    r.og.image,
    r.twitter,
    r.lang,
    r.parity,
  ]),
);
await writeFile(`${output}/route-inventory.csv`, routeCsv);
await writeFile(`${output}/metadata-inventory.csv`, metaCsv);
if (process.env.SEO_AUDIT_WRITE_DOCS === "true") {
  await mkdir("docs/seo", { recursive: true });
  await writeFile("docs/seo/route-inventory.csv", routeCsv);
  await writeFile("docs/seo/metadata-inventory.csv", metaCsv);
}
console.log(
  JSON.stringify(
    {
      output,
      pages: summary.pages,
      assets: summary.assets,
      initialRenderedChecks: summary.initialRenderedChecks,
      failures: summary.failures,
      warnings: summary.warnings,
    },
    null,
    2,
  ),
);
if (summary.failures.length) process.exitCode = 1;
