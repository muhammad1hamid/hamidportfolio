import { nodeDefinitions, integrationById } from "../data/catalog";
import { industryById } from "../data/industries";
import { templateById } from "../data/templates";
import {
  conditionFields,
  nodeKinds,
  type BusinessProfile,
  type ConditionOperator,
  type NodeConfig,
  type NodeKind,
  type Port,
  type ValidationIssue,
  type Workflow,
  type WorkflowNode,
} from "../types";

export const graphLimits = { nodes: 60, edges: 120, workflows: 12, steps: 120 };
export const branchingKinds: NodeKind[] = [
  "condition",
  "availability",
  "consent",
];
export const terminalKinds: NodeKind[] = ["handoff", "complete", "stop"];
export const operators: ConditionOperator[] = [
  "equals",
  "not-equals",
  "gte",
  "lte",
  "contains",
  "is-true",
];
export const defaultConfig = (): NodeConfig => ({
  source: "Website form",
  event: "Customer request",
  requiredFields: "Request category and administrative preferences",
  responsibility: "Interpret only approved business information",
  output: "An approved request category",
  fallback: "Ask the responsible team to review",
  field: "hasRequiredInfo",
  operator: "is-true",
  value: "true",
  integration: "",
  recipient: "Responsible operator",
  message:
    "Your request is ready for review. This is a simulated response; nothing has been sent or booked.",
  handoffReason: "The request needs a person to review the details",
  nextAction: "Review the request and confirm an appropriate next step",
  threshold: 100000,
});
// Change detection only, never an integrity or security signature.
const fingerprint = (value: unknown) => {
  let hash = 2166136261;
  for (const character of JSON.stringify(value))
    hash = Math.imul(hash ^ character.charCodeAt(0), 16777619);
  return (hash >>> 0).toString(16);
};
export const inputFingerprint = (profile: BusinessProfile) =>
  fingerprint({
    industry: profile.industry,
    channels: [...profile.channels].sort(),
    processes: [...profile.processes].sort(),
    answers: profile.answers,
  });
export const workflowFingerprint = (workflow: Workflow) =>
  fingerprint({
    nodes: workflow.nodes.map(({ id, kind, config }) => ({ id, kind, config })),
    edges: workflow.edges,
    requiresHuman: workflow.requiresHuman,
  });
