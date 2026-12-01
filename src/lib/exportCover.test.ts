import { describe, expect, it } from 'vitest';
import { safeFileName } from './exportCover';

describe('safeFileName', () => {
  it('replaces whitespace with underscores and appends _cover', () => {
    expect(safeFileName('My Project Title')).toBe('My_Project_Title_cover');
  });

  it('strips characters that are illegal in file names', () => {
    expect(safeFileName('a/b\\c:d*e?f"g<h>i|j')).toBe('abcdefghij_cover');
  });

  it('falls back when the title is empty', () => {
    expect(safeFileName('   ')).toBe('cover_cover');
  });

  it('keeps Bangla text and limits the length', () => {
    expect(safeFileName('বাংলা শিরোনাম')).toBe('বাংলা_শিরোনাম_cover');
    expect(safeFileName('x'.repeat(300)).length).toBeLessThanOrEqual(86);
  });
});
