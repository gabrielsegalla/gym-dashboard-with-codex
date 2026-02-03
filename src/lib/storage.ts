import { useEffect, useMemo, useState } from "react";

export const SETTINGS_KEY = "fitness_settings_v1";
export const COMPLETIONS_KEY = "fitness_completions_v1";
export const MEDIA_CACHE_KEY = "fitness_media_cache_v1";
export const SCHEDULE_ANCHOR_KEY = "fitness_schedule_anchor_v1";

export type Settings = {
  targetWeight: number;
  calorieTarget: number;
  waterMlPerKg: number;
};

export type CompletionMap = Record<string, boolean>;

export const DEFAULT_SETTINGS: Settings = {
  targetWeight: 115,
  calorieTarget: 2800,
  waterMlPerKg: 35,
};

const isBrowser = typeof window !== "undefined";

function formatLocalDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function readStorage<T>(key: string, fallback: T): T {
  if (!isBrowser) {
    return fallback;
  }
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T) {
  if (!isBrowser) return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function useLocalStorageState<T>(key: string, initialValue: T) {
  const initial = useMemo(() => readStorage(key, initialValue), [key, initialValue]);
  const [state, setState] = useState<T>(initial);

  useEffect(() => {
    writeStorage(key, state);
  }, [key, state]);

  useEffect(() => {
    if (!isBrowser) return;
    const onStorage = (event: StorageEvent) => {
      if (event.key === key && event.newValue) {
        setState(JSON.parse(event.newValue) as T);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [key]);

  return [state, setState] as const;
}

export function getOrCreateScheduleAnchor(): string {
  if (!isBrowser) {
    return formatLocalDateKey(new Date());
  }
  const existing = window.localStorage.getItem(SCHEDULE_ANCHOR_KEY);
  if (existing) return existing;

  const now = new Date();
  const anchor = new Date(now.getFullYear(), 0, 1);
  const key = formatLocalDateKey(anchor);
  window.localStorage.setItem(SCHEDULE_ANCHOR_KEY, key);
  return key;
}
