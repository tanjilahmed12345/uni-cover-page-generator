import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import LayoutBrowser from './LayoutBrowser';
import { layouts } from '@/layouts/registry';
import { isNewLayout } from './newLayouts';
import { DEFAULT_COVER_DATA, DEFAULT_OVERRIDES, DEFAULT_VISIBILITY } from '@/constants/cover-page';
import { neverIntersecting } from '@/test/neverIntersecting';

neverIntersecting();

const HEART = /^(Add|Remove) .+ (to|from) favourites$/;

afterEach(() => localStorage.clear());

function Harness({ onSelectLayout, onShuffle }: { onSelectLayout: (id: string) => void; onShuffle?: () => void }) {
  const [open, setOpen] = React.useState(false);
  const opener = React.useRef<HTMLButtonElement>(null);
  return (
    <>
      <button type="button" ref={opener} onClick={() => setOpen(true)}>
        Open browser
      </button>
      <LayoutBrowser
        open={open}
        onOpenChange={setOpen}
        data={DEFAULT_COVER_DATA}
        visibility={DEFAULT_VISIBILITY}
        overrides={{ ...DEFAULT_OVERRIDES }}
        options={{ dateBorder: false }}
        layoutId={layouts[0].id}
        onSelectLayout={onSelectLayout}
        onShuffle={onShuffle}
        returnFocusRef={opener}
      />
    </>
  );
}

function openBrowser(onSelectLayout = vi.fn(), onShuffle?: () => void) {
  render(<Harness onSelectLayout={onSelectLayout} onShuffle={onShuffle} />);
  fireEvent.click(screen.getByRole('button', { name: 'Open browser' }));
  return { dialog: screen.getByRole('dialog', { name: /browse all layouts/i }), onSelectLayout };
}

const layoutButtons = (dialog: HTMLElement) => within(dialog).getAllByRole('button', { name: /layout$/ });

describe('LayoutBrowser dialog', () => {
  it('opens with every layout and a count on each category tab', () => {
    const { dialog } = openBrowser();
    expect(layoutButtons(dialog)).toHaveLength(layouts.length);
    const all = within(dialog).getByRole('tab', { name: new RegExp(`^All\\s*${layouts.length}$`) });
    expect(all.getAttribute('aria-selected')).toBe('true');
    const modernCount = layouts.filter((l) => l.category === 'Modern').length;
    expect(within(dialog).getByRole('tab', { name: new RegExp(`^Modern\\s*${modernCount}$`) })).toBeTruthy();
  });

  it('filters by category tab', () => {
    const { dialog } = openBrowser();
    fireEvent.mouseDown(within(dialog).getByRole('tab', { name: /^Modern/ }), { button: 0 });
    const modern = layouts.filter((l) => l.category === 'Modern');
    expect(layoutButtons(dialog)).toHaveLength(modern.length);
    expect(within(dialog).queryByRole('button', { name: /^Classic Centered, / })).toBeNull();
    expect(within(dialog).getByRole('button', { name: new RegExp(`^${modern[0].name}, `) })).toBeTruthy();
  });

  it('filters by search, updates the tab counts and shows an empty state', () => {
    const { dialog } = openBrowser();
    const search = within(dialog).getByRole('searchbox', { name: /search all layouts/i });
    fireEvent.change(search, { target: { value: 'hairline' } });
    expect(within(dialog).getByRole('button', { name: /^Minimal Left, / })).toBeTruthy();
    expect(within(dialog).queryByRole('button', { name: /^Modern Grid, / })).toBeNull();
    expect(within(dialog).getByRole('tab', { name: /^Modern\s*0$/ })).toBeTruthy();

    fireEvent.change(search, { target: { value: 'qqqq' } });
    expect(within(dialog).getAllByText(/no layouts match/i).length).toBeGreaterThan(0);
    fireEvent.click(within(dialog).getByRole('button', { name: /clear search and filters/i }));
    expect(layoutButtons(dialog)).toHaveLength(layouts.length);
  });

  it('returns focus to the opening button when closed', async () => {
    openBrowser();
    const dialog = screen.getByRole('dialog');
    fireEvent.keyDown(dialog, { key: 'Escape', code: 'Escape' });
    await waitFor(() => expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Open browser' })));
  });

  it('selects a layout and closes', () => {
    const { dialog, onSelectLayout } = openBrowser();
    fireEvent.click(within(dialog).getByRole('button', { name: `${layouts[1].name}, ${layouts[1].category} layout` }));
    expect(onSelectLayout).toHaveBeenCalledWith(layouts[1].id);
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('closes with Escape without selecting anything', () => {
    const { dialog, onSelectLayout } = openBrowser();
    fireEvent.keyDown(dialog, { key: 'Escape', code: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(onSelectLayout).not.toHaveBeenCalled();
  });

  it('marks the selected layout and the newest packs with a New badge', () => {
    const { dialog } = openBrowser();
    expect(within(dialog).getByRole('button', { name: `${layouts[0].name}, ${layouts[0].category} layout` }).getAttribute('aria-pressed')).toBe('true');
    // Packs are filled in over time, so only require badges once a "new" pack has layouts.
    if (layouts.some(isNewLayout)) expect(within(dialog).getAllByText('New').length).toBeGreaterThan(0);
  });

  it('runs "Surprise me" and closes', () => {
    const onShuffle = vi.fn();
    const { dialog } = openBrowser(vi.fn(), onShuffle);
    fireEvent.click(within(dialog).getByRole('button', { name: /surprise me/i }));
    expect(onShuffle).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('has a Favourites tab with a count that follows the hearts', () => {
    const { dialog } = openBrowser();
    expect(within(dialog).getByRole('tab', { name: /^Favourites\s*0$/ })).toBeTruthy();
    const card = within(dialog).getByRole('button', { name: `${layouts[1].name}, ${layouts[1].category} layout` }).parentElement!;
    fireEvent.click(within(card).getByRole('button', { name: HEART }));
    expect(within(dialog).getByRole('tab', { name: /^Favourites\s*1$/ })).toBeTruthy();
    fireEvent.mouseDown(within(dialog).getByRole('tab', { name: /^Favourites/ }), { button: 0 });
    expect(layoutButtons(dialog)).toHaveLength(1);
  });

  it('keeps all category tabs in one scrollable row', () => {
    const { dialog } = openBrowser();
    const list = within(dialog).getByRole('tablist');
    expect(list.className).toContain('overflow-x-auto');
    expect(list.className).toContain('flex-nowrap');
  });
});
