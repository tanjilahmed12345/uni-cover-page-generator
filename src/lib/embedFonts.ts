/**
 * Web font embedding for the SVG foreignObject export.
 *
 * An SVG rendered as an image cannot see the page's fonts, so the @font-face rules the cover needs
 * must travel inside the SVG with their font files inlined as data URLs. We read the Google Fonts
 * stylesheet(s) the page links to (CORS-enabled: `access-control-allow-origin: *` on both
 * fonts.googleapis.com and fonts.gstatic.com), keep only the faces for the families the cover really
 * uses, and of those only the unicode-range subsets that contain a character of the cover's text
 * (so a Latin cover does not drag in the Bangla, Cyrillic, ... subsets).
 */

export interface ParsedFace {
  /** The whole `@font-face { ... }` block. */
  css: string;
  family: string;
  /** null = no unicode-range, i.e. covers everything. */
  ranges: Array<[number, number]> | null;
  urls: string[];
}

/** `U+0000-00FF, U+0131, U+4??` -> inclusive code point ranges. Unparseable parts are ignored. */
export function parseUnicodeRange(value: string): Array<[number, number]> {
  const out: Array<[number, number]> = [];
  for (const part of value.split(',')) {
    const m = /^\s*U\+([0-9a-f?]{1,6})(?:-([0-9a-f]{1,6}))?\s*$/i.exec(part);
    if (!m) continue;
    const [, a, b] = m;
    if (a.includes('?')) out.push([parseInt(a.replace(/\?/g, '0'), 16), parseInt(a.replace(/\?/g, 'f'), 16)]);
    else out.push([parseInt(a, 16), b ? parseInt(b, 16) : parseInt(a, 16)]);
  }
  return out;
}