export function newNode(
  kind: NodeKind,
  id: string,
  position = { x: 0, y: 0 },
): WorkflowNode {
  const config = defaultConfig();
  if (kind === "availability") {
    config.field = "available";
    config.integration = "calendar";
  }
  if (kind === "consent") config.field = "consent";
  const integration: Partial<Record<NodeKind, string>> = {
    crm: "crm",
    spreadsheet: "spreadsheet",
    request: "calendar",
    notify: "staff",
    reminder: "email",
    lookup: "documents",
  };
  if (integration[kind]) config.integration = integration[kind]!;
  return {
    id,
    kind,
    title: nodeDefinitions[kind].name,
    description: nodeDefinitions[kind].description,
    config,
    position,
  };
}
export function generateWorkflow(
  templateId: string,
  profile: BusinessProfile,
): Workflow {
  const template = templateById(templateId);
  if (!template) throw new Error("Choose a supported automation template.");
  const industry = industryById(profile.industry) ?? industryById("other")!;
  const workflow: Workflow = {
    id: templateId,
    templateId,
    templateVersion: template.version,
    name: template.name,
    industry: industry.id,
    requiresHuman: template.humanHandoffRequired || industry.id === "clinic",
    nodes: [],
    edges: [],
    customized: false,
    inputFingerprint: inputFingerprint(profile),
  };
  const add = (kind: NodeKind, title?: string) => {
    const node = newNode(kind, `${templateId}-n${workflow.nodes.length + 1}`);
    if (title) node.title = title;
    node.config.recipient = industry.team;
    workflow.nodes.push(node);
    return node;
  };
  const connect = (source: string, target: string, port: Port = "next") =>
    workflow.edges.push({
      id: `${source}-${port}-${target}`,
      source,
      target,
      port,
    });
  const trigger = add(
    "trigger",
    template.mode === "schedule"
      ? "Scheduled administrative review"
      : "Receive a business request",
  );
  trigger.config.source = template.requiredIntegrations.includes("whatsapp")
    ? "Official WhatsApp channel (planned)"
    : profile.channels[0] || "Approved source";
  trigger.config.event =
    template.mode === "schedule" ? "Scheduled event" : "Customer request";
  let previous = trigger;
  if (template.mode !== "schedule" && template.mode !== "manual") {
    const collect = add("collect", "Check the required information");
    connect(previous.id, collect.id);
    previous = collect;
    const information = add(
      "condition",
      "Is the required information present?",
    );
    connect(previous.id, information.id);
    previous = information;
  }
  if (template.mode === "intake") {
    const known = add("condition", "Is this a supported request?");
    known.config.field = "knownRequest";
    connect(
      previous.id,
      known.id,
      branchingKinds.includes(previous.kind) ? "true" : "next",
    );
    previous = known;
  }
  for (const recipe of template.steps) {
    const node = add(
      recipe.kind,
      recipe.title.replace("{request}", industry.requestNoun),
    );
    node.description = recipe.description;
    node.config = {
      ...node.config,
      ...recipe.config,
      ...(recipe.integration ? { integration: recipe.integration } : {}),
    };
    connect(
      previous.id,
      node.id,
      branchingKinds.includes(previous.kind) ? "true" : "next",
    );
    previous = node;
  }
  const human = add("handoff", `Review with ${industry.team.toLowerCase()}`);
  human.config.handoffReason =
    "The planned process needs human confirmation, an exception review, or missing information.";
  const complete = workflow.requiresHuman
    ? human
    : add("complete", "Complete the simulated path");
  connect(
    previous.id,
    complete.id,
    branchingKinds.includes(previous.kind) ? "true" : "next",
  );
  const error = add("error", "Preserve the uncertain result");
  connect(error.id, human.id);
  for (const node of workflow.nodes) {
    if (branchingKinds.includes(node.kind)) connect(node.id, human.id, "false");
    if (node.config.integration) connect(node.id, error.id, "error");
  }
  // A read-only process may never encounter an integration error. Do not leave orphan safety nodes.
  if (!workflow.edges.some((edge) => edge.target === error.id)) {
    workflow.nodes = workflow.nodes.filter((node) => node.id !== error.id);
    workflow.edges = workflow.edges.filter((edge) => edge.source !== error.id);
  }
  if (!workflow.edges.some((edge) => edge.target === human.id))
    workflow.nodes = workflow.nodes.filter((node) => node.id !== human.id);
  return autoLayout(workflow);
}

export function autoLayout(workflow: Workflow): Workflow {
  const depth = new Map<string, number>();
  const incoming = new Map(workflow.nodes.map((n) => [n.id, 0]));
  for (const edge of workflow.edges)
    incoming.set(edge.target, (incoming.get(edge.target) ?? 0) + 1);
  const queue = workflow.nodes
    .filter((n) => incoming.get(n.id) === 0)
    .map((n) => n.id);
  let iterations = 0;
  while (queue.length && iterations++ < graphLimits.edges) {
    const id = queue.shift()!;
    const current = depth.get(id) ?? 0;
    for (const edge of workflow.edges.filter((e) => e.source === id)) {
      depth.set(
        edge.target,
        Math.max(depth.get(edge.target) ?? 0, current + 1),
      );
      incoming.set(edge.target, (incoming.get(edge.target) ?? 1) - 1);
      if (incoming.get(edge.target) === 0) queue.push(edge.target);
    }
  }
  const occupied = new Map<number, Set<number>>();
  return {
    ...workflow,
    nodes: workflow.nodes.map((node, i) => {
      const rank = depth.get(node.id) ?? (node.kind === "trigger" ? 0 : i);
      const lanes = occupied.get(rank) ?? new Set<number>();
      let lane = node.kind === "handoff" || node.kind === "error" ? 1 : 0;
      while (lanes.has(lane)) lane++;
      lanes.add(lane);
      occupied.set(rank, lanes);
      return { ...node, position: { x: 80 + lane * 350, y: 40 + rank * 164 } };
    }),
  };
}

