import React from 'react';
import type { LayoutProps } from '../types';
import { FieldList } from '../shared/fields';
import { PAGE_H, PAGE_W } from '../shared/page';
import { textStyle, trackingFor, upperFor } from '../shared/text';
import { cw, hw, lhFor } from './helpers';
import type { PartyColumn } from './helpers';

/** Building blocks shared by the bold layouts. Each layout composes them differently. */

export type Align = 'left' | 'center' | 'right';

/* ---------- decor ---------- */

export const Decor: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div aria-hidden="true" data-allow-overflow style={{ position: 'absolute', top: 0, left: 0, width: PAGE_W, height: PAGE_H, overflow: 'hidden', pointerEvents: 'none', ...style }}>
    {children}
  </div>
);

export const Art: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <Decor style={style}>
    <svg width={PAGE_W} height={PAGE_H} viewBox={`0 0 ${PAGE_W} ${PAGE_H}`} style={{ display: 'block' }}>
      {children}
    </svg>
  </Decor>
);

/* ---------- text blocks ---------- */

interface UniProps {
  p: LayoutProps;
  width: number;
  size?: number;
  align?: Align;
  color?: string;
  maxLines?: number;
  upper?: boolean;
  tracking?: string;
  style?: React.CSSProperties;
}

export const UniName: React.FC<UniProps> = ({ p, width, size = 30, align = 'left', color, maxLines = 3, upper = true, tracking, style }) => {
  if (!p.visibility.universityName) return null;
  const t = p.data.universityName;
  return (
    <h1
      style={{
        margin: 0,
        textAlign: align,
        color: color ?? p.palette.primary,
        ...textStyle(t, p.overrides.universityName, p.fonts, { size, family: 'heading', weight: hw(p, 'universityName'), width, maxLines, charWidth: cw(p, 'universityName', t, upper) }),
        lineHeight: lhFor(p, 'universityName', t, 1.15),
        ...(upper ? upperFor(t) : {}),
        ...(tracking ? trackingFor(t, tracking) : {}),
        ...style,
      }}
    >
      {t}
    </h1>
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
  upper?: boolean;
  lineHeight?: number;
  /** Style for an inline span wrapped around the text (highlighter marks that follow each line). */
  inline?: React.CSSProperties;
  style?: React.CSSProperties;
}

export const ProjectTitle: React.FC<TitleProps> = ({ p, width, size = 44, align = 'left', maxLines = 5, maxHeight = 260, color, upper = false, lineHeight = 1.1, inline, style }) => {
  if (!p.visibility.projectTitle) return null;
  const t = p.data.projectTitle;
  const l = lhFor(p, 'projectTitle', t, lineHeight);
  return (
    <h3
      style={{
        margin: 0,
        textAlign: align,
        color: color ?? p.palette.ink,
        ...textStyle(t, p.overrides.projectTitle, p.fonts, { size, family: 'heading', weight: hw(p, 'projectTitle'), width, maxLines, maxHeight, lineHeight: l, charWidth: cw(p, 'projectTitle', t, upper), minSize: 22 }),
        lineHeight: l,
        ...(upper ? upperFor(t) : {}),
        ...style,
      }}
    >
      {inline ? <span style={inline}>{t}</span> : t}
    </h3>
  );
};

interface DocProps {
  p: LayoutProps;
  size?: number;
  align?: Align;
  color?: string;
  tracking?: string;
  style?: React.CSSProperties;
}

/** documentType is free text: it wraps, never truncates. */
export const DocLabel: React.FC<DocProps> = ({ p, size = 16, align = 'left', color, tracking = '0.14em', style }) => {
  if (!p.visibility.documentType) return null;
  const t = p.data.documentType;
  return (
    <h2
      style={{
        margin: 0,
        textAlign: align,
        fontFamily: p.fonts.heading,
        fontSize: size,
        fontWeight: hw(p),
        lineHeight: lhFor(p, 'heading', t, 1.25),
        overflowWrap: 'anywhere',
        color: color ?? p.palette.primary,
        ...trackingFor(t, tracking, true),
        ...style,
      }}
    >
      {t}
    </h2>
  );
};

interface CourseProps {
  p: LayoutProps;
  size?: number;
  align?: Align;
  labelColor?: string;
  valueColor?: string;
  gap?: number;
  style?: React.CSSProperties;
}

/** Course Code and Course Title as two independent "Label: value" lines. */
export const CourseLines: React.FC<CourseProps> = ({ p, size = 16, align = 'left', labelColor, valueColor, gap = 4, style }) => {
  const { visibility: v, data, palette } = p;
  if (!v.courseCode && !v.courseTitle) return null;
  const line: React.CSSProperties = { margin: 0, fontSize: size, lineHeight: 1.35, textAlign: align, overflowWrap: 'anywhere', color: valueColor ?? palette.ink, fontWeight: 600 };
  const label: React.CSSProperties = { fontWeight: 500, color: labelColor ?? palette.muted };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap, ...style }}>
      {v.courseCode && (
        <p style={line}>
          <span style={label}>Course Code: </span>
          {data.courseCode}
        </p>
      )}
      {v.courseTitle && (
        <p style={line}>
          <span style={label}>Course Title: </span>
          {data.courseTitle}
        </p>
      )}
    </div>
  );
};

