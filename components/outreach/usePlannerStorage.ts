"use client";

import { useEffect, useRef, useState } from "react";
import {
  emptyPlanner,
  readPlanner,
  storageKey,
  type PlannerData,
} from "./planner-state";

export function usePlannerStorage() {
  const [data, setData] = useState(emptyPlanner);
  const [ready, setReady] = useState(false);
  const [saved, setSaved] = useState(true);
  const latest = useRef<PlannerData>(emptyPlanner);
  const memoryOnly = useRef(false);

  useEffect(() => {
    function restore() {
      if (memoryOnly.current) return;
      try {
        const stored = readPlanner(window.localStorage.getItem(storageKey));
        latest.current = stored;
        setData(stored);
      } catch {
        memoryOnly.current = true;
        setSaved(false);
      }
    }
    function onStorage(event: StorageEvent) {
      if (event.key === storageKey || event.key === null) restore();
    }
    restore();
    setReady(true);
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  function update(change: (current: PlannerData) => PlannerData) {
    let current = latest.current;
    try {
      if (!memoryOnly.current)
        current = readPlanner(window.localStorage.getItem(storageKey));
    } catch {
      memoryOnly.current = true;
    }
    const next = change(current);
    latest.current = next;
    setData(next);
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next));
      memoryOnly.current = false;
      setSaved(true);
      return true;
    } catch {
      memoryOnly.current = true;
      setSaved(false);
      return false;
    }
  }

  return { data, ready, saved, update };
}
