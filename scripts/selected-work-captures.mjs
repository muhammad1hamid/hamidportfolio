import { chromium } from "playwright-core";
import { mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";
import { projects } from "./lib/project-inventory.mjs";

const ids = [
  "bridal-house",
  "realnet-property",
  "ink-grail",
  "qadeer-jewellers",
  "dylan-seedin",
  "classic-detailers",
];
const output = "qa-output/selected-work";
await mkdir(output, { recursive: true });
await mkdir("public/images/projects/scroll", { recursive: true });
const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
const sources = [];
try {
  const before = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
    reducedMotion: "reduce",
  });
  await before.addInitScript(() =>
    sessionStorage.setItem("hamid-origin-v1", "seen"),
  );
  await before.goto("https://itshamid.com/", {
    waitUntil: "domcontentloaded",
    timeout: 60000,
  });
  await before.locator("#work").scrollIntoViewIfNeeded();
  await before.waitForTimeout(1000);
  await before
    .locator("#work")
    .screenshot({ path: `${output}/before-1440.png` });
  await before.close();
  for (const id of ids) {
    const project = projects.find((p) => p.id === id);
    const page = await browser.newPage({
      viewport: { width: 1440, height: 960 },
      deviceScaleFactor: 1,
      reducedMotion: "reduce",
    });
    await page.goto(project.liveUrl, {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(1800);
    for (let y = 400; y <= 3000; y += 400) {
      await page.evaluate(
        (y) => window.scrollTo({ top: y, behavior: "instant" }),
        y,
      );
      await page.waitForTimeout(240);
    }
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.waitForTimeout(900);
    const height = await page.evaluate(() =>
      Math.min(2880, document.documentElement.scrollHeight),
    );
    const png = await page.screenshot({
      fullPage: true,
      clip: { x: 0, y: 0, width: 1440, height },
    });
    const file = `public/images/projects/scroll/${id}.webp`;
    const dimensions = await sharp(png).metadata();
    if (dimensions.height !== height)
      throw new Error(`Capture was clipped for ${id}`);
    await sharp(png).webp({ quality: 84 }).toFile(file);
    sources.push({
      id,
      source: project.liveUrl,
      captured: "2026-12-06",
      width: 1440,
      height,
      file,
    });
    console.log(`${id}: 1440 x ${height}`);
    await page.close();
  }
  await writeFile(
    `${output}/capture-sources.json`,
    JSON.stringify(sources, null, 2),
  );
} finally {
  await browser.close();
}
