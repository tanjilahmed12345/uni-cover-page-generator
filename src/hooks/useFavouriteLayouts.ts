import { useCallback, useSyncExternalStore } from 'react';

export const FAVOURITES_KEY = 'cover-page-generator:favourite-layouts:v1';

const EMPTY: readonly string[] = Object.freeze([]);
const listeners = new Set<() => void>();
// Used when localStorage is unavailable (privacy mode): favourites then last until the page closes.
let memoryRaw: string | null = null;
// Set once a write fails: from then on the in-memory value is the source of truth, because
// localStorage would return the stale pre-failure value.
let storageFailed = false;
let cache: { raw: string | null; ids: readonly string[] } = { raw: null, ids: EMPTY };

function readRaw(): string | null {
  if (storageFailed) return memoryRaw;
  try {
    return localStorage.getItem(FAVOURITES_KEY);
  } catch {
    return memoryRaw;
  }
}

function parse(raw: string | null): readonly string[] {
  if (!raw) return EMPTY;
  try {
    const value: unknown = JSON.parse(raw);
    if (!Array.isArray(value)) return EMPTY;
    return value.filter((v): v is string => typeof v === 'string');
  } catch {
    return EMPTY;
  }
}

function getSnapshot(): readonly string[] {
  const raw = readRaw();
  if (raw !== cache.raw) cache = { raw, ids: parse(raw) };
  return cache.ids;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Keep several tabs in sync.
  const onStorage = (e: StorageEvent) => {
    if (e.key === FAVOURITES_KEY || e.key === null) listener();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

function write(ids: readonly string[]) {
  const raw = JSON.stringify(ids);
  memoryRaw = raw;
  try {
    localStorage.setItem(FAVOURITES_KEY, raw);
    storageFailed = false;
  } catch {
    // Storage blocked or full: the in-memory copy above now serves this session.
    storageFailed = true;
  }
  listeners.forEach((l) => l());
}

/** Favourite layout ids, shared by every gallery on the page and persisted in localStorage. */
export function useFavouriteLayouts() {
  const ids = useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
  const isFavourite = useCallback((id: string) => ids.includes(id), [ids]);
  const toggleFavourite = useCallback((id: string) => {
    const current = getSnapshot();
    write(current.includes(id) ? current.filter((x) => x !== id) : [...current, id]);
  }, []);
  return { favouriteIds: ids, isFavourite, toggleFavourite };
}
