import { beforeEach, describe, expect, it } from 'vitest';
import {
  MAX_PERSISTED_LOGO_CHARS,
  STORAGE_KEY,
  clearPersisted,
  loadPersisted,
  savePersisted,
  type PersistedState,
} from './persistence';
import { DEFAULT_COVER_DATA, DEFAULT_OVERRIDES, DEFAULT_VISIBILITY } from '@/constants/cover-page';
import { DEFAULT_LAYOUT_ID, getLayout } from '@/layouts/registry';

class MemoryStorage implements Storage {
  private map = new Map<string, string>();
  get length() { return this.map.size; }
  clear() { this.map.clear(); }
  getItem(key: string) { return this.map.has(key) ? this.map.get(key)! : null; }
  key(i: number) { return Array.from(this.map.keys())[i] ?? null; }
  removeItem(key: string) { this.map.delete(key); }
  setItem(key: string, value: string) { this.map.set(key, String(value)); }
}

const layout = getLayout(DEFAULT_LAYOUT_ID)!;

function makeState(patch: Partial<PersistedState> = {}): PersistedState {
  return {
    coverData: { ...DEFAULT_COVER_DATA, universityName: 'Dhaka Test University', projectTitle: 'বাংলা শিরোনাম' },
    visibility: { ...DEFAULT_VISIBILITY, courseCode: false, submittedToUniversity: false },
    layoutId: layout.id,
    paletteId: 'maroon',
    fontPairId: 'bangla-serif',
    overrides: {
      universityName: { size: 'xl', family: 'serif', style: 'italic' },
      projectTitle: { ...DEFAULT_OVERRIDES.projectTitle },
    },
    dateBorder: true,
    ...patch,
  };
}

describe('persistence', () => {
  let storage: MemoryStorage;
  beforeEach(() => {
    storage = new MemoryStorage();
  });

  it('returns null when nothing is saved', () => {
    expect(loadPersisted(storage)).toBeNull();
  });

  it('round-trips state', () => {
    const state = makeState();
    expect(savePersisted(state, storage)).toEqual({ ok: true, warning: undefined });
    expect(loadPersisted(storage)).toEqual(state);
  });

  it('writes under a versioned key and envelope', () => {
    savePersisted(makeState(), storage);
    expect(STORAGE_KEY).toMatch(/:v1$/);
    expect(JSON.parse(storage.getItem(STORAGE_KEY)!).version).toBe(1);
  });

  it('ignores data written by a different version', () => {
    storage.setItem(STORAGE_KEY, JSON.stringify({ version: 2, savedAt: 1, state: makeState() }));
    expect(loadPersisted(storage)).toBeNull();
  });

  it('ignores corrupt JSON and wrong shapes', () => {
    storage.setItem(STORAGE_KEY, '{not json');
    expect(loadPersisted(storage)).toBeNull();
    storage.setItem(STORAGE_KEY, JSON.stringify(['nope']));
    expect(loadPersisted(storage)).toBeNull();
    storage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, state: 'text' }));
    expect(loadPersisted(storage)).toBeNull();
  });

  it('falls back to the default layout for an unknown layout id and keeps the user data', () => {
    const state = makeState();
    storage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, savedAt: 1, state: { ...state, layoutId: 'gone' } }));
    const loaded = loadPersisted(storage)!;
    expect(loaded.layoutId).toBe(DEFAULT_LAYOUT_ID);
    expect(loaded.paletteId).toBe(layout.defaultPaletteId);
    expect(loaded.fontPairId).toBe(layout.defaultFontPairId);
    expect(loaded.coverData).toEqual(state.coverData);
    expect(loaded.visibility).toEqual(state.visibility);
    expect(loaded.overrides).toEqual(state.overrides);
  });

  it('falls back to layout defaults for unknown palette or font ids', () => {
    savePersisted(makeState({ paletteId: 'removed-palette', fontPairId: 'removed-font' }), storage);
    const loaded = loadPersisted(storage)!;
    expect(loaded.paletteId).toBe(layout.defaultPaletteId);
    expect(loaded.fontPairId).toBe(layout.defaultFontPairId);
  });

  it('sanitizes bad field types and fills missing fields from defaults', () => {
    storage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        version: 1,
        savedAt: 1,
        state: {
          layoutId: layout.id,
          coverData: { universityName: 42, courseCode: 'X1', logoWidth: 99999, submittedBy: { name: 'Ann' } },
          visibility: { logo: 'yes', courseTitle: false },
          overrides: { universityName: { size: 'huge', style: 'italic' } },
        },
      }),
    );
    const loaded = loadPersisted(storage)!;
    expect(loaded.coverData.universityName).toBe(DEFAULT_COVER_DATA.universityName);
    expect(loaded.coverData.courseCode).toBe('X1');
    expect(loaded.coverData.logoWidth).toBe(600);
    expect(loaded.coverData.submittedBy.name).toBe('Ann');
    expect(loaded.coverData.submittedBy.id).toBe(DEFAULT_COVER_DATA.submittedBy.id);
    expect(loaded.visibility.logo).toBe(true);
    expect(loaded.visibility.courseTitle).toBe(false);
    expect(loaded.overrides.universityName).toEqual({ size: 'auto', family: 'default', style: 'italic' });
    expect(loaded.dateBorder).toBe(false);
  });

  it('keeps a small uploaded logo and drops non-data logo urls', () => {
    const small = 'data:image/png;base64,AAAA';
    savePersisted(makeState({ coverData: { ...DEFAULT_COVER_DATA, logoUrl: small } }), storage);
    expect(loadPersisted(storage)!.coverData.logoUrl).toBe(small);

    savePersisted(makeState({ coverData: { ...DEFAULT_COVER_DATA, logoUrl: 'https://evil.example/x.png' } }), storage);
    expect(loadPersisted(storage)!.coverData.logoUrl).toBe(DEFAULT_COVER_DATA.logoUrl);
  });

  it('does not persist an oversized logo and warns instead', () => {
    const huge = 'data:image/png;base64,' + 'A'.repeat(MAX_PERSISTED_LOGO_CHARS);
    const result = savePersisted(makeState({ coverData: { ...DEFAULT_COVER_DATA, logoUrl: huge, universityName: 'Keep me' } }), storage);
    expect(result).toEqual({ ok: true, warning: 'logo-too-large' });
    expect(storage.getItem(STORAGE_KEY)!.length).toBeLessThan(MAX_PERSISTED_LOGO_CHARS);
    const loaded = loadPersisted(storage)!;
    expect(loaded.coverData.universityName).toBe('Keep me');
    expect(loaded.coverData.logoUrl).toBe(DEFAULT_COVER_DATA.logoUrl);
  });

  it('reports quota errors instead of throwing', () => {
    const full = new MemoryStorage();
    full.setItem = () => {
      throw new DOMException('full', 'QuotaExceededError');
    };
    expect(savePersisted(makeState(), full)).toEqual({ ok: false, warning: 'quota-exceeded' });
  });

  it('reports unavailable storage', () => {
    expect(savePersisted(makeState(), null)).toEqual({ ok: false, warning: 'storage-unavailable' });
    expect(loadPersisted(null)).toBeNull();
  });

  it('clears saved state', () => {
    savePersisted(makeState(), storage);
    clearPersisted(storage);
    expect(loadPersisted(storage)).toBeNull();
  });
});
