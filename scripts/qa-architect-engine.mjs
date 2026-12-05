import assert from "node:assert/strict";
import { readFile, writeFile, mkdir, readdir } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import ts from "typescript";

const root = path.resolve("qa-output/architect-engine");
await mkdir(root, { recursive: true });
async function compile(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const source = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      if (!["components", "hooks", "exports"].includes(entry.name))
        await compile(source);
      continue;
    }
    if (!source.endsWith(".ts")) continue;
    const target = path.join(
      root,
      path.relative("automation-architect", source).replace(/\.ts$/, ".cjs"),
    );
    await mkdir(path.dirname(target), { recursive: true });
    const code = ts
      .transpileModule(await readFile(source, "utf8"), {
        compilerOptions: {
          module: ts.ModuleKind.CommonJS,
          target: ts.ScriptTarget.ES2022,
        },
      })
      .outputText.replace(
        /require\("(\.\.?\/[^".]+(?:\/[^".]+)*)"\)/g,
        'require("$1.cjs")',
      );
    await writeFile(target, code);
  }
}
await compile("automation-architect");
const require = createRequire(import.meta.url);
const { automationTemplates } = require(path.join(root, "data/templates.cjs"));
const { industries, visibleQuestions } = require(
  path.join(root, "data/industries.cjs"),
);
const {
  generateWorkflow,
  validateWorkflow,
  newNode,
  inputFingerprint,
  autoLayout,
} = require(path.join(root, "engine/workflow.cjs"));
const {
  recommend,
  calculateImpact,
  assessReadiness,
  buildRoadmap,
  overlapWarnings,
} = require(path.join(root, "engine/intelligence.cjs"));
const {
  startSimulation,
  runSimulation,
  stepSimulation,
  baseSimulationInputs,
  evaluateCondition,
  scenarioApplies,
} = require(path.join(root, "engine/simulation.cjs"));
const { createProject, sampleProject } = require(
  path.join(root, "project.cjs"),
);
const {
  parseProject,
  serializeProject,
  readProject,
  saveProject,
  storageKey,
} = require(path.join(root, "persistence/project-storage.cjs"));
const report = {
  checks: [],
  templates: automationTemplates.length,
  industries: industries.length,
};
const check = (name, fn) => {
  try {
    fn();
    report.checks.push({ name, passed: true });
    console.log("PASS", name);
  } catch (e) {
    report.checks.push({ name, passed: false, error: e.message });
    console.error("FAIL", name, e.message);
  }
};
check(
  "Twelve industries have genuinely adaptive administrative questions",
  () => {
    assert.equal(industries.length, 12);
    assert.equal(new Set(industries.map((i) => i.id)).size, 12);
    for (const i of industries) assert.ok(i.questions.length >= 3);
    assert.ok(
      visibleQuestions("restaurant", { reservations: "yes" }).some(
        (q) => q.id === "availability",
      ),
    );
    assert.ok(
      !visibleQuestions("restaurant", { reservations: "no" }).some(
        (q) => q.id === "availability",
      ),
    );
  },
);
check(
  "Meaningful template coverage and coherent graphs for every eligible industry",
  () => {
    assert.ok(automationTemplates.length >= 30);
    assert.ok(automationTemplates.length <= 40);
    for (const industry of industries) {
      const profile = sampleProject(industry.id).profile;
      for (const t of automationTemplates.filter(
        (t) => !t.industries.length || t.industries.includes(industry.id),
      ))
        assert.deepEqual(
          validateWorkflow(generateWorkflow(t.id, profile)),
          [],
          t.id + " / " + industry.id,
        );
    }
  },
);
check(
  "Recommendations are deterministic, industry-filtered and input-driven",
  () => {
    const p = sampleProject("restaurant");
    assert.deepEqual(recommend(p), recommend(p));
    assert.ok(
      !recommend(p).some((r) => r.templateId === "buyer-qualification"),
    );
    const original = recommend(p).find(
      (r) => r.templateId === "website-faq",
    ).score;
    p.bottlenecks["repeated-questions"].dailyFrequency = 100;
    p.bottlenecks["repeated-questions"].severity = 5;
    assert.ok(
      recommend(p).find((r) => r.templateId === "website-faq").score > original,
    );
  },
);
check(
  "Missing discovery evidence is marked incomplete and is never made up",
  () => {
    const p = createProject();
    assert.deepEqual(recommend(p), []);
    p.profile.industry = "other";
    const r = recommend(p);
    assert.ok(r.every((r) => r.completeness < 100));
    assert.ok(r.every((r) => r.factors.some((f) => f.score === null)));
    assert.equal(calculateImpact(p.impact).netMonthlyValue, null);
  },
);
check(
  "Restaurant normal, missing, unknown, unavailable and service-error branches",
  () => {
    const w = generateWorkflow("table-reservations", sampleProject().profile);
    for (const patch of [
      {},
      { hasRequiredInfo: false },
      { knownRequest: false },
      { available: false },
      { integrationAvailable: false },
    ]) {
      const r = runSimulation(
        w,
        startSimulation(w, { ...baseSimulationInputs, ...patch }),
      );
      assert.equal(r.status, "handoff");
      if (patch.available === false)
        assert.ok(
          !r.executionLog.some((e) => e.output.startsWith("SIMULATED pending")),
        );
      if (patch.integrationAvailable === false)
        assert.ok(r.executionLog.some((e) => e.state === "failed"));
    }
  },
);
check("Editing a real-estate decision changes the traversed path", () => {
  const w = generateWorkflow(
    "buyer-qualification",
    sampleProject("real-estate").profile,
  );
  const input = { ...baseSimulationInputs, budget: 50000 };
  const before = runSimulation(w, startSimulation(w, input));
  const decision = w.nodes.find(
    (n) => n.kind === "condition" && n.config.field === "budget",
  );
  decision.config.value = "20000";
  const after = runSimulation(w, startSimulation(w, input));
  assert.ok(
    !before.executionLog.some((e) => e.title === "Prepare a lead record"),
  );
  assert.ok(
    after.executionLog.some((e) => e.title === "Prepare a lead record"),
  );
});
check(
  "Clinic templates stay administrative and require a human endpoint",
  () => {
    const p = sampleProject("clinic");
    for (const t of automationTemplates.filter(
      (t) => !t.industries.length || t.industries.includes("clinic"),
    )) {
      const w = generateWorkflow(t.id, p.profile);
      const r = runSimulation(w, startSimulation(w, baseSimulationInputs));
      assert.equal(r.status, "handoff");
      assert.ok(w.requiresHuman);
    }
  },
);
check("No match and denied consent use their actual false connections", () => {
  for (const [templateId, industry, patch] of [
    ["property-matching", "real-estate", { matched: false }],
    ["appointment-reminders", "clinic", { consent: false }],
  ]) {
    const w = generateWorkflow(templateId, sampleProject(industry).profile);
    const r = runSimulation(
      w,
      startSimulation(w, { ...baseSimulationInputs, ...patch }),
    );
    assert.ok(r.executionLog.some((e) => e.port === "false"));
    assert.equal(r.status, "handoff");
  }
});
check(
  "Step execution advances exactly one node and refuses stale logic",
  () => {
    const w = sampleProject().workflows[0];
    let s = startSimulation(w, baseSimulationInputs);
    s = stepSimulation(w, s);
    assert.equal(s.visitedNodes.length, 1);
    w.nodes[0].config.source = "Changed source";
    assert.throws(() => stepSimulation(w, s), /changed/);
  },
);
check(
  "Graph validator catches missing trigger, orphan, branch and completion",
  () => {
    const base = sampleProject().workflows[0];
    const w = structuredClone(base);
    w.nodes = w.nodes.filter((n) => n.kind !== "trigger");
    assert.ok(validateWorkflow(w).some((i) => i.code === "trigger"));
    const orphan = structuredClone(base);
    orphan.nodes.push(newNode("complete", "orphan"));
    assert.ok(validateWorkflow(orphan).some((i) => i.code === "unconnected"));
    const branch = structuredClone(base);
    branch.edges = branch.edges.filter((e) => e.port !== "false");
    assert.ok(validateWorkflow(branch).some((i) => i.code === "branches"));
  },
);
check(
  "Cycles, duplicate output paths, invalid references and missing integration are rejected",
  () => {
    const w = structuredClone(sampleProject().workflows[0]);
    w.edges.push({
      id: "cycle",
      source: w.nodes[2].id,
      target: w.nodes[1].id,
      port: "true",
    });
    assert.ok(validateWorkflow(w).some((i) => i.code === "cycle"));
    assert.throws(() => startSimulation(w, baseSimulationInputs));
    const broken = structuredClone(sampleProject().workflows[0]);
    broken.nodes.find((n) => n.kind === "availability").config.integration = "";
    assert.ok(
      validateWorkflow(broken).some((i) => i.code === "integration-config"),
    );
  },
);
check(
  "Condition operators reject coercion and unsupported numeric inputs",
  () => {
    assert.equal(evaluateCondition(10, "gte", "9"), true);
    assert.equal(evaluateCondition("YES", "equals", "yes"), true);
    assert.equal(evaluateCondition(true, "is-true", ""), true);
    assert.throws(() => evaluateCondition("10", "gte", "9"));
    assert.throws(() => evaluateCondition(2, "gte", ""));
  },
);
check("Impact formulas reconcile from actual supplied assumptions", () => {
  const i = sampleProject().impact;
  const r = calculateImpact(i);
  assert.equal(r.monthlyTasks, 624);
  assert.equal(r.currentHours, 52);
  assert.ok(Math.abs(r.grossHours - 21.84) < 1e-10);
  assert.ok(Math.abs(r.reviewHours - 6.24) < 1e-10);
  assert.ok(Math.abs(r.netHours - 15.6) < 1e-10);
  assert.ok(Math.abs(r.netMonthlyValue - 12600) < 1e-8);
  assert.ok(Math.abs(r.firstYearValue - 101200) < 1e-8);
});
check(
  "Zero, negative net benefit, missing and invalid inputs stay honest",
  () => {
    const i = sampleProject().impact;
    const zero = calculateImpact({ ...i, dailyTasks: 0 });
    assert.equal(zero.netHours, 0);
    assert.equal(zero.netMonthlyValue, -3000);
    assert.equal(zero.paybackMonths, null);
    const negative = calculateImpact({ ...i, reviewMinutes: 10 });
    assert.ok(negative.netHours < 0);
    assert.equal(negative.paybackMonths, null);
    assert.ok(calculateImpact({ ...i, coverage: 101 }).errors.length);
    assert.equal(
      calculateImpact({ ...i, hourlyValue: null }).monthlyTimeValue,
      null,
    );
  },
);
check(
  "Currency is formatting only; editable scenarios alter assumptions",
  () => {
    const p = sampleProject();
    assert.deepEqual(
      calculateImpact(p.impact),
      calculateImpact({ ...p.impact, currency: "USD" }),
    );
    assert.ok(
      calculateImpact(p.impact, 0.75).netHours <
        calculateImpact(p.impact).netHours,
    );
    assert.ok(
      calculateImpact(p.impact, 1.2).netHours >
        calculateImpact(p.impact).netHours,
    );
  },
);
check(
  "Overlapping automation groups are flagged and never summed as independent savings",
  () => assert.ok(overlapWarnings(["lead-capture", "crm-sync"]).length),
);
check(
  "Readiness uses seven explicit inputs and states incomplete evidence",
  () => {
    const p = createProject();
    assert.equal(assessReadiness(p.profile).score, null);
    p.profile.readiness.process = 3;
    assert.equal(assessReadiness(p.profile).score, 100);
    assert.match(assessReadiness(p.profile).classification, /Incomplete/);
  },
);
check("Roadmap respects dependencies even when priorities are reversed", () => {
  const p = sampleProject();
  p.selectedTemplateIds = ["crm-sync", "lead-capture"];
  const r = buildRoadmap(p);
  assert.ok(
    r.findIndex((s) => s.id === "lead-capture") <
      r.findIndex((s) => s.id === "crm-sync"),
  );
  for (const [i, s] of r.entries())
    for (const dep of s.dependencies)
      assert.ok(r.findIndex((x) => x.id === dep) < i);
});
check(
  "JSON roundtrip preserves profile, graph edits, assumptions and simulation",
  () => {
    const p = sampleProject("real-estate");
    p.workflows[0].nodes[0].title = "My edited trigger";
    p.workflows[0].customized = true;
    p.simulations[p.workflows[0].id] = runSimulation(
      p.workflows[0],
      startSimulation(p.workflows[0], baseSimulationInputs),
    );
    assert.deepEqual(parseProject(serializeProject(p)), p);
  },
);
check(
  "Corrupt, oversized, unsupported and prototype-pollution imports fail safely",
  () => {
    assert.throws(() => parseProject("not JSON"));
    assert.throws(() => parseProject(" ".repeat(1500001)));
    const p = sampleProject();
    assert.throws(() =>
      parseProject(JSON.stringify({ ...p, schemaVersion: 99 })),
    );
    assert.throws(() => parseProject('{"__proto__":{"polluted":true}}'));
    const w = structuredClone(p);
    w.workflows[0].nodes[0].config.operator = "execute-js";
    assert.throws(() => parseProject(JSON.stringify(w)));
    assert.equal({}.polluted, undefined);
  },
);
check(
  "The known v1 schema migrates explicitly without executing old simulation state",
  () => {
    const p = sampleProject();
    const v1 = { ...p, schemaVersion: 1 };
    delete v1.preferences;
    const migrated = parseProject(JSON.stringify(v1));
    assert.equal(migrated.schemaVersion, 2);
    assert.deepEqual(migrated.workflows, p.workflows);
    assert.deepEqual(migrated.simulations, {});
  },
);
check("Storage failures and corrupted saved projects are surfaced", () => {
  const denied = {
    getItem() {
      throw new Error("storage denied");
    },
    setItem() {
      throw new Error("quota");
    },
  };
  assert.match(readProject(denied).error, /denied/);
  assert.match(saveProject(denied, sampleProject()), /quota/);
  const stored = new Map();
  const storage = {
    getItem: (k) => stored.get(k) ?? null,
    setItem: (k, v) => stored.set(k, v),
  };
  assert.equal(saveProject(storage, sampleProject()), null);
  assert.ok(readProject(storage).project);
  stored.set(storageKey, "broken");
  assert.ok(readProject(storage).error);
});
check(
  "Each of the twenty node kinds has an actual bounded execution handler",
  () => {
    const { nodeKinds } = require(path.join(root, "types.cjs"));
    for (const kind of nodeKinds) {
      const trigger = newNode("trigger", "start");
      const step = newNode(kind, "tested");
      const end = newNode("complete", "end");
      const terminal = ["handoff", "complete", "stop"].includes(kind);
      const nodes =
        kind === "trigger"
          ? [trigger, end]
          : terminal
            ? [trigger, step]
            : [trigger, step, end];
      const edges = [
        {
          id: "first",
          source: "start",
          target: kind === "trigger" ? "end" : "tested",
          port: "next",
        },
      ];
      if (!terminal && kind !== "trigger") {
        if (["condition", "availability", "consent"].includes(kind))
          edges.push(
            { id: "true", source: "tested", target: "end", port: "true" },
            { id: "false", source: "tested", target: "end", port: "false" },
          );
        else
          edges.push({
            id: "next",
            source: "tested",
            target: "end",
            port: "next",
          });
        if (step.config.integration) {
          const error = newNode("error", "error");
          nodes.push(error);
          edges.push(
            { id: "error", source: "tested", target: "error", port: "error" },
            { id: "fallback", source: "error", target: "end", port: "next" },
          );
        }
      }
      const workflow = {
        id: "handler-test",
        templateId: null,
        templateVersion: 1,
        name: "Handler test",
        industry: "other",
        requiresHuman: false,
        customized: true,
        inputFingerprint: "test",
        nodes,
        edges,
      };
      assert.deepEqual(validateWorkflow(workflow), [], kind);
      const result = runSimulation(
        workflow,
        startSimulation(workflow, baseSimulationInputs),
      );
      assert.ok(["completed", "handoff"].includes(result.status), kind);
      if (kind !== "trigger")
        assert.ok(
          result.executionLog.some(
            (e) => e.nodeId === "tested" && e.output.length > 15,
          ),
          kind,
        );
    }
  },
);
check(
  "Scenario applicability matches the graph; clinic unavailability follows its false branch",
  () => {
    const clinic = sampleProject("clinic").workflows[0];
    assert.ok(scenarioApplies(clinic, "unavailable"));
    const result = runSimulation(
      clinic,
      startSimulation(clinic, { ...baseSimulationInputs, available: false }),
    );
    assert.ok(result.executionLog.some((e) => e.port === "false"));
    assert.equal(result.status, "handoff");
    assert.ok(
      !result.integrationOutputs.some((e) => e.operation === "request"),
    );
    const intake = generateWorkflow(
      "appointment-intake",
      sampleProject("clinic").profile,
    );
    assert.equal(scenarioApplies(intake, "unavailable"), false);
    assert.throws(() =>
      startSimulation(clinic, { ...baseSimulationInputs, budget: 1e13 }),
    );
    assert.throws(() =>
      startSimulation(clinic, { ...baseSimulationInputs, quantity: 100001 }),
    );
  },
);
check(
  "Automatic layout follows dependency rank and avoids node collisions",
  () => {
    const workflow = generateWorkflow(
      "buyer-qualification",
      sampleProject("real-estate").profile,
    );
    workflow.nodes.reverse();
    const arranged = autoLayout(workflow);
    const positions = new Set(
      arranged.nodes.map((n) => `${n.position.x},${n.position.y}`),
    );
    assert.equal(positions.size, arranged.nodes.length);
    for (const edge of arranged.edges)
      assert.ok(
        arranged.nodes.find((n) => n.id === edge.target).position.y >
          arranged.nodes.find((n) => n.id === edge.source).position.y,
      );
  },
);
check(
  "Incomplete answers persist while fractional navigation and inconsistent fixed decisions are rejected",
  () => {
    const project = sampleProject();
    project.profile.answers.reservations = "";
    assert.equal(
      parseProject(serializeProject(project)).profile.answers.reservations,
      "",
    );
    project.preferences.discoveryStep = 1.5;
    assert.throws(() => parseProject(JSON.stringify(project)), /whole number/);
    project.preferences.discoveryStep = 0;
    project.workflows[0].nodes.find(
      (n) => n.kind === "availability",
    ).config.field = "budget";
    assert.throws(
      () => parseProject(JSON.stringify(project)),
      /incompatible condition/,
    );
  },
);
check(
  "Recommendation integration requirements cover every connection used by the generated graph",
  () => {
    for (const template of automationTemplates) {
      const workflow = generateWorkflow(
        template.id,
        sampleProject(template.industries[0] || "other").profile,
      );
      for (const node of workflow.nodes)
        if (node.config.integration)
          assert.ok(
            template.requiredIntegrations.includes(node.config.integration),
            `${template.id} must disclose ${node.config.integration}`,
          );
    }
  },
);
await writeFile(
  path.join(root, "results.json"),
  JSON.stringify(report, null, 2),
);
console.log(
  `${report.checks.filter((c) => c.passed).length}/${report.checks.length} engine checks passed.`,
);
if (report.checks.some((c) => !c.passed)) process.exitCode = 1;
