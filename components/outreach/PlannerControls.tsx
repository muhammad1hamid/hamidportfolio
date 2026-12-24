"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import styles from "./OutreachPlanner.module.css";

export function Meter({ value, label }: { value: number; label: string }) {
  return (
    <span
      className={styles.meter}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
    >
      <span style={{ transform: `scaleX(${value / 100})` }} />
    </span>
  );
}

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className={styles.field}>
      <span>{label}</span>
      {children}
      {hint && <small>{hint}</small>}
    </label>
  );
}

export function PlannerDialog({
  title,
  description,
  close,
  children,
}: {
  title: string;
  description?: string;
  close: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();
  useEffect(() => {
    const element = ref.current;
    const opener = document.activeElement;
    if (element && !element.open) element.showModal();
    return () => {
      if (opener instanceof HTMLElement && opener.isConnected)
        opener.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      onClose={close}
      data-lenis-prevent
      onClick={(event) => {
        if (event.currentTarget === event.target) ref.current?.close();
      }}
    >
      <div className={styles.dialogInner}>
        <div className={styles.dialogTitle}>
          <h2 id={titleId}>{title}</h2>
          <button
            type="button"
            className={styles.quiet}
            onClick={() => ref.current?.close()}
            aria-label="Close dialog"
          >
            ×
          </button>
        </div>
        {description && (
          <p id={descriptionId} className={styles.helper}>
            {description}
          </p>
        )}
        {children}
      </div>
    </dialog>
  );
}

export async function copyText(text: string) {
  if (!text.trim()) return false;
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
