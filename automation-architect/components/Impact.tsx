"use client";
import {
  assessReadiness,
  calculateImpact,
  money,
  number,
  overlapWarnings,
} from "../engine/intelligence";
import type { ImpactInputs } from "../types";
import { Field, Numeric, Notice, type ModuleProps } from "./Primitives";

export function Impact({ project, update }: ModuleProps) {
  const input = project.impact;
  const result = calculateImpact(input);
  const readiness = assessReadiness(project.profile);
  const set = (patch: Partial<ImpactInputs>) =>
    update((p) => ({ ...p, impact: { ...p.impact, ...patch } }));
  const fields: {
    key: keyof Omit<
      ImpactInputs,
      "currency" | "conservativeFactor" | "optimisticFactor"
    >;
    label: string;
    max: number;
    help?: string;
  }[] = [
    {
      key: "dailyTasks",
      label: "Daily tasks in this shared pool",
      max: 100000,
    },
    { key: "minutesPerTask", label: "Current minutes per task", max: 1440 },
    { key: "workingDays", label: "Working days per month", max: 31 },
    {
      key: "coverage",
      label: "Assumed automation coverage (%)",
      max: 100,
      help: "The share of tasks eligible for the planned process.",
    },
    {
      key: "reduction",
      label: "Assumed time reduction (%)",
      max: 100,
      help: "For eligible tasks only; not an observed saving.",
    },
    {
      key: "reviewMinutes",
      label: "Human review minutes per eligible task",
      max: 1440,
    },
    { key: "hourlyValue", label: "Staff hourly time value", max: 1e9 },
    {
      key: "implementationCost",
      label: "One-time implementation cost estimate",
      max: 1e12,
    },
    { key: "monthlyCost", label: "Monthly operating cost estimate", max: 1e12 },
  ];
  const maxHours = Math.max(
    1,
    result.currentHours ?? 0,
    result.remainingHours ?? 0,
  );
  return (
    <div className="aa-module">
      <header className="aa-module-head">
        <div>
          <p className="aa-overline">User-supplied assumptions</p>
          <h1>Understand the operational trade-off.</h1>
          <p>
            Saved time is estimated capacity, not necessarily cash savings.
            Missing values remain unknown; negative estimates are not hidden.
          </p>
        </div>
      </header>
      {overlapWarnings(project.selectedTemplateIds).map((w) => (
        <Notice kind="warning" key={w}>
          {w}
        </Notice>
      ))}
      <Notice>
        One task pool, counted once. These assumptions describe the overall
        selected scope; individual recommendation scores are not added together
        as time savings.
      </Notice>
      <div className="aa-impact-layout">
        <section>
          <div className="aa-form-grid">
            {fields.map((f) => (
              <Numeric
                key={f.key}
                label={f.label}
                value={input[f.key]}
                max={f.max}
                help={f.help}
                onChange={(value) => set({ [f.key]: value })}
              />
            ))}
            <Field
              label="Currency"
              help="Display formatting only. Existing numbers are not converted."
            >
              <select
                value={input.currency}
                onChange={(e) =>
                  set({ currency: e.target.value as ImpactInputs["currency"] })
                }
              >
                {["PKR", "USD", "AED", "GBP", "EUR"].map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </Field>
          </div>
          <button
            type="button"
            onClick={() =>
              set({
                dailyTasks: project.profile.dailyVolume,
                workingDays: project.profile.workingDays,
              })
            }
          >
            Use discovery volume and working days
          </button>
        </section>
        <section
          className="aa-impact-results"
          aria-label="Estimated operational results"
        >
          <h2>Monthly operational estimate</h2>
          {result.errors.map((e) => (
            <Notice kind="error" key={e}>
              {e}
            </Notice>
          ))}
          {result.missing.length > 0 && (
            <p className="aa-small">
              Not supplied: {result.missing.join(", ")}. Only calculable figures
              are shown.
            </p>
          )}
          <div className="aa-lead-figure">
            <strong>{number(result.netHours)}</strong>
            <span>net hours / month</span>
          </div>
          <dl>
            <div>
              <dt>Tasks per month</dt>
              <dd>{number(result.monthlyTasks, 0)}</dd>
            </div>
            <div>
              <dt>Eligible tasks</dt>
              <dd>{number(result.eligibleTasks, 1)}</dd>
            </div>
            <div>
              <dt>Gross hours saved</dt>
              <dd>{number(result.grossHours)}</dd>
            </div>
            <div>
              <dt>Review hours</dt>
              <dd>{number(result.reviewHours)}</dd>
            </div>
            <div>
              <dt>Net annual hours</dt>
              <dd>{number(result.annualHours)}</dd>
            </div>
            <div>
              <dt>Monthly time value</dt>
              <dd>{money(result.monthlyTimeValue, input.currency)}</dd>
            </div>
            <div>
              <dt>Operating cost</dt>
              <dd>{money(input.monthlyCost, input.currency)}</dd>
            </div>
            <div>
              <dt>Net monthly estimated value</dt>
              <dd>{money(result.netMonthlyValue, input.currency)}</dd>
            </div>
            <div>
              <dt>Annual recurring estimated value</dt>
              <dd>{money(result.annualRecurringValue, input.currency)}</dd>
            </div>
            <div>
              <dt>First-year value after setup</dt>
              <dd>{money(result.firstYearValue, input.currency)}</dd>
            </div>
            <div>
              <dt>Indicative payback</dt>
              <dd>
                {result.paybackMonths === null
                  ? "Not calculable / not positive"
                  : `${number(result.paybackMonths)} months`}
              </dd>
            </div>
          </dl>
          {result.currentHours !== null && result.remainingHours !== null && (
            <figure className="aa-workload-chart">
              <figcaption>Workload before and after the assumptions</figcaption>
              {[
                ["Current workload", result.currentHours],
                ["Remaining workload including review", result.remainingHours],
              ].map(([label, hours]) => (
                <div key={String(label)}>
                  <span>
                    {label} <b>{number(hours as number)} h</b>
                  </span>
                  <div className="aa-bar-track">
                    <i
                      style={{
                        width: `${Math.max(0, Math.min(100, ((hours as number) / maxHours) * 100))}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </figure>
          )}
          {result.netHours !== null && result.netHours < 0 && (
            <Notice kind="warning">
              The supplied review time exceeds gross time saved. This scenario
              adds work. Revisit the scope and assumptions before
              implementation.
            </Notice>
          )}
        </section>
      </div>
      <section className="aa-impact-scenarios">
        <h2>Explore the assumption range</h2>
        <p>
          Coverage, review time and costs stay the same. Only the time-reduction
          assumption is multiplied; its effective value is capped at 100%.
        </p>
        <div className="aa-form-grid">
          <Numeric
            label="Conservative reduction multiplier"
            min={0.25}
            max={1}
            value={input.conservativeFactor}
            onChange={(v) => set({ conservativeFactor: v ?? 0.75 })}
          />
          <Numeric
            label="Optimistic reduction multiplier"
            min={1}
            max={2}
            value={input.optimisticFactor}
            onChange={(v) => set({ optimisticFactor: v ?? 1.2 })}
          />
        </div>
        <div className="aa-scenario-results">
          {[
            ["Conservative", input.conservativeFactor],
            ["Base", 1],
            ["Optimistic", input.optimisticFactor],
          ].map(([label, factor]) => {
            const s = calculateImpact(input, factor as number);
            return (
              <article key={String(label)}>
                <h3>{label}</h3>
                <span>{factor}× time reduction</span>
                <strong>{number(s.netHours)} h / month</strong>
                <p>
                  {money(s.netMonthlyValue, input.currency)} net estimated value
                </p>
              </article>
            );
          })}
        </div>
      </section>
      <section className="aa-readiness-summary">
        <header>
          <h2>Implementation readiness</h2>
          <strong>
            {readiness.score === null
              ? "Not assessed"
              : `${readiness.score} / 100 observed average`}
          </strong>
        </header>
        <p>
          {readiness.classification} · {readiness.answered} of 7 categories
          answered. An incomplete score is an average of answered categories,
          not proof of readiness.
        </p>
        <div className="aa-readiness-list">
          {readiness.categories.map((c) => (
            <div key={c.id}>
              <h3>{c.label}</h3>
              <strong>
                {c.score === null ? "Not supplied" : `${c.score} / 100`}
              </strong>
              <p>
                {c.explanation}. {c.preparation}
              </p>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() =>
            update((p) => ({
              ...p,
              preferences: {
                ...p.preferences,
                module: "discovery",
                discoveryStep: 3,
              },
            }))
          }
        >
          Edit readiness answers
        </button>
      </section>
      <details className="aa-method">
        <summary>Calculation method</summary>
        <p>
          Monthly tasks = daily tasks × working days. Current hours = monthly
          tasks × minutes per task ÷ 60. Eligible tasks = monthly tasks ×
          coverage. Gross saved hours = eligible tasks × minutes per task × time
          reduction ÷ 60. Review hours = eligible tasks × review minutes ÷ 60.
          Net hours = gross saved hours − review hours. Monthly time value = net
          hours × hourly value. Net monthly estimated value = time value −
          monthly costs. Annual recurring value = monthly net × 12. First-year
          value subtracts the implementation cost. Payback is calculated only
          for positive monthly net value.
        </p>
      </details>
    </div>
  );
}
