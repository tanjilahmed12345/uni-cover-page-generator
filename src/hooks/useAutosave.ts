import { useEffect, useRef } from 'react';
import { savePersisted, type PersistedState, type SaveWarning } from '@/lib/persistence';

/**
 * Debounced autosave to localStorage. `onWarning` fires when the warning changes (not on every
 * keystroke), and with `undefined` when it clears.
 */
export function useAutosave(
  state: PersistedState,
  onWarning: (warning: SaveWarning | undefined) => void,
  delay = 500,
) {
  const lastWarning = useRef<SaveWarning | undefined>(undefined);
  const onWarningRef = useRef(onWarning);
  onWarningRef.current = onWarning;

  useEffect(() => {
    const id = window.setTimeout(() => {
      const { warning } = savePersisted(state);
      if (warning !== lastWarning.current) {
        lastWarning.current = warning;
        onWarningRef.current(warning);
      }
    }, delay);
    return () => window.clearTimeout(id);
  }, [state, delay]);
}
