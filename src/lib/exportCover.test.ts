import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const toCanvasMock = vi.fn();
const html2canvasMock = vi.fn();
const buildFontEmbedCSSMock = vi.fn();

vi.mock('html-to-image', () => ({ toCanvas: (...args: unknown[]) => toCanvasMock(...args) }));
vi.mock('html2canvas', () => ({ default: (...args: unknown[]) => html2canvasMock(...args) }));
vi.mock('@/lib/embedFonts', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/lib/embedFonts')>()),
  buildFontEmbedCSS: (...args: unknown[]) => buildFontEmbedCSSMock(...args),
}));

import { layouts } from '@/layouts/registry';
import { getPalette } from '@/layouts/palettes';
import { getFontPair } from '@/layouts/fonts';
import { DEFAULT_COVER_DATA, DEFAULT_OVERRIDES, DEFAULT_VISIBILITY } from '@/constants/cover-page';
import type { CoverCanvasProps } from '@/layouts/CoverCanvas';
import { PIN_FONT_SIZE_ATTR, PIN_WIDTH_ATTR } from '@/lib/embedFonts';
import { CAPTURE_TIMEOUT_MS, canvasToPdf, exportImage, isBlankCanvas, renderCoverToCanvas, safeFileName, withTimeout } from './exportCover';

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

const layout = layouts[0];
const props: CoverCanvasProps = {
  layout,
  data: DEFAULT_COVER_DATA,
  visibility: DEFAULT_VISIBILITY,
  palette: getPalette(layout.defaultPaletteId)!,
  fonts: getFontPair(layout.defaultFontPairId)!,
  overrides: { ...DEFAULT_OVERRIDES },
  options: { dateBorder: false },
};

/** jsdom has no 2D context: fake one whose pixels are flat (blank) or varied (real content). */
function stubContext(blank: boolean) {
  const data = new Uint8ClampedArray(48 * 68 * 4);
  if (!blank) data[8] = 200; // one differing pixel is enough
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(
    () => ({ drawImage: vi.fn(), getImageData: () => ({ data }) }) as unknown as CanvasRenderingContext2D,
  );
}

const PNG_1X1 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';

function fakeCanvas(mime: string | null = null) {
  return {
    width: 1588,
    height: 2246,
    toDataURL: vi.fn((type?: string) => `data:${mime ?? type};base64,${PNG_1X1}`),
  } as unknown as HTMLCanvasElement;
}

