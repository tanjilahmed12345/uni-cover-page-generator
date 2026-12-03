import React from 'react';
import type { LayoutProps, Palette } from '../types';
import { FieldList } from '../shared/fields';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';
import { PAGE_H, PAGE_W } from '../shared/page';
import { mix } from '../shared/color';
import { textStyle, trackingFor } from '../shared/text';

/** Text blocks and doodles shared by the playful layouts. Each layout composes them differently. */

export type Align = 'left' | 'center' | 'right';

/** Glyph width used for the fit estimate; generous so wrapped handwriting titles never overflow. */
export const CW = 0.56;

/** Max logo edge for the playful layouts. */
export const LOGO_MAX = 110;

export const r1 = (n: number): number => Math.round(n * 10) / 10;

/** A paper-ish tint of `c` (t = share of paper). Works on dark palettes too (it then gives a dark tint). */
export const tint = (c: string, p: Palette, t = 0.65): string => mix(c, p.paper, t);

/** Deterministic pseudo-random generator so doodles render identically everywhere. */
export function rng(seed: number): () => number {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** Hand-drawn rectangle: jittered corners, each side bowed. */
export function wobblyRect(x: number, y: number, w: number, h: number, amp: number, seed: number): string {
  const r = rng(seed);
  const j = () => (r() - 0.5) * 2 * amp;
  const pts: Array<[number, number]> = [
    [x + j(), y + j()],
    [x + w + j(), y + j()],
    [x + w + j(), y + h + j()],
    [x + j(), y + h + j()],
  ];
  let d = `M${r1(pts[0][0])} ${r1(pts[0][1])}`;
  for (let i = 0; i < 4; i += 1) {
    const a = pts[i];
    const b = pts[(i + 1) % 4];
    d += ` Q${r1((a[0] + b[0]) / 2 + j())} ${r1((a[1] + b[1]) / 2 + j())} ${r1(b[0])} ${r1(b[1])}`;
  }
  return `${d} Z`;
}

/** Horizontal wave line from x1 to x2 at height y. */
export function squiggle(x1: number, x2: number, y: number, amp = 4, wave = 14): string {
  let d = `M${r1(x1)} ${r1(y)}`;
  let up = 1;
  for (let x = x1; x < x2 - 0.1; x += wave) {
    const nx = Math.min(x + wave, x2);
    d += ` Q${r1((x + nx) / 2)} ${r1(y + up * amp * 2)} ${r1(nx)} ${r1(y)}`;
    up = -up;
  }
  return d;
}

/** Vertical wave line from y1 to y2 at x. */
export function vSquiggle(x: number, y1: number, y2: number, amp = 4, wave = 14): string {
  let d = `M${r1(x)} ${r1(y1)}`;
  let side = 1;
  for (let y = y1; y < y2 - 0.1; y += wave) {
    const ny = Math.min(y + wave, y2);
    d += ` Q${r1(x + side * amp * 2)} ${r1((y + ny) / 2)} ${r1(x)} ${r1(ny)}`;
    side = -side;
  }
  return d;
}

/** Wrapper for purely decorative layers (may bleed, ignored by the overflow checker). */
export const Decor: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div
    aria-hidden="true"
    data-allow-overflow
    style={{ position: 'absolute', top: 0, left: 0, width: PAGE_W, height: PAGE_H, overflow: 'hidden', pointerEvents: 'none', ...style }}
  >
    {children}
  </div>
);

/** Full-page SVG inside `Decor`. */
export const Art: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <Decor style={style}>
    <svg width={PAGE_W} height={PAGE_H} viewBox={`0 0 ${PAGE_W} ${PAGE_H}`} style={{ display: 'block' }}>
      {children}
    </svg>
  </Decor>
);

/** Small decorative SVG placed inside a positioned parent. */
export const Spot: React.FC<{ style: React.CSSProperties; w: number; h: number; children: React.ReactNode }> = ({ style, w, h, children }) => (
  <svg aria-hidden="true" data-allow-overflow width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: 'absolute', pointerEvents: 'none', overflow: 'visible', ...style }}>
    {children}
  </svg>
);

/* ---------- doodles (all drawn around 0,0; place with x, y, s, rot) ---------- */

interface DoodleProps {
  x: number;
  y: number;
  s?: number;
  rot?: number;
  c1: string;
  c2?: string;
  w?: number;
}

