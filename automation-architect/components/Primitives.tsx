"use client";
import {
  cloneElement,
  isValidElement,
  useEffect,
  useId,
  useRef,
  type ReactElement,
  type ReactNode,
} from "react";
import type { ProjectUpdate } from "../hooks/use-project";
import type { ArchitectProject } from "../types";

export type ModuleProps = {
  project: ArchitectProject;
  update: ProjectUpdate;
  announce: (message: string) => void;
};
const paths: Record<string, string> = {
  restaurant: "M4 3v6m3-6v6m-6-6v6q0 3 3 3v9m12-18v18m0-18q-5 4-5 10h5",
  building: "M3 21V8l9-5 9 5v13H3m5 0v-6h8v6M8 9h1m6 0h1m-8 3h1m6 0h1",
  clinic: "M8 3h8v5h5v8h-5v5H8v-5H3V8h5V3",
  shop: "M3 9l2-6h14l2 6m-18 0v3h18V9M5 12v9h14v-9M9 21v-6h6v6",
  car: "M4 10l2-6h12l2 6M3 10h18v8H3v-8m2 8v3m14-3v3M6 14h2m8 0h2",
  salon:
    "M6 6l12 12M6 18L18 6M6 2a4 4 0 1 0 0 8 4 4 0 0 0 0-8M6 14a4 4 0 1 0 0 8 4 4 0 0 0 0-8",
  agency: "M3 6h18v15H3V6m5 0V3h8v3M3 12h18m-11 0v3h4v-3",
  education: "M2 9l10-6 10 6-10 6L2 9m4 3v6l6 3 6-3v-6m4-3v8",
  hotel: "M3 21V3h18v18M7 7h2m6 0h2M7 11h2m6 0h2m-7 10v-6h4v6",
  briefcase: "M3 7h18v14H3V7m5 0V3h8v4M3 12h18m-11 0v3h4v-3",
  fitness: "M1 9v6m3-9v12m3-6h10m0-6v12m3-9v6",
  custom: "M4 4h6v6H4V4m10 0h6v6h-6V4M4 14h6v6H4v-6m10 0h6v6h-6v-6",
  trigger: "M13 2L4 14h7l-1 8 10-13h-7l0-7",
  spark: "M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2",
  filter: "M3 4h18l-7 8v8l-4-2v-6L3 4",
  form: "M5 3h14v18H5V3m4 5h6m-6 4h6m-6 4h4",
  layers: "M12 2L2 8l10 6 10-6-10-6M2 12l10 6 10-6M2 16l10 6 10-6",
  check: "M4 12l5 5L20 6",
  branch: "M6 3v12q0 5 5 5h7M6 7q0 5 5 5h7m-3-3l3 3-3 3m0 2l3 3-3 3",
  calendar: "M3 5h18v16H3V5m4-3v6m10-6v6M3 10h18m-13 4h2m4 0h2",
  shield: "M12 2l8 4v6q0 7-8 10-8-3-8-10V6l8-4m-4 10l3 3 5-6",
  search: "M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14m5 12l6 6",
  message: "M3 3h18v14H9l-6 4V3",
  database:
    "M3 6a9 3 0 1 0 18 0 9 3 0 1 0-18 0m0 0v12c0 4 18 4 18 0V6M3 12c0 4 18 4 18 0",
  table: "M3 3h18v18H3V3m0 6h18M9 3v18M3 15h18",
  bell: "M6 17V9a6 6 0 0 1 12 0v8l3 2H3l3-2m4 5h4",
  clock: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20m0 4v6l4 3",
  person: "M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8M4 22v-3a8 8 0 0 1 16 0v3",
  alert: "M12 3L2 21h20L12 3m0 6v5m0 3v1",
  stop: "M5 5h14v14H5V5",
  arrow: "M4 12h16m-6-6l6 6-6 6",
  plus: "M12 4v16M4 12h16",
  close: "M5 5l14 14M5 19L19 5",
  download: "M12 3v12m-5-5l5 5 5-5M4 16v5h16v-5",
  menu: "M3 6h18M3 12h18M3 18h18",
};
export function ArchitectIcon({
  name,
  size = 20,
}: {
  name: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name] || paths.custom} />
    </svg>
  );
}
export function Field({
  label,
  help,
  children,
  className = "",
}: {
  label: string;
  help?: string;
  children: ReactNode;
  className?: string;
}) {
  const id = useId();
  const helpId = `${id}-help`;
  const control = isValidElement(children)
    ? cloneElement(
        children as ReactElement<{ id?: string; "aria-describedby"?: string }>,
        { id, ...(help ? { "aria-describedby": helpId } : {}) },
      )
    : children;
  return (
    <div className={`aa-field ${className}`}>
      <label htmlFor={id}>{label}</label>
      {control}
      {help && <small id={helpId}>{help}</small>}
    </div>
  );
}
export function Numeric({
  label,
  value,
  onChange,
  max = 100000,
  min = 0,
  step = "any",
  help,
}: {
  label: string;
  value: number | null;
  onChange: (value: number | null) => void;
  max?: number;
  min?: number;
  step?: string;
  help?: string;
}) {
  const invalid =
    value !== null &&
    (!Number.isFinite(value) ||
      value < min ||
      value > max ||
      (step === "1" && !Number.isInteger(value)));
  const description = invalid
    ? `${label} must be ${step === "1" ? "a whole number " : ""}between ${min} and ${max}. ${help || ""}`
    : help;
  return (
    <Field label={label} help={description}>
      <input
        type="number"
        min={min}
        max={max}
        step={step}
        inputMode="decimal"
        aria-invalid={invalid || undefined}
        value={value ?? ""}
        onChange={(event) => {
          const raw = event.target.value;
          onChange(raw === "" ? null : Number(raw));
        }}
      />
    </Field>
  );
}
export function Notice({
  children,
  kind = "info",
}: {
  children: ReactNode;
  kind?: "info" | "warning" | "error";
}) {
  return <div className={`aa-notice aa-notice-${kind}`}>{children}</div>;
}
export function ConfirmDialog({
  title,
  children,
  onConfirm,
  onClose,
  action = "Continue",
}: {
  title: string;
  children: ReactNode;
  onConfirm: () => void;
  onClose: () => void;
  action?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const dialog = ref.current;
    const prior = document.activeElement as HTMLElement | null;
    dialog?.showModal();
    return () => {
      dialog?.close();
      prior?.focus();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className="aa-dialog"
      aria-labelledby={id}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div>
        <h2 id={id}>{title}</h2>
        {children}
        <div className="aa-actions">
          <button type="button" onClick={onClose} autoFocus>
            Cancel
          </button>
          <button
            type="button"
            className="aa-primary"
            onClick={() => {
              onConfirm();
              onClose();
            }}
          >
            {action}
          </button>
        </div>
      </div>
    </dialog>
  );
}
export function ToggleChoices({
  label,
  options,
  values,
  onChange,
}: {
  label: string;
  options: readonly (readonly [string, string])[];
  values: string[];
  onChange: (value: string[]) => void;
}) {
  return (
    <fieldset className="aa-choices">
      <legend>{label}</legend>
      <div>
        {options.map(([value, name]) => (
          <label key={value} data-checked={values.includes(value)}>
            <input
              type="checkbox"
              checked={values.includes(value)}
              onChange={(e) =>
                onChange(
                  e.target.checked
                    ? [...values, value]
                    : values.filter((v) => v !== value),
                )
              }
            />
            <span>{name}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
