"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useProject } from "../hooks/use-project";
import { createProject, sampleProject } from "../project";
import { industryById } from "../data/industries";
import { recommend, assessReadiness } from "../engine/intelligence";
import {
  maxProjectBytes,
  parseProject,
  serializeProject,
} from "../persistence/project-storage";
import { downloadBlob } from "../exports/diagram";
import {
  type IndustryId,
  type StudioModule,
  type ArchitectProject,
} from "../types";
import { ArchitectIcon, ConfirmDialog, Notice } from "./Primitives";
import { Discovery, Bottlenecks } from "./Discovery";
import { Opportunities } from "./Opportunities";
const WorkflowStudio = dynamic(() =>
  import("./WorkflowStudio").then((m) => m.WorkflowStudio),
);
const Simulator = dynamic(() => import("./Simulator").then((m) => m.Simulator));
const Impact = dynamic(() => import("./Impact").then((m) => m.Impact));
const Blueprint = dynamic(() => import("./Blueprint").then((m) => m.Blueprint));
const destinations: { id: StudioModule; title: string; icon: string }[] = [
  { id: "overview", title: "Project overview", icon: "custom" },
  { id: "discovery", title: "Business discovery", icon: "search" },
  { id: "bottlenecks", title: "Bottlenecks", icon: "filter" },
  { id: "opportunities", title: "Opportunities", icon: "spark" },
  { id: "workflow", title: "Workflow studio", icon: "branch" },
  { id: "simulator", title: "Simulator", icon: "trigger" },
  { id: "impact", title: "Impact & readiness", icon: "table" },
  { id: "blueprint", title: "Blueprint", icon: "form" },
];