const place = ({ x, y, s = 1, rot = 0 }: DoodleProps) => `translate(${x} ${y}) rotate(${rot}) scale(${s})`;

const starPts = (R: number, r: number, n = 5): string =>
  Array.from({ length: n * 2 }, (_, i) => {
    const rad = i % 2 === 0 ? R : r;
    const a = (Math.PI / n) * i - Math.PI / 2;
    return `${r1(rad * Math.cos(a))},${r1(rad * Math.sin(a))}`;
  }).join(' ');

export const DStar: React.FC<DoodleProps> = (d) => (
  <polygon transform={place(d)} points={starPts(16, 7)} fill={d.c1} stroke={d.c2 ?? d.c1} strokeWidth={d.w ?? 3} strokeLinejoin="round" />
);

export const DSpark: React.FC<DoodleProps> = (d) => (
  <path transform={place(d)} d="M0 -14 Q2 -2 14 0 Q2 2 0 14 Q-2 2 -14 0 Q-2 -2 0 -14 Z" fill={d.c1} stroke={d.c2 ?? d.c1} strokeWidth={d.w ?? 2} strokeLinejoin="round" />
);

export const DHeart: React.FC<DoodleProps> = (d) => (
  <path transform={place(d)} d="M0 14 C-22 -2 -14 -22 0 -9 C14 -22 22 -2 0 14 Z" fill={d.c1} stroke={d.c2 ?? d.c1} strokeWidth={d.w ?? 3} strokeLinejoin="round" />
);

export const DSpiral: React.FC<DoodleProps> = (d) => {
  let path = 'M0 0';
  for (let t = 0.3; t <= 4.4 * Math.PI; t += 0.3) path += ` L${r1(2.1 * t * Math.cos(t))} ${r1(2.1 * t * Math.sin(t))}`;
  return <path transform={place(d)} d={path} fill="none" stroke={d.c1} strokeWidth={d.w ?? 3} strokeLinecap="round" strokeLinejoin="round" />;
};

export const DSun: React.FC<DoodleProps> = (d) => (
  <g transform={place(d)} stroke={d.c2 ?? d.c1} strokeWidth={d.w ?? 3.5} strokeLinecap="round">
    <circle r={13} fill={d.c1} />
    {Array.from({ length: 10 }, (_, i) => {
      const a = (Math.PI / 5) * i;
      return <line key={i} x1={r1(21 * Math.cos(a))} y1={r1(21 * Math.sin(a))} x2={r1((i % 2 ? 28 : 33) * Math.cos(a))} y2={r1((i % 2 ? 28 : 33) * Math.sin(a))} />;
    })}
  </g>
);

export const DCloud: React.FC<DoodleProps> = (d) => (
  <path transform={place(d)} d="M-26 10 Q-38 10 -37 -1 Q-36 -11 -24 -10 Q-22 -26 -6 -24 Q6 -34 18 -22 Q34 -22 34 -6 Q42 -2 38 6 Q36 12 28 10 Z" fill={d.c1} stroke={d.c2 ?? d.c1} strokeWidth={d.w ?? 3} strokeLinejoin="round" />
);

export const DFlower: React.FC<DoodleProps> = (d) => (
  <g transform={place(d)} stroke={d.c2 ?? d.c1} strokeWidth={d.w ?? 2.5}>
    {Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 3) * i;
      return <circle key={i} cx={r1(11 * Math.cos(a))} cy={r1(11 * Math.sin(a))} r={8} fill={d.c1} />;
    })}
    <circle r={6.5} fill={d.c2 ?? d.c1} />
  </g>
);

export const DArrow: React.FC<DoodleProps> = (d) => (
  <path transform={place(d)} d="M-30 10 Q-12 -22 20 -8 M8 -22 L22 -8 L6 2" fill="none" stroke={d.c1} strokeWidth={d.w ?? 3.5} strokeLinecap="round" strokeLinejoin="round" />
);

export const DSquig: React.FC<DoodleProps> = (d) => (
  <path transform={place(d)} d={squiggle(-30, 30, 0, 5, 12)} fill="none" stroke={d.c1} strokeWidth={d.w ?? 3.5} strokeLinecap="round" />
);

