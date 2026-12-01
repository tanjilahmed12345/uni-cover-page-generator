import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  buildFontEmbedCSS,
  clearFontEmbedCache,
  collectFontFamilies,
  faceCoversText,
  parseFontFaces,
  parseUnicodeRange,
  selectFaces,
} from './embedFonts';

const GOOGLE_CSS = `
/* bengali */
@font-face {
  font-family: 'Noto Serif Bengali';
  font-style: normal;
  font-weight: 400;
  src: url(https://fonts.gstatic.com/s/bn.woff2) format('woff2');
  unicode-range: U+0951-0952, U+0964-0965, U+0980-09FE;
}
/* latin */
@font-face {
  font-family: 'Lato';
  font-style: normal;
  font-weight: 400;
  src: url(https://fonts.gstatic.com/s/lato-latin.woff2) format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+2000-206F;
}
/* latin-ext */
@font-face {
  font-family: 'Lato';
  font-style: normal;
  font-weight: 400;
  src: url(https://fonts.gstatic.com/s/lato-ext.woff2) format('woff2');
  unicode-range: U+0100-02BA, U+1E00-1E9F;
}
@font-face {
  font-family: "Plain";
  src: url('https://fonts.gstatic.com/s/plain.woff2');
}
`;

describe('parseUnicodeRange', () => {
  it('parses ranges, single code points and wildcards', () => {
    expect(parseUnicodeRange('U+0000-00FF, U+0131, U+4??')).toEqual([
      [0, 0xff],
      [0x131, 0x131],
      [0x400, 0x4ff],
    ]);
  });

  it('ignores garbage', () => {
    expect(parseUnicodeRange('nope, U+zz')).toEqual([]);
  });
});

describe('parseFontFaces', () => {
  it('extracts family, ranges and urls from every block', () => {
    const faces = parseFontFaces(GOOGLE_CSS);
    expect(faces.map((f) => f.family)).toEqual(['Noto Serif Bengali', 'Lato', 'Lato', 'Plain']);
    expect(faces[1].urls).toEqual(['https://fonts.gstatic.com/s/lato-latin.woff2']);
    expect(faces[1].ranges?.[0]).toEqual([0, 0xff]);
    expect(faces[3].ranges).toBeNull();
    expect(faces[3].urls).toEqual(['https://fonts.gstatic.com/s/plain.woff2']);
  });
});

describe('selectFaces', () => {
  const faces = parseFontFaces(GOOGLE_CSS);

  it('keeps only the requested families and the subsets the text needs', () => {
    const picked = selectFaces(faces, ['Lato'], 'Hello World 2024');
    expect(picked.map((f) => f.urls[0])).toEqual(['https://fonts.gstatic.com/s/lato-latin.woff2']);
  });

  it('adds the Bangla subset only when the text has Bangla', () => {
    const picked = selectFaces(faces, ['Noto Serif Bengali', 'lato'], 'বাংলা Hello');
    expect(picked.map((f) => f.urls[0]).sort()).toEqual([
      'https://fonts.gstatic.com/s/bn.woff2',
      'https://fonts.gstatic.com/s/lato-latin.woff2',
    ]);
  });

  it('includes faces without a unicode-range and ignores other families', () => {
    expect(selectFaces(faces, ['Plain'], 'x')).toHaveLength(1);
    expect(selectFaces(faces, ['Georgia'], 'x')).toHaveLength(0);
  });

  it('faceCoversText treats no range as covering everything', () => {
    expect(faceCoversText(faces[3], new Set([0x1f600]))).toBe(true);
    expect(faceCoversText(faces[1], new Set([0x1f600]))).toBe(false);
  });
});

describe('collectFontFamilies', () => {
  it('reads unquoted first-class family names from the element tree', () => {
    const root = document.createElement('div');
    root.style.fontFamily = "'Playfair Display', Georgia, serif";
    const child = document.createElement('span');
    child.style.fontFamily = '"Source Sans 3", Arial, sans-serif';
    root.appendChild(child);
    document.body.appendChild(root);
    const families = collectFontFamilies(root);
    root.remove();
    expect(families.has('Playfair Display')).toBe(true);
    expect(families.has('Source Sans 3')).toBe(true);
    expect(families.has('serif')).toBe(true);
  });
});

describe('buildFontEmbedCSS', () => {
  beforeEach(() => clearFontEmbedCache());

  const fakeFetch = (failUrl?: string) =>
    vi.fn(async (url: RequestInfo | URL) => {
      const u = String(url);
      if (u === failUrl) return { ok: false, status: 404 } as Response;
      if (u.startsWith('https://fonts.googleapis.com/')) return { ok: true, status: 200, text: async () => GOOGLE_CSS } as Response;
      return { ok: true, status: 200, blob: async () => new Blob([u], { type: 'font/woff2' }) } as Response;
    }) as unknown as typeof fetch;

  it('inlines the needed font files as data URLs and skips the rest', async () => {
    const fetcher = fakeFetch();
    const css = await buildFontEmbedCSS(['Lato'], 'Hello', { hrefs: ['https://fonts.googleapis.com/css2?family=Lato'], fetcher });
    expect(css).toContain('@font-face');
    expect(css).toContain('data:font/woff2;base64,');
    expect(css).not.toContain('https://fonts.gstatic.com');
    expect(css).not.toContain('Noto Serif Bengali');
    expect(fetcher).toHaveBeenCalledTimes(2); // the stylesheet and the one latin file
  });

  it('caches the stylesheet and font files between exports', async () => {
    const fetcher = fakeFetch();
    const opts = { hrefs: ['https://fonts.googleapis.com/css2?family=Lato'], fetcher };
    await buildFontEmbedCSS(['Lato'], 'Hello', opts);
    await buildFontEmbedCSS(['Lato'], 'Hello again', opts);
    expect(fetcher).toHaveBeenCalledTimes(2);
  });

  it('rejects when a needed font file cannot be fetched (so the caller falls back), and retries later', async () => {
    const bad = fakeFetch('https://fonts.gstatic.com/s/lato-latin.woff2');
    const opts = { hrefs: ['https://fonts.googleapis.com/css2?family=Lato'] };
    await expect(buildFontEmbedCSS(['Lato'], 'Hello', { ...opts, fetcher: bad })).rejects.toThrow(/404/);
    await expect(buildFontEmbedCSS(['Lato'], 'Hello', { ...opts, fetcher: fakeFetch() })).resolves.toContain('data:');
  });

  it('returns an empty string for system fonts only', async () => {
    const css = await buildFontEmbedCSS(['Georgia'], 'Hello', { hrefs: ['https://fonts.googleapis.com/css2?family=Lato'], fetcher: fakeFetch() });
    expect(css).toBe('');
  });
});
