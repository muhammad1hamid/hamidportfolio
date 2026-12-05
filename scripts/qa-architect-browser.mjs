import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";

const base = process.env.QA_BASE_URL || "http://127.0.0.1:3003";
const studio = "/labs/automation-architect/studio/";
const key = "hamid-labs-automation-architect-v2";
const out = "qa-output/architect";
await mkdir(`${out}/screens`, { recursive: true });
const require = createRequire(import.meta.url);
const { sampleProject } = require(
  path.resolve("qa-output/architect-engine/project.cjs"),
);
const { storageKey } = require(
  path.resolve("qa-output/architect-engine/persistence/project-storage.cjs"),
);
assert.equal(key, storageKey);
const records = [],
  errors = [],
  studioExternal = [];
const browser = await chromium.launch({
  executablePath:
    process.env.BROWSER_PATH ||
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
});
const contexts = [];
async function context(width = 1440, initialize) {
  const value = await browser.newContext({
    viewport: { width, height: width < 768 ? 844 : 1000 },
    reducedMotion: "reduce",
    acceptDownloads: true,
  });
  contexts.push(value);
  if (initialize) await value.addInitScript(initialize);
  await value.route(/https?:\/\/(?!127\.0\.0\.1|localhost)/, (r) => r.abort());
  const page = await value.newPage();
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("request", (r) => {
    if (
      page.url().includes(studio) &&
      !r.url().startsWith(base) &&
      !r.url().startsWith("data:")
    )
      studioExternal.push(r.url());
  });
  return page;
}
async function nav(page, name) {
  await page.evaluate(() => window.scrollTo(0, 0));
  const menu = page.getByRole("button", { name: "Open workspace navigation" });
  const button = page
    .getByRole("navigation", { name: "Automation workspace" })
    .getByRole("button", { name, exact: true });
  if (!(await button.isVisible())) await menu.click();
  await button.click();
  const heading = {
    "Project overview": /Plan a better way/,
    "Business discovery":
      /What kind of business|How does work arrive|What needs to improve|What is ready today/,
    Bottlenecks: /Where does work get stuck/,
    Opportunities: /Choose what is worth building/,
    "Workflow studio": /^Workflow studio$/,
    Simulator: /Test the path/,
    "Impact & readiness": /Understand the operational trade-off/,
    Blueprint: /From workflow to blueprint/,
  }[name];
  await page.getByRole("heading", { level: 1, name: heading }).waitFor();
}
async function saved(page) {
  await page.waitForFunction(
    () =>
      document.querySelector(".aa-save-status")?.textContent ===
      "Saved in this browser",
  );
  return page.evaluate((k) => JSON.parse(localStorage.getItem(k)), key);
}
async function fixture(page, industry = "restaurant", module = "overview") {
  const project = sampleProject(industry);
  project.preferences.module = module;
  await page.goto(base + studio, { waitUntil: "networkidle" });
  await page.locator(".aa-module h1").waitFor();
  await page.locator('input[type="file"]').setInputFiles({
    name: "sample-project.json",
    mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify(project)),
  });
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Replace workspace", exact: true })
    .click();
  await saved(page);
  return project;
}
async function check(name, work) {
  try {
    await work();
    records.push({ name, passed: true });
    console.log("PASS", name);
  } catch (error) {
    records.push({ name, passed: false, error: error.message });
    console.error("FAIL", name, error.message);
    throw error;
  }
}
async function axe(page, label) {
  const result = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  await writeFile(
    `${out}/axe-${label}.json`,
    JSON.stringify(result.violations, null, 2),
  );
  assert.deepEqual(
    result.violations.map((v) => ({
      id: v.id,
      targets: v.nodes.map((n) => n.target),
    })),
    [],
    `axe ${label}`,
  );
}
async function run(page, scenario = "success") {
  await page.getByLabel("Sample scenario").selectOption(scenario);
  await page.getByRole("button", { name: "Run scenario", exact: true }).click();
  await page.waitForFunction(() =>
    /handoff|completed|failed/.test(
      document.querySelector(".aa-simulation-controls strong")?.textContent ||
        "",
    ),
  );
  const project = await saved(page);
  return project.simulations[
    project.preferences.workflowId || project.workflows[0].id
  ];
}
async function download(page, button, filename) {
  const waiting = page.waitForEvent("download");
  await button.click();
  const file = await waiting;
  assert.equal(await file.failure(), null);
  await file.saveAs(`${out}/${filename}`);
  return readFile(`${out}/${filename}`);
}

