import type {
  ConditionField,
  ConditionOperator,
  Scalar,
  SimulationContext,
  SimulationInputs,
  Workflow,
} from "../types";
import {
  branchingKinds,
  graphLimits,
  validateWorkflow,
  workflowFingerprint,
} from "./workflow";
import { industryById } from "../data/industries";

export const baseSimulationInputs: SimulationInputs = {
  message: "I would like to discuss a request for four people.",
  hasRequiredInfo: true,
  knownRequest: true,
  available: true,
  consent: true,
  matched: true,
  integrationAvailable: true,
  budget: 150000,
  quantity: 4,
  priority: "normal",
  afterHours: false,
};
export const scenarios = [
  {
    id: "success",
    name: "Supported request",
    detail: "Complete sample information and available sample systems.",
    patch: {},
  },
  {
    id: "missing",
    name: "Missing information",
    detail: "The request needs administrative details before it can continue.",
    patch: { hasRequiredInfo: false },
  },
  {
    id: "unknown",
    name: "Unknown / clinical question",
    detail: "An unsupported request must go to the responsible person.",
    patch: { knownRequest: false },
  },
  {
    id: "unavailable",
    name: "Unavailable slot",
    detail: "No sample appointment or booking slot is available.",
    patch: { available: false },
  },
  {
    id: "no-match",
    name: "No inventory match",
    detail: "The labelled sample inventory has no matching result.",
    patch: { matched: false },
  },
  {
    id: "no-consent",
    name: "No contact permission",
    detail: "A permission check should prevent continuation.",
    patch: { consent: false },
  },
  {
    id: "integration-error",
    name: "Simulated integration error",
    detail: "The planned service returns an unconfirmed result.",
    patch: { integrationAvailable: false },
  },
  {
    id: "low-budget",
    name: "Below sample budget",
    detail: "Change the workflow threshold to test a different path.",
    patch: { budget: 50000 },
  },
] satisfies {
  id: string;
  name: string;
  detail: string;
  patch: Partial<SimulationInputs>;
}[];

export function scenarioApplies(
  workflow: Workflow,
  scenarioId: string,
): boolean {
  const hasField = (field: string) =>
    workflow.nodes.some(
      (n) => branchingKinds.includes(n.kind) && n.config.field === field,
    );
  if (scenarioId === "unavailable") return hasField("available");
  if (scenarioId === "missing") return hasField("hasRequiredInfo");
  if (scenarioId === "unknown") return hasField("knownRequest");
  if (scenarioId === "no-match") return hasField("matched");
  if (scenarioId === "no-consent") return hasField("consent");
  if (scenarioId === "integration-error")
    return workflow.nodes.some((n) => !!n.config.integration);
  if (scenarioId === "low-budget")
    return (
      hasField("budget") || workflow.nodes.some((n) => n.kind === "qualify")
    );
  return scenarioId === "success";
}

export function evaluateCondition(
  actual: Scalar | undefined,
  operator: ConditionOperator,
  expected: string,
): boolean {
  if (operator === "is-true") return actual === true;
  if (operator === "gte" || operator === "lte") {
    if (
      typeof actual !== "number" ||
      !Number.isFinite(actual) ||
      expected.trim() === "" ||
      !Number.isFinite(Number(expected))
    )
      throw new Error(
        "A numeric condition needs numeric input and a valid comparison value.",
      );
    return operator === "gte"
      ? actual >= Number(expected)
      : actual <= Number(expected);
  }
  if (operator === "contains")
    return (
      typeof actual === "string" &&
      actual.toLowerCase().includes(expected.toLowerCase())
    );
  if (operator === "equals" || operator === "not-equals") {
    const equal = String(actual ?? "").toLowerCase() === expected.toLowerCase();
    return operator === "equals" ? equal : !equal;
  }
  throw new Error("Unsupported condition operator.");
}

export function startSimulation(
  workflow: Workflow,
  inputs: SimulationInputs,
  scenarioId = "custom",
): SimulationContext {
  const issues = validateWorkflow(workflow).filter(
    (i) => i.severity === "error",
  );
  if (issues.length)
    throw new Error(`Fix the workflow before running: ${issues[0].message}`);
  if (
    !Number.isFinite(inputs.budget) ||
    inputs.budget < 0 ||
    inputs.budget > 1e12 ||
    !Number.isFinite(inputs.quantity) ||
    inputs.quantity < 0 ||
    inputs.quantity > 100000 ||
    inputs.message.length > 1500
  )
    throw new Error("Use bounded, non-negative sample inputs.");
  return {
    scenarioId,
    inputs: { ...inputs },
    variables: { ...inputs, intent: "not-classified", qualified: false },
    currentNodeId: workflow.nodes.find((n) => n.kind === "trigger")!.id,
    visitedNodes: [],
    executionLog: [],
    conversation: [
      { role: "customer", text: inputs.message || "Sample request" },
    ],
    integrationOutputs: [],
    status: "paused",
    workflowFingerprint: workflowFingerprint(workflow),
  };
}

