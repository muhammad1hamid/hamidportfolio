"use client";
import { useEffect, useRef, useState } from "react";
import { conditionFields, type NodeConfig, type WorkflowNode } from "../types";
import { integrations, nodeDefinitions } from "../data/catalog";
import { branchingKinds, operators } from "../engine/workflow";
import { ArchitectIcon, Field, Numeric } from "./Primitives";

export function NodeInspector({
  node,
  onChange,
  onClose,
  onDuplicate,
  onRemove,
}: {
  node: WorkflowNode;
  onChange: (node: WorkflowNode) => void;
  onClose: () => void;
  onDuplicate: () => void;
  onRemove: () => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const sync = () => setMobile(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const root = ref.current;
    root?.querySelector<HTMLElement>("button")?.focus({ preventScroll: true });
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (
        event.key === "Tab" &&
        window.matchMedia("(max-width: 767px)").matches &&
        root
      ) {
        const controls = [
          ...root.querySelectorAll<HTMLElement>(
            "button:not([disabled]),input,select,textarea",
          ),
        ];
        const first = controls[0];
        const last = controls.at(-1);
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("keydown", key);
      previous?.focus({ preventScroll: true });
    };
  }, [node.id, onClose]);
  const change = (patch: Partial<NodeConfig>) =>
    onChange({ ...node, config: { ...node.config, ...patch } });
  const textField = (key: keyof NodeConfig, label: string, max = 700) => (
    <Field key={key} label={label}>
      <textarea
        rows={2}
        maxLength={max}
        value={String(node.config[key])}
        onChange={(e) => change({ [key]: e.target.value })}
      />
    </Field>
  );
  return (
    <aside
      ref={ref}
      className="aa-inspector"
      role={mobile ? "dialog" : undefined}
      aria-modal={mobile || undefined}
      aria-label="Selected step settings"
      data-lenis-prevent
    >
      <header>
        <div>
          <span>{nodeDefinitions[node.kind].category}</span>
          <h2>Step settings</h2>
        </div>
        <button
          type="button"
          className="aa-icon-button"
          aria-label="Close step settings"
          onClick={onClose}
        >
          <ArchitectIcon name="close" />
        </button>
      </header>
      <Field label="Step title">
        <input
          maxLength={140}
          value={node.title}
          onChange={(e) => onChange({ ...node, title: e.target.value })}
        />
      </Field>
      <Field label="Step description">
        <textarea
          rows={2}
          maxLength={700}
          value={node.description}
          onChange={(e) => onChange({ ...node, description: e.target.value })}
        />
      </Field>
      {node.kind === "trigger" && (
        <>
          {textField("source", "Trigger source", 200)}
          {textField("event", "Event type", 200)}
          {textField("requiredFields", "Expected administrative fields")}
        </>
      )}
      {node.kind === "interpret" && (
        <>
          {textField("responsibility", "Intended responsibility")}
          {textField("requiredFields", "Required information")}
          {textField("output", "Expected output")}
          {textField("fallback", "Fallback / escalation conditions")}
        </>
      )}
      {node.kind === "collect" &&
        textField("requiredFields", "Required fields")}
      {node.kind === "transform" && (
        <>
          {textField("requiredFields", "Input fields")}
          {textField("output", "Prepared output")}
        </>
      )}
      {branchingKinds.includes(node.kind) && (
        <>
          <Field label="Condition field">
            <select
              value={
                node.kind === "availability"
                  ? "available"
                  : node.kind === "consent"
                    ? "consent"
                    : node.config.field
              }
              disabled={node.kind !== "condition"}
              onChange={(e) =>
                change({ field: e.target.value as NodeConfig["field"] })
              }
            >
              {conditionFields.map((f) => (
                <option key={f}>{f}</option>
              ))}
            </select>
          </Field>
          <Field label="Operator">
            <select
              value={node.config.operator}
              onChange={(e) =>
                change({ operator: e.target.value as NodeConfig["operator"] })
              }
            >
              {operators.map((f) => (
                <option key={f}>{f}</option>
              ))}
            </select>
          </Field>
          <Field
            label="Comparison value"
            help="Numeric comparisons need a number. “is-true” checks a real boolean and ignores this text."
          >
            <input
              maxLength={200}
              value={node.config.value}
              onChange={(e) => change({ value: e.target.value })}
            />
          </Field>
        </>
      )}
      {node.kind === "qualify" && (
        <Numeric
          label="Example budget threshold"
          max={1e12}
          value={node.config.threshold}
          onChange={(value) => change({ threshold: value ?? 0 })}
          help="A scenario criterion, not a quote or financial eligibility decision."
        />
      )}
      {node.kind === "respond" &&
        textField("message", "Simulated response", 1500)}
      {[
        "lookup",
        "crm",
        "spreadsheet",
        "request",
        "notify",
        "reminder",
        "availability",
      ].includes(node.kind) && (
        <Field
          label="Planned integration"
          help="This is a simulated connection. No account or token is requested."
        >
          <select
            value={node.config.integration}
            onChange={(e) => change({ integration: e.target.value })}
          >
            <option value="">Choose a connection</option>
            {integrations.map((i) => (
              <option value={i.id} key={i.id}>
                {i.name}
              </option>
            ))}
          </select>
        </Field>
      )}
      {["notify", "reminder", "handoff"].includes(node.kind) && (
        <>
          {textField("recipient", "Responsible role", 200)}
          {textField("nextAction", "Expected next action")}
        </>
      )}
      {node.kind === "handoff" && (
        <>
          {textField("handoffReason", "Handoff reason")}
          {textField("requiredFields", "Context to pass to the person")}
        </>
      )}
      <p className="aa-small">
        Text is rendered as plain content. No JavaScript, live message or
        external operation can be executed from this inspector.
      </p>
      <div className="aa-actions">
        <button type="button" onClick={onDuplicate}>
          Duplicate
        </button>
        <button type="button" className="aa-danger" onClick={onRemove}>
          Remove step
        </button>
      </div>
    </aside>
  );
}
