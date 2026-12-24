"use client";

import { useState } from "react";
import { outreachStatuses, stages } from "@/data/client-outreach";
import { copyText, Field, PlannerDialog } from "./PlannerControls";
import { reportHtml } from "./planner-report";
import {
  composeMessage,
  localDay,
  messageLimit,
  outreachPartsFromResearch,
  plannerProgress,
  primaryOpportunity,
  readableDate,
  researchSummary,
  serviceName,
  taskEntry,
  type OutreachStatus,
  type Workspace,
} from "./planner-state";
import styles from "./OutreachPlanner.module.css";

type ChangeWorkspace = (change: (workspace: Workspace) => Workspace) => void;
type Notify = (message: string) => void;

export async function copyPlannerText(
  value: string,
  label: string,
  notify: Notify,
) {
  const copied = await copyText(value);
  notify(
    copied
      ? `${label} copied`
      : "Copy is unavailable. Open the text and copy it manually.",
  );
}

function reportFilename(workspace: Workspace, extension: "html" | "pdf") {
  const name = workspace.prospect.name
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .slice(0, 42)
    .replace(/^-|-$/g, "");
  return `${name || "prospect"}-outreach-plan.${extension}`;
}

function openReport(blob: Blob, filename?: string) {
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = objectUrl;
  if (filename) {
    link.download = filename;
  } else {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 20_000);
}

export function DownloadPdfButton({
  workspace,
  notify,
  primary = false,
}: {
  workspace: Workspace;
  notify: Notify;
  primary?: boolean;
}) {
  const [working, setWorking] = useState(false);
  async function download() {
    setWorking(true);
    try {
      const { createOutreachPdf } = await import("./outreach-pdf");
      openReport(
        createOutreachPdf(workspace),
        reportFilename(workspace, "pdf"),
      );
      notify("PDF download started");
    } catch {
      notify("The PDF could not download. Try again or open the print view.");
    } finally {
      setWorking(false);
    }
  }

  return (
    <button
      type="button"
      className={primary ? styles.primary : styles.secondary}
      disabled={working}
      aria-busy={working}
      onClick={download}
    >
      {working ? "Preparing PDF…" : "Download plan PDF"}
    </button>
  );
}

export function ReportButtons({ workspace }: { workspace: Workspace }) {
  function openHtml(filename?: string) {
    openReport(
      new Blob([reportHtml(workspace)], { type: "text/html;charset=utf-8" }),
      filename,
    );
  }
  return (
    <>
      <button
        type="button"
        className={styles.secondary}
        onClick={() => openHtml(reportFilename(workspace, "html"))}
      >
        Download HTML report
      </button>
      <button
        type="button"
        className={styles.secondary}
        onClick={() => openHtml()}
      >
        Open print view <span aria-hidden="true">↗</span>
      </button>
    </>
  );
}

export function OutreachContext({
  workspace,
  change,
  notify,
}: {
  workspace: Workspace;
  change: ChangeWorkspace;
  notify: Notify;
}) {
  const focus = primaryOpportunity(workspace);
  const notes = researchSummary(workspace);
  function fill() {
    change((current) => {
      const values = outreachPartsFromResearch(current);
      const tasks = { ...current.tasks };
      for (const task of stages[4].tasks) {
        const entry = taskEntry(current, task.id);
        const value = values[task.id];
        if (entry.state !== "skipped" && !entry.note.trim() && value)
          tasks[task.id] = { ...entry, note: value };
      }
      return { ...current, tasks };
    });
    notify("Research added to empty message fields");
  }
  return (
    <section
      className={styles.context}
      aria-labelledby="outreach-research-context"
    >
      <h3 id="outreach-research-context">Research for this message</h3>
      {focus ? (
        <>
          <p className={styles.focusProblem}>{focus.problem}</p>
          <p>{focus.evidence}</p>
        </>
      ) : (
        <p>
          Choose a primary opportunity to give your message one clear focus.
        </p>
      )}
      <details className={styles.reportDetails}>
        <summary>Read business research</summary>
        <pre tabIndex={0} aria-label="Business research summary">
          {notes}
        </pre>
      </details>
      <div className={styles.inlineActions}>
        <button type="button" className={styles.secondary} onClick={fill}>
          Use research in message fields
        </button>
        <button
          type="button"
          className={styles.linkButton}
          onClick={() =>
            void copyPlannerText(notes, "Business research summary", notify)
          }
        >
          Copy research summary
        </button>
      </div>
    </section>
  );
}

