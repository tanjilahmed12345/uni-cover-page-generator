import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import LayoutGallery from './LayoutGallery';
import { layouts } from '@/layouts/registry';
import { getFontPair } from '@/layouts/fonts';
import { getPalette } from '@/layouts/palettes';
import { DEFAULT_COVER_DATA, DEFAULT_OVERRIDES, DEFAULT_VISIBILITY } from '@/constants/cover-page';

function setup(layoutId = layouts[0].id, isLayoutDefault = true) {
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
    fireEvent.click(screen.getByRole('button', { name: 'Modern' }));
    expect(screen.queryByRole('button', { name: /Classic Centered/ })).toBeNull();
    expect(screen.getByRole('button', { name: /Modern Grid/ })).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'All' }));
    fireEvent.change(screen.getByRole('searchbox', { name: /search layouts/i }), { target: { value: 'hairline' } });
    expect(screen.getByRole('button', { name: /Minimal Left/ })).toBeTruthy();
    expect(screen.queryByRole('button', { name: /Modern Grid/ })).toBeNull();

    fireEvent.change(screen.getByRole('searchbox', { name: /search layouts/i }), { target: { value: 'qqqq' } });
    expect(screen.getAllByText(/no layouts match/i).length).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole('button', { name: /clear search and filters/i }));
    expect(screen.getByRole('button', { name: /Classic Centered/ })).toBeTruthy();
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
});