export function stepSimulation(
  workflow: Workflow,
  previous: SimulationContext,
): SimulationContext {
  if (!["paused", "running"].includes(previous.status)) return previous;
  if (previous.workflowFingerprint !== workflowFingerprint(workflow))
    throw new Error(
      "The workflow changed. Reset the simulation to use its current logic.",
    );
  const context: SimulationContext = structuredClone(previous);
  if (context.visitedNodes.length >= graphLimits.steps) {
    context.status = "failed";
    context.currentNodeId = null;
    return context;
  }
  const node = workflow.nodes.find((n) => n.id === context.currentNodeId);
  if (!node || context.visitedNodes.includes(node.id))
    throw new Error("Execution stopped at a missing or repeated step.");
  let port: "next" | "true" | "false" | "error" | null = "next";
  let output = "";
  let state: "completed" | "failed" | "handoff" = "completed";
  const team =
    node.config.recipient ||
    industryById(workflow.industry)?.team ||
    "Responsible operator";
  if (node.config.integration && !context.inputs.integrationAvailable) {
    port = "error";
    state = "failed";
    output = `Simulated ${node.config.integration} failure. The outcome is unconfirmed; nothing was sent or changed.`;
  } else {
    switch (node.kind) {
      case "trigger":
        output = `Received one sample ${node.config.event.toLowerCase()} from ${node.config.source}.`;
        break;
      case "collect":
        output = context.inputs.hasRequiredInfo
          ? `Sample fields are present: ${node.config.requiredFields}.`
          : `Missing sample fields: ${node.config.requiredFields}. A person must request the details.`;
        break;
      case "interpret":
      case "classify": {
        const text = context.inputs.message.toLowerCase();
        const intent = !context.inputs.knownRequest
          ? "unsupported"
          : /reserv|table|party/.test(text)
            ? "reservation"
            : /view|property|rent|buy/.test(text)
              ? "property"
              : /appoint|dental|reception/.test(text)
                ? "appointment"
                : /order|product|return/.test(text)
                  ? "order-support"
                  : "business-enquiry";
        context.variables.intent = intent;
        output = `Fixed-rule sample category: ${intent}. ${node.kind === "interpret" ? "No generative model was called." : "Only the supplied sample flags and words were used."}`;
        break;
      }
      case "qualify":
        context.variables.qualified =
          context.inputs.budget >= node.config.threshold;
        output = `Sample budget ${context.inputs.budget} compared with editable threshold ${node.config.threshold}: ${context.variables.qualified ? "meets" : "below"} criterion. No financial or eligibility decision.`;
        break;
      case "condition":
      case "availability":
      case "consent": {
        const field: ConditionField =
          node.kind === "availability"
            ? "available"
            : node.kind === "consent"
              ? "consent"
              : node.config.field;
        const passed = evaluateCondition(
          context.variables[field],
          node.config.operator,
          node.config.value,
        );
        port = passed ? "true" : "false";
        output = `${field} ${node.config.operator} ${node.config.value}: ${passed ? "true" : "false"}. Following the ${port} connection.`;
        break;
      }
      case "lookup":
        output = context.inputs.matched
          ? "Labelled sample record matches the supplied flag. No live inventory, patient or customer data was retrieved."
          : "No sample record matches. Use the explicit no-match or human-review path.";
        context.variables.matched = context.inputs.matched;
        break;
      case "transform":
        context.variables.prepared = true;
        output =
          "Prepared a bounded set of sample administrative fields for the next step.";
        break;
      case "respond":
        output = node.config.message;
        context.conversation.push({
          role: "assistant",
          text: `SIMULATED: ${node.config.message}`,
        });
        break;
      case "request":
        output =
          "SIMULATED pending request. A person or authorized booking system still needs to confirm it. No booking, purchase or payment occurred.";
        context.variables.requestState = "pending-review";
        break;
      case "crm":
        output =
          "SIMULATED CRM draft: sample request category and administrative preferences. No external record was created.";
        break;
      case "spreadsheet":
        output =
          "SIMULATED row prepared from sample data. No spreadsheet or dashboard was updated.";
        break;
      case "notify":
        output = `SIMULATED notification for ${team}: ${node.config.nextAction}. Nothing was sent.`;
        break;
      case "reminder":
        output = `SIMULATED reminder for ${team}. No real scheduler, email or messaging provider was used.`;
        break;
      case "error":
        output =
          "Retained the unresolved result and its context. No automatic external retry. Continuing to the named human owner.";
        break;
      case "handoff":
        output = `${node.config.handoffReason} Owner: ${team}. Next: ${node.config.nextAction}.`;
        context.conversation.push({
          role: "staff",
          text: `HUMAN REVIEW REQUIRED: ${output}`,
        });
        state = "handoff";
        context.status = "handoff";
        port = null;
        break;
      case "complete":
        output =
          "This simulated path is complete. No live integration or business outcome is verified.";
        context.status = "completed";
        port = null;
        break;
      case "stop":
        output =
          "Execution stopped explicitly. No further action will be simulated.";
        context.status = "completed";
        port = null;
        break;
      default:
        throw new Error(
          "This node does not have a supported execution handler.",
        );
    }
    if (node.config.integration)
      context.integrationOutputs.push({
        integration: node.config.integration,
        operation: node.kind,
        output: `SIMULATED: ${output}`,
      });
  }
  context.visitedNodes.push(node.id);
  context.executionLog.push({
    sequence: context.executionLog.length + 1,
    nodeId: node.id,
    title: node.title,
    state,
    output,
    port,
  });
  if (port) {
    const edge = workflow.edges.find(
      (e) => e.source === node.id && e.port === port,
    );
    if (!edge)
      throw new Error(`No ${port} path is connected from ${node.title}.`);
    context.currentNodeId = edge.target;
    context.status = "paused";
  } else context.currentNodeId = null;
  return context;
}

export function runSimulation(
  workflow: Workflow,
  initial: SimulationContext,
): SimulationContext {
  let context = initial;
  let steps = 0;
  while (
    ["paused", "running"].includes(context.status) &&
    steps++ < graphLimits.steps
  )
    context = stepSimulation(workflow, context);
  if (steps >= graphLimits.steps && context.currentNodeId)
    throw new Error("Execution limit reached. Review the workflow.");
  return context;
}
