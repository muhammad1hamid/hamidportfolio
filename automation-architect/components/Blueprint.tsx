"use client";
import { useState } from "react";
import { site } from "@/data/site";
import {
  assessReadiness,
  buildRoadmap,
  calculateImpact,
  money,
  number,
  recommend,
} from "../engine/intelligence";
import { templateById } from "../data/templates";
import { integrationById, bottleneckById } from "../data/catalog";
import { industryById } from "../data/industries";
import { serializeProject } from "../persistence/project-storage";
import { downloadBlob, workflowSvg } from "../exports/diagram";
import { ArchitectIcon, Field, Notice, type ModuleProps } from "./Primitives";

export function Blueprint({ project, announce }: ModuleProps) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [permission, setPermission] = useState(false);
  const [shareLink, setShareLink] = useState("");
  const names = project.selectedTemplateIds
    .map((id) => templateById(id)?.name)
    .filter(Boolean);
  const [summary, setSummary] = useState(
    `Hi Hamid, I'd like to discuss an automation implementation.\nIndustry: ${industryById(project.profile.industry)?.name || "To discuss"}.\nSystems I am exploring: ${names.join(", ") || "To discuss"}.\nI can share my reviewed blueprint separately. Please help me scope the actual connections and human oversight.`.slice(
      0,
      2200,
    ),
  );
  const impact = calculateImpact(project.impact);
  const readiness = assessReadiness(project.profile);
  const recommendations = recommend(project);
  const pdf = async () => {
    setBusy(true);
    setError("");
    try {
      serializeProject(project);
      const { createBlueprintPdf } = await import("../exports/pdf");
      const blob = await createBlueprintPdf(project);
      downloadBlob(blob, "hamid-automation-blueprint.pdf", "application/pdf");
      announce("The PDF download is ready. No information was sent to Hamid.");
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "The PDF could not be generated. Try JSON or the printable view.",
      );
    } finally {
      setBusy(false);
    }
  };
  const exportJson = () => {
    try {
      downloadBlob(
        serializeProject(project),
        "hamid-automation-project.json",
        "application/json",
      );
      announce("Editable project downloaded.");
    } catch (error) {
      setError(error instanceof Error ? error.message : "JSON export failed.");
    }
  };
  const integrationIds = [
    ...new Set(
      project.workflows.flatMap((w) =>
        w.nodes.flatMap((n) =>
          n.config.integration ? [n.config.integration] : [],
        ),
      ),
    ),
  ];
  return (
    <div className="aa-module">
      <header className="aa-module-head aa-no-print">
        <div>
          <p className="aa-overline">Your plan to keep</p>
          <h1>From workflow to blueprint.</h1>
          <p>
            Download without an account or email. The report records
            assumptions, unresolved requirements and simulated results
            truthfully.
          </p>
        </div>
      </header>
      <div className="aa-export-actions aa-no-print">
        <button
          type="button"
          className="aa-primary"
          disabled={busy}
          onClick={pdf}
        >
          <ArchitectIcon name="download" size={17} />
          {busy ? "Generating PDF…" : "Download blueprint PDF"}
        </button>
        <button type="button" onClick={exportJson}>
          Export editable JSON
        </button>
        <button type="button" onClick={() => window.print()}>
          Print report view
        </button>
      </div>
      {error && <Notice kind="error">{error}</Notice>}
      <article className="aa-blueprint" id="architect-print-report">
        <header className="aa-report-cover">
          <p>HAMID LABS / AUTOMATION ARCHITECT</p>
          <h2>{project.name}</h2>
          <p>
            {project.sample
              ? "Illustrative sample project"
              : "Prepared from the supplied business inputs"}{" "}
            ·{" "}
            {new Intl.DateTimeFormat("en-GB", { dateStyle: "long" }).format(
              new Date(project.updatedAt),
            )}
          </p>
          <p>
            A deterministic planning blueprint. No live account is connected, no
            message is sent, and no operational outcome is guaranteed.
          </p>
        </header>
        <section>
          <h2>Business profile</h2>
          <dl>
            <div>
              <dt>Industry</dt>
              <dd>
                {industryById(project.profile.industry)?.name || "Not selected"}
              </dd>
            </div>
            <div>
              <dt>Business name</dt>
              <dd>{project.profile.businessName || "Not supplied"}</dd>
            </div>
            <div>
              <dt>Operating model</dt>
              <dd>{project.profile.model || "Not supplied"}</dd>
            </div>
            <div>
              <dt>Communication</dt>
              <dd>{project.profile.channels.join(", ") || "Not supplied"}</dd>
            </div>
            <div>
              <dt>Team</dt>
              <dd>{project.profile.teamSize ?? "Not supplied"}</dd>
            </div>
            <div>
              <dt>Daily volume</dt>
              <dd>{project.profile.dailyVolume ?? "Not supplied"}</dd>
            </div>
            <div>
              <dt>Working days</dt>
              <dd>{project.profile.workingDays ?? "Not supplied"}</dd>
            </div>
          </dl>
        </section>
        <section>
          <h2>Executive summary</h2>
          <p>
            {project.selectedTemplateIds.length} chosen systems and{" "}
            {project.workflows.length} editable workflows.{" "}
            {readiness.classification}. The scope remains a plan until the
            source data, official provider access, owners and real acceptance
            checks are agreed.
          </p>
          <ul>
            {Object.entries(project.bottlenecks)
              .filter(([, b]) => b.selected)
              .map(([id, b]) => (
                <li key={id}>
                  <strong>{bottleneckById(id)?.name}</strong>:{" "}
                  {b.dailyFrequency ?? "unknown"} occurrences/day,{" "}
                  {b.minutes ?? "unknown"} minutes each, severity{" "}
                  {b.severity ?? "unknown"}/5.
                </li>
              ))}
          </ul>
        </section>
        <section>
          <h2>Priority systems and reasons</h2>
          {project.selectedTemplateIds.length ? (
            project.selectedTemplateIds.map((id, i) => {
              const template = templateById(id)!;
              const r = recommendations.find((r) => r.templateId === id);
              return (
                <div className="aa-report-system" key={id}>
                  <h3>
                    {i + 1}. {template.name}
                  </h3>
                  <p>{template.description}</p>
                  <p>
                    {template.type} · {template.complexity} relative complexity
                    ·{" "}
                    {r
                      ? `${r.score}/100 planning priority; ${r.completeness}% weighted evidence supplied`
                      : "Review changed discovery inputs"}
                    .
                  </p>
                  <ul>
                    {(r?.prerequisites || template.prerequisites).map(
                      (reason) => (
                        <li key={reason}>{reason}</li>
                      ),
                    )}
                  </ul>
                  <p>
                    Human handoff:{" "}
                    {template.humanHandoffRequired
                      ? "required"
                      : "agree exception handling"}
                    .
                  </p>
                </div>
              );
            })
          ) : (
            <p>
              No systems selected. Add an opportunity when you have defined a
              useful scope.
            </p>
          )}
        </section>
        <section>
          <h2>Workflow plans and simulation evidence</h2>
          {project.workflows.map((w) => (
            <div className="aa-report-workflow" key={w.id}>
              <h3>{w.name}</h3>
              <ol>
                {w.nodes.map((n) => (
                  <li key={n.id}>
                    <strong>{n.title}</strong> · {n.kind}
                    <span>
                      {w.edges
                        .filter((e) => e.source === n.id)
                        .map(
                          (e) =>
                            `${e.port} → ${w.nodes.find((node) => node.id === e.target)?.title || "missing node"}`,
                        )
                        .join("; ") || "End of path"}
                    </span>
                  </li>
                ))}
              </ol>
              <p>
                Saved simulation:{" "}
                {project.simulations[w.id]
                  ? `${project.simulations[w.id].status}; ${project.simulations[w.id].visitedNodes.length} visited steps`
                  : "Not run"}
                . External operations are simulated.
              </p>
              <button
                type="button"
                className="aa-no-print"
                onClick={() => {
                  try {
                    downloadBlob(
                      workflowSvg(w),
                      "hamid-workflow.svg",
                      "image/svg+xml",
                    );
                    announce("Workflow SVG downloaded.");
                  } catch {
                    setError(
                      "The diagram could not be generated. Download the project JSON instead.",
                    );
                  }
                }}
              >
                Download {w.name} diagram (SVG)
              </button>
            </div>
          ))}
        </section>
        <section>
          <h2>Integration requirements</h2>
          {integrationIds.length ? (
            integrationIds.map((id) => {
              const integration = integrationById(id)!;
              return (
                <div key={id}>
                  <h3>{integration.name}</h3>
                  <p>
                    {integration.requirement} {integration.authorized}
                  </p>
                  <p>{integration.futureCost}</p>
                </div>
              );
            })
          ) : (
            <p>No external connections selected.</p>
          )}
        </section>
        <section>
          <h2>Estimated operational impact</h2>
          <Notice>
            Estimated staff-time value is not guaranteed cash savings, revenue
            or a staff reduction.
          </Notice>
          <dl>
            <div>
              <dt>Net monthly hours</dt>
              <dd>{number(impact.netHours)}</dd>
            </div>
            <div>
              <dt>Net annual hours</dt>
              <dd>{number(impact.annualHours)}</dd>
            </div>
            <div>
              <dt>Net monthly time value after costs</dt>
              <dd>{money(impact.netMonthlyValue, project.impact.currency)}</dd>
            </div>
            <div>
              <dt>First-year value after setup</dt>
              <dd>{money(impact.firstYearValue, project.impact.currency)}</dd>
            </div>
            <div>
              <dt>Indicative payback</dt>
              <dd>
                {impact.paybackMonths === null
                  ? "Not calculable / not positive"
                  : `${number(impact.paybackMonths)} months`}
              </dd>
            </div>
          </dl>
          <p>
            All assumptions:{" "}
            {Object.entries(project.impact)
              .map(([key, value]) => `${key}: ${value ?? "not supplied"}`)
              .join("; ")}
            . Currency display does not convert amounts.
          </p>
        </section>
        <section>
          <h2>Readiness and preparation</h2>
          <p>
            {readiness.classification} · {readiness.answered}/7 categories
            answered.{" "}
            {readiness.score === null
              ? "No score is available."
              : `Observed average ${readiness.score}/100.`}
          </p>
          <ul>
            {readiness.categories.map((c) => (
              <li key={c.id}>
                <strong>
                  {c.label}:{" "}
                  {c.score === null ? "not supplied" : `${c.score}/100`}
                </strong>{" "}
                — {c.explanation}. {c.preparation}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2>Suggested implementation sequence</h2>
          <ol className="aa-roadmap">
            {buildRoadmap(project).map((step) => (
              <li key={step.id}>
                <h3>{step.name}</h3>
                <p>{step.reason}</p>
                <ul>
                  {step.tasks.map((task) => (
                    <li key={task}>{task}</li>
                  ))}
                </ul>
                <small>
                  Depends on:{" "}
                  {step.dependencies.join(", ") || "No earlier phase"}
                </small>
              </li>
            ))}
          </ol>
        </section>
        <section>
          <h2>Risk, privacy and next steps</h2>
          <p>
            {industryById(project.profile.industry)?.safety ||
              "Agree an explicit scope, source information and human oversight."}
          </p>
          <p>
            Do not place real customer records, credentials or sensitive health
            information in a planning project. Verify official integrations,
            actual account permissions and operating costs separately. Keep the
            editable JSON and agree the first bounded implementation with its
            responsible owner.
          </p>
          <a href="https://itshamid.com/labs/automation-architect/">
            HAMID LABS · itshamid.com/labs/automation-architect/
          </a>
        </section>
      </article>
      <section className="aa-implementation-cta aa-no-print">
        <h2>
          You’ve designed the system.<em>Let’s make it work.</em>
        </h2>
        <p>
          Turn the reviewed blueprint into a connected system built around your
          actual operations.
        </p>
        <a
          href="/contact/?source=architect&service=ai-automation"
          rel="external"
          className="aa-button aa-primary"
        >
          Request implementation
          <ArchitectIcon name="arrow" size={17} />
        </a>
        <p className="aa-small">
          This opens the existing contact page without sharing your project or
          business inputs.
        </p>
        <details>
          <summary>Review a summary for WhatsApp</summary>
          <Field label="Summary you choose to share">
            <textarea
              maxLength={2400}
              rows={6}
              value={summary}
              onChange={(e) => {
                setSummary(e.target.value);
                setShareLink("");
              }}
            />
          </Field>
          <label className="aa-checkline">
            <input
              type="checkbox"
              checked={permission}
              onChange={(e) => {
                setPermission(e.target.checked);
                setShareLink("");
              }}
            />
            I reviewed this summary and want to transfer this text to WhatsApp.
            My full project stays private.
          </label>
          <button
            type="button"
            disabled={!permission || !summary.trim()}
            onClick={() =>
              setShareLink(
                `${site.whatsapp}?text=${encodeURIComponent(summary)}`,
              )
            }
          >
            Prepare reviewed WhatsApp message
          </button>
          {shareLink && (
            <a
              href={shareLink}
              target="_blank"
              rel="noopener noreferrer"
              className="aa-button"
              data-contact-context="architect"
            >
              Open my reviewed message in WhatsApp ↗
            </a>
          )}
          <p className="aa-small">
            Only opening the reviewed link transfers the text to WhatsApp.
            Nothing is sent automatically, and no enquiry confirmation is shown.
          </p>
        </details>
      </section>
    </div>
  );
}
