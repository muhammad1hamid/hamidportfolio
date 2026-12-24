"use client";

import type { OutreachStage, OutreachTask } from "@/data/client-outreach";
import { Field } from "./PlannerControls";
import {
  isTaskDone,
  noteLimit,
  taskEntry,
  type TaskEntry,
  type Workspace,
} from "./planner-state";
import styles from "./OutreachPlanner.module.css";

export function TaskRows({
  stage,
  workspace,
  updateTask,
}: {
  stage: OutreachStage;
  workspace: Workspace;
  updateTask: (id: string, patch: Partial<TaskEntry>) => void;
}) {
  return (
    <ul className={styles.taskList} aria-label={`${stage.title} checklist`}>
      {stage.tasks.map((task, index) => (
        <TaskRow
          key={task.id}
          task={task}
          entry={taskEntry(workspace, task.id)}
          expand={index === 0}
          update={(patch) => updateTask(task.id, patch)}
        />
      ))}
    </ul>
  );
}

function TaskRow({
  task,
  entry,
  update,
  expand,
}: {
  task: OutreachTask;
  entry: TaskEntry;
  update: (patch: Partial<TaskEntry>) => void;
  expand: boolean;
}) {
  const done = isTaskDone(task, entry);
  const skipped = entry.state === "skipped";
  const needsNote = Boolean(task.needsNote && !entry.note.trim());
  const hasNotes = Boolean(entry.note.trim() || entry.source.trim());
  return (
    <li
      className={styles.task}
      data-state={done ? "done" : skipped ? "skipped" : "pending"}
    >
      <div className={styles.taskTop}>
        <label className={styles.taskCheck}>
          <input
            type="checkbox"
            checked={done}
            disabled={needsNote}
            aria-describedby={needsNote ? `${task.id}-needs-note` : undefined}
            onChange={(event) =>
              update({ state: event.target.checked ? "done" : "pending" })
            }
          />
          <span>{task.title}</span>
        </label>
        {task.optional && (
          <button
            type="button"
            className={styles.skip}
            aria-label={`${skipped ? "Restore" : "Skip"} ${task.title}`}
            onClick={() => update({ state: skipped ? "pending" : "skipped" })}
          >
            {skipped ? "Restore" : "Skip"}
          </button>
        )}
      </div>
      <details className={styles.taskDetails} open={expand ? true : undefined}>
        <summary>
          {skipped ? "Skipped" : hasNotes ? "View notes" : "Guidance and notes"}
          <span aria-hidden="true" />
        </summary>
        <div className={styles.taskBody}>
          <p>{task.why}</p>
          <p className={styles.helper}>{task.guidance}</p>
          <Field label={task.label ?? `Notes for ${task.title.toLowerCase()}`}>
            <textarea
              rows={2}
              maxLength={noteLimit}
              value={entry.note}
              onChange={(event) =>
                update({
                  note: event.target.value,
                  ...(task.needsNote && !event.target.value.trim()
                    ? { state: "pending" }
                    : {}),
                })
              }
            />
          </Field>
          {task.evidence && (
            <Field label={`Evidence URL for ${task.title.toLowerCase()}`}>
              <input
                inputMode="url"
                placeholder="https://…"
                maxLength={400}
                value={entry.source}
                onChange={(event) => update({ source: event.target.value })}
              />
            </Field>
          )}
          {needsNote && (
            <p className={styles.helper} id={`${task.id}-needs-note`}>
              Write your answer before checking this task.
            </p>
          )}
        </div>
      </details>
    </li>
  );
}
