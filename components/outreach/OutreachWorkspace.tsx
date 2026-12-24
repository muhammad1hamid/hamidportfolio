"use client";

import {
  outreachName,
  proofLabels,
  solutionExample,
  stages,
} from "@/data/client-outreach";
import { OpportunityWorksheet } from "./OpportunityWorksheet";
import {
  CompletionSummary,
  DownloadPdfButton,
  OutreachContext,
  OutreachDraft,
  ReportButtons,
} from "./OutreachDraft";
import { Field, Meter } from "./PlannerControls";
import { TaskRows } from "./TaskRows";
import {
  noteLimit,
  plannerProgress,
  primaryOpportunity,
  publicUrl,
  serviceName,
  taskEntry,
  type Workspace,
} from "./planner-state";
import styles from "./OutreachPlanner.module.css";

type Change = (change: (workspace: Workspace) => Workspace) => void;

export function OutreachWorkspace({
  workspace,
  change,
  move,
  saved,
  save,
  leave,
  edit,
  reset,
  summary,
  review,
  back,
  notify,
}: {
  workspace: Workspace;
  change: Change;
  move: (stage: number) => void;
  saved: boolean;
  save: () => void;
  leave: () => void;
  edit: () => void;
  reset: () => void;
  summary: boolean;
  review: () => void;
  back: () => void;
  notify: (message: string) => void;
}) {
  const stage = stages[workspace.stage];
  const progress = plannerProgress(workspace);
  const current = progress.byStage[workspace.stage];
  const proof = primaryOpportunity(workspace);
  const prospectWebsite = publicUrl(workspace.prospect.website);
  const prospectLinks = workspace.prospect.socials
    .split("\n")
    .map(publicUrl)
    .filter((address): address is string => Boolean(address));

  function useOpportunity() {
    if (!proof) return;
    change((currentWorkspace) => {
      const notes = {
        problem: proof.problem,
        proposal: proof.improvement,
        benefit: proof.impact,
      };
      const tasks = { ...currentWorkspace.tasks };
      for (const [id, note] of Object.entries(notes)) {
        const entry = taskEntry(currentWorkspace, id);
        if (!entry.note.trim()) tasks[id] = { ...entry, note };
      }
      return { ...currentWorkspace, tasks };
    });
    notify("Opportunity added to empty solution fields");
  }

  return (
    <div className={styles.shell}>
      <header className={styles.boardHeader}>
        <button className={styles.heroLink} type="button" onClick={leave}>
          <span aria-hidden="true">←</span> {outreachName}
        </button>
        <div className={styles.boardIntro}>
          <div>
            <h1 id="outreach-workspace-title" tabIndex={-1}>
              {workspace.prospect.name}
            </h1>
            <p>{serviceName(workspace.prospect)}</p>
            {(prospectWebsite || prospectLinks.length > 0) && (
              <div className={styles.prospectLinks}>
                {prospectWebsite && (
                  <a href={prospectWebsite} target="_blank" rel="noreferrer">
                    Business website <span aria-hidden="true">↗</span>
                  </a>
                )}
                {prospectLinks.map((address, index) => (
                  <a
                    key={address + index}
                    href={address}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Social profile {index + 1} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            )}
          </div>
          <div className={styles.boardActions}>
            <button type="button" className={styles.darkOutline} onClick={edit}>
              Edit prospect
            </button>
            <button
              type="button"
              className={styles.darkOutline}
              onClick={leave}
            >
              Resume later
            </button>
            <button type="button" className={styles.primary} onClick={save}>
              Save progress
            </button>
          </div>
        </div>
      </header>

      <div className={styles.board}>
        <div className={styles.overall}>
          <div className={styles.overallReadout}>
            <strong>{progress.percent}%</strong>
            <span>Overall progress</span>
          </div>
          <div className={styles.overallMeter}>
            <Meter value={progress.percent} label="Overall planner progress" />
            <p>
              {progress.done} complete <span>·</span> {progress.remaining}{" "}
              remaining <span>·</span> {progress.skipped} skipped
            </p>
          </div>
          <p className={styles.storageStatus} data-independent={!saved}>
            {saved
              ? "Saved in this browser"
              : "Browser storage unavailable. Download your work before leaving."}
          </p>
        </div>
        {summary && !progress.remaining ? (
          <CompletionSummary
            workspace={workspace}
            back={back}
            notify={notify}
          />
        ) : (
          <div className={styles.workspaceGrid}>
            <aside className={styles.rail} aria-labelledby="outreach-stages">
              <h2 id="outreach-stages">Your checklist</h2>
              <ol>
                {stages.map((item, index) => {
                  const tally = progress.byStage[index];
                  const status =
                    tally.percent === 100
                      ? "Complete"
                      : tally.done + " of " + tally.total + " complete";
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        aria-label={item.title + ", " + status}
                        aria-current={
                          index === workspace.stage ? "step" : undefined
                        }
                        onClick={() => move(index)}
                      >
                        <span className={styles.railIndex} aria-hidden="true">
                          {index + 1}
                        </span>
                        <span className={styles.railText}>
                          <strong>{item.title}</strong>
                          <small>{status}</small>
                        </span>
                        <span className={styles.railShort} aria-hidden="true">
                          {item.short}
                        </span>
                        <Meter
                          value={tally.percent}
                          label={item.title + " progress"}
                        />
                      </button>
                    </li>
                  );
                })}
              </ol>
              <button
                type="button"
                className={styles.linkButton}
                onClick={reset}
              >
                Reset checklist
              </button>
            </aside>

            <section
              className={styles.stageWork}
              key={stage.id}
              aria-labelledby="outreach-stage-title"
            >
              <header className={styles.stageHeader}>
                <p>
                  Stage {workspace.stage + 1} of {stages.length} <span>·</span>{" "}
                  {current.done} of {current.total} complete
                </p>
                <h2 id="outreach-stage-title" tabIndex={-1}>
                  {stage.title}
                </h2>
                <p>{stage.description}</p>
              </header>

              {stage.id === "outreach" && (
                <OutreachContext
                  workspace={workspace}
                  change={change}
                  notify={notify}
                />
              )}
              {stage.id === "solution" && (
                <div className={styles.context}>
                  <h3>Example for {serviceName(workspace.prospect)}</h3>
                  <p>{solutionExample(workspace.prospect.service)}</p>
                  {proof && (
                    <button
                      type="button"
                      className={styles.secondary}
                      onClick={useOpportunity}
                    >
                      Use primary opportunity
                    </button>
                  )}
                </div>
              )}
              {stage.id === "opportunities" && (
                <OpportunityWorksheet workspace={workspace} change={change} />
              )}
              <TaskRows
                stage={stage}
                workspace={workspace}
                updateTask={(id, patch) =>
                  change((currentWorkspace) => ({
                    ...currentWorkspace,
                    tasks: {
                      ...currentWorkspace.tasks,
                      [id]: { ...taskEntry(currentWorkspace, id), ...patch },
                    },
                  }))
                }
              />

              {(stage.id === "research" || stage.id === "audit") && (
                <section className={styles.stageNotes}>
                  <Field
                    label={
                      stage.id === "research"
                        ? "Business research notes"
                        : "Audit summary and sources"
                    }
                  >
                    <textarea
                      rows={3}
                      maxLength={noteLimit}
                      value={workspace.stageNotes[stage.id] ?? ""}
                      placeholder={
                        stage.id === "research"
                          ? "What do you know about this business? What still needs checking?"
                          : "Record the key findings and link to public evidence."
                      }
                      onChange={(event) =>
                        change((currentWorkspace) => ({
                          ...currentWorkspace,
                          stageNotes: {
                            ...currentWorkspace.stageNotes,
                            [stage.id]: event.target.value,
                          },
                        }))
                      }
                    />
                  </Field>
                </section>
              )}
              {stage.id === "solution" && (
                <details className={styles.proofDetails}>
                  <summary>
                    Proof and portfolio links <span>Optional</span>
                  </summary>
                  <div className={styles.formGrid}>
                    {proofLabels.map((label) => (
                      <Field label={label} key={label}>
                        <input
                          inputMode="url"
                          value={workspace.proof[label] ?? ""}
                          maxLength={400}
                          placeholder="https://…"
                          onChange={(event) =>
                            change((currentWorkspace) => ({
                              ...currentWorkspace,
                              proof: {
                                ...currentWorkspace.proof,
                                [label]: event.target.value,
                              },
                            }))
                          }
                        />
                      </Field>
                    ))}
                  </div>
                </details>
              )}
              {stage.id === "outreach" && (
                <OutreachDraft
                  workspace={workspace}
                  change={change}
                  notify={notify}
                />
              )}

              <div className={styles.stageNav}>
                <button
                  type="button"
                  className={styles.secondary}
                  disabled={workspace.stage === 0}
                  onClick={() => move(workspace.stage - 1)}
                >
                  <span aria-hidden="true">←</span> Previous
                </button>
                {workspace.stage < stages.length - 1 ? (
                  <button
                    className={styles.primary}
                    type="button"
                    onClick={() => move(workspace.stage + 1)}
                  >
                    Continue <span aria-hidden="true">→</span>
                  </button>
                ) : (
                  <div className={styles.inlineActions}>
                    <DownloadPdfButton workspace={workspace} notify={notify} />
                    <button
                      className={styles.primary}
                      type="button"
                      disabled={Boolean(progress.remaining)}
                      aria-describedby={
                        progress.remaining ? "outreach-review-help" : undefined
                      }
                      onClick={review}
                    >
                      Review completed plan <span aria-hidden="true">→</span>
                    </button>
                  </div>
                )}
              </div>
              {workspace.stage === stages.length - 1 &&
                progress.remaining > 0 && (
                  <p className={styles.helper} id="outreach-review-help">
                    Finish the remaining checklist items, select a primary
                    opportunity and save your draft to complete the plan.
                  </p>
                )}
              <details className={styles.reportDetails}>
                <summary>Export your workspace</summary>
                <div className={styles.inlineActions}>
                  <ReportButtons workspace={workspace} />
                </div>
              </details>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
