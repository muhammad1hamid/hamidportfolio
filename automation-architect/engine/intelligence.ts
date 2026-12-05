import type {
  ArchitectProject,
  BusinessProfile,
  ImpactInputs,
  ImpactResult,
  ReadinessAssessment,
  ReadinessKey,
  Recommendation,
  RoadmapStep,
} from "../types";
import { readinessKeys } from "../types";
import { automationTemplates, templateById } from "../data/templates";
import { integrationById } from "../data/catalog";
import { industryById } from "../data/industries";

const bounded = (n: number) => Math.max(0, Math.min(100, n));
export const readinessLabels: Record<
  ReadinessKey,
  { label: string; preparation: string }
> = {
  infrastructure: {
    label: "Digital infrastructure",
    preparation:
      "Choose a reliable place for requests and approve the relevant accounts.",
  },
  process: {
    label: "Process clarity",
    preparation:
      "Write the normal path, exceptions and decision owners before automating.",
  },
  data: {
    label: "Source information",
    preparation:
      "Organize approved service information and assign an update owner.",
  },
  staff: {
    label: "Staff readiness",
    preparation:
      "Name the operator, review responsibilities and staff training needs.",
  },
  integration: {
    label: "Integration feasibility",
    preparation:
      "Verify official provider access, required permissions and potential costs.",
  },
  oversight: {
    label: "Human oversight",
    preparation:
      "Define an accessible handoff, an exception owner and a way to pause the system.",
  },
  privacy: {
    label: "Privacy & risk review",
    preparation:
      "Minimize fields, define access and retention, and review any sector-specific requirements.",
  },
};
export function assessReadiness(profile: BusinessProfile): ReadinessAssessment {
  const categories = readinessKeys.map((id) => {
    const value = profile.readiness[id];
    const score = value === null ? null : Math.round((value / 3) * 100);
    return {
      id,
      label: readinessLabels[id].label,
      score,
      explanation:
        value === null
          ? "Not answered; excluded from the observed average."
          : [
              "Not established",
              "Partly identified",
              "Documented; verification still needed",
              "Documented and checked by your team",
            ][value],
      preparation: readinessLabels[id].preparation,
    };
  });
  const answered = categories.filter((c) => c.score !== null);
  const score = answered.length
    ? Math.round(answered.reduce((n, c) => n + c.score!, 0) / answered.length)
    : null;
  const classification =
    answered.length < readinessKeys.length
      ? "Incomplete planning assessment"
      : score! < 35
        ? "Early preparation required"
        : score! < 60
          ? "Developing automation foundation"
          : score! < 80
            ? "Ready with preparation"
            : "Strong implementation readiness";
  return {
    score,
    answered: answered.length,
    classification,
    categories,
    blockers: categories
      .filter((c) => c.score === null || c.score < 34)
      .map((c) => c.preparation),
  };
}

