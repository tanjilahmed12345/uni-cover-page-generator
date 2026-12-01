import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { Field } from '../shared/fields';
import { buildSubmittedBy, buildSubmittedTo, type FieldItem } from '../shared/party';
import { textStyle } from '../shared/text';

/**
 * Building blocks shared by the modern-pack layouts. Everything here takes colours from the palette
 * and fonts from the font pair; nothing renders when its content is hidden or empty.
 */

export const PAGE_W = 794;
export const PAGE_H = 1123;

/** True when the field is switched on AND has text, so empty wrappers can be skipped. */
export const filled = (flag: boolean, text: string) => flag && text.trim() !== '';

/** What is actually going to be shown, resolved once per layout. */
export function derive({ data, visibility: v, logo }: LayoutProps) {
  const hasUni = filled(v.universityName, data.universityName);
  const hasDoc = filled(v.documentType, data.documentType);
  const hasCode = filled(v.courseCode, data.courseCode);
  const hasCourseTitle = filled(v.courseTitle, data.courseTitle);
  return {
    hasUni,
    hasDoc,
    hasCode,
    hasCourseTitle,
    hasCourse: hasCode || hasCourseTitle,
    hasTitle: filled(v.projectTitle, data.projectTitle),
    hasDate: filled(v.submissionDate, data.submissionDate),
    hasLogo: v.logo && !!logo.url && !logo.error,
    by: buildSubmittedBy(data, v),
    to: buildSubmittedTo(data, v),
  };
}
export type Derived = ReturnType<typeof derive>;

/** `#rrggbb` + alpha -> `rgba()` so gradients can fade to a transparent version of the same colour. */
export function withAlpha(hex: string, alpha: number): string {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

/** Small uppercase tracked label (COURSE, SUBMITTED BY ...). */
export const Label: React.FC<{
  fonts: LayoutProps['fonts'];
  color: string;
  size?: number;
  opacity?: number;
  tracking?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ fonts, color, size = 11, opacity, tracking = '0.16em', style, children }) => (
  <p
    style={{
      margin: 0,
      fontFamily: fonts.body,
      fontSize: size,
      fontWeight: 700,
      letterSpacing: tracking,
      textTransform: 'uppercase',
      lineHeight: 1.35,
      color,
      opacity,
      overflowWrap: 'anywhere',
      ...style,
    }}
  >
    {children}
  </p>
);

/** Thin horizontal line. Drawn as a filled box with opacity so it works on any background. */
export const Hair: React.FC<{ color: string; opacity?: number; thickness?: number; style?: React.CSSProperties }> = ({
  color,
  opacity = 0.22,
  thickness = 1,
  style,
}) => <div aria-hidden="true" style={{ height: thickness, background: color, opacity, flexShrink: 0, ...style }} />;

interface TitleOpts {
  color: string;
  size: number;
  width: number;
  maxLines?: number;
  maxHeight?: number;
  weight?: number;
  charWidth?: number;
  tracking?: string;
  style?: React.CSSProperties;
}

/** University name through textStyle (so size/family/style overrides and fitting apply). */
export const UniversityName: React.FC<{ p: LayoutProps } & TitleOpts> = ({ p, color, size, width, maxLines = 2, maxHeight, weight = 700, charWidth = 0.6, tracking, style }) => (
  <h2
    style={{
      margin: 0,
      color,
      letterSpacing: tracking,
      ...textStyle(p.data.universityName, p.overrides.universityName, p.fonts, {
        size,
        family: 'heading',
        weight,
        width,
        maxLines,
        maxHeight,
        charWidth,
      }),
      ...style,
    }}
  >
    {p.data.universityName}
  </h2>
);

/** Project title through textStyle. */
export const ProjectTitle: React.FC<{ p: LayoutProps } & TitleOpts> = ({ p, color, size, width, maxLines = 5, maxHeight, weight = 800, charWidth = 0.6, tracking = '-0.015em', style }) => (
  <h1
    style={{
      margin: 0,
      color,
      letterSpacing: tracking,
      ...textStyle(p.data.projectTitle, p.overrides.projectTitle, p.fonts, {
        size,
        family: 'heading',
        weight,
        width,
        maxLines,
        maxHeight,
        charWidth,
      }),
      ...style,
    }}
  >
    {p.data.projectTitle}
  </h1>
);

/** Free-text document type as a small tracked label; wraps when long. */
export const DocType: React.FC<{ p: LayoutProps; color: string; size?: number; opacity?: number; style?: React.CSSProperties }> = ({
  p,
  color,
  size = 13,
  opacity,
  style,
}) => (
  <Label fonts={p.fonts} color={color} size={size} opacity={opacity} tracking="0.14em" style={style}>
    {p.data.documentType}
  </Label>
);

