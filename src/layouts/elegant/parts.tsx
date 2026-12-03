import React from 'react';
import type { LayoutProps } from '../types';
import { FieldList } from '../shared/fields';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';
import type { FieldItem } from '../shared/party';
import { PAGE_H, PAGE_W } from '../shared/page';
import { hasBengali, textStyle, trackingFor } from '../shared/text';

/** Text blocks and small ornaments shared by the elegant layouts. Each layout composes them differently. */

export type Align = 'left' | 'center' | 'right';

/** Glyph width used for the fit estimate; slightly generous so wrapped titles never overflow. */
export const CW = 0.6;

/** Max logo edge for the elegant layouts, so a large user-chosen logo cannot push content off the page. */
export const LOGO_MAX = 120;

/** Rounds to 1 decimal for compact SVG output. */
export const r1 = (n: number): number => Math.round(n * 10) / 10;

/** Small deterministic random generator (seeded), so artwork is identical on every render and export. */
export function rng(seed: number): () => number {
  let s = seed >>> 0 || 1;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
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

export const UniName: React.FC<UniProps> = ({ p, width, size = 34, align = 'center', color, weight = 500, maxLines = 3, style }) => {
  if (!p.visibility.universityName) return null;
  return (
    <h1
      style={{
        margin: 0,
        textAlign: align,
        color: color ?? p.palette.primary,
        ...textStyle(p.data.universityName, p.overrides.universityName, p.fonts, { size, family: 'heading', weight, width, maxLines, charWidth: CW }),
        lineHeight: 1.5,
        ...style,
      }}
    >
      {p.data.universityName}
    </h1>
  );
};

interface DocProps {
  p: LayoutProps;
  variant?: 'plain' | 'rules';
  align?: Align;
  maxWidth?: number;
  color?: string;
  size?: number;
  style?: React.CSSProperties;
}

/** documentType is free text: it wraps, never truncates. Tracked capitals (dropped for Bengali). */
export const DocType: React.FC<DocProps> = ({ p, variant = 'plain', align = 'center', maxWidth, color, size = 14, style }) => {
  if (!p.visibility.documentType) return null;
  const { palette, fonts, data } = p;
  const base: React.CSSProperties = {
    margin: 0,
    textAlign: align,
    fontFamily: fonts.heading,
    fontSize: size,
    fontWeight: 500,
    lineHeight: 1.45,
    overflowWrap: 'anywhere',
    maxWidth,
    color: color ?? palette.primary,
    ...trackingFor(data.documentType, '0.26em', true),
  };
  if (variant === 'rules') {
    return (
      <h2 style={{ ...base, padding: '10px 6px', borderTop: `1px solid ${palette.accent}`, borderBottom: `1px solid ${palette.accent}`, ...style }}>
        {data.documentType}
      </h2>
    );
  }
  return <h2 style={{ ...base, ...style }}>{data.documentType}</h2>;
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
  const line: React.CSSProperties = { margin: 0, fontSize: size, color: color ?? palette.muted, textAlign: align, overflowWrap: 'anywhere', lineHeight: 1.4, fontFamily: p.fonts.body };
  const val: React.CSSProperties = { color: valueColor ?? palette.ink, fontWeight: 600 };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 3, ...style }}>
      {v.courseCode && (
        <p style={line}>
          Course Code: <span style={val}>{data.courseCode}</span>
        </p>
      )}
      {v.courseTitle && (
        <p style={line}>
          Course Title: <span style={val}>{data.courseTitle}</span>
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

export const ProjectTitle: React.FC<TitleProps> = ({ p, width, size = 32, align = 'center', maxLines = 5, maxHeight = 200, color, weight = 500, style }) => {
  if (!p.visibility.projectTitle) return null;
  return (
    <h3
      style={{
        margin: 0,
        textAlign: align,
        color: color ?? p.palette.ink,
        ...textStyle(p.data.projectTitle, p.overrides.projectTitle, p.fonts, { size, family: 'heading', weight, width, maxLines, maxHeight, lineHeight: 1.5, charWidth: CW }),
        lineHeight: 1.5,
        ...style,
      }}
    >
      {p.data.projectTitle}
    </h3>
  );
};

export interface PartyCol {
  title: string;
  items: FieldItem[];
}

/** The visible Submitted By / Submitted To columns (empty ones are dropped). */
export const partyCols = (p: LayoutProps): PartyCol[] =>
  [
    { title: 'Submitted By', items: buildSubmittedBy(p.data, p.visibility) },
    { title: 'Submitted To', items: buildSubmittedTo(p.data, p.visibility) },
  ].filter((c) => c.items.length > 0);

interface BlockProps {
  p: LayoutProps;
  col: PartyCol;
  align?: Align;
  nameSize?: number;
  rowSize?: number;
  titleColor?: string;
  nameColor?: string;
  rowColor?: string;
  labelColor?: string;
  /** Hide the "Submitted By" heading (for layouts that supply their own label). */
  noTitle?: boolean;
  style?: React.CSSProperties;
}

/** One party column: tracked small-caps heading plus its rows. */
export const PartyBlock: React.FC<BlockProps> = ({ p, col, align = 'left', nameSize = 18, rowSize = 14, titleColor, nameColor, rowColor, labelColor, noTitle, style }) => {
  const { palette, fonts } = p;
  return (
    <div style={{ minWidth: 0, textAlign: align, ...style }}>
      {!noTitle && (
        <h4
          style={{
            margin: '0 0 9px',
            fontFamily: fonts.heading,
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: titleColor ?? palette.secondary,
          }}
        >
          {col.title}
        </h4>
      )}
      <FieldList
        items={col.items}
        gap={4}
        nameStyle={{ fontFamily: fonts.heading, fontSize: nameSize, fontWeight: 500, color: nameColor ?? palette.ink, lineHeight: 1.45 }}
        rowStyle={{ fontFamily: fonts.body, fontSize: rowSize, color: rowColor ?? palette.muted, lineHeight: 1.4 }}
        labelStyle={{ color: labelColor ?? nameColor ?? palette.ink, fontWeight: 600 }}
      />
    </div>
  );
};

interface DateProps {
  p: LayoutProps;
  align?: Align;
  /** 'inline' = "Submission Date: value"; 'stack' = small label above the value. */
  variant?: 'inline' | 'stack';
  ruleWidth?: number;
  color?: string;
  valueColor?: string;
  style?: React.CSSProperties;
}

export const DateLine: React.FC<DateProps> = ({ p, align = 'center', variant = 'inline', ruleWidth = 300, color, valueColor, style }) => {
  if (!p.visibility.submissionDate) return null;
  const { palette, fonts } = p;
  const border: React.CSSProperties = p.options.dateBorder
    ? {
        borderTop: `1.5px solid ${palette.accent}`,
        paddingTop: 12,
        width: ruleWidth,
        maxWidth: '100%',
        boxSizing: 'border-box',
        marginLeft: align === 'left' ? 0 : 'auto',
        marginRight: align === 'right' ? 0 : align === 'center' ? 'auto' : 0,
      }
    : {};
  if (variant === 'stack') {
    return (
      <div style={{ textAlign: align, ...border, ...style }}>
        <p style={{ margin: '0 0 4px', fontFamily: fonts.heading, fontSize: 12, letterSpacing: '0.22em', textTransform: 'uppercase', color: color ?? palette.secondary }}>Submission Date</p>
        <p style={{ margin: 0, fontFamily: fonts.body, fontSize: 16, fontWeight: 600, color: valueColor ?? palette.ink, overflowWrap: 'anywhere', lineHeight: 1.35 }}>{p.data.submissionDate}</p>
      </div>
    );
  }
  return (
    <p style={{ margin: 0, fontFamily: fonts.body, fontSize: 15, color: color ?? palette.muted, textAlign: align, overflowWrap: 'anywhere', lineHeight: 1.4, ...border, ...style }}>
      Submission Date: <span style={{ color: valueColor ?? palette.ink, fontWeight: 600 }}>{p.data.submissionDate}</span>
    </p>
  );
};

/** Line - diamond - line divider. */
export const DiamondRule: React.FC<{ color: string; fill?: string; width?: number; align?: Align; style?: React.CSSProperties }> = ({ color, fill, width = 220, align = 'center', style }) => {
  const mid = align === 'center' ? width / 2 : 5;
  return (
    <svg
      aria-hidden="true"
      width={width}
      height={12}
      viewBox={`0 0 ${width} 12`}
      style={{ display: 'block', flexShrink: 0, alignSelf: align === 'center' ? 'center' : align === 'right' ? 'flex-end' : 'flex-start', ...style }}
    >
      {align === 'center' && <line x1={0} y1={6} x2={mid - 12} y2={6} stroke={color} strokeWidth={1} />}
      <line x1={mid + 12} y1={6} x2={width} y2={6} stroke={color} strokeWidth={1} />
      <path d={`M${mid} 0.5 L${mid + 5.5} 6 L${mid} 11.5 L${mid - 5.5} 6 Z`} fill={fill ?? color} />
    </svg>
  );
};

/** Teardrop pointing down from (cx, top), length `len`, width `w`. */
export const dropPath = (cx: number, top: number, len: number, w: number): string =>
  `M${cx} ${top} C${cx + w * 0.15} ${top + len * 0.3} ${cx + w} ${top + len * 0.5} ${cx + w} ${top + len * 0.72} A${w} ${w} 0 0 1 ${cx - w} ${top + len * 0.72} C${cx - w} ${top + len * 0.5} ${cx - w * 0.15} ${top + len * 0.3} ${cx} ${top} Z`;

interface RowProps {
  p: LayoutProps;
  align?: Align;
  /** Colour of a hairline between the columns; omit for plain spacing. */
  divider?: string;
  /** Half the space between columns in px. */
  gap?: number;
  block?: Omit<BlockProps, 'p' | 'col' | 'align' | 'style'>;
  style?: React.CSSProperties;
}

/** Visible party columns side by side with an optional hairline between them. */
export const PartyRow: React.FC<RowProps> = ({ p, align = 'left', divider, gap = 24, block, style }) => {
  const cols = partyCols(p);
  if (cols.length === 0) return null;
  return (
    <div style={{ display: 'flex', alignItems: 'stretch', ...style }}>
      {cols.map((c, i) => (
        <React.Fragment key={c.title}>
          {i > 0 && <div aria-hidden="true" style={{ width: divider ? 1 : 0, background: divider, flexShrink: 0, margin: `0 ${gap}px` }} />}
          <PartyBlock p={p} col={c} align={align} style={{ flex: 1 }} {...block} />
        </React.Fragment>
      ))}
    </div>
  );
};

/** Initials of a university name for monograms ("University of Dhaka" gives "UD"). Latin letters are upper-cased. */
export function initialsOf(name: string, max = 2): string {
  const skip = new Set(['of', 'and', 'the', 'for', 'in', 'a', 'an', '&']);
  const letters = name
    .split(/\s+/)
    .filter((w) => w && !skip.has(w.toLowerCase()))
    .map((w) => Array.from(w.replace(/^[^\p{L}]+/u, ''))[0])
    .filter((c): c is string => !!c)
    .slice(0, max)
    .join('');
  return hasBengali(letters) ? letters : letters.toUpperCase();
}
