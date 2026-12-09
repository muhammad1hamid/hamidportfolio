import sharp from "sharp";
import { createHash } from "node:crypto";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

// Manual asset preparation. Builds use committed files, never the Downloads folder.
const arg = (name) => process.argv[process.argv.indexOf(name) + 1];
if (!process.argv.includes("--posters") || !process.argv.includes("--hero"))
  throw new Error(
    "Use --posters <source directory> --hero <generated clean hero>.",
  );
const directory = "public/images/growth-engine";
await mkdir(directory, { recursive: true });
const sources = {
  "hero-visibility": arg("--hero"),
  "search-foundations": path.join(
    arg("--posters"),
    "ChatGPT Image Dec 9, 2026, 01_20_08 PM-1.png",
  ),
  "answer-readiness": path.join(
    arg("--posters"),
    "ChatGPT Image Dec 9, 2026, 01_20_09 PM-2.png",
  ),
  "ai-discovery": path.join(
    arg("--posters"),
    "ChatGPT Image Dec 9, 2026, 01_20_10 PM-3.png",
  ),
  "conversion-paths": path.join(
    arg("--posters"),
    "ChatGPT Image Dec 9, 2026, 01_20_11 PM-4.png",
  ),
  "measurement-iteration": path.join(
    arg("--posters"),
    "ChatGPT Image Dec 9, 2026, 01_20_13 PM-5.png",
  ),
};
const assets = {},
  manifest = [];
for (const [name, source] of Object.entries(sources)) {
  const input = await readFile(source),
    metadata = await sharp(input).metadata();
  const width = Math.min(1672, metadata.width);
  const file = `${directory}/${name}.webp`;
  await sharp(input)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 90, effort: 5 })
    .toFile(file);
  const dimensions = await sharp(file).metadata(),
    variants = [];
  for (const candidate of [480, 768, 1100].filter(
    (candidate) => candidate < width,
  )) {
    const output = `${directory}/${name}-${candidate}.webp`;
    await sharp(input)
      .resize({ width: candidate, withoutEnlargement: true })
      .webp({ quality: 88, effort: 5 })
      .toFile(output);
    variants.push({
      src: output.replace(/^public/, ""),
      width: candidate,
      bytes: (await readFile(output)).length,
    });
  }
  assets[name] = {
    src: file.replace(/^public/, ""),
    width: dimensions.width,
    height: dimensions.height,
    bytes: (await readFile(file)).length,
    variants,
  };
  manifest.push({
    name,
    source: path.basename(source),
    sha256: createHash("sha256").update(input).digest("hex"),
    originalDimensions: { width: metadata.width, height: metadata.height },
    treatment:
      "Complete aspect ratio, no cropping, no removed or duplicated typography.",
  });
}
await writeFile(
  "data/growth-artwork.json",
  JSON.stringify(assets, null, 2) + "\n",
);
await writeFile(
  "docs/growth-engine-2.0-assets.json",
  JSON.stringify(
    {
      date: "2026-12-09",
      hero: "Clean hero generated with built-in image_gen using the supplied full-page reference; five poster compositions unchanged.",
      manifest,
      assets,
    },
    null,
    2,
  ) + "\n",
);
console.log(
  JSON.stringify({
    assets: Object.keys(assets).length,
    files: Object.values(assets).reduce(
      (sum, a) => sum + a.variants.length + 1,
      0,
    ),
    totalBytes: Object.values(assets).reduce(
      (sum, a) => sum + a.bytes + a.variants.reduce((s, v) => s + v.bytes, 0),
      0,
    ),
  }),
);
