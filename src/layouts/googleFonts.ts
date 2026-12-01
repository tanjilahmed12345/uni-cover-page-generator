/**
 * Builds the Google Fonts css2 URL(s) from per-pack family specs. Pure and Node-safe: it is also
 * imported by vite.config.ts to inject the <link> tags into index.html.
 *
 * Spec format: 'Family Name' | 'Family Name:wght@400;700' | 'Family Name:ital,wght@0,400;1,400'.
 * Weight ranges ('400..700') are not supported on purpose, to keep merging exact.
 */

interface Parsed {
  name: string;
  /** 'bare' = family requested without axes (single static face). */
  bare: boolean;
  /** Set of "ital,wght" tuples, e.g. "0,400". */
  faces: Set<string>;
}

const SPEC = /^([^:@]+?)(?::(wght|ital,wght)@([0-9;,]+))?$/;

function parse(spec: string): Parsed {
  const m = SPEC.exec(spec.trim());
  if (!m) throw new Error(`Invalid Google Fonts family spec: "${spec}"`);
  const [, name, axes, values] = m;
  if (!axes) return { name: name.trim(), bare: true, faces: new Set() };
  const faces = new Set<string>();
  for (const v of values.split(';')) {
    if (axes === 'wght') {
      if (!/^\d{3}$/.test(v)) throw new Error(`Invalid weight "${v}" in "${spec}"`);
      faces.add(`0,${v}`);
    } else {
      if (!/^[01],\d{3}$/.test(v)) throw new Error(`Invalid ital,wght tuple "${v}" in "${spec}"`);
      faces.add(v);
    }
  }
  return { name: name.trim(), bare: false, faces };
}

/** Merges specs for the same family (union of faces) and returns one normalised spec per family. */
export function mergeFamilySpecs(specs: string[]): string[] {
  const byName = new Map<string, Parsed>();
  for (const spec of specs) {
    const p = parse(spec);
    const existing = byName.get(p.name);
    if (!existing) {
      byName.set(p.name, p);
      continue;
    }
    // A bare request next to an explicit one means "regular 400" as well, whichever came first.
    if (existing.bare !== p.bare) existing.faces.add('0,400');
    existing.bare = existing.bare && p.bare;
    p.faces.forEach((f) => existing.faces.add(f));
  }
  return Array.from(byName.values()).map((p) => {
    if (p.bare || p.faces.size === 0) return p.name;
    const faces = Array.from(p.faces).sort((a, b) => {
      const [ai, aw] = a.split(',').map(Number);
      const [bi, bw] = b.split(',').map(Number);
      return ai - bi || aw - bw;
    });
    const hasItalic = faces.some((f) => f.startsWith('1,'));
    return hasItalic
      ? `${p.name}:ital,wght@${faces.join(';')}`
      : `${p.name}:wght@${faces.map((f) => f.split(',')[1]).join(';')}`;
  });
}

const BASE = 'https://fonts.googleapis.com/css2?';
const encodeFamily = (spec: string) => 'family=' + spec.replace(/ /g, '+');

/** One URL if it fits in `maxLength` characters, otherwise several (each within the limit). */
export function buildGoogleFontsHrefs(families: string[], maxLength = 2000): string[] {
  const suffix = '&display=swap';
  const hrefs: string[] = [];
  let current: string[] = [];
  const length = (parts: string[]) => BASE.length + parts.join('&').length + suffix.length;
  for (const family of mergeFamilySpecs(families).map(encodeFamily)) {
    if (current.length > 0 && length([...current, family]) > maxLength) {
      hrefs.push(BASE + current.join('&') + suffix);
      current = [];
    }
    current.push(family);
  }
  if (current.length > 0) hrefs.push(BASE + current.join('&') + suffix);
  return hrefs;
}

/** HTML for the head: preconnect hints plus the stylesheet link(s). */
export function googleFontsTags(hrefs: string[]): string {
  return [
    '<link rel="preconnect" href="https://fonts.googleapis.com" />',
    '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />',
    ...hrefs.map((href) => `<link rel="stylesheet" href="${href}" />`),
  ].join('\n    ');
}

/** Placeholder replaced in index.html by the Vite plugin. Keep it exactly once in the file. */
export const GOOGLE_FONTS_PLACEHOLDER = '<!--GOOGLE_FONTS-->';
