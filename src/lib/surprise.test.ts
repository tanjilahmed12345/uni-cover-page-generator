import { describe, expect, it } from 'vitest';
import { pickSurprise } from './surprise';
import { getLayout, layouts } from '@/layouts/registry';
import { getPalette } from '@/layouts/palettes';
import { formatCoverDate, parseCoverDate } from './coverDate';

describe('pickSurprise', () => {
  it('never returns the current layout and always returns known ids', () => {
    for (let i = 0; i < 200; i += 1) {
      const current = layouts[i % layouts.length].id;
      const pick = pickSurprise(current);
      expect(pick.layoutId).not.toBe(current);
      expect(getLayout(pick.layoutId)).toBeTruthy();
      expect(getPalette(pick.paletteId)).toBeTruthy();
    }
  });

  it('only pairs dark palettes with layouts that support them', () => {
    for (let i = 0; i < 300; i += 1) {
      const pick = pickSurprise(layouts[0].id);
      if (getPalette(pick.paletteId)!.isDark) expect(getLayout(pick.layoutId)!.supportsDark).toBe(true);
    }
  });

  it('is deterministic for a given random source', () => {
    expect(pickSurprise(layouts[0].id, () => 0)).toEqual(pickSurprise(layouts[0].id, () => 0));
    expect(pickSurprise(layouts[0].id, () => 0.999999).layoutId).toBe(layouts[layouts.length - 1].id);
  });
});

describe('cover date helpers', () => {
  it('round-trips the en-GB string format', () => {
    const date = new Date(2027, 4, 12);
    const text = formatCoverDate(date);
    expect(text).toBe('12/05/2027');
    expect(parseCoverDate(text)?.getTime()).toBe(date.getTime());
  });

  it('returns undefined for free text and impossible dates', () => {
    expect(parseCoverDate('Spring 2027')).toBeUndefined();
    expect(parseCoverDate('31/02/2027')).toBeUndefined();
    expect(parseCoverDate('')).toBeUndefined();
  });
});
