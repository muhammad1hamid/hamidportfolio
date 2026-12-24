import assert from "node:assert/strict";
import { mkdir, readFile } from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright-core";

const base = process.env.QA_BASE_URL || "http://127.0.0.1:3037";
const route = "/tools/client-outreach-planner/";
const output = "qa-output/outreach";
const browser = await chromium.launch({
  executablePath:
    process.env.BROWSER_PATH ||
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
const errors = [];
await mkdir(output, { recursive: true });

async function open(width, clipboard = false) {
  const context = await browser.newContext({
    viewport: { width, height: width < 800 ? 844 : 970 },
    reducedMotion: "reduce",
    acceptDownloads: true,
    permissions: clipboard ? ["clipboard-read", "clipboard-write"] : [],
  });
  await context.addInitScript(() =>
    sessionStorage.setItem("hamid-origin-v1", "seen"),
  );
  await context.route(/^https?:\/\//, (request) =>
    new URL(request.request().url()).origin === new URL(base).origin
      ? request.continue()
      : request.abort(),
  );
  const page = await context.newPage();
  page.on("pageerror", (error) => errors.push(error.message));
  const response = await page.goto(base + route);
  assert.equal(response?.status(), 200);
  await page
    .getByRole("heading", { name: "Client Outreach Planner", exact: true })
    .waitFor();
  await page
    .getByRole("navigation", { name: "Breadcrumb" })
    .getByRole("link", { name: "HAMID LABS" })
    .waitFor();
  await page.evaluate(() => document.fonts.ready);
  return { context, page };
}

async function checkLayout(page) {
  const fits = await page.evaluate(() => {
    const viewport = document.documentElement.clientWidth;
    const main = document.querySelector("main");
    return (
      document.documentElement.scrollWidth <= viewport + 1 &&
      main.scrollWidth <= viewport + 1
    );
  });
  assert.equal(fits, true, "The page should fit the viewport");
}

async function checkAccessibility(page, location) {
  const { violations } = await new AxeBuilder({ page })
    .include("main")
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  assert.deepEqual(
    violations.map(({ id, nodes }) => [id, nodes.map((node) => node.target)]),
    [],
    location,
  );
}

async function create(page, name, service) {
  await page.getByRole("textbox", { name: "Business name" }).fill(name);
  await page
    .getByRole("combobox", { name: "Your service" })
    .selectOption(service);
  if (service === "Other")
    await page
      .getByRole("textbox", { name: "Custom service" })
      .fill("Customer onboarding");
  await page.getByRole("button", { name: "Create workspace" }).click();
  await page.getByRole("heading", { name, exact: true }).waitFor();
}

function progress(page) {
  return page
    .getByRole("progressbar", { name: "Overall planner progress" })
    .getAttribute("aria-valuenow")
    .then(Number);
}

async function stage(page, name) {
  await page
    .getByRole("complementary", { name: "Your checklist" })
    .getByRole("button", { name: new RegExp(name) })
    .click();
  await page.getByRole("heading", { name, exact: true }).waitFor();
}

async function completeTasks(page) {
  for (const row of await page.locator("li[data-state]").all()) {
    if ((await row.getAttribute("data-state")) !== "pending") continue;
    const checkbox = row.getByRole("checkbox");
    if (await checkbox.isDisabled()) {
      if ((await row.locator("details").getAttribute("open")) === null)
        await row.locator("summary").click();
      await row
        .getByRole("textbox")
        .first()
        .fill(
          "A specific and measurable improvement from the public service journey.",
        );
    }
    await checkbox.check();
  }
}

async function addOpportunity(page, problem, priority) {
  await page.getByRole("button", { name: "Add opportunity" }).click();
  const form = page.getByRole("dialog", { name: "Add an opportunity" });
  await form.getByLabel("Observed problem").fill(problem);
  await form
    .getByLabel("Supporting evidence")
    .fill("Mobile service page, https://example.com/repairs");
  await form
    .getByLabel("Potential business impact")
    .fill("Visitors may stop before finding the enquiry route.");
  await form
    .getByLabel("Proposed improvement")
    .fill("Put a clear booking link next to the repair options.");
  await form.getByLabel("Priority").selectOption(priority);
  await form.getByRole("button", { name: "Save opportunity" }).click();
  await page.getByRole("heading", { name: problem }).waitFor();
}

async function downloadPdf(page, filename, saveAs) {
  const [download] = await Promise.all([
    page.waitForEvent("download", { timeout: 15000 }),
    page.getByRole("button", { name: "Download plan PDF" }).click(),
  ]);
  assert.equal(download.suggestedFilename(), filename);
  const bytes = await readFile(await download.path());
  assert.equal(bytes.subarray(0, 5).toString("ascii"), "%PDF-");
  if (saveAs) await download.saveAs(saveAs);
}

try {
  const firstVisit = await browser.newPage({
    viewport: { width: 1440, height: 900 },
  });
  await firstVisit.goto(base + route, { waitUntil: "domcontentloaded" });
  assert.equal(
    await firstVisit.locator("html").getAttribute("data-origin-intro"),
    null,
  );
  await firstVisit.close();
  const { context, page } = await open(1440, true);
  const links = page.getByRole("group", { name: "Preview a planner stage" });
  const researchPreview = links.getByRole("button", { name: "Research" });
  await researchPreview.focus();
  await page.keyboard.press("Enter");
  assert.equal(await researchPreview.getAttribute("aria-pressed"), "true");
  await page
    .getByRole("heading", { name: "Who books a bike repair?" })
    .waitFor();
  await links.getByRole("button", { name: "Audit" }).click();
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: output + "/landing-desktop.png" });
  await checkLayout(page);
  await checkAccessibility(page, "Desktop landing");
  await page
    .getByRole("link", { name: "Start your checklist" })
    .first()
    .click();
  assert.match(page.url(), /#outreach-start$/);
  await page.locator("summary").getByText("Business details").click();
  await page.getByLabel("Business website").fill("example.com/repairs");
  await page.getByLabel("Industry").fill("Bike repair");
  await page.getByLabel("Target market").fill("Local commuters");
  await page
    .getByLabel(/Public social links/)
    .fill("https://example.com/profile");
  await create(page, "Northline QA", "Web Development");
  assert.equal(await progress(page), 0);
  assert.equal(
    await page
      .getByRole("link", { name: "Business website" })
      .getAttribute("href"),
    "https://example.com/repairs",
  );
  await page
    .getByLabel("Business research notes")
    .fill("Local riders rely on the repair shop for their commute.");
  await page
    .getByRole("checkbox", { name: "Understand the business model" })
    .check();
  assert.ok((await progress(page)) > 0);
  await page.reload();
  await page
    .getByRole("heading", { name: "Northline QA", exact: true })
    .waitFor();
  assert.match(
    await page.getByLabel("Business research notes").inputValue(),
    /Local riders/,
  );
  assert.equal(
    await page
      .getByRole("checkbox", { name: "Understand the business model" })
      .isChecked(),
    true,
  );
  await completeTasks(page);
  await page.getByRole("button", { name: "Continue" }).click();
  await page
    .getByRole("heading", { name: "Online presence audit", exact: true })
    .waitFor();
  await page
    .getByLabel("Evidence URL for review the website on mobile")
    .fill("https://example.com/repairs");
  await page
    .getByRole("button", { name: "Skip Review active social profiles" })
    .click();
  await page.getByText("1 skipped", { exact: false }).first().waitFor();
  await page
    .getByRole("button", { name: "Restore Review active social profiles" })
    .click();
  await page
    .getByRole("button", { name: "Skip Review active social profiles" })
    .click();
  await completeTasks(page);

  await stage(page, "Business opportunities");
  await addOpportunity(page, "Booking is hard to find on mobile", "High");
  await addOpportunity(page, "Repair hours are unclear", "Medium");
  const first = page.getByRole("radio", { name: /Make Booking/ });
  const second = page.getByRole("radio", { name: /Make Repair hours/ });
  await first.check();
  await second.check();
  assert.equal(await first.isChecked(), false);
  const secondary = page
    .getByRole("article")
    .filter({ hasText: "Repair hours are unclear" });
  await secondary.getByRole("button", { name: "Edit opportunity" }).click();
  const edit = page.getByRole("dialog", { name: "Edit opportunity" });
  await edit.getByLabel("Priority").selectOption("Low");
  await edit.getByRole("button", { name: "Save opportunity" }).click();
  await secondary.getByText("Low priority").waitFor();
  await secondary.getByRole("button", { name: "Remove", exact: true }).click();
  await page.keyboard.press("Escape");
  await secondary.waitFor();
  await secondary.getByRole("button", { name: "Remove", exact: true }).click();
  await page.getByRole("button", { name: "Remove opportunity" }).click();
  await secondary.waitFor({ state: "detached" });
  await first.check();
  await completeTasks(page);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: output + "/workspace-desktop.png" });
  await checkAccessibility(page, "Opportunity workspace");

  await stage(page, "Solution preparation");
  await page.getByRole("button", { name: "Use primary opportunity" }).click();
  assert.match(
    await page.getByLabel("Problem to solve").inputValue(),
    /Booking is hard/,
  );
  await page.getByText("Proof and portfolio links").click();
  await page.getByLabel("Demo URL").fill("https://example.com/demo");
  await completeTasks(page);
  await stage(page, "Personalized outreach");
  await page
    .getByRole("button", { name: "Use research in message fields" })
    .click();
  await page
    .getByLabel("Personalized opening")
    .fill("I saw you offer commuter tune-ups.");
  await completeTasks(page);
  const review = page.getByRole("button", { name: "Review completed plan" });
  assert.equal(await review.isDisabled(), true);
  await page.getByRole("button", { name: "Build draft" }).click();
  const draft = page.getByLabel("Editable outreach message");
  assert.match(await draft.inputValue(), /commuter tune-ups/);
  assert.match(await draft.inputValue(), /example.com\/demo/);
  await draft.fill(
    (await draft.inputValue()) +
      "\n\nMobile booking notes\nموبائل پر بکنگ\nमोबाइल पर बुकिंग\n\nThanks, QA",
  );
  await page.getByLabel("Outreach date").fill("2026-09-01");
  await page.getByLabel("Follow-up date").fill("2026-09-08");
  await page.getByLabel("Outreach status").selectOption("Follow-up needed");
  await page.getByRole("button", { name: "Save progress" }).click();
  assert.equal(await progress(page), 100);
  await page.reload();
  await page
    .getByRole("heading", { name: "Personalized outreach", exact: true })
    .waitFor();
  assert.match(await draft.inputValue(), /Thanks, QA/);
  assert.equal(
    await page.getByLabel("Follow-up date").inputValue(),
    "2026-09-08",
  );
  assert.equal(
    await page.getByLabel("Outreach status").inputValue(),
    "Follow-up needed",
  );
  await downloadPdf(page, "northline-qa-outreach-plan.pdf");
  await review.click();
  await page
    .getByRole("heading", { name: "You’re ready to reach out" })
    .waitFor();
  await page.getByRole("button", { name: "Copy outreach message" }).click();
  await page.getByRole("status").getByText("Outreach message copied").waitFor();
  assert.match(
    await page.evaluate(() => navigator.clipboard.readText()),
    /Thanks, QA/,
  );
  await page.getByRole("button", { name: "Copy research summary" }).click();
  await page
    .getByRole("status")
    .getByText("Business research summary copied")
    .waitFor();
  assert.match(
    await page.evaluate(() => navigator.clipboard.readText()),
    /Local riders/,
  );
  await downloadPdf(
    page,
    "northline-qa-outreach-plan.pdf",
    output + "/completed-report.pdf",
  );
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download HTML report" }).click();
  const download = await downloadPromise;
  const report = await readFile(await download.path(), "utf8");
  for (const text of [
    "Northline QA",
    "100% complete",
    "Local riders",
    "Thanks, QA",
    "Follow-up needed",
    "Primary opportunity - High priority",
    "https://example.com/repairs",
    "https://example.com/demo",
  ])
    assert.ok(report.includes(text), text);
  let previousStep = 0;
  for (const heading of [
    "1. Business research",
    "2. Online presence audit",
    "3. Business opportunities",
    "4. Solution preparation",
    "5. Personalized outreach",
  ]) {
    const position = report.indexOf("<h2>" + heading + "</h2>");
    assert.ok(position > previousStep, heading);
    previousStep = position;
  }
  const printPromise = page.waitForEvent("popup");
  await page.getByRole("button", { name: "Open print view" }).click();
  const print = await printPromise;
  await print
    .getByRole("heading", { name: "Northline QA · Outreach plan" })
    .waitFor();
  await print.evaluate(() => {
    window.print = () => {
      window.printInvoked = true;
    };
  });
  await print.getByRole("button", { name: "Print / save PDF" }).click();
  assert.equal(await print.evaluate(() => window.printInvoked), true);
  await print.close();
  await checkAccessibility(page, "Completion summary");

  await page.getByRole("button", { name: "Resume later" }).click();
  await create(page, "Second prospect QA", "Other");
  assert.equal(await progress(page), 0);
  await page.getByRole("button", { name: "Resume later" }).click();
  await page.getByRole("button", { name: "Edit Northline QA" }).click();
  const rename = page.getByRole("dialog", { name: "Edit prospect" });
  await rename
    .getByRole("textbox", { name: "Business name" })
    .fill("Northline QA renamed");
  await rename.getByRole("button", { name: "Save details" }).click();
  await page
    .getByRole("button", { name: "Resume Northline QA renamed" })
    .click();
  assert.equal(await progress(page), 100);
  await page
    .getByRole("button", { name: "Reset checklist", exact: true })
    .click();
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Cancel" })
    .click();
  assert.equal(await progress(page), 100);
  await page
    .getByRole("button", { name: "Reset checklist", exact: true })
    .click();
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Reset checklist" })
    .click();
  assert.equal(await progress(page), 0);
  await page
    .getByRole("heading", { name: "Northline QA renamed", exact: true })
    .waitFor();
  await page.getByRole("button", { name: "Resume later" }).click();
  await page.getByRole("button", { name: "Delete Second prospect QA" }).click();
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Delete workspace" })
    .click();
  await page.reload();
  await page
    .getByRole("button", { name: "Resume Northline QA renamed" })
    .waitFor();
  assert.equal(
    await page
      .getByRole("button", { name: "Resume Second prospect QA" })
      .count(),
    0,
  );
  await context.close();

  for (const width of [768, 390, 320]) {
    const { context: mobile, page } = await open(width);
    await checkLayout(page);
    if (width === 390) {
      await checkAccessibility(page, "Mobile landing");
      await page.screenshot({ path: output + "/landing-mobile.png" });
    }
    await create(page, "Mobile planner QA", "SEO / AEO / GEO");
    await checkLayout(page);
    await stage(page, "Personalized outreach");
    await checkLayout(page);
    if (width === 390) {
      await checkAccessibility(page, "Mobile draft");
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({ path: output + "/workspace-mobile.png" });
      const longDraft =
        "Review the enquiry path with the business owner and agree on the smallest change.\n".repeat(
          62,
        );
      await page
        .getByLabel("Editable outreach message")
        .fill(longDraft + "End of the mobile report draft.");
      await downloadPdf(
        page,
        "mobile-planner-qa-outreach-plan.pdf",
        output + "/long-mobile-report.pdf",
      );
    }
    await mobile.close();
  }

  const labs = await (await fetch(base + "/labs/")).text();
  assert.ok(
    labs.includes('href="' + route + '"'),
    "The planner should be linked from HAMID LABS",
  );
  const sitemap = await (await fetch(base + "/sitemap.xml")).text();
  assert.ok(sitemap.includes("https://itshamid.com" + route));
  const html = await (await fetch(base + route)).text();
  assert.ok(
    html.includes('rel="canonical" href="https://itshamid.com' + route + '"'),
  );
  assert.ok(html.includes('"@type":"WebApplication"'));
  assert.ok(html.includes('"@type":"BreadcrumbList"'));
  const shareImage = html.match(
    /property="og:image" content="https:\/\/itshamid\.com([^"]+)"/,
  )?.[1];
  assert.ok(shareImage);
  assert.equal((await fetch(base + shareImage)).status, 200);
  for (const existing of [
    "/",
    "/labs/automation-architect/",
    "/plan/",
    "/work/",
  ]) {
    assert.equal((await fetch(base + existing)).status, 200, existing);
  }
  assert.deepEqual(errors, []);
  console.log(
    "Outreach planner passed desktop and mobile flow, persistence, clipboard, report, keyboard, accessibility and SEO checks.",
  );
} finally {
  await browser.close();
}
