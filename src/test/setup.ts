import { afterEach, beforeEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';

/** Tiny in-memory Storage, used when the runtime's own localStorage is missing or unusable. */
class MemoryStorage implements Storage {
  private map = new Map<string, string>();
  get length() { return this.map.size; }
  clear() { this.map.clear(); }
  getItem(key: string) { return this.map.has(key) ? this.map.get(key)! : null; }
  key(i: number) { return Array.from(this.map.keys())[i] ?? null; }
  removeItem(key: string) { this.map.delete(key); }
  setItem(key: string, value: string) { this.map.set(key, String(value)); }
}

function localStorageWorks(): boolean {
  try {
    return typeof localStorage !== 'undefined' && typeof localStorage.clear === 'function';
  } catch {
    return false;
  }
}

// Recent Node versions expose an experimental `localStorage` global that shadows jsdom's and has no
// methods unless started with --localstorage-file. Give tests a working one.
beforeEach(() => {
  if (!localStorageWorks()) vi.stubGlobal('localStorage', new MemoryStorage());
});

afterEach(() => {
  cleanup();
});