export function OutreachDraft({
  workspace,
  change,
  notify,
}: {
  workspace: Workspace;
  change: ChangeWorkspace;
  notify: Notify;
}) {
  const [replace, setReplace] = useState(false);
  const suggested = outreachPartsFromResearch(workspace);
  const hasMaterial =
    Boolean(suggested.observation && suggested["offer-line"]) ||
    stages[4].tasks.some((task) => taskEntry(workspace, task.id).note.trim());
  const followUp = `Hi ${workspace.prospect.name},\n\nI wanted to follow up on the idea I shared. If this is a priority for your team, would a short walkthrough be useful?\n\nThanks,`;
  function build() {
    change((current) => ({ ...current, message: composeMessage(current) }));
    setReplace(false);
    notify("Draft saved. Review it before you send.");
  }
  const followUpNote = workspace.followUpDate
    ? workspace.followUpDate < localDay()
      ? "Follow-up date has passed"
      : workspace.followUpDate === localDay()
        ? "Follow-up due today"
        : `Follow-up on ${readableDate(workspace.followUpDate)}`
    : "";
  return (
    <section
      className={styles.workBlock}
      aria-labelledby="outreach-message-title"
    >
      <div className={styles.blockHeading}>
        <div>
          <h3 id="outreach-message-title">Outreach message</h3>
          <p>Build a draft from your fields or write it here.</p>
        </div>
        <button
          className={styles.secondary}
          type="button"
          disabled={!hasMaterial}
          onClick={() =>
            workspace.message.trim() ? setReplace(true) : build()
          }
        >
          Build draft
        </button>
      </div>
      <Field label="Editable outreach message">
        <textarea
          rows={8}
          maxLength={messageLimit}
          value={workspace.message}
          onChange={(event) =>
            change((current) => ({ ...current, message: event.target.value }))
          }
          placeholder="Open with a specific detail, share one observation and ask for a simple next step."
        />
      </Field>
      <div className={styles.inlineActions}>
        <button
          type="button"
          className={styles.secondary}
          disabled={!workspace.message.trim()}
          onClick={() =>
            void copyPlannerText(workspace.message, "Outreach message", notify)
          }
        >
          Copy outreach message
        </button>
      </div>
      <div className={styles.delivery}>
        <Field label="Outreach status">
          <select
            value={workspace.status}
            onChange={(event) =>
              change((current) => ({
                ...current,
                status: event.target.value as OutreachStatus,
              }))
            }
          >
            {outreachStatuses.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </Field>
        <Field label="Outreach date">
          <input
            type="date"
            value={workspace.outreachDate}
            onChange={(event) =>
              change((current) => ({
                ...current,
                outreachDate: event.target.value,
              }))
            }
          />
        </Field>
        <Field label="Follow-up date">
          <input
            type="date"
            value={workspace.followUpDate}
            onChange={(event) =>
              change((current) => ({
                ...current,
                followUpDate: event.target.value,
              }))
            }
          />
        </Field>
      </div>
      <p className={styles.helper}>
        {followUpNote
          ? `${followUpNote}. ${workspace.status === "Closed" ? "This outreach is marked closed." : "The date is saved with this plan."}`
          : "Dates and drafts stay in the workspace for you to use."}
      </p>
      <details className={styles.reportDetails}>
        <summary>Follow-up message template</summary>
        <pre tabIndex={0} aria-label="Follow-up message">
          {followUp}
        </pre>
        <button
          type="button"
          className={styles.secondary}
          onClick={() =>
            void copyPlannerText(followUp, "Follow-up message", notify)
          }
        >
          Copy follow-up
        </button>
      </details>
      {replace && (
        <PlannerDialog
          title="Replace your draft?"
          description="The message will be rebuilt from the current fields. Copy your existing draft first if you want to keep it."
          close={() => setReplace(false)}
        >
          <div className={styles.inlineActions}>
            <button
              type="button"
              className={styles.quiet}
              onClick={() => setReplace(false)}
            >
              Cancel
            </button>
            <button type="button" className={styles.primary} onClick={build}>
              Replace draft
            </button>
          </div>
        </PlannerDialog>
      )}
    </section>
  );
}

export function CompletionSummary({
  workspace,
  back,
  notify,
}: {
  workspace: Workspace;
  back: () => void;
  notify: Notify;
}) {
  const focus = primaryOpportunity(workspace);
  const solution = taskEntry(workspace, "proposal").note;
  const progress = plannerProgress(workspace);
  return (
    <section
      className={styles.summary}
      aria-labelledby="outreach-complete-title"
    >
      <header>
        <strong className={styles.completionNumber}>{progress.percent}%</strong>
        <h2 id="outreach-complete-title" tabIndex={-1}>
          You’re ready to reach out
        </h2>
        <p>
          Check the evidence and give your message one last read before you send
          it.
        </p>
      </header>
      <dl className={styles.summaryFacts}>
        <div>
          <dt>Prospect</dt>
          <dd>{workspace.prospect.name}</dd>
        </div>
        <div>
          <dt>Service</dt>
          <dd>{serviceName(workspace.prospect)}</dd>
        </div>
        <div>
          <dt>Prepared</dt>
          <dd>{readableDate(workspace.preparedAt)}</dd>
        </div>
        <div>
          <dt>Primary opportunity</dt>
          <dd>{focus?.problem}</dd>
        </div>
        <div>
          <dt>Proposed solution</dt>
          <dd>{solution}</dd>
        </div>
      </dl>
      <h3>Outreach message</h3>
      <pre tabIndex={0} aria-label="Prepared outreach message">
        {workspace.message}
      </pre>
      <div className={styles.inlineActions}>
        <DownloadPdfButton workspace={workspace} notify={notify} primary />
        <button
          className={styles.secondary}
          type="button"
          onClick={() =>
            void copyPlannerText(workspace.message, "Outreach message", notify)
          }
        >
          Copy outreach message
        </button>
        <button
          className={styles.secondary}
          type="button"
          onClick={() =>
            void copyPlannerText(
              researchSummary(workspace),
              "Business research summary",
              notify,
            )
          }
        >
          Copy research summary
        </button>
        <ReportButtons workspace={workspace} />
      </div>
      <button className={styles.linkButton} type="button" onClick={back}>
        ← Return to workspace
      </button>
    </section>
  );
}
