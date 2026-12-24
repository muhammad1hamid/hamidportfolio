"use client";

import { useState, type ReactNode } from "react";
import { stages } from "@/data/client-outreach";
import { Meter } from "./PlannerControls";
import { ProspectForm } from "./ProspectForm";
import {
  plannerProgress,
  readableDate,
  serviceName,
  type Prospect,
  type Workspace,
} from "./planner-state";
import styles from "./OutreachPlanner.module.css";

const example = [
  {
    label: "Business profile",
    title: "Who books a bike repair?",
    rows: [
      ["Offer", "Tune-ups and repairs for everyday riders."],
      ["Audience", "Local commuters who need their bike back quickly."],
      ["Source", "Public service menu and shop hours."],
    ],
  },
  {
    label: "Audit finding",
    title: "Booking is hard to find on mobile.",
    rows: [
      ["Observed", "The service page has no visible booking link."],
      ["Evidence", "On a phone, booking appears on a separate contact page."],
      ["Next check", "See if a new visitor can find it from the service page."],
    ],
  },
  {
    label: "Primary opportunity",
    title: "Make it easier to request a repair.",
    rows: [
      ["Problem", "Mobile visitors have to leave the service page to enquire."],
      ["Potential impact", "People can stop before they find how to book."],
      ["Improvement", "Add one booking link alongside the repair options."],
    ],
  },
  {
    label: "Scoped solution",
    title: "Start with one service page.",
    rows: [
      ["Deliverable", "A repair booking link and a clear enquiry form."],
      ["Intended outcome", "More visitors reach the enquiry form."],
      [
        "Measure",
        "Compare booking clicks and completed enquiries before and after.",
      ],
    ],
  },
  {
    label: "Draft message",
    title: "Open with something you noticed.",
    rows: [
      [
        "Opening",
        "Hi Northline team, I saw you offer tune-ups for local commuters.",
      ],
      [
        "Observation",
        "On my phone I had to leave the repairs page to find booking.",
      ],
      [
        "Next step",
        "Would a short mockup of a simpler booking path be useful?",
      ],
    ],
  },
];

