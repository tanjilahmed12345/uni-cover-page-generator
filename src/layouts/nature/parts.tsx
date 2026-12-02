import React from 'react';
import type { LayoutProps } from '../types';
import { FieldList } from '../shared/fields';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';
import { PAGE_H, PAGE_W } from '../shared/page';
import { textStyle, trackingFor } from '../shared/text';

/** Text blocks shared by the nature layouts. Each layout composes them differently. */

export type Align = 'left' | 'center' | 'right';

/** Glyph width used for the fit estimate; slightly generous so wrapped titles never overflow. */
export const CW = 0.6;

/** Max logo edge for the nature layouts, so a large user-chosen logo cannot push content off the page. */
export const LOGO_MAX = 130;

/** Wrapper for purely decorative SVG layers (may bleed, ignored by the overflow checker). */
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

/** Positions a small decorative SVG anywhere in the page. */
export const Spot: React.FC<{ x: number; y: number; w: number; h: number; children: React.ReactNode }> = ({ x, y, w, h, children }) => (
  <div aria-hidden="true" data-allow-overflow style={{ position: 'absolute', left: x, top: y, width: w, height: h, pointerEvents: 'none' }}>
    {children}
  </div>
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

export const UniName: React.FC<UniProps> = ({ p, width, size = 36, align = 'center', color, weight = 700, maxLines = 2, style }) => {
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
          charWidth: CW,
        }),
        lineHeight: 1.3,
        ...style,
      }}
    >
      {p.data.universityName}
    </h1>
  );
};

interface DocProps {
  p: LayoutProps;
  variant?: 'pill' | 'plain' | 'rules';
  align?: Align;
  maxWidth?: number;
  color?: string;
  style?: React.CSSProperties;
}

/** documentType is free text: it wraps, never truncates, and gets a pill, plain label or ruled label. */
export const DocType: React.FC<DocProps> = ({ p, variant = 'plain', align = 'center', maxWidth, color, style }) => {
  if (!p.visibility.documentType) return null;
  const { palette, fonts, data } = p;
  const base: React.CSSProperties = {
    margin: 0,
    textAlign: align,
    fontFamily: fonts.heading,
    fontSize: 15,
    fontWeight: 700,
    lineHeight: 1.35,
    overflowWrap: 'anywhere',
    maxWidth,
    ...trackingFor(data.documentType, '0.18em', true),
  };
  if (variant === 'pill') {
    return (
      <h2 style={{ ...base, padding: '8px 22px', borderRadius: 24, background: palette.primary, color: palette.onPrimary, ...style }}>
        {data.documentType}
      </h2>
    );
  }
  if (variant === 'rules') {
    return (
      <h2 style={{ ...base, padding: '9px 4px', borderTop: `1.5px solid ${palette.accent}`, borderBottom: `1.5px solid ${palette.accent}`, color: color ?? palette.primary, ...style }}>
        {data.documentType}
      </h2>
    );
  }
  return (
    <h2 style={{ ...base, color: color ?? palette.primary, ...style }}>
      {data.documentType}
    </h2>
  );
};

interface CourseProps {
  p: LayoutProps;
  align?: Align;
  size?: number;
  style?: React.CSSProperties;
}

/** Course Code and Course Title as two independent lines. */
export const Course: React.FC<CourseProps> = ({ p, align = 'center', size = 16, style }) => {
  const { visibility: v, data, palette } = p;
  if (!v.courseCode && !v.courseTitle) return null;
  const line: React.CSSProperties = { margin: 0, fontSize: size, fontWeight: 600, color: palette.ink, textAlign: align, overflowWrap: 'anywhere', lineHeight: 1.35 };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 3, ...style }}>
      {v.courseCode && (
        <p style={line}>
          Course Code: <span style={{ color: palette.primary }}>{data.courseCode}</span>
        </p>
      )}
      {v.courseTitle && (
        <p style={line}>
          Course Title: <span style={{ color: palette.primary }}>{data.courseTitle}</span>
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

export const ProjectTitle: React.FC<TitleProps> = ({ p, width, size = 32, align = 'center', maxLines = 5, maxHeight = 190, color, weight = 700, style }) => {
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
          lineHeight: 1.3,
          charWidth: CW,
        }),
        lineHeight: 1.3,
        ...style,
      }}
    >
      {p.data.projectTitle}
    </h3>
  );
};

interface PartiesProps {
  p: LayoutProps;
  direction?: 'row' | 'column';
  gap?: number;
  align?: Align;
  nameSize?: number;
  rowSize?: number;
  titleColor?: string;
  nameColor?: string;
  rowColor?: string;
  /** Style for each column given its index and the visible column count. */
  columnStyle?: (index: number, count: number) => React.CSSProperties;
  style?: React.CSSProperties;
}