/** A pencil lying along +x (eraser end at the left). c1 = body, c2 = outline. */
export const DPencil: React.FC<DoodleProps> = (d) => (
  <g transform={place(d)} stroke={d.c2 ?? d.c1} strokeWidth={d.w ?? 3} strokeLinejoin="round">
    <rect x={-62} y={-10} width={100} height={20} fill={d.c1} />
    <rect x={-78} y={-10} width={16} height={20} rx={5} fill={d.c2 ?? d.c1} />
    <path d="M38 -10 L68 0 L38 10 Z" fill="none" />
    <line x1={-62} y1={-10} x2={-62} y2={10} />
    <line x1={-62} y1={-3} x2={38} y2={-3} strokeWidth={1.5} />
  </g>
);

/** An original friendly blob creature (round body, two eyes, smile, antennae, stubby feet). */
export const DBlobby: React.FC<DoodleProps & { ink: string; body: string }> = (d) => (
  <g transform={place(d)} stroke={d.ink} strokeWidth={d.w ?? 3.5} strokeLinecap="round" strokeLinejoin="round">
    <path d="M-12 -34 Q-18 -52 -26 -50 M12 -34 Q18 -52 26 -50" fill="none" />
    <circle cx={-26} cy={-50} r={4} fill={d.c1} />
    <circle cx={26} cy={-50} r={4} fill={d.c1} />
    <path d="M-38 24 Q-46 -30 0 -36 Q46 -30 38 24 Q36 34 24 34 L-24 34 Q-36 34 -38 24 Z" fill={d.body} />
    <circle cx={-14} cy={-6} r={5} fill={d.ink} stroke="none" />
    <circle cx={14} cy={-6} r={5} fill={d.ink} stroke="none" />
    <path d="M-12 10 Q0 22 12 10" fill="none" />
    <path d="M-22 34 L-22 42 M22 34 L22 42" fill="none" />
  </g>
);

/* ---------- text blocks ---------- */

interface UniProps {
  p: LayoutProps;
  width: number;
  size?: number;
  align?: Align;
  color?: string;
  weight?: number;
  maxLines?: number;
  style?: React.CSSProperties;
}

export const UniName: React.FC<UniProps> = ({ p, width, size = 34, align = 'center', color, weight = 700, maxLines = 2, style }) => {
  if (!p.visibility.universityName) return null;
  return (
    <h1
      style={{
        margin: 0,
        textAlign: align,
        color: color ?? p.palette.primary,
        ...textStyle(p.data.universityName, p.overrides.universityName, p.fonts, { size, family: 'heading', weight, width, maxLines, charWidth: CW, lineHeight: 1.55 }),
        lineHeight: 1.55,
        ...style,
      }}
    >
      {p.data.universityName}
    </h1>
  );
};

interface DocProps {
  p: LayoutProps;
  align?: Align;
  size?: number;
  color?: string;
  style?: React.CSSProperties;
}

/** documentType is free text: it wraps, never truncates. Wrapper styling (pill, tape, ...) comes via `style`. */
export const DocType: React.FC<DocProps> = ({ p, align = 'center', size = 20, color, style }) => {
  if (!p.visibility.documentType) return null;
  return (
    <h2
      style={{
        margin: 0,
        textAlign: align,
        fontFamily: p.fonts.heading,
        fontSize: size,
        fontWeight: 700,
        lineHeight: 1.55,
        overflowWrap: 'anywhere',
        color: color ?? p.palette.primary,
        ...trackingFor(p.data.documentType, '0.04em'),
        ...style,
      }}
    >
      {p.data.documentType}
    </h2>
  );
};

interface CourseProps {
  p: LayoutProps;
  align?: Align;
  size?: number;
  color?: string;
  valueColor?: string;
  style?: React.CSSProperties;
}

/** Course Code and Course Title as two independent lines. */
export const Course: React.FC<CourseProps> = ({ p, align = 'center', size = 16, color, valueColor, style }) => {
  const { visibility: v, data, palette } = p;
  if (!v.courseCode && !v.courseTitle) return null;
  const line: React.CSSProperties = { margin: 0, fontSize: size, fontWeight: 600, color: color ?? palette.ink, textAlign: align, overflowWrap: 'anywhere', lineHeight: 1.4 };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 3, ...style }}>
      {v.courseCode && (
        <p style={line}>
          Course Code: <span style={{ color: valueColor ?? palette.primary, fontWeight: 700 }}>{data.courseCode}</span>
        </p>
      )}
      {v.courseTitle && (
        <p style={line}>
          Course Title: <span style={{ color: valueColor ?? palette.primary, fontWeight: 700 }}>{data.courseTitle}</span>
        </p>
      )}
    </div>
  );
};

