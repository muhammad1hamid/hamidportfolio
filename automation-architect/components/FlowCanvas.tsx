"use client";
import { useEffect, useMemo, useRef } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  Handle,
  Position,
  useNodesState,
  useEdgesState,
  type Edge,
  type Node,
  type NodeProps,
  type ReactFlowInstance,
  type Connection,
} from "@xyflow/react";
import "@xyflow/react/style.css";
import type { SimulationContext, Workflow, WorkflowNode } from "../types";
import {
  branchingKinds,
  terminalKinds,
  validateWorkflow,
} from "../engine/workflow";
import { nodeDefinitions } from "../data/catalog";
import { ArchitectIcon } from "./Primitives";

type GraphNode = Node<
  {
    step: WorkflowNode;
    execution?: string;
    active?: boolean;
    invalid?: boolean;
  },
  "architect"
>;
function ArchitectNode({ data, selected }: NodeProps<GraphNode>) {
  const step = data.step;
  return (
    <div
      className="aa-flow-node"
      data-selected={selected}
      data-invalid={data.invalid}
      data-state={data.active ? "active" : data.execution}
    >
      <header>
        <ArchitectIcon name={nodeDefinitions[step.kind].icon} size={17} />
        <span>{nodeDefinitions[step.kind].name}</span>
        <small>
          {data.invalid
            ? "Needs review"
            : data.active
              ? "Next"
              : data.execution || "Plan"}
        </small>
      </header>
      <strong>{step.title}</strong>
      <p>{step.description}</p>
      {step.kind !== "trigger" && (
        <Handle
          type="target"
          position={Position.Top}
          id="input"
          title="Step input: use the Connect steps controls for a keyboard alternative"
          aria-hidden="true"
        />
      )}
      {!terminalKinds.includes(step.kind) &&
        (branchingKinds.includes(step.kind) ? (
          <>
            <Handle
              type="source"
              position={Position.Bottom}
              id="true"
              style={{ left: "30%" }}
              title="True output: use the Connect steps controls for a keyboard alternative"
              aria-hidden="true"
            />
            <Handle
              type="source"
              position={Position.Bottom}
              id="false"
              style={{ left: "70%" }}
              title="False output: use the Connect steps controls for a keyboard alternative"
              aria-hidden="true"
            />
            <footer>
              <span>True</span>
              <span>False</span>
            </footer>
          </>
        ) : (
          <Handle
            type="source"
            position={Position.Bottom}
            id="next"
            title="Next output: use the Connect steps controls for a keyboard alternative"
            aria-hidden="true"
          />
        ))}
      {step.config.integration && (
        <Handle
          type="source"
          position={Position.Right}
          id="error"
          title="Integration error output: use the Connect steps controls for a keyboard alternative"
          aria-hidden="true"
        />
      )}
    </div>
  );
}
const nodeTypes = { architect: ArchitectNode };
export default function FlowCanvas({
  workflow,
  selectedId,
  simulation,
  onSelect,
  onMove,
  onConnect,
  onRemoveEdges,
}: {
  workflow: Workflow;
  selectedId: string;
  simulation?: SimulationContext;
  onSelect: (id: string) => void;
  onMove: (id: string, position: { x: number; y: number }) => void;
  onConnect: (connection: Connection) => void;
  onRemoveEdges: (ids: string[]) => void;
}) {
  const invalidNodes = useMemo(
    () =>
      new Set(
        validateWorkflow(workflow).flatMap((issue) =>
          issue.nodeId ? [issue.nodeId] : [],
        ),
      ),
    [workflow],
  );
  const initial = useMemo(
    () =>
      workflow.nodes.map((step) => ({
        id: step.id,
        type: "architect" as const,
        position: step.position,
        data: { step },
        ariaLabel: `${step.title}. ${step.description}`,
      })),
    [workflow],
  );
  const [nodes, setNodes, onNodesChange] = useNodesState<GraphNode>(initial);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>(
    workflow.edges.map((edge) => ({
      ...edge,
      sourceHandle: edge.port,
      targetHandle: "input",
      label: edge.port === "next" ? "" : edge.port,
      type: "smoothstep",
    })),
  );
  const instance = useRef<ReactFlowInstance<GraphNode> | null>(null);
  useEffect(
    () =>
      setNodes(
        workflow.nodes.map((step) => ({
          id: step.id,
          type: "architect",
          selected: selectedId === step.id,
          position: step.position,
          data: {
            step,
            invalid: invalidNodes.has(step.id),
            execution: simulation?.executionLog.find(
              (e) => e.nodeId === step.id,
            )?.state,
            active: simulation?.currentNodeId === step.id,
          },
          ariaLabel: `${step.title}. ${step.description}`,
        })),
      ),
    [workflow.nodes, selectedId, simulation, setNodes, invalidNodes],
  );
  useEffect(
    () =>
      setEdges(
        workflow.edges.map((edge) => ({
          ...edge,
          sourceHandle: edge.port,
          targetHandle: "input",
          label: edge.port === "next" ? "" : edge.port,
          type: "smoothstep",
          className: simulation?.executionLog.some(
            (e) => e.nodeId === edge.source && e.port === edge.port,
          )
            ? "aa-edge-traversed"
            : "",
          animated: false,
        })),
      ),
    [workflow.edges, simulation, setEdges],
  );
  return (
    <div className="aa-canvas" data-lenis-prevent>
      <ReactFlow<GraphNode>
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={(_, node) => onSelect(node.id)}
        onPaneClick={() => onSelect("")}
        onEdgeClick={() => onSelect("")}
        onNodeDragStop={(_, node) => onMove(node.id, node.position)}
        onConnect={onConnect}
        onEdgesDelete={(removed) => onRemoveEdges(removed.map((e) => e.id))}
        onInit={(value) => {
          instance.current = value;
        }}
        fitView
        fitViewOptions={{
          nodes: workflow.nodes.slice(0, 3).map((node) => ({ id: node.id })),
          padding: 0.14,
          minZoom: 0.65,
          maxZoom: 1,
        }}
        minZoom={0.2}
        maxZoom={1.5}
        forceColorMode="dark"
        deleteKeyCode={null}
        attributionPosition="bottom-left"
        ariaLabelConfig={{
          "controls.zoomIn.ariaLabel": "Zoom in",
          "controls.zoomOut.ariaLabel": "Zoom out",
          "controls.fitView.ariaLabel": "Fit workflow to view",
        }}
      >
        <button
          type="button"
          className="aa-canvas-delete-edge"
          disabled={!edges.some((e) => e.selected)}
          onClick={() =>
            onRemoveEdges(edges.filter((e) => e.selected).map((e) => e.id))
          }
        >
          Delete selected connection
        </button>
        <Background gap={24} size={1} color="#3a3b3b" />
        <Controls showInteractive={false} />
        <button
          type="button"
          className="aa-canvas-fit"
          onClick={() =>
            instance.current?.fitView({ duration: 0, padding: 0.12 })
          }
        >
          Fit workflow
        </button>
      </ReactFlow>
      <span className="aa-canvas-hint">
        Drag or pinch to explore · Fit workflow shows the whole graph.
      </span>
    </div>
  );
}
