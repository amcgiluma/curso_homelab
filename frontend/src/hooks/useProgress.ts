import { useCallback, useSyncExternalStore } from "react";

const STORAGE_KEY = "curso-homelab:progress";
const CHECKLIST_STORAGE_KEY = "curso-homelab:checklists";

type ProgressMap = Record<string, boolean>;
type ChecklistMap = Record<string, boolean>;

function readStorage<T>(key: string): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : ({} as T);
  } catch {
    return {} as T;
  }
}

const listeners = new Set<() => void>();
let cache: ProgressMap = readStorage<ProgressMap>(STORAGE_KEY);
let checklistCache: ChecklistMap =
  readStorage<ChecklistMap>(CHECKLIST_STORAGE_KEY);

function emit() {
  cache = readStorage<ProgressMap>(STORAGE_KEY);
  checklistCache = readStorage<ChecklistMap>(CHECKLIST_STORAGE_KEY);
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", emit);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", emit);
  };
}

function getSnapshot(): ProgressMap {
  return cache;
}

function getChecklistSnapshot(): ChecklistMap {
  return checklistCache;
}

function lessonKey(moduleSlug: string, lessonSlug: string): string {
  return `${moduleSlug}/${lessonSlug}`;
}

function checklistKey(
  moduleSlug: string,
  lessonSlug: string,
  itemId: string
): string {
  return `${lessonKey(moduleSlug, lessonSlug)}#${itemId}`;
}

export function useProgress() {
  const progress = useSyncExternalStore(subscribe, getSnapshot);
  const checklists = useSyncExternalStore(subscribe, getChecklistSnapshot);

  const isDone = useCallback(
    (moduleSlug: string, lessonSlug: string) =>
      Boolean(progress[lessonKey(moduleSlug, lessonSlug)]),
    [progress]
  );

  const toggle = useCallback((moduleSlug: string, lessonSlug: string) => {
    const next = readStorage<ProgressMap>(STORAGE_KEY);
    const key = lessonKey(moduleSlug, lessonSlug);
    if (next[key]) {
      delete next[key];
    } else {
      next[key] = true;
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    emit();
  }, []);

  const setDone = useCallback(
    (moduleSlug: string, lessonSlug: string, done: boolean) => {
      const next = readStorage<ProgressMap>(STORAGE_KEY);
      const key = lessonKey(moduleSlug, lessonSlug);
      if (done) {
        next[key] = true;
      } else {
        delete next[key];
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      emit();
    },
    []
  );

  const isChecklistDone = useCallback(
    (moduleSlug: string, lessonSlug: string, itemId: string) =>
      Boolean(checklists[checklistKey(moduleSlug, lessonSlug, itemId)]),
    [checklists]
  );

  const toggleChecklist = useCallback(
    (moduleSlug: string, lessonSlug: string, itemId: string) => {
      const next = readStorage<ChecklistMap>(CHECKLIST_STORAGE_KEY);
      const key = checklistKey(moduleSlug, lessonSlug, itemId);
      if (next[key]) {
        delete next[key];
      } else {
        next[key] = true;
      }
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(next));
      emit();
    },
    []
  );

  return {
    progress,
    checklists,
    isDone,
    toggle,
    setDone,
    isChecklistDone,
    toggleChecklist,
  };
}
