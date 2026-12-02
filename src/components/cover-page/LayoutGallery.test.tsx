import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { afterEach } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { FAVOURITES_KEY } from '@/hooks/useFavouriteLayouts';
import LayoutGallery from './LayoutGallery';
import { layouts } from '@/layouts/registry';
import { getFontPair } from '@/layouts/fonts';
import { getPalette } from '@/layouts/palettes';
import { DEFAULT_COVER_DATA, DEFAULT_OVERRIDES, DEFAULT_VISIBILITY } from '@/constants/cover-page';
import { neverIntersecting } from '@/test/neverIntersecting';

neverIntersecting();

const HEART = /^(Add|Remove) .+ (to|from) favourites$/;

afterEach(() => localStorage.clear());

function setup(layoutId = layouts[0].id, isLayoutDefault = true, extra: { onVisibleIdsChange?: (ids: string[]) => void } = {}) {
  const handlers = {
    onSelectLayout: vi.fn(),
    onSelectPalette: vi.fn(),
    onSelectFontPair: vi.fn(),
    onResetToLayoutDefault: vi.fn(),
  };
  render(
    <LayoutGallery
      data={DEFAULT_COVER_DATA}
      visibility={DEFAULT_VISIBILITY}
      overrides={{ ...DEFAULT_OVERRIDES }}
      dateBorder={false}
      layoutId={layoutId}
      palette={getPalette('maroon')!}
      fonts={getFontPair('garamond-inter')!}
      isLayoutDefault={isLayoutDefault}
      {...handlers}
      {...extra}
    />,
  );
  return handlers;
}

describe('LayoutGallery', () => {
  it('lists every layout as a labelled toggle button with aria-pressed', () => {
    setup(layouts[1].id);
    for (const l of layouts) {
      const button = screen.getByRole('button', { name: `${l.name}, ${l.category} layout` });
      expect(button.getAttribute('aria-pressed')).toBe(String(l.id === layouts[1].id));
    }
  });

  it('selects a layout on click', () => {
    const { onSelectLayout } = setup();
    fireEvent.click(screen.getByRole('button', { name: `${layouts[1].name}, ${layouts[1].category} layout` }));
    expect(onSelectLayout).toHaveBeenCalledWith(layouts[1].id);
  });

  it('filters by category and by search, with an empty state', () => {
    setup();
    fireEvent.click(screen.getByRole('button', { name: /^Modern\s*\d+$/ }));
    expect(screen.queryByRole('button', { name: /^Classic Centered, / })).toBeNull();
    expect(screen.getByRole('button', { name: /^Modern Grid, / })).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /^All\s*\d+$/ }));
    fireEvent.change(screen.getByRole('searchbox', { name: /search layouts/i }), { target: { value: 'hairline' } });
    expect(screen.getByRole('button', { name: /^Minimal Left, / })).toBeTruthy();
    expect(screen.queryByRole('button', { name: /^Modern Grid, / })).toBeNull();

    fireEvent.change(screen.getByRole('searchbox', { name: /search layouts/i }), { target: { value: 'qqqq' } });
    expect(screen.getAllByText(/no layouts match/i).length).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole('button', { name: /clear search and filters/i }));
    expect(screen.getByRole('button', { name: /^Classic Centered, / })).toBeTruthy();
  });

  it('applies palette and font choices and resets to the layout default', () => {
    const h = setup(layouts[0].id, false);
    fireEvent.click(screen.getByRole('button', { name: 'Forest' }));
    expect(h.onSelectPalette).toHaveBeenCalledWith('forest');
    expect(screen.getByRole('button', { name: 'Maroon' }).getAttribute('aria-pressed')).toBe('true');

    fireEvent.click(screen.getByRole('button', { name: /Cinzel \+ Crimson Pro/ }));
    expect(h.onSelectFontPair).toHaveBeenCalledWith('cinzel-crimson');

    fireEvent.click(screen.getByRole('button', { name: /reset to layout default/i }));
    expect(h.onResetToLayoutDefault).toHaveBeenCalled();
  });

  it('disables "Reset to layout default" when already at the default', () => {
    setup(layouts[0].id, true);
    expect((screen.getByRole('button', { name: /reset to layout default/i }) as HTMLButtonElement).disabled).toBe(true);
  });

  it('shows the total layout count in the header', () => {
    setup();
    expect(screen.getByText(`${layouts.length} layouts in total`)).toBeTruthy();
  });

  it('puts every category chip in one non-wrapping scroll row with counts and a Favourites chip', () => {
    setup();
    const row = screen.getByRole('group', { name: /filter layouts by category/i });
    expect(row.className).toContain('overflow-x-auto');
    expect(row.className).toContain('flex-nowrap');
    const all = within(row).getByRole('button', { name: new RegExp(`^All\\s*${layouts.length}$`) });
    expect(all.getAttribute('aria-pressed')).toBe('true');
    const modernCount = layouts.filter((l) => l.category === 'Modern').length;
    expect(within(row).getByRole('button', { name: new RegExp(`^Modern\\s*${modernCount}$`) })).toBeTruthy();
    expect(within(row).getByRole('button', { name: /^Favourites\s*0$/ })).toBeTruthy();
  });

  it('favourites a layout, persists it, counts it and filters by it', () => {
    setup();
    const card = screen.getByRole('button', { name: `${layouts[2].name}, ${layouts[2].category} layout` }).parentElement!;
    const heart = within(card).getByRole('button', { name: HEART });
    expect(heart.getAttribute('aria-pressed')).toBe('false');
    fireEvent.click(heart);
    expect(within(card).getByRole('button', { name: HEART }).getAttribute('aria-pressed')).toBe('true');
    expect(JSON.parse(localStorage.getItem(FAVOURITES_KEY)!)).toEqual([layouts[2].id]);

    fireEvent.click(screen.getByRole('button', { name: /^Favourites\s*1$/ }));
    expect(screen.getAllByRole('button', { name: /layout$/ })).toHaveLength(1);
    expect(screen.getByRole('button', { name: `${layouts[2].name}, ${layouts[2].category} layout` })).toBeTruthy();

    // Un-favouriting from the filtered list empties it and shows the hint.
    fireEvent.click(screen.getByRole('button', { name: HEART }));
    expect(screen.getByText(/no favourites yet/i)).toBeTruthy();
    expect(JSON.parse(localStorage.getItem(FAVOURITES_KEY)!)).toEqual([]);
  });

  it('restores favourites from localStorage and survives corrupt data', () => {
    localStorage.setItem(FAVOURITES_KEY, JSON.stringify([layouts[0].id, layouts[1].id]));
    setup();
    expect(screen.getByRole('button', { name: /^Favourites\s*2$/ })).toBeTruthy();
    cleanup();
    localStorage.setItem(FAVOURITES_KEY, '{not json');
    setup();
    expect(screen.getByRole('button', { name: /^Favourites\s*0$/ })).toBeTruthy();
  });

  it('reports the listed ids so Previous / Next can follow the filter', () => {
    const onVisibleIdsChange = vi.fn();
    setup(layouts[0].id, true, { onVisibleIdsChange });
    expect(onVisibleIdsChange).toHaveBeenLastCalledWith(layouts.map((l) => l.id));
    fireEvent.click(screen.getByRole('button', { name: /^Modern\s*\d+$/ }));
    expect(onVisibleIdsChange).toHaveBeenLastCalledWith(layouts.filter((l) => l.category === 'Modern').map((l) => l.id));
  });
});
