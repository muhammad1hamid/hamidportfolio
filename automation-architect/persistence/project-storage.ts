import {
  industryIds,
  modules,
  nodeKinds,
  conditionFields,
  readinessKeys,
  type ArchitectProject,
} from "../types";
import { createProject } from "../project";
import { operators, graphLimits } from "../engine/workflow";
import { templateById } from "../data/templates";
import { integrations, bottleneckDefinitions } from "../data/catalog";

export const storageKey = "hamid-labs-automation-architect-v2";
export const legacyStorageKey = "hamid-labs-automation-architect-v1";
export const maxProjectBytes = 1500000;
const dangerous = new Set(["__proto__", "prototype", "constructor"]);
const fail = (message: string): never => {
  throw new Error(message);
};
const record = (value: unknown): Record<string, unknown> =>
  value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : fail("Expected an object in the project file.");
const text = (value: unknown, max = 3000) =>
  typeof value === "string" &&
  value.length <= max &&
  !/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(value)
    ? value
    : fail("A project text field is invalid or too long.");
const id = (value: unknown) => {
  const result = text(value, 120);
  if (!/^[a-zA-Z0-9_-]+$/.test(result))
    fail("A project identifier is invalid.");
  return result;
};
const list = (value: unknown, max = 120) =>
  Array.isArray(value) && value.length <= max
    ? value
    : fail("A project list is invalid or too large.");
const bool = (value: unknown) =>
  typeof value === "boolean" ? value : fail("A project flag is invalid.");
const numeric = (value: unknown, max = 1e12, min = 0) =>
  typeof value === "number" &&
  Number.isFinite(value) &&
  value >= min &&
  value <= max
    ? value
    : fail("A project number is outside the supported range.");
const optionalNumber = (value: unknown, max = 1e12) =>
  value === null ? null : numeric(value, max);
const integer = (value: unknown, max: number) => {
  const result = numeric(value, max);
  if (!Number.isInteger(result))
    fail("This project field requires a whole number.");
  return result;
};
const oneOf = <T extends string>(value: unknown, choices: readonly T[]): T =>
  typeof value === "string" && choices.includes(value as T)
    ? (value as T)
    : fail("The project contains an unsupported choice.");
const portChoices = ["next", "true", "false", "error"] as const;
const strings = (value: unknown, choices?: readonly string[], max = 40) => {
  const result = list(value, max).map((v) => text(v, 120));
  if (
    new Set(result).size !== result.length ||
    (choices && result.some((v) => !choices.includes(v)))
  )
    fail("A project selection contains duplicate or unknown choices.");
  return result;
};
function inspect(value: unknown, depth = 0) {
  if (depth > 20) fail("The project file is nested too deeply.");
  if (Array.isArray(value)) {
    if (value.length > 240) fail("A project list is too large.");
    value.forEach((v) => inspect(v, depth + 1));
  } else if (value && typeof value === "object") {
    const entries = Object.entries(value);
    if (entries.length > 180) fail("A project object has too many fields.");
    for (const [key, child] of entries) {
      if (dangerous.has(key)) fail("Unsafe object keys are not permitted.");
      inspect(child, depth + 1);
    }
  } else if (typeof value === "number" && !Number.isFinite(value))
    fail("Non-finite numbers are not permitted.");
  else if (typeof value === "string" && value.length > 12000)
    fail("A project string is too large.");
}

