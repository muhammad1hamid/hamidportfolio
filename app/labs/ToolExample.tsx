"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import styles from "./Labs.module.css";

type ExampleProps = {
  tool: string;
  title: string;
  intro: string;
  group: string;
  options: { label: string; result: ReactNode }[];
  note: string;
  children: ReactNode;
};

export function ToolExample({
  tool,
  title,
  intro,
  group,
  options,
  note,
  children,
}: ExampleProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [selected, setSelected] = useState(0);

  return (
    <>
      <button
        type="button"
        className={styles.example}
        aria-label={`Try an example of ${tool}`}
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" />
          <path d="m10 8.5 5 3.5-5 3.5z" fill="currentColor" strokeWidth="1" />
        </svg>
        Try an example
      </button>
      <dialog
        className={styles.dialog}
        ref={dialog}
        data-lenis-prevent
        aria-labelledby={titleId}
        onClose={() => setSelected(0)}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const { left, right, top, bottom } =
            event.currentTarget.getBoundingClientRect();
          if (
            event.clientX < left ||
            event.clientX > right ||
            event.clientY < top ||
            event.clientY > bottom
          ) {
            event.currentTarget.close();
          }
        }}
      >
        <button
          type="button"
          className={styles.close}
          aria-label="Close example"
          onClick={() => dialog.current?.close()}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m6 6 12 12M6 18 18 6" />
          </svg>
        </button>
        <span className={styles.identity}>{tool} / Example</span>
        <h3 id={titleId}>{title}</h3>
        <p>{intro}</p>
        <div className={styles.choices} role="group" aria-label={group}>
          {options.map(({ label }, index) => (
            <button
              key={label}
              type="button"
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className={styles.output} role="status" aria-atomic="true">
          {options[selected].result}
        </div>
        <p className={styles.note}>{note}</p>
        {children}
      </dialog>
    </>
  );
}
