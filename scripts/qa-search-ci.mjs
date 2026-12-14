import { spawn } from "node:child_process";
import { once } from "node:events";
import { chromium } from "playwright-core";

const port = "3014",
  base = `http://127.0.0.1:${port}`;
const env = {
  ...process.env,
  PORT: port,
  QA_BASE_URL: base,
  BROWSER_PATH:
    process.env.BROWSER_PATH ||
    (process.platform === "win32"
      ? "C:/Program Files/Google/Chrome/Application/chrome.exe"
      : chromium.executablePath()),
};
const server = spawn(process.execPath, ["scripts/serve.mjs"], {
  env,
  stdio: ["ignore", "pipe", "inherit"],
});
let exited = false;
server.on("exit", () => {
  exited = true;
});
server.on("error", (error) => {
  console.error(error);
  exited = true;
});
try {
  let ready = false;
  for (let attempt = 0; attempt < 100; attempt++) {
    if (exited) throw new Error("QA production server exited before readiness");
    try {
      ready = (await fetch(`${base}/sitemap.xml`)).ok;
    } catch {}
    if (ready) break;
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
  if (!ready) throw new Error("QA production server did not become ready");
  for (const script of [
    "scripts/qa-search-policy.mjs",
    "scripts/qa-image-sitemap.mjs",
    "scripts/qa-seo.mjs",
    "scripts/seo-audit.mjs",
    "scripts/qa-image-seo.mjs",
    "scripts/qa-search-ux.mjs",
    "scripts/qa-answer-readiness.mjs",
    "scripts/qa-growth-overview.mjs",
    "scripts/qa-about-overview.mjs",
    "scripts/qa-interactive-capabilities.mjs",
    "scripts/qa-centered-layout.mjs",
  ]) {
    const test = spawn(process.execPath, [script], { env, stdio: "inherit" });
    const [code] = await once(test, "exit");
    if (code !== 0) throw new Error(`${script} exited with ${code}`);
  }
} finally {
  if (!exited) {
    const closed = once(server, "exit");
    server.kill();
    await closed;
  }
}
