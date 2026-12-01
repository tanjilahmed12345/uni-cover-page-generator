import type React from 'react';
import type { LayoutProps } from '../types';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';
import type { FieldItem } from '../shared/party';

/** Non-component helpers private to the classic pack (components live in parts.tsx). */

export const PAGE_W = 794;
export const PAGE_H = 1123;

export const logoShown = (p: Pick<LayoutProps, 'visibility' | 'logo'>): boolean =>
  p.visibility.logo && !!p.logo.url && !p.logo.error;

export const filled = (s: string): boolean => s.trim() !== '';

/** Small tracked label, e.g. "SUBMITTED BY". */
export const labelStyle = (p: LayoutProps, size = 13, color?: string): React.CSSProperties => ({
  fontFamily: p.fonts.body,
  fontSize: size,
  fontWeight: 500,
  letterSpacing: '0.2em',
  textTransform: 'uppercase',
  color: color ?? p.palette.muted,
  lineHeight: 1.3,
});

export interface CourseRow {
  key: 'courseCode' | 'courseTitle';
  label: string;
  value: string;
}

/** Visible, non-empty course rows. Both fields are separate and each must render. */
export const courseRows = (p: LayoutProps): CourseRow[] => {
  const rows: CourseRow[] = [];
  if (p.visibility.courseCode && filled(p.data.courseCode)) rows.push({ key: 'courseCode', label: 'Course Code', value: p.data.courseCode });
  if (p.visibility.courseTitle && filled(p.data.courseTitle)) rows.push({ key: 'courseTitle', label: 'Course Title', value: p.data.courseTitle });
  return rows;
};

export const partyBy = (p: LayoutProps): FieldItem[] => buildSubmittedBy(p.data, p.visibility);
export const partyTo = (p: LayoutProps): FieldItem[] => buildSubmittedTo(p.data, p.visibility);


/** Five-pointed star path centred at (cx, cy). */
export const starPath = (cx: number, cy: number, outer: number, inner: number): string => {
  const pts: string[] = [];
  for (let i = 0; i < 10; i += 1) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`);
  }
  return `M${pts.join(' L')} Z`;
};
