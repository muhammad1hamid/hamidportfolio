import sharp from "sharp";
import { createHash } from "node:crypto";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

// Manual preparation only: deployment builds use the committed optimized assets.
// node scripts/services-artwork.mjs --source ".../Premium Dark Studio Services Asset Grid-3.png"
const source = process.argv[process.argv.indexOf("--source") + 1];
if (!process.argv.includes("--source") || !source)
  throw new Error("Provide --source with the approved Services artwork sheet.");
const input = await readFile(source);
const metadata = await sharp(input).metadata();
if (metadata.width !== 1672 || metadata.height !== 941)
  throw new Error(
    "Unexpected sheet dimensions; review crop coordinates before extracting.",
  );
const directory = "public/images/services";
await mkdir(directory, { recursive: true });
const crops = {
  "hero-hamid-sculpture": { left: 2, top: 2, width: 646, height: 389 },
  "web-experiences": { left: 666, top: 2, width: 497, height: 389 },
  "growth-engine": { left: 1178, top: 2, width: 491, height: 389 },
  "smart-systems": { left: 2, top: 408, width: 484, height: 335 },
  "ai-conversations": { left: 503, top: 408, width: 459, height: 335 },
  "hamid-labs-workflow": { left: 980, top: 408, width: 690, height: 335 },
};
const assets = {};
for (const [name, crop] of Object.entries(crops)) {
  const file = `${directory}/${name}.webp`;
  await sharp(input)
    .extract(crop)
    .webp({ quality: 89, effort: 5 })
    .toFile(file);
  const variants = [];
  for (const width of [320, 480, 640].filter((width) => width < crop.width)) {
    const variant = `${directory}/${name}-${width}.webp`;
    await sharp(input)
      .extract(crop)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 87, effort: 5 })
      .toFile(variant);
    variants.push({
      src: variant.replace(/^public/, ""),
      width,
      bytes: (await readFile(variant)).length,
    });
  }
  const bytes = (await readFile(file)).length;
  assets[name] = {
    src: file.replace(/^public/, ""),
    width: crop.width,
    height: crop.height,
    bytes,
    variants,
  };
}
await writeFile(
  "data/services-artwork.json",
  JSON.stringify(assets, null, 2) + "\n",
);
await writeFile(
  "docs/services-artwork-manifest.json",
  JSON.stringify(
    {
      source: path.basename(source),
      sourceSha256: createHash("sha256").update(input).digest("hex"),
      dimensions: { width: metadata.width, height: metadata.height },
      treatment:
        "Six independently cropped panels; separator lines excluded. No upscaling, replacement imagery or invented product metrics.",
      crops,
      assets,
    },
    null,
    2,
  ) + "\n",
);
console.log(
  JSON.stringify(
    {
      source: path.basename(source),
      assets,
      totalBytes: Object.values(assets).reduce(
        (total, asset) =>
          total +
          asset.bytes +
          asset.variants.reduce((sum, variant) => sum + variant.bytes, 0),
        0,
      ),
    },
    null,
    2,
  ),
);
