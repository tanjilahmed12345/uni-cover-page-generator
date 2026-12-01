import React from 'react';
import type { LayoutProps } from '../types';
import type { FieldItem } from '../shared/party';
import { textStyle } from '../shared/text';
import { filled } from './helpers';

/** Components private to the classic pack (kept local so pack coders never touch shared/*). */

interface TextOpts {
  p: LayoutProps;
  size: number;
  width: number;
  maxLines?: number;
  maxHeight?: number;
  charWidth?: number;
  weight?: number | string;
  family?: 'heading' | 'body' | 'accent';
  color?: string;
  style?: React.CSSProperties;
}

/** University name, always through textStyle so the user's overrides and the fit apply. */
export const UniName: React.FC<TextOpts> = ({
  p,
  size,
  width,
  maxLines = 2,
  maxHeight,
  charWidth = 0.6,
  weight = 700,
  family = 'heading',
  color,
  style,
}) => {
  if (!p.visibility.universityName || !filled(p.data.universityName)) return null;
  return (
    <h1
      style={{
        margin: 0,
        color: color ?? p.palette.primary,
        ...textStyle(p.data.universityName, p.overrides.universityName, p.fonts, {
          size,
          family,
          weight,
          width,
          maxLines,
          maxHeight,
          charWidth,
        }),
        lineHeight: 1.3,
        ...style,
      }}
    >
      {p.data.universityName}
    </h1>
  );
};

/** Project title, always through textStyle. */
export const ProjectTitle: React.FC<TextOpts> = ({
  p,
  size,
  width,
  maxLines = 5,
  maxHeight = 260,
  charWidth = 0.58,
  weight = 700,
  family = 'heading',
  color,
  style,
}) => {
  if (!p.visibility.projectTitle || !filled(p.data.projectTitle)) return null;
  return (
    <h2
      style={{
        margin: 0,
        color: color ?? p.palette.primary,
        ...textStyle(p.data.projectTitle, p.overrides.projectTitle, p.fonts, {
          size,
          family,
          weight,
          width,
          maxLines,
          maxHeight,
          charWidth,
        }),
        lineHeight: 1.3,
        ...style,
      }}
    >
      {p.data.projectTitle}
    </h2>
  );
};

/** Free-text document type, wrapping and shrinking so a long custom title fits `width`. */
export const DocType: React.FC<{
  p: LayoutProps;
  size: number;
  width: number;
  maxLines?: number;
  family?: 'heading' | 'body' | 'accent';
  charWidth?: number;
  style?: React.CSSProperties;
}> = ({ p, size, width, maxLines = 2, family = 'heading', charWidth = 0.62, style }) => {
  if (!p.visibility.documentType || !filled(p.data.documentType)) return null;
  const base = family === 'accent' ? p.fonts.accent ?? p.fonts.heading : p.fonts[family];
  // Reuse the fit logic (no user override applies to the document type).
  const fitted = textStyle(
    p.data.documentType,
    { size: 'auto', family: 'default', style: 'normal' },
    p.fonts,
    { size, family, width, maxLines, charWidth, minSize: size * 0.6 },
  );
  return (
    <h3
      style={{
        margin: 0,
        color: p.palette.primary,
        fontWeight: 600,
        ...fitted,
        lineHeight: 1.3,
        fontFamily: base,
        ...style,
      }}
    >
      {p.data.documentType}
    </h3>
  );
};

/** Name and detail rows stacked; names strong, details muted. */
export const PartyLines: React.FC<{
  p: LayoutProps;
  items: FieldItem[];
  align?: 'left' | 'center' | 'right';
  nameSize?: number;
  rowSize?: number;
  gap?: number;
  style?: React.CSSProperties;
}> = ({ p, items, align = 'left', nameSize = 20, rowSize = 17, gap = 3, style }) => {
  if (items.length === 0) return null;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap, textAlign: align, fontFamily: p.fonts.body, ...style }}>
      {items.map((item) => (
        <p
          key={item.key}
          style={{
            margin: 0,
            overflowWrap: 'anywhere',
            lineHeight: 1.3,
            fontSize: item.isName ? nameSize : rowSize,
            fontWeight: item.isName ? 700 : 400,
            color: item.isName ? p.palette.ink : p.palette.muted,
          }}
        >
          {item.label && <span style={{ color: p.palette.primary, fontWeight: 500 }}>{item.label}: </span>}
          {item.value}
          {item.suffix}
        </p>
      ))}
    </div>
  );
};

