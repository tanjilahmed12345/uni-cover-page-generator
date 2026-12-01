import type { CoverPageData, VisibilityState } from '@/types/cover-page';
import { DEFAULT_COVER_DATA, DEFAULT_OVERRIDES, DEFAULT_VISIBILITY } from '@/constants/cover-page';
import type { FontOverride } from '@/layouts/types';
import { DEFAULT_LAYOUT_ID, getLayout } from '@/layouts/registry';
import { getPalette } from '@/layouts/palettes';
import { getFontPair } from '@/layouts/fonts';

/** Bump the version suffix when the persisted shape changes incompatibly. Old keys are ignored. */
export const STORAGE_KEY = 'cover-page-generator:state:v1';
export const STORAGE_VERSION = 1;
/** Logo data URLs larger than this (characters, about bytes) are not persisted. */
export const MAX_PERSISTED_LOGO_CHARS = 1.5 * 1024 * 1024;

export interface PersistedState {
  coverData: CoverPageData;
  visibility: VisibilityState;
  layoutId: string;
  paletteId: string;
  fontPairId: string;
  overrides: { universityName: FontOverride; projectTitle: FontOverride };
  dateBorder: boolean;
}

interface Envelope {
  version: number;
  savedAt: number;
  state: unknown;
}

export type SaveWarning = 'logo-too-large' | 'storage-unavailable' | 'quota-exceeded';
export interface SaveResult {
  ok: boolean;
  warning?: SaveWarning;
}

function getStorage(): Storage | null {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage;
  } catch {
    // Access can throw (privacy mode, blocked cookies).
    return null;
  }
}

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const str = (v: unknown, fallback: string) => (typeof v === 'string' ? v : fallback);
const bool = (v: unknown, fallback: boolean) => (typeof v === 'boolean' ? v : fallback);
const num = (v: unknown, fallback: number, min: number, max: number) =>
  typeof v === 'number' && Number.isFinite(v) ? Math.min(max, Math.max(min, Math.round(v))) : fallback;
const oneOf = <T extends string>(v: unknown, allowed: readonly T[], fallback: T): T =>
  typeof v === 'string' && (allowed as readonly string[]).includes(v) ? (v as T) : fallback;

function sanitizeOverride(raw: unknown, fallback: FontOverride): FontOverride {
  const o = isObject(raw) ? raw : {};
  return {
    size: oneOf(o.size, ['xs', 'sm', 'auto', 'lg', 'xl', 'xxl'] as const, fallback.size),
    family: oneOf(o.family, ['default', 'serif', 'sans', 'mono'] as const, fallback.family),
    style: oneOf(o.style, ['normal', 'italic'] as const, fallback.style),
  };
}

/** Rebuilds a valid CoverPageData from untrusted JSON: unknown keys dropped, bad types defaulted. */
export function sanitizeCoverData(raw: unknown): CoverPageData {
  const d = DEFAULT_COVER_DATA;
  const r = isObject(raw) ? raw : {};
  const by = isObject(r.submittedBy) ? r.submittedBy : {};
  const to = isObject(r.submittedTo) ? r.submittedTo : {};
  const logoUrl = typeof r.logoUrl === 'string' && r.logoUrl.startsWith('data:image/') ? r.logoUrl : d.logoUrl;
  return {
    universityName: str(r.universityName, d.universityName),
    logoUrl,
    logoWidth: num(r.logoWidth, d.logoWidth, 20, 600),
    logoHeight: num(r.logoHeight, d.logoHeight, 20, 600),
    documentType: str(r.documentType, d.documentType),
    courseCode: str(r.courseCode, d.courseCode),
    courseTitle: str(r.courseTitle, d.courseTitle),
    projectTitle: str(r.projectTitle, d.projectTitle),
    submittedBy: {
      name: str(by.name, d.submittedBy.name),
      id: str(by.id, d.submittedBy.id),
      section: str(by.section, d.submittedBy.section),
      session: str(by.session, d.submittedBy.session),
      program: str(by.program, d.submittedBy.program),
    },
    submittedTo: {
      name: str(to.name, d.submittedTo.name),
      designation: str(to.designation, d.submittedTo.designation),
      department: str(to.department, d.submittedTo.department),
      university: str(to.university, d.submittedTo.university),
    },
    submissionDate: str(r.submissionDate, d.submissionDate),
  };
}

