import {
  outreachName,
  outreachStatuses,
  proofLabels,
  services,
  stages,
  type OutreachService,
  type OutreachTask,
} from "@/data/client-outreach";

export const storageKey = "hamid.client-outreach.v1";
export const noteLimit = 1800;
export const messageLimit = 6000;
export const priorities = ["High", "Medium", "Low"] as const;
export type Priority = (typeof priorities)[number];
export type OutreachStatus = (typeof outreachStatuses)[number];

export type Prospect = {
  name: string;
  service: OutreachService;
  customService: string;
  industry: string;
  website: string;
  market: string;
  socials: string;
};
export type Opportunity = {
  id: string;
  problem: string;
  evidence: string;
  impact: string;
  improvement: string;
  priority: Priority;
};
export type TaskEntry = {
  state: "pending" | "done" | "skipped";
  note: string;
  source: string;
};
export type Workspace = {
  id: string;
  prospect: Prospect;
  stage: number;
  tasks: Record<string, TaskEntry>;
  stageNotes: Record<string, string>;
  opportunities: Opportunity[];
  primaryId: string | null;
  proof: Record<string, string>;
  message: string;
  status: OutreachStatus;
  outreachDate: string;
  followUpDate: string;
  preparedAt: string;
  updatedAt: string;
};
export type PlannerData = {
  version: 1;
  activeId: string | null;
  workspaces: Workspace[];
};

export const emptyPlanner: PlannerData = {
  version: 1,
  activeId: null,
  workspaces: [],
};
export const emptyTask: TaskEntry = { state: "pending", note: "", source: "" };
export const emptyOpportunity: Omit<Opportunity, "id"> = {
  problem: "",
  evidence: "",
  impact: "",
  improvement: "",
  priority: "Medium",
};

export function newWorkspace(
  prospect: Prospect,
  id = crypto.randomUUID(),
): Workspace {
  return {
    id,
    prospect,
    stage: 0,
    tasks: {},
    stageNotes: {},
    opportunities: [],
    primaryId: null,
    proof: {},
    message: "",
    status: "Not sent",
    outreachDate: "",
    followUpDate: "",
    preparedAt: "",
    updatedAt: new Date().toISOString(),
  };
}

export function serviceName(prospect: Prospect) {
  return prospect.service === "Other"
    ? prospect.customService
    : prospect.service;
}

function record(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}
const text = (value: unknown, limit = noteLimit) =>
  typeof value === "string" ? value.slice(0, limit) : "";

function readWorkspace(value: unknown): Workspace | null {
  const data = record(value);
  const details = record(data.prospect);
  const id = text(data.id, 80);
  const name = text(details.name, 100).trim();
  if (!id || !name || !services.includes(details.service as OutreachService))
    return null;
  const prospect: Prospect = {
    name,
    service: details.service as OutreachService,
    customService: text(details.customService, 100),
    industry: text(details.industry, 100),
    website: text(details.website, 400),
    market: text(details.market, 150),
    socials: text(details.socials),
  };
  const workspace = newWorkspace(prospect, id);
  if (typeof data.stage === "number" && Number.isInteger(data.stage)) {
    workspace.stage = Math.min(stages.length - 1, Math.max(0, data.stage));
  }
  const entries = record(data.tasks);
  for (const stage of stages) {
    const stageNote = text(record(data.stageNotes)[stage.id]);
    if (stageNote) workspace.stageNotes[stage.id] = stageNote;
    for (const task of stage.tasks) {
      const entry = record(entries[task.id]);
      if (!Object.keys(entry).length) continue;
      const state =
        entry.state === "done"
          ? "done"
          : entry.state === "skipped" && task.optional
            ? "skipped"
            : "pending";
      workspace.tasks[task.id] = {
        state,
        note: text(entry.note),
        source: text(entry.source, 400),
      };
    }
  }
  if (Array.isArray(data.opportunities)) {
    workspace.opportunities = data.opportunities.flatMap((value) => {
      const item = record(value);
      const id = text(item.id, 80);
      const problem = text(item.problem);
      if (!id || !problem.trim()) return [];
      return [
        {
          id,
          problem,
          evidence: text(item.evidence),
          impact: text(item.impact),
          improvement: text(item.improvement),
          priority: priorities.includes(item.priority as Priority)
            ? (item.priority as Priority)
            : "Medium",
        },
      ];
    });
  }
  if (workspace.opportunities.some(({ id }) => id === data.primaryId))
    workspace.primaryId = data.primaryId as string;
  const proof = record(data.proof);
  for (const label of proofLabels)
    if (text(proof[label])) workspace.proof[label] = text(proof[label], 400);
  workspace.message = text(data.message, messageLimit);
  workspace.status = outreachStatuses.includes(data.status as OutreachStatus)
    ? (data.status as OutreachStatus)
    : "Not sent";
  workspace.outreachDate = text(data.outreachDate, 10);
  workspace.followUpDate = text(data.followUpDate, 10);
  workspace.preparedAt = text(data.preparedAt, 32);
  workspace.updatedAt = text(data.updatedAt, 32) || workspace.updatedAt;
  return workspace;
}

