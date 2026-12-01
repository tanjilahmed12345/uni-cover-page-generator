import type React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useCoverData } from './useCoverData';

vi.mock('sonner', () => ({ toast: { error: vi.fn(), success: vi.fn(), warning: vi.fn(), info: vi.fn() } }));

function changeEvent(file: File): React.ChangeEvent<HTMLInputElement> {
  const target = { files: [file], value: 'C:\\fakepath\\file' } as unknown as HTMLInputElement;
  return { target } as React.ChangeEvent<HTMLInputElement>;
}

describe('useCoverData handleLogoUpload', () => {
  it('clears the file input even when the file is rejected, so the same file can be picked again', () => {
    const { result } = renderHook(() => useCoverData(null));
    const notImage = changeEvent(new File(['x'], 'notes.txt', { type: 'text/plain' }));
    result.current.handleLogoUpload(notImage);
    expect(notImage.target.value).toBe('');

    const tooBig = changeEvent(new File([new Uint8Array(5 * 1024 * 1024 + 1)], 'huge.png', { type: 'image/png' }));
    result.current.handleLogoUpload(tooBig);
    expect(tooBig.target.value).toBe('');
  });

  it('clears the input for an accepted image too', () => {
    const { result } = renderHook(() => useCoverData(null));
    const ok = changeEvent(new File(['x'], 'logo.png', { type: 'image/png' }));
    result.current.handleLogoUpload(ok);
    expect(ok.target.value).toBe('');
  });
});
