import React from 'react';
import type { CoverPageData, VisibilityState } from '@/types/cover-page';
import { contrastRatio } from '@/lib/color';
import type { FontOverride, FontPair, LogoProps, Palette } from '../types';
import { FieldList } from '../shared/fields';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';

/** Helpers private to the creative pack (shape generation, colour mixing, shared small blocks). */

export const PAGE_W = 794;
export const PAGE_H = 1123;

/** Linear mix of two 6-digit hex colours (t = 0 gives `a`, t = 1 gives `b`). Returns hex, never rgba. */
export function mix(a: string, b: string, t: number): string {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const ch = (shift: number) => {
    const ca = (pa >> shift) & 255;
    const cb = (pb >> shift) & 255;
    return Math.round(ca + (cb - ca) * t);
  };
  return `#${((1 << 24) | (ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).slice(1)}`;
}

/** Seeded PRNG (mulberry32) so previews, thumbnails and exports are identical. */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

/** Round to 1 decimal so generated SVG stays compact. */
export const r1 = (n: number) => Math.round(n * 10) / 10;

/** Single-weight display faces (Bebas Neue, Anton) must not be asked for a bold weight. */
export function isDisplayFace(fonts: FontPair): boolean {
  return /Bebas Neue|Anton/.test(fonts.heading.split(',')[0]);
}
export const displayWeight = (fonts: FontPair, bold: number = 700): number => (isDisplayFace(fonts) ? 400 : bold);

/** Font for labels/terminal text: the pair's accent face when it has one, otherwise the heading face. */
export const labelFont = (fonts: FontPair): string => fonts.accent ?? fonts.heading;

/** Derived flags shared by every layout. */
export function layoutBits(v: VisibilityState, logo: LogoProps) {
  return {
    showLogo: v.logo && !!logo.url && !logo.error,
    hasCourse: v.courseCode || v.courseTitle,
  };
}

/** Wrapper for purely decorative SVG layers: ignored by the overflow checker because they may bleed. */
export const Decor: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div
    aria-hidden="true"
    data-allow-overflow
    style={{ position: 'absolute', top: 0, left: 0, width: PAGE_W, height: PAGE_H, overflow: 'hidden', pointerEvents: 'none', ...style }}
  >
    {children}
  </div>
);

interface PartiesProps {
  data: CoverPageData;
  visibility: VisibilityState;
  direction?: 'row' | 'column';
  gap?: number;
  titles?: [string, string];
  titleStyle?: React.CSSProperties;
  nameStyle?: React.CSSProperties;
  rowStyle?: React.CSSProperties;
  labelStyle?: React.CSSProperties;
  itemGap?: number;
  /** Style for each column, given its index and the number of visible columns. */
  columnStyle?: (index: number, count: number) => React.CSSProperties;
  style?: React.CSSProperties;
}

/** Submitted By / Submitted To columns with fully custom styling. Renders nothing when both are empty. */
export const Parties: React.FC<PartiesProps> = ({
  data,
  visibility,
  direction = 'row',
  gap = 24,
  titles = ['Submitted By', 'Submitted To'],
  titleStyle,
  nameStyle,
  rowStyle,
  labelStyle,
  itemGap = 4,
  columnStyle,
  style,
}) => {
  const columns = [
    { title: titles[0], items: buildSubmittedBy(data, visibility) },
    { title: titles[1], items: buildSubmittedTo(data, visibility) },
  ].filter((c) => c.items.length > 0);
  if (columns.length === 0) return null;
  return (
    <div style={{ display: 'flex', flexDirection: direction, gap, textAlign: 'left', ...style }}>
      {columns.map((col, i) => (
        <div key={col.title} style={{ flex: direction === 'row' ? 1 : undefined, minWidth: 0, ...columnStyle?.(i, columns.length) }}>
          <h4 style={{ margin: '0 0 8px', ...titleStyle }}>{col.title}</h4>
          <FieldList items={col.items} gap={itemGap} nameStyle={nameStyle} rowStyle={rowStyle} labelStyle={labelStyle} />
        </div>
      ))}
    </div>
  );
};

/** Text that looks outlined without -webkit-text-stroke or SVG text (both render badly in html2canvas). */
export function outlinedText(fill: string, outline: string, width: number): React.CSSProperties {
  const shadows: string[] = [];
  const steps = 16;
  for (let i = 0; i < steps; i += 1) {
    const a = (i / steps) * Math.PI * 2;
    shadows.push(`${r1(Math.cos(a) * width)}px ${r1(Math.sin(a) * width)}px 0 ${outline}`);
  }
  return { color: fill, textShadow: shadows.join(', ') };
}

const GLYPH_WIDTH: Record<string, number> = {
  Syne: 0.78,
  'Bebas Neue': 0.42,
  Anton: 0.46,
  'JetBrains Mono': 0.62,
  Fraunces: 0.6,
};
const UNCHANGED_BY_CASE = new Set(['Bebas Neue', 'Anton', 'JetBrains Mono']);

/**
 * Average glyph width (fraction of font size) of the heading face, for `textStyle`'s fit estimate.
 * Wide faces such as Syne need a larger value than ordinary sans fonts, otherwise text wraps to more
 * lines than estimated. A user font-family override falls back to generic widths.
 */
export function headCw(fonts: FontPair, override?: FontOverride, upper = false): number {
  if (override && override.family !== 'default') {
    return (override.family === 'mono' ? 0.62 : 0.6) + (upper && override.family !== 'mono' ? 0.1 : 0);
  }
  const family = fonts.heading.split(',')[0].replace(/['"]/g, '').trim();
  const base = GLYPH_WIDTH[family] ?? 0.6;
  return base + (upper && !UNCHANGED_BY_CASE.has(family) ? 0.1 : 0);
}

/** Text colour (ink or paper) that reads better on ; used on accent fills, which are not contrast-checked. */
export function readableOn(bg: string, palette: Palette): string {
  return contrastRatio(palette.ink, bg) >= contrastRatio(palette.paper, bg) ? palette.ink : palette.paper;
}
