"use client";

import { lazy, Suspense, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { outreachPath } from "@/data/client-outreach";
import styles from "./HawkEye.module.css";

const HawkEyePanel = lazy(() => import("./HawkEyePanel"));

export function HawkEye() {
  const pathname = usePathname();
  if (pathname === outreachPath || pathname + "/" === outreachPath) return null;
  return <HawkEyeWidget />;
}

function HawkEyeWidget() {
  const launcher = useRef<HTMLButtonElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        ref={launcher}
        className={styles.launcher}
        type="button"
        aria-label="Ask Hawk Eye"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={loaded ? "hawk-eye-panel" : undefined}
        onClick={() => {
          setLoaded(true);
          setOpen(true);
        }}
      >
        <img
          src="/images/hawk-eye/mark.webp"
          alt=""
          width={40}
          height={40}
          draggable={false}
        />
        <span>Hawk Eye</span>
      </button>
      {loaded && (
        <Suspense fallback={null}>
          <HawkEyePanel
            open={open}
            onClose={() => {
              setOpen(false);
              launcher.current?.focus({ preventScroll: true });
            }}
          />
        </Suspense>
      )}
    </>
  );
}
