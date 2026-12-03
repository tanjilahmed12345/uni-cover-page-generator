import React from 'react';
import type { LayoutProps } from '../types';
import { FieldList } from '../shared/fields';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';
import type { FieldItem } from '../shared/party';
import { PAGE_H, PAGE_W } from '../shared/page';
import { textStyle, trackingFor } from '../shared/text';

/** Text blocks shared by the editorial layouts. Each layout composes them differently. */

export type Align = 'left' | 'center' | 'right';

/** Glyph width used for the fit estimate; slightly generous so wrapped titles never overflow. */
export const CW = 0.6;
/** Wider estimate for uppercase text. */
export const CW_CAPS = 0.76;

/** Max logo edge in the editorial layouts, so a large user-chosen logo cannot push content off the page. */
export const LOGO_MAX = 110;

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

/** Static English label (small caps look). Safe to track because it is never user text. */
export const Label: React.FC<{ children: React.ReactNode; color: string; size?: number; track?: string; style?: React.CSSProperties }> = ({
  children,
  color,
  size = 12,
  track = '0.16em',
  style,
}) => (
  <span style={{ display: 'block', fontSize: size, fontWeight: 700, letterSpacing: track, textTransform: 'uppercase', color, lineHeight: 1.3, ...style }}>
    {children}
  </span>
);

interface UniProps {
  p: LayoutProps;
  width: number;
  size?: number;
  align?: Align;
  color?: string;
  weight?: number;
  maxLines?: number;
  /** Uppercase with the given tracking (skipped for Bengali). */
  caps?: string;
  style?: React.CSSProperties;
}

