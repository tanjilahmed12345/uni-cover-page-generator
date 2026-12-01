import type React from 'react';
import type { VisibilityState } from '@/types/cover-page';
import type { FieldItem } from '../shared/party';
import type { LogoProps, Palette } from '../types';

/** Helpers private to the academic pack. */

export const PAGE_WIDTH = 794;

/** True when the logo will actually render (visible, has a url and did not fail to load). */
export function logoShows(logo: LogoProps, visible: boolean): boolean {
  return visible && !!logo.url && !logo.error;
}

/** Full labels for table headers and form rows, keyed by the visibility key that owns the field. */
const LABELS: Partial<Record<keyof VisibilityState, string>> = {
  submittedByName: 'Name',
  submittedById: 'ID',
  submittedBySection: 'Section',
  submittedBySession: 'Session',
  submittedByProgram: 'Dept',
  submittedToName: 'Name',
  submittedToDesignation: 'Designation',
  submittedToDepartment: 'Department',
  submittedToUniversity: 'University',
};

export const labelOf = (item: FieldItem): string => LABELS[item.key] ?? item.label ?? '';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/**
 * "Month Year" from the free-text submission date. Understands dd/mm/yyyy (the app default),
 * ISO dates and "28 December 2026"; anything else is returned unchanged.
 */
export function formatMonthYear(text: string): string {
  const raw = text.trim();
  const dmy = /^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/.exec(raw);
  if (dmy) {
    const month = Number(dmy[2]);
    if (month >= 1 && month <= 12) return `${MONTHS[month - 1]} ${dmy[3]}`;
    return raw;
  }
  const iso = /^(\d{4})-(\d{2})-\d{2}/.exec(raw);
  if (iso) {
    const month = Number(iso[2]);
    if (month >= 1 && month <= 12) return `${MONTHS[month - 1]} ${iso[1]}`;
    return raw;
  }
  const patterns: [RegExp, number, number][] = [
    [/^\d{1,2}\s+([A-Za-z]{3,})\.?,?\s+(\d{4})$/, 1, 2], // 28 December 2026
    [/^([A-Za-z]{3,})\.?\s+\d{1,2},?\s+(\d{4})$/, 1, 2], // December 28, 2026
    [/^([A-Za-z]{3,})\.?,?\s+(\d{4})$/, 1, 2], // December 2026
  ];
  for (const [re, nameAt, yearAt] of patterns) {
    const m = re.exec(raw);
    if (!m) continue;
    const prefix = m[nameAt].toLowerCase().slice(0, 3);
    const month = MONTHS.find((name) => name.toLowerCase().startsWith(prefix));
    if (month) return `${month} ${m[yearAt]}`;
  }
  return raw;
}

/**
 * Grid "tables". These are div grids with role="table/row/cell" rather than <table> elements:
 * html2canvas mis-places text inside real table cells, and collapsed borders export doubled. The frame
 * draws its top and left edges and every cell its right and bottom edges, so each rule is drawn once.
 */
export function tableStyle(palette: Palette): React.CSSProperties {
  return {
    width: '100%',
    boxSizing: 'border-box',
    borderTop: `1px solid ${palette.primary}`,
    borderLeft: `1px solid ${palette.primary}`,
  };
}

/** One row of a grid table; `columns` is a grid-template-columns value. */
export function rowStyle(columns: string): React.CSSProperties {
  return { display: 'grid', gridTemplateColumns: columns };
}

/** Table cell style shared by the table-based layouts. */
export function cellStyle(palette: Palette, extra?: React.CSSProperties): React.CSSProperties {
  return {
    borderRight: `1px solid ${palette.primary}`,
    borderBottom: `1px solid ${palette.primary}`,
    padding: '10px 14px',
    minWidth: 0,
    boxSizing: 'border-box',
    textAlign: 'left',
    fontSize: 15,
    lineHeight: 1.4,
    color: palette.ink,
    overflowWrap: 'anywhere',
    ...extra,
  };
}

/** Shaded label / column-header cell. */
export function headCellStyle(palette: Palette, extra?: React.CSSProperties): React.CSSProperties {
  return cellStyle(palette, {
    background: palette.paperAlt,
    fontSize: 12.5,
    fontWeight: 600,
    letterSpacing: '0.07em',
    textTransform: 'uppercase',
    ...extra,
  });
}

/** Small uppercase letter-spaced label. */
export function caps(palette: Palette, size = 12, spacing = '0.16em', text?: string): React.CSSProperties {
  return {
    fontSize: size,
    ...track(text, spacing, true),
    fontWeight: 600,
    color: palette.muted,
  };
}

/**
 * Extra leading plus bottom padding for large headings set with `textStyle` in tall-bodied fonts
 * (Literata, IBM Plex Serif, Noto Serif Bengali): their glyph box is taller than the 1.25 line box,
 * which would otherwise count as overflow on the last line.
 */
export const headingRoom: React.CSSProperties = { lineHeight: 1.35, paddingBottom: '0.12em' };

/** Column widths (percent) for a one-row member table: wide name, wide ID and department, equal rest. */
export function columnShares(items: FieldItem[]): number[] {
  const weights = items.map((i) => (i.isName ? 1.9 : i.key === 'submittedById' ? 1.6 : i.key === 'submittedByProgram' ? 1.5 : 1));
  const total = weights.reduce((a, b) => a + b, 0) || 1;
  return weights.map((w) => (w / total) * 100);
}

const BENGALI = /[\u0980-\u09FF]/;

/** True when the text contains Bengali letters. */
export const hasBengali = (text?: string): boolean => !!text && BENGALI.test(text);

/**
 * Letter-spacing (and optional uppercase) for user-typed text. Bengali conjuncts and vowel signs are
 * shaped as clusters, so tracking or case transforms must be switched off when Bengali is present.
 */
export function track(text: string | undefined, spacing: string, upper = false): React.CSSProperties {
  if (hasBengali(text)) return {};
  return { letterSpacing: spacing, ...(upper ? { textTransform: 'uppercase' as const } : {}) };
}
