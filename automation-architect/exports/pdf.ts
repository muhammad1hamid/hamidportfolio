import { jsPDF } from "jspdf";
import type { ArchitectProject } from "../types";
import {
  assessReadiness,
  buildRoadmap,
  calculateImpact,
  money,
  number,
  recommend,
  overlapWarnings,
} from "../engine/intelligence";
import { templateById } from "../data/templates";
import { bottleneckById, integrationById } from "../data/catalog";
import { industryById, visibleQuestions } from "../data/industries";
import { validateWorkflow, workflowFingerprint } from "../engine/workflow";

export async function createBlueprintPdf(
  project: ArchitectProject,
  fontData?: string,
): Promise<Blob> {
  const doc = new jsPDF({ unit: "mm", format: "a4", compress: true });
  if (!fontData) {
    const response = await fetch("/fonts/architect/Manrope.ttf");
    if (!response.ok)
      throw new Error(
        "The report font could not load. Retry or use the printable view and JSON export.",
      );
    const bytes = new Uint8Array(await response.arrayBuffer());
    let binary = "";
    for (let offset = 0; offset < bytes.length; offset += 8192)
      binary += String.fromCharCode(...bytes.subarray(offset, offset + 8192));
    fontData = btoa(binary);
  }
  doc.addFileToVFS("Manrope.ttf", fontData);
  doc.addFont("Manrope.ttf", "Manrope", "normal");
  doc.setFont("Manrope");
  const glyphs = doc.getFont().metadata as {
    characterToGlyph: (code: number) => number;
  };
  if (
    [...JSON.stringify(project)].some((character) => {
      const code = character.codePointAt(0)!;
      return code > 31 && glyphs.characterToGlyph(code) === 0;
    })
  ) {
    throw new Error(
      "Some project text uses characters outside the PDF report font. Use Print report view or JSON to preserve that text, or use Latin-script text for this PDF.",
    );
  }
  doc.setProperties({
    title: `${project.name} — Automation blueprint`,
    author: "HAMID LABS / Muhammad Hamid",
    subject:
      "Browser-local planning report; deterministic recommendations and simulations",
  });
  let y = 24;
  let page = 0;
  const background = () => {
    doc.setFillColor("#f5f0e8");
    doc.rect(0, 0, 210, 297, "F");
    doc.setTextColor("#242320");
    doc.setFontSize(9);
    doc.text("HAMID LABS / AUTOMATION ARCHITECT", 18, 14);
    y = 27;
    page++;
  };
  background();
  const newPage = () => {
    doc.addPage();
    background();
  };
  const ensure = (height = 12) => {
    if (y + height > 274) newPage();
  };
  const line = (value: string, size = 10, after = 3) => {
    doc.setFontSize(size);
    doc.setTextColor("#242320");
    const lines = doc.splitTextToSize(
      value.replace(/\t/g, " "),
      174,
    ) as string[];
    for (const part of lines) {
      ensure(size * 0.48 + 2);
      doc.text(part, 18, y);
      y += size * 0.48 + 1;
    }
    y += after;
  };
  const heading = (value: string) => {
    ensure(25);
    y += 6;
    doc.setDrawColor("#df995e");
    doc.setLineWidth(1);
    doc.line(18, y, 28, y);
    y += 10;
    line(value, 16, 4);
  };
  const bullet = (value: string) => line(`• ${value}`, 10, 2);
  const section = (value: string) => {
    if (y > 48) newPage();
    heading(value);
  };
  line("Your next way to work.", 25, 8);
  line(project.name, 20, 5);
  line("A business automation implementation blueprint", 12, 6);
  line(
    `Prepared ${new Intl.DateTimeFormat("en-GB", { dateStyle: "long" }).format(new Date())}`,
    10,
  );
  line(
    project.sample
      ? "SAMPLE PROJECT — editable illustrative assumptions"
      : "Prepared from the project inputs supplied in this browser",
    10,
  );
  line(
    "Discover the task. Define its limits. Test the path. Keep the blueprint.",
    13,
    10,
  );
  line(
    "This product uses a deterministic knowledge base, not generative AI. Every external operation shown in the studio is simulated. This report does not establish an implemented integration, guaranteed saving, legal compliance or a business result.",
    11,
    7,
  );
  doc.setTextColor("#9b5e30");
  doc.textWithLink("itshamid.com/labs/automation-architect/", 18, y, {
    url: "https://itshamid.com/labs/automation-architect/",
  });
  y += 12;
  const readiness = assessReadiness(project.profile);
  const impact = calculateImpact(project.impact);
  const recommendations = recommend(project);
  section("Business profile & executive summary");
  line(`Business: ${project.profile.businessName || "Not provided"}`);
  line(
    `Industry: ${industryById(project.profile.industry)?.name || "Not selected"}`,
  );
  line(`Operating model: ${project.profile.model || "Not provided"}`);
  line(
    `Team size: ${project.profile.teamSize ?? "Not supplied"} | Daily volume: ${project.profile.dailyVolume ?? "Not supplied"} | Working days: ${project.profile.workingDays ?? "Not supplied"}`,
  );
  line(`Channels: ${project.profile.channels.join(", ") || "Not supplied"}`);
  line(
    `Existing systems: ${project.profile.tools.map((id) => integrationById(id)?.name).join(", ") || "Not supplied"}`,
  );
  line(`Objectives: ${project.profile.goals.join(", ") || "Not supplied"}`);
  line(
    `${project.selectedTemplateIds.length} selected systems and ${project.workflows.length} editable workflows. ${readiness.classification}. This report describes the supplied scope, unresolved prerequisites and a proposed sequence; it is not an implementation confirmation.`,
  );
  line(
    `Operational processes: ${project.profile.processes.join(", ") || "Not supplied"}`,
  );
  line(
    `Budget preference: ${project.profile.budget || "Not supplied"}; not a price estimate.`,
  );
  for (const question of visibleQuestions(
    project.profile.industry,
    project.profile.answers,
  ))
    line(
      `${question.label} ${project.profile.answers[question.id] || "Not answered"}`,
      9,
    );
  heading("Identified bottlenecks");
  const bottlenecks = Object.entries(project.bottlenecks).filter(
    ([, b]) => b.selected,
  );
  if (!bottlenecks.length)
    line(
      "No bottlenecks selected. Return to discovery before treating this as an implementation brief.",
    );
  for (const [id, b] of bottlenecks) {
    bullet(
      `${bottleneckById(id)?.name || id}: ${b.dailyFrequency ?? "unknown"} occurrences/day; ${b.minutes ?? "unknown"} minutes each; impact ${b.severity ?? "unknown"}/5; ${b.staff ?? "unknown"} staff involved.`,
    );
    line(bottleneckById(id)?.alternatives || "", 9);
  }
  section("Recommended systems & priorities");
  if (!project.selectedTemplateIds.length)
    line(
      "No automation selected. Recommendations and report sections remain incomplete until the owner chooses a useful scope.",
    );
  for (const [index, id] of project.selectedTemplateIds.entries()) {
    const t = templateById(id)!;
    const r = recommendations.find((r) => r.templateId === id);
    heading(`${index + 1}. ${t.name}`);
    line(t.description);
    line(
      `${t.type}; ${t.complexity} relative complexity. Priority: ${r ? `${r.score}/100 from ${r.completeness}% weighted evidence` : "Previously selected; review changed discovery inputs"}.`,
    );
    for (const reason of r?.reasons || []) bullet(reason);
    line(`Prerequisites: ${(r?.prerequisites || t.prerequisites).join("; ")}`);
    line(
      `Human oversight: ${t.humanHandoffRequired ? "Required, with a named review owner" : "Agree exception handling before real deployment"}.`,
    );
    for (const factor of r?.factors || [])
      line(
        `${factor.name} (${factor.weight}%): ${factor.score === null ? "Not supplied" : `${Math.round(factor.score)}/100`}. ${factor.reason}`,
        9,
      );
  }
  for (const warning of overlapWarnings(project.selectedTemplateIds))
    bullet(warning);
  for (const workflow of project.workflows) {
    section(`Workflow: ${workflow.name}`);
    line(
      "Planning diagram. Step numbers identify nodes in this report; connections below each step preserve the actual current graph.",
      9,
    );
    const issues = validateWorkflow(workflow);
    if (issues.length) {
      line("WORKFLOW NEEDS REVIEW — do not implement this graph as-is.");
      for (const issue of issues) bullet(issue.message);
    }
    for (const [index, node] of workflow.nodes.entries()) {
      ensure(40);
      const title = `${index + 1}. ${node.title}`;
      doc.setFillColor("#fffaf2");
      doc.setDrawColor("#c2b3a2");
      doc.roundedRect(18, y - 4, 174, 29, 2, 2, "FD");
      doc.setFontSize(10);
      doc.text(
        (doc.splitTextToSize(title, 160) as string[]).slice(0, 2),
        23,
        y + 1,
      );
      doc.setFontSize(8);
      doc.text(
        `${node.kind} · ${node.config.integration ? `simulated ${node.config.integration}` : "local planning step"}`,
        23,
        y + 12,
      );
      const outputs =
        workflow.edges
          .filter((e) => e.source === node.id)
          .map(
            (e) =>
              `${e.port} → #${workflow.nodes.findIndex((n) => n.id === e.target) + 1}`,
          )
          .join("  |  ") || "End of path";
      doc.text(doc.splitTextToSize(outputs, 160), 23, y + 18);
      y += 35;
      if (
        node.kind === "condition" ||
        node.kind === "availability" ||
        node.kind === "consent"
      )
        line(
          `Condition: ${node.config.field} ${node.config.operator} ${node.config.value}`,
          9,
        );
      line(node.description || "No step description supplied.", 9, 2);
      if (node.kind === "trigger")
        line(
          `Source: ${node.config.source}; event: ${node.config.event}; expected fields: ${node.config.requiredFields}`,
          9,
        );
      if (node.kind === "respond")
        line(`Planned response: ${node.config.message}`, 9);
      if (node.kind === "qualify")
        line(
          `Sample budget threshold: ${node.config.threshold}; this is a scenario rule, not a financial eligibility decision.`,
          9,
        );
      if (node.kind === "handoff")
        line(
          `Human owner: ${node.config.recipient}. ${node.config.handoffReason} Next: ${node.config.nextAction}`,
          9,
        );
    }
    const simulation = project.simulations[workflow.id];
    heading("Saved simulation evidence");
    if (!simulation) line("No simulation saved for this workflow.");
    else {
      line(
        `Scenario: ${simulation.scenarioId}; status: ${simulation.status}; visited ${simulation.visitedNodes.length} steps. ${simulation.workflowFingerprint !== workflowFingerprint(workflow) ? "STALE: the graph has changed since this trace." : "Trace matches the current graph logic."}`,
      );
      for (const e of simulation.executionLog)
        line(
          `${e.sequence}. ${e.title} [${e.state}${e.port ? ` / ${e.port}` : ""}]: ${e.output}`,
          9,
        );
    }
  }
  section("Connections, oversight & risk");
  const integrationIds = [
    ...new Set(
      project.workflows.flatMap((w) =>
        w.nodes.flatMap((n) =>
          n.config.integration ? [n.config.integration] : [],
        ),
      ),
    ),
  ];
  for (const id of integrationIds) {
    const integration = integrationById(id);
    if (!integration) continue;
    heading(integration.name);
    line(integration.requirement);
    line(`Authorization: ${integration.authorized}`);
    line(`Possible future operating cost: ${integration.futureCost}`);
  }
  line(
    "No live account is connected by this planner. Use official authorized interfaces; do not use unofficial messaging workarounds. Least-privilege access, consent, data retention and the real receiving account must be reviewed for the selected providers.",
  );
  line(
    industryById(project.profile.industry)?.safety ||
      "Agree source information and human oversight before implementation.",
  );
  section("Operational impact & assumptions");
  line(
    "Estimated operational time value is not necessarily cash savings, revenue or a guaranteed return. One shared task pool is calculated once.",
  );
  for (const [key, value] of Object.entries(project.impact))
    line(`${key}: ${value === null ? "Not supplied" : value}`, 9);
  for (const missing of impact.missing) bullet(`Missing: ${missing}`);
  for (const error of impact.errors) bullet(error);
  for (const [label, value] of [
    ["Current monthly workload", impact.currentHours],
    ["Gross saved hours", impact.grossHours],
    ["Review hours", impact.reviewHours],
    ["Net monthly hours", impact.netHours],
    ["Net annual hours", impact.annualHours],
  ] as const)
    line(`${label}: ${number(value)} hours`);
  for (const [label, value] of [
    ["Monthly time value", impact.monthlyTimeValue],
    ["Net monthly estimated value", impact.netMonthlyValue],
    ["Annual recurring value", impact.annualRecurringValue],
    ["First-year value after setup", impact.firstYearValue],
  ] as const)
    line(`${label}: ${money(value, project.impact.currency)}`);
  line(
    `Indicative payback: ${impact.paybackMonths === null ? "Not calculable / monthly value is not positive" : number(impact.paybackMonths) + " months"}. Currency selection formats the supplied numbers; no conversion was performed.`,
  );
  heading("Scenario assumptions");
  for (const [label, factor] of [
    ["Conservative", project.impact.conservativeFactor],
    ["Base", 1],
    ["Optimistic", project.impact.optimisticFactor],
  ] as const) {
    const estimate = calculateImpact(project.impact, factor);
    line(
      `${label}: ${factor}× time-reduction assumption, capped at 100%; ${number(estimate.netHours)} net hours/month; ${money(estimate.netMonthlyValue, project.impact.currency)} net estimated value. Coverage, review and costs stay fixed.`,
    );
  }
  line(
    "Method: monthly tasks = daily tasks × working days; eligible tasks = monthly tasks × coverage; gross hours = eligible tasks × minutes × reduction ÷ 60; review hours = eligible tasks × review minutes ÷ 60; net hours = gross − review; time value = net hours × hourly value; monthly net = time value − operating cost. Annual recurring = monthly net × 12; first-year value also subtracts setup. Payback is setup ÷ positive monthly net only.",
    9,
  );
  section("Readiness assessment");
  line(
    `${readiness.classification}. ${readiness.score === null ? "Not assessed" : `${readiness.score}/100 observed average`}; ${readiness.answered}/7 categories answered. Not an independently validated benchmark.`,
  );
  for (const category of readiness.categories) {
    heading(category.label);
    line(
      `${category.score === null ? "Not supplied" : category.score + "/100"}. ${category.explanation}. ${category.preparation}`,
    );
  }
  section("Implementation roadmap & next steps");
  for (const step of buildRoadmap(project)) {
    heading(step.name);
    line(step.reason);
    line(
      `Depends on: ${step.dependencies.join(", ") || "No earlier stage"}`,
      9,
    );
    for (const task of step.tasks) bullet(task);
  }
  heading("Keep the plan and choose the next action");
  line(
    "Download the editable JSON alongside this PDF. It preserves the graph and assumptions for future changes in this browser or another device. Reports do not synchronize automatically. Share only an edited summary after explicit review; no email or contact is required to use this product.",
  );
  doc.setTextColor("#9b5e30");
  doc.textWithLink("Discuss implementation at itshamid.com/contact/", 18, y, {
    url: "https://itshamid.com/contact/",
  });
  const count = doc.getNumberOfPages();
  for (let i = 1; i <= count; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor("#645d54");
    doc.text("HAMID LABS · Planning and simulated operations only", 18, 286);
    doc.text(`${i} / ${count}`, 192, 286, { align: "right" });
  }
  return doc.output("blob");
}