export const Uni: React.FC<UniProps> = ({ p, width, size = 36, align = 'left', color, weight = 700, maxLines = 2, caps, style }) => {
  if (!p.visibility.universityName) return null;
  return (
    <h1
      style={{
        margin: 0,
        textAlign: align,
        color: color ?? p.palette.primary,
        ...textStyle(p.data.universityName, p.overrides.universityName, p.fonts, {
          size,
          family: 'heading',
          weight,
          width,
          maxLines,
          charWidth: caps ? CW_CAPS : CW,
        }),
        lineHeight: 1.2,
        paddingBottom: '0.22em',
        ...(caps ? trackingFor(p.data.universityName, caps, true) : {}),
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
  track?: string;
  weight?: number;
  family?: 'heading' | 'body';
  maxWidth?: number | string;
  style?: React.CSSProperties;
}

/** documentType is free text: it wraps, never truncates. Uppercase and tracked unless Bengali. */
export const DocType: React.FC<DocProps> = ({ p, align = 'left', size = 14, color, track = '0.18em', weight = 700, family = 'body', maxWidth, style }) => {
  if (!p.visibility.documentType) return null;
  return (
    <h2
      style={{
        margin: 0,
        textAlign: align,
        fontFamily: family === 'heading' ? p.fonts.heading : p.fonts.body,
        fontSize: size,
        fontWeight: weight,
        lineHeight: 1.4,
        color: color ?? p.palette.primary,
        overflowWrap: 'anywhere',
        maxWidth,
        ...trackingFor(p.data.documentType, track, true),
        ...style,
      }}
    >
      {p.data.documentType}
    </h2>
  );
};

interface TitleProps {
  p: LayoutProps;
  width: number;
  size?: number;
  align?: Align;
  maxLines?: number;
  maxHeight?: number;
  lineHeight?: number;
  color?: string;
  weight?: number;
  style?: React.CSSProperties;
  /** Render the text inside this wrapper (used for highlighted spans). */
  children?: (text: string) => React.ReactNode;
}

export const Title: React.FC<TitleProps> = ({ p, width, size = 40, align = 'left', maxLines = 5, maxHeight = 260, lineHeight = 1.2, color, weight = 700, style, children }) => {
  if (!p.visibility.projectTitle) return null;
  return (
    <h3
      style={{
        margin: 0,
        textAlign: align,
        color: color ?? p.palette.primary,
        ...textStyle(p.data.projectTitle, p.overrides.projectTitle, p.fonts, {
          size,
          family: 'heading',
          weight,
          width,
          maxLines,
          maxHeight,
          lineHeight,
          charWidth: CW,
        }),
        lineHeight,
        paddingBottom: '0.22em',
        ...style,
      }}
    >
      {children ? children(p.data.projectTitle) : p.data.projectTitle}
    </h3>
  );
};

interface CourseProps {
  p: LayoutProps;
  align?: Align;
  size?: number;
  color?: string;
  valueColor?: string;
  gap?: number;
  style?: React.CSSProperties;
}

/** Course Code and Course Title as two independent lines. */
export const Course: React.FC<CourseProps> = ({ p, align = 'left', size = 15, color, valueColor, gap = 3, style }) => {
  const { visibility: v, data, palette } = p;
  if (!v.courseCode && !v.courseTitle) return null;
  const line: React.CSSProperties = { margin: 0, fontSize: size, color: color ?? palette.ink, textAlign: align, overflowWrap: 'anywhere', lineHeight: 1.35 };
  const val: React.CSSProperties = { fontWeight: 700, color: valueColor ?? palette.ink };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap, ...style }}>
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

export interface PartyData {
  title: string;
  items: FieldItem[];
}

/** The non-empty Submitted By / Submitted To blocks. */
export function partiesOf(p: LayoutProps): PartyData[] {
  return [
    { title: 'Submitted By', items: buildSubmittedBy(p.data, p.visibility) },
    { title: 'Submitted To', items: buildSubmittedTo(p.data, p.visibility) },
  ].filter((c) => c.items.length > 0);
}

interface PartyProps {
  p: LayoutProps;
  party: PartyData;
  align?: Align;
  nameSize?: number;
  rowSize?: number;
  titleColor?: string;
  nameColor?: string;
  rowColor?: string;
  labelColor?: string;
  showTitle?: boolean;
  titleStyle?: React.CSSProperties;
  gap?: number;
}

/** One party block (heading + rows). */
export const Party: React.FC<PartyProps> = ({ p, party, align = 'left', nameSize = 18, rowSize = 14, titleColor, nameColor, rowColor, labelColor, showTitle = true, titleStyle, gap = 4 }) => (
  <div style={{ textAlign: align, minWidth: 0 }}>
    {showTitle && (
      <h4
        style={{
          margin: '0 0 8px',
          fontFamily: p.fonts.body,
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          color: titleColor ?? p.palette.primary,
          ...titleStyle,
        }}
      >
        {party.title}
      </h4>
    )}
    <FieldList
      items={party.items}
      gap={gap}
      nameStyle={{ fontSize: nameSize, fontWeight: 700, color: nameColor ?? p.palette.ink, lineHeight: 1.3 }}
      rowStyle={{ fontSize: rowSize, color: rowColor ?? p.palette.muted, lineHeight: 1.4 }}
      labelStyle={{ color: labelColor ?? nameColor ?? p.palette.ink }}
    />
  </div>
);

/** Border-above-date style, honouring `options.dateBorder`. */
export const dateBorder = (p: LayoutProps, color: string, width = 2, pad = 10): React.CSSProperties =>
  p.options.dateBorder ? { borderTop: `${width}px solid ${color}`, paddingTop: pad } : {};

interface DateProps {
  p: LayoutProps;
  align?: Align;
  size?: number;
  /** Static label before the value; null for the value only. */
  label?: string | null;
  color?: string;
  valueColor?: string;
  ruleColor?: string;
  ruleWidth?: number | string;
  style?: React.CSSProperties;
}

export const DateLine: React.FC<DateProps> = ({ p, align = 'left', size = 16, label = 'Submission Date', color, valueColor, ruleColor, ruleWidth = 300, style }) => {
  if (!p.visibility.submissionDate) return null;
  const { palette } = p;
  return (
    <p
      style={{
        margin: 0,
        fontSize: size,
        color: color ?? palette.ink,
        textAlign: align,
        overflowWrap: 'anywhere',
        lineHeight: 1.35,
        ...(p.options.dateBorder
          ? {
              borderTop: `2px solid ${ruleColor ?? palette.accent}`,
              paddingTop: 10,
              width: ruleWidth,
              maxWidth: '100%',
              boxSizing: 'border-box' as const,
              marginLeft: align === 'left' ? 0 : 'auto',
              marginRight: align === 'right' ? 0 : align === 'center' ? 'auto' : 0,
            }
          : {}),
        ...style,
      }}
    >
      {label ? <>{label}: </> : null}
      <span style={{ fontWeight: 700, color: valueColor ?? palette.primary }}>{p.data.submissionDate}</span>
    </p>
  );
};