try {
  await check(
    "Public Labs and product HTML, functional live preview and fresh-document studio entry",
    async () => {
      const page = await context();
      for (const route of ["/labs/", "/labs/automation-architect/"]) {
        const response = await page.goto(base + route, {
          waitUntil: "networkidle",
        });
        assert.equal(response.status(), 200);
        assert.equal(await page.locator("main h1").count(), 1);
        assert.equal(
          await page.locator('meta[name="robots"][content*="noindex"]').count(),
          0,
        );
        await axe(page, route === "/labs/" ? "labs" : "product");
      }
      await page.getByRole("button", { name: "Clinic", exact: true }).click();
      assert.match(
        await page.locator(".aa-preview-workflow-title").innerText(),
        /appointment|booking/i,
      );
      await page
        .getByRole("button", { name: "Run sample", exact: true })
        .click();
      assert.match(
        await page.locator(".aa-preview-result").innerText(),
        /actual graph steps visited/,
      );
      await page.getByLabel("Try an unavailable result").check();
      await page
        .getByRole("button", { name: "Run sample", exact: true })
        .click();
      await page.getByText("Inspect the actual execution").click();
      assert.match(await page.locator(".aa-preview-log").innerText(), /false/);
      const before = await page.evaluate(() => performance.timeOrigin);
      await page
        .getByRole("link", { name: "Build my automation plan", exact: false })
        .first()
        .click();
      await page.locator(".aa-module h1").waitFor();
      assert.notEqual(
        await page.evaluate(() => performance.timeOrigin),
        before,
      );
      assert.equal(
        await page.locator(".navigation,.footer,.cursor").count(),
        0,
        "private workspace excludes marketing shell",
      );
    },
  );

  const restaurant = await context();
  await check(
    "Restaurant: real discovery, adaptive questions, bottlenecks, recommendations and accepted workflow",
    async () => {
      await restaurant.goto(base + studio, { waitUntil: "networkidle" });
      await nav(restaurant, "Business discovery");
      await restaurant
        .getByLabel("Business name (optional)", { exact: false })
        .fill("Synthetic kitchen — private planning canary");
      await restaurant
        .getByRole("radio", { name: /Restaurant & café/ })
        .check();
      await restaurant
        .getByRole("button", { name: "Continue", exact: true })
        .click();
      await restaurant
        .getByLabel("Operating model", { exact: true })
        .selectOption("Mixed operations");
      await restaurant.getByLabel("Team size", { exact: true }).fill("4");
      await restaurant
        .getByLabel("Daily enquiries / tasks", { exact: true })
        .fill("24");
      await restaurant
        .getByLabel("Working days per month", { exact: true })
        .fill("26");
      await restaurant
        .getByRole("checkbox", { name: "WhatsApp", exact: true })
        .check();
      await restaurant
        .getByRole("checkbox", { name: "Website / form", exact: true })
        .check();
      await restaurant
        .getByRole("button", { name: "Continue", exact: true })
        .click();
      await restaurant
        .getByRole("checkbox", { name: "Reduce repetitive work", exact: true })
        .check();
      await restaurant
        .getByRole("checkbox", {
          name: "Respond more consistently",
          exact: true,
        })
        .check();
      await restaurant
        .getByLabel("Budget preference", { exact: false })
        .selectOption("balanced");
      const adaptive = restaurant.locator(".aa-adaptive select");
      for (let i = 0; i < (await adaptive.count()); i++)
        await adaptive.nth(i).selectOption("yes");
      assert.ok((await adaptive.count()) >= 4);
      await restaurant
        .getByRole("button", { name: "Continue", exact: true })
        .click();
      for (const control of await restaurant
        .locator(".aa-readiness-fields select")
        .all())
        await control.selectOption("2");
      await restaurant
        .getByRole("button", { name: "Find bottlenecks", exact: true })
        .click();
      for (const name of [
        "Repeated customer questions",
        "Manual appointment coordination",
      ]) {
        const item = restaurant
          .locator(".aa-bottleneck")
          .filter({ has: restaurant.locator("strong", { hasText: name }) });
        await item.getByRole("checkbox").check();
        await item
          .getByLabel(`${name}: times per day`, { exact: true })
          .fill("10");
        await item
          .getByLabel(`${name}: minutes per occurrence`, { exact: true })
          .fill("5");
        await item
          .getByLabel(`${name}: impact severity`, { exact: true })
          .selectOption("4");
      }
      await restaurant
        .getByRole("button", { name: "Review opportunities", exact: true })
        .click();
      const booking = restaurant.locator(".aa-recommendation").filter({
        has: restaurant.getByRole("heading", {
          name: "Table reservation requests",
          exact: true,
        }),
      });
      assert.ok(await booking.count());
      await booking
        .getByRole("button", { name: "Add to blueprint", exact: true })
        .click();
      const faq = restaurant.locator(".aa-recommendation").filter({
        has: restaurant.getByRole("heading", {
          name: "Website FAQ assistant",
          exact: true,
        }),
      });
      await faq.getByRole("checkbox", { name: "Compare", exact: true }).check();
      await booking
        .getByRole("checkbox", { name: "Compare", exact: true })
        .check();
      assert.equal(
        await restaurant.locator(".aa-comparison tbody tr").count(),
        2,
      );
      await booking
        .getByRole("button", { name: "Open workflow", exact: true })
        .click();
      const state = await saved(restaurant);
      assert.equal(state.profile.industry, "restaurant");
      assert.equal(state.workflows.length, 1);
      assert.equal(state.profile.dailyVolume, 24);
    },
  );
  await check(
    "Node editing, undo/redo, duplicate/remove, validation and React Flow drag/connect",
    async () => {
      const first = restaurant.locator(".aa-explorer-node").first();
      await first.click();
      await restaurant
        .getByLabel("Step title", { exact: true })
        .fill("Receive a reviewed enquiry");
      await restaurant
        .getByRole("button", { name: "Close step settings" })
        .click();
      await restaurant
        .getByRole("button", { name: "Undo", exact: true })
        .click();
      assert.ok(
        !(await first.innerText()).includes("Receive a reviewed enquiry"),
      );
      await restaurant
        .getByRole("button", { name: "Redo", exact: true })
        .click();
      assert.ok(
        (await first.innerText()).includes("Receive a reviewed enquiry"),
      );
      await first.click();
      await restaurant
        .getByRole("button", { name: "Duplicate", exact: true })
        .click();
      await restaurant
        .getByRole("button", { name: "Close step settings" })
        .click();
      assert.ok(
        !(await restaurant
          .getByRole("button", { name: "Test this workflow", exact: true })
          .isEnabled()),
      );
      await restaurant
        .getByRole("button", { name: "Undo", exact: true })
        .click();
      assert.ok(
        await restaurant
          .getByRole("button", { name: "Test this workflow", exact: true })
          .isEnabled(),
      );
      await restaurant
        .getByRole("button", { name: "Canvas", exact: true })
        .click();
      await restaurant.waitForSelector(".aa-flow-node");
      let state = await saved(restaurant);
      const workflow = state.workflows[0];
      const node = restaurant.locator(
        `.react-flow__node[data-id="${workflow.nodes[0].id}"]`,
      );
      await node.scrollIntoViewIfNeeded();
      const box = await node.boundingBox();
      assert.ok(box);
      await restaurant.mouse.move(
        box.x + box.width / 2,
        box.y + box.height / 2,
      );
      await restaurant.mouse.down();
      await restaurant.mouse.move(
        box.x + box.width / 2 + 45,
        box.y + box.height / 2 + 15,
        { steps: 8 },
      );
      await restaurant.mouse.up();
      const dragged = await saved(restaurant);
      assert.notDeepEqual(
        dragged.workflows[0].nodes[0].position,
        workflow.nodes[0].position,
      );
      await restaurant
        .getByRole("button", { name: "Auto layout", exact: true })
        .click();
      // Remove/reconnect an actual edge through accessible HTML, then exercise handles.
      await restaurant.getByText(/Connect steps without dragging/).click();
      await restaurant
        .getByRole("button", {
          name: /Remove next connection from Receive a reviewed enquiry/,
        })
        .click();
      assert.ok(
        !(await restaurant
          .getByRole("button", { name: "Test this workflow", exact: true })
          .isEnabled()),
      );
      await restaurant
        .getByLabel("From step", { exact: true })
        .selectOption(workflow.nodes[0].id);
      await restaurant
        .getByLabel("To step", { exact: true })
        .selectOption(workflow.nodes[1].id);
      await restaurant
        .getByRole("button", { name: "Connect", exact: true })
        .click();
      assert.ok(
        await restaurant
          .getByRole("button", { name: "Test this workflow", exact: true })
          .isEnabled(),
      );
      await restaurant
        .getByRole("button", {
          name: /Remove next connection from Receive a reviewed enquiry/,
        })
        .click();
      await restaurant.locator(".aa-canvas").scrollIntoViewIfNeeded();
      await restaurant
        .getByRole("button", { name: "Fit workflow", exact: true })
        .click();
      await restaurant.evaluate(
        () =>
          new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(resolve)),
          ),
      );
      const from = await restaurant
        .locator(
          `.react-flow__node[data-id="${workflow.nodes[0].id}"] [data-handleid="next"]`,
        )
        .boundingBox();
      const to = await restaurant
        .locator(
          `.react-flow__node[data-id="${workflow.nodes[1].id}"] [data-handleid="input"]`,
        )
        .boundingBox();
      assert.ok(from && to);
      await restaurant.mouse.move(
        from.x + from.width / 2,
        from.y + from.height / 2,
      );
      await restaurant.mouse.down();
      await restaurant.mouse.move(to.x + to.width / 2, to.y + to.height / 2, {
        steps: 12,
      });
      await restaurant.mouse.up();
      await restaurant.waitForFunction(
        () =>
          document.querySelector(".aa-validation h2")?.textContent ===
          "Workflow structure is valid",
      );
      await restaurant.screenshot({
        path: `${out}/screens/studio-desktop-canvas.png`,
      });
      await axe(restaurant, "workflow-canvas");
    },
  );
  await check(
    "Restaurant scenarios follow edited graph: supported, missing, unavailable and integration failure",
    async () => {
      await nav(restaurant, "Simulator");
      const success = await run(restaurant);
      assert.equal(success.status, "handoff");
      assert.ok(success.integrationOutputs.length > 0);
      const missing = await run(restaurant, "missing");
      assert.equal(missing.status, "handoff");
      assert.ok(missing.visitedNodes.length < success.visitedNodes.length);
      const unavailable = await run(restaurant, "unavailable");
      assert.equal(unavailable.status, "handoff");
      assert.ok(
        !unavailable.integrationOutputs.some((o) =>
          /pending.*reservation/i.test(o.output),
        ),
      );
      const failed = await run(restaurant, "integration-error");
      assert.equal(failed.status, "handoff");
      assert.ok(failed.executionLog.some((e) => e.state === "failed"));
      await restaurant
        .getByRole("button", { name: "Reset", exact: true })
        .click();
      await restaurant
        .getByRole("button", { name: "Step once", exact: true })
        .click();
      const stepped = await saved(restaurant);
      assert.equal(
        stepped.simulations[stepped.preferences.workflowId].visitedNodes.length,
        1,
      );
      await axe(restaurant, "simulator");
    },
  );
  await check(
    "Impact, invalid/zero/negative estimates, real downloads, print report and reviewed contact transfer",
    async () => {
      await nav(restaurant, "Impact & readiness");
      const values = {
        "Daily tasks in this shared pool": "24",
        "Current minutes per task": "5",
        "Working days per month": "26",
        "Assumed automation coverage (%)": "60",
        "Assumed time reduction (%)": "70",
        "Human review minutes per eligible task": "1",
        "Staff hourly time value": "1000",
        "One-time implementation cost estimate": "50000",
        "Monthly operating cost estimate": "3000",
      };
      for (const [label, value] of Object.entries(values))
        await restaurant.getByLabel(label, { exact: false }).fill(value);
      assert.equal(
        await restaurant.locator(".aa-lead-figure strong").innerText(),
        "15.6",
      );
      await restaurant
        .getByLabel("Human review minutes per eligible task", { exact: true })
        .fill("20");
      assert.match(
        await restaurant.locator(".aa-lead-figure strong").innerText(),
        /^-/,
      );
      await restaurant
        .getByLabel("Daily tasks in this shared pool", { exact: true })
        .fill("0");
      assert.equal(
        await restaurant.locator(".aa-lead-figure strong").innerText(),
        "0.0",
      );
      await restaurant
        .getByLabel("Assumed automation coverage (%)", { exact: false })
        .fill("101");
      assert.match(
        await restaurant.locator(".aa-impact-results").innerText(),
        /must be between/,
      );
      for (const [label, value] of Object.entries(values))
        await restaurant.getByLabel(label, { exact: false }).fill(value);
      await restaurant
        .getByLabel("Currency", { exact: false })
        .selectOption("EUR");
      assert.equal(
        await restaurant
          .getByLabel("Staff hourly time value", { exact: true })
          .inputValue(),
        "1000",
      );
      await nav(restaurant, "Blueprint");
      await restaurant.locator("#architect-print-report").waitFor();
      const pdf = await download(
        restaurant,
        restaurant.getByRole("button", {
          name: "Download blueprint PDF",
          exact: true,
        }),
        "browser-blueprint.pdf",
      );
      assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");
      assert.ok(pdf.length > 30000);
      const json = await download(
        restaurant,
        restaurant.getByRole("button", {
          name: "Export editable JSON",
          exact: true,
        }),
        "browser-project.json",
      );
      const exported = JSON.parse(json);
      assert.equal(exported.impact.currency, "EUR");
      assert.ok(
        exported.workflows[0].nodes.some(
          (n) => n.title === "Receive a reviewed enquiry",
        ),
      );
      const svg = await download(
        restaurant,
        restaurant.getByRole("button", { name: /diagram \(SVG\)/ }).first(),
        "browser-workflow.svg",
      );
      assert.match(svg.toString(), /<svg/);
      await restaurant.emulateMedia({ media: "print" });
      await restaurant.pdf({
        path: `${out}/printable-report.pdf`,
        printBackground: true,
      });
      await restaurant.emulateMedia({ media: "screen" });
      await restaurant
        .getByText("Review a summary for WhatsApp", { exact: true })
        .click();
      assert.equal(
        await restaurant
          .getByRole("link", { name: /Open my reviewed message/ })
          .count(),
        0,
      );
      assert.ok(
        !(await restaurant
          .getByRole("button", {
            name: "Prepare reviewed WhatsApp message",
            exact: true,
          })
          .isEnabled()),
      );
      await restaurant
        .getByLabel("Summary you choose to share", { exact: true })
        .fill("A reviewed synthetic implementation request.");
      await restaurant
        .getByRole("checkbox", { name: /I reviewed this summary/ })
        .check();
      await restaurant
        .getByRole("button", {
          name: "Prepare reviewed WhatsApp message",
          exact: true,
        })
        .click();
      const href = await restaurant
        .getByRole("link", { name: /Open my reviewed message/ })
        .getAttribute("href");
      assert.match(href, /wa\.me\/923356709222/);
      assert.equal(
        new URL(href).searchParams.get("text"),
        "A reviewed synthetic implementation request.",
      );
      assert.ok(!new URL(restaurant.url()).searchParams.toString());
      await axe(restaurant, "blueprint");
    },
  );

  await check(
    "Real estate: condition edits change simulation, prior answers preserve customization, JSON restores",
    async () => {
      const page = await context();
      const original = await fixture(page, "real-estate", "simulator");
      const before = await run(page);
      await nav(page, "Workflow studio");
      const decision = original.workflows[0].nodes.find(
        (n) => n.kind === "condition" && n.config.field === "budget",
      );
      assert.ok(decision);
      await page
        .locator(".aa-explorer-node")
        .filter({ hasText: decision.title })
        .click();
      await page
        .getByLabel("Condition field", { exact: true })
        .selectOption("budget");
      await page.getByLabel("Operator", { exact: true }).selectOption("gte");
      await page
        .getByLabel("Comparison value", { exact: false })
        .fill("999999");
      await page.getByRole("button", { name: "Close step settings" }).click();
      await nav(page, "Simulator");
      const after = await run(page);
      assert.notDeepEqual(after.visitedNodes, before.visitedNodes);
      assert.ok(after.visitedNodes.length < before.visitedNodes.length);
      await nav(page, "Business discovery");
      await page
        .getByRole("radio", { name: /Other \/ custom business/ })
        .check();
      await nav(page, "Workflow studio");
      assert.match(
        await page.locator(".aa-notice-warning").innerText(),
        /manual edits are preserved/,
      );
      assert.ok(
        (await saved(page)).workflows[0].nodes.some(
          (n) => n.config.value === "999999",
        ),
      );
      await nav(page, "Blueprint");
      const json = await download(
        page,
        page.getByRole("button", { name: "Export editable JSON", exact: true }),
        "property-project.json",
      );
      await page.reload({ waitUntil: "networkidle" });
      assert.equal((await saved(page)).profile.industry, "other");
      const count = (await saved(page)).workflows[0].nodes.length;
      await page.locator('input[type="file"]').setInputFiles({
        name: "invalid.json",
        mimeType: "application/json",
        buffer: Buffer.from('{"__proto__":{}}'),
      });
      assert.match(
        await page.locator(".aa-main-workspace > .aa-notice-error").innerText(),
        /Unsafe/,
      );
      assert.equal((await saved(page)).workflows[0].nodes.length, count);
      await page.locator('input[type="file"]').setInputFiles({
        name: "project.json",
        mimeType: "application/json",
        buffer: json,
      });
      await page
        .getByRole("dialog")
        .getByRole("button", { name: "Replace workspace", exact: true })
        .click();
      assert.equal((await saved(page)).workflows[0].nodes.length, count);
    },
  );
  await check(
    "Clinic and custom workflows retain honest scope, human endpoint and functioning graph operations",
    async () => {
      const page = await context();
      await fixture(page, "clinic", "simulator");
      const result = await run(page);
      assert.equal(result.status, "handoff");
      assert.match(result.conversation.at(-1).text, /reception|clinic/i);
      await nav(page, "Blueprint");
      assert.match(
        await page.locator(".aa-blueprint").innerText(),
        /medical|administrative/i,
      );
      await fixture(page, "restaurant", "workflow");
      await page
        .getByRole("button", { name: "New custom workflow", exact: true })
        .click();
      assert.ok(
        await page
          .getByRole("button", { name: "Test this workflow", exact: true })
          .isEnabled(),
      );
      await page
        .getByRole("button", { name: "Test this workflow", exact: true })
        .click();
      assert.equal((await run(page)).status, "completed");
      await nav(page, "Workflow studio");
      await page
        .getByLabel("New step type", { exact: true })
        .selectOption("condition");
      await page.getByRole("button", { name: "Add step", exact: true }).click();
      await page.getByRole("button", { name: "Close step settings" }).click();
      assert.ok(
        !(await page
          .getByRole("button", { name: "Test this workflow", exact: true })
          .isEnabled()),
      );
      await page.getByRole("button", { name: "Undo", exact: true }).click();
      assert.ok(
        await page
          .getByRole("button", { name: "Test this workflow", exact: true })
          .isEnabled(),
      );
      await page.getByRole("button", { name: "Reset", exact: true }).click();
      await page
        .getByRole("dialog")
        .getByRole("button", { name: "Cancel", exact: true })
        .click();
      assert.equal(await page.getByRole("dialog").count(), 0);
    },
  );

  await check(
    "Corrupted storage, unavailable storage, clear/new confirmations and PDF failure remain truthful",
    async () => {
      const page = await context(390, () =>
        localStorage.setItem("hamid-labs-automation-architect-v2", "corrupted"),
      );
      await page.goto(base + studio, { waitUntil: "networkidle" });
      assert.match(
        await page
          .locator(".aa-main-workspace > .aa-notice-warning")
          .innerText(),
        /JSON|saved|restore/i,
      );
      assert.equal(
        await page.evaluate((k) => localStorage.getItem(k), key),
        "corrupted",
      );
      const blocked = await context(390, () => {
        Storage.prototype.setItem = function () {
          throw new DOMException("Quota exceeded", "QuotaExceededError");
        };
      });
      await blocked.goto(base + studio, { waitUntil: "networkidle" });
      await blocked.waitForFunction(() =>
        /Not saved/.test(
          document.querySelector(".aa-save-status")?.textContent || "",
        ),
      );
      assert.match(
        await blocked
          .locator(".aa-main-workspace > .aa-notice-warning")
          .innerText(),
        /storage|save|quota|download/i,
      );
      const normal = await context();
      await fixture(normal, "restaurant", "blueprint");
      await normal.route("**/fonts/architect/Manrope.ttf", (r) =>
        r.fulfill({ status: 503, body: "Unavailable" }),
      );
      await normal
        .getByRole("button", { name: "Download blueprint PDF", exact: true })
        .click();
      await normal.locator(".aa-module > .aa-notice-error").waitFor();
      assert.match(
        await normal.locator(".aa-module > .aa-notice-error").innerText(),
        /font could not load/,
      );
      await normal
        .getByRole("button", { name: "Clear saved project", exact: true })
        .click();
      await normal
        .getByRole("dialog")
        .getByRole("button", { name: "Cancel", exact: true })
        .click();
      assert.ok((await saved(normal)).workflows.length);
      await normal
        .getByRole("button", { name: "Clear saved project", exact: true })
        .click();
      await normal
        .getByRole("dialog")
        .getByRole("button", { name: "Clear saved project", exact: true })
        .click();
      assert.equal(
        await normal.evaluate((k) => localStorage.getItem(k), key),
        null,
      );
    },
  );

  await check(
    "Responsive modules, keyboard editing and touch-friendly inspector across all nine required widths",
    async () => {
      const page = await context();
      await fixture(page);
      const modules = [
        "Project overview",
        "Business discovery",
        "Bottlenecks",
        "Opportunities",
        "Workflow studio",
        "Simulator",
        "Impact & readiness",
        "Blueprint",
      ];
      const dimensions = [];
      for (const width of [320, 360, 390, 430, 768, 1024, 1280, 1440, 1920]) {
        await page.setViewportSize({ width, height: width < 768 ? 844 : 1000 });
        for (const module of modules) {
          await nav(page, module);
          const overflow = await page.evaluate(
            () => document.documentElement.scrollWidth - innerWidth,
          );
          assert.ok(overflow <= 1, `${width} ${module} overflow ${overflow}`);
          assert.ok(await page.locator(".aa-module h1").isVisible());
          dimensions.push({ width, module, overflow });
          if (
            [390, 768, 1440].includes(width) &&
            [
              "Project overview",
              "Workflow studio",
              "Impact & readiness",
            ].includes(module)
          )
            await page.screenshot({
              path: `${out}/screens/${width}-${module.toLowerCase().replaceAll(/[^a-z]+/g, "-")}.png`,
            });
        }
        if (width === 390) {
          await nav(page, "Workflow studio");
          await page.locator(".aa-explorer-node").first().focus();
          await page.keyboard.press("Enter");
          assert.ok(
            await page.getByLabel("Step title", { exact: true }).isVisible(),
          );
          await page
            .getByLabel("Step title", { exact: true })
            .fill("Mobile-edited enquiry");
          const box = await page.locator(".aa-inspector").boundingBox();
          assert.ok(box.x >= 0 && box.width <= 390 && box.y >= 0);
          await page.screenshot({
            path: `${out}/screens/mobile-step-inspector.png`,
          });
          await axe(page, "mobile-inspector");
          await page.keyboard.press("Escape");
          assert.equal(await page.locator(".aa-inspector").count(), 0);
          await nav(page, "Simulator");
          assert.equal((await run(page)).status, "handoff");
          await nav(page, "Impact & readiness");
          await page
            .getByLabel("Daily tasks in this shared pool", { exact: true })
            .fill("18");
          await nav(page, "Blueprint");
          const pdf = await download(
            page,
            page.getByRole("button", {
              name: "Download blueprint PDF",
              exact: true,
            }),
            "mobile-blueprint.pdf",
          );
          assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");
          await axe(page, "mobile-blueprint");
        }
      }
      await writeFile(
        `${out}/responsive.json`,
        JSON.stringify(dimensions, null, 2),
      );
      const publicWidths = [];
      for (const route of ["/labs/", "/labs/automation-architect/"])
        for (const width of [320, 360, 390, 430, 768, 1024, 1280, 1440, 1920]) {
          await page.setViewportSize({ width, height: 1000 });
          await page.goto(base + route, {
            waitUntil: "networkidle",
          });
          assert.ok(
            await page.evaluate(
              () => document.documentElement.scrollWidth <= innerWidth + 1,
            ),
          );
          publicWidths.push({
            route,
            width,
            overflow: await page.evaluate(
              () => document.documentElement.scrollWidth - innerWidth,
            ),
          });
          if (width === 390 || width === 1440) {
            await page.screenshot({
              path: `${out}/screens/${route === "/labs/" ? "labs" : "product"}-${width}.png`,
              fullPage: true,
            });
            await axe(
              page,
              `${route === "/labs/" ? "labs" : "product"}-${width}`,
            );
          }
        }
      await writeFile(
        `${out}/responsive-public.json`,
        JSON.stringify(publicWidths, null, 2),
      );
    },
  );
  await check(
    "Studio indexing, analytics isolation with saved consent and no automatic private-data transfer",
    async () => {
      const page = await context(390, () =>
        localStorage.setItem(
          "hamid-analytics-preferences",
          JSON.stringify({ google: true, clarity: true }),
        ),
      );
      const response = await page.goto(base + studio, {
        waitUntil: "networkidle",
      });
      assert.match(await response.headerValue("x-robots-tag"), /noindex/);
      assert.match(
        await page.locator('meta[name="robots"]').getAttribute("content"),
        /noindex/,
      );
      assert.equal(
        await page
          .locator(
            'script[src*="ahrefs"],script[src*="googletagmanager"],script[src*="clarity"],.navigation,.footer',
          )
          .count(),
        0,
      );
      assert.equal(
        await page.evaluate(() => Boolean(window.hamidGoogleAnalyticsAllowed)),
        false,
      );
      const sitemap = await (await fetch(base + "/sitemap.xml")).text();
      assert.ok(!sitemap.includes(studio));
      assert.ok(sitemap.includes("/labs/automation-architect/"));
      assert.deepEqual(studioExternal, []);
      // Exercise the production-origin GTM branch without touching production or
      // transmitting inputs: proxy only public static assets to the local build.
      const production = await browser.newContext({
        viewport: { width: 390, height: 844 },
        reducedMotion: "no-preference",
      });
      contexts.push(production);
      await production.addInitScript(() =>
        localStorage.setItem(
          "hamid-analytics-preferences",
          JSON.stringify({ google: true, clarity: true }),
        ),
      );
      const thirdParties = [];
      await production.route("**/*", async (route) => {
        const url = new URL(route.request().url());
        if (url.origin !== "https://itshamid.com") {
          thirdParties.push(url.href);
          await route.abort();
          return;
        }
        const response = await fetch(base + url.pathname + url.search);
        await route.fulfill({
          status: response.status,
          headers: {
            "content-type":
              response.headers.get("content-type") || "text/plain",
          },
          body: Buffer.from(await response.arrayBuffer()),
        });
      });
      const privatePage = await production.newPage();
      await privatePage.goto("https://itshamid.com" + studio, {
        waitUntil: "networkidle",
      });
      await privatePage.locator(".aa-module h1").waitFor();
      assert.equal(
        await privatePage.evaluate(() =>
          Boolean(
            window.hamidOrigin || document.documentElement.dataset.originIntro,
          ),
        ),
        false,
        "direct studio entry never starts the portfolio curtain",
      );
      assert.equal(
        await privatePage.evaluate(() =>
          Boolean(
            window.hamidGoogleAnalyticsAllowed || window.hamidGoogleTagLoaded,
          ),
        ),
        false,
      );
      assert.deepEqual(
        thirdParties,
        [],
        "saved consent never starts third-party code on a private studio document",
      );
      assert.deepEqual(errors, []);
    },
  );
} catch (error) {
  console.error(error.stack);
  for (const [i, c] of contexts.entries())
    for (const p of c.pages()) {
      try {
        await p.screenshot({ path: `${out}/screens/failure-${i}.png` });
        console.error(
          "Failure state",
          i,
          await p.locator(".aa-announcement,.aa-validation").allTextContents(),
        );
      } catch {
        /* Preserve the original failure. */
      }
    }
  process.exitCode = 1;
} finally {
  await writeFile(
    `${out}/browser-report.json`,
    JSON.stringify({ base, records, errors, studioExternal }, null, 2),
  );
  for (const c of contexts) await c.close();
  await browser.close();
}
console.log(
  `${records.filter((r) => r.passed).length}/${records.length} browser journey groups passed.`,
);