/** Date line with the optional border above it (options.dateBorder). */
export const DateLine: React.FC<{
  p: LayoutProps;
  align?: 'left' | 'center' | 'right';
  size?: number;
  label?: string;
  width?: number | string;
  style?: React.CSSProperties;
}> = ({ p, align = 'center', size = 18, label = 'Submission Date', width, style }) => {
  if (!p.visibility.submissionDate || !filled(p.data.submissionDate)) return null;
  return (
    <div
      style={{
        width,
        textAlign: align,
        borderTop: p.options.dateBorder ? `1px solid ${p.palette.accent}` : undefined,
        paddingTop: p.options.dateBorder ? 14 : 0,
        ...style,
      }}
    >
      <p style={{ margin: 0, fontFamily: p.fonts.body, fontSize: size, color: p.palette.ink, lineHeight: 1.3 }}>
        <span style={{ color: p.palette.primary, fontWeight: 500 }}>{label}:</span> {p.data.submissionDate}
      </p>
    </div>
  );
};

/** Line - diamond - line ornament. */
export const DiamondRule: React.FC<{ line: string; gem: string; width?: number; style?: React.CSSProperties }> = ({
  line,
  gem,
  width = 200,
  style,
}) => (
  <svg aria-hidden="true" width={width} height={14} viewBox={`0 0 ${width} 14`} style={{ display: 'block', flexShrink: 0, ...style }}>
    <line x1={0} y1={7} x2={width / 2 - 14} y2={7} stroke={line} strokeWidth={1} />
    <line x1={width / 2 + 14} y1={7} x2={width} y2={7} stroke={line} strokeWidth={1} />
    <rect x={width / 2 - 5} y={2} width={10} height={10} transform={`rotate(45 ${width / 2} 7)`} fill={gem} />
    <circle cx={width / 2 - 14} cy={7} r={1.8} fill={gem} />
    <circle cx={width / 2 + 14} cy={7} r={1.8} fill={gem} />
  </svg>
);

/** Name on one line, the remaining rows joined into a wrapping line ("ID: 1 · Section: A"). */
export const PartyInline: React.FC<{
  p: LayoutProps;
  items: FieldItem[];
  align?: 'left' | 'center' | 'right';
  nameSize?: number;
  rowSize?: number;
  style?: React.CSSProperties;
}> = ({ p, items, align = 'center', nameSize = 21, rowSize = 16.5, style }) => {
  if (items.length === 0) return null;
  const names = items.filter((i) => i.isName);
  const rest = items.filter((i) => !i.isName);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 3, textAlign: align, fontFamily: p.fonts.body, ...style }}>
      {names.map((n) => (
        <p key={n.key} style={{ margin: 0, fontSize: nameSize, fontWeight: 700, color: p.palette.ink, lineHeight: 1.3, overflowWrap: 'anywhere' }}>
          {n.value}
        </p>
      ))}
      {rest.length > 0 && (
        <p style={{ margin: 0, fontSize: rowSize, color: p.palette.muted, lineHeight: 1.4, overflowWrap: 'anywhere' }}>
          {rest.map((r, i) => (
            <React.Fragment key={r.key}>
              {i > 0 && (r.suffix !== undefined || rest[i - 1].suffix !== undefined ? ' ' : ' · ')}
              {r.label && <span style={{ color: p.palette.primary, fontWeight: 500 }}>{r.label}: </span>}
              {r.value}
              {r.suffix}
            </React.Fragment>
          ))}
        </p>
      )}
    </div>
  );
};
