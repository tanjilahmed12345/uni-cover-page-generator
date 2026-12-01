import { describe, expect, it } from 'vitest';
import { formatMonthYear } from './common';

describe('formatMonthYear', () => {
  it('formats the app default dd/mm/yyyy', () => {
    expect(formatMonthYear('02/12/2026')).toBe('December 2026');
    expect(formatMonthYear('5-1-2027')).toBe('January 2027');
  });

  it('formats ISO and named dates', () => {
    expect(formatMonthYear('2026-03-09')).toBe('March 2026');
    expect(formatMonthYear('28 December 2026')).toBe('December 2026');
    expect(formatMonthYear('Sep 14, 2026')).toBe('September 2026');
    expect(formatMonthYear('March 2026')).toBe('March 2026');
  });

  it('returns unrecognised text unchanged', () => {
    expect(formatMonthYear('Spring semester')).toBe('Spring semester');
    expect(formatMonthYear('31/13/2026')).toBe('31/13/2026');
    expect(formatMonthYear('')).toBe('');
  });
});
