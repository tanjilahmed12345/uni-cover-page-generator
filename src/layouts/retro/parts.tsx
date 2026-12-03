import React from 'react';
import type { LayoutProps } from '../types';
import { FieldList } from '../shared/fields';
import type { FieldItem } from '../shared/party';
import { partyColumns } from './columns';
import { PAGE_H, PAGE_W } from '../shared/page';
import { textStyle, trackingFor, upperFor } from '../shared/text';

/** Text blocks shared by the retro layouts. Each layout composes them differently. */

export type Align = 'left' | 'center' | 'right';

/** Default glyph width used for the fit estimate; generous so wrapped titles never overflow. */
export const CW = 0.6;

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
  cw?: number;
  lh?: number;
  /** Tracking for Latin text (dropped automatically for Bengali). */
  track?: string;
  upper?: boolean;
  family?: 'heading' | 'body';
  style?: React.CSSProperties;
}

export const UniName: React.FC<UniProps> = ({ p, width, size = 34, align = 'left', color, weight = 700, maxLines = 2, cw = CW, lh = 1.35, track, upper, family = 'heading', style }) => {
  if (!p.visibility.universityName) return null;
  const text = p.data.universityName;
  return (
    <h1
      style={{
        margin: 0,
        textAlign: align,
        color: color ?? p.palette.primary,
        ...textStyle(text, p.overrides.universityName, p.fonts, { size, family, weight, width, maxLines, charWidth: cw, lineHeight: lh }),
        lineHeight: lh,
        ...(track ? trackingFor(text, track, upper) : upper ? upperFor(text) : {}),
        ...style,
      }}
    >
      {text}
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
  weight?: number;
  cw?: number;
  lh?: number;
  family?: 'heading' | 'body';
  style?: React.CSSProperties;
}

export const ProjectTitle: React.FC<TitleProps> = ({ p, width, size = 34, align = 'left', maxLines = 5, maxHeight = 190, color, weight = 700, cw = CW, lh = 1.35, family = 'heading', style }) => {
  if (!p.visibility.projectTitle) return null;
  return (
    <h3
      style={{
        margin: 0,
        textAlign: align,
        color: color ?? p.palette.primary,
        ...textStyle(p.data.projectTitle, p.overrides.projectTitle, p.fonts, { size, family, weight, width, maxLines, maxHeight, lineHeight: lh, charWidth: cw }),
        lineHeight: lh,
        ...style,
      }}
    >
      {p.data.projectTitle}
    </h3>
  );
};

interface DocProps {
  p: LayoutProps;
  align?: Align;
  size?: number;
  maxWidth?: number;
  color?: string;
  track?: string;
  family?: 'heading' | 'body';
  weight?: number;
  style?: React.CSSProperties;
}

/** documentType is free text: it wraps, never truncates. Styling (box, band, stamp) comes from `style`. */
export const DocType: React.FC<DocProps> = ({ p, align = 'left', size = 15, maxWidth, color, track = '0.16em', family = 'heading', weight = 700, style }) => {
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
        overflowWrap: 'anywhere',
        maxWidth,
        color: color ?? p.palette.primary,
        ...trackingFor(p.data.documentType, track, true),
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
  family?: 'heading' | 'body';
  style?: React.CSSProperties;
  /** Set when the whole block is rotated, so the checker's rotated bounding boxes are not read as overlaps. */
  allowOverlap?: boolean;
}

/** Course Code and Course Title as two independent lines. */
export const Course: React.FC<CourseProps> = ({ p, align = 'left', size = 15, color, valueColor, family = 'body', style, allowOverlap }) => {
  const { visibility: v, data, palette, fonts } = p;
  const flag = allowOverlap ? { 'data-allow-overlap': true } : {};
  if (!v.courseCode && !v.courseTitle) return null;
  const line: React.CSSProperties = {
    margin: 0,
    fontFamily: family === 'body' ? fonts.body : fonts.heading,
    fontSize: size,
    fontWeight: 600,
    color: color ?? palette.ink,
    textAlign: align,
    overflowWrap: 'anywhere',
    lineHeight: 1.4,
  };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0, ...style }}>
      {v.courseCode && (
        <p style={line} {...flag}>
          Course Code: <span style={{ color: valueColor ?? palette.primary }}>{data.courseCode}</span>
        </p>
      )}
      {v.courseTitle && (
        <p style={line} {...flag}>
          Course Title: <span style={{ color: valueColor ?? palette.primary }}>{data.courseTitle}</span>
        </p>
      )}
    </div>
  );
};

