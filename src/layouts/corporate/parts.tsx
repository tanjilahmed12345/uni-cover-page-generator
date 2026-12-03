import React from 'react';
import type { LayoutProps } from '../types';
import { FieldList } from '../shared/fields';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';
import { PAGE_H, PAGE_W } from '../shared/page';
import { fitFontSize, textStyle, trackingFor } from '../shared/text';

/** Text blocks shared by the corporate layouts. Each layout composes them differently. */

export type Align = 'left' | 'center' | 'right';

/** Glyph width used for the fit estimate; slightly generous so wrapped titles never overflow. */
export const CW = 0.6;

/** Max logo edge for the corporate layouts, so a large user-chosen logo cannot push content off the page. */
export const LOGO_MAX = 96;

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

/** Digits of the course code (only when the code is switched on), used as a derived section marker. */
export function sectionNumber(p: LayoutProps): string | null {
  if (!p.visibility.courseCode) return null;
  const m = p.data.courseCode.match(/[0-9০-৯]+/);
  return m ? m[0].slice(0, 4) : null;
}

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

export const UniName: React.FC<UniProps> = ({ p, width, size = 30, align = 'left', color, weight = 700, maxLines = 2, style }) => {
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
          lineHeight: 1.4,
          charWidth: CW,
        }),
        lineHeight: 1.4,
        ...style,
      }}
    >
      {p.data.universityName}
    </h1>
  );
};

interface DocProps {
  p: LayoutProps;
  variant?: 'plain' | 'chip' | 'bar';
  align?: Align;
  size?: number;
  maxWidth?: number;
  color?: string;
  tracking?: string;
  style?: React.CSSProperties;
}

/** documentType is free text: it wraps, never truncates. Plain label, filled chip or full-width bar. */
export const DocType: React.FC<DocProps> = ({ p, variant = 'plain', align = 'left', size = 14, maxWidth, color, tracking = '0.16em', style }) => {
  if (!p.visibility.documentType) return null;
  const { palette, fonts, data } = p;
  const base: React.CSSProperties = {
    margin: 0,
    textAlign: align,
    fontFamily: fonts.heading,
    fontSize: size,
    fontWeight: 700,
    lineHeight: 1.45,
    overflowWrap: 'anywhere',
    maxWidth,
    ...trackingFor(data.documentType, tracking, true),
  };
  if (variant === 'chip') {
    return (
      <h2 style={{ ...base, display: 'inline-block', alignSelf: 'flex-start', padding: '7px 16px', borderRadius: 4, background: palette.primary, color: palette.onPrimary, ...style }}>
        {data.documentType}
      </h2>
    );
  }
  if (variant === 'bar') {
    return <h2 style={{ ...base, padding: '9px 14px', background: palette.primary, color: palette.onPrimary, ...style }}>{data.documentType}</h2>;
  }
  return <h2 style={{ ...base, color: color ?? palette.primary, ...style }}>{data.documentType}</h2>;
};

interface CourseProps {
  p: LayoutProps;
  align?: Align;
  size?: number;
  style?: React.CSSProperties;
}

/** Course Code and Course Title as two independent lines. */
export const Course: React.FC<CourseProps> = ({ p, align = 'left', size = 15, style }) => {
  const { visibility: v, data, palette } = p;
  if (!v.courseCode && !v.courseTitle) return null;
  const line: React.CSSProperties = { margin: 0, fontSize: size, fontWeight: 600, color: palette.ink, textAlign: align, overflowWrap: 'anywhere', lineHeight: 1.4 };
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

export const ProjectTitle: React.FC<TitleProps> = ({ p, width, size = 38, align = 'left', maxLines = 6, maxHeight = 220, color, weight = 700, style }) => {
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
          lineHeight: 1.4,
          charWidth: CW,
        }),
        lineHeight: 1.4,
        ...style,
      }}
    >
      {p.data.projectTitle}
    </h3>
  );
};

