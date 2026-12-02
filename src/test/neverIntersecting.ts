import { afterAll, beforeAll } from 'vitest';

/**
 * Call at the top of a test file: installs an IntersectionObserver that never reports a
 * thumbnail as visible, so gallery tests keep the cheap placeholders instead of rendering every
 * full cover in jsdom (which grows with the registry).
 */
export function neverIntersecting() {
  class NeverIntersecting {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return [];
    }
  }
  const g = globalThis as { IntersectionObserver?: unknown };
  let original: unknown;
  beforeAll(() => {
    original = g.IntersectionObserver;
    g.IntersectionObserver = NeverIntersecting;
  });
  afterAll(() => {
    g.IntersectionObserver = original;
  });
}
