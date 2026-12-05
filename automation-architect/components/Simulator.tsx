"use client";
import { useEffect, useRef, useState } from "react";
import {
  baseSimulationInputs,
  scenarios,
  scenarioApplies,
  startSimulation,
  stepSimulation,
} from "../engine/simulation";
import { validateWorkflow, workflowFingerprint } from "../engine/workflow";
import type { SimulationContext, SimulationInputs } from "../types";
import {
  ArchitectIcon,
  Field,
  Numeric,
  Notice,
  type ModuleProps,
} from "./Primitives";

export function Simulator({ project, update, announce }: ModuleProps) {
  const workflow =
    project.workflows.find((w) => w.id === project.preferences.workflowId) ??
    project.workflows[0];
  const [scenarioId, setScenarioId] = useState("success");
  const [inputs, setInputs] = useState<SimulationInputs>({
    ...baseSimulationInputs,
  });
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState("");
  const run = workflow ? project.simulations[workflow.id] : undefined;
  const state = useRef({ workflow, run });
  state.current = { workflow, run };
  const persistRun = (next: SimulationContext) => {
    if (workflow)
      update((p) => ({
        ...p,
        simulations: { ...p.simulations, [workflow.id]: next },
      }));
  };
  useEffect(() => {
    setPlaying(false);
    setError("");
    setScenarioId("success");
    setInputs({ ...baseSimulationInputs });
  }, [workflow?.id]);
  const next = () => {
    if (!workflow) return;
    try {
      const current =
        run &&
        run.workflowFingerprint === workflowFingerprint(workflow) &&
        ["paused", "running"].includes(run.status)
          ? run
          : startSimulation(workflow, inputs, scenarioId);
      const next = stepSimulation(workflow, current);
      persistRun(next);
      setError("");
      if (!["paused", "running"].includes(next.status)) {
        setPlaying(false);
        announce(
          `Simulation ended: ${next.status}. No external action occurred.`,
        );
      }
    } catch (error) {
      setPlaying(false);
      setError(error instanceof Error ? error.message : "Simulation failed.");
    }
  };
  const nextRef = useRef(next);
  nextRef.current = next;
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(
      () => nextRef.current(),
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 30 : 450,
    );
    return () => clearTimeout(timer);
  }, [playing, run]);
  const reset = () => {
    setPlaying(false);
    if (workflow)
      update((p) => ({
        ...p,
        simulations: Object.fromEntries(
          Object.entries(p.simulations).filter(([key]) => key !== workflow.id),
        ),
      }));
  };
  const setInput = (patch: Partial<SimulationInputs>) => {
    reset();
    setInputs((i) => ({ ...i, ...patch }));
  };
  const issues = workflow ? validateWorkflow(workflow) : [];
  return (
    <div className="aa-module">
      <header className="aa-module-head">
        <div>
          <p className="aa-overline">Deterministic execution</p>
          <h1>Test the path, not a promise.</h1>
          <p>
            The current graph determines each step and branch. No model,
            WhatsApp message, email, booking or CRM write is called.
          </p>
        </div>
      </header>
      {!workflow ? (
        <Notice>Add a workflow before running a scenario.</Notice>
      ) : (
        <>
          <div className="aa-form-grid">
            <Field label="Workflow to test">
              <select
                value={workflow.id}
                onChange={(e) =>
                  update((p) => ({
                    ...p,
                    preferences: {
                      ...p.preferences,
                      workflowId: e.target.value,
                    },
                  }))
                }
              >
                {project.workflows.map((w) => (
                  <option key={w.id} value={w.id}>
                    {w.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Sample scenario">
              <select
                value={scenarioId}
                onChange={(e) => {
                  reset();
                  setScenarioId(e.target.value);
                  setInputs({
                    ...baseSimulationInputs,
                    ...scenarios.find((s) => s.id === e.target.value)?.patch,
                  });
                }}
              >
                {scenarios.map((s) => (
                  <option
                    value={s.id}
                    key={s.id}
                    disabled={!scenarioApplies(workflow, s.id)}
                  >
                    {s.name}
                    {scenarioApplies(workflow, s.id)
                      ? ""
                      : " — no matching check in this graph"}
                  </option>
                ))}
              </select>
            </Field>
          </div>
          <p className="aa-small">
            {scenarios.find((s) => s.id === scenarioId)?.detail}
          </p>
          <details className="aa-scenario-inputs">
            <summary>Edit the sample inputs</summary>
            <Field
              label="Sample customer message"
              help="Use synthetic administrative details only."
            >
              <textarea
                maxLength={1500}
                rows={3}
                value={inputs.message}
                onChange={(e) => setInput({ message: e.target.value })}
              />
            </Field>
            <div className="aa-form-grid">
              <Numeric
                label="Sample budget"
                value={inputs.budget}
                max={1e12}
                onChange={(budget) => setInput({ budget: budget ?? 0 })}
              />
              <Numeric
                label="Sample quantity / party size"
                value={inputs.quantity}
                max={100000}
                onChange={(quantity) => setInput({ quantity: quantity ?? 0 })}
              />
              <Field label="Priority">
                <select
                  value={inputs.priority}
                  onChange={(e) => setInput({ priority: e.target.value })}
                >
                  <option>normal</option>
                  <option>urgent</option>
                </select>
              </Field>
            </div>
            <div className="aa-scenario-flags">
              {(
                [
                  ["hasRequiredInfo", "Required information present"],
                  ["knownRequest", "Supported request"],
                  ["available", "Sample slot available"],
                  ["matched", "Sample inventory match"],
                  ["consent", "Contact permission present"],
                  ["integrationAvailable", "Simulated service responds"],
                  ["afterHours", "After-hours request"],
                ] as const
              ).map(([key, label]) => (
                <label key={key}>
                  <input
                    type="checkbox"
                    checked={inputs[key]}
                    onChange={(e) => setInput({ [key]: e.target.checked })}
                  />
                  {label}
                </label>
              ))}
            </div>
          </details>
          {issues.length > 0 && (
            <Notice kind="error">
              Fix {issues.length} workflow validation item
              {issues.length === 1 ? "" : "s"} in the studio before running.{" "}
              {issues[0].message}
            </Notice>
          )}
          {error && <Notice kind="error">{error}</Notice>}
          <div className="aa-simulation-controls">
            <button
              type="button"
              className="aa-primary"
              disabled={!!issues.length || playing}
              onClick={() => {
                try {
                  persistRun(startSimulation(workflow, inputs, scenarioId));
                  setPlaying(true);
                  setError("");
                } catch (error) {
                  setError(
                    error instanceof Error ? error.message : "Unable to start.",
                  );
                }
              }}
            >
              Run scenario
            </button>
            <button
              type="button"
              disabled={!playing}
              onClick={() => setPlaying(false)}
            >
              Pause
            </button>
            <button
              type="button"
              disabled={playing || !!issues.length}
              onClick={next}
            >
              Step once
            </button>
            <button type="button" onClick={reset}>
              Reset
            </button>
            <strong role="status">
              {playing ? "Running simulated steps" : run?.status || "Ready"}
            </strong>
          </div>
          <div className="aa-simulation-layout">
            <section className="aa-execution">
              <h2>Execution trace</h2>
              {!run ? (
                <p className="aa-empty">
                  Run a scenario or advance one step. The trace will show the
                  exact connection chosen.
                </p>
              ) : (
                <>
                  <p>
                    {run.visitedNodes.length} steps visited ·{" "}
                    {run.currentNodeId
                      ? `Next: ${workflow.nodes.find((n) => n.id === run.currentNodeId)?.title}`
                      : "Path ended"}
                  </p>
                  <ol>
                    {run.executionLog.map((event) => (
                      <li key={event.sequence} data-state={event.state}>
                        <span>{event.sequence}</span>
                        <div>
                          <strong>{event.title}</strong>
                          <p>{event.output}</p>
                          <small>
                            {event.state}{" "}
                            {event.port
                              ? `· ${event.port} connection`
                              : "· end of path"}
                          </small>
                        </div>
                      </li>
                    ))}
                  </ol>
                </>
              )}
            </section>
            <div>
              <section className="aa-conversation">
                <h2>Simulated conversation</h2>
                {(
                  run?.conversation ?? [
                    { role: "customer", text: inputs.message },
                  ]
                ).map((message, i) => (
                  <div key={i} data-role={message.role}>
                    <small>{message.role}</small>
                    <p>{message.text}</p>
                  </div>
                ))}
              </section>
              <section className="aa-integration-outputs">
                <h2>Simulated service outputs</h2>
                {run?.integrationOutputs.length ? (
                  run.integrationOutputs.map((output, i) => (
                    <details key={i}>
                      <summary>
                        {output.integration} · {output.operation}
                      </summary>
                      <p>{output.output}</p>
                    </details>
                  ))
                ) : (
                  <p>No simulated integration has executed yet.</p>
                )}
              </section>
            </div>
          </div>
          <button
            type="button"
            onClick={() =>
              update((p) => ({
                ...p,
                preferences: { ...p.preferences, module: "workflow" },
              }))
            }
          >
            Edit this graph
            <ArchitectIcon name="arrow" size={16} />
          </button>
        </>
      )}
    </div>
  );
}
