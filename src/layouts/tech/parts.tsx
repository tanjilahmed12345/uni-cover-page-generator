import React from 'react';
import type { LayoutProps } from '../types';
import { FieldList } from '../shared/fields';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';
import { PAGE_H, PAGE_W } from '../shared/page';
import { textStyle, trackingFor } from '../shared/text';

/** Text blocks shared by the tech layouts. Each layout composes them differently. */

export type Align = 'left' | 'center' | 'right';

/** Glyph width used for the fit estimate; generous so wrapped titles never overflow (mono faces are wide). */
export const CW = 0.64;

/** Max logo edge for the tech layouts, so a large user-chosen logo cannot push content off the page. */
export const LOGO_MAX = 110;

/** Monospace stack for static (English) chrome labels such as window titles and prompts. */
export const MONO = "'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace";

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

/** Small static English label (window titles, prompts, field captions). Never put user text in it. */
export const Label: React.FC<{ children: React.ReactNode; color: string; size?: number; track?: string; style?: React.CSSProperties }> = ({ children, color, size = 11.5, track = '0.14em', style }) => (
  <span style={{ fontFamily: MONO, fontSize: size, letterSpacing: track, textTransform: 'uppercase', color, fontWeight: 600, ...style }}>{children}</span>
);

/** First visible character of a name (for avatar circles). */
export const initialOf = (text: string): string => Array.from(text.trim())[0] ?? '';

interface UniProps {
  p: LayoutProps;
  width: number;
  size?: number;
  align?: Align;
  color?: string;
  weight?: number;
  maxLines?: number;
  charWidth?: number;
  family?: 'heading' | 'body';
  style?: React.CSSProperties;
}

export const UniName: React.FC<UniProps> = ({ p, width, size = 34, align = 'left', color, weight = 700, maxLines = 2, charWidth = CW, family = 'heading', style }) => {
  if (!p.visibility.universityName) return null;
  return (
    <h1
      style={{
        margin: 0,
        textAlign: align,
        color: color ?? p.palette.primary,
        ...textStyle(p.data.universityName, p.overrides.universityName, p.fonts, { size, family, weight, width, maxLines, charWidth }),
        lineHeight: 1.25,
        ...style,
      }}
    >
      {p.data.universityName}
    </h1>
  );
};

interface DocProps {
  p: LayoutProps;
  variant?: 'pill' | 'plain' | 'rules' | 'tag';
  align?: Align;
  maxWidth?: number;
  color?: string;
  size?: number;
  style?: React.CSSProperties;
}

/** documentType is free text: it wraps, never truncates. */
export const DocType: React.FC<DocProps> = ({ p, variant = 'plain', align = 'left', maxWidth, color, size = 14, style }) => {
  if (!p.visibility.documentType) return null;
  const { palette, fonts, data } = p;
  const base: React.CSSProperties = {
    margin: 0,
    textAlign: align,
    fontFamily: fonts.heading,
    fontSize: size,
    fontWeight: 700,
    lineHeight: 1.35,
    overflowWrap: 'anywhere',
    maxWidth,
    boxSizing: 'border-box',
    ...trackingFor(data.documentType, '0.16em', true),
  };
  if (variant === 'pill') {
    return <h2 style={{ ...base, padding: '8px 20px', borderRadius: 22, background: palette.primary, color: palette.onPrimary, ...style }}>{data.documentType}</h2>;
  }
  if (variant === 'tag') {
    return <h2 style={{ ...base, padding: '7px 14px', border: `1.5px solid ${palette.primary}`, borderRadius: 4, color: color ?? palette.primary, ...style }}>{data.documentType}</h2>;
  }
  if (variant === 'rules') {
    return <h2 style={{ ...base, padding: '9px 2px', borderTop: `1.5px solid ${palette.accent}`, borderBottom: `1.5px solid ${palette.accent}`, color: color ?? palette.primary, ...style }}>{data.documentType}</h2>;
  }
  return <h2 style={{ ...base, color: color ?? palette.primary, ...style }}>{data.documentType}</h2>;
};

interface CourseProps {
  p: LayoutProps;
  align?: Align;
  size?: number;
  valueColor?: string;
  labelColor?: string;
  style?: React.CSSProperties;
}

/** Course Code and Course Title as two independent lines. */
export const Course: React.FC<CourseProps> = ({ p, align = 'left', size = 15, valueColor, labelColor, style }) => {
  const { visibility: v, data, palette } = p;
  if (!v.courseCode && !v.courseTitle) return null;
  const line: React.CSSProperties = { margin: 0, fontSize: size, fontWeight: 600, color: labelColor ?? palette.ink, textAlign: align, overflowWrap: 'anywhere', lineHeight: 1.4 };
  const val: React.CSSProperties = { color: valueColor ?? palette.primary };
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
  charWidth?: number;
  family?: 'heading' | 'body';
  style?: React.CSSProperties;
}

export const ProjectTitle: React.FC<TitleProps> = ({ p, width, size = 32, align = 'left', maxLines = 6, maxHeight = 200, color, weight = 700, charWidth = CW, family = 'heading', style }) => {
  if (!p.visibility.projectTitle) return null;
  return (
    <h3
      style={{
        margin: 0,
        textAlign: align,
        color: color ?? p.palette.primary,
        ...textStyle(p.data.projectTitle, p.overrides.projectTitle, p.fonts, { size, family, weight, width, maxLines, maxHeight, lineHeight: 1.3, charWidth }),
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
  /** Static caption for each column; defaults to "Submitted By" / "Submitted To". */
  titleText?: (title: string, index: number) => string;
  titleStyle?: React.CSSProperties;
  columnStyle?: (index: number, count: number) => React.CSSProperties;
  style?: React.CSSProperties;
}

/** Submitted By / Submitted To columns. Renders nothing when both are empty. */
export const Parties: React.FC<PartiesProps> = ({ p, direction = 'row', gap = 24, align = 'left', nameSize = 17, rowSize = 14, titleColor, nameColor, rowColor, titleText, titleStyle, columnStyle, style }) => {
  const { palette } = p;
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
              fontFamily: MONO,
              fontSize: 11.5,
              fontWeight: 700,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: titleColor ?? palette.primary,
              ...titleStyle,
            }}
          >
            {titleText ? titleText(col.title, i) : col.title}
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
  size?: number;
  labelColor?: string;
  valueColor?: string;
  ruleColor?: string;
  style?: React.CSSProperties;
}

export const DateLine: React.FC<DateProps> = ({ p, align = 'left', ruleWidth = 300, size = 15, labelColor, valueColor, ruleColor, style }) => {
  if (!p.visibility.submissionDate) return null;
  const { palette } = p;
  return (
    <p
      style={{
        margin: 0,
        fontSize: size,
        fontWeight: 600,
        color: labelColor ?? palette.ink,
        textAlign: align,
        overflowWrap: 'anywhere',
        ...(p.options.dateBorder
          ? {
              borderTop: `2px solid ${ruleColor ?? palette.accent}`,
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
      Submission Date: <span style={{ color: valueColor ?? palette.primary }}>{p.data.submissionDate}</span>
    </p>
  );
};

/** True when at least one party row will render. */
export const hasParties = (p: LayoutProps): boolean => buildSubmittedBy(p.data, p.visibility).length + buildSubmittedTo(p.data, p.visibility).length > 0;
