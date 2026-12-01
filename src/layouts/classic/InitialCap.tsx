import React, { useCallback, useEffect, useLayoutEffect, useRef } from 'react';

interface Props {
  /** The letter to draw. */
  char: string;
  /** CSS font-family string of the title font. */
  family: string;
  color: string;
  /** Font size of the title text beside the initial, in px. */
  textSize: number;
  /** Line height of the title text, in px. */
  lineHeight: number;
  fontStyle?: string;
}

const SCALE = 3; // backing-store resolution; the canvas is drawn once and scaled by CSS
const PAD = 3;

/**
 * Drop-cap initial drawn on a canvas. html2canvas offsets large in-flow text by a font-size dependent
 * amount, which breaks the alignment between an oversized initial and the title beside it; a canvas is
 * copied into the export pixel for pixel, so the initial lands exactly where it does in the preview.
 * The initial spans two title lines (cap top at the first line, baseline on the second).
 */
export const InitialCap: React.FC<Props> = ({ char, family, color, textSize, lineHeight, fontStyle = 'normal' }) => {
  const ref = useRef<HTMLCanvasElement>(null);

  const draw = useCallback(() => {
    const canvas = ref.current;
    if (!canvas || !char) return;
    // jsdom has no canvas implementation (it logs an error instead of returning null).
    if (typeof navigator !== 'undefined' && /jsdom/i.test(navigator.userAgent)) return;
    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext('2d');
    } catch {
      ctx = null;
    }
    if (!ctx) return;
    const fontOf = (px: number) => `${fontStyle} 400 ${px}px ${family}`;
    // Pick the font size whose capital height equals one and a half title lines plus a cap height.
    ctx.font = fontOf(100);
    const capAt100 = ctx.measureText('H').actualBoundingBoxAscent || 70;
    const target = lineHeight + textSize * 0.66;
    const px = (100 * target) / capAt100;
    ctx.font = fontOf(px);
    const m = ctx.measureText(char);
    const left = m.actualBoundingBoxLeft;
    const ascent = m.actualBoundingBoxAscent;
    const descent = m.actualBoundingBoxDescent;
    const w = Math.ceil(left + m.actualBoundingBoxRight) + PAD * 2;
    const h = Math.ceil(ascent + descent) + PAD * 2;
    canvas.width = w * SCALE;
    canvas.height = h * SCALE;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    // Baseline of the second title line.
    const baseline = lineHeight + Math.round(lineHeight * 0.5 + textSize * 0.3);
    canvas.style.top = `${Math.round(baseline - ascent - PAD)}px`;
    canvas.style.left = `${-PAD}px`;
    const c = canvas.getContext('2d');
    if (!c) return;
    c.scale(SCALE, SCALE);
    c.font = fontOf(px);
    c.fillStyle = color;
    c.textBaseline = 'alphabetic';
    c.fillText(char, PAD + left, PAD + ascent);
  }, [char, family, color, textSize, lineHeight, fontStyle]);

  useLayoutEffect(() => {
    draw();
  }, [draw]);

  useEffect(() => {
    // Redraw once web fonts are in (the first draw may have used the fallback font).
    const fonts = typeof document !== 'undefined' ? document.fonts : undefined;
    if (!fonts) return undefined;
    let live = true;
    const again = () => {
      if (live) draw();
    };
    fonts.load(`400 40px ${family}`, char).then(again, () => undefined);
    fonts.ready.then(again, () => undefined);
    fonts.addEventListener?.('loadingdone', again);
    return () => {
      live = false;
      fonts.removeEventListener?.('loadingdone', again);
    };
  }, [draw, family, char]);

  return <canvas ref={ref} aria-hidden="true" style={{ position: 'absolute', display: 'block' }} />;
};