interface PartyListProps {
  items: FieldItem[];
  nameSize?: number;
  rowSize?: number;
  nameColor: string;
  rowColor: string;
  labelColor?: string;
  gap?: number;
  align?: Align;
  nameFamily?: string;
  nameWeight?: number;
}

/** One party's rows (name plus detail lines). Renders nothing when empty. */
export const PartyList: React.FC<PartyListProps> = ({ items, nameSize = 17, rowSize = 14, nameColor, rowColor, labelColor, gap = 4, align = 'left', nameFamily, nameWeight = 700 }) => (
  <FieldList
    items={items}
    gap={gap}
    nameStyle={{ fontSize: nameSize, fontWeight: nameWeight, color: nameColor, lineHeight: 1.3, textAlign: align, fontFamily: nameFamily }}
    rowStyle={{ fontSize: rowSize, color: rowColor, lineHeight: 1.4, textAlign: align }}
    labelStyle={{ color: labelColor ?? nameColor }}
  />
);

interface PartiesProps {
  p: LayoutProps;
  direction?: 'row' | 'column';
  gap?: number;
  align?: Align;
  nameSize?: number;
  rowSize?: number;
  titleSize?: number;
  titleColor?: string;
  nameColor?: string;
  rowColor?: string;
  titleFont?: 'heading' | 'body';
  titles?: [string, string];
  titleStyle?: React.CSSProperties;
  columnStyle?: (index: number, count: number) => React.CSSProperties;
  style?: React.CSSProperties;
}

/** Submitted By / Submitted To columns. Renders nothing when both are empty. */
export const Parties: React.FC<PartiesProps> = ({ p, direction = 'row', gap = 28, align = 'left', nameSize = 17, rowSize = 14, titleSize = 12.5, titleColor, nameColor, rowColor, titleFont = 'heading', titles, titleStyle, columnStyle, style }) => {
  const { palette, fonts } = p;
  const columns = partyColumns(p, titles);
  if (columns.length === 0) return null;
  return (
    <div style={{ display: 'flex', flexDirection: direction, gap, textAlign: align, ...style }}>
      {columns.map((col, i) => (
        <div key={col.title} style={{ flex: direction === 'row' ? 1 : undefined, minWidth: 0, ...columnStyle?.(i, columns.length) }}>
          <h4
            style={{
              margin: '0 0 8px',
              fontFamily: titleFont === 'heading' ? fonts.heading : fonts.body,
              fontSize: titleSize,
              fontWeight: 700,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: titleColor ?? palette.primary,
              ...titleStyle,
            }}
          >
            {col.title}
          </h4>
          <PartyList items={col.items} nameSize={nameSize} rowSize={rowSize} nameColor={nameColor ?? palette.ink} rowColor={rowColor ?? palette.muted} align={align} />
        </div>
      ))}
    </div>
  );
};

interface DateProps {
  p: LayoutProps;
  align?: Align;
  /** Width of the rule when `options.dateBorder` is on. */
  ruleWidth?: number | string;
  size?: number;
  label?: string;
  labelColor?: string;
  valueColor?: string;
  family?: 'heading' | 'body';
  style?: React.CSSProperties;
}

export const DateLine: React.FC<DateProps> = ({ p, align = 'left', ruleWidth = 300, size = 16, label = 'Submission Date', labelColor, valueColor, family = 'body', style }) => {
  if (!p.visibility.submissionDate) return null;
  const { palette, fonts } = p;
  return (
    <p
      style={{
        margin: 0,
        fontFamily: family === 'body' ? fonts.body : fonts.heading,
        fontSize: size,
        fontWeight: 600,
        lineHeight: 1.4,
        color: labelColor ?? palette.ink,
        textAlign: align,
        overflowWrap: 'anywhere',
        ...(p.options.dateBorder
          ? {
              borderTop: `2px solid ${palette.accent}`,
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
      {label}: <span style={{ color: valueColor ?? palette.primary }}>{p.data.submissionDate}</span>
    </p>
  );
};
