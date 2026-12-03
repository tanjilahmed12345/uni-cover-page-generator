import React from 'react';
import { petal, r1 } from './geo';

/** Small SVG motif components for the heritage layouts. */

interface RosetteProps {
  x: number;
  y: number;
  n: number;
  len: number;
  wid: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  rot?: number;
  /** Radius the petals start from. */
  gap?: number;
}

/** Ring of n petals around x, y. */
export const Rosette: React.FC<RosetteProps> = ({ x, y, n, len, wid, fill = 'none', stroke, strokeWidth = 1.5, rot = 0, gap = 0 }) => (
  <g transform={`translate(${r1(x)} ${r1(y)}) rotate(${rot})`}>
    {Array.from({ length: n }, (_, i) => (
      <path key={i} d={petal(len, wid)} transform={`rotate(${r1((360 / n) * i)}) translate(0 ${-gap})`} fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
    ))}
  </g>
);

/** A little embroidered flower made of radial running stitches. */
export const StitchFlower: React.FC<{ x: number; y: number; r: number; a: string; b: string }> = ({ x, y, r, a, b }) => (
  <g transform={`translate(${r1(x)} ${r1(y)})`} strokeLinecap="round" fill="none">
    {Array.from({ length: 8 }, (_, i) => (
      <line key={`o${i}`} x1={0} y1={-r * 0.5} x2={0} y2={-r} stroke={a} strokeWidth={3} transform={`rotate(${i * 45})`} />
    ))}
    {Array.from({ length: 8 }, (_, i) => (
      <line key={`i${i}`} x1={0} y1={-r * 0.22} x2={0} y2={-r * 0.38} stroke={b} strokeWidth={2.4} transform={`rotate(${i * 45 + 22.5})`} />
    ))}
    <circle r={r * 0.1} fill={b} stroke="none" />
  </g>
);
