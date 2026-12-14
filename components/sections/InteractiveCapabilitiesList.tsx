"use client";

import Link from "next/link";
import { createPortal } from "react-dom";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type SyntheticEvent,
} from "react";
import type { InteractiveCapability } from "@/data/interactive-capabilities";
import { Arrow } from "@/components/ui/Arrow";
import {
  CapabilityPreviewMedia,
  FloatingCapabilityPreview,
} from "./CapabilityPreview";
import {
  useCapabilityPreview,
  type PreviewSource,
} from "./useCapabilityPreview";
import styles from "./InteractiveCapabilities.module.css";

export function InteractiveCapabilitiesList({
  capabilities,
}: {
  capabilities: readonly InteractiveCapability[];
}) {
  const stage = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [enhanced, setEnhanced] = useState(false);
  const [mode, setMode] = useState<"inline" | "floating">("inline");
  const [active, setActive] = useState<{
    id: string;
    source?: PreviewSource;
  } | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);
  const last = useRef(capabilities[0]);
  const touch = useRef(false);
  const onActivate = useCallback(
    (id: string | null, source?: PreviewSource) => {
      setActive((current) =>
        current?.id === id && current?.source === source
          ? current
          : id
            ? { id, source }
            : null,
      );
    },
    [],
  );
  const controls = useCapabilityPreview({
    stage,
    preview,
    enabled: enhanced,
    onActivate,
    onMode: setMode,
  });
  const current = capabilities.find((item) => item.id === active?.id);
  if (current) last.current = current;

  useEffect(() => {
    setEnhanced(true);
    const root = stage.current;
    if (!root || !("IntersectionObserver" in window)) return;
    const prepared: HTMLImageElement[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        for (const capability of capabilities) {
          const media = capability.media;
          const image = new Image();
          image.decoding = "async";
          if (media.type === "image" && media.srcSet) {
            image.sizes =
              "(min-width: 960px) 440px, (min-width: 760px) 600px, 88vw";
            image.srcset = media.srcSet;
          }
          image.src = media.type === "image" ? media.src : media.poster;
          prepared.push(image);
        }
      },
      { rootMargin: "450px" },
    );
    observer.observe(root);
    return () => {
      observer.disconnect();
      prepared.length = 0;
    };
  }, [capabilities]);

  const toggle = (event: SyntheticEvent<HTMLDetailsElement>, id: string) => {
    const node = event.currentTarget;
    if (node.open) {
      stage.current
        ?.querySelectorAll<HTMLDetailsElement>("details[open]")
        .forEach((other) => {
          if (node !== other) other.open = false;
        });
      setExpanded(id);
    } else setExpanded((current) => (current === id ? null : current));
  };
  return (
    <div
      ref={stage}
      className={styles.stage}
      data-interactive-capabilities
      data-mode={mode}
      data-active={active?.id}
      data-preview-source={active?.source}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        const row = (event.target as Element).closest<HTMLElement>(
          "[data-capability-row]",
        );
        if (row?.dataset.capabilityRow)
          controls.current?.move(
            row.dataset.capabilityRow,
            event.clientX,
            event.clientY,
          );
      }}
      onPointerLeave={() => controls.current?.leave()}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          controls.current?.dismiss();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") controls.current?.dismiss();
      }}
    >
      <ol className={styles.list} role="list">
        {capabilities.map((capability, index) => (
          <li
            key={capability.id}
            className={styles.row}
            data-capability-row={capability.id}
            data-selected={
              mode === "floating"
                ? active?.id === capability.id
                : expanded === capability.id
            }
            data-reveal
            data-reveal-delay={String(index * 0.06)}
          >
            <Link
              className={styles.desktopLink}
              href={capability.href}
              aria-describedby={`capability-description-${capability.id}`}
              data-preview-link
              data-capability={capability.id}
              data-site-event="service_pillar_click"
              data-site-pillar={capability.id}
              onFocus={(event) => {
                if (event.currentTarget.matches(":focus-visible"))
                  controls.current?.focus(capability.id);
              }}
              onPointerDown={(event) => {
                touch.current = event.pointerType === "touch";
                if (touch.current) {
                  event.preventDefault();
                  controls.current?.touch(capability.id);
                }
              }}
              onClick={(event) => {
                if (touch.current) {
                  touch.current = false;
                  if (event.detail !== 0) event.preventDefault();
                }
              }}
            >
              <span className={styles.rowName} data-row-name>
                {capability.title}
              </span>
              <span
                className={styles.rowNumber}
                data-row-number
                aria-hidden="true"
              >
                / {capability.index}
              </span>
            </Link>
            <details
              className={styles.details}
              name="capability-previews"
              onToggle={(event) => toggle(event, capability.id)}
              data-expanded={expanded === capability.id}
            >
              <summary
                className={styles.summary}
                aria-expanded={
                  enhanced ? expanded === capability.id : undefined
                }
                aria-controls={`capability-panel-${capability.id}`}
              >
                <span className={styles.rowName}>{capability.title}</span>
                <span className={styles.mobileIndex} aria-hidden="true">
                  / {capability.index}
                  <span className={styles.expandMark}>+</span>
                </span>
              </summary>
              <div
                className={styles.inlinePanel}
                id={`capability-panel-${capability.id}`}
              >
                <div
                  className={styles.inlineMedia}
                  style={{ maxWidth: Math.min(600, capability.media.width) }}
                  data-media-type={capability.media.type}
                >
                  <CapabilityPreviewMedia
                    capability={capability}
                    playing={mode === "inline" && expanded === capability.id}
                    inline
                  />
                  <div className={styles.inlineCopy}>
                    <span className={styles.caption}>Illustrative preview</span>
                    <p id={`capability-description-${capability.id}`}>
                      {capability.description}
                    </p>
                    <Link
                      className={styles.explore}
                      href={capability.href}
                      data-site-event="service_pillar_click"
                      data-site-pillar={capability.id}
                    >
                      Explore {capability.title} <Arrow diagonal />
                    </Link>
                    {capability.media.type === "video" &&
                      capability.media.transcriptHref && (
                        <Link
                          className={styles.explore}
                          href={capability.media.transcriptHref}
                        >
                          Read the video transcript ↗
                        </Link>
                      )}
                  </div>
                </div>
              </div>
            </details>
          </li>
        ))}
      </ol>
      {enhanced &&
        createPortal(
          <div
            ref={preview}
            className={styles.floating}
            data-floating-preview
            data-mode={mode}
            data-visible="false"
            aria-hidden="true"
            inert
          >
            <FloatingCapabilityPreview
              capability={current ?? last.current}
              active={!!active && mode === "floating"}
            />
          </div>,
          document.body,
        )}
    </div>
  );
}