export default function ArchitectStudio() {
  const { project, update, replace, clear, status, storageError, saveNow } =
    useProject();
  const [announcement, announce] = useState("");
  useEffect(() => {
    if (!announcement) return;
    const timer = window.setTimeout(() => announce(""), 5500);
    return () => window.clearTimeout(timer);
  }, [announcement]);
  const [navOpen, setNavOpen] = useState(false);
  const [confirmation, setConfirmation] = useState<
    "new" | "clear" | "demo" | "import" | null
  >(null);
  const [pending, setPending] = useState<ArchitectProject | null>(null);
  const [error, setError] = useState("");
  const importer = useRef<HTMLInputElement>(null);
  const title = useRef<HTMLElement>(null);
  const handledDemo = useRef(false);
  useEffect(() => {
    if (!project || handledDemo.current) return;
    handledDemo.current = true;
    const value = new URLSearchParams(location.search).get("demo");
    if (
      value &&
      ["restaurant", "real-estate", "clinic", "ecommerce"].includes(value)
    ) {
      setPending(sampleProject(value as IndustryId));
      if (project.workflows.length || project.profile.industry)
        setConfirmation("demo");
      else replace(sampleProject(value as IndustryId));
      history.replaceState(null, "", location.pathname);
    }
  }, [project, replace]);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (!document.querySelector(".aa-sidebar-open"))
        title.current?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [project?.preferences.module]);
  useEffect(() => {
    if (!navOpen) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setNavOpen(false);
        document
          .querySelector<HTMLButtonElement>(".aa-mobile-nav-button")
          ?.focus();
      }
    };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [navOpen]);
  if (!project)
    return (
      <main id="main" className="aa-studio aa-opening">
        <h1>Automation Architect</h1>
        <p>Opening your browser-local workspace…</p>
        <noscript>
          This planning studio needs JavaScript.{" "}
          <a href="/labs/automation-architect/">Read how the product works</a>{" "}
          or <a href="/contact/">contact Hamid</a>.
        </noscript>
      </main>
    );
  const active = project.preferences.module;
  const readiness = assessReadiness(project.profile);
  const recommendations = recommend(project);
  const navigate = (module: StudioModule) => {
    setNavOpen(false);
    update((p) => ({ ...p, preferences: { ...p.preferences, module } }));
  };
  const props = { project, update, announce };
  const importFile = async (file?: File) => {
    if (!file) return;
    setError("");
    try {
      if (file.size > maxProjectBytes)
        throw new Error("Choose a project file smaller than 1.5 MB.");
      const parsed = parseProject(await file.text());
      setPending(parsed);
      setConfirmation("import");
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "This project could not be imported. Your current work is unchanged.",
      );
    } finally {
      if (importer.current) importer.current.value = "";
    }
  };
  return (
    <main
      id="main"
      className="aa-studio"
      data-clarity-mask="true"
      data-lenis-prevent
    >
      <header className="aa-appbar">
        <a
          href="/labs/automation-architect/"
          rel="external"
          className="aa-brand"
        >
          <span>
            HAMID<span className="aa-brand-star">✳</span>
          </span>
          <small>LABS / Architect</small>
        </a>
        <label className="aa-project-name">
          <span className="sr-only">Project name</span>
          <input
            maxLength={100}
            value={project.name}
            onChange={(e) => update((p) => ({ ...p, name: e.target.value }))}
          />
        </label>
        <span className="aa-save-status" role="status">
          {status}
        </span>
        <button type="button" onClick={saveNow}>
          Save now
        </button>
        <button type="button" onClick={() => navigate("blueprint")}>
          Export
          <ArchitectIcon name="download" size={16} />
        </button>
        <a href="/" rel="external" className="aa-exit">
          Portfolio ↗
        </a>
        <button
          type="button"
          className="aa-mobile-nav-button"
          aria-label="Open workspace navigation"
          aria-expanded={navOpen}
          onClick={() => setNavOpen((v) => !v)}
        >
          <ArchitectIcon name={navOpen ? "close" : "menu"} />
        </button>
      </header>
      <div className="aa-studio-grid">
        <aside className={`aa-sidebar${navOpen ? " aa-sidebar-open" : ""}`}>
          <nav aria-label="Automation workspace">
            {destinations.map((item) => (
              <button
                type="button"
                key={item.id}
                aria-current={active === item.id ? "page" : undefined}
                onClick={() => navigate(item.id)}
              >
                <ArchitectIcon name={item.icon} size={18} />
                {item.title}
              </button>
            ))}
          </nav>
          <div className="aa-sidebar-bottom">
            <button type="button" onClick={saveNow}>
              Save now
            </button>
            <p>
              Private planning.
              <br />
              Saved on this browser.
            </p>
            <button type="button" onClick={() => importer.current?.click()}>
              Import project
            </button>
            <button
              type="button"
              onClick={() => {
                setPending(sampleProject());
                setConfirmation("demo");
              }}
            >
              Explore sample
            </button>
            <button type="button" onClick={() => setConfirmation("new")}>
              New project
            </button>
            <button
              type="button"
              className="aa-danger"
              onClick={() => setConfirmation("clear")}
            >
              Clear saved project
            </button>
            <a href="/labs/automation-architect/" rel="external">
              Product & privacy notes ↗
            </a>
          </div>
        </aside>
        <section
          className="aa-main-workspace"
          aria-label={destinations.find((d) => d.id === active)?.title}
          ref={title}
          tabIndex={-1}
        >
          {storageError && (
            <Notice kind="warning">
              {storageError} Earlier saved data is not overwritten on an error.
              Correct invalid inputs, keep a valid JSON backup, or explicitly
              start/save a new project.
            </Notice>
          )}
          {error && <Notice kind="error">{error}</Notice>}
          {project.sample && (
            <div className="aa-sample-banner">
              Sample plan · these editable inputs are illustrative, not client
              data or measured results.
            </div>
          )}
          {active === "overview" && (
            <div className="aa-module">
              <header className="aa-module-head">
                <div>
                  <p className="aa-overline">
                    AI Business Automation Architect
                  </p>
                  <h1>Plan a better way to work.</h1>
                  <p>
                    Discover the task, make the workflow explicit and inspect
                    its consequences before connecting a real system.
                  </p>
                </div>
              </header>
              <div className="aa-overview-lead">
                <div>
                  <h2>
                    {project.profile.industry
                      ? industryById(project.profile.industry)?.name
                      : "Start with your business."}
                  </h2>
                  <p>
                    {project.profile.industry
                      ? "Your plan stays editable. Changes to discovery recalculate opportunities and flag affected workflows without replacing manual edits."
                      : "No account, API key or paid AI subscription is needed. Use synthetic examples and operational estimates rather than real customer records."}
                  </p>
                  <button
                    type="button"
                    className="aa-primary"
                    onClick={() => navigate("discovery")}
                  >
                    {project.profile.industry
                      ? "Review business discovery"
                      : "Build my automation plan"}
                    <ArchitectIcon name="arrow" size={17} />
                  </button>
                </div>
                <div
                  className="aa-overview-path"
                  aria-label="Your planning path"
                >
                  {[
                    {
                      title: "Understand",
                      detail: "Business processes and bottlenecks",
                      target: "discovery",
                    },
                    {
                      title: "Design",
                      detail: `${project.workflows.length} editable workflow${project.workflows.length === 1 ? "" : "s"}`,
                      target: "workflow",
                    },
                    {
                      title: "Test",
                      detail: "Graph-driven sample outcomes",
                      target: "simulator",
                    },
                    {
                      title: "Keep",
                      detail: "PDF, JSON and diagrams",
                      target: "blueprint",
                    },
                  ].map((s, i) => (
                    <button
                      type="button"
                      key={s.title}
                      onClick={() => navigate(s.target as StudioModule)}
                    >
                      <span>{i + 1}</span>
                      <strong>{s.title}</strong>
                      <small>{s.detail}</small>
                      <ArchitectIcon name="arrow" size={16} />
                    </button>
                  ))}
                </div>
              </div>
              <section className="aa-overview-summary">
                <h2>Your current planning evidence</h2>
                <dl>
                  <div>
                    <dt>Selected bottlenecks</dt>
                    <dd>
                      {
                        Object.values(project.bottlenecks).filter(
                          (b) => b.selected,
                        ).length
                      }
                    </dd>
                  </div>
                  <div>
                    <dt>Relevant opportunities</dt>
                    <dd>{recommendations.length}</dd>
                  </div>
                  <div>
                    <dt>Chosen systems</dt>
                    <dd>{project.selectedTemplateIds.length}</dd>
                  </div>
                  <div>
                    <dt>Readiness inputs</dt>
                    <dd>{readiness.answered} / 7</dd>
                  </div>
                </dl>
              </section>
              <Notice>
                <strong>What this product does:</strong> deterministic
                recommendations, local graph editing, simulated execution and
                assumption-based estimates. It does not generate model responses
                or connect your accounts. Reports and data remain on your device
                unless you choose to share them.
              </Notice>
              <p>
                Projects do not synchronize across devices. Keep a JSON backup;
                browser clearing, private browsing or storage limits can remove
                local work.
              </p>
            </div>
          )}
          {active === "discovery" && <Discovery {...props} />}
          {active === "bottlenecks" && <Bottlenecks {...props} />}
          {active === "opportunities" && <Opportunities {...props} />}
          {active === "workflow" && <WorkflowStudio {...props} />}
          {active === "simulator" && <Simulator {...props} />}
          {active === "impact" && <Impact {...props} />}
          {active === "blueprint" && <Blueprint {...props} />}
        </section>
      </div>
      <div
        className="aa-announcement"
        role="status"
        aria-live="polite"
        onClick={() => announce("")}
      >
        {announcement}
      </div>
      <input
        ref={importer}
        hidden
        type="file"
        accept="application/json,.json"
        aria-label="Import an Automation Architect project"
        onChange={(e) => importFile(e.target.files?.[0])}
      />
      {confirmation && (
        <ConfirmDialog
          title={
            confirmation === "clear"
              ? "Clear the saved local project?"
              : confirmation === "new"
                ? "Start a new project?"
                : confirmation === "import"
                  ? "Replace this workspace with the imported project?"
                  : "Open an illustrative sample?"
          }
          action={
            confirmation === "clear"
              ? "Clear saved project"
              : "Replace workspace"
          }
          onClose={() => setConfirmation(null)}
          onConfirm={() => {
            setNavOpen(false);
            if (confirmation === "clear") clear();
            else
              replace(
                confirmation === "new"
                  ? createProject()
                  : pending || sampleProject(),
              );
            announce(
              "Workspace updated. Nothing was sent to an external service.",
            );
          }}
        >
          <p>
            Download the current JSON first if you want to keep it. This affects
            only this browser workspace; no external account is changed.
          </p>
          <button
            type="button"
            onClick={() => {
              try {
                downloadBlob(
                  serializeProject(project),
                  "hamid-automation-backup.json",
                  "application/json",
                );
              } catch (e) {
                setError(e instanceof Error ? e.message : "Backup failed.");
              }
            }}
          >
            Download current backup
          </button>
        </ConfirmDialog>
      )}
    </main>
  );
}
