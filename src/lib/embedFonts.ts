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
      ranges: range ? parseUnicodeRange(range[1]) : null,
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

async function fetchOk(url: string, fetcher: Fetcher): Promise<Response> {
  const res = await fetcher(url);
  if (!res.ok) throw new Error(`Font request failed (${res.status}): ${url}`);
  return res;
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
  options: { hrefs?: string[]; fetcher?: Fetcher } = {},
): Promise<string> {
  const fetcher = options.fetcher ?? fetch;
  const hrefs = options.hrefs ?? fontStylesheetHrefs();
  const sheets = await Promise.all(
    hrefs.map((href) => cached(cssCache, href, async () => (await fetchOk(href, fetcher)).text())),
  );
  const faces = selectFaces(sheets.flatMap(parseFontFaces), families, text);
  const inlined = await Promise.all(
    faces.map(async (face) => {
      let css = face.css;
      for (const url of new Set(face.urls)) {
        const dataUrl = await cached(fileCache, url, async () => blobToDataUrl(await (await fetchOk(url, fetcher)).blob()));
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