/** Pulls every @font-face block out of a stylesheet. */
export function parseFontFaces(css: string): ParsedFace[] {
  const faces: ParsedFace[] = [];
  const blocks = css.replace(/\/\*[\s\S]*?\*\//g, '').match(/@font-face\s*{[^}]*}/gi) ?? [];
  for (const block of blocks) {
    const family = /font-family\s*:\s*(?:'([^']*)'|"([^"]*)"|([^;}]+))/i.exec(block);
    if (!family) continue;
    const range = /unicode-range\s*:\s*([^;}]+)/i.exec(block);
    const urls = Array.from(block.matchAll(/url\(\s*(?:'([^']*)'|"([^"]*)"|([^)'"\s]+))\s*\)/gi), (m) => m[1] ?? m[2] ?? m[3]);
    faces.push({
      css: block,
      family: (family[1] ?? family[2] ?? family[3]).trim(),
      // A unicode-range we cannot parse at all must not exclude the face: treat it as "covers everything".
      ranges: range ? (parseUnicodeRange(range[1]).length > 0 ? parseUnicodeRange(range[1]) : null) : null,
      urls,
    });
  }
  return faces;
}

/** True when the face has no unicode-range or one of its ranges contains a code point of `text`. */
export function faceCoversText(face: ParsedFace, codePoints: Set<number>): boolean {
  const { ranges } = face;
  if (!ranges) return true;
  for (const cp of codePoints) {
    if (ranges.some(([lo, hi]) => cp >= lo && cp <= hi)) return true;
  }
  return false;
}

/** The faces to embed: right family, and a subset that holds at least one character of the text. */
export function selectFaces(faces: ParsedFace[], families: Iterable<string>, text: string): ParsedFace[] {
  const wanted = new Set(Array.from(families, (f) => f.toLowerCase()));
  const codePoints = new Set<number>();
  for (const ch of text) codePoints.add(ch.codePointAt(0)!);
  // Space and common punctuation exist in every Latin subset; they alone must not pull in subsets.
  codePoints.delete(0x20);
  return faces.filter((f) => wanted.has(f.family.toLowerCase()) && faceCoversText(f, codePoints));
}

/** Distinct font-family names (first-class names only, unquoted) used by `root` and its descendants. */
export function collectFontFamilies(root: HTMLElement): Set<string> {
  const families = new Set<string>();
  const add = (el: Element) => {
    const value = getComputedStyle(el).fontFamily;
    for (const part of value.split(',')) {
      const name = part.trim().replace(/^['"]|['"]$/g, '');
      if (name) families.add(name);
    }
  };
  add(root);
  root.querySelectorAll('*').forEach(add);
  return families;
}

/** Attribute stamped on elements while their exact font size is pinned for an export. */
export const PIN_FONT_SIZE_ATTR = 'data-export-fs';

/**
 * html-to-image copies every element's computed style into the clone, but rewrites `font-size` to
 * `floor(size) - 0.1` px (a workaround for an old Chrome rounding bug; see `cloneCSSStyle` in
 * html-to-image 1.11.x). A 52px title becomes 51.9px and 15.5px text becomes 14.9px, so lines come
 * out a little narrower than in the browser and any line that only just fitted its box wraps
 * differently. The clone's inline style cannot be changed from outside, but a stylesheet rule with
 * `!important` beats it, so: stamp each element with its real size, and return one rule per distinct
 * size to append to the embedded CSS. `unpin` removes the stamps again (call it in a `finally`).
 */
export function pinFontSizes(root: HTMLElement): { css: string; unpin: () => void } {
  const sizes = new Set<string>();
  const stamped: Element[] = [];
  const pin = (el: Element) => {
    const size = getComputedStyle(el).fontSize;
    if (!/^[\d.]+px$/.test(size)) return;
    el.setAttribute(PIN_FONT_SIZE_ATTR, size);
    stamped.push(el);
    sizes.add(size);
  };
  pin(root);
  root.querySelectorAll('*').forEach(pin);
  const css = Array.from(sizes, (size) => `[${PIN_FONT_SIZE_ATTR}="${size}"]{font-size:${size}!important}`).join('\n');
  return { css, unpin: () => stamped.forEach((el) => el.removeAttribute(PIN_FONT_SIZE_ATTR)) };
}

/** Attribute stamped on text blocks while their width is pinned for an export (value: unique index). */
export const PIN_WIDTH_ATTR = 'data-export-w';

/** Slack added to a text block's pinned width: more than the 1/64 px layout unit, far below anything visible. */
export const PIN_WIDTH_SLACK_PX = 0.03;

/**
 * html-to-image also bakes each element's computed `width` into the clone as a fixed px value. The
 * computed value is rounded to 3 decimals, so a block that was sized to its own text (for instance a
 * centred "Course Title: Software Engineering" line) ends up a hair narrower than the text and wraps
 * its last word in the export although it fits in the browser.
 *
 * Every block that directly holds text gets a `!important` width rule `PIN_WIDTH_SLACK_PX` wider than
 * the baked one. The same rounding hits shrink-to-fit wrappers (a flex-wrap row of such lines inside an
 * `align-items: center` column), which hold no text themselves, so containers are widened by what their
 * contents were widened by: the sum for rows, grids and inline flow (children sit side by side), the
 * maximum for stacked blocks and column flexes. Elements are stamped with a unique index (their widths
 * differ); `unpin` removes the stamps again. The root keeps its fixed size.
 */
export function pinTextWidths(root: HTMLElement): { css: string; unpin: () => void } {
  const rules: string[] = [];
  const stamped: Element[] = [];
  let counter = 0;
  const visit = (el: Element): number => {
    const index = counter++;
    const childSlacks = Array.from(el.children, visit);
    const style = getComputedStyle(el);
    const sideBySide =
      /grid|inline/.test(style.display) || (style.display.includes('flex') && !style.flexDirection.startsWith('column'));
    const fromChildren = sideBySide ? childSlacks.reduce((a, b) => a + b, 0) : Math.max(0, ...childSlacks);
    const holdsText = Array.from(el.childNodes).some((n) => n.nodeType === Node.TEXT_NODE && (n.textContent ?? '').trim() !== '');
    const slack = (holdsText ? PIN_WIDTH_SLACK_PX : 0) + fromChildren;
    if (el !== root && slack > 0 && /^[\d.]+px$/.test(style.width)) {
      el.setAttribute(PIN_WIDTH_ATTR, String(index));
      stamped.push(el);
      rules.push(`[${PIN_WIDTH_ATTR}="${index}"]{width:${Number((parseFloat(style.width) + slack).toFixed(3))}px!important}`);
    }
    return slack;
  };
  Array.from(root.children).forEach(visit);
  return { css: rules.join('\n'), unpin: () => stamped.forEach((el) => el.removeAttribute(PIN_WIDTH_ATTR)) };
}

// Module-level caches: the stylesheet text and the font files do not change within a session, so a
// second export (or another layout using the same fonts) is instant. Failed fetches are evicted.
const cssCache = new Map<string, Promise<string>>();
const fileCache = new Map<string, Promise<string>>();

type Fetcher = typeof fetch;

function cached(cache: Map<string, Promise<string>>, key: string, load: () => Promise<string>): Promise<string> {
  let hit = cache.get(key);
  if (!hit) {
    hit = load().catch((error) => {
      cache.delete(key);
      throw error;
    });
    cache.set(key, hit);
  }
  return hit;
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error ?? new Error('Could not read font file'));
    reader.readAsDataURL(blob);
  });
}