/** Submitted By / Submitted To columns. Renders nothing when both are empty. */
export const Parties: React.FC<PartiesProps> = ({ p, direction = 'row', gap = 28, align = 'left', nameSize = 18, rowSize = 14, titleColor, nameColor, rowColor, columnStyle, style }) => {
  const { palette, fonts } = p;
  const columns = [
    { title: 'Submitted By', items: buildSubmittedBy(p.data, p.visibility) },
    { title: 'Submitted To', items: buildSubmittedTo(p.data, p.visibility) },
  ].filter((c) => c.items.length > 0);
  if (columns.length === 0) return null;
  return (
    <div style={{ display: 'flex', flexDirection: direction, gap, textAlign: align, ...style }}>
      {columns.map((col, i) => (
        <div key={col.title} style={{ flex: direction === 'row' ? 1 : undefined, minWidth: 0, ...columnStyle?.(i, columns.length) }}>
          <h4
            style={{
              margin: '0 0 8px',
              fontFamily: fonts.heading,
              fontSize: 12.5,
              fontWeight: 700,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: titleColor ?? palette.primary,
            }}
          >
            {col.title}
          </h4>
          <FieldList
            items={col.items}
            gap={4}
            nameStyle={{ fontSize: nameSize, fontWeight: 700, color: nameColor ?? palette.ink, lineHeight: 1.3 }}
            rowStyle={{ fontSize: rowSize, color: rowColor ?? palette.muted, lineHeight: 1.35 }}
            labelStyle={{ color: nameColor ?? palette.ink }}
          />
        </div>
      ))}
    </div>
  );
};

interface DateProps {
  p: LayoutProps;
  align?: Align;
  /** Width of the rule when `options.dateBorder` is on. */
  ruleWidth?: number;
  /** Colour of the date value; default primary (use ink on a paperAlt panel). */
  valueColor?: string;
  style?: React.CSSProperties;
}

export const DateLine: React.FC<DateProps> = ({ p, align = 'center', ruleWidth = 340, valueColor, style }) => {
  if (!p.visibility.submissionDate) return null;
  const { palette } = p;
  return (
    <p
      style={{
        margin: 0,
        fontSize: 16,
        fontWeight: 600,
        color: palette.ink,
        textAlign: align,
        overflowWrap: 'anywhere',
        ...(p.options.dateBorder
          ? { borderTop: `2px solid ${palette.accent}`, paddingTop: 12, width: ruleWidth, maxWidth: '100%', boxSizing: 'border-box', marginLeft: align === 'left' ? 0 : 'auto', marginRight: align === 'right' ? 0 : align === 'center' ? 'auto' : 0 }
          : {}),
        ...style,
      }}
    >
      Submission Date: <span style={{ color: valueColor ?? palette.primary }}>{p.data.submissionDate}</span>
    </p>
  );
};

/** Line - leaf - line divider. */
export const LeafRule: React.FC<{ line: string; leaf: string; width?: number; align?: Align; style?: React.CSSProperties }> = ({ line, leaf, width = 220, align = 'center', style }) => (
  <svg
    aria-hidden="true"
    width={width}
    height={16}
    viewBox={`0 0 ${width} 16`}
    style={{ display: 'block', flexShrink: 0, alignSelf: align === 'center' ? 'center' : align === 'right' ? 'flex-end' : 'flex-start', ...style }}
  >
    {align === 'center' ? (
      <>
        <line x1={0} y1={8} x2={width / 2 - 22} y2={8} stroke={line} strokeWidth={1.2} />
        <line x1={width / 2 + 22} y1={8} x2={width} y2={8} stroke={line} strokeWidth={1.2} />
        <path d={`M${width / 2 - 18} 8 Q${width / 2 - 8} 0 ${width / 2} 8 Q${width / 2 - 8} 16 ${width / 2 - 18} 8 Z`} fill={leaf} />
        <path d={`M${width / 2 + 18} 8 Q${width / 2 + 8} 0 ${width / 2} 8 Q${width / 2 + 8} 16 ${width / 2 + 18} 8 Z`} fill={leaf} />
      </>
    ) : (
      <>
        <path d="M0 8 Q10 0 20 8 Q10 16 0 8 Z" fill={leaf} />
        <line x1={26} y1={8} x2={width} y2={8} stroke={line} strokeWidth={1.2} />
      </>
    )}
  </svg>
);
