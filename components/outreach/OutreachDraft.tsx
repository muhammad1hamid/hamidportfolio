"use client";

import { useState } from "react";
import { outreachStatuses, stages } from "@/data/client-outreach";
import { copyText, Field, PlannerDialog } from "./PlannerControls";
import {
  composeMessage,
  localDay,
  messageLimit,
  outreachPartsFromResearch,
  plannerProgress,
  primaryOpportunity,
  readableDate,
  reportHtml,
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

function openReport(workspace: Workspace, download: boolean) {
  const objectUrl = URL.createObjectURL(
    new Blob([reportHtml(workspace)], { type: "text/html;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = objectUrl;
  if (download) {
    const name = workspace.prospect.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 42);
    link.download = `${name || "prospect"}-outreach-plan.html`;
  } else {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 20_000);
}

export function ReportButtons({ workspace }: { workspace: Workspace }) {
  return (
    <>
      <button
        type="button"
        className={styles.secondary}
        onClick={() => openReport(workspace, true)}
      >
        Download report
      </button>
      <button
        type="button"
        className={styles.secondary}
        onClick={() => openReport(workspace, false)}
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
        <button
          className={styles.primary}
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