interface DateProps {
  p: LayoutProps;
  align?: Align;
  size?: number;
  color?: string;
  labelColor?: string;
  ruleColor?: string;
  ruleWidth?: number | string;
  style?: React.CSSProperties;
}

export const DateLine: React.FC<DateProps> = ({ p, align = 'left', size = 16, color, labelColor, ruleColor, ruleWidth = '100%', style }) => {
  if (!p.visibility.submissionDate) return null;
  const { palette } = p;
  return (
    <p
      style={{
        margin: 0,
        fontSize: size,
        fontWeight: 700,
        lineHeight: 1.35,
        color: color ?? palette.ink,
        textAlign: align,
        overflowWrap: 'anywhere',
        ...(p.options.dateBorder
          ? { borderTop: `3px solid ${ruleColor ?? palette.accent}`, paddingTop: 12, width: ruleWidth, maxWidth: '100%', boxSizing: 'border-box', marginLeft: align === 'left' ? 0 : 'auto', marginRight: align === 'right' ? 0 : align === 'center' ? 'auto' : 0 }
          : {}),
        ...style,
      }}
    >
      <span style={{ fontWeight: 500, color: labelColor ?? palette.muted }}>Submission Date: </span>
      {p.data.submissionDate}
    </p>
  );
};

/* ---------- parties ---------- */


interface PartyProps {
  p: LayoutProps;
  column: PartyColumn;
  nameSize?: number;
  rowSize?: number;
  titleColor?: string;
  nameColor?: string;
  rowColor?: string;
  labelColor?: string;
  titleSize?: number;
  titleStyle?: React.CSSProperties;
  style?: React.CSSProperties;
}

/** One Submitted By / Submitted To block: static heading plus its filtered rows. */
export const PartyBlock: React.FC<PartyProps> = ({ p, column, nameSize = 19, rowSize = 14.5, titleColor, nameColor, rowColor, labelColor, titleSize = 12, titleStyle, style }) => (
  <div style={{ minWidth: 0, ...style }}>
    <h4
      style={{
        margin: '0 0 8px',
        fontFamily: p.fonts.heading,
        fontSize: titleSize,
        fontWeight: hw(p),
        letterSpacing: '0.16em',
        textTransform: 'uppercase',
        color: titleColor ?? p.palette.primary,
        ...titleStyle,
      }}
    >
      {column.title}
    </h4>
    <FieldList
      items={column.items}
      gap={4}
      nameStyle={{ fontSize: nameSize, fontWeight: 700, color: nameColor ?? p.palette.ink, lineHeight: 1.3 }}
      rowStyle={{ fontSize: rowSize, color: rowColor ?? p.palette.muted, lineHeight: 1.35 }}
      labelStyle={{ color: labelColor ?? nameColor ?? p.palette.ink }}
    />
  </div>
);