function ExamplePreview() {
  const [current, setCurrent] = useState(1);
  const item = example[current];
  return (
    <section className={styles.preview} aria-labelledby="outreach-example">
      <div className={styles.previewTop}>
        <div>
          <p className={styles.previewLabel} id="outreach-example">
            Example workspace
          </p>
          <strong>Northline Bike Repair</strong>
        </div>
        <span className={styles.previewCount}>
          0{current + 1}
          <span> / 05</span>
        </span>
      </div>
      <div
        className={styles.exampleTabs}
        role="group"
        aria-label="Preview a planner stage"
      >
        {stages.map((stage, index) => (
          <button
            key={stage.id}
            type="button"
            aria-pressed={index === current}
            aria-controls="outreach-example-detail"
            onClick={() => setCurrent(index)}
          >
            {stage.short}
          </button>
        ))}
      </div>
      <div
        className={styles.exampleDetail}
        id="outreach-example-detail"
        aria-live="polite"
        aria-atomic="true"
      >
        <div key={item.label} className={styles.exampleContent}>
          <p className={styles.findingLabel}>{item.label}</p>
          <h2>{item.title}</h2>
          <dl>
            {item.rows.map(([label, content]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{content}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <p className={styles.previewCaption}>
        Illustrative business · Explore all five stages
      </p>
    </section>
  );
}

export function OutreachLanding({
  breadcrumbs,
  ready,
  workspaces,
  create,
  resume,
  edit,
  remove,
}: {
  breadcrumbs: ReactNode;
  ready: boolean;
  workspaces: Workspace[];
  create: (prospect: Prospect) => void;
  resume: (id: string) => void;
  edit: (id: string) => void;
  remove: (id: string) => void;
}) {
  return (
    <div className={styles.shell}>
      <header className={styles.hero}>
        <div className={styles.heroCopy}>
          <div className={styles.heroBreadcrumb}>{breadcrumbs}</div>
          <h1>
            <span>Client Outreach</span> <span>Planner</span>
          </h1>
          <p className={styles.heroLead}>
            Research a business, choose one improvement you can support with
            evidence and write a personal outreach message.
          </p>
          <div className={styles.heroActions}>
            <a className={styles.primary} href="#outreach-start">
              Start your checklist <span aria-hidden="true">↗</span>
            </a>
            <a className={styles.heroLink} href="#outreach-how">
              See how it works <span aria-hidden="true">↓</span>
            </a>
          </div>
          <p className={styles.heroNote}>Free to use. Saved in your browser.</p>
        </div>
        <ExamplePreview />
      </header>

      <section
        id="outreach-start"
        className={styles.setup}
        aria-labelledby="outreach-start-heading"
      >
        <div className={styles.setupMain}>
          <h2 tabIndex={-1} id="outreach-start-heading">
            Start with one prospect.
          </h2>
          <p>
            Enter a business name and the service you want to offer. Add more
            detail as you research.
          </p>
          <ProspectForm label="Create workspace" submit={create} />
          <p className={styles.localNote}>
            Plans stay in this browser on the current device. Use public
            business information and keep credentials out of your notes.
          </p>
          <noscript>
            <p className={styles.error}>
              Turn on JavaScript to create and save a workspace.
            </p>
          </noscript>
        </div>
        <aside className={styles.savedPlans} aria-labelledby="outreach-saved">
          <h3 id="outreach-saved">Your workspaces</h3>
          {!ready && <p>Loading saved workspaces…</p>}
          {ready && !workspaces.length && (
            <p>
              Your saved plans will appear here so you can pick up where you
              left off.
            </p>
          )}
          {workspaces.length > 0 && (
            <ul className={styles.savedList}>
              {workspaces.map((workspace) => {
                const progress = plannerProgress(workspace);
                return (
                  <li key={workspace.id}>
                    <strong>{workspace.prospect.name}</strong>
                    <p>{serviceName(workspace.prospect)}</p>
                    <div className={styles.savedProgress}>
                      <Meter
                        value={progress.percent}
                        label={workspace.prospect.name + " progress"}
                      />
                      <span>{progress.percent}%</span>
                    </div>
                    <p>Updated {readableDate(workspace.updatedAt)}</p>
                    {workspace.followUpDate && (
                      <p>Follow-up {readableDate(workspace.followUpDate)}</p>
                    )}
                    <div className={styles.inlineActions}>
                      <button
                        className={styles.secondary}
                        type="button"
                        onClick={() => resume(workspace.id)}
                        aria-label={"Resume " + workspace.prospect.name}
                      >
                        Resume <span aria-hidden="true">↗</span>
                      </button>
                      <button
                        className={styles.linkButton}
                        type="button"
                        onClick={() => edit(workspace.id)}
                        aria-label={"Edit " + workspace.prospect.name}
                      >
                        Edit
                      </button>
                      <button
                        className={styles.linkButton}
                        type="button"
                        onClick={() => remove(workspace.id)}
                        aria-label={"Delete " + workspace.prospect.name}
                      >
                        Delete
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </aside>
      </section>

      <section
        id="outreach-how"
        className={styles.how}
        aria-labelledby="outreach-how-heading"
      >
        <div className={styles.howIntro}>
          <h2 id="outreach-how-heading">How the planner works</h2>
          <p>
            Each stage gives you a checklist and room for notes and sources.
            Save your work as you go, then copy the message or download the full
            plan.
          </p>
        </div>
        <ol className={styles.howList}>
          {stages.map((stage, index) => (
            <li key={stage.id}>
              <span aria-hidden="true">0{index + 1}</span>
              <div>
                <h3>{stage.title}</h3>
                <p>{stage.description}</p>
                <p className={styles.takeaway}>{stage.takeaway}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.audience} aria-labelledby="outreach-audience">
        <h2 id="outreach-audience">Who it’s for</h2>
        <div>
          <p>
            Freelancers, small agencies and consultants who want to understand a
            business before offering a service. Use it for web design, search
            visibility, automation or another service you provide. You review
            and send each message yourself.
          </p>
          <a className={styles.heroLink} href="#outreach-start">
            Start your checklist <span aria-hidden="true">↑</span>
          </a>
        </div>
      </section>
    </div>
  );
}
