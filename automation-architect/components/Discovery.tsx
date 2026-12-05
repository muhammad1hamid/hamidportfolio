"use client";
import {
  industries,
  industryById,
  visibleQuestions,
  channels,
  goals,
  processOptions,
} from "../data/industries";
import { bottleneckDefinitions, integrations } from "../data/catalog";
import { readinessLabels } from "../engine/intelligence";
import {
  readinessKeys,
  type BusinessProfile,
  type BottleneckInput,
} from "../types";
import {
  ArchitectIcon,
  Field,
  Numeric,
  Notice,
  ToggleChoices,
  type ModuleProps,
} from "./Primitives";

export function Discovery({ project, update, announce }: ModuleProps) {
  const profile = project.profile;
  const step = project.preferences.discoveryStep;
  const set = (change: Partial<BusinessProfile>) =>
    update((p) => ({ ...p, profile: { ...p.profile, ...change } }));
  const next = () => {
    if (step === 0 && !profile.industry) {
      announce("Choose an industry to continue.");
      return;
    }
    update((p) => ({
      ...p,
      preferences: {
        ...p.preferences,
        ...(step < 3 ? { discoveryStep: step + 1 } : { module: "bottlenecks" }),
      },
    }));
  };
  return (
    <div className="aa-module">
      <header className="aa-module-head">
        <div>
          <p className="aa-overline">Business discovery · {step + 1} of 4</p>
          <h1>
            {
              [
                "What kind of business?",
                "How does work arrive?",
                "What needs to improve?",
                "What is ready today?",
              ][step]
            }
          </h1>
          <p>
            Use operational estimates. Leave unknown numbers blank; do not enter
            customer information, medical records or credentials.
          </p>
        </div>
      </header>
      <ol className="aa-step-progress" aria-label="Discovery progress">
        {["Business", "Operations", "Priorities", "Readiness"].map(
          (name, i) => (
            <li key={name}>
              <button
                type="button"
                aria-current={i === step ? "step" : undefined}
                onClick={() =>
                  update((p) => ({
                    ...p,
                    preferences: { ...p.preferences, discoveryStep: i },
                  }))
                }
              >
                {name}
              </button>
            </li>
          ),
        )}
      </ol>
      {step === 0 && (
        <>
          <Field label="Business name (optional)">
            <input
              maxLength={100}
              value={profile.businessName}
              onChange={(e) => set({ businessName: e.target.value })}
              autoComplete="off"
            />
          </Field>
          <fieldset className="aa-industry-field">
            <legend>Choose your industry</legend>
            <div className="aa-industry-grid">
              {industries.map((i) => (
                <label
                  key={i.id}
                  className="aa-industry"
                  data-checked={profile.industry === i.id}
                >
                  <input
                    type="radio"
                    name="industry"
                    value={i.id}
                    checked={profile.industry === i.id}
                    onChange={() => {
                      const changed = profile.industry !== i.id;
                      set({
                        industry: i.id,
                        ...(changed
                          ? { answers: {}, processes: [...i.processes] }
                          : {}),
                      });
                    }}
                  />
                  <ArchitectIcon name={i.icon} />
                  <span>
                    <strong>{i.name}</strong>
                    <small>{i.description}</small>
                  </span>
                  {profile.industry === i.id && (
                    <ArchitectIcon name="check" size={16} />
                  )}
                </label>
              ))}
            </div>
          </fieldset>
          {project.workflows.length > 0 && (
            <Notice>
              Changing discovery never replaces your customized workflows. The
              editor identifies affected plans and offers an explicit
              regeneration choice.
            </Notice>
          )}
        </>
      )}
      {step === 1 && (
        <>
          <div className="aa-form-grid">
            <Field label="Operating model">
              <select
                value={profile.model}
                onChange={(e) => set({ model: e.target.value })}
              >
                <option value="">Choose a model</option>
                {[
                  "Appointments and service delivery",
                  "Product or order requests",
                  "Projects and client work",
                  "Mixed operations",
                ].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </Field>
            <Numeric
              label="Team size"
              value={profile.teamSize}
              max={10000}
              step="1"
              onChange={(teamSize) => set({ teamSize })}
            />
            <Numeric
              label="Daily enquiries / tasks"
              value={profile.dailyVolume}
              max={100000}
              onChange={(dailyVolume) => set({ dailyVolume })}
            />
            <Numeric
              label="Working days per month"
              value={profile.workingDays}
              max={31}
              step="1"
              onChange={(workingDays) => set({ workingDays })}
            />
          </div>
          <ToggleChoices
            label="Current communication channels"
            options={channels}
            values={profile.channels}
            onChange={(channels) => set({ channels })}
          />
          <ToggleChoices
            label="Existing systems available to your team"
            options={integrations.map((i) => [i.id, i.name])}
            values={profile.tools}
            onChange={(tools) => set({ tools })}
          />
          <Notice>
            Choosing an existing system does not verify API access or connect an
            account. Real integration permissions and charges need a later
            review.
          </Notice>
        </>
      )}
      {step === 2 && (
        <>
          <ToggleChoices
            label="Operational processes"
            options={processOptions}
            values={profile.processes}
            onChange={(processes) => set({ processes })}
          />
          <ToggleChoices
            label="Your objectives"
            options={goals}
            values={profile.goals}
            onChange={(goals) => set({ goals })}
          />
          <Field
            label="Budget preference"
            help="This affects planning priority, not a price quote."
          >
            <select
              value={profile.budget}
              onChange={(e) =>
                set({ budget: e.target.value as BusinessProfile["budget"] })
              }
            >
              <option value="">Not decided</option>
              <option value="limited">
                Keep the first implementation small
              </option>
              <option value="balanced">
                Balance capability and complexity
              </option>
              <option value="flexible">
                Explore a broader scoped solution
              </option>
            </select>
          </Field>
          <div className="aa-adaptive">
            {visibleQuestions(profile.industry, profile.answers).map((q) => (
              <Field key={q.id} label={q.label} help={q.help}>
                <select
                  value={String(profile.answers[q.id] ?? "")}
                  onChange={(e) =>
                    set({
                      answers: { ...profile.answers, [q.id]: e.target.value },
                    })
                  }
                >
                  <option value="">Choose an answer</option>
                  {q.options.map((o) => (
                    <option value={o.value} key={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </Field>
            ))}
          </div>
          {profile.industry && (
            <Notice>{industryById(profile.industry)?.safety}</Notice>
          )}
        </>
      )}
      {step === 3 && (
        <>
          <p>
            Choose the description that matches what your team has established.
            This is a planning assessment, not a certification.
          </p>
          <div className="aa-readiness-fields">
            {readinessKeys.map((key) => (
              <Field
                key={key}
                label={readinessLabels[key].label}
                help={readinessLabels[key].preparation}
              >
                <select
                  value={profile.readiness[key] ?? ""}
                  onChange={(e) =>
                    set({
                      readiness: {
                        ...profile.readiness,
                        [key]:
                          e.target.value === "" ? null : Number(e.target.value),
                      },
                    })
                  }
                >
                  <option value="">Not assessed</option>
                  <option value="0">Not established</option>
                  <option value="1">Partly identified</option>
                  <option value="2">Documented; needs verification</option>
                  <option value="3">Documented and checked by our team</option>
                </select>
              </Field>
            ))}
          </div>
        </>
      )}
      <div className="aa-continue">
        <button
          type="button"
          disabled={step === 0}
          onClick={() =>
            update((p) => ({
              ...p,
              preferences: {
                ...p.preferences,
                discoveryStep: Math.max(0, step - 1),
              },
            }))
          }
        >
          Back
        </button>
        <span>
          {step === 3
            ? "Your inputs stay in this browser."
            : "You can return and edit these answers."}
        </span>
        <button type="button" className="aa-primary" onClick={next}>
          {step === 3 ? "Find bottlenecks" : "Continue"}
          <ArchitectIcon name="arrow" size={17} />
        </button>
      </div>
    </div>
  );
}

export function Bottlenecks({ project, update }: ModuleProps) {
  const selected = Object.values(project.bottlenecks).filter(
    (b) => b.selected,
  ).length;
  const change = (id: string, patch: Partial<BottleneckInput>) =>
    update((p) => ({
      ...p,
      bottlenecks: {
        ...p.bottlenecks,
        [id]: {
          ...(p.bottlenecks[id] ?? {
            selected: false,
            dailyFrequency: null,
            minutes: null,
            severity: null,
            staff: null,
          }),
          ...patch,
        },
      },
    }));
  return (
    <div className="aa-module">
      <header className="aa-module-head">
        <div>
          <p className="aa-overline">Operational diagnosis</p>
          <h1>Where does work get stuck?</h1>
          <p>
            Select the problems you recognize. Frequency means occurrences per
            day; do not multiply a shared task by the number of staff who see
            it.
          </p>
        </div>
        <span>{selected} selected</span>
      </header>
      <div className="aa-bottlenecks">
        {bottleneckDefinitions
          .filter(
            (b) =>
              !b.industries.length ||
              b.industries.includes(project.profile.industry as never),
          )
          .map((b) => {
            const input = project.bottlenecks[b.id];
            return (
              <section
                className="aa-bottleneck"
                key={b.id}
                data-selected={!!input?.selected}
              >
                <label className="aa-checkline">
                  <input
                    type="checkbox"
                    checked={!!input?.selected}
                    onChange={(e) =>
                      change(b.id, { selected: e.target.checked })
                    }
                  />
                  <span>
                    <strong>{b.name}</strong>
                    <small>{b.description}</small>
                  </span>
                </label>
                {input?.selected && (
                  <div className="aa-bottleneck-details">
                    <p>{b.impact}</p>
                    <div className="aa-form-grid">
                      <Numeric
                        label={`${b.name}: times per day`}
                        value={input.dailyFrequency}
                        onChange={(dailyFrequency) =>
                          change(b.id, { dailyFrequency })
                        }
                      />
                      <Numeric
                        label={`${b.name}: minutes per occurrence`}
                        max={1440}
                        value={input.minutes}
                        onChange={(minutes) => change(b.id, { minutes })}
                      />
                      <Field label={`${b.name}: impact severity`}>
                        <select
                          value={input.severity ?? ""}
                          onChange={(e) =>
                            change(b.id, {
                              severity:
                                e.target.value === ""
                                  ? null
                                  : Number(e.target.value),
                            })
                          }
                        >
                          <option value="">Not estimated</option>
                          {[1, 2, 3, 4, 5].map((n) => (
                            <option value={n} key={n}>
                              {n} / 5
                            </option>
                          ))}
                        </select>
                      </Field>
                      <Numeric
                        label={`${b.name}: staff involved`}
                        max={10000}
                        value={input.staff}
                        onChange={(staff) => change(b.id, { staff })}
                      />
                    </div>
                    <Notice>
                      <strong>A simpler option:</strong> {b.alternatives}
                    </Notice>
                    <p className="aa-small">
                      Prerequisites: {b.dependencies.join(" · ")}
                    </p>
                  </div>
                )}
              </section>
            );
          })}
      </div>
      <div className="aa-continue">
        <p>
          Rules, integration, dashboards and process improvements are considered
          alongside AI.
        </p>
        <button
          type="button"
          className="aa-primary"
          onClick={() =>
            update((p) => ({
              ...p,
              preferences: { ...p.preferences, module: "opportunities" },
            }))
          }
        >
          Review opportunities
          <ArchitectIcon name="arrow" />
        </button>
      </div>
    </div>
  );
}
