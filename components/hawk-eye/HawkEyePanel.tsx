"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  hawkEyeEndpoint,
  hawkEyeHistoryLimit,
  hawkEyeMessageLimit,
  hawkEyePrompts,
} from "@/data/hawk-eye.mjs";
import styles from "./HawkEye.module.css";

type Source = { label: string; href: string };
type Answer = {
  answer: string;
  sources: Source[];
  notice?: "offline" | "busy";
};
type Message = { id: number; question: string; reply?: Answer };

const unavailable: Answer = {
  answer:
    "You can still explore Hamid’s services or contact him about your project.",
  sources: [
    { label: "Explore services", href: "/services/" },
    { label: "Contact Hamid", href: "/contact/" },
  ],
  notice: "offline",
};

function readAnswer(value: Answer): Answer {
  if (typeof value?.answer !== "string" || !Array.isArray(value.sources))
    return unavailable;
  return {
    answer: value.answer,
    sources: value.sources
      .filter(
        ({ href, label }) =>
          typeof label === "string" &&
          typeof href === "string" &&
          /^\/(?!\/)[\w/#-]*$/.test(href),
      )
      .slice(0, 2),
    notice: value.notice,
  };
}

export default function HawkEyePanel({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const panel = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const scroll = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const request = useRef<AbortController | null>(null);
  const nextId = useRef(0);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [waiting, setWaiting] = useState(false);

  useEffect(() => {
    const dialog = panel.current;
    if (!open || !dialog) return;
    if (!dialog.open) dialog.showModal();
    heading.current?.focus({ preventScroll: true });

    const viewport = window.visualViewport;
    if (!viewport) return;
    const fitViewport = () => {
      dialog.style.setProperty(
        "--chat-viewport-height",
        `${viewport.height}px`,
      );
      dialog.style.setProperty(
        "--chat-keyboard-inset",
        `${Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop)}px`,
      );
    };
    fitViewport();
    viewport.addEventListener("resize", fitViewport);
    viewport.addEventListener("scroll", fitViewport);
    return () => {
      viewport.removeEventListener("resize", fitViewport);
      viewport.removeEventListener("scroll", fitViewport);
    };
  }, [open]);

  useEffect(() => {
    if (open && scroll.current)
      scroll.current.scrollTop = scroll.current.scrollHeight;
  }, [messages, waiting, open]);

  useEffect(() => () => request.current?.abort(), []);

  async function send(question: string) {
    const message = question.trim();
    if (!message || message.length > hawkEyeMessageLimit || request.current)
      return;
    const controller = new AbortController();
    request.current = controller;
    const id = nextId.current++;
    const previousQuestion = messages
      .at(-1)
      ?.question.slice(0, hawkEyeHistoryLimit);
    setDraft("");
    setWaiting(true);
    setMessages((items) => [...items.slice(-11), { id, question: message }]);

    const timeout = window.setTimeout(() => controller.abort(), 23_000);
    let reply = unavailable;
    try {
      const response = await fetch(hawkEyeEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, previousQuestion }),
        signal: controller.signal,
      });
      if (response.ok) reply = readAnswer(await response.json());
    } catch {
      // The transcript can still offer the service and contact pages.
    } finally {
      window.clearTimeout(timeout);
      if (request.current === controller) {
        request.current = null;
        setWaiting(false);
        setMessages((items) =>
          items.map((item) => (item.id === id ? { ...item, reply } : item)),
        );
      }
    }
  }

  function reset() {
    request.current?.abort();
    request.current = null;
    setWaiting(false);
    setMessages([]);
    setDraft("");
    input.current?.focus();
  }

  function close() {
    panel.current?.close();
  }

  return (
    <dialog
      id="hawk-eye-panel"
      className={styles.panel}
      ref={panel}
      aria-labelledby="hawk-eye-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
      data-ui
      data-lenis-prevent
      data-clarity-mask="true"
    >
      <div className={styles.frame}>
        <header className={styles.header}>
          <img
            src="/images/hawk-eye/mark.webp"
            alt=""
            width={44}
            height={44}
            draggable={false}
          />
          <div className={styles.identity}>
            <h2 id="hawk-eye-title" ref={heading} tabIndex={-1}>
              Hawk Eye
            </h2>
            <p>Hamid’s AI portfolio guide</p>
          </div>
          {messages.length > 0 && (
            <button
              type="button"
              className={styles.utility}
              onClick={reset}
              aria-label="Start a new conversation"
              title="Start a new conversation"
            >
              <span aria-hidden="true">↺</span>
            </button>
          )}
          <button
            type="button"
            className={styles.utility}
            onClick={close}
            aria-label="Close Hawk Eye"
            title="Close Hawk Eye"
          >
            <span className={styles.closeIcon} aria-hidden="true" />
          </button>
        </header>

        <div className={styles.sheet}>
          <div className={styles.scroller} ref={scroll} data-lenis-prevent>
            {messages.length === 0 && (
              <div className={styles.welcome}>
                <h3>What are you working on?</h3>
                <p>
                  Ask about Hamid’s web development, SEO or automation work.
                </p>
                <ul className={styles.prompts} aria-label="Suggested questions">
                  {hawkEyePrompts.map((prompt) => (
                    <li key={prompt}>
                      <button
                        type="button"
                        onClick={(event) => {
                          if (event.detail === 0) input.current?.focus();
                          void send(prompt);
                        }}
                      >
                        {prompt}
                        <span aria-hidden="true">↗</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div
              role="log"
              aria-label="Hawk Eye conversation"
              aria-live="polite"
            >
              {messages.map(({ id, question, reply }) => (
                <div key={id} className={styles.exchange}>
                  <p className={styles.question} dir="auto">
                    <span className={styles.srOnly}>You. </span>
                    {question}
                  </p>
                  {reply && (
                    <div className={styles.answer}>
                      {reply.notice && (
                        <p className={styles.notice}>
                          {reply.notice === "busy"
                            ? "Live replies are busy. Try again shortly."
                            : "Live replies are temporarily unavailable."}
                        </p>
                      )}
                      <p dir="auto">
                        <span className={styles.srOnly}>Hawk Eye. </span>
                        {reply.answer}
                      </p>
                      {reply.sources.length > 0 && (
                        <ul
                          className={styles.sources}
                          aria-label="Related portfolio pages"
                        >
                          {reply.sources.map(({ href, label }) => (
                            <li key={href}>
                              <Link
                                href={href}
                                prefetch={false}
                                onClick={close}
                              >
                                {label}
                                <span aria-hidden="true">↗</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </div>
              ))}
              {waiting && (
                <p className={styles.waiting}>Finding the right page…</p>
              )}
            </div>
          </div>
          <div className={styles.composer}>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                void send(draft);
              }}
            >
              <label htmlFor="hawk-eye-message" className={styles.srOnly}>
                Your question
              </label>
              <textarea
                id="hawk-eye-message"
                ref={input}
                value={draft}
                rows={1}
                maxLength={hawkEyeMessageLimit}
                placeholder="Ask about Hamid’s work"
                autoComplete="off"
                dir="auto"
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (
                    event.key === "Enter" &&
                    !event.shiftKey &&
                    !event.nativeEvent.isComposing
                  ) {
                    event.preventDefault();
                    void send(draft);
                  }
                }}
              />
              <button
                type="submit"
                className={styles.send}
                aria-label="Send question"
                disabled={!draft.trim() || waiting}
              >
                <span className={styles.sendIcon} aria-hidden="true" />
              </button>
            </form>
            <div className={styles.footer}>
              <Link href="/privacy/#hawk-eye" prefetch={false} onClick={close}>
                Chat privacy
              </Link>
              <Link href="/contact/" prefetch={false} onClick={close}>
                Talk to Hamid <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}
