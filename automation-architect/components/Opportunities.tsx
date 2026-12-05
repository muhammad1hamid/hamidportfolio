"use client";
import { useState } from "react";
import { recommend, overlapWarnings } from "../engine/intelligence";
import { generateWorkflow, graphLimits } from "../engine/workflow";
import { templateById } from "../data/templates";
import { integrationById } from "../data/catalog";
import {
  ArchitectIcon,
  ConfirmDialog,
  Notice,
  type ModuleProps,
} from "./Primitives";

export function Opportunities({ project, update, announce }: ModuleProps) {
  const recommendations = recommend(project);
  const [compare, setCompare] = useState<string[]>([]);
  const [removing, setRemoving] = useState("");
  const add = (id: string) => {
    if (project.workflows.length >= graphLimits.workflows) {
      announce(
        "Keep this project to 12 workflows. Export it before starting another plan.",
      );
      return;
    }
    update((p) => ({
      ...p,
      selectedTemplateIds: [...p.selectedTemplateIds, id],
      workflows: [...p.workflows, generateWorkflow(id, p.profile)],
      preferences: { ...p.preferences, workflowId: id },
    }));
    announce("Added the editable workflow to your blueprint.");
  };
  const remove = () =>
    update((p) => ({
      ...p,
      selectedTemplateIds: p.selectedTemplateIds.filter(
        (id) => id !== removing,
      ),
      workflows: p.workflows.filter((w) => w.templateId !== removing),
      simulations: Object.fromEntries(
        Object.entries(p.simulations).filter(
          ([key]) =>
            p.workflows.find((w) => w.id === key)?.templateId !== removing,
        ),
      ),
    }));
  const reorder = (index: number, delta: number) =>
    update((p) => {
      const ids = [...p.selectedTemplateIds];
      [ids[index], ids[index + delta]] = [ids[index + delta], ids[index]];
      return { ...p, selectedTemplateIds: ids };
    });
  return (
    <div className="aa-module">
      <header className="aa-module-head">
        <div>
          <p className="aa-overline">Explainable planning</p>
          <h1>Choose what is worth building.</h1>
          <p>
            Priorities come from your inputs and the structured knowledge base.
            No AI model is called, and no score promises a business outcome.
          </p>
        </div>
      </header>
      {!project.profile.industry ? (
        <Notice>
          Choose an industry in Business discovery to see relevant
          opportunities.
        </Notice>
      ) : (
        <>
          <details className="aa-method">
            <summary>How the priority score works</summary>
            <p>
              Workload 30%, customer impact 25%, goal relevance 20%,
              implementation feasibility 15%, and cost preference 10%. Missing
              factors are excluded and the remaining weights are normalized.
              Completeness tells you how much of the weighted evidence was
              supplied. The workload uses the largest matching pool, not a sum
              of possibly duplicated tasks.
            </p>
            <p>
              These are transparent planning rules, not a validated industry
              benchmark. Existing systems do not establish authorized access;
              confirm providers and costs before implementation.
            </p>
          </details>
          {project.selectedTemplateIds.length > 0 && (
            <section className="aa-priorities">
              <h2>Your implementation priorities</h2>
              <ol>
                {project.selectedTemplateIds.map((id, i) => (
                  <li key={id}>
                    <span>{templateById(id)?.name}</span>
                    <div>
                      <button
                        type="button"
                        aria-label={`Move ${templateById(id)?.name} earlier`}
                        disabled={i === 0}
                        onClick={() => reorder(i, -1)}
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        aria-label={`Move ${templateById(id)?.name} later`}
                        disabled={i === project.selectedTemplateIds.length - 1}
                        onClick={() => reorder(i, 1)}
                      >
                        ↓
                      </button>
                      <button type="button" onClick={() => setRemoving(id)}>
                        Remove
                      </button>
                    </div>
                  </li>
                ))}
              </ol>
              {overlapWarnings(project.selectedTemplateIds).map((w) => (
                <Notice key={w} kind="warning">
                  {w}
                </Notice>
              ))}
            </section>
          )}
          <div className="aa-recommendations">
            {recommendations.map((r) => {
              const t = templateById(r.templateId)!;
              const accepted = project.selectedTemplateIds.includes(t.id);
              return (
                <article className="aa-recommendation" key={t.id}>
                  <header>
                    <div>
                      <span className="aa-tag">
                        {t.type} · {t.complexity} complexity
                      </span>
                      <h2>{t.name}</h2>
                      <p>{t.description}</p>
                    </div>
                    <div className="aa-score">
                      <strong>{r.completeness ? r.score : "—"}</strong>
                      <span>priority / 100</span>
                      <small>{r.completeness}% evidence complete</small>
                    </div>
                  </header>
                  <p className="aa-recommendation-status">{r.status}</p>
                  <details>
                    <summary>Why this recommendation?</summary>
                    <ul>
                      {r.reasons.map((v) => (
                        <li key={v}>{v}</li>
                      ))}
                    </ul>
                    <div className="aa-score-factors">
                      {r.factors.map((f) => (
                        <div key={f.name}>
                          <span>
                            {f.name} · {f.weight}% weight
                          </span>
                          <strong>
                            {f.score === null
                              ? "Not supplied"
                              : Math.round(f.score) + " / 100"}
                          </strong>
                          <p>{f.reason}</p>
                        </div>
                      ))}
                    </div>
                    <h3>Before implementation</h3>
                    <ul>
                      {r.prerequisites.map((v) => (
                        <li key={v}>{v}</li>
                      ))}
                    </ul>
                    <p>
                      Required connections:{" "}
                      {t.requiredIntegrations
                        .map((i) => integrationById(i)?.name || i)
                        .join(", ") ||
                        "No external system required for this process map"}
                      .
                    </p>
                    <p>
                      Human oversight:{" "}
                      {t.humanHandoffRequired
                        ? "A named reviewer is required."
                        : "Define the appropriate exception handling before any live use."}
                    </p>
                    <ul>
                      {t.risks.map((risk) => (
                        <li key={risk}>{risk}</li>
                      ))}
                    </ul>
                  </details>
                  <footer>
                    <button
                      type="button"
                      className={accepted ? "" : "aa-primary"}
                      onClick={() =>
                        accepted
                          ? update((p) => ({
                              ...p,
                              preferences: {
                                ...p.preferences,
                                module: "workflow",
                                workflowId: t.id,
                              },
                            }))
                          : add(t.id)
                      }
                    >
                      {accepted ? "Open workflow" : "Add to blueprint"}
                      <ArchitectIcon
                        name={accepted ? "arrow" : "plus"}
                        size={16}
                      />
                    </button>
                    <label className="aa-compare-choice">
                      <input
                        type="checkbox"
                        checked={compare.includes(t.id)}
                        onChange={(e) => {
                          if (e.target.checked && compare.length >= 3) {
                            announce(
                              "Compare up to three opportunities at a time.",
                            );
                            return;
                          }
                          setCompare(
                            e.target.checked
                              ? [...compare, t.id]
                              : compare.filter((v) => v !== t.id),
                          );
                        }}
                      />
                      Compare
                    </label>
                  </footer>
                </article>
              );
            })}
          </div>
          {compare.length > 0 && (
            <section
              className="aa-comparison"
              aria-label="Opportunity comparison"
            >
              <h2>Compare your shortlist</h2>
              <div className="aa-table-scroll" tabIndex={0}>
                <table>
                  <thead>
                    <tr>
                      <th scope="col">System</th>
                      <th scope="col">Approach</th>
                      <th scope="col">Complexity</th>
                      <th scope="col">Planned connections</th>
                      <th scope="col">Human review</th>
                    </tr>
                  </thead>
                  <tbody>
                    {compare.map((id) => {
                      const t = templateById(id)!;
                      return (
                        <tr key={id}>
                          <th scope="row">{t.name}</th>
                          <td>{t.type}</td>
                          <td>{t.complexity}</td>
                          <td>
                            {t.requiredIntegrations
                              .map((i) => integrationById(i)?.name)
                              .join(", ") || "No external connection"}
                          </td>
                          <td>
                            {t.humanHandoffRequired
                              ? "Required"
                              : "Agree exception handling"}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </>
      )}
      {removing && (
        <ConfirmDialog
          title="Remove this automation?"
          action="Remove workflow"
          onClose={() => setRemoving("")}
          onConfirm={remove}
        >
          <p>
            This removes its editable graph and simulation from this project.
            Download JSON first if you want to retain a copy.
          </p>
        </ConfirmDialog>
      )}
    </div>
  );
}
