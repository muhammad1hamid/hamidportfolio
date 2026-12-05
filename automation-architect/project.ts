import type { ArchitectProject, IndustryId } from "./types";
import { generateWorkflow } from "./engine/workflow";
import { industryById } from "./data/industries";

export function createProject(
  date = new Date().toISOString(),
): ArchitectProject {
  return {
    application: "hamid-labs/automation-architect",
    schemaVersion: 2,
    id:
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `project-${Date.now()}`,
    name: "My automation plan",
    createdAt: date,
    updatedAt: date,
    sample: false,
    profile: {
      industry: "",
      businessName: "",
      model: "",
      teamSize: null,
      dailyVolume: null,
      workingDays: null,
      channels: [],
      tools: [],
      processes: [],
      goals: [],
      budget: "",
      answers: {},
      readiness: {
        infrastructure: null,
        process: null,
        data: null,
        staff: null,
        integration: null,
        oversight: null,
        privacy: null,
      },
    },
    bottlenecks: {},
    selectedTemplateIds: [],
    workflows: [],
    impact: {
      dailyTasks: null,
      minutesPerTask: null,
      workingDays: null,
      coverage: null,
      reduction: null,
      reviewMinutes: null,
      hourlyValue: null,
      implementationCost: null,
      monthlyCost: null,
      currency: "PKR",
      conservativeFactor: 0.75,
      optimisticFactor: 1.2,
    },
    simulations: {},
    preferences: {
      module: "overview",
      workflowId: "",
      view: "explorer",
      discoveryStep: 0,
    },
  };
}
export function sampleProject(
  industry: IndustryId = "restaurant",
): ArchitectProject {
  const project = createProject();
  const definition = industryById(industry)!;
  project.sample = true;
  project.name = `${definition.shortName} · sample plan`;
  project.profile = {
    ...project.profile,
    industry,
    model: "Mixed operations",
    teamSize: 4,
    dailyVolume: 24,
    workingDays: 26,
    channels: [...definition.channels],
    tools: ["spreadsheet", "staff", "calendar"],
    processes: [...definition.processes],
    goals: ["time", "response", "data"],
    budget: "balanced",
    answers: Object.fromEntries(definition.questions.map((q) => [q.id, "yes"])),
    readiness: {
      infrastructure: 2,
      process: 2,
      data: 1,
      staff: 2,
      integration: 1,
      oversight: 2,
      privacy: 1,
    },
  };
  for (const id of [
    "repeated-questions",
    "staff-notifications",
    ...(industry === "real-estate"
      ? ["lead-qualification", "inventory"]
      : ["appointments"]),
  ])
    project.bottlenecks[id] = {
      selected: true,
      dailyFrequency: 12,
      minutes: 5,
      severity: 3,
      staff: 2,
    };
  const template =
    industry === "restaurant"
      ? "table-reservations"
      : industry === "real-estate"
        ? "buyer-qualification"
        : industry === "ecommerce"
          ? "order-status"
          : industry === "clinic"
            ? "booking-approval"
            : industry === "agency"
              ? "client-onboarding"
              : "appointment-intake";
  project.selectedTemplateIds = [template];
  project.workflows = [generateWorkflow(template, project.profile)];
  project.preferences.workflowId = template;
  project.impact = {
    ...project.impact,
    dailyTasks: 24,
    minutesPerTask: 5,
    workingDays: 26,
    coverage: 60,
    reduction: 70,
    reviewMinutes: 1,
    hourlyValue: 1000,
    implementationCost: 50000,
    monthlyCost: 3000,
  };
  return project;
}
