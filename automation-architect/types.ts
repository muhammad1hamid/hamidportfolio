export const industryIds = [
  "restaurant",
  "real-estate",
  "clinic",
  "ecommerce",
  "car-rental",
  "salon",
  "agency",
  "education",
  "hotel",
  "professional",
  "gym",
  "other",
] as const;
export type IndustryId = (typeof industryIds)[number];
export const modules = [
  "overview",
  "discovery",
  "bottlenecks",
  "opportunities",
  "workflow",
  "simulator",
  "impact",
  "blueprint",
] as const;
export type StudioModule = (typeof modules)[number];
export const nodeKinds = [
  "trigger",
  "interpret",
  "classify",
  "collect",
  "transform",
  "qualify",
  "condition",
  "availability",
  "consent",
  "lookup",
  "respond",
  "crm",
  "spreadsheet",
  "request",
  "notify",
  "reminder",
  "handoff",
  "error",
  "complete",
  "stop",
] as const;
export type NodeKind = (typeof nodeKinds)[number];
export type AutomationType =
  | "rule-based"
  | "ai-assisted"
  | "integration"
  | "dashboard"
  | "hybrid"
  | "process";
export type Answer = string | boolean | number | null;
export type ConditionOperator =
  "equals" | "not-equals" | "gte" | "lte" | "contains" | "is-true";
export const conditionFields = [
  "hasRequiredInfo",
  "knownRequest",
  "available",
  "consent",
  "matched",
  "qualified",
  "budget",
  "quantity",
  "priority",
  "afterHours",
  "intent",
] as const;
export type ConditionField = (typeof conditionFields)[number];
export type Port = "next" | "true" | "false" | "error";
export const readinessKeys = [
  "infrastructure",
  "process",
  "data",
  "staff",
  "integration",
  "oversight",
  "privacy",
] as const;
export type ReadinessKey = (typeof readinessKeys)[number];

