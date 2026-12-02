import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import LayoutThumbnail from './LayoutThumbnail';
import { NEW_PACK_CATEGORIES, isNewLayout } from './newLayouts';
import { TooltipProvider } from '@/components/ui/tooltip';
import { layouts } from '@/layouts/registry';
import { DEFAULT_COVER_DATA, DEFAULT_OVERRIDES, DEFAULT_VISIBILITY } from '@/constants/cover-page';

type ObserverCallback = (entries: { isIntersecting: boolean }[]) => void;
const observers: { callback: ObserverCallback; options?: IntersectionObserverInit; disconnect: () => void }[] = [];

function stubIntersectionObserver() {
  observers.length = 0;
  class FakeObserver {
    constructor(callback: ObserverCallback, options?: IntersectionObserverInit) {
      observers.push({ callback, options, disconnect: () => {} });
    }
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  vi.stubGlobal('IntersectionObserver', FakeObserver);
}

afterEach(() => {
  localStorage.clear();
  vi.stubGlobal('IntersectionObserver', undefined);
});

const layout = layouts[0];

function renderThumb(props: Partial<React.ComponentProps<typeof LayoutThumbnail>> = {}) {
  return render(
    <TooltipProvider>
      <LayoutThumbnail
        layout={layout}
        data={DEFAULT_COVER_DATA}
        visibility={DEFAULT_VISIBILITY}
        overrides={{ ...DEFAULT_OVERRIDES }}
        options={{ dateBorder: false }}
        selected={false}
        onSelect={() => {}}
        {...props}
      />
    </TooltipProvider>,
  );
}

describe('LayoutThumbnail lazy rendering', () => {
  it('shows a placeholder until it nears the viewport, observing with a 300px margin', () => {
    stubIntersectionObserver();
    const { container } = renderThumb();
    expect(screen.getByTestId('thumbnail-placeholder')).toBeTruthy();
    expect(container.querySelector('[data-layout-root], .animate-pulse')).toBeTruthy();
    expect(observers).toHaveLength(1);
    expect(observers[0].options?.rootMargin).toBe('300px');

    act(() => observers[0].callback([{ isIntersecting: false }]));
    expect(screen.getByTestId('thumbnail-placeholder')).toBeTruthy();

    act(() => observers[0].callback([{ isIntersecting: true }]));
    expect(screen.queryByTestId('thumbnail-placeholder')).toBeNull();
  });

  it('keeps the real thumbnail once shown, even if it scrolls away again', () => {
    stubIntersectionObserver();
    renderThumb();
    act(() => observers[0].callback([{ isIntersecting: true }]));
    act(() => observers[0].callback([{ isIntersecting: false }]));
    expect(screen.queryByTestId('thumbnail-placeholder')).toBeNull();
  });

  it('renders immediately when IntersectionObserver is unavailable', () => {
    vi.stubGlobal('IntersectionObserver', undefined);
    renderThumb();
    expect(screen.queryByTestId('thumbnail-placeholder')).toBeNull();
  });
});

describe('LayoutThumbnail favourites', () => {
  it('has no heart unless a toggle handler is given', () => {
    renderThumb();
    expect(screen.queryByRole('button', { name: 'Favourite' })).toBeNull();
  });

  it('renders an aria-pressed heart that toggles without selecting the layout', () => {
    const onSelect = vi.fn();
    const onToggleFavourite = vi.fn();
    const { rerender } = renderThumb({ onSelect, onToggleFavourite, favourite: false });
    const heart = screen.getByRole('button', { name: 'Favourite' });
    expect(heart.getAttribute('aria-pressed')).toBe('false');
    // The layout name is announced as the description.
    expect(document.getElementById(heart.getAttribute('aria-describedby')!)?.textContent).toBe(layout.name);

    fireEvent.click(heart);
    expect(onToggleFavourite).toHaveBeenCalledWith(layout.id);
    expect(onSelect).not.toHaveBeenCalled();

    rerender(
      <TooltipProvider>
        <LayoutThumbnail
          layout={layout}
          data={DEFAULT_COVER_DATA}
          visibility={DEFAULT_VISIBILITY}
          overrides={{ ...DEFAULT_OVERRIDES }}
          options={{ dateBorder: false }}
          selected={false}
          onSelect={onSelect}
          onToggleFavourite={onToggleFavourite}
          favourite
        />
      </TooltipProvider>,
    );
    expect(screen.getByRole('button', { name: 'Favourite' }).getAttribute('aria-pressed')).toBe('true');
  });
});

describe('New badge', () => {
  it('marks exactly the eleven newest packs', () => {
    expect([...NEW_PACK_CATEGORIES]).toEqual([
      'Elegant', 'Bold', 'Geometric', 'Editorial', 'Nature', 'Tech', 'Heritage', 'Retro', 'Corporate', 'Playful', 'Science',
    ]);
    for (const c of ['Classic', 'Modern', 'Creative', 'Minimal', 'Academic'] as const) {
      expect(isNewLayout({ ...layout, category: c })).toBe(false);
    }
    expect(isNewLayout({ ...layout, category: 'Retro' })).toBe(true);
  });

  it('shows the badge on layouts from a new pack only', () => {
    renderThumb({ layout: { ...layout, category: 'Retro' } });
    expect(screen.getAllByText('New').length).toBeGreaterThan(0);
  });

  it('does not show it on older packs', () => {
    renderThumb({ layout: { ...layout, category: 'Classic' } });
    expect(screen.queryByText('New')).toBeNull();
  });
});
