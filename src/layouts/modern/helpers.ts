import type { LayoutProps } from '../types';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';

/** Non-component helpers shared by the modern-pack layouts. */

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
