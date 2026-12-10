import { createHash } from "node:crypto";

export const contentDigest = (value) =>
  createHash("sha256").update(value).digest("hex");

// The input is this repository's generated HTML, not arbitrary scraped markup.
// Keep content, anchors, image attributes and JSON-LD; exclude Next build IDs,
// hydration payloads and hashed asset hints that change on unrelated rebuilds.
export function searchFingerprint(html) {
  const schemas = [
    ...html.matchAll(
      /<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi,
    ),
  ].map((match) => JSON.parse(match[1]));
  const clean = (value) =>
    value
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "")
      .replace(/<link\b[^>]*>/gi, "")
      .replace(/<!--[\s\S]*?-->/g, "");
  const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] || "";
  const metadata = [
    ...head.matchAll(
      /<title\b[^>]*>[\s\S]*?<\/title>|<meta\b[^>]*>|<link\b[^>]*rel="(?:canonical|alternate)"[^>]*>/gi,
    ),
  ].map((match) => match[0]);
  const main = html.match(/<main\b[^>]*>[\s\S]*?<\/main>/i)?.[0];
  if (!main || !metadata.length)
    throw new Error(
      "Cannot fingerprint a page without main content and metadata",
    );
  return contentDigest(
    JSON.stringify({ metadata, main: clean(main), schemas }),
  );
}