export interface BusinessProfile {
  industry: IndustryId | "";
  businessName: string;
  model: string;
  teamSize: number | null;
  dailyVolume: number | null;
  workingDays: number | null;
  channels: string[];
  tools: string[];
  processes: string[];
  goals: string[];
  budget: "" | "limited" | "balanced" | "flexible";
  answers: Record<string, Answer>;
  readiness: Record<ReadinessKey, number | null>;
}
export interface Question {
  id: string;
  label: string;
  help: string;
  options: { value: string; label: string }[];
  when?: { field: string; value: string };
}
export interface Industry {
  id: IndustryId;
  name: string;
  shortName: string;
  description: string;
  icon: string;
  processes: string[];
  channels: string[];
  questions: Question[];
  safety: string;
  requestNoun: string;
  team: string;
}
export interface BottleneckDefinition {
  id: string;
  name: string;
  description: string;
  impact: string;
  industries: IndustryId[];
  dependencies: string[];
  alternatives: string;
}
export interface BottleneckInput {
  selected: boolean;
  dailyFrequency: number | null;
  minutes: number | null;
  severity: number | null;
  staff: number | null;
}
export interface Integration {
  id: string;
  name: string;
  requirement: string;
  futureCost: string;
  authorized: string;
}
export interface NodeConfig {
  source: string;
  event: string;
  requiredFields: string;
  responsibility: string;
  output: string;
  fallback: string;
  field: ConditionField;
  operator: ConditionOperator;
  value: string;
  integration: string;
  recipient: string;
  message: string;
  handoffReason: string;
  nextAction: string;
  threshold: number;
}
export interface WorkflowNode {
  id: string;
  kind: NodeKind;
  title: string;
  description: string;
  position: { x: number; y: number };
  config: NodeConfig;
}
export interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
  port: Port;
}
export interface Workflow {
  id: string;
  templateId: string | null;
  templateVersion: number;
  name: string;
  industry: IndustryId;
  requiresHuman: boolean;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  customized: boolean;
  inputFingerprint: string;
}
export interface StepRecipe {
  kind: NodeKind;
  title: string;
  description: string;
  integration?: string;
  config?: Partial<NodeConfig>;
}
export interface AutomationTemplate {
  id: string;
  version: number;
  name: string;
  description: string;
  industries: IndustryId[];
  bottlenecks: string[];
  goals: string[];
  type: AutomationType;
  complexity: "low" | "medium" | "high";
  prerequisites: string[];
  requiredIntegrations: string[];
  optionalIntegrations: string[];
  humanHandoffRequired: boolean;
  risks: string[];
  workloadGroup: string;
  mode: "intake" | "schedule" | "capture" | "manual";
  steps: StepRecipe[];
  dependencies: string[];
  relevantQuestion?: string;
}
export interface ValidationIssue {
  code: string;
  severity: "error" | "warning";
  message: string;
  nodeId?: string;
  edgeId?: string;
}
export type Scalar = string | number | boolean | null;
export interface SimulationInputs {
  message: string;
  hasRequiredInfo: boolean;
  knownRequest: boolean;
  available: boolean;
  consent: boolean;
  matched: boolean;
  integrationAvailable: boolean;
  budget: number;
  quantity: number;
  priority: string;
  afterHours: boolean;
}
export interface SimulationEvent {
  sequence: number;
  nodeId: string;
  title: string;
  state: "completed" | "failed" | "handoff";
  output: string;
  port: Port | null;
}
export interface SimulationContext {
  scenarioId: string;
  inputs: SimulationInputs;
  variables: Record<string, Scalar>;
  currentNodeId: string | null;
  visitedNodes: string[];
  executionLog: SimulationEvent[];
  conversation: { role: "customer" | "assistant" | "staff"; text: string }[];
  integrationOutputs: {
    integration: string;
    operation: string;
    output: string;
  }[];
  status: "idle" | "running" | "paused" | "completed" | "failed" | "handoff";
  workflowFingerprint: string;
}
export interface ImpactInputs {
  dailyTasks: number | null;
  minutesPerTask: number | null;
  workingDays: number | null;
  coverage: number | null;
  reduction: number | null;
  reviewMinutes: number | null;
  hourlyValue: number | null;
  implementationCost: number | null;
  monthlyCost: number | null;
  currency: "PKR" | "USD" | "AED" | "GBP" | "EUR";
  conservativeFactor: number;
  optimisticFactor: number;
}
export interface ImpactResult {
  missing: string[];
  errors: string[];
  monthlyTasks: number | null;
  currentHours: number | null;
  eligibleTasks: number | null;
  grossHours: number | null;
  reviewHours: number | null;
  netHours: number | null;
  annualHours: number | null;
  remainingHours: number | null;
  monthlyTimeValue: number | null;
  netMonthlyValue: number | null;
  annualRecurringValue: number | null;
  firstYearValue: number | null;
  paybackMonths: number | null;
}
export interface Recommendation {
  templateId: string;
  score: number;
  completeness: number;
  factors: {
    name: string;
    score: number | null;
    weight: number;
    reason: string;
  }[];
  reasons: string[];
  status:
    | "Ready to plan"
    | "Requires preparation"
    | "Requires external integration"
    | "Requires human approval"
    | "Not recommended under current constraints";
  prerequisites: string[];
}
export interface ReadinessAssessment {
  score: number | null;
  answered: number;
  classification: string;
  categories: {
    id: ReadinessKey;
    label: string;
    score: number | null;
    explanation: string;
    preparation: string;
  }[];
  blockers: string[];
}
export interface RoadmapStep {
  id: string;
  name: string;
  reason: string;
  tasks: string[];
  dependencies: string[];
}
export interface ArchitectProject {
  application: "hamid-labs/automation-architect";
  schemaVersion: 2;
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  sample: boolean;
  profile: BusinessProfile;
  bottlenecks: Record<string, BottleneckInput>;
  selectedTemplateIds: string[];
  workflows: Workflow[];
  impact: ImpactInputs;
  simulations: Record<string, SimulationContext>;
  preferences: {
    module: StudioModule;
    workflowId: string;
    view: "explorer" | "canvas";
    discoveryStep: number;
  };
}
