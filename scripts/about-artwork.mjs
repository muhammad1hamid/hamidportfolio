import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

// Manual asset preparation. The supplied originals are not a build dependency.
const sourceDirectory = process.argv[2];
if (!sourceDirectory)
  throw new Error("Pass the directory containing the approved About artwork.");
const sources = [
  [
    "hero-orange-ribbon",
    "ChatGPT Image Dec 10, 2026, 01_41_08 PM-1.png",
    "about",
    [640, 960, 1672],
  ],
  [
    "role-chess-king",
    "ChatGPT Image Dec 10, 2026, 01_41_09 PM-2.png",
    "about",
    [480, 800, 1280],
  ],
  [
    "web-development",
    "ChatGPT Image Dec 10, 2026, 01_41_10 PM-3.png",
    "about",
    [480, 800, 1200],
  ],
  [
    "search-visibility",
    "ChatGPT Image Dec 10, 2026, 01_41_12 PM-4.png",
    "about",
    [480, 800, 1200],
  ],
  [
    "agency-support",
    "ChatGPT Image Dec 10, 2026, 01_41_13 PM-5.png",
    "about",
    [480, 800, 1200],
  ],
  [
    "project-cta-dartboard",
    "ChatGPT Image Dec 10, 2026, 01_47_56 PM.png",
    "shared",
    [480, 800, 1200],
  ],
];
const manifest = [];
for (const [name, original, group, widths] of sources) {
  const input = await readFile(path.join(sourceDirectory, original));
  const metadata = await sharp(input).metadata();
  const directory = `public/images/${group}`;
  await mkdir(directory, { recursive: true });
  const outputs = [];
  for (const [index, width] of widths.entries()) {
    const file = `${directory}/${name}${index === widths.length - 1 ? "" : `-${width}`}.webp`;
    const result = await sharp(input)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 87, alphaQuality: 100, effort: 5 })
      .toFile(file);
    outputs.push({
      src: file.replace("public", ""),
      width: result.width,
      height: result.height,
      bytes: result.size,
    });
  }
  manifest.push({
    name,
    source: original,
    sha256: createHash("sha256").update(input).digest("hex"),
    sourceWidth: metadata.width,
    sourceHeight: metadata.height,
    hasAlpha: metadata.hasAlpha,
    outputs,
  });
}
await mkdir("docs", { recursive: true });
await writeFile(
  "docs/about-2-artwork.json",
  `${JSON.stringify(manifest, null, 2)}\n`,
);
console.log(
  JSON.stringify(
    manifest.map(({ name, hasAlpha, outputs }) => ({
      name,
      hasAlpha,
      outputs,
    })),
    null,
    2,
  ),
);
