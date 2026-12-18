"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./ArticleCodeBlock.module.css";

// Header/copy pattern reference: https://21st.dev/@kvnkld/components/code-block

type ArticleCodeBlockProps = {
  id: string;
  title: string;
  code: string;
  caption?: string;
};

export function ArticleCodeBlock({
  id,
  title,
  code,
  caption,
}: ArticleCodeBlockProps) {
  const textRef = useRef<HTMLPreElement>(null);
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState<"idle" | "copied" | "selected">("idle");

  useEffect(() => setReady(true), []);
  useEffect(() => {
    if (status !== "copied") return;
    const timer = window.setTimeout(() => setStatus("idle"), 3000);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function copyText() {
    try {
      await navigator.clipboard.writeText(code);
      setStatus("copied");
    } catch {
      const text = textRef.current;
      if (!text) return;
      text.focus({ preventScroll: true });
      const range = document.createRange();
      range.selectNodeContents(text);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      setStatus("selected");
    }
  }

  return (
    <figure className={styles.block} id={id}>
      <div className={styles.header}>
        <span className={styles.title} id={`${id}-title`}>
          {title}
        </span>
        <button
          type="button"
          className={styles.copy}
          onClick={copyText}
          disabled={!ready}
          aria-label={`Copy ${title}`}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {status === "copied" ? (
              <path d="m5 12 4 4L19 6" />
            ) : (
              <>
                <rect x="8" y="8" width="12" height="12" rx="2" />
                <path d="M16 4H6a2 2 0 0 0-2 2v10" />
              </>
            )}
          </svg>
          {status === "copied" ? "Copied" : "Copy"}
        </button>
      </div>
      <pre
        ref={textRef}
        className={styles.text}
        tabIndex={0}
        role="region"
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-help`}
        data-lenis-prevent
      >
        <code>{code}</code>
      </pre>
      <figcaption className={styles.caption}>
        <span id={`${id}-help`}>
          {caption ?? "Scroll inside the box. Copy takes the complete text."}
        </span>
        <span className={styles.status} role="status" aria-live="polite">
          {status === "copied"
            ? "Complete text copied."
            : status === "selected"
              ? "Text selected. Press Ctrl+C or Cmd+C, or use your device’s Copy command."
              : ""}
        </span>
      </figcaption>
    </figure>
  );
}
