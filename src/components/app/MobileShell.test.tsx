import React from 'react';
import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import MobileShell from './MobileShell';

function setup() {
  render(
    <MobileShell
      editor={<p>editor panel</p>}
      preview={<p>preview panel</p>}
      layouts={<p>layouts panel</p>}
      download={<button type="button">Download PDF</button>}
    />,
  );
}

const select = (name: RegExp) => fireEvent.mouseDown(screen.getByRole('tab', { name }), { button: 0 });
const visible = (text: string) => screen.getByText(text).closest('[role="tabpanel"]')!.getAttribute('data-state') === 'active';

describe('MobileShell', () => {
  it('offers Edit, Preview and Layouts tabs and the download button in the bottom bar', () => {
    setup();
    expect(screen.getAllByRole('tab').map((t) => t.textContent)).toEqual(['Edit', 'Preview', 'Layouts']);
    expect(screen.getByRole('button', { name: 'Download PDF' })).toBeTruthy();
  });

  it('starts on Preview and switches the visible panel with the tabs', () => {
    setup();
    expect(screen.getByRole('tab', { name: /preview/i }).getAttribute('aria-selected')).toBe('true');
    expect(visible('preview panel')).toBe(true);
    expect(visible('editor panel')).toBe(false);

    select(/edit/i);
    expect(screen.getByRole('tab', { name: /edit/i }).getAttribute('aria-selected')).toBe('true');
    expect(visible('editor panel')).toBe(true);
    expect(visible('preview panel')).toBe(false);

    select(/layouts/i);
    expect(visible('layouts panel')).toBe(true);
    expect(visible('editor panel')).toBe(false);
  });

  it('keeps hidden panels mounted so their state survives a tab switch', () => {
    setup();
    select(/layouts/i);
    expect(screen.getByText('editor panel')).toBeTruthy();
    expect(screen.getByText('preview panel')).toBeTruthy();
  });

  it('moves between tabs with the arrow keys', async () => {
    setup();
    const preview = screen.getByRole('tab', { name: /preview/i });
    preview.focus();
    fireEvent.keyDown(preview, { key: 'ArrowRight' });
    await waitFor(() => expect(document.activeElement).toBe(screen.getByRole('tab', { name: /layouts/i })));
  });
});
