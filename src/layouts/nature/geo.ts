/** SVG geometry helpers private to the nature pack. */

/** Seeded PRNG (mulberry32) so previews, thumbnails and exports are identical. */
export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Round to 1 decimal so generated SVG stays compact. */
export const r1 = (n: number): number => Math.round(n * 10) / 10;

export type Pt = [number, number];

/** Straight-edged ridge line closed down to `baseY` (jagged mountains, tree lines). */
export function ridgePath(pts: Pt[], baseY: number): string {
  const first = pts[0];
  const last = pts[pts.length - 1];
  return `M${first[0]} ${baseY} L${pts.map(([x, y]) => `${r1(x)} ${r1(y)}`).join(' L')} L${last[0]} ${baseY} Z`;
}

function segment(p0: Pt, p1: Pt, p2: Pt, p3: Pt, tension: number): string {
  const c1x = p1[0] + ((p2[0] - p0[0]) * tension) / 3;
  const c1y = p1[1] + ((p2[1] - p0[1]) * tension) / 3;
  const c2x = p2[0] - ((p3[0] - p1[0]) * tension) / 3;
  const c2y = p2[1] - ((p3[1] - p1[1]) * tension) / 3;
  return ` C${r1(c1x)} ${r1(c1y)} ${r1(c2x)} ${r1(c2y)} ${r1(p2[0])} ${r1(p2[1])}`;
}

/** Smooth open curve through points (Catmull-Rom converted to cubic Beziers). */
export function smoothOpen(pts: Pt[], tension = 1): string {
  let d = `M${r1(pts[0][0])} ${r1(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i += 1) {
    d += segment(pts[Math.max(0, i - 1)], pts[i], pts[i + 1], pts[Math.min(pts.length - 1, i + 2)], tension);
  }
  return d;
}

/** Smooth closed curve through points. */
export function smoothClosed(pts: Pt[], tension = 1): string {
  const n = pts.length;
  let d = `M${r1(pts[0][0])} ${r1(pts[0][1])}`;
  for (let i = 0; i < n; i += 1) {
    d += segment(pts[(i - 1 + n) % n], pts[i], pts[(i + 1) % n], pts[(i + 2) % n], tension);
  }
  return `${d} Z`;
}

/** Pointed leaf growing upwards from the origin: length `len`, half-width `w`. */
export function leafPath(len: number, w: number): string {
  return `M0 0 C${r1(w * 1.1)} ${r1(-len * 0.25)} ${r1(w * 0.9)} ${r1(-len * 0.72)} 0 ${r1(-len)} C${r1(-w * 0.9)} ${r1(-len * 0.72)} ${r1(-w * 1.1)} ${r1(-len * 0.25)} 0 0 Z`;
}

/** Tiered pine silhouette standing on (x, base): height `h`, widest half-width `w`, short trunk. */
export function pineTree(x: number, base: number, h: number, w: number): string {
  const top = base - h;
  const trunk = Math.max(1.5, w * 0.12);
  const foliageBottom = top + h * 0.9;
  const right: string[] = [];
  const left: string[] = [];
  for (let i = 0; i < 3; i += 1) {
    const y = top + (foliageBottom - top) * ((i + 1) / 3);
    const half = w * (0.5 + i * 0.25);
    const inner = i < 2 ? half * 0.35 : trunk;
    right.push(`${r1(x + half)} ${r1(y)} ${r1(x + inner)} ${r1(y)}`);
    left.unshift(`${r1(x - inner)} ${r1(y)} ${r1(x - half)} ${r1(y)}`);
  }
  return `M${r1(x)} ${r1(top)} L${right.join(' L')} L${r1(x + trunk)} ${r1(base)} L${r1(x - trunk)} ${r1(base)} L${left.join(' L')} Z`;
}

/** Round-tipped petal growing upwards from the origin. */
export function petalPath(len: number, w: number): string {
  return `M0 0 C${r1(w * 1.3)} ${r1(-len * 0.2)} ${r1(w * 1.1)} ${r1(-len)} 0 ${r1(-len)} C${r1(-w * 1.1)} ${r1(-len)} ${r1(-w * 1.3)} ${r1(-len * 0.2)} 0 0 Z`;
}
