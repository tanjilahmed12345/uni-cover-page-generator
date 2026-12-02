import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { TooltipProvider } from '@/components/ui/tooltip';
import { layouts } from '@/layouts/registry';
import CoverPage from './CoverPage';
import { neverIntersecting } from '@/test/neverIntersecting';

neverIntersecting();

function mockViewport(matches: boolean) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches,
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
    onchange: null,
  })) as unknown as typeof window.matchMedia;
}

const renderPage = () =>
  render(
    <TooltipProvider>
      <CoverPage />
    </TooltipProvider>,
  );

afterEach(() => {
  // Restore the jsdom default (no matchMedia).
  delete (window as { matchMedia?: unknown }).matchMedia;
});

describe('CoverPage on a phone', () => {
  it('shows Edit, Preview and Layouts tabs with a sticky download button and switches between them', () => {
    mockViewport(false);
    renderPage();
    const tabs = screen.getAllByRole('tab');
    expect(tabs.map((t) => t.textContent)).toEqual(['Edit', 'Preview', 'Layouts']);
    expect(screen.getByRole('button', { name: 'Download PDF' })).toBeTruthy();
    expect(screen.getByRole('tab', { name: /preview/i }).getAttribute('aria-selected')).toBe('true');

    fireEvent.mouseDown(screen.getByRole('tab', { name: /edit/i }), { button: 0 });
    expect(screen.getByRole('tab', { name: /edit/i }).getAttribute('aria-selected')).toBe('true');
    expect(screen.getByLabelText('University name')).toBeTruthy();
  });

  it('opens the layout browser from the Layouts tab, applies a layout and closes it with Escape', () => {
    mockViewport(false);
    renderPage();
    fireEvent.mouseDown(screen.getByRole('tab', { name: /layouts/i }), { button: 0 });
    fireEvent.click(screen.getByRole('button', { name: /browse all layouts/i }));
    const dialog = screen.getByRole('dialog', { name: /browse all layouts/i });
    expect(dialog).toBeTruthy();

    fireEvent.keyDown(dialog, { key: 'Escape', code: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: /browse all layouts/i }));
    const target = layouts[3];
    fireEvent.click(screen.getByRole('button', { name: `${target.name}, ${target.category} layout` }));
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});

describe('CoverPage on desktop', () => {
  it('shows the three zones at once: form, preview and layout gallery, with no mobile tabs', () => {
    mockViewport(true);
    renderPage();
    expect(screen.queryAllByRole('tab')).toHaveLength(0);
    expect(screen.getByRole('region', { name: /cover page preview/i })).toBeTruthy();
    expect(screen.getByRole('button', { name: /browse all layouts/i })).toBeTruthy();
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('University Cover Page Generator');
    expect(screen.getByText(`${layouts.length} layouts`)).toBeTruthy();
  });

  it('hides and shows a field with the eye toggle and loads sample data', () => {
    mockViewport(true);
    renderPage();
    const eye = screen.getByRole('button', { name: 'Show University name on the cover' });
    expect(eye.getAttribute('aria-pressed')).toBe('true');
    fireEvent.click(eye);
    expect(eye.getAttribute('aria-pressed')).toBe('false');

    fireEvent.change(screen.getByLabelText('University name'), { target: { value: 'Somewhere Else' } });
    fireEvent.click(screen.getByRole('button', { name: /load sample data/i }));
    expect((screen.getByLabelText('University name') as HTMLInputElement).value).toBe('University of Codeforces');
    expect(screen.getByRole('button', { name: 'Show University name on the cover' }).getAttribute('aria-pressed')).toBe('true');
  });
});

describe('CoverPage previous / next layout', () => {
  const currentPressed = () =>
    screen
      .getAllByRole('button', { pressed: true })
      .map((b) => b.getAttribute('data-layout-id'))
      .find(Boolean);

  it('steps through the registry order with the arrow buttons and wraps around', () => {
    mockViewport(true);
    renderPage();
    expect(currentPressed()).toBe(layouts[0].id);
    fireEvent.click(screen.getByRole('button', { name: 'Next layout' }));
    expect(currentPressed()).toBe(layouts[1].id);
    fireEvent.click(screen.getByRole('button', { name: 'Previous layout' }));
    expect(currentPressed()).toBe(layouts[0].id);
    fireEvent.click(screen.getByRole('button', { name: 'Previous layout' }));
    expect(currentPressed()).toBe(layouts[layouts.length - 1].id);
    expect(screen.getAllByText(new RegExp(`${layouts.length} of ${layouts.length}`)).length).toBeGreaterThan(0);
  });

  it('follows the gallery filter', () => {
    mockViewport(true);
    renderPage();
    fireEvent.click(screen.getByRole('button', { name: /^Modern\s*\d+$/ }));
    const modern = layouts.filter((l) => l.category === 'Modern');
    // The selected layout (Classic) is not in the Modern list, so the first press falls back to the registry order.
    fireEvent.click(screen.getByRole('button', { name: 'Next layout' }));
    fireEvent.click(screen.getByRole('button', { name: `${modern[0].name}, Modern layout` }));
    expect(currentPressed()).toBe(modern[0].id);
    fireEvent.click(screen.getByRole('button', { name: 'Next layout' }));
    expect(currentPressed()).toBe(modern[1].id);
  });

  it('switches layout with the [ and ] keys, but not while typing', () => {
    mockViewport(true);
    renderPage();
    fireEvent.keyDown(document.body, { key: ']' });
    expect(currentPressed()).toBe(layouts[1].id);
    fireEvent.keyDown(document.body, { key: '[' });
    expect(currentPressed()).toBe(layouts[0].id);

    const input = screen.getByLabelText('University name');
    fireEvent.keyDown(input, { key: ']' });
    expect(currentPressed()).toBe(layouts[0].id);
    fireEvent.keyDown(document.body, { key: ']', ctrlKey: true });
    expect(currentPressed()).toBe(layouts[0].id);

    // Key repeat, IME composition and rich-text / textbox targets are ignored too.
    fireEvent.keyDown(document.body, { key: ']', repeat: true });
    fireEvent.keyDown(document.body, { key: ']', isComposing: true });
    expect(currentPressed()).toBe(layouts[0].id);
    const editable = document.createElement('div');
    editable.setAttribute('contenteditable', '');
    document.body.appendChild(editable);
    fireEvent.keyDown(editable, { key: ']' });
    const textbox = document.createElement('div');
    textbox.setAttribute('role', 'textbox');
    document.body.appendChild(textbox);
    fireEvent.keyDown(textbox, { key: ']' });
    expect(currentPressed()).toBe(layouts[0].id);
    editable.remove();
    textbox.remove();
  });
});
