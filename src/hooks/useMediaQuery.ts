import { useSyncExternalStore } from 'react';

/**
 * Subscribes to a CSS media query. Read synchronously on the first render (no flash of the wrong
 * layout). Where `matchMedia` is unavailable (old test environments) it returns `fallback`.
 */
export function useMediaQuery(query: string, fallback = true): boolean {
  const subscribe = (onChange: () => void) => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return () => {};
    const mql = window.matchMedia(query);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  };
  const getSnapshot = () =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function' ? window.matchMedia(query).matches : fallback;
  return useSyncExternalStore(subscribe, getSnapshot, () => fallback);
}