beforeEach(() => {
  toCanvasMock.mockReset();
  html2canvasMock.mockReset();
  buildFontEmbedCSSMock.mockReset().mockResolvedValue('@font-face{}');
  vi.spyOn(console, 'warn').mockImplementation(() => {});
  // jsdom never loads images, so the export's wait-for-images step would hang on the logo.
  vi.spyOn(HTMLImageElement.prototype, 'complete', 'get').mockReturnValue(true);
  stubContext(false);
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('withTimeout', () => {
  it('passes the value through and clears its timer', async () => {
    vi.useFakeTimers();
    try {
      await expect(withTimeout(Promise.resolve(7), 1000, 'x')).resolves.toBe(7);
      expect(vi.getTimerCount()).toBe(0);
    } finally {
      vi.useRealTimers();
    }
  });

  it('rejects after the limit and ignores a late rejection of the original promise', async () => {
    vi.useFakeTimers();
    try {
      let rejectLate!: (e: Error) => void;
      const slow = new Promise<never>((_, reject) => {
        rejectLate = reject;
      });
      const guarded = withTimeout(slow, 500, 'render');
      const assertion = expect(guarded).rejects.toThrow('render timed out after 500 ms');
      await vi.advanceTimersByTimeAsync(501);
      await assertion;
      rejectLate(new Error('late')); // must not become an unhandled rejection
      await Promise.resolve();
    } finally {
      vi.useRealTimers();
    }
  });
});

describe('isBlankCanvas', () => {
  it('detects a flat image and real content', () => {
    stubContext(true);
    expect(isBlankCanvas(fakeCanvas())).toBe(true);
    stubContext(false);
    expect(isBlankCanvas(fakeCanvas())).toBe(false);
  });
});

describe('renderCoverToCanvas', () => {
  it('uses html-to-image at the A4 native size and scale 2 with the embedded fonts, and not html2canvas', async () => {
    const canvas = fakeCanvas();
    let stampedDuringCapture = 0;
    toCanvasMock.mockImplementation((node: HTMLElement) => {
      stampedDuringCapture = node.querySelectorAll(`[${PIN_FONT_SIZE_ATTR}]`).length;
      return Promise.resolve(canvas);
    });
    await expect(renderCoverToCanvas(props)).resolves.toBe(canvas);
    expect(toCanvasMock).toHaveBeenCalledTimes(1);
    const [node, options] = toCanvasMock.mock.calls[0];
    expect((node as HTMLElement).getAttribute('data-cover-canvas')).toBe(layout.id);
    expect(options).toMatchObject({ pixelRatio: 2, width: 794, height: 1123, backgroundColor: props.palette.paper });
    // The embedded font CSS comes first, followed by the exact-font-size rules.
    expect(options.fontEmbedCSS).toMatch(/^@font-face\{\}\n/);
    expect(options.fontEmbedCSS).toContain(`[${PIN_FONT_SIZE_ATTR}=`);
    expect(options.fontEmbedCSS).toContain('{font-size:');
    expect(options.fontEmbedCSS).toContain('!important}');
    // (Width rules need real layout; jsdom has none, so those are covered in embedFonts.test.ts.)
    // Elements carry the size stamp while html-to-image clones them, and the stamps are gone afterwards.
    expect(stampedDuringCapture).toBeGreaterThan(0);
    expect((node as HTMLElement).hasAttribute(PIN_FONT_SIZE_ATTR)).toBe(false);
    expect((node as HTMLElement).querySelectorAll(`[${PIN_FONT_SIZE_ATTR}], [${PIN_WIDTH_ATTR}]`)).toHaveLength(0);
    expect(html2canvasMock).not.toHaveBeenCalled();
    // The offscreen host is removed again.
    expect(document.querySelector('[data-cover-canvas]')).toBeNull();
  });

  it('falls back to html2canvas when html-to-image throws', async () => {
    const fallback = fakeCanvas();
    toCanvasMock.mockRejectedValue(new Error('foreignObject unsupported'));
    html2canvasMock.mockResolvedValue(fallback);
    await expect(renderCoverToCanvas(props)).resolves.toBe(fallback);
    expect(html2canvasMock).toHaveBeenCalledTimes(1);
    expect(html2canvasMock.mock.calls[0][1]).toMatchObject({ scale: 2, width: 794, height: 1123, useCORS: true });
    expect(console.warn).toHaveBeenCalled();
    expect(document.querySelector('[data-cover-canvas]')).toBeNull();
  });

  it('falls back when the fonts cannot be embedded', async () => {
    buildFontEmbedCSSMock.mockRejectedValue(new Error('Font request failed (500)'));
    const fallback = fakeCanvas();
    html2canvasMock.mockResolvedValue(fallback);
    await expect(renderCoverToCanvas(props)).resolves.toBe(fallback);
    expect(toCanvasMock).not.toHaveBeenCalled();
  });

  it('falls back when html-to-image returns a blank image', async () => {
    stubContext(true);
    toCanvasMock.mockResolvedValue(fakeCanvas());
    const fallback = fakeCanvas();
    html2canvasMock.mockResolvedValue(fallback);
    await expect(renderCoverToCanvas(props)).resolves.toBe(fallback);
  });

  it('falls back to html2canvas when html-to-image stalls, and still removes the host', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    try {
      toCanvasMock.mockReturnValue(new Promise(() => {})); // never settles
      const fallback = fakeCanvas();
      html2canvasMock.mockResolvedValue(fallback);
      const pending = renderCoverToCanvas(props);
      // Wait (on real setImmediate) until the render has reached the capture, then let the limit pass.
      while (toCanvasMock.mock.calls.length === 0) await new Promise((resolve) => setImmediate(resolve));
      await vi.advanceTimersByTimeAsync(CAPTURE_TIMEOUT_MS + 10);
      await expect(pending).resolves.toBe(fallback);
      expect(html2canvasMock).toHaveBeenCalledTimes(1);
      expect(document.querySelector('[data-cover-canvas]')).toBeNull();
      expect(vi.getTimerCount()).toBe(0); // no timer left behind
    } finally {
      vi.useRealTimers();
    }
  });

  it('removes the offscreen host and rejects when both renderers fail', async () => {
    toCanvasMock.mockRejectedValue(new Error('a'));
    html2canvasMock.mockRejectedValue(new Error('b'));
    await expect(renderCoverToCanvas(props)).rejects.toThrow('b');
    expect(document.querySelector('[data-cover-canvas]')).toBeNull();
  });

  it('does a warm-up pass first on WebKit', async () => {
    const ua = vi.spyOn(window.navigator, 'userAgent', 'get');
    ua.mockReturnValue('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15');
    toCanvasMock.mockResolvedValue(fakeCanvas());
    await renderCoverToCanvas(props);
    expect(toCanvasMock).toHaveBeenCalledTimes(2);
  });
});

describe('exportImage', () => {
  beforeEach(() => {
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (this: HTMLAnchorElement) {
      clicked.push({ name: this.download, href: this.href });
    });
    clicked.length = 0;
  });
  const clicked: Array<{ name: string; href: string }> = [];

  it('downloads the requested format when the browser can encode it', async () => {
    toCanvasMock.mockResolvedValue(fakeCanvas());
    await expect(exportImage(props, 'file', 'jpg')).resolves.toBe('jpg');
    expect(clicked[0].name).toBe('file.jpg');
    expect(clicked[0].href.startsWith('data:image/jpeg')).toBe(true);
  });

  it('names the file honestly when WebP encoding silently returns PNG (Safari)', async () => {
    toCanvasMock.mockResolvedValue(fakeCanvas('image/png'));
    await expect(exportImage(props, 'file', 'webp')).resolves.toBe('png');
    expect(clicked[0].name).toBe('file.png');
    expect(clicked[0].href.startsWith('data:image/png')).toBe(true);
  });
});

describe('canvasToPdf', () => {
  it('makes a single A4 portrait page with the image covering it without margins', () => {
    const pdf = canvasToPdf(fakeCanvas('image/png'));
    expect(pdf.getNumberOfPages()).toBe(1);
    const page = pdf.internal.pageSize;
    expect(page.getWidth()).toBeCloseTo(210, 1);
    expect(page.getHeight()).toBeCloseTo(297, 1);
  });
});