export function parseProject(input: string): ArchitectProject {
  if (new TextEncoder().encode(input).byteLength > maxProjectBytes)
    fail("This file is too large. Use a project smaller than 1.5 MB.");
  let parsed: unknown;
  try {
    parsed = JSON.parse(input);
  } catch {
    return fail(
      "This is not valid JSON. Your current project has not been changed.",
    );
  }
  inspect(parsed);
  const root = record(parsed);
  if (
    root.application !== "hamid-labs/automation-architect" ||
    ![1, 2].includes(root.schemaVersion as number)
  )
    fail("This is not a compatible HAMID Automation Architect project.");
  // The only known v1 format shares the explicit typed fields. Unknown legacy formats are rejected, never guessed.
  const migrated = root.schemaVersion === 1;
  const seed = createProject();
  const project = {
    ...seed,
    application: "hamid-labs/automation-architect" as const,
    schemaVersion: 2 as const,
  };
  project.id = id(root.id);
  project.name = text(root.name, 100);
  project.sample = bool(root.sample);
  for (const key of ["createdAt", "updatedAt"] as const) {
    const date = text(root[key], 40);
    if (!/^\d{4}-\d{2}-\d{2}T/.test(date) || Number.isNaN(Date.parse(date)))
      fail("The project date is invalid.");
    project[key] = date;
  }
  const profile = record(root.profile);
  project.profile.industry = oneOf(profile.industry, ["", ...industryIds]);
  project.profile.businessName = text(profile.businessName, 100);
  project.profile.model = text(profile.model, 300);
  project.profile.teamSize =
    profile.teamSize === null ? null : integer(profile.teamSize, 10000);
  project.profile.dailyVolume = optionalNumber(profile.dailyVolume, 100000);
  project.profile.workingDays =
    profile.workingDays === null ? null : integer(profile.workingDays, 31);
  project.profile.channels = strings(profile.channels, [
    "website",
    "whatsapp",
    "email",
    "phone",
    "social",
    "in-person",
  ]);
  project.profile.tools = strings(
    profile.tools,
    integrations.map((i) => i.id),
  );
  project.profile.processes = strings(profile.processes, [
    "enquiries",
    "leads",
    "bookings",
    "orders",
    "inventory",
    "support",
    "reminders",
    "onboarding",
    "documents",
    "invoices",
    "reporting",
    "feedback",
  ]);
  project.profile.goals = strings(profile.goals, [
    "time",
    "response",
    "leads",
    "booking",
    "data",
    "visibility",
  ]);
  project.profile.budget = oneOf(profile.budget, [
    "",
    "limited",
    "balanced",
    "flexible",
  ]);
  for (const [key, value] of Object.entries(record(profile.answers))) {
    id(key);
    if (!/^(yes|no|unsure)?$/.test(String(value)))
      fail("An adaptive answer is invalid.");
    project.profile.answers[key] = String(value);
  }
  const readiness = record(profile.readiness);
  for (const key of readinessKeys) {
    const value = optionalNumber(readiness[key], 3);
    if (value !== null && !Number.isInteger(value))
      fail("Readiness choices must be whole values.");
    project.profile.readiness[key] = value;
  }
  for (const [key, item] of Object.entries(record(root.bottlenecks))) {
    if (!bottleneckDefinitions.some((b) => b.id === key))
      fail("Unknown bottleneck in the imported project.");
    const b = record(item);
    project.bottlenecks[key] = {
      selected: bool(b.selected),
      dailyFrequency: optionalNumber(b.dailyFrequency, 100000),
      minutes: optionalNumber(b.minutes, 1440),
      severity: optionalNumber(b.severity, 5),
      staff: optionalNumber(b.staff, 10000),
    };
    if (
      project.bottlenecks[key].severity !== null &&
      project.bottlenecks[key].severity! < 1
    )
      fail("Severity must be between 1 and 5.");
  }
  project.selectedTemplateIds = strings(
    root.selectedTemplateIds,
    undefined,
    graphLimits.workflows,
  );
  if (project.selectedTemplateIds.some((t) => !templateById(t)))
    fail("An imported recommendation template is unknown.");
  project.workflows = list(root.workflows, graphLimits.workflows).map(
    (item) => {
      const w = record(item);
      const templateId = w.templateId === null ? null : text(w.templateId, 120);
      if (templateId !== null && !templateById(templateId))
        fail("The workflow's template is unknown.");
      const workflow: ArchitectProject["workflows"][number] = {
        id: id(w.id),
        templateId,
        templateVersion: numeric(w.templateVersion, 100),
        name: text(w.name, 140),
        industry: oneOf(w.industry, industryIds),
        requiresHuman: bool(w.requiresHuman),
        customized: bool(w.customized),
        inputFingerprint: text(w.inputFingerprint, 12000),
        nodes: [],
        edges: [],
      };
      workflow.nodes = list(w.nodes, graphLimits.nodes).map((item) => {
        const n = record(item);
        const position = record(n.position);
        const c = record(n.config);
        const config: ArchitectProject["workflows"][number]["nodes"][number]["config"] =
          {
            source: text(c.source, 200),
            event: text(c.event, 200),
            requiredFields: text(c.requiredFields, 700),
            responsibility: text(c.responsibility, 700),
            output: text(c.output, 700),
            fallback: text(c.fallback, 700),
            field: oneOf(c.field, conditionFields),
            operator: oneOf(c.operator, operators),
            value: text(c.value, 200),
            integration: oneOf(c.integration, [
              "",
              ...integrations.map((i) => i.id),
            ]),
            recipient: text(c.recipient, 200),
            message: text(c.message, 1500),
            handoffReason: text(c.handoffReason, 700),
            nextAction: text(c.nextAction, 700),
            threshold: numeric(c.threshold, 1e12),
          };
        if (
          (n.kind === "availability" && config.field !== "available") ||
          (n.kind === "consent" && config.field !== "consent")
        )
          fail("A fixed-purpose decision has an incompatible condition field.");
        return {
          id: id(n.id),
          kind: oneOf(n.kind, nodeKinds),
          title: text(n.title, 140),
          description: text(n.description, 700),
          position: {
            x: numeric(position.x, 100000, -100000),
            y: numeric(position.y, 100000, -100000),
          },
          config,
        };
      });
      workflow.edges = list(w.edges, graphLimits.edges).map((item) => {
        const e = record(item);
        return {
          id: id(e.id),
          source: id(e.source),
          target: id(e.target),
          port: oneOf(e.port, portChoices),
        };
      });
      if (
        new Set(workflow.nodes.map((n) => n.id)).size !==
          workflow.nodes.length ||
        new Set(workflow.edges.map((e) => e.id)).size !== workflow.edges.length
      )
        fail("A workflow has duplicate identifiers.");
      if (
        workflow.edges.some(
          (e) =>
            !workflow.nodes.some((n) => n.id === e.source) ||
            !workflow.nodes.some((n) => n.id === e.target),
        )
      )
        fail("A connection references a missing node.");
      return workflow;
    },
  );
  if (
    new Set(project.workflows.map((w) => w.id)).size !==
    project.workflows.length
  )
    fail("Workflow identifiers must be unique.");
  if (
    project.selectedTemplateIds.some(
      (t) => !project.workflows.some((w) => w.templateId === t),
    )
  )
    fail("A selected template is missing its editable workflow.");
  const impact = record(root.impact);
  const caps = {
    dailyTasks: 100000,
    minutesPerTask: 1440,
    workingDays: 31,
    coverage: 100,
    reduction: 100,
    reviewMinutes: 1440,
    hourlyValue: 1e9,
    implementationCost: 1e12,
    monthlyCost: 1e12,
  };
  for (const key of Object.keys(caps) as (keyof typeof caps)[])
    project.impact[key] = optionalNumber(impact[key], caps[key]);
  project.impact.currency = oneOf(impact.currency, [
    "PKR",
    "USD",
    "AED",
    "GBP",
    "EUR",
  ]);
  project.impact.conservativeFactor = numeric(
    impact.conservativeFactor,
    1,
    0.25,
  );
  project.impact.optimisticFactor = numeric(impact.optimisticFactor, 2, 1);
  const preference =
    migrated && !root.preferences ? seed.preferences : record(root.preferences);
  project.preferences = {
    module: oneOf(preference.module, modules),
    workflowId: text(preference.workflowId, 120),
    view: oneOf(preference.view, ["explorer", "canvas"]),
    discoveryStep: integer(preference.discoveryStep, 3),
  };
  // Import no executable state. Simulation transcripts are validated, and current graphs are rechecked before any new run.
  if (!migrated)
    for (const [key, item] of Object.entries(record(root.simulations))) {
      if (!project.workflows.some((w) => w.id === key))
        fail("A simulation refers to an unknown workflow.");
      const s = record(item);
      const inputs = record(s.inputs);
      const variables = record(s.variables);
      const vars: Record<string, string | number | boolean | null> = {};
      for (const [name, value] of Object.entries(variables)) {
        if (
          typeof value !== "string" &&
          typeof value !== "boolean" &&
          typeof value !== "number" &&
          value !== null
        )
          fail("Simulation variables must be scalar.");
        vars[id(name)] =
          typeof value === "string"
            ? text(value, 1500)
            : (value as number | boolean | null);
      }
      project.simulations[key] = {
        scenarioId: text(s.scenarioId, 100),
        inputs: {
          message: text(inputs.message, 1500),
          hasRequiredInfo: bool(inputs.hasRequiredInfo),
          knownRequest: bool(inputs.knownRequest),
          available: bool(inputs.available),
          consent: bool(inputs.consent),
          matched: bool(inputs.matched),
          integrationAvailable: bool(inputs.integrationAvailable),
          budget: numeric(inputs.budget, 1e12),
          quantity: numeric(inputs.quantity, 100000),
          priority: text(inputs.priority, 100),
          afterHours: bool(inputs.afterHours),
        },
        variables: vars,
        currentNodeId: s.currentNodeId === null ? null : id(s.currentNodeId),
        visitedNodes: strings(s.visitedNodes, undefined, graphLimits.steps),
        executionLog: list(s.executionLog, graphLimits.steps).map((item) => {
          const e = record(item);
          return {
            sequence: numeric(e.sequence, graphLimits.steps),
            nodeId: id(e.nodeId),
            title: text(e.title, 140),
            state: oneOf(e.state, ["completed", "failed", "handoff"]),
            output: text(e.output, 3000),
            port: e.port === null ? null : oneOf(e.port, portChoices),
          };
        }),
        conversation: list(s.conversation, graphLimits.steps).map((item) => {
          const m = record(item);
          return {
            role: oneOf(m.role, ["customer", "assistant", "staff"]),
            text: text(m.text, 3000),
          };
        }),
        integrationOutputs: list(s.integrationOutputs, graphLimits.steps).map(
          (item) => {
            const o = record(item);
            return {
              integration: text(o.integration, 120),
              operation: text(o.operation, 120),
              output: text(o.output, 3000),
            };
          },
        ),
        status: oneOf(s.status, [
          "idle",
          "running",
          "paused",
          "completed",
          "failed",
          "handoff",
        ]),
        workflowFingerprint: text(s.workflowFingerprint, 12000),
      };
      const run = project.simulations[key];
      const w = project.workflows.find((w) => w.id === key)!;
      if (
        run.visitedNodes.some((n) => !w.nodes.some((node) => node.id === n)) ||
        (run.currentNodeId && !w.nodes.some((n) => n.id === run.currentNodeId))
      )
        delete project.simulations[key];
    }
  return project;
}

export function serializeProject(project: ArchitectProject) {
  const result = JSON.stringify(project, null, 2);
  parseProject(result);
  return result;
}
export function readProject(storage: Pick<Storage, "getItem">): {
  project: ArchitectProject | null;
  migrated: boolean;
  error: string | null;
} {
  try {
    const current = storage.getItem(storageKey);
    const legacy = current ? null : storage.getItem(legacyStorageKey);
    return {
      project: current || legacy ? parseProject(current || legacy!) : null,
      migrated: !!legacy,
      error: null,
    };
  } catch (error) {
    return {
      project: null,
      migrated: false,
      error:
        error instanceof Error
          ? error.message
          : "Browser storage is unavailable.",
    };
  }
}
export function saveProject(
  storage: Pick<Storage, "setItem">,
  project: ArchitectProject,
): string | null {
  try {
    storage.setItem(storageKey, serializeProject(project));
    return null;
  } catch (error) {
    return error instanceof Error
      ? error.message
      : "Saving failed. Download JSON to keep your work.";
  }
}
