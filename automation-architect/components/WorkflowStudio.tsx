"use client";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Connection } from "@xyflow/react";
import type { NodeKind, Port, Workflow, WorkflowNode } from "../types";
import { nodeKinds } from "../types";
import { nodeDefinitions } from "../data/catalog";
import {
  autoLayout,
  branchingKinds,
  generateWorkflow,
  graphLimits,
  inputFingerprint,
  newNode,
  terminalKinds,
  validateWorkflow,
} from "../engine/workflow";
import { NodeInspector } from "./NodeInspector";
import {
  ArchitectIcon,
  ConfirmDialog,
  Field,
  Notice,
  type ModuleProps,
} from "./Primitives";
const FlowCanvas = dynamic(() => import("./FlowCanvas"), {
  ssr: false,
  loading: () => (
    <p className="aa-empty">
      Opening the workflow canvas… The accessible explorer remains available.
    </p>
  ),
});

export function WorkflowStudio({ project, update, announce }: ModuleProps) {
  const workflow =
    project.workflows.find((w) => w.id === project.preferences.workflowId) ??
    project.workflows[0];
  const [selectedId, setSelectedId] = useState("");
  const [search, setSearch] = useState("");
  const [kind, setKind] = useState<NodeKind>("condition");
  const [source, setSource] = useState("");
  const [target, setTarget] = useState("");
  const [port, setPort] = useState<Port>("next");
  const [resetting, setResetting] = useState(false);
  const [full, setFull] = useState(false);
  const [revision, setRevision] = useState(0);
  const history = useRef<{ undo: Workflow[]; redo: Workflow[] }>({
    undo: [],
    redo: [],
  });
  const close = useCallback(() => setSelectedId(""), []);
  useEffect(() => {
    setSelectedId("");
    setSource("");
    setTarget("");
    history.current = { undo: [], redo: [] };
    setRevision((v) => v + 1);
  }, [workflow?.id]);
  const commit = useCallback(
    (next: Workflow, remember = true) => {
      if (!workflow) return;
      if (remember) {
        history.current.undo = [
          ...history.current.undo.slice(-24),
          structuredClone(workflow),
        ];
        history.current.redo = [];
        setRevision((v) => v + 1);
      }
      update((p) => ({
        ...p,
        workflows: p.workflows.map((w) =>
          w.id === workflow.id ? { ...next, customized: true } : w,
        ),
        simulations: Object.fromEntries(
          Object.entries(p.simulations).filter(([key]) => key !== workflow.id),
        ),
      }));
    },
    [workflow, update],
  );
  const undo = useCallback(
    (redo = false) => {
      if (!workflow) return;
      const from = redo ? history.current.redo : history.current.undo;
      const to = redo ? history.current.undo : history.current.redo;
      const previous = from.pop();
      if (!previous) return;
      to.push(structuredClone(workflow));
      commit(previous, false);
      setRevision((v) => v + 1);
      setSelectedId("");
    },
    [workflow, commit],
  );
  const removeNode = useCallback(() => {
    if (!workflow || !selectedId) return;
    commit({
      ...workflow,
      nodes: workflow.nodes.filter((n) => n.id !== selectedId),
      edges: workflow.edges.filter(
        (e) => e.source !== selectedId && e.target !== selectedId,
      ),
    });
    setSelectedId("");
    announce("Step removed. Undo can restore it.");
  }, [workflow, selectedId, commit, announce]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (
        (e.target as HTMLElement)?.closest(
          "input,textarea,select,[contenteditable=true],dialog,[role=dialog]",
        )
      )
        return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        undo(e.shiftKey);
      } else if (e.key === "Delete" && selectedId) {
        e.preventDefault();
        removeNode();
      } else if (e.key === "Escape") {
        setFull(false);
        setSelectedId("");
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [undo, removeNode, selectedId]);
  const connect = (
    connection: Pick<Connection, "source" | "target" | "sourceHandle">,
  ) => {
    if (!workflow || !connection.source || !connection.target) {
      announce("Choose both a source and a destination step.");
      return;
    }
    const p = (connection.sourceHandle || "next") as Port;
    if (
      workflow.edges.some((e) => e.source === connection.source && e.port === p)
    ) {
      announce(
        "That output already has a connection. Remove its existing connection first.",
      );
      return;
    }
    if (workflow.edges.length >= graphLimits.edges) {
      announce("This workflow has reached its 120-connection limit.");
      return;
    }
    commit({
      ...workflow,
      edges: [
        ...workflow.edges,
        {
          id: `edge-${crypto.randomUUID()}`,
          source: connection.source,
          target: connection.target,
          port: p,
        },
      ],
    });
    announce("Connection added. Validation checks the resulting path.");
  };
  const custom = () => {
    if (project.workflows.length >= graphLimits.workflows) {
      announce("This project can hold up to 12 workflows.");
      return;
    }
    const id = `custom-${crypto.randomUUID()}`;
    const trigger = newNode("trigger", `${id}-trigger`, { x: 80, y: 40 });
    const end = newNode(
      project.profile.industry === "clinic" ? "handoff" : "complete",
      `${id}-end`,
      { x: 80, y: 240 },
    );
    const w: Workflow = {
      id,
      templateId: null,
      templateVersion: 1,
      name: "My custom workflow",
      industry: project.profile.industry || "other",
      requiresHuman: project.profile.industry === "clinic",
      nodes: [trigger, end],
      edges: [
        { id: `${id}-first`, source: trigger.id, target: end.id, port: "next" },
      ],
      customized: true,
      inputFingerprint: inputFingerprint(project.profile),
    };
    update((p) => ({
      ...p,
      workflows: [...p.workflows, w],
      preferences: { ...p.preferences, workflowId: id },
    }));
  };
  const issues = workflow ? validateWorkflow(workflow) : [];
  const selected = workflow?.nodes.find((n) => n.id === selectedId);
  const sourceNode = workflow?.nodes.find((n) => n.id === source);
  const ports: Port[] =
    !sourceNode || terminalKinds.includes(sourceNode.kind)
      ? []
      : [
          ...(branchingKinds.includes(sourceNode.kind)
            ? (["true", "false"] as Port[])
            : (["next"] as Port[])),
          ...(sourceNode.config.integration ? (["error"] as Port[]) : []),
        ];
  return (
    <div
      className={`aa-module aa-workflow-module${full ? " aa-workflow-full" : ""}`}
      data-history-revision={revision}
    >
      <header className="aa-module-head">
        <div>
          <p className="aa-overline">Editable planning graph</p>
          <h1>Workflow studio</h1>
          <p>
            Design and test a process. Connections are plans, never live
            integrations.
          </p>
        </div>
        <button type="button" onClick={custom}>
          New custom workflow
          <ArchitectIcon name="plus" size={16} />
        </button>
      </header>
      {!workflow ? (
        <Notice>
          Add an opportunity to your blueprint or create a custom workflow to
          begin.
        </Notice>
      ) : (
        <>
          <div className="aa-workflow-select">
            <Field label="Active workflow">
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
                  <option value={w.id} key={w.id}>
                    {w.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Workflow name">
              <input
                maxLength={140}
                value={workflow.name}
                onChange={(e) => commit({ ...workflow, name: e.target.value })}
              />
            </Field>
          </div>
          {workflow.inputFingerprint !== inputFingerprint(project.profile) && (
            <Notice kind="warning">
              Discovery changed after this graph was created. Your manual edits
              are preserved. Review the source, scope and handoff, or explicitly
              reset the workflow to the current industry template.
            </Notice>
          )}
          <div className="aa-workflow-toolbar">
            <div role="group" aria-label="Workflow view">
              <button
                type="button"
                aria-pressed={project.preferences.view === "explorer"}
                onClick={() =>
                  update((p) => ({
                    ...p,
                    preferences: { ...p.preferences, view: "explorer" },
                  }))
                }
              >
                Explorer
              </button>
              <button
                type="button"
                aria-pressed={project.preferences.view === "canvas"}
                onClick={() =>
                  update((p) => ({
                    ...p,
                    preferences: { ...p.preferences, view: "canvas" },
                  }))
                }
              >
                Canvas
              </button>
            </div>
            <button
              type="button"
              disabled={!history.current.undo.length}
              onClick={() => undo()}
            >
              Undo
            </button>
            <button
              type="button"
              disabled={!history.current.redo.length}
              onClick={() => undo(true)}
            >
              Redo
            </button>
            <button type="button" onClick={() => commit(autoLayout(workflow))}>
              Auto layout
            </button>
            <button type="button" onClick={() => setResetting(true)}>
              Reset
            </button>
            <button type="button" onClick={() => setFull((v) => !v)}>
              {full ? "Exit full workspace" : "Full workspace"}
            </button>
          </div>
          <div
            className={`aa-workspace-body${selected ? " aa-with-inspector" : ""}`}
          >
            <div className="aa-workspace-main">
              {project.preferences.view === "canvas" ? (
                <FlowCanvas
                  workflow={workflow}
                  selectedId={selectedId}
                  simulation={project.simulations[workflow.id]}
                  onSelect={setSelectedId}
                  onMove={(id, position) =>
                    commit({
                      ...workflow,
                      nodes: workflow.nodes.map((n) =>
                        n.id === id ? { ...n, position } : n,
                      ),
                    })
                  }
                  onConnect={connect}
                  onRemoveEdges={(ids) =>
                    commit({
                      ...workflow,
                      edges: workflow.edges.filter((e) => !ids.includes(e.id)),
                    })
                  }
                />
              ) : (
                <ol className="aa-explorer" aria-label="Workflow steps">
                  {workflow.nodes
                    .filter(
                      (n) =>
                        !search ||
                        `${n.title} ${n.description} ${n.kind}`
                          .toLowerCase()
                          .includes(search.toLowerCase()),
                    )
                    .map((n, i) => (
                      <li key={n.id} data-selected={selectedId === n.id}>
                        <button
                          type="button"
                          className="aa-explorer-node"
                          onClick={() => setSelectedId(n.id)}
                        >
                          <span className="aa-node-index">{i + 1}</span>
                          <ArchitectIcon name={nodeDefinitions[n.kind].icon} />
                          <span>
                            <small>{nodeDefinitions[n.kind].name}</small>
                            <strong>{n.title}</strong>
                            <span>{n.description}</span>
                          </span>
                          <span className="aa-edit-word">Edit ↗</span>
                        </button>
                        <div className="aa-explorer-branches">
                          {workflow.edges
                            .filter((e) => e.source === n.id)
                            .map((e) => (
                              <button
                                type="button"
                                key={e.id}
                                onClick={() => setSelectedId(e.target)}
                              >
                                {e.port} →{" "}
                                {workflow.nodes.find(
                                  (node) => node.id === e.target,
                                )?.title || "Missing step"}
                              </button>
                            ))}
                        </div>
                      </li>
                    ))}
                </ol>
              )}
              <details className="aa-add-node" open>
                <summary>Add or find a step</summary>
                <div className="aa-form-grid">
                  <Field label="Search steps">
                    <input
                      type="search"
                      maxLength={100}
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </Field>
                  <Field label="New step type">
                    <select
                      value={kind}
                      onChange={(e) => setKind(e.target.value as NodeKind)}
                    >
                      {nodeKinds.map((k) => (
                        <option key={k} value={k}>
                          {nodeDefinitions[k].name}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>
                <button
                  type="button"
                  disabled={workflow.nodes.length >= graphLimits.nodes}
                  onClick={() => {
                    const node = newNode(kind, `node-${crypto.randomUUID()}`, {
                      x: 80,
                      y: workflow.nodes.length * 164 + 40,
                    });
                    commit({ ...workflow, nodes: [...workflow.nodes, node] });
                    setSelectedId(node.id);
                  }}
                >
                  Add step
                  <ArchitectIcon name="plus" size={16} />
                </button>
              </details>
              <details className="aa-connections">
                <summary>
                  Connect steps without dragging · {workflow.edges.length}{" "}
                  connections
                </summary>
                <div className="aa-connect-fields">
                  <Field label="From step">
                    <select
                      value={source}
                      onChange={(e) => {
                        const node = workflow.nodes.find(
                          (n) => n.id === e.target.value,
                        );
                        setSource(e.target.value);
                        setPort(
                          node && branchingKinds.includes(node.kind)
                            ? "true"
                            : "next",
                        );
                      }}
                    >
                      <option value="">Choose source</option>
                      {workflow.nodes
                        .filter((n) => !terminalKinds.includes(n.kind))
                        .map((n) => (
                          <option value={n.id} key={n.id}>
                            {n.title}
                          </option>
                        ))}
                    </select>
                  </Field>
                  <Field label="Output">
                    <select
                      value={port}
                      onChange={(e) => setPort(e.target.value as Port)}
                    >
                      {ports.length ? (
                        ports.map((p) => <option key={p}>{p}</option>)
                      ) : (
                        <option value="next">Choose a source first</option>
                      )}
                    </select>
                  </Field>
                  <Field label="To step">
                    <select
                      value={target}
                      onChange={(e) => setTarget(e.target.value)}
                    >
                      <option value="">Choose destination</option>
                      {workflow.nodes
                        .filter((n) => n.kind !== "trigger")
                        .map((n) => (
                          <option value={n.id} key={n.id}>
                            {n.title}
                          </option>
                        ))}
                    </select>
                  </Field>
                  <button
                    type="button"
                    onClick={() =>
                      connect({ source, target, sourceHandle: port })
                    }
                  >
                    Connect
                  </button>
                </div>
                <ul className="aa-edge-list">
                  {workflow.edges.map((e) => (
                    <li key={e.id}>
                      <span>
                        {workflow.nodes.find((n) => n.id === e.source)?.title}{" "}
                        <b>{e.port} →</b>{" "}
                        {workflow.nodes.find((n) => n.id === e.target)?.title}
                      </span>
                      <button
                        type="button"
                        aria-label={`Remove ${e.port} connection from ${workflow.nodes.find((n) => n.id === e.source)?.title}`}
                        onClick={() =>
                          commit({
                            ...workflow,
                            edges: workflow.edges.filter(
                              (edge) => edge.id !== e.id,
                            ),
                          })
                        }
                      >
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
              </details>
            </div>
            {selected && (
              <NodeInspector
                node={selected}
                onClose={close}
                onChange={(node: WorkflowNode) =>
                  commit({
                    ...workflow,
                    nodes: workflow.nodes.map((n) =>
                      n.id === node.id ? node : n,
                    ),
                  })
                }
                onDuplicate={() => {
                  if (workflow.nodes.length >= graphLimits.nodes) {
                    announce(
                      "This workflow has reached its 60-step limit. Remove a step before duplicating.",
                    );
                    return;
                  }
                  const copy = {
                    ...structuredClone(selected),
                    id: `node-${crypto.randomUUID()}`,
                    title: selected.title.slice(0, 130) + " copy",
                    position: {
                      x: selected.position.x + 70,
                      y: selected.position.y + 60,
                    },
                  };
                  commit({ ...workflow, nodes: [...workflow.nodes, copy] });
                  setSelectedId(copy.id);
                }}
                onRemove={removeNode}
              />
            )}
          </div>
          <section className="aa-validation" aria-label="Workflow validation">
            <h2>
              {issues.length
                ? `${issues.length} items to resolve`
                : "Workflow structure is valid"}
            </h2>
            {issues.length ? (
              <ul>
                {issues.map((issue, i) => (
                  <li key={`${issue.code}-${i}`}>
                    <button
                      type="button"
                      onClick={() => {
                        if (issue.nodeId) setSelectedId(issue.nodeId);
                      }}
                    >
                      {issue.message}
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p>
                One trigger, supported settings, connected branches and safe
                endings. This validates the plan, not an external account.
              </p>
            )}
            <button
              type="button"
              className="aa-primary"
              disabled={!!issues.length}
              onClick={() => {
                setFull(false);
                update((p) => ({
                  ...p,
                  preferences: {
                    ...p.preferences,
                    module: "simulator",
                    workflowId: workflow.id,
                  },
                }));
              }}
            >
              Test this workflow
              <ArchitectIcon name="arrow" size={16} />
            </button>
          </section>
          {resetting && (
            <ConfirmDialog
              title="Replace this edited workflow?"
              action="Reset workflow"
              onClose={() => setResetting(false)}
              onConfirm={() => {
                if (workflow.templateId) {
                  const generated = generateWorkflow(
                    workflow.templateId,
                    project.profile,
                  );
                  commit({ ...generated, id: workflow.id });
                } else {
                  const trigger = newNode("trigger", `${workflow.id}-trigger`);
                  const end = newNode(
                    workflow.industry === "clinic" ? "handoff" : "complete",
                    `${workflow.id}-end`,
                    { x: 0, y: 200 },
                  );
                  commit({
                    ...workflow,
                    nodes: [trigger, end],
                    edges: [
                      {
                        id: `${workflow.id}-connection`,
                        source: trigger.id,
                        target: end.id,
                        port: "next",
                      },
                    ],
                    inputFingerprint: inputFingerprint(project.profile),
                  });
                }
                setSelectedId("");
              }}
            >
              <p>
                Current nodes, connections and settings will be replaced. Undo
                can restore the previous graph. No unrelated workflow is
                changed.
              </p>
            </ConfirmDialog>
          )}
        </>
      )}
    </div>
  );
}
