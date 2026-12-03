export type Pt = [number, number];

/** SVG `points` attribute from a list of vertices. */
export const pts = (list: Pt[]): string => list.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' ');

/** Regular hexagon vertices: pointy-top by default, flat-top when `flat`. */
export function hexPoints(cx: number, cy: number, r: number, flat = false): string {
  return pts(
    Array.from({ length: 6 }, (_, i): Pt => {
      const a = (Math.PI / 180) * (60 * i - (flat ? 0 : 90));
      return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    }),
  );
}

/** Deterministic pseudo-random number in [0, 1) for a grid cell, so art never changes between renders. */
export function rand(i: number, j: number, seed = 0): number {
  const s = Math.sin(i * 127.1 + j * 311.7 + seed * 74.7) * 43758.5453;
  return s - Math.floor(s);
}

export const clamp = (n: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, n));
