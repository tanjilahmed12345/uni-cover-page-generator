/** Geometry helpers for the heritage layouts (all shapes are original, built from simple primitives). */

export const r1 = (n: number): number => Math.round(n * 10) / 10;

/** Diamond (lozenge) outline centred on cx, cy. */
export const diamond = (cx: number, cy: number, w: number, h: number): string =>
  `M${r1(cx)} ${r1(cy - h / 2)}L${r1(cx + w / 2)} ${r1(cy)}L${r1(cx)} ${r1(cy + h / 2)}L${r1(cx - w / 2)} ${r1(cy)}Z`;

/** Pointed petal growing from the origin along -y. */
export const petal = (len: number, wid: number): string =>
  `M0 0C${r1(wid)} ${r1(-len * 0.3)} ${r1(wid * 0.7)} ${r1(-len * 0.78)} 0 ${-len}C${r1(-wid * 0.7)} ${r1(-len * 0.78)} ${r1(-wid)} ${r1(-len * 0.3)} 0 0Z`;
