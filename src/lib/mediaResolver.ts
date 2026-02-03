import { MEDIA_CACHE_KEY } from "./storage";

export type MediaCacheEntry = {
  url: string | null;
  ts: number;
};

const isBrowser = typeof window !== "undefined";
const CACHE_TTL_MS = 1000 * 60 * 60 * 24 * 30;

type WgerExercise = {
  id: number;
  name: string;
};

type WgerExerciseListResponse = {
  results: WgerExercise[];
};

type WgerImage = {
  image: string;
};

type WgerImageListResponse = {
  results: WgerImage[];
};

function getCache(): Record<string, MediaCacheEntry> {
  if (!isBrowser) return {};
  const raw = window.localStorage.getItem(MEDIA_CACHE_KEY);
  if (!raw) return {};
  try {
    return JSON.parse(raw) as Record<string, MediaCacheEntry>;
  } catch {
    return {};
  }
}

function setCache(cache: Record<string, MediaCacheEntry>) {
  if (!isBrowser) return;
  window.localStorage.setItem(MEDIA_CACHE_KEY, JSON.stringify(cache));
}

function isFresh(entry?: MediaCacheEntry) {
  if (!entry) return false;
  return Date.now() - entry.ts < CACHE_TTL_MS;
}

async function fetchWgerExercise(name: string) {
  const encoded = encodeURIComponent(name);
  const base = "https://wger.de/api/v2/exercise/";
  const direct = await fetch(`${base}?language=2&limit=20&name=${encoded}`);
  if (!direct.ok) return null;
  const data = (await direct.json()) as WgerExerciseListResponse;
  if (data.results?.length) {
    return data.results[0];
  }

  const fallback = await fetch(`${base}?language=2&limit=20&search=${encoded}`);
  if (!fallback.ok) return null;
  const fallbackData = (await fallback.json()) as WgerExerciseListResponse;
  return fallbackData.results?.[0] ?? null;
}

async function fetchWgerImage(exerciseId: number) {
  const base = "https://wger.de/api/v2/exerciseimage/?limit=10";
  const primary = await fetch(`${base}&exercise_base=${exerciseId}`);
  if (primary.ok) {
    const data = (await primary.json()) as WgerImageListResponse;
    if (data.results?.length) {
      return data.results[0]?.image ?? null;
    }
  }

  const fallback = await fetch(`${base}&exercise=${exerciseId}`);
  if (!fallback.ok) return null;
  const fallbackData = (await fallback.json()) as WgerImageListResponse;
  return fallbackData.results?.[0]?.image ?? null;
}

export async function resolveExerciseMedia(exerciseName: string) {
  if (!isBrowser) return null;
  const key = exerciseName.toLowerCase().trim();
  const cache = getCache();
  const existing = cache[key];
  if (existing && isFresh(existing)) {
    return existing.url;
  }

  try {
    const exercise = await fetchWgerExercise(exerciseName);
    if (!exercise) {
      cache[key] = { url: null, ts: Date.now() };
      setCache(cache);
      return null;
    }

    const imageUrl = await fetchWgerImage(exercise.id);
    cache[key] = { url: imageUrl, ts: Date.now() };
    setCache(cache);
    return imageUrl;
  } catch {
    return null;
  }
}