export function readPlanner(raw: string | null): PlannerData {
  if (raw === null) return emptyPlanner;
  const data = record(JSON.parse(raw));
  if (data.version !== 1 || !Array.isArray(data.workspaces))
    throw new Error("Unrecognized planner data");
  const workspaces = data.workspaces
    .map(readWorkspace)
    .filter((item): item is Workspace => item !== null);
  return {
    version: 1,
    workspaces,
    activeId:
      typeof data.activeId === "string" &&
      workspaces.some(({ id }) => id === data.activeId)
        ? data.activeId
        : null,
  };
}

export function taskEntry(workspace: Workspace, id: string) {
  return workspace.tasks[id] ?? emptyTask;
}

export function isTaskDone(task: OutreachTask, entry: TaskEntry) {
  return (
    entry.state === "done" && (!task.needsNote || Boolean(entry.note.trim()))
  );
}

export function primaryOpportunity(workspace: Workspace) {
  return workspace.opportunities.find(({ id }) => id === workspace.primaryId);
}

function progress(done: number, remaining: number, skipped: number) {
  const total = done + remaining;
  return {
    done,
    remaining,
    skipped,
    total,
    percent: total ? Math.floor((100 * done) / total) : 100,
  };
}

export function plannerProgress(workspace: Workspace) {
  const byStage = stages.map((stage) => {
    let done = 0;
    let remaining = 0;
    let skipped = 0;
    for (const task of stage.tasks) {
      const entry = taskEntry(workspace, task.id);
      if (isTaskDone(task, entry)) done++;
      else if (task.optional && entry.state === "skipped") skipped++;
      else remaining++;
    }
    const milestone =
      stage.id === "opportunities"
        ? Boolean(primaryOpportunity(workspace))
        : stage.id === "outreach"
          ? Boolean(workspace.message.trim())
          : null;
    if (milestone === true) done++;
    if (milestone === false) remaining++;
    return progress(done, remaining, skipped);
  });
  const { done, remaining, skipped } = byStage.reduce(
    (sum, stage) => ({
      done: sum.done + stage.done,
      remaining: sum.remaining + stage.remaining,
      skipped: sum.skipped + stage.skipped,
    }),
    { done: 0, remaining: 0, skipped: 0 },
  );
  return { ...progress(done, remaining, skipped), byStage };
}

/** Accept public web addresses with or without a scheme. */
export function publicUrl(value: string) {
  const input = value.trim();
  if (!input) return "";
  try {
    const url = new URL(
      /^[a-z][a-z0-9+.-]*:\/\//i.test(input) ? input : `https://${input}`,
    );
    if (
      !["https:", "http:"].includes(url.protocol) ||
      url.username ||
      url.password ||
      !url.hostname.includes(".") ||
      /\s/.test(input) ||
      /^(localhost|127\.|0\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/i.test(
        url.hostname,
      )
    )
      return null;
    return url.href;
  } catch {
    return null;
  }
}

export function localDay() {
  const date = new Date();
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((part) => String(part).padStart(2, "0"))
    .join("-");
}

export function readableDate(value: string) {
  if (!value) return "";
  const date = new Date(value.length === 10 ? `${value}T12:00:00` : value);
  return Number.isNaN(date.valueOf())
    ? ""
    : new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(date);
}

export function outreachPartsFromResearch(
  workspace: Workspace,
): Record<string, string> {
  const focus = primaryOpportunity(workspace);
  const note = (id: string) => taskEntry(workspace, id).note.trim();
  const proofLink = proofLabels
    .map((label) => publicUrl(workspace.proof[label] ?? ""))
    .find(Boolean);
  return {
    observation: note("problem") || focus?.problem || "",
    "offer-line": note("proposal") || focus?.improvement || "",
    "value-line": note("benefit") || focus?.impact || "",
    "proof-line": [note("proof"), proofLink].filter(Boolean).join("\n"),
    "next-step": "Would you be open to a short walkthrough of the idea?",
  };
}

export function composeMessage(workspace: Workspace) {
  const research = outreachPartsFromResearch(workspace);
  const parts = stages[4].tasks.map((task) => {
    const entry = taskEntry(workspace, task.id);
    return entry.state === "skipped"
      ? ""
      : entry.note.trim() || research[task.id] || "";
  });
  return [`Hi ${workspace.prospect.name},`, ...parts]
    .filter(Boolean)
    .join("\n\n")
    .slice(0, messageLimit);
}

export function researchSummary(workspace: Workspace) {
  const prospect = workspace.prospect;
  const lines = [prospect.name, `Service offered: ${serviceName(prospect)}`];
  if (prospect.industry) lines.push(`Industry: ${prospect.industry}`);
  if (prospect.website) lines.push(`Website: ${prospect.website}`);
  if (prospect.market) lines.push(`Market: ${prospect.market}`);
  for (const stage of stages.slice(0, 2)) {
    const notes = stage.tasks.flatMap((task) => {
      const entry = taskEntry(workspace, task.id);
      const evidence = [entry.note.trim(), entry.source.trim()]
        .filter(Boolean)
        .join("\n");
      return evidence ? [`${task.title}\n${evidence}`] : [];
    });
    const general = workspace.stageNotes[stage.id]?.trim();
    if (notes.length || general)
      lines.push("", stage.title, ...notes, ...(general ? [general] : []));
  }
  const focus = primaryOpportunity(workspace);
  if (focus)
    lines.push(
      "",
      "Primary opportunity",
      focus.problem,
      `Evidence: ${focus.evidence}`,
      `Potential impact: ${focus.impact}`,
      `Proposed improvement: ${focus.improvement}`,
    );
  return lines.join("\n");
}

const escapeHtml = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (character) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        character
      ] ?? character,
  );
