"use client";

import { useState, type FormEvent } from "react";
import { services, type OutreachService } from "@/data/client-outreach";
import { Field } from "./PlannerControls";
import { publicUrl, type Prospect } from "./planner-state";
import styles from "./OutreachPlanner.module.css";

export function ProspectForm({
  initial,
  submit,
  label,
}: {
  initial?: Prospect;
  submit: (data: Prospect) => void;
  label: string;
}) {
  const [service, setService] = useState<OutreachService | "">(
    initial?.service ?? "",
  );
  const [error, setError] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const read = (key: string) => String(form.get(key) ?? "").trim();
    const name = read("name");
    const customService = service === "Other" ? read("custom") : "";
    const website = publicUrl(read("website"));
    const socials = read("socials")
      .split(/\r?\n/)
      .map((line) => publicUrl(line))
      .filter((line) => line !== "");
    if (!name || !service || (service === "Other" && !customService)) {
      setError("Enter a business name and the service you want to offer.");
      return;
    }
    if (website === null || socials.includes(null)) {
      setError(
        "Use a public website address and enter one public social link per line.",
      );
      return;
    }
    setError("");
    submit({
      name,
      service,
      customService,
      website,
      industry: read("industry"),
      market: read("market"),
      socials: socials.join("\n"),
    });
  }

  return (
    <form
      className={styles.prospectForm}
      onSubmit={onSubmit}
      autoComplete="off"
    >
      <div className={styles.formGrid}>
        <Field label="Business name">
          <input
            name="name"
            required
            maxLength={100}
            defaultValue={initial?.name}
            placeholder="e.g. Northline Bike Repair"
          />
        </Field>
        <Field label="Your service">
          <select
            name="service"
            required
            value={service}
            onChange={(event) =>
              setService(event.target.value as OutreachService | "")
            }
          >
            <option value="" disabled>
              Choose a service
            </option>
            {services.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </Field>
      </div>
      {service === "Other" && (
        <Field label="Custom service">
          <input
            name="custom"
            required
            maxLength={100}
            defaultValue={initial?.customService}
            placeholder="e.g. Customer onboarding"
          />
        </Field>
      )}
      <details
        className={styles.optionalFields}
        open={
          initial?.website ||
          initial?.industry ||
          initial?.market ||
          initial?.socials
            ? true
            : undefined
        }
      >
        <summary>
          Business details <span>Optional</span>
        </summary>
        <div className={styles.formGrid}>
          <Field label="Business website">
            <input
              name="website"
              inputMode="url"
              maxLength={400}
              defaultValue={initial?.website}
              placeholder="https://…"
            />
          </Field>
          <Field label="Industry">
            <input
              name="industry"
              maxLength={100}
              defaultValue={initial?.industry}
              placeholder="e.g. Local repair services"
            />
          </Field>
          <Field label="Target market">
            <input
              name="market"
              maxLength={150}
              defaultValue={initial?.market}
              placeholder="e.g. Commuters in Islamabad"
            />
          </Field>
          <Field label="Public social links" hint="One address per line">
            <textarea
              name="socials"
              rows={2}
              maxLength={1800}
              defaultValue={initial?.socials}
              spellCheck={false}
            />
          </Field>
        </div>
      </details>
      {error && (
        <p role="alert" className={styles.error}>
          {error}
        </p>
      )}
      <button className={styles.primary} type="submit">
        {label}
        <span aria-hidden="true">→</span>
      </button>
    </form>
  );
}
