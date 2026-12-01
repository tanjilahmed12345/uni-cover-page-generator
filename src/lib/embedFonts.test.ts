import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  buildFontEmbedCSS,
  clearFontEmbedCache,
  collectFontFamilies,
  faceCoversText,
  parseFontFaces,
  parseUnicodeRange,
  PIN_FONT_SIZE_ATTR,
  PIN_WIDTH_ATTR,
  PIN_WIDTH_SLACK_PX,
  pinFontSizes,
  pinTextWidths,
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

describe('unparseable unicode-range', () => {
  it('is treated as no range (covers everything), not as an empty range', () => {
    const [face] = parseFontFaces(
      `@font-face { font-family: 'X'; src: url(https://fonts.gstatic.com/x.woff2); unicode-range: nonsense; }`,
    );
    expect(face.ranges).toBeNull();
    expect(selectFaces([face], ['X'], 'Hello')).toHaveLength(1);
  });

  it('still keeps the parseable parts of a partly valid range', () => {
    const [face] = parseFontFaces(
      `@font-face { font-family: 'X'; src: url(https://fonts.gstatic.com/x.woff2); unicode-range: U+0041-005A, bad; }`,
    );
    expect(face.ranges).toEqual([[0x41, 0x5a]]);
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

describe('pinFontSizes', () => {
  const build = () => {
    const root = document.createElement('div');
    root.style.fontSize = '16px';
    const title = document.createElement('h1');
    title.style.fontSize = '52px';
    const small = document.createElement('p');
    small.style.fontSize = '15.5px';
    root.append(title, small);
    document.body.appendChild(root);
    return { root, title, small };
  };

  it('emits one !important rule per distinct size, with the exact size', () => {
    const { root } = build();
    const { css, unpin } = pinFontSizes(root);
    unpin();
    root.remove();
    const rules = css.split('\n').sort();
    expect(rules).toEqual(
      [
        `[${PIN_FONT_SIZE_ATTR}="15.5px"]{font-size:15.5px!important}`,
        `[${PIN_FONT_SIZE_ATTR}="16px"]{font-size:16px!important}`,
        `[${PIN_FONT_SIZE_ATTR}="52px"]{font-size:52px!important}`,
      ].sort(),
    );
  });

  it('stamps the root and its descendants and unpin removes the stamps', () => {
    const { root, title, small } = build();
    const { unpin } = pinFontSizes(root);
    expect(root.getAttribute(PIN_FONT_SIZE_ATTR)).toBe('16px');
    expect(title.getAttribute(PIN_FONT_SIZE_ATTR)).toBe('52px');
    expect(small.getAttribute(PIN_FONT_SIZE_ATTR)).toBe('15.5px');
    unpin();
    expect(root.querySelectorAll(`[${PIN_FONT_SIZE_ATTR}]`)).toHaveLength(0);
    expect(root.hasAttribute(PIN_FONT_SIZE_ATTR)).toBe(false);
    root.remove();
  });
});

describe('pinTextWidths', () => {
  const build = () => {
    const root = document.createElement('div');
    const line = document.createElement('p');
    line.style.width = '261.672px';
    line.textContent = 'Course Title: Software Engineering';
    const wrapper = document.createElement('div');
    wrapper.style.width = '300px';
    const empty = document.createElement('p');
    empty.style.width = '100px';
    empty.textContent = '   ';
    const auto = document.createElement('span');
    auto.textContent = 'inline text without a px width';
    wrapper.append(empty);
    root.append(line, wrapper, auto);
    document.body.appendChild(root);
    return { root, line, wrapper, empty, auto };
  };

  it('widens only blocks that hold text, by the slack, with an !important rule keyed to a stamp', () => {
    const { root, line, wrapper, empty, auto } = build();
    const { css, unpin } = pinTextWidths(root);
    const idx = line.getAttribute(PIN_WIDTH_ATTR);
    expect(idx).not.toBeNull();
    const expected = Number((261.672 + PIN_WIDTH_SLACK_PX).toFixed(3));
    expect(css.split('\n')).toEqual([`[${PIN_WIDTH_ATTR}="${idx}"]{width:${expected}px!important}`]);
    expect(wrapper.hasAttribute(PIN_WIDTH_ATTR)).toBe(false); // holds no text itself
    expect(empty.hasAttribute(PIN_WIDTH_ATTR)).toBe(false); // whitespace only
    expect(auto.hasAttribute(PIN_WIDTH_ATTR)).toBe(false); // computed width is not a px value
    unpin();
    expect(root.querySelectorAll(`[${PIN_WIDTH_ATTR}]`)).toHaveLength(0);
    root.remove();
  });
});

describe('pinTextWidths containers', () => {
  const textBlock = (width: string) => {
    const p = document.createElement('p');
    p.style.width = width;
    p.textContent = 'text';
    return p;
  };
  const container = (display: string, flexDirection: string, width: string, ...children: HTMLElement[]) => {
    const div = document.createElement('div');
    div.style.display = display;
    div.style.flexDirection = flexDirection;
    div.style.width = width;
    div.append(...children);
    return div;
  };
  const widthRuleFor = (css: string, el: Element) => {
    const idx = el.getAttribute(PIN_WIDTH_ATTR);
    const m = new RegExp(`\\[${PIN_WIDTH_ATTR}="${idx}"\\]\\{width:([\\d.]+)px!important\\}`).exec(css);
    return m ? Number(m[1]) : null;
  };

  it('widens a flex row wrapper by the sum of its children slack (a shrink-to-fit wrap row)', () => {
    const row = container('flex', 'row', '500.5px', textBlock('100px'), textBlock('200px'), textBlock('150px'));
    const root = document.createElement('div');
    root.appendChild(row);
    document.body.appendChild(root);
    const { css, unpin } = pinTextWidths(root);
    expect(widthRuleFor(css, row)).toBeCloseTo(500.5 + 3 * PIN_WIDTH_SLACK_PX, 3);
    unpin();
    root.remove();
  });

  it('widens column flex and block wrappers by the largest slack, and nests through several levels', () => {
    const row = container('flex', 'row', '300px', textBlock('100px'), textBlock('200px'));
    const column = container('flex', 'column', '300px', row, textBlock('300px'));
    const block = container('block', 'row', '300px', column);
    const root = document.createElement('div');
    root.appendChild(block);
    document.body.appendChild(root);
    const { css, unpin } = pinTextWidths(root);
    expect(widthRuleFor(css, row)).toBeCloseTo(300 + 2 * PIN_WIDTH_SLACK_PX, 3);
    expect(widthRuleFor(css, column)).toBeCloseTo(300 + 2 * PIN_WIDTH_SLACK_PX, 3);
    expect(widthRuleFor(css, block)).toBeCloseTo(300 + 2 * PIN_WIDTH_SLACK_PX, 3);
    unpin();
    root.remove();
  });

  it('never pins the root and leaves containers without text alone', () => {
    const empty = container('flex', 'row', '100px');
    const root = container('block', 'row', '794px', empty);
    document.body.appendChild(root);
    const { css, unpin } = pinTextWidths(root);
    expect(css).toBe('');
    expect(root.hasAttribute(PIN_WIDTH_ATTR)).toBe(false);
    unpin();
    root.remove();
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

  it('times out a stalled request, aborts it, and rejects so the caller falls back', async () => {
    let signal: AbortSignal | undefined;
    const stalled = vi.fn((_url: RequestInfo | URL, init?: RequestInit) => {
      signal = init?.signal ?? undefined;
      return new Promise<Response>(() => {}); // never settles
    }) as unknown as typeof fetch;
    await expect(
      buildFontEmbedCSS(['Lato'], 'Hello', { hrefs: ['https://fonts.googleapis.com/css2?family=Lato'], fetcher: stalled, timeoutMs: 20 }),
    ).rejects.toThrow(/timed out/);
    expect(signal?.aborted).toBe(true);
  });

  it('times out a stalled font file body too', async () => {
    const slowBody = vi.fn(async (url: RequestInfo | URL) => {
      if (String(url).startsWith('https://fonts.googleapis.com/')) return { ok: true, status: 200, text: async () => GOOGLE_CSS } as Response;
      return { ok: true, status: 200, blob: () => new Promise<Blob>(() => {}) } as Response;
    }) as unknown as typeof fetch;
    await expect(
      buildFontEmbedCSS(['Lato'], 'Hello', { hrefs: ['https://fonts.googleapis.com/css2?family=Lato'], fetcher: slowBody, timeoutMs: 20 }),
    ).rejects.toThrow(/timed out/);
  });

  it('refuses font files that are not on fonts.gstatic.com, without fetching them', async () => {
    const evil = `@font-face { font-family: 'Lato'; src: url(https://evil.example/x.woff2) format('woff2'); }`;
    const fetcher = vi.fn(async (url: RequestInfo | URL) => {
      if (String(url).startsWith('https://fonts.googleapis.com/')) return { ok: true, status: 200, text: async () => evil } as Response;
      return { ok: true, status: 200, blob: async () => new Blob(['x']) } as Response;
    }) as unknown as typeof fetch;
    await expect(
      buildFontEmbedCSS(['Lato'], 'Hello', { hrefs: ['https://fonts.googleapis.com/css2?family=Lato'], fetcher: fetcher }),
    ).rejects.toThrow(/unexpected origin/);
    expect(fetcher).toHaveBeenCalledTimes(1); // only the stylesheet
  });

  it('returns an empty string for system fonts only', async () => {
    const css = await buildFontEmbedCSS(['Georgia'], 'Hello', { hrefs: ['https://fonts.googleapis.com/css2?family=Lato'], fetcher: fakeFetch() });
    expect(css).toBe('');
  });
});
