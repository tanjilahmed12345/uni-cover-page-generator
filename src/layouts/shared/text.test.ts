import { describe, expect, it } from 'vitest';
import { estimateLines, fitFontSize, textStyle } from './text';
import { fontPairs } from '../fonts';
import type { FontOverride } from '../types';

const AUTO: FontOverride = { size: 'auto', family: 'default', style: 'normal' };
const fonts = fontPairs[0];

describe('estimateLines', () => {
  it('counts a short text as one line', () => {
    expect(estimateLines('Hello world', 40)).toBe(1);
  });

  it('wraps on word boundaries', () => {
    expect(estimateLines('aaaa bbbb cccc', 9)).toBe(2);
    expect(estimateLines('aaaa bbbb cccc', 4)).toBe(3);
  });

  it('breaks words longer than a line', () => {
    expect(estimateLines('x'.repeat(25), 10)).toBe(3);
  });

  it('honours explicit newlines', () => {
    expect(estimateLines('a\nb\nc', 40)).toBe(3);
  });
});

describe('fitFontSize', () => {
  const base = { maxSize: 40, minSize: 16, width: 600, maxLines: 3 };

  it('keeps the max size for a short title', () => {
    expect(fitFontSize('Short title', base)).toBe(40);
  });

  it('shrinks as the title gets longer, never growing', () => {
    const sizes = [20, 60, 120, 200].map((n) => fitFontSize('word '.repeat(n / 5), base));
    for (let i = 1; i < sizes.length; i += 1) expect(sizes[i]).toBeLessThanOrEqual(sizes[i - 1]);
    expect(sizes[sizes.length - 1]).toBeLessThan(sizes[0]);
  });

  it('never goes below minSize, even if the text cannot fit', () => {
    expect(fitFontSize('word '.repeat(500), base)).toBe(16);
  });

  it('produces a size at which the estimate fits the line budget', () => {
    const text = 'Design and Development of a University Management System (UMS) with Realtime Analytics';
    const size = fitFontSize(text, base);
    expect(estimateLines(text, base.width / (size * 0.55))).toBeLessThanOrEqual(3);
  });

  it('respects a height budget', () => {
    const text = 'word '.repeat(40);
    const size = fitFontSize(text, { ...base, maxLines: 99, maxHeight: 120 });
    const lines = estimateLines(text, base.width / (size * 0.55));
    expect(lines * size * 1.2).toBeLessThanOrEqual(120);
  });

  it('handles empty text', () => {
    expect(fitFontSize('', base)).toBe(40);
  });
});

describe('textStyle', () => {
  const opts = { size: 32, family: 'heading' as const, width: 600, maxLines: 3 };

  it('uses the layout font and size by default', () => {
    const s = textStyle('Title', AUTO, fonts, opts);
    expect(s.fontFamily).toBe(fonts.heading);
    expect(s.fontSize).toBe(32);
    expect(s.fontStyle).toBe('normal');
  });

  it('applies family, style and size overrides', () => {
    const s = textStyle('Title', { size: 'lg', family: 'mono', style: 'italic' }, fonts, opts);
    expect(String(s.fontFamily)).toContain('monospace');
    expect(s.fontStyle).toBe('italic');
    expect(s.fontSize).toBeGreaterThan(32);
  });

  it('still clamps an enlarged size so a long title fits', () => {
    const long = 'A very long project title '.repeat(4);
    const small = textStyle(long, AUTO, fonts, opts).fontSize as number;
    const big = textStyle(long, { ...AUTO, size: 'xxl' }, fonts, opts).fontSize as number;
    expect(small).toBeLessThan(32);
    expect(big).toBeGreaterThanOrEqual(small);
    expect(estimateLines(long, 600 / (big * 0.55))).toBeLessThanOrEqual(3);
  });

  it('falls back to the heading font when the pair has no accent font', () => {
    expect(textStyle('x', AUTO, { ...fonts, accent: undefined }, { ...opts, family: 'accent' }).fontFamily).toBe(fonts.heading);
  });
});