export function validateWorkflow(workflow: Workflow): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const issue = (
    code: string,
    message: string,
    nodeId?: string,
    edgeId?: string,
  ) =>
    issues.push({
      code,
      message,
      severity: "error",
      ...(nodeId ? { nodeId } : {}),
      ...(edgeId ? { edgeId } : {}),
    });
  if (
    workflow.nodes.length > graphLimits.nodes ||
    workflow.edges.length > graphLimits.edges
  ) {
    issue("size", "Reduce this workflow to 60 nodes and 120 connections.");
    return issues;
  }
  const ids = new Set<string>();
  for (const node of workflow.nodes) {
    if (ids.has(node.id))
      issue("duplicate-node", "Every node needs a unique identifier.", node.id);
    ids.add(node.id);
  }
  const triggers = workflow.nodes.filter((n) => n.kind === "trigger");
  if (triggers.length !== 1)
    issue("trigger", "Use exactly one trigger in this workflow.");
  const edgeIds = new Set<string>();
  for (const edge of workflow.edges) {
    if (edgeIds.has(edge.id))
      issue(
        "duplicate-edge",
        "Every connection needs a unique identifier.",
        undefined,
        edge.id,
      );
    edgeIds.add(edge.id);
    if (!ids.has(edge.source) || !ids.has(edge.target))
      issue(
        "reference",
        "Remove a connection pointing to a missing node.",
        undefined,
        edge.id,
      );
    const source = workflow.nodes.find((n) => n.id === edge.source);
    const target = workflow.nodes.find((n) => n.id === edge.target);
    if (
      target?.kind === "trigger" ||
      (source && terminalKinds.includes(source.kind))
    )
      issue(
        "connection-type",
        "A trigger cannot receive input and an ending cannot continue.",
        source?.id,
        edge.id,
      );
    if (
      source &&
      edge.port !== "error" &&
      (branchingKinds.includes(source.kind)
        ? !["true", "false"].includes(edge.port)
        : edge.port !== "next")
    )
      issue(
        "port",
        "Use the correct output handle for this step.",
        source.id,
        edge.id,
      );
    if (source && edge.port === "error" && !source.config.integration)
      issue(
        "error-port",
        "Only a step with a planned integration can use its error output.",
        source.id,
        edge.id,
      );
  }
  for (const node of workflow.nodes) {
    if (!nodeKinds.includes(node.kind))
      issue("kind", "Replace the unsupported node type.", node.id);
    if (!node.title.trim()) issue("title", "Give this step a title.", node.id);
    if (
      node.kind === "trigger" &&
      (!node.config.source.trim() || !node.config.event.trim())
    )
      issue("trigger-config", "Set the trigger source and event.", node.id);
    if (node.kind === "collect" && !node.config.requiredFields.trim())
      issue("fields", "Describe the required administrative fields.", node.id);
    if (
      node.kind === "interpret" &&
      (!node.config.responsibility.trim() ||
        !node.config.fallback.trim() ||
        !node.config.output.trim())
    )
      issue(
        "interpret-config",
        "Set the interpretation scope, expected output and fallback.",
        node.id,
      );
    if (
      node.kind === "handoff" &&
      (!node.config.recipient.trim() ||
        !node.config.handoffReason.trim() ||
        !node.config.nextAction.trim())
    )
      issue(
        "handoff-config",
        "Set the responsible role, handoff reason and next action.",
        node.id,
      );
    if (
      ["notify", "reminder"].includes(node.kind) &&
      !node.config.recipient.trim()
    )
      issue("recipient", "Set a responsible receiving role.", node.id);
    if (node.kind === "respond" && !node.config.message.trim())
      issue("message", "Write the simulated response.", node.id);
    if (
      node.kind === "qualify" &&
      (!Number.isFinite(node.config.threshold) || node.config.threshold < 0)
    )
      issue(
        "threshold",
        "Use a non-negative qualification threshold.",
        node.id,
      );
    if (node.config.integration && !integrationById(node.config.integration))
      issue("integration", "Choose a supported planned integration.", node.id);
    if (
      [
        "crm",
        "spreadsheet",
        "request",
        "lookup",
        "notify",
        "reminder",
        "availability",
      ].includes(node.kind) &&
      !node.config.integration
    )
      issue(
        "integration-config",
        "Select the planned integration. No live account is required for a labelled simulation.",
        node.id,
      );
    const outgoing = workflow.edges.filter((e) => e.source === node.id);
    for (const port of ["next", "true", "false", "error"])
      if (outgoing.filter((e) => e.port === port).length > 1)
        issue(
          "ambiguous",
          "Use one connection per output handle so execution is deterministic.",
          node.id,
        );
    if (branchingKinds.includes(node.kind)) {
      if (
        !conditionFields.includes(node.config.field) ||
        !operators.includes(node.config.operator)
      )
        issue(
          "condition",
          "Choose a supported condition field and operator.",
          node.id,
        );
      if (
        ["gte", "lte"].includes(node.config.operator) &&
        (node.config.value.trim() === "" ||
          !Number.isFinite(Number(node.config.value)))
      )
        issue("comparison", "Use a valid number for this comparison.", node.id);
      if (
        !["true", "false"].every((port) =>
          outgoing.some((e) => e.port === port),
        )
      )
        issue("branches", "Connect both the true and false paths.", node.id);
    } else if (
      !terminalKinds.includes(node.kind) &&
      !outgoing.some((e) => e.port === "next")
    )
      issue(
        "completion-path",
        "Connect this step to the next step or an ending.",
        node.id,
      );
    if (node.config.integration && !outgoing.some((e) => e.port === "error"))
      issue(
        "integration-fallback",
        "Connect the integration error output to an error or human-handling path.",
        node.id,
      );
    if (
      node.kind !== "trigger" &&
      !workflow.edges.some((e) => e.target === node.id)
    )
      issue(
        "unconnected",
        "Connect this step to the rest of the workflow or remove it.",
        node.id,
      );
  }
  const visiting = new Set<string>();
  const visited = new Set<string>();
  let cyclic = false;
  const visit = (id: string) => {
    if (visiting.has(id)) {
      cyclic = true;
      return;
    }
    if (visited.has(id)) return;
    visiting.add(id);
    for (const e of workflow.edges.filter(
      (e) => e.source === id && ids.has(e.target),
    ))
      visit(e.target);
    visiting.delete(id);
    visited.add(id);
  };
  for (const node of workflow.nodes) visit(node.id);
  if (cyclic)
    issue(
      "cycle",
      "Remove the cycle. This release supports bounded, acyclic workflows only.",
    );
  const reachable = new Set<string>();
  const reach = (id: string) => {
    if (reachable.has(id)) return;
    reachable.add(id);
    for (const e of workflow.edges.filter((e) => e.source === id))
      reach(e.target);
  };
  if (triggers.length === 1) reach(triggers[0].id);
  for (const node of workflow.nodes)
    if (!reachable.has(node.id))
      issue(
        "unreachable",
        "This step cannot be reached from the trigger.",
        node.id,
      );
  if (
    !workflow.nodes.some(
      (n) => terminalKinds.includes(n.kind) && reachable.has(n.id),
    )
  )
    issue("ending", "Add a reachable completion, stop or human handoff.");
  if (
    (workflow.requiresHuman || workflow.industry === "clinic") &&
    !workflow.nodes.some((n) => n.kind === "handoff" && reachable.has(n.id))
  )
    issue(
      "required-human",
      "This workflow requires a reachable human handoff.",
    );
  if (
    (workflow.requiresHuman || workflow.industry === "clinic") &&
    workflow.nodes.some((n) => n.kind === "complete" && reachable.has(n.id))
  )
    issue(
      "approval-bypass",
      "A process requiring human approval must end in a handoff or a safe stop, not automatic completion.",
    );
  return issues;
}
