import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright-core";
import sharp from "sharp";

// Capture our own published hero and its original SVGs; no stock/generated art.
const base = process.env.QA_BASE_URL || "http://127.0.0.1:3005";
const output = "public/images/curve";
await mkdir(output, { recursive: true });
await mkdir("qa-output/curve-polish/before", { recursive: true });
const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
try {
  const context = await browser.newContext({
    viewport: { width: 1600, height: 1000 },
  });
  await context.addInitScript(() =>
    sessionStorage.setItem("hamid-origin-v1", "seen"),
  );
  await context.route(
    (url) => url.origin !== base,
    (route) => route.abort(),
  );
  const page = await context.newPage();
  await page.goto(base);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1800);
  await page
    .locator(".hero img")
    .evaluateAll((images) =>
      Promise.all(images.map((i) => i.decode().catch(() => {}))),
    );
  const hero = await page
    .locator(".hero")
    .screenshot({ animations: "disabled" });
  await sharp(hero)
    .resize({ width: 1600 })
    .webp({ quality: 86 })
    .toFile(`${output}/hamid-gallery-hero.webp`);
  const info = await sharp(hero).metadata();
  console.log("Hero capture", info.width, info.height);
  for (const name of ["rocket", "plane", "code", "bulb"]) {
    const svg = await page
      .locator(`.hero-doodle-${name}`)
      .first()
      .evaluate((el) => {
        const clone = el.cloneNode(true);
        clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
        clone.removeAttribute("class");
        return clone.outerHTML
          .replaceAll("currentColor", "#b3b9b8")
          .replaceAll("var(--accent)", "#ff8651");
      });
    await sharp(Buffer.from(svg))
      .resize({ width: 512 })
      .webp({ lossless: true })
      .toFile(`${output}/hero-mark-${name}.webp`);
  }
  for (const width of [1440, 768, 390]) {
    await page.setViewportSize({ width, height: width < 768 ? 844 : 900 });
    await page.goto(`${base}/work/?curve=1`);
    await page.waitForSelector('[data-mode="WALK"]');
    await page.waitForTimeout(1300);
    await page.screenshot({
      path: `qa-output/curve-polish/before/walk-${width}.png`,
    });
    await page
      .locator(".curve-frame-control")
      .first()
      .evaluate((el) => el.click());
    await page.waitForSelector('[data-mode="PREVIEW"]');
    await page.waitForTimeout(300);
    await page.screenshot({
      path: `qa-output/curve-polish/before/preview-${width}.png`,
    });
  }
  await writeFile(
    `${output}/artwork-source.json`,
    JSON.stringify(
      {
        source: "Existing HAMID homepage hero and HeroArt.tsx SVG paths",
        captured: "2026-12-05",
        hero: { width: info.width, height: info.height },
        generated: false,
      },
      null,
      2,
    ) + "\n",
  );
} finally {
  await browser.close();
}
