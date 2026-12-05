"use client";
import { useMemo, useState } from "react";
import { sampleProject } from "../project";
import {
  baseSimulationInputs,
  runSimulation,
  startSimulation,
} from "../engine/simulation";
import { generateWorkflow } from "../engine/workflow";
import { industryById } from "../data/industries";
import type { IndustryId } from "../types";
import { ArchitectIcon } from "./Primitives";

export function ProductPreview() {
  const [industry, setIndustry] = useState<IndustryId>("restaurant");
  const [unavailable, setUnavailable] = useState(false);
  const [ran, setRan] = useState(false);
  const project = useMemo(() => sampleProject(industry), [industry]);
  const workflow = useMemo(
    () =>
      industry === "real-estate"
        ? generateWorkflow("viewing-request", project.profile)
        : project.workflows[0],
    [project, industry],
  );
  const execution = useMemo(
    () =>
      ran
        ? runSimulation(
            workflow,
            startSimulation(
              workflow,
              {
                ...baseSimulationInputs,
                available: !unavailable,
                matched: !unavailable,
              },
              "landing-preview",
            ),
          )
        : null,
    [workflow, unavailable, ran],
  );
  const trace = execution?.executionLog ?? [];
  const executed = [
    trace.some(
      (e) => workflow.nodes.find((n) => n.id === e.nodeId)?.kind === "trigger",
    ),
    trace.some((e) =>
      ["collect", "classify", "interpret", "transform", "qualify"].includes(
        workflow.nodes.find((n) => n.id === e.nodeId)?.kind || "",
      ),
    ),
    trace.some((e) =>
      ["condition", "availability", "lookup", "consent"].includes(
        workflow.nodes.find((n) => n.id === e.nodeId)?.kind || "",
      ),
    ),
    trace.some((e) =>
      ["crm", "request", "spreadsheet", "notify"].includes(
        workflow.nodes.find((n) => n.id === e.nodeId)?.kind || "",
      ),
    ),
    trace.some((e) => e.state === "handoff"),
  ];
  const steps = [
    {
      label: "Receive request",
      icon: "message",
      detail: "One synthetic enquiry",
    },
    {
      label: "Organize the details",
      icon: "filter",
      detail: "Approved fields and explicit rules",
    },
    {
      label: "Check the path",
      icon: "branch",
      detail: unavailable
        ? "Unavailable / no sample match"
        : "A supported sample result",
    },
    {
      label: "Prepare the request",
      icon: "database",
      detail: "A simulated record, never a live write",
    },
    {
      label: "Human review",
      icon: "person",
      detail: industryById(industry)?.team || "Responsible team",
    },
  ];
  return (
    <div className="aa-product-preview" data-ui>
      <header>
        <span>
          <ArchitectIcon name="branch" size={18} />A request, made clear.
        </span>
        <small>Interactive planning preview</small>
      </header>
      <div
        className="aa-preview-industries"
        role="group"
        aria-label="Preview industry"
      >
        {(["restaurant", "real-estate", "clinic", "ecommerce"] as const).map(
          (id) => (
            <button
              type="button"
              key={id}
              aria-pressed={industry === id}
              onClick={() => {
                setIndustry(id);
                setRan(false);
              }}
            >
              {industryById(id)?.shortName}
            </button>
          ),
        )}
      </div>
      <div className="aa-preview-canvas">
        <div className="aa-preview-workflow-title">
          <span>Sample workflow</span>
          <strong>{workflow.name}</strong>
        </div>
        <ol>
          {steps.map((step, i) => (
            <li key={step.label} data-active={ran && executed[i]}>
              <span className="aa-preview-path-dot" aria-hidden="true" />
              <ArchitectIcon name={step.icon} />
              <div>
                <strong>{step.label}</strong>
                <small>{step.detail}</small>
              </div>
              <span>
                {ran ? (!executed[i] ? "Skipped" : "Simulated") : "Planned"}
              </span>
            </li>
          ))}
        </ol>
      </div>
      <footer>
        <label>
          <input
            type="checkbox"
            checked={unavailable}
            onChange={(e) => {
              setUnavailable(e.target.checked);
              setRan(false);
            }}
          />
          Try an unavailable result
        </label>
        <button type="button" onClick={() => setRan(true)}>
          Run sample
          <ArchitectIcon name="trigger" size={16} />
        </button>
      </footer>
      <p className="aa-preview-result" role="status">
        {execution
          ? `${trace.length} actual graph steps visited. ${execution.status === "handoff" ? "Handed to a person for review." : "Sample path ended."} Nothing was sent or booked.`
          : "No live accounts. The same deterministic engine powers the full studio."}
      </p>
      {execution && (
        <details>
          <summary>Inspect the actual execution</summary>
          <ol className="aa-preview-log">
            {trace.map((e) => (
              <li key={e.sequence}>
                <strong>{e.title}</strong>
                <span>{e.output}</span>
              </li>
            ))}
          </ol>
        </details>
      )}
    </div>
  );
}
