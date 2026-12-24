"use client";

import { useState, type FormEvent } from "react";
import { Field, PlannerDialog } from "./PlannerControls";
import {
  emptyOpportunity,
  noteLimit,
  priorities,
  type Opportunity,
  type Priority,
  type Workspace,
} from "./planner-state";
import styles from "./OutreachPlanner.module.css";

export function OpportunityWorksheet({
  workspace,
  change,
}: {
  workspace: Workspace;
  change: (update: (workspace: Workspace) => Workspace) => void;
}) {
  const [editor, setEditor] = useState<Opportunity | "new" | null>(null);
  const [remove, setRemove] = useState<Opportunity | null>(null);
  function save(value: Omit<Opportunity, "id">) {
    const existing = editor && editor !== "new" ? editor.id : undefined;
    const item = { ...value, id: existing ?? crypto.randomUUID() };
    change((current) => ({
      ...current,
      opportunities: existing
        ? current.opportunities.map((opportunity) =>
            opportunity.id === existing ? item : opportunity,
          )
        : [...current.opportunities, item],
    }));
    setEditor(null);
  }
  return (
    <section
      className={styles.workBlock}
      aria-labelledby="opportunity-worksheet"
    >
      <div className={styles.blockHeading}>
        <div>
          <h3 id="opportunity-worksheet">Opportunity worksheet</h3>
          <p>
            Use a real observation from your research to support each
            opportunity. Select one to lead with.
          </p>
        </div>
        <button
          type="button"
          className={styles.secondary}
          onClick={() => setEditor("new")}
        >
          Add opportunity <span aria-hidden="true">+</span>
        </button>
      </div>
      {workspace.opportunities.length > 0 ? (
        <fieldset className={styles.opportunities}>
          <legend className={styles.srOnly}>
            Choose one primary opportunity
          </legend>
          {workspace.opportunities.map((item) => (
            <article
              key={item.id}
              className={styles.opportunity}
              data-selected={workspace.primaryId === item.id}
            >
              <div className={styles.opportunityTop}>
                <label>
                  <input
                    type="radio"
                    name="outreach-primary"
                    checked={workspace.primaryId === item.id}
                    aria-label={`Make ${item.problem} the primary opportunity`}
                    onChange={() =>
                      change((current) => ({ ...current, primaryId: item.id }))
                    }
                  />
                  <span>
                    {workspace.primaryId === item.id
                      ? "Primary opportunity"
                      : "Choose as primary"}
                  </span>
                </label>
                <span className={styles.priority}>
                  {item.priority} priority
                </span>
              </div>
              <h4>{item.problem}</h4>
              <dl className={styles.opportunityFacts}>
                <div>
                  <dt>Evidence</dt>
                  <dd>{item.evidence}</dd>
                </div>
                <div>
                  <dt>Potential impact</dt>
                  <dd>{item.impact}</dd>
                </div>
                <div>
                  <dt>Proposed improvement</dt>
                  <dd>{item.improvement}</dd>
                </div>
              </dl>
              <div className={styles.inlineActions}>
                <button
                  className={styles.linkButton}
                  type="button"
                  onClick={() => setEditor(item)}
                >
                  Edit opportunity
                </button>
                <button
                  className={styles.linkButton}
                  type="button"
                  onClick={() => setRemove(item)}
                >
                  Remove
                </button>
              </div>
            </article>
          ))}
        </fieldset>
      ) : (
        <p className={styles.empty}>
          No opportunities added. Start with one observation you can point to in
          your research.
        </p>
      )}
      {editor && (
        <PlannerDialog
          title={editor === "new" ? "Add an opportunity" : "Edit opportunity"}
          close={() => setEditor(null)}
        >
          <OpportunityForm
            initial={editor === "new" ? emptyOpportunity : editor}
            save={save}
          />
        </PlannerDialog>
      )}
      {remove && (
        <PlannerDialog
          title="Remove this opportunity?"
          description="Its notes and selection will be removed from this workspace."
          close={() => setRemove(null)}
        >
          <div className={styles.inlineActions}>
            <button
              className={styles.quiet}
              type="button"
              onClick={() => setRemove(null)}
            >
              Cancel
            </button>
            <button
              className={styles.danger}
              type="button"
              onClick={() => {
                change((current) => ({
                  ...current,
                  opportunities: current.opportunities.filter(
                    (item) => item.id !== remove.id,
                  ),
                  primaryId:
                    current.primaryId === remove.id ? null : current.primaryId,
                }));
                setRemove(null);
              }}
            >
              Remove opportunity
            </button>
          </div>
        </PlannerDialog>
      )}
    </section>
  );
}

function OpportunityForm({
  initial,
  save,
}: {
  initial: Omit<Opportunity, "id">;
  save: (value: Omit<Opportunity, "id">) => void;
}) {
  const [error, setError] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const read = (key: string) => String(fields.get(key) ?? "").trim();
    const value = {
      problem: read("problem"),
      evidence: read("evidence"),
      impact: read("impact"),
      improvement: read("improvement"),
      priority: read("priority") as Priority,
    };
    if (
      !value.problem ||
      !value.evidence ||
      !value.impact ||
      !value.improvement
    ) {
      setError(
        "Add the observation, its evidence, an impact and an improvement.",
      );
      return;
    }
    save(value);
  }
  return (
    <form className={styles.prospectForm} onSubmit={submit}>
      <Field label="Observed problem">
        <textarea
          name="problem"
          rows={2}
          required
          maxLength={noteLimit}
          defaultValue={initial.problem}
        />
      </Field>
      <Field label="Supporting evidence">
        <textarea
          name="evidence"
          rows={2}
          required
          maxLength={noteLimit}
          defaultValue={initial.evidence}
          placeholder="A public URL or something you observed"
        />
      </Field>
      <Field label="Potential business impact">
        <textarea
          name="impact"
          rows={2}
          required
          maxLength={noteLimit}
          defaultValue={initial.impact}
        />
      </Field>
      <Field label="Proposed improvement">
        <textarea
          name="improvement"
          rows={2}
          required
          maxLength={noteLimit}
          defaultValue={initial.improvement}
        />
      </Field>
      <Field label="Priority">
        <select name="priority" defaultValue={initial.priority}>
          {priorities.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </Field>
      {error && (
        <p role="alert" className={styles.error}>
          {error}
        </p>
      )}
      <button className={styles.primary} type="submit">
        Save opportunity
      </button>
    </form>
  );
}
