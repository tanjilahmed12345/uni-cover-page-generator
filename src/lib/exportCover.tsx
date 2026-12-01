import React from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { CoverCanvas, type CoverCanvasProps } from '@/layouts/CoverCanvas';
import { A4_HEIGHT, A4_HEIGHT_MM, A4_WIDTH, A4_WIDTH_MM } from '@/layouts/constants';
import { primaryFamily } from '@/layouts/fonts';
import { EXPORT_SCALE } from '@/constants/cover-page';

export type ImageFormat = 'png' | 'jpg' | 'webp';

const MIME: Record<ImageFormat, string> = {
  png: 'image/png',
  jpg: 'image/jpeg',
  webp: 'image/webp',
};

const FONT_WAIT_MS = 8000;

/** File-system safe base name from the project title. */
export function safeFileName(title: string, fallback = 'cover'): string {
  const cleaned = title
    .replace(/[\\/:*?"<>|]/g, '')
    .replace(/\p{Cc}/gu, '')
    .trim()
    .replace(/\s+/g, '_')
    .slice(0, 80);
  return `${cleaned || fallback}_cover`;
}

async function waitForAssets(node: HTMLElement, props: CoverCanvasProps): Promise<void> {
  const images = Array.from(node.querySelectorAll('img'));
  await Promise.all(
    images.map((img) =>
      img.complete
        ? Promise.resolve()
        : new Promise<void>((resolve) => {
            img.onload = () => resolve();
            img.onerror = () => resolve();
          }),
    ),
  );

  if (!('fonts' in document)) return;
  const text = node.textContent ?? '';
  const families = [props.fonts.heading, props.fonts.body, props.fonts.accent]
    .filter((f): f is string => Boolean(f))
    .map(primaryFamily);
  // Normal and italic faces: italic is used by the user's "Italic" override and by some layouts.
  const faces = ['400', '600', '700', 'italic 400', 'italic 700'];
  const loads = families.flatMap((family) =>
    faces.map((face) => document.fonts.load(`${face} 20px "${family}"`, text).catch(() => [])),
  );
  // Never hang the export if the font CDN is unreachable: fall back to whatever is available.
  await Promise.race([
    Promise.all(loads).then(() => document.fonts.ready),
    new Promise((resolve) => setTimeout(resolve, FONT_WAIT_MS)),
  ]);
}

/**
 * Renders the cover at its native 794x1123 px size into an offscreen host (independent of the
 * scaled on-screen preview), captures it, and removes the host.
 */
export async function renderCoverToCanvas(props: CoverCanvasProps): Promise<HTMLCanvasElement> {
  const host = document.createElement('div');
  host.setAttribute('aria-hidden', 'true');
  Object.assign(host.style, {
    position: 'fixed',
    left: '-10000px',
    top: '0',
    width: `${A4_WIDTH}px`,
    height: `${A4_HEIGHT}px`,
    pointerEvents: 'none',
  });
  document.body.appendChild(host);
  const root = createRoot(host);
  try {
    let node: HTMLDivElement | null = null;
    flushSync(() => {
      root.render(<CoverCanvas {...props} ref={(el) => { node = el; }} />);
    });
    if (!node) throw new Error('Cover canvas did not render');
    await waitForAssets(node, props);
    // Let layout settle after fonts swap in.
    await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
    return await html2canvas(node, {
      scale: EXPORT_SCALE,
      useCORS: true,
      backgroundColor: props.palette.paper,
      logging: false,
      width: A4_WIDTH,
      height: A4_HEIGHT,
      windowWidth: A4_WIDTH,
      windowHeight: A4_HEIGHT,
      scrollX: 0,
      scrollY: 0,
    });
  } finally {
    root.unmount();
    host.remove();
  }
}

/** A4 portrait PDF with the cover filling the whole page (no margins). */
export function canvasToPdf(canvas: HTMLCanvasElement): jsPDF {
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });
  pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, A4_WIDTH_MM, A4_HEIGHT_MM, undefined, 'FAST');
  return pdf;
}

export async function exportPdf(props: CoverCanvasProps, fileBase: string): Promise<void> {
  const canvas = await renderCoverToCanvas(props);
  canvasToPdf(canvas).save(`${fileBase}.pdf`);
}

/**
 * Downloads the cover as an image and returns the format actually written. Browsers that cannot
 * encode WebP (Safari) silently return PNG from toDataURL, so detect that and name the file honestly.
 */
export async function exportImage(props: CoverCanvasProps, fileBase: string, format: ImageFormat): Promise<ImageFormat> {
  const canvas = await renderCoverToCanvas(props);
  let actual = format;
  let href = canvas.toDataURL(MIME[format], 0.92);
  if (!href.startsWith(`data:${MIME[format]}`)) {
    actual = 'png';
    href = canvas.toDataURL(MIME.png);
  }
  const link = document.createElement('a');
  link.download = `${fileBase}.${actual}`;
  link.href = href;
  link.click();
  return actual;
}