const paragraph = (value: string) => `<p dir="auto">${escapeHtml(value)}</p>`;

export function reportHtml(workspace: Workspace) {
  const status = plannerProgress(workspace);
  const title = `${workspace.prospect.name} · Outreach plan`;
  const allStages = stages
    .map((stage, index) => {
      const progress = status.byStage[index];
      const rows = stage.tasks
        .map((task) => {
          const entry = taskEntry(workspace, task.id);
          const state = isTaskDone(task, entry)
            ? "Done"
            : entry.state === "skipped"
              ? "Skipped"
              : "Open";
          return `<li><strong>${escapeHtml(task.title)}</strong> <span>${state}</span>${entry.note ? paragraph(entry.note) : ""}${entry.source ? paragraph(entry.source) : ""}</li>`;
        })
        .join("");
      return `<section><h2>${escapeHtml(stage.title)}</h2><p>${progress.done} of ${progress.total} complete · ${progress.skipped} skipped</p><ul>${rows}</ul>${workspace.stageNotes[stage.id] ? paragraph(workspace.stageNotes[stage.id]) : ""}</section>`;
    })
    .join("");
  const opportunities = workspace.opportunities
    .map(
      (item) => `<li><strong>${escapeHtml(item.problem)}</strong>
    ${paragraph(`${item.priority} priority${item.id === workspace.primaryId ? " · Primary opportunity" : ""}`)}
    ${paragraph(`Evidence: ${item.evidence}`)}${paragraph(`Potential impact: ${item.impact}`)}${paragraph(`Proposed improvement: ${item.improvement}`)}</li>`,
    )
    .join("");
  const links = proofLabels
    .map((label) =>
      workspace.proof[label]
        ? paragraph(`${label}: ${workspace.proof[label]}`)
        : "",
    )
    .join("");
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>${escapeHtml(title)}</title><style>
    :root{font-family:system-ui,sans-serif;color:#171714;background:#fff}body{max-width:770px;margin:44px auto;padding:0 24px}h1{font-size:32px;line-height:1.18}h2{font-size:21px;margin:0 0 12px}p{line-height:1.55;white-space:pre-wrap;overflow-wrap:anywhere}section{margin:32px 0;padding-top:18px;border-top:1px solid #c9c8c3}ul{padding-inline-start:20px}li{margin-bottom:16px;break-inside:avoid;overflow-wrap:anywhere}li p{margin:4px 0}span{font-size:13px;color:#4b4b43}button{padding:10px 16px;background:#171714;color:white;border:0;border-radius:5px;font:inherit;cursor:pointer}@media print{body{margin:0;padding:0;max-width:none}button{display:none}h2{break-after:avoid}section{margin:20px 0}}
    </style></head><body><button type="button" onclick="window.print()">Print / save PDF</button><h1>${escapeHtml(title)}</h1>
    ${paragraph(`${outreachName} · ${readableDate(workspace.preparedAt || workspace.updatedAt)}\n${status.percent}% complete · ${workspace.status}`)}
    <section><h2>Prospect research</h2>${paragraph(researchSummary(workspace))}${workspace.prospect.socials ? paragraph(`Public profiles\n${workspace.prospect.socials}`) : ""}</section>
    ${opportunities ? `<section><h2>Opportunity worksheet</h2><ul>${opportunities}</ul></section>` : ""}
    <section><h2>Outreach draft</h2>${paragraph(workspace.message || "Draft pending")}
    ${workspace.outreachDate ? paragraph(`Outreach date: ${readableDate(workspace.outreachDate)}`) : ""}
    ${workspace.followUpDate ? paragraph(`Follow-up date: ${readableDate(workspace.followUpDate)}`) : ""}</section>
    ${links ? `<section><h2>Proof links</h2>${links}</section>` : ""}${allStages}</body></html>`;
}
