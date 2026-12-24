"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { stages } from "@/data/client-outreach";
import { OutreachLanding } from "./OutreachLanding";
import { OutreachWorkspace } from "./OutreachWorkspace";
import { PlannerDialog } from "./PlannerControls";
import { ProspectForm } from "./ProspectForm";
import {
  newWorkspace,
  type PlannerData,
  type Prospect,
  type Workspace,
} from "./planner-state";
import { usePlannerStorage } from "./usePlannerStorage";
import styles from "./OutreachPlanner.module.css";

type Dialog = { action: "edit" | "remove" | "reset"; id: string };

export function OutreachPlanner({ breadcrumbs }: { breadcrumbs: ReactNode }) {
  const { data, ready, saved, update } = usePlannerStorage();
  const [dialog, setDialog] = useState<Dialog | null>(null);
  const [summary, setSummary] = useState(false);
  const [notice, setNotice] = useState("");
  const noticeTimer = useRef<number | null>(null);
  const active = data.workspaces.find(({ id }) => id === data.activeId);
  const target = data.workspaces.find(({ id }) => id === dialog?.id);

  useEffect(
    () => () => {
      if (noticeTimer.current !== null)
        window.clearTimeout(noticeTimer.current);
    },
    [],
  );

  function notify(message: string) {
    if (noticeTimer.current !== null) window.clearTimeout(noticeTimer.current);
    setNotice(message);
    noticeTimer.current = window.setTimeout(() => setNotice(""), 4500);
  }

  function focus(id: string) {
    window.requestAnimationFrame(() => {
      const element = document.getElementById(id);
      element?.focus({ preventScroll: true });
      element?.scrollIntoView({ block: "start", behavior: "instant" });
    });
  }

  function saveWorkspace(
    id: string,
    apply: (workspace: Workspace) => Workspace,
  ) {
    return update((current) => ({
      ...current,
      workspaces: current.workspaces.map((workspace) =>
        workspace.id === id
          ? { ...apply(workspace), updatedAt: new Date().toISOString() }
          : workspace,
      ),
    }));
  }

  function open(id: string) {
    update((current) => ({ ...current, activeId: id }));
    setSummary(false);
    focus("outreach-workspace-title");
  }

  function create(prospect: Prospect) {
    const workspace = newWorkspace(prospect);
    update((current) => ({
      ...current,
      activeId: workspace.id,
      workspaces: [workspace, ...current.workspaces],
    }));
    setSummary(false);
    focus("outreach-workspace-title");
  }

  function leave() {
    update((current) => ({ ...current, activeId: null }));
    setSummary(false);
    focus("outreach-start-heading");
  }

  function replaceActive(apply: (workspace: Workspace) => Workspace) {
    if (active) saveWorkspace(active.id, apply);
  }

  function move(stage: number) {
    if (stage < 0 || stage >= stages.length) return;
    replaceActive((current) => ({ ...current, stage }));
    setSummary(false);
    focus("outreach-stage-title");
  }

  function review() {
    replaceActive((current) => ({
      ...current,
      preparedAt: new Date().toISOString(),
    }));
    setSummary(true);
    focus("outreach-complete-title");
  }

  function confirmRemove(id: string) {
    update((current): PlannerData => ({
      ...current,
      activeId: current.activeId === id ? null : current.activeId,
      workspaces: current.workspaces.filter((workspace) => workspace.id !== id),
    }));
    setDialog(null);
    focus("outreach-start-heading");
    notify("Workspace deleted");
  }

  function confirmReset(id: string) {
    saveWorkspace(id, (current) => newWorkspace(current.prospect, current.id));
    setDialog(null);
    setSummary(false);
    focus("outreach-stage-title");
    notify("Checklist reset");
  }

  return (
    <main id="main" className={styles.page} data-clarity-mask="true">
      {active ? (
        <OutreachWorkspace
          workspace={active}
          change={replaceActive}
          move={move}
          saved={saved}
          save={() =>
            notify(
              saveWorkspace(active.id, (current) => current)
                ? "Progress saved on this device"
                : "Download your plan to keep a copy",
            )
          }
          leave={leave}
          edit={() => setDialog({ action: "edit", id: active.id })}
          reset={() => setDialog({ action: "reset", id: active.id })}
          summary={summary}
          review={review}
          back={() => {
            setSummary(false);
            focus("outreach-stage-title");
          }}
          notify={notify}
        />
      ) : (
        <OutreachLanding
          breadcrumbs={breadcrumbs}
          ready={ready}
          workspaces={data.workspaces}
          create={create}
          resume={open}
          edit={(id) => setDialog({ action: "edit", id })}
          remove={(id) => setDialog({ action: "remove", id })}
        />
      )}
      {dialog && target && (
        <PlannerDialog
          title={
            dialog.action === "edit"
              ? "Edit prospect"
              : dialog.action === "remove"
                ? "Delete this workspace?"
                : "Reset this checklist?"
          }
          description={
            dialog.action === "remove"
              ? "This permanently deletes the workspace and its notes from this browser."
              : dialog.action === "reset"
                ? "This clears progress, evidence, opportunities, drafts and follow-up dates. Your prospect details stay saved."
                : undefined
          }
          close={() => setDialog(null)}
        >
          {dialog.action === "edit" ? (
            <ProspectForm
              initial={target.prospect}
              label="Save details"
              submit={(prospect) => {
                saveWorkspace(target.id, (current) => ({
                  ...current,
                  prospect,
                }));
                setDialog(null);
                notify("Prospect details updated");
              }}
            />
          ) : (
            <div className={styles.inlineActions}>
              <button
                type="button"
                className={styles.quiet}
                onClick={() => setDialog(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className={styles.danger}
                onClick={() =>
                  dialog.action === "remove"
                    ? confirmRemove(target.id)
                    : confirmReset(target.id)
                }
              >
                {dialog.action === "remove"
                  ? "Delete workspace"
                  : "Reset checklist"}
              </button>
            </div>
          )}
        </PlannerDialog>
      )}
      <div role="status" className={styles.notice}>
        {notice && <span>{notice}</span>}
      </div>
    </main>
  );
}
