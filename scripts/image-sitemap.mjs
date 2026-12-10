import { readFile, writeFile, rm, stat } from "node:fs/promises";
import path from "node:path";

const escapeXml = (value) =>
  value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&apos;",
      })[character],
  );
const decodeAttribute = (value) =>
  value.replace(
    /&(?:amp|quot|apos|lt|gt|#39);/g,
    (entity) =>
      ({
        "&amp;": "&",
        "&quot;": '"',
        "&apos;": "'",
        "&#39;": "'",
        "&lt;": "<",
        "&gt;": ">",
      })[entity],
  );

/** Read this app's controlled React export; no remote content or browser is needed. */
export function informativeImages(html, canonical) {
  const images = new Set();
  for (const match of html.matchAll(/<img\b[^>]*>/gi)) {
    const attributes = Object.fromEntries(
      [...match[0].matchAll(/([\w:-]+)="([^"]*)"/g)].map((attribute) => [
        attribute[1].toLowerCase(),
        decodeAttribute(attribute[2]),
      ]),
    );
    if (
      !attributes.alt?.trim() ||
      attributes["aria-hidden"] === "true" ||
      !attributes.src
    )
      continue;
    const image = new URL(attributes.src, canonical);
    if (
      image.origin !== new URL(canonical).origin ||
      !image.pathname.startsWith("/images/")
    )
      continue;
    if (
      image.search ||
      image.hash ||
      !/\.(?:avif|webp|png|jpe?g|gif|svg)$/i.test(image.pathname)
    )
      continue;
    images.add(image.href);
  }
  return [...images];
}

export async function createImageSitemap(
  origin,
  urls,
  { noindex = false, directory = "out" } = {},
) {
  const root = path.resolve(directory);
  const filename = path.join(root, "image-sitemap.xml");
  if (noindex) {
    // Never leave an older production image sitemap in a private export.
    for (const suffix of ["", ".br", ".gz"])
      await rm(filename + suffix, { force: true });
    return { pages: 0, images: 0, private: true };
  }
  const rows = [],
    unique = new Set();
  for (const canonical of urls) {
    const url = new URL(canonical);
    if (
      url.origin !== origin ||
      url.search ||
      url.hash ||
      !url.pathname.endsWith("/")
    )
      throw new Error("Image sitemap needs canonical page URLs");
    const pageFile = path.resolve(
      root,
      `.${decodeURIComponent(url.pathname)}`,
      "index.html",
    );
    if (!pageFile.startsWith(root + path.sep))
      throw new Error("Invalid exported page path");
    const html = await readFile(pageFile, "utf8");
    if (/<meta\b[^>]*name="robots"[^>]*content="[^"]*noindex/i.test(html))
      continue;
    const images = informativeImages(html, canonical);
    if (!images.length) continue;
    for (const image of images) {
      const asset = path.resolve(
        root,
        `.${decodeURIComponent(new URL(image).pathname)}`,
      );
      if (!asset.startsWith(root + path.sep) || !(await stat(asset)).isFile())
        throw new Error(`Missing image-sitemap asset: ${image}`);
      unique.add(image);
    }
    rows.push(
      `<url><loc>${escapeXml(canonical)}</loc>${images.map((image) => `<image:image><image:loc>${escapeXml(image)}</image:loc></image:image>`).join("")}</url>`,
    );
  }
  await writeFile(
    filename,
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${rows.join("\n")}\n</urlset>\n`,
  );
  return { pages: rows.length, images: unique.size, private: false };
}