export function sanitizeVisibility(raw: unknown): VisibilityState {
  const r = isObject(raw) ? raw : {};
  const out = { ...DEFAULT_VISIBILITY };
  (Object.keys(out) as (keyof VisibilityState)[]).forEach((k) => {
    out[k] = bool(r[k], DEFAULT_VISIBILITY[k]);
  });
  return out;
}

/**
 * Validates an untrusted object into PersistedState. An unknown (e.g. removed) layout id falls back
 * to the default layout and keeps the user's content. Returns null only for non-objects.
 */
export function sanitizeState(raw: unknown): PersistedState | null {
  if (!isObject(raw)) return null;
  const requested = getLayout(typeof raw.layoutId === 'string' ? raw.layoutId : undefined);
  const layout = requested ?? getLayout(DEFAULT_LAYOUT_ID)!;
  const o = isObject(raw.overrides) ? raw.overrides : {};
  return {
    coverData: sanitizeCoverData(raw.coverData),
    visibility: sanitizeVisibility(raw.visibility),
    layoutId: layout.id,
    // Palette/fonts saved for a layout that no longer exists no longer make sense: use the fallback layout's.
    paletteId:
      (requested && getPalette(typeof raw.paletteId === 'string' ? raw.paletteId : undefined)?.id) ||
      layout.defaultPaletteId,
    fontPairId:
      (requested && getFontPair(typeof raw.fontPairId === 'string' ? raw.fontPairId : undefined)?.id) ||
      layout.defaultFontPairId,
    overrides: {
      universityName: sanitizeOverride(o.universityName, DEFAULT_OVERRIDES.universityName),
      projectTitle: sanitizeOverride(o.projectTitle, DEFAULT_OVERRIDES.projectTitle),
    },
    dateBorder: bool(raw.dateBorder, false),
  };
}

/** Reads and validates saved state. Returns null if there is none, it is corrupt, or the version differs. */
export function loadPersisted(storage: Storage | null = getStorage()): PersistedState | null {
  if (!storage) return null;
  try {
    const text = storage.getItem(STORAGE_KEY);
    if (!text) return null;
    const envelope = JSON.parse(text) as Envelope;
    if (!isObject(envelope) || envelope.version !== STORAGE_VERSION) return null;
    return sanitizeState(envelope.state);
  } catch {
    return null;
  }
}

/**
 * Saves state. Oversized uploaded logos are left out (the default logo is restored on load) and
 * reported through `warning` so the UI can tell the user.
 */
export function savePersisted(state: PersistedState, storage: Storage | null = getStorage()): SaveResult {
  if (!storage) return { ok: false, warning: 'storage-unavailable' };
  let warning: SaveWarning | undefined;
  let toSave = state;
  const url = state.coverData.logoUrl;
  if (url.startsWith('data:') && url.length > MAX_PERSISTED_LOGO_CHARS) {
    warning = 'logo-too-large';
    toSave = { ...state, coverData: { ...state.coverData, logoUrl: DEFAULT_COVER_DATA.logoUrl } };
  }
  try {
    const envelope: Envelope = { version: STORAGE_VERSION, savedAt: Date.now(), state: toSave };
    storage.setItem(STORAGE_KEY, JSON.stringify(envelope));
    return { ok: true, warning };
  } catch {
    return { ok: false, warning: 'quota-exceeded' };
  }
}

export function clearPersisted(storage: Storage | null = getStorage()): void {
  try {
    storage?.removeItem(STORAGE_KEY);
  } catch {
    // Nothing useful to do.
  }
}