/** Largest size for free-text uppercase headings (document type) so they fit `maxLines`. */
export function fitHeading(text: string, width: number, maxSize: number, minSize: number, maxLines: number): number {
  return fitFontSize(text, { maxSize, minSize, width, maxLines, charWidth: 0.78, lineHeight: 1.4 });
}

export type Who = 'by' | 'to';

export const partyItems = (p: LayoutProps, who: Who) => (who === 'by' ? buildSubmittedBy(p.data, p.visibility) : buildSubmittedTo(p.data, p.visibility));
export const hasParty = (p: LayoutProps, who: Who) => partyItems(p, who).length > 0;

interface PartyProps {
  p: LayoutProps;
  who: Who;
  title?: string;
  nameSize?: number;
  rowSize?: number;
  titleColor?: string;
  nameColor?: string;
  rowColor?: string;
  labelColor?: string;
  hideTitle?: boolean;
  style?: React.CSSProperties;
}

/** One party block (Submitted By or Submitted To). Renders nothing when it has no visible rows. */
export const PartyCol: React.FC<PartyProps> = ({ p, who, title, nameSize = 17, rowSize = 14, titleColor, nameColor, rowColor, labelColor, hideTitle, style }) => {
  const items = partyItems(p, who);
  if (items.length === 0) return null;
  const { palette, fonts } = p;
  return (
    <div style={{ minWidth: 0, textAlign: 'left', ...style }}>
      {!hideTitle && (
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
          {title ?? (who === 'by' ? 'Submitted By' : 'Submitted To')}
        </h4>
      )}
      <FieldList
        items={items}
        gap={4}
        nameStyle={{ fontSize: nameSize, fontWeight: 700, color: nameColor ?? palette.ink, lineHeight: 1.35 }}
        rowStyle={{ fontSize: rowSize, color: rowColor ?? palette.muted, lineHeight: 1.4 }}
        labelStyle={{ color: labelColor ?? nameColor ?? palette.ink }}
      />
    </div>
  );
};

interface DateProps {
  p: LayoutProps;
  align?: Align;
  /** Width of the rule when `options.dateBorder` is on. */
  ruleWidth?: number;
  valueColor?: string;
  style?: React.CSSProperties;
}

/** "Submission Date: value" on one line. */
export const DateLine: React.FC<DateProps> = ({ p, align = 'left', ruleWidth = 300, valueColor, style }) => {
  if (!p.visibility.submissionDate) return null;
  const { palette } = p;
  return (
    <p
      style={{
        margin: 0,
        fontSize: 15,
        fontWeight: 600,
        color: palette.ink,
        textAlign: align,
        overflowWrap: 'anywhere',
        lineHeight: 1.4,
        ...(p.options.dateBorder
          ? { borderTop: `2px solid ${palette.accent}`, paddingTop: 11, width: 'fit-content', minWidth: ruleWidth, maxWidth: '100%', boxSizing: 'border-box', marginLeft: align === 'right' ? 'auto' : 0 }
          : {}),
        ...style,
      }}
    >
      Submission Date: <span style={{ color: valueColor ?? palette.primary }}>{p.data.submissionDate}</span>
    </p>
  );
};

/** Date as a small stacked label above the value (for narrow columns and bands). */
export const DateBlock: React.FC<DateProps & { labelColor?: string }> = ({ p, align = 'left', valueColor, labelColor, style }) => {
  if (!p.visibility.submissionDate) return null;
  const { palette, fonts } = p;
  return (
    <div
      style={{
        textAlign: align,
        minWidth: 0,
        ...(p.options.dateBorder ? { borderTop: `2px solid ${palette.accent}`, paddingTop: 11 } : {}),
        ...style,
      }}
    >
      <h4 style={{ margin: '0 0 8px', fontFamily: fonts.heading, fontSize: 12.5, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: labelColor ?? palette.primary }}>
        Submission Date
      </h4>
      <p style={{ margin: 0, fontSize: 16, fontWeight: 700, color: valueColor ?? palette.ink, overflowWrap: 'anywhere', lineHeight: 1.4 }}>{p.data.submissionDate}</p>
    </div>
  );
};
