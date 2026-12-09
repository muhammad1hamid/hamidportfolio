"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { growthWorkstreams, type GrowthWorkstream } from "@/data/growth-engine";
import { trackGoogleEvent } from "@/data/google-analytics";
import { Arrow } from "@/components/ui/Arrow";
import { GrowthArtwork } from "./GrowthArtwork";
import { GrowthCta } from "./GrowthCta";
import styles from "./GrowthPage.module.css";

function GrowthWorkstreamDetails({ item }: { item: GrowthWorkstream }) {
  const [open, setOpen] = useState<boolean>();
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    setOpen(ref.current?.open ?? false);
  }, []);
  return (
    <details
      ref={ref}
      name="growth-workstreams"
      className={styles.workstreamDetails}
      id={`${item.id}-details`}
      onToggle={(event) => {
        const node = event.currentTarget;
        setOpen(node.open);
        if (node.open) {
          node
            .closest("[data-growth-grid]")
            ?.querySelectorAll<HTMLDetailsElement>("details[open]")
            .forEach((other) => {
              if (node !== other) other.open = false;
            });
        }
      }}
    >
      <summary
        className={styles.workstreamAction}
        aria-controls={`${item.id}-scope`}
        aria-expanded={open}
        onClick={() => {
          if (ref.current && !ref.current.open)
            trackGoogleEvent("growth_engine_workstream_expand", {
              workstream: item.id,
            });
        }}
      >
        <span>
          {open ? "Close scope" : "Explore scope"}
          <span className="sr-only"> for {item.title}</span>
        </span>
        <Arrow diagonal />
      </summary>
      <div id={`${item.id}-scope`} className={styles.workstreamScope}>
        <h4>What may be reviewed</h4>
        <ul>
          {item.scope.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <dl>
          <div>
            <dt>Example deliverable</dt>
            <dd>{item.output}</dd>
          </div>
          <div>
            <dt>What helps us start</dt>
            <dd>{item.needs}</dd>
          </div>
          <div>
            <dt>How it connects</dt>
            <dd>{item.fit}</dd>
          </div>
        </dl>
        <GrowthCta placement={`workstream_${item.id}`} inline>
          Discuss this workstream
        </GrowthCta>
      </div>
    </details>
  );
}

export function GrowthWorkstreams() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const reveal = () => {
      let id = "";
      try {
        id = decodeURIComponent(location.hash.slice(1));
      } catch {
        return;
      }
      const item = growthWorkstreams.find(
        (item) => id === `${item.id}-details` || id === `${item.id}-scope`,
      );
      if (!item) return;
      const details = ref.current?.querySelector<HTMLDetailsElement>(
        `#${item.id}-details`,
      );
      if (details) details.open = true;
    };
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, []);
  return (
    <div className={styles.workstreamGrid} data-growth-grid ref={ref}>
      {growthWorkstreams.map((item) => (
        <article
          id={item.id}
          key={item.id}
          className={`${styles.workstream} growth-workstream ${"layout" in item ? styles.wide : ""}`}
          style={{ "--workstream-accent": item.accent } as CSSProperties}
          aria-labelledby={`${item.id}-title`}
          data-reveal
        >
          <div className={styles.workstreamFace}>
            <GrowthArtwork
              name={item.artwork}
              alt={item.alt}
              className={styles.poster}
              sizes={
                "layout" in item
                  ? "(min-width: 1440px) 740px, (min-width: 1000px) 52vw, 92vw"
                  : "(min-width: 1440px) 630px, (min-width: 1000px) 44vw, 92vw"
              }
            />
            <div className={styles.workstreamCopy}>
              <h3 id={`${item.id}-title`}>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </div>
          <GrowthWorkstreamDetails item={item} />
        </article>
      ))}
    </div>
  );
}