export function recommend(project: ArchitectProject): Recommendation[] {
  const profile = project.profile;
  if (!profile.industry) return [];
  const selected = Object.entries(project.bottlenecks).filter(
    ([, b]) => b.selected,
  );
  return automationTemplates
    .filter(
      (template) =>
        (!template.industries.length ||
          template.industries.includes(
            profile.industry as NonNullable<(typeof template.industries)[0]>,
          )) &&
        (template.id === "process-map" ||
          template.bottlenecks.some((id) => project.bottlenecks[id]?.selected)),
    )
    .map((template) => {
      const relevant = selected.filter(([id]) =>
        template.bottlenecks.includes(id),
      );
      const known = relevant.filter(
        ([, b]) => b.dailyFrequency !== null && b.minutes !== null,
      );
      // Max, rather than sum, avoids assuming overlapping bottlenecks are independent task pools.
      const dailyMinutes = known.length
        ? Math.max(...known.map(([, b]) => b.dailyFrequency! * b.minutes!))
        : null;
      const severities = relevant
        .map(([, b]) => b.severity)
        .filter((v): v is number => v !== null);
      const readiness = assessReadiness(profile);
      const question = template.relevantQuestion
        ? profile.answers[template.relevantQuestion]
        : undefined;
      const integrationFit = template.requiredIntegrations.length
        ? template.requiredIntegrations.filter(
            (id) =>
              profile.tools.includes(id) ||
              (id === "whatsapp" && profile.channels.includes("whatsapp")) ||
              (id === "form" && profile.channels.includes("website")),
          ).length / template.requiredIntegrations.length
        : 1;
      const feasibility =
        readiness.score === null
          ? null
          : bounded(
              readiness.score * 0.7 +
                integrationFit * 30 -
                (question === "no" ? 25 : 0),
            );
      const costScore = profile.budget
        ? profile.budget === "limited"
          ? { low: 100, medium: 55, high: 15 }[template.complexity]
          : profile.budget === "balanced"
            ? { low: 90, medium: 85, high: 55 }[template.complexity]
            : 90
        : null;
      const factors = [
        {
          name: "Repetitive workload",
          score:
            dailyMinutes === null ? null : bounded((dailyMinutes / 240) * 100),
          weight: 30,
          reason:
            dailyMinutes === null
              ? "Add frequency and minutes for a matching bottleneck."
              : `Largest matching task pool: ${dailyMinutes} minutes/day; 240 minutes maps to 100. Overlapping pools are not added.`,
        },
        {
          name: "Customer impact",
          score: severities.length
            ? ((Math.max(...severities) - 1) / 4) * 100
            : null,
          weight: 25,
          reason: severities.length
            ? "Uses the highest user-supplied severity (1–5), mapped to 0–100."
            : "Add an impact-severity estimate.",
        },
        {
          name: "Goal relevance",
          score: profile.goals.length
            ? (template.goals.filter((g) => profile.goals.includes(g)).length /
                template.goals.length) *
              100
            : null,
          weight: 20,
          reason:
            "The share of this template’s stated goals selected in discovery.",
        },
        {
          name: "Implementation feasibility",
          score: feasibility,
          weight: 15,
          reason:
            "70% observed readiness and 30% existing-system fit; an explicitly missing industry prerequisite reduces this factor.",
        },
        {
          name: "Cost efficiency",
          score: costScore,
          weight: 10,
          reason:
            "A planning preference based on the selected budget constraint and relative complexity, not a price quote.",
        },
      ];
      const present = factors.filter((f) => f.score !== null);
      const knownWeight = present.reduce((s, f) => s + f.weight, 0);
      const score = knownWeight
        ? Math.round(
            present.reduce((s, f) => s + f.score! * f.weight, 0) / knownWeight,
          )
        : 0;
      const missingIntegrations = template.requiredIntegrations.filter(
        (id) => !profile.tools.includes(id),
      );
      const lowFoundation = [
        profile.readiness.process,
        profile.readiness.oversight,
      ].some((v) => v !== null && v < 1);
      let status: Recommendation["status"] =
        readiness.answered < 7 || question === "no"
          ? "Requires preparation"
          : missingIntegrations.length
            ? "Requires external integration"
            : template.humanHandoffRequired
              ? "Requires human approval"
              : "Ready to plan";
      if (template.type !== "process" && lowFoundation)
        status = "Not recommended under current constraints";
      const reasons = [
        template.id === "process-map"
          ? "Process mapping is available as a no-software preparation option."
          : `Addresses ${relevant.length} selected operational problem${relevant.length === 1 ? "" : "s"}.`,
        `Fits ${industryById(profile.industry)?.name}.`,
        template.type === "rule-based" || template.type === "integration"
          ? "This use case can use explicit rules; a generative model is not assumed."
          : template.type === "process"
            ? "A better process may be the appropriate first change."
            : "AI or software implementation remains a separately scoped decision.",
      ];
      return {
        templateId: template.id,
        score,
        completeness: knownWeight,
        factors,
        reasons,
        status,
        prerequisites: [
          ...template.prerequisites,
          ...missingIntegrations.map(
            (id) =>
              `Verify ${integrationById(id)?.name || id} access and operating terms.`,
          ),
          ...(question === "no"
            ? [
                "Establish the missing industry-specific source or process before implementation.",
              ]
            : []),
        ],
      };
    })
    .sort(
      (a, b) => b.score - a.score || a.templateId.localeCompare(b.templateId),
    );
}

