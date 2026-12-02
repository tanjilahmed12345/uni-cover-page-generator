import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, renderHook } from '@testing-library/react';

// The hook keeps module-level state, so every test gets a fresh copy of the module.
async function load() {
  vi.resetModules();
  return import('./useFavouriteLayouts');
}

beforeEach(() => localStorage.clear());
afterEach(() => vi.unstubAllGlobals());

describe('useFavouriteLayouts', () => {
  it('toggles, persists and restores favourites', async () => {
    const { useFavouriteLayouts, FAVOURITES_KEY } = await load();
    const { result } = renderHook(() => useFavouriteLayouts());
    expect(result.current.favouriteIds).toEqual([]);
    act(() => result.current.toggleFavourite('a'));
    act(() => result.current.toggleFavourite('b'));
    expect(result.current.isFavourite('a')).toBe(true);
    expect(JSON.parse(localStorage.getItem(FAVOURITES_KEY)!)).toEqual(['a', 'b']);
    act(() => result.current.toggleFavourite('a'));
    expect(result.current.favouriteIds).toEqual(['b']);

    const again = await load();
    const restored = renderHook(() => again.useFavouriteLayouts());
    expect(restored.result.current.favouriteIds).toEqual(['b']);
  });

  it('ignores corrupt or wrongly shaped stored data', async () => {
    const { useFavouriteLayouts, FAVOURITES_KEY } = await load();
    localStorage.setItem(FAVOURITES_KEY, JSON.stringify({ not: 'an array' }));
    expect(renderHook(() => useFavouriteLayouts()).result.current.favouriteIds).toEqual([]);
    localStorage.setItem(FAVOURITES_KEY, JSON.stringify(['ok', 5, null]));
    expect(renderHook(() => useFavouriteLayouts()).result.current.favouriteIds).toEqual(['ok']);
  });

  it('keeps working from memory when setItem throws (quota or blocked storage)', async () => {
    const { useFavouriteLayouts } = await load();
    const setItem = vi.fn(() => {
      throw new DOMException('full', 'QuotaExceededError');
    });
    // Reads keep returning the old (empty) stored value, like a full quota would.
    vi.stubGlobal('localStorage', { getItem: () => null, setItem, removeItem: () => {}, clear: () => {} });
    const { result } = renderHook(() => useFavouriteLayouts());
    act(() => result.current.toggleFavourite('a'));
    expect(setItem).toHaveBeenCalled();
    expect(result.current.favouriteIds).toEqual(['a']);
    expect(result.current.isFavourite('a')).toBe(true);

    // A second toggle must build on the in-memory value, not the stale stored one.
    act(() => result.current.toggleFavourite('b'));
    expect(result.current.favouriteIds).toEqual(['a', 'b']);
    act(() => result.current.toggleFavourite('a'));
    expect(result.current.favouriteIds).toEqual(['b']);
  });
});
