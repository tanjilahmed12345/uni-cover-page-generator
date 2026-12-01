import type React from 'react';
import type { FontOverride, FontPair, FontSizeKey } from '../types';

export const FONT_SIZE_SCALE: Record<FontSizeKey, number> = {
  xs: 0.7,
  sm: 0.85,
  auto: 1,
  lg: 1.2,
  xl: 1.45,
  xxl: 1.8,
};

export const GENERIC_FAMILIES = {
  serif: "Georgia, 'Times New Roman', serif",
  sans: "'Helvetica Neue', Arial, sans-serif",
  mono: "ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace",
} as const;

const BENGALI = /[\u0980-\u09FF]/;

/** True when the text contains Bengali letters, digits or signs (Unicode block U+0980 to U+09FF). */
export const hasBengali = (text?: string | null): boolean => !!text && BENGALI.test(text);

/**
 * Letter-spacing (and optional uppercase) for **user-entered** text. Bengali conjuncts and vowel signs
 * are shaped as clusters, so tracking (positive or negative) and case transforms pull them apart or
 * garble them; this returns `{}` when `text` contains any Bengali. Latin-only text gets the spacing as
 * given, so English output is unchanged. Static English labels do not need it.
 *
 *   <h2 style={{ ...trackingFor(data.documentType, '0.2em', true) }}>{data.documentType}</h2>
 */
export function trackingFor(text: string | null | undefined, spacing: string, upper = false): React.CSSProperties {
  if (hasBengali(text)) return {};
  return { letterSpacing: spacing, ...(upper ? { textTransform: 'uppercase' as const } : {}) };
}

/** `text-transform: uppercase` for user-entered text, omitted for Bengali (see `trackingFor`). */
export function upperFor(text: string | null | undefined): React.CSSProperties {
  return hasBengali(text) ? {} : { textTransform: 'uppercase' };
}

/**
 * Drops `letterSpacing` and `textTransform` from a style object when `text` contains Bengali. For
 * components that accept a caller-supplied `style` and render user text with it.
 */
export function bengaliSafe(text: string | null | undefined, style?: React.CSSProperties): React.CSSProperties | undefined {
  if (!style || !hasBengali(text)) return style;
  const { letterSpacing: _ls, textTransform: _tt, ...rest } = style;
  return rest;
}

export interface FitOptions {
  /** Largest font size in px (before the user's size override is applied by `textStyle`). */
  maxSize: number;
  /** Never go below this size, even if the text still overflows. */
  minSize: number;
  /** Width in px of the box the text wraps in. */
  width: number;
  /** Maximum number of lines allowed. Default 3. */
  maxLines?: number;
  /** Average glyph width as a fraction of font size. 0.55 suits bold mixed-case text; use ~0.7 for uppercase. */
  charWidth?: number;
  /** Optional height budget in px (lines * size * lineHeight must fit). */
  maxHeight?: number;
  lineHeight?: number;
}

/** Simulates word wrapping at `charsPerLine` and returns the number of lines the text needs. */
export function estimateLines(text: string, charsPerLine: number): number {
  const cpl = Math.max(1, Math.floor(charsPerLine));
  let lines = 0;
  for (const paragraph of text.split('\n')) {
    const words = paragraph.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      lines += 1;
      continue;
    }
    let current = 0;
    let used = 1;
    for (const word of words) {
      if (word.length > cpl) {
        // Long unbroken word: it will be broken across lines.
        const extra = Math.ceil(word.length / cpl);
        used += current > 0 ? extra : extra - 1;
        current = word.length % cpl || cpl;
        continue;
      }
      if (current === 0) current = word.length;
      else if (current + 1 + word.length <= cpl) current += 1 + word.length;
      else {
        used += 1;
        current = word.length;
      }
    }
    lines += used;
  }
  return lines;
}

/**
 * Largest integer font size (px) between minSize and maxSize at which `text` fits in `width`
 * within `maxLines` (and `maxHeight` if given). Deterministic, no DOM measurement, so it works in
 * thumbnails, the offscreen export copy and tests alike.
 */
export function fitFontSize(text: string, opts: FitOptions): number {
  const { maxSize, minSize, width, maxLines = 3, charWidth = 0.55, maxHeight, lineHeight = 1.2 } = opts;
  const start = Math.max(Math.floor(maxSize), Math.ceil(minSize));
  const floor = Math.ceil(minSize);
  for (let size = start; size > floor; size -= 1) {
    const lines = estimateLines(text, width / (size * charWidth));
    if (lines <= maxLines && (maxHeight === undefined || lines * size * lineHeight <= maxHeight)) {
      return size;
    }
  }
  return floor;
}

export interface TextStyleOptions extends Omit<FitOptions, 'maxSize' | 'minSize'> {
  /** Layout's natural size for this text in px. The override scales it. */
  size: number;
  /** Lower bound; defaults to 55% of `size`. */
  minSize?: number;
  /** Which font of the active pair the layout uses by default. */
  family: 'heading' | 'body' | 'accent';
  weight?: number | string;
  /** Skip fitting (single short line such as a label). */
  noFit?: boolean;
}

/**
 * Builds the inline style for a user-customisable text (university name, project title):
 * applies the size/family/style override, then clamps the size so the text fits its box.
 * It never sets letter-spacing, text-transform or small-caps, so it is already Bengali-safe; add
 * tracking on top with `trackingFor`.
 */
export function textStyle(
  text: string,
  override: FontOverride,
  fonts: FontPair,
  opts: TextStyleOptions,
): React.CSSProperties {
  const { size, family, weight, noFit, minSize, ...fit } = opts;
  const scaled = size * FONT_SIZE_SCALE[override.size];
  const fontSize = noFit
    ? Math.round(scaled)
    : fitFontSize(text, { ...fit, maxSize: scaled, minSize: Math.min(minSize ?? size * 0.55, scaled) });
  const base = family === 'accent' ? fonts.accent ?? fonts.heading : fonts[family];
  return {
    fontFamily: override.family === 'default' ? base : GENERIC_FAMILIES[override.family],
    fontStyle: override.style,
    fontSize,
    fontWeight: weight,
    lineHeight: 1.25,
    overflowWrap: 'anywhere',
  };
}