/** A stalled font/CSS request must not hang the export: abort it and let the caller fall back. */
export const FONT_FETCH_TIMEOUT_MS = 8000;

/** Only Google's font CDN may be fetched and inlined (the URLs come from fetched CSS). */
export const FONT_FILE_ORIGIN = 'https://fonts.gstatic.com/';

/** Fetches `url` and reads the body, all within `timeoutMs` (abort signal plus a hard race). */
async function fetchRead<T>(url: string, fetcher: Fetcher, timeoutMs: number, read: (res: Response) => Promise<T>): Promise<T> {
  const controller = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      controller.abort();
      reject(new Error(`Font request timed out after ${timeoutMs} ms: ${url}`));
    }, timeoutMs);
  });
  const work = (async () => {
    const res = await fetcher(url, { signal: controller.signal });
    if (!res.ok) throw new Error(`Font request failed (${res.status}): ${url}`);
    return read(res);
  })();
  work.catch(() => {}); // the loser of the race must not surface as an unhandled rejection
  try {
    return await Promise.race([work, timeout]);
  } finally {
    clearTimeout(timer);
  }
}

/** Hrefs of the web font stylesheets the page links to (Google Fonts). */
export function fontStylesheetHrefs(doc: Document = document): string[] {
  return Array.from(doc.querySelectorAll<HTMLLinkElement>('link[rel~="stylesheet"][href]'))
    .map((l) => l.href)
    .filter((href) => /^https:\/\/fonts\.googleapis\.com\//.test(href));
}

/**
 * CSS with the needed @font-face rules and their files inlined as data URLs, ready for
 * html-to-image's `fontEmbedCSS`. Rejects when a needed font file cannot be fetched, so the caller can
 * fall back to a renderer that uses the page's own (already loaded) fonts. Families that have no
 * @font-face anywhere (system fonts such as Georgia) are simply left to the system, like in the browser.
 */
export async function buildFontEmbedCSS(
  families: Iterable<string>,
  text: string,
  options: { hrefs?: string[]; fetcher?: Fetcher; timeoutMs?: number } = {},
): Promise<string> {
  const fetcher = options.fetcher ?? fetch;
  const hrefs = options.hrefs ?? fontStylesheetHrefs();
  const timeoutMs = options.timeoutMs ?? FONT_FETCH_TIMEOUT_MS;
  const sheets = await Promise.all(
    hrefs.map((href) => cached(cssCache, href, () => fetchRead(href, fetcher, timeoutMs, (res) => res.text()))),
  );
  const faces = selectFaces(sheets.flatMap(parseFontFaces), families, text);
  const inlined = await Promise.all(
    faces.map(async (face) => {
      let css = face.css;
      for (const url of new Set(face.urls)) {
        if (!url.startsWith(FONT_FILE_ORIGIN)) throw new Error(`Refusing to embed a font from an unexpected origin: ${url}`);
        const dataUrl = await cached(fileCache, url, async () =>
          blobToDataUrl(await fetchRead(url, fetcher, timeoutMs, (res) => res.blob())),
        );
        css = css.split(url).join(dataUrl);
      }
      return css;
    }),
  );
  return inlined.join('\n');
}

/** Test hook. */
export function clearFontEmbedCache(): void {
  cssCache.clear();
  fileCache.clear();
}
