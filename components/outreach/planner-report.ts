import { outreachName, proofLabels, stages } from "@/data/client-outreach";
import {
  isTaskDone,
  plannerProgress,
  primaryOpportunity,
  publicUrl,
  readableDate,
  serviceName,
  taskEntry,
  type Workspace,
} from "./planner-state";

export type ReportField = { label: string; value: string; url?: string };
type ReportItem = { heading: string; status?: string; fields: ReportField[] };
type ReportSection = { heading: string; progress: string; items: ReportItem[] };

function source(label: string, value: string): ReportField {
  return { label, value, url: publicUrl(value) || undefined };
}

export function outreachReport(workspace: Workspace) {
  const { prospect } = workspace;
  const progress = plannerProgress(workspace);
  const primary = primaryOpportunity(workspace);
  const details = [
    { label: "Service offered", value: serviceName(prospect) },
    { label: "Industry", value: prospect.industry },
    { label: "Target market", value: prospect.market },
    source("Business website", prospect.website),
    ...prospect.socials
      .split(/\r?\n/)
      .map((url) => source("Public profile", url)),
  ].filter(({ value }) => value.trim());

  const sections = stages.map((stage, index): ReportSection => {
    const completion = progress.byStage[index];
    const tasks: ReportItem[] = stage.tasks.map((task) => {
      const entry = taskEntry(workspace, task.id);
      return {
        heading: task.label ?? task.title,
        status: isTaskDone(task, entry)
          ? "Complete"
          : entry.state === "skipped"
            ? "Skipped"
            : "Open",
        fields: [
          { label: "", value: entry.note },
          source("Evidence URL", entry.source),
        ].filter(({ value }) => value.trim()),
      };
    });
    const notes = workspace.stageNotes[stage.id]?.trim();
    if (notes)
      tasks.unshift({
        heading: "Stage notes",
        fields: [{ label: "", value: notes }],
      });

    if (stage.id === "opportunities") {
      const opportunities = primary
        ? [
            primary,
            ...workspace.opportunities.filter(({ id }) => id !== primary.id),
          ]
        : workspace.opportunities;
      tasks.unshift(
        ...opportunities.map((item): ReportItem => ({
          heading: item.problem,
          status:
            item.id === primary?.id
              ? "Primary opportunity - " + item.priority + " priority"
              : item.priority + " priority",
          fields: [
            source("Supporting evidence", item.evidence),
            { label: "Potential impact", value: item.impact },
            { label: "Proposed improvement", value: item.improvement },
          ],
        })),
      );
    }

    if (stage.id === "solution") {
      const proof = proofLabels
        .map((label) => source(label, workspace.proof[label] ?? ""))
        .filter(({ value }) => value.trim());
      if (proof.length)
        tasks.push({ heading: "Proof and portfolio links", fields: proof });
    }

    if (stage.id === "outreach") {
      tasks.unshift(
        {
          heading: "Outreach message",
          fields: [
            { label: "", value: workspace.message.trim() || "Draft pending" },
          ],
        },
        {
          heading: "Outreach and follow-up",
          fields: [
            { label: "Status", value: workspace.status },
            {
              label: "Outreach date",
              value: readableDate(workspace.outreachDate),
            },
            {
              label: "Follow-up date",
              value: readableDate(workspace.followUpDate),
            },
          ].filter(({ value }) => value),
        },
      );
    }

    return {
      heading: index + 1 + ". " + stage.title,
      progress:
        completion.done +
        " of " +
        completion.total +
        " complete, " +
        completion.skipped +
        " skipped",
      items: tasks,
    };
  });

  return {
    prospect: prospect.name,
    title: prospect.name + " · Outreach plan",
    date: readableDate(workspace.preparedAt || workspace.updatedAt),
    dateLabel: workspace.preparedAt ? "Prepared" : "Last updated",
    progress: progress.percent + "% complete",
    details,
    sections,
  };
}

const escapeHtml = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (character) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        character
      ] ?? character,
  );

export function reportHtml(workspace: Workspace) {
  const report = outreachReport(workspace);
  function fieldHtml({ label, value, url }: ReportField) {
    const content = url
      ? '<a href="' +
        escapeHtml(url) +
        '" target="_blank" rel="noreferrer">' +
        escapeHtml(value) +
        "</a>"
      : escapeHtml(value);
    return (
      '<p dir="auto">' +
      (label ? "<strong>" + escapeHtml(label) + "</strong> " : "") +
      content +
      "</p>"
    );
  }
  const sections = report.sections
    .map(
      ({ heading, progress, items }) =>
        `<section><h2>${escapeHtml(heading)}</h2><p class=\"meta\">${escapeHtml(progress)}</p><ul>${items
          .map(
            (item) =>
              `<li><div dir=\"auto\"><strong>${escapeHtml(item.heading)}</strong>${item.status ? "<span>" + escapeHtml(item.status) + "</span>" : ""}</div>${item.fields.map(fieldHtml).join("")}</li>`,
          )
          .join("")}</ul></section>`,
    )
    .join("");

  return `<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><meta name=\"robots\" content=\"noindex\"><title>${escapeHtml(report.title)}</title><style>
    :root { font-family: system-ui, sans-serif; color: #211e1b; background: white; }
    body { max-width: 770px; margin: 44px auto; padding: 0 24px; }
    h1 { font-size: 32px; line-height: 1.18; }
    h2 { font-size: 21px; margin: 0 0 12px; }
    h2, .meta, li div { break-after: avoid; }
    p { line-height: 1.55; white-space: pre-wrap; overflow-wrap: anywhere; }
    section { margin: 32px 0; padding-top: 18px; border-top: 1px solid #cec3b7; }
    ul { padding: 0; list-style: none; }
    li { margin-bottom: 12px; overflow-wrap: anywhere; }
    li p { margin: 4px 0; }
    li span, .meta { font-size: 13px; color: #60584e; }
    li span { margin-inline-start: 8px; }
    a { color: #873914; }
    button { padding: 10px 16px; background: #211e1b; color: white; border: 0; border-radius: 5px; font: inherit; cursor: pointer; }
    @media print {
      body { margin: 0; padding: 0; max-width: none; }
      button { display: none; }
      section { margin: 20px 0; }
    }
    </style></head><body><button type=\"button\" onclick=\"window.print()\">Print / save PDF</button><h1 dir=\"auto\">${escapeHtml(report.title)}</h1>
    <p>${outreachName} · ${report.progress} · ${report.dateLabel} ${escapeHtml(report.date)}</p>
    <section><h2>Prospect details</h2>${report.details.map(fieldHtml).join("")}</section>
    ${sections}</body></html>`;
}