/** Logo inside a rounded paper-coloured tile (stays legible on any fill). Renders nothing without a logo. */
export const LogoTile: React.FC<{
  p: LayoutProps;
  maxSize?: number;
  pad?: number;
  radius?: number;
  shadow?: boolean;
  style?: React.CSSProperties;
}> = ({ p, maxSize = 100, pad = 12, radius = 16, shadow = false, style }) => {
  if (!derive(p).hasLogo) return null;
  return (
    <div
      style={{
        background: p.palette.paper,
        borderRadius: radius,
        padding: pad,
        display: 'inline-flex',
        alignSelf: 'flex-start',
        flexShrink: 0,
        boxShadow: shadow ? '0 10px 28px rgba(10, 16, 30, 0.18)' : undefined,
        ...style,
      }}
    >
      <Logo logo={p.logo} visible={p.visibility.logo} maxSize={maxSize} />
    </div>
  );
};

interface PartyColors {
  title: string;
  name: string;
  row: string;
  label: string;
}

/** One party (Submitted by / Submitted to) as a stacked list. Renders nothing when empty. */
export const Party: React.FC<{
  fonts: LayoutProps['fonts'];
  title: string;
  items: FieldItem[];
  colors: PartyColors;
  nameSize?: number;
  rowSize?: number;
  gap?: number;
  titleOpacity?: number;
  style?: React.CSSProperties;
}> = ({ fonts, title, items, colors, nameSize = 18, rowSize = 14, gap = 4, titleOpacity, style }) => {
  if (items.length === 0) return null;
  return (
    <section style={{ minWidth: 0, ...style }}>
      {title !== '' && (
        <Label fonts={fonts} color={colors.title} opacity={titleOpacity} style={{ marginBottom: 9 }}>
          {title}
        </Label>
      )}
      <div style={{ display: 'flex', flexDirection: 'column', gap }}>
        {items.map((item) => (
          <Field
            key={item.key}
            label={item.label}
            value={item.value}
            style={
              item.isName
                ? { fontFamily: fonts.heading, fontSize: nameSize, fontWeight: 700, lineHeight: 1.25, color: colors.name, marginBottom: 2 }
                : { fontSize: rowSize, fontWeight: 500, lineHeight: 1.4, color: colors.row }
            }
            labelStyle={{ fontWeight: 700, color: colors.label }}
          />
        ))}
      </div>
    </section>
  );
};

/** Course code + title as one block. */
export const CourseBlock: React.FC<{
  p: LayoutProps;
  d: Derived;
  codeColor: string;
  titleColor: string;
  codeSize?: number;
  titleSize?: number;
  style?: React.CSSProperties;
}> = ({ p, d, codeColor, titleColor, codeSize = 24, titleSize = 16, style }) => {
  if (!d.hasCourse) return null;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0, ...style }}>
      {d.hasCode && (
        <p style={{ margin: 0, fontFamily: p.fonts.heading, fontSize: codeSize, fontWeight: 700, lineHeight: 1.15, color: codeColor, overflowWrap: 'anywhere' }}>
          {p.data.courseCode}
        </p>
      )}
      {d.hasCourseTitle && (
        <p style={{ margin: 0, fontSize: titleSize, fontWeight: 500, lineHeight: 1.35, color: titleColor, overflowWrap: 'anywhere' }}>
          {p.data.courseTitle}
        </p>
      )}
    </div>
  );
};

/** Submission date with the optional rule above it (options.dateBorder). */
export const DateBlock: React.FC<{
  p: LayoutProps;
  d: Derived;
  label?: string;
  labelColor: string;
  valueColor: string;
  ruleColor: string;
  size?: number;
  labelOpacity?: number;
  style?: React.CSSProperties;
}> = ({ p, d, label = 'Submission date', labelColor, valueColor, ruleColor, size = 17, labelOpacity, style }) => {
  if (!d.hasDate) return null;
  return (
    <div style={style}>
      {p.options.dateBorder && <Hair color={ruleColor} opacity={0.55} thickness={2} style={{ marginBottom: 14 }} />}
      <Label fonts={p.fonts} color={labelColor} opacity={labelOpacity} style={{ marginBottom: 5 }}>
        {label}
      </Label>
      <p style={{ margin: 0, fontSize: size, fontWeight: 600, lineHeight: 1.3, color: valueColor }}>{p.data.submissionDate}</p>
    </div>
  );
};
