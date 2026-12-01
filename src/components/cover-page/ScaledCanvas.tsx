import React from 'react';
import { CoverCanvas, type CoverCanvasProps } from '@/layouts/CoverCanvas';
import { A4_HEIGHT, A4_WIDTH } from '@/layouts/constants';
import { useFitScale } from '@/hooks/useFitScale';

interface ScaledCanvasProps {
  canvasProps: CoverCanvasProps;
  /** Upper bound for the scale. 1 keeps the preview from growing past the native size. */
  maxScale?: number;
  className?: string;
}

/**
 * Shows the fixed 794x1123 canvas scaled (CSS transform) to the width of its container. The canvas
 * keeps its native layout size, so what you see is what exports.
 */
const ScaledCanvas: React.FC<ScaledCanvasProps> = ({ canvasProps, maxScale = Infinity, className }) => {
  const { ref, scale } = useFitScale<HTMLDivElement>(A4_WIDTH, maxScale);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: Number.isFinite(maxScale) ? A4_WIDTH * maxScale : undefined,
        aspectRatio: `${A4_WIDTH} / ${A4_HEIGHT}`,
        overflow: 'hidden',
      }}
    >
      {scale > 0 && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: A4_WIDTH,
            height: A4_HEIGHT,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
        >
          <CoverCanvas {...canvasProps} />
        </div>
      )}
    </div>
  );
};

export default ScaledCanvas;