const impactNames: Record<
  keyof Omit<
    ImpactInputs,
    "currency" | "conservativeFactor" | "optimisticFactor"
  >,
  string
> = {
  dailyTasks: "Daily tasks",
  minutesPerTask: "Minutes per task",
  workingDays: "Working days",
  coverage: "Coverage percentage",
  reduction: "Time reduction percentage",
  reviewMinutes: "Review minutes",
  hourlyValue: "Hourly time value",
  implementationCost: "Implementation cost",
  monthlyCost: "Monthly operating cost",
};
const impactCaps: Record<keyof typeof impactNames, number> = {
  dailyTasks: 100000,
  minutesPerTask: 1440,
  workingDays: 31,
  coverage: 100,
  reduction: 100,
  reviewMinutes: 1440,
  hourlyValue: 1000000000,
  implementationCost: 1000000000000,
  monthlyCost: 1000000000000,
};
export function calculateImpact(
  inputs: ImpactInputs,
  factor = 1,
): ImpactResult {
  const result: ImpactResult = {
    missing: [],
    errors: [],
    monthlyTasks: null,
    currentHours: null,
    eligibleTasks: null,
    grossHours: null,
    reviewHours: null,
    netHours: null,
    annualHours: null,
    remainingHours: null,
    monthlyTimeValue: null,
    netMonthlyValue: null,
    annualRecurringValue: null,
    firstYearValue: null,
    paybackMonths: null,
  };
  for (const key of Object.keys(impactNames) as (keyof typeof impactNames)[]) {
    const value = inputs[key];
    if (value === null) result.missing.push(impactNames[key]);
    else if (!Number.isFinite(value) || value < 0 || value > impactCaps[key])
      result.errors.push(
        `${impactNames[key]} must be between 0 and ${impactCaps[key].toLocaleString("en")}.`,
      );
  }
  if (!Number.isFinite(factor) || factor < 0.25 || factor > 2)
    result.errors.push("Scenario factor must be between 0.25 and 2.");
  if (result.errors.length) return result;
  const {
    dailyTasks,
    minutesPerTask,
    workingDays,
    coverage,
    reduction,
    reviewMinutes,
    hourlyValue,
    implementationCost,
    monthlyCost,
  } = inputs;
  if (dailyTasks !== null && workingDays !== null)
    result.monthlyTasks = dailyTasks * workingDays;
  if (result.monthlyTasks !== null && minutesPerTask !== null)
    result.currentHours = (result.monthlyTasks * minutesPerTask) / 60;
  if (result.monthlyTasks !== null && coverage !== null)
    result.eligibleTasks = (result.monthlyTasks * coverage) / 100;
  if (
    result.eligibleTasks !== null &&
    minutesPerTask !== null &&
    reduction !== null
  )
    result.grossHours =
      (result.eligibleTasks *
        minutesPerTask *
        Math.min(1, (reduction / 100) * factor)) /
      60;
  if (result.eligibleTasks !== null && reviewMinutes !== null)
    result.reviewHours = (result.eligibleTasks * reviewMinutes) / 60;
  if (result.grossHours !== null && result.reviewHours !== null) {
    result.netHours = result.grossHours - result.reviewHours;
    result.annualHours = result.netHours * 12;
  }
  if (result.currentHours !== null && result.netHours !== null)
    result.remainingHours = result.currentHours - result.netHours;
  if (result.netHours !== null && hourlyValue !== null)
    result.monthlyTimeValue = result.netHours * hourlyValue;
  if (result.monthlyTimeValue !== null && monthlyCost !== null) {
    result.netMonthlyValue = result.monthlyTimeValue - monthlyCost;
    result.annualRecurringValue = result.netMonthlyValue * 12;
  }
  if (result.annualRecurringValue !== null && implementationCost !== null)
    result.firstYearValue = result.annualRecurringValue - implementationCost;
  if (
    result.netMonthlyValue !== null &&
    result.netMonthlyValue > 0 &&
    implementationCost !== null
  )
    result.paybackMonths = implementationCost / result.netMonthlyValue;
  return result;
}
export const money = (
  value: number | null,
  currency: ImpactInputs["currency"],
) =>
  value === null
    ? "Not supplied"
    : new Intl.NumberFormat("en", {
        style: "currency",
        currency,
        maximumFractionDigits: 2,
      }).format(value);