interface TitleProps {
  p: LayoutProps;
  width: number;
  size?: number;
  align?: Align;
  maxLines?: number;
  maxHeight?: number;
  color?: string;
  weight?: number;
  style?: React.CSSProperties;
}

export const ProjectTitle: React.FC<TitleProps> = ({ p, width, size = 42, align = 'center', maxLines = 5, maxHeight = 220, color, weight = 700, style }) => {
  if (!p.visibility.projectTitle) return null;
  return (
    <h3
      style={{
        margin: 0,
        textAlign: align,
        color: color ?? p.palette.primary,
        ...textStyle(p.data.projectTitle, p.overrides.projectTitle, p.fonts, { size, family: 'heading', weight, width, maxLines, maxHeight, lineHeight: 1.55, charWidth: CW }),
        lineHeight: 1.55,
        ...style,
      }}
    >
      {p.data.projectTitle}
    </h3>
  );
};

export interface PartyColumn {
  key: 'by' | 'to';
  title: string;
  items: ReturnType<typeof buildSubmittedBy>;
}

/** The visible Submitted By / Submitted To groups (empty ones are dropped). */
export const partyColumns = (p: LayoutProps): PartyColumn[] =>
  [
    { key: 'by' as const, title: 'Submitted By', items: buildSubmittedBy(p.data, p.visibility) },
    { key: 'to' as const, title: 'Submitted To', items: buildSubmittedTo(p.data, p.visibility) },
  ].filter((c) => c.items.length > 0);

interface PartyProps {
  p: LayoutProps;
  col: PartyColumn;
  align?: Align;
  nameSize?: number;
  rowSize?: number;
  labelSize?: number;
  titleColor?: string;
  nameColor?: string;
  rowColor?: string;
  titleStyle?: React.CSSProperties;
  /** Hide the "Submitted By" heading (when the layout supplies its own label). */
  noTitle?: boolean;
  style?: React.CSSProperties;
}

/** One party group: handwriting heading, bold body name, clean detail rows. */
export const PartyBlock: React.FC<PartyProps> = ({ p, col, align = 'left', nameSize = 17, rowSize = 14, labelSize = 21, titleColor, nameColor, rowColor, titleStyle, noTitle, style }) => (
  <div style={{ minWidth: 0, textAlign: align, ...style }}>
    {!noTitle && (
      <h4 style={{ margin: '0 0 6px', fontFamily: p.fonts.heading, fontSize: labelSize, fontWeight: 700, lineHeight: 1.55, color: titleColor ?? p.palette.primary, ...titleStyle }}>
        {col.title}
      </h4>
    )}
    <FieldList
      items={col.items}
      gap={3}
      nameStyle={{ fontSize: nameSize, fontWeight: 700, color: nameColor ?? p.palette.ink, lineHeight: 1.3 }}
      rowStyle={{ fontSize: rowSize, color: rowColor ?? p.palette.muted, lineHeight: 1.35 }}
      labelStyle={{ color: nameColor ?? p.palette.ink }}
    />
  </div>
);

interface DateProps {
  p: LayoutProps;
  align?: Align;
  /** Width of the rule when `options.dateBorder` is on. */
  ruleWidth?: number | string;
  valueColor?: string;
  labelColor?: string;
  size?: number;
  style?: React.CSSProperties;
}

export const DateLine: React.FC<DateProps> = ({ p, align = 'center', ruleWidth = 340, valueColor, labelColor, size = 17, style }) => {
  if (!p.visibility.submissionDate) return null;
  const { palette, fonts } = p;
  return (
    <p
      style={{
        margin: 0,
        fontSize: size,
        fontWeight: 700,
        color: valueColor ?? palette.ink,
        textAlign: align,
        overflowWrap: 'anywhere',
        lineHeight: 1.6,
        ...(p.options.dateBorder
          ? {
              borderTop: `2px dashed ${palette.accent}`,
              paddingTop: 10,
              width: ruleWidth,
              maxWidth: '100%',
              boxSizing: 'border-box',
              marginLeft: align === 'left' ? 0 : 'auto',
              marginRight: align === 'right' ? 0 : align === 'center' ? 'auto' : 0,
            }
          : {}),
        ...style,
      }}
    >
      <span style={{ fontFamily: fonts.heading, fontSize: size + 3, color: labelColor ?? palette.primary }}>Submission Date: </span>
      {p.data.submissionDate}
    </p>
  );
};
