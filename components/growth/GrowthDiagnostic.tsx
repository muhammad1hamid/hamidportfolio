"use client";

import Link from "next/link";
import { useState } from "react";
import {
  growthDiagnosticContactHref,
  growthDiagnosticOptions,
  growthRecommendation,
  growthWorkstreams,
  type GrowthDiagnosticId,
} from "@/data/growth-engine";
import { trackGoogleEvent } from "@/data/google-analytics";
import { Arrow } from "@/components/ui/Arrow";
import styles from "./GrowthPage.module.css";

export function GrowthDiagnostic() {
  const [selected, setSelected] = useState<GrowthDiagnosticId>("search");
  const [announcement, setAnnouncement] = useState("");
  const item = growthRecommendation(selected);
  return (
    <section
      className={`${styles.container} ${styles.diagnostic}`}
      id="growth-diagnostic"
      aria-labelledby="growth-diagnostic-title"
      data-reveal
    >
      <div>
        <p className={styles.eyebrow}>QUICK DIAGNOSTIC</p>
        <h2 id="growth-diagnostic-title">
          Where is your growth getting <em>stuck?</em>
        </h2>
        <p>
          Choose the issue that feels most relevant to your business right now.
        </p>
      </div>
      <fieldset className={styles.diagnosticChoices}>
        <legend className="sr-only">Choose your visibility challenge</legend>
        {growthDiagnosticOptions.map((option) => (
          <label key={option.id} data-selected={option.id === selected}>
            <input
              type="radio"
              name="growth-diagnostic"
              value={option.id}
              checked={option.id === selected}
              aria-controls="growth-recommendation"
              onChange={() => {
                setSelected(option.id);
                setAnnouncement(
                  `Suggested starting point: ${option.recommendation}. ${option.description}`,
                );
                trackGoogleEvent("growth_engine_diagnostic_select", {
                  issue: option.id,
                });
              }}
            />
            <span>{option.label}</span>
          </label>
        ))}
      </fieldset>
      <div
        className={styles.recommendation}
        id="growth-recommendation"
        role="region"
        aria-label="Suggested starting point"
      >
        <div key={item.id} className={styles.recommendationContent}>
          <p className={styles.recommendationLabel}>Suggested starting point</p>
          <h3>{item.recommendation}</h3>
          <p>{item.description}</p>
          <div className={styles.recommendationLinks}>
            {item.workstreams.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() =>
                  trackGoogleEvent("growth_engine_diagnostic_action", {
                    issue: item.id,
                    destination: id,
                  })
                }
              >
                Explore{" "}
                {
                  growthWorkstreams.find((workstream) => workstream.id === id)
                    ?.title
                }
                <Arrow diagonal />
              </a>
            ))}
          </div>
          <Link
            href={growthDiagnosticContactHref}
            className={styles.textLink}
            data-growth-placement={`diagnostic_${item.id}`}
            data-site-event="growth_cta_click"
          >
            Discuss your growth <Arrow diagonal />
          </Link>
          <p className={styles.contextNote}>
            Opens Contact with Growth selected. Your diagnostic answer is not
            sent; mention this starting point in your note.
          </p>
        </div>
      </div>
      <p
        className="sr-only"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {announcement}
      </p>
      <noscript>
        <style>{`.${styles.diagnosticChoices}, .${styles.recommendation}{display:none}`}</style>
        <p className={styles.noScriptNote}>
          For another starting point, explore the five workstreams above or
          discuss your goals with Hamid. This guide does not perform an SEO
          audit.
        </p>
      </noscript>
    </section>
  );
}
