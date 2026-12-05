"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { createProject } from "../project";
import {
  legacyStorageKey,
  parseProject,
  readProject,
  saveProject,
  storageKey,
} from "../persistence/project-storage";
import type { ArchitectProject } from "../types";

export type ProjectUpdate = (
  change: (project: ArchitectProject) => ArchitectProject,
) => void;
export function useProject() {
  const [project, setProject] = useState<ArchitectProject | null>(null);
  const [status, setStatus] = useState("Opening local project…");
  const [storageError, setStorageError] = useState("");
  const [canSave, setCanSave] = useState(true);
  const current = useRef<ArchitectProject | null>(null);
  const cleared = useRef(false);
  current.current = project;
  useEffect(() => {
    let loaded: ReturnType<typeof readProject>;
    try {
      loaded = readProject(window.localStorage);
    } catch {
      loaded = {
        project: null,
        migrated: false,
        error:
          "Browser storage is unavailable. You can still work and download JSON.",
      };
    }
    setProject(loaded.project ?? createProject());
    if (loaded.error) {
      setCanSave(false);
      setStorageError(loaded.error);
      setStatus("Local save needs attention");
    } else
      setStatus(
        loaded.migrated
          ? "Previous local format restored"
          : loaded.project
            ? "Local project restored"
            : "New local project",
      );
  }, []);
  const saveNow = useCallback(() => {
    const value = current.current;
    if (!value) return false;
    try {
      const error = saveProject(window.localStorage, value);
      if (error) throw new Error(error);
      setStatus("Saved in this browser");
      setStorageError("");
      setCanSave(true);
      return true;
    } catch (error) {
      setStorageError(
        error instanceof Error
          ? error.message
          : "Saving failed. Download JSON to keep your work.",
      );
      setStatus("Not saved — download JSON");
      return false;
    }
  }, []);
  useEffect(() => {
    if (!project || !canSave) return;
    setStatus("Unsaved changes");
    const timer = setTimeout(saveNow, 500);
    return () => clearTimeout(timer);
  }, [project, canSave, saveNow]);
  useEffect(() => {
    const flush = () => {
      if (canSave && current.current) saveNow();
    };
    const unload = (event: BeforeUnloadEvent) => {
      if (!canSave || storageError) {
        event.preventDefault();
      } else flush();
    };
    window.addEventListener("pagehide", flush);
    window.addEventListener("beforeunload", unload);
    return () => {
      window.removeEventListener("pagehide", flush);
      window.removeEventListener("beforeunload", unload);
    };
  }, [canSave, storageError, saveNow]);
  const update: ProjectUpdate = useCallback((change) => {
    if (cleared.current) {
      cleared.current = false;
      setCanSave(true);
    }
    setProject((previous) =>
      previous
        ? { ...change(previous), updatedAt: new Date().toISOString() }
        : previous,
    );
  }, []);
  const replace = useCallback((value: ArchitectProject) => {
    const checked = parseProject(JSON.stringify(value));
    setStorageError("");
    setCanSave(true);
    setProject(checked);
  }, []);
  const clear = useCallback(() => {
    try {
      window.localStorage.removeItem(storageKey);
      window.localStorage.removeItem(legacyStorageKey);
      cleared.current = true;
      setStorageError("");
      setCanSave(false);
      setProject(createProject());
      setStatus("Local file cleared; new work is unsaved");
    } catch {
      setStorageError(
        "The browser did not allow clearing storage. Existing data may remain.",
      );
    }
  }, []);
  return {
    project,
    update,
    replace,
    clear,
    status,
    storageError,
    saveNow,
    canSave,
  };
}