export const number = (value: number | null, decimals = 1) =>
  value === null
    ? "Not supplied"
    : new Intl.NumberFormat("en", {
        maximumFractionDigits: decimals,
        minimumFractionDigits: decimals,
      }).format(value);
export function overlapWarnings(ids: string[]): string[] {
  const groups = new Map<string, string[]>();
  for (const id of ids) {
    const t = templateById(id);
    if (t)
      groups.set(t.workloadGroup, [
        ...(groups.get(t.workloadGroup) || []),
        t.name,
      ]);
  }
  return [...groups.values()]
    .filter((names) => names.length > 1)
    .map(
      (names) =>
        `${names.join(" and ")} may cover the same tasks. Estimate that shared task pool once.`,
    );
}
export function buildRoadmap(project: ArchitectProject): RoadmapStep[] {
  const templates = project.selectedTemplateIds
    .map(templateById)
    .filter((t): t is NonNullable<typeof t> => !!t);
  const readiness = assessReadiness(project.profile);
  const stages: RoadmapStep[] = [
    {
      id: "prepare",
      name: "Prepare the sources and owners",
      reason: readiness.classification,
      tasks: [
        ...new Set([
          ...readiness.blockers,
          ...templates.flatMap((t) => t.prerequisites),
        ]),
      ],
      dependencies: [],
    },
  ];
  const selected = new Set(templates.map((t) => t.id));
  const emitted = new Set<string>();
  const add = (id: string) => {
    if (emitted.has(id)) return;
    emitted.add(id);
    const t = templateById(id);
    if (!t) return;
    for (const dep of t.dependencies) if (selected.has(dep)) add(dep);
    stages.push({
      id,
      name: t.name,
      reason: `${t.complexity} relative complexity. ${t.type} approach; actual scope and effort need review.`,
      tasks: [
        "Confirm the trigger, permitted data and successful outcome.",
        ...t.requiredIntegrations.map(
          (i) =>
            `Verify authorized ${integrationById(i)?.name || i} configuration and potential charges.`,
        ),
        ...(t.humanHandoffRequired
          ? [
              "Name the person reviewing exceptions and approving real commitments.",
            ]
          : []),
        ...t.dependencies
          .filter((dep) => !selected.has(dep))
          .map(
            (dep) =>
              `Establish the ${templateById(dep)?.name || dep} prerequisite or an equivalent agreed process.`,
          ),
      ],
      dependencies: [
        "prepare",
        ...t.dependencies.filter((dep) => selected.has(dep)),
      ],
    });
  };
  for (const id of project.selectedTemplateIds) add(id);
  stages.push({
    id: "verify",
    name: "Verify a bounded implementation",
    reason: "Simulation is planning evidence, not proof of a connected system.",
    tasks: [
      "Test normal, missing, unavailable and unconfirmed-result paths.",
      "Review data minimization, permissions and applicable privacy requirements.",
      "Verify the real receiving account and human handoff before any external action.",
    ],
    dependencies: templates.length ? templates.map((t) => t.id) : ["prepare"],
  });
  stages.push({
    id: "operate",
    name: "Train, observe and refine",
    reason: "Use real operating evidence before widening access or scope.",
    tasks: [
      "Give the operator a way to pause and revoke access.",
      "Record actual outcomes, exceptions and provider costs.",
      "Review the agreed task pool without double-counting saved time.",
    ],
    dependencies: ["verify"],
  });
  return stages;
}
