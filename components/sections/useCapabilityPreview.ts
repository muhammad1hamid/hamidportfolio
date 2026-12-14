"use client";

import { useEffect, useRef, type RefObject } from "react";
import {
  capabilityPreviewBounds,
  capabilityPreviewTarget,
  clamp,
  type PreviewBounds,
} from "./capability-preview-geometry";

export type PreviewSource = "pointer" | "keyboard";
export type PreviewControls = {
  move: (id: string, x: number, y: number) => void;
  focus: (id: string) => void;
  leave: () => void;
  dismiss: () => void;
  touch: (id: string) => void;
};

export function useCapabilityPreview({
  stage,
  preview,
  enabled,
  onActivate,
  onMode,
}: {
  stage: RefObject<HTMLDivElement | null>;
  preview: RefObject<HTMLDivElement | null>;
  enabled: boolean;
  onActivate: (id: string | null, source?: PreviewSource) => void;
  onMode: (mode: "inline" | "floating") => void;
}) {
  const controls = useRef<PreviewControls | null>(null);
  useEffect(() => {
    const root = stage.current,
      host = preview.current;
    if (!enabled || !root || !host) return;
    const fine = matchMedia(
      "(min-width: 960px) and (min-height: 560px) and (hover: hover) and (pointer: fine)",
    );
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let mode: "inline" | "floating" = "inline";
    let active: { id: string; source: PreviewSource } | null = null;
    let bounds: PreviewBounds | null = null;
    let size = { width: 440, height: 330 };
    let pointer: { x: number; y: number } | undefined;
    let current = { x: 0, y: 0 },
      target = { x: 0, y: 0 };
    let frame = 0,
      measureFrame = 0,
      touchFrame = 0,
      lastFrame = 0;
    let intent: ReturnType<typeof setTimeout> | undefined;
    let pendingId: string | undefined;
    let placed = false,
      disposed = false;
    const clearIntent = () => {
      clearTimeout(intent);
      intent = undefined;
      pendingId = undefined;
    };
    const hide = () => {
      clearIntent();
      active = null;
      pointer = undefined;
      placed = false;
      host.dataset.visible = "false";
      cancelAnimationFrame(frame);
      frame = 0;
      lastFrame = 0;
      onActivate(null);
    };
    const setMode = (next: typeof mode) => {
      if (mode === next && root.dataset.mode === next) return;
      hide();
      mode = next;
      root.dataset.mode = next;
      host.dataset.mode = next;
      onMode(next);
      if (next === "floating")
        root
          .querySelectorAll<HTMLDetailsElement>("details[open]")
          .forEach((d) => (d.open = false));
    };
    const measure = () => {
      if (mode !== "floating" || !active) return;
      const width = Math.min(440, innerWidth - 36);
      host.style.width = width + "px";
      size = { width, height: host.getBoundingClientRect().height };
      const navigation = document.querySelector(".navigation");
      bounds = capabilityPreviewBounds({
        width,
        height: size.height,
        viewportWidth: innerWidth,
        viewportHeight: innerHeight,
        viewportTop: Math.max(
          18,
          (navigation?.getBoundingClientRect().bottom ?? 76) + 12,
        ),
      });
    };
    const paint = (time: number) => {
      frame = 0;
      if (!active || !bounds || document.hidden) return;
      const delta = Math.min(48, lastFrame ? time - lastFrame : 16.67);
      const damping = 1 - Math.exp(-delta / 95);
      lastFrame = time;
      current.x = clamp(
        current.x + (target.x - current.x) * damping,
        bounds.minX,
        bounds.maxX,
      );
      current.y = clamp(
        current.y + (target.y - current.y) * damping,
        bounds.minY,
        bounds.maxY,
      );
      host.style.transform = `translate3d(${current.x.toFixed(2)}px, ${current.y.toFixed(2)}px, 0)`;
      if (Math.abs(target.x - current.x) + Math.abs(target.y - current.y) > 0.2)
        frame = requestAnimationFrame(paint);
      else lastFrame = 0;
    };
    const position = () => {
      if (!active || !bounds) {
        host.dataset.visible = "false";
        return;
      }
      target = capabilityPreviewTarget(
        bounds,
        size,
        active.source === "pointer" && !motion.matches ? pointer : undefined,
      );
      if (!placed || motion.matches || active.source === "keyboard") {
        current = target;
        host.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`;
        placed = true;
      } else if (!frame) frame = requestAnimationFrame(paint);
      host.dataset.visible = "true";
    };
    const activate = (id: string, source: PreviewSource) => {
      const changed = active?.id !== id || active?.source !== source;
      active = { id, source };
      if (changed) {
        onActivate(id, source);
        measure();
      }
      position();
    };
    const focusedId = () => {
      const link = document.activeElement;
      return link instanceof HTMLElement &&
        link.matches("[data-preview-link]:focus-visible") &&
        root.contains(link)
        ? link.dataset.capability
        : undefined;
    };
    const sync = () => {
      measureFrame = 0;
      if (!active) return;
      clearIntent();
      if (active.source === "pointer" && pointer) {
        const row = document
          .elementFromPoint(pointer.x, pointer.y)
          ?.closest<HTMLElement>("[data-capability-row]");
        if (!row || !root.contains(row)) {
          hide();
          return;
        }
        activate(row.dataset.capabilityRow!, "pointer");
      }
      measure();
      position();
    };
    const schedule = () => {
      if (!measureFrame) measureFrame = requestAnimationFrame(sync);
    };
    const updateMode = () => {
      setMode(fine.matches ? "floating" : "inline");
      schedule();
    };
    const resize = new ResizeObserver(schedule);
    resize.observe(root);
    resize.observe(host);
    const visibility = new IntersectionObserver((entries) => {
      if (!entries[entries.length - 1].isIntersecting) hide();
      else schedule();
    });
    visibility.observe(root);
    const hideWhenHidden = () => {
      if (document.hidden) hide();
    };
    controls.current = {
      move(id, x, y) {
        if (!fine.matches) return;
        setMode("floating");
        pointer = { x, y };
        if (!active || active.source !== "pointer" || active.id === id) {
          clearIntent();
          activate(id, "pointer");
        } else {
          position();
          if (pendingId !== id) {
            clearIntent();
            pendingId = id;
            intent = setTimeout(() => {
              pendingId = undefined;
              if (!disposed && mode === "floating" && pointer)
                activate(id, "pointer");
            }, 48);
          }
        }
      },
      focus(id) {
        clearIntent();
        if (mode === "floating") activate(id, "keyboard");
      },
      leave() {
        clearIntent();
        const id = focusedId();
        if (id) activate(id, "keyboard");
        else hide();
      },
      dismiss: hide,
      touch(id) {
        setMode("inline");
        cancelAnimationFrame(touchFrame);
        touchFrame = requestAnimationFrame(() => {
          if (disposed) return;
          const details = root.querySelector<HTMLDetailsElement>(
            `[data-capability-row="${id}"] details`,
          );
          if (details) {
            details.open = true;
            details.querySelector("summary")?.focus({ preventScroll: true });
          }
        });
      },
    };
    updateMode();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", updateMode);
    window.addEventListener("blur", hide);
    document.addEventListener("visibilitychange", hideWhenHidden);
    fine.addEventListener("change", updateMode);
    motion.addEventListener("change", schedule);
    return () => {
      disposed = true;
      controls.current = null;
      clearIntent();
      cancelAnimationFrame(frame);
      cancelAnimationFrame(measureFrame);
      cancelAnimationFrame(touchFrame);
      resize.disconnect();
      visibility.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", updateMode);
      window.removeEventListener("blur", hide);
      document.removeEventListener("visibilitychange", hideWhenHidden);
      fine.removeEventListener("change", updateMode);
      motion.removeEventListener("change", schedule);
    };
  }, [stage, preview, enabled, onActivate, onMode]);
  return controls;
}
