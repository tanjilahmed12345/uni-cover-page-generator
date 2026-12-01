import { useLayoutEffect, useRef, useState } from 'react';

/**
 * Returns a ref for a container and the scale that fits `baseWidth` into the container's width
 * (capped at `maxScale`). Re-measures with a ResizeObserver.
 */
export function useFitScale<T extends HTMLElement>(baseWidth: number, maxScale = Infinity) {
  const ref = useRef<T>(null);
  const [scale, setScale] = useState(0);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const width = el.clientWidth;
      if (width > 0) setScale(Math.min(maxScale, width / baseWidth));
    };
    update();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [baseWidth, maxScale]);

  return { ref, scale };
}
