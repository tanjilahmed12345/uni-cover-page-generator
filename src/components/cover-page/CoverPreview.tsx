import React, { useLayoutEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize, Minus, Plus, Shuffle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { CoverCanvas, type CoverCanvasProps } from '@/layouts/CoverCanvas';
import { A4_HEIGHT, A4_WIDTH } from '@/layouts/constants';
import { cn } from '@/lib/utils';

interface CoverPreviewProps {
  canvasProps: CoverCanvasProps;
  /** Compact layout (phones and tablets): always fit the whole page, no zoom controls. */
  compact?: boolean;
  onShuffle?: () => void;
  /** Previous / Next layout controls. Hidden when both handlers are omitted. */
  onPrevLayout?: () => void;
  onNextLayout?: () => void;
  /** 1-based position of the current layout in the list the arrows step through. */
  layoutPosition?: { index: number; total: number };
}

const STAGE_PADDING = 24;
const MIN_ZOOM = 0.3;
const MAX_ZOOM = 2;

/** Size of the element, kept up to date with a ResizeObserver. */
function useElementSize<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setSize({ width: el.clientWidth, height: el.clientHeight });
    update();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return { ref, size };
}

/**
 * Live preview: the selected layout at native A4 size on a "desk", scaled with a CSS transform.
 * "Fit" shows the whole page in the available space; "100%" shows it at native size (scrollable).
 */
const CoverPreview: React.FC<CoverPreviewProps> = ({
  canvasProps,
  compact = false,
  onShuffle,
  onPrevLayout,
  onNextLayout,
  layoutPosition,
}) => {
  const [zoom, setZoom] = useState<'fit' | number>('fit');
  const { ref, size } = useElementSize<HTMLDivElement>();

  const availW = Math.max(0, size.width - STAGE_PADDING * 2);
  const availH = Math.max(0, size.height - STAGE_PADDING * 2);
  const fitScale = Math.min(availW / A4_WIDTH, availH / A4_HEIGHT, 1.25);
  const effective = compact || zoom === 'fit' ? fitScale : zoom;
  const scale = Number.isFinite(effective) && effective > 0 ? effective : 0;
  const percent = Math.round(scale * 100);

  const step = (delta: number) => setZoom(Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Math.round((scale + delta) * 10) / 10)));

  return (
    <section aria-label="Cover page preview" className="flex h-full min-h-0 flex-col">
      <p className="sr-only" role="status" aria-live="polite">
        {layoutPosition ? `Layout ${layoutPosition.index} of ${layoutPosition.total}: ${canvasProps.layout.name}` : ''}
      </p>
      <div className="flex h-12 shrink-0 items-center justify-between gap-2 px-3 sm:px-4">
        <div className="min-w-0">
          <h2 className="truncate text-sm font-bold text-foreground">Live preview</h2>
          <p className="truncate text-xs text-muted-foreground">
            {canvasProps.layout.name} &middot; A4
            {layoutPosition && ` \u00b7 ${layoutPosition.index} of ${layoutPosition.total}`}
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          {onPrevLayout && onNextLayout && (
            <div role="group" aria-label="Change layout" className="flex items-center gap-0.5 rounded-lg border bg-card p-0.5 shadow-soft">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 sm:h-7 sm:w-7"
                    aria-label="Previous layout"
                    aria-keyshortcuts="["
                    onClick={onPrevLayout}
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Previous layout ( [ )</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 sm:h-7 sm:w-7"
                    aria-label="Next layout"
                    aria-keyshortcuts="]"
                    onClick={onNextLayout}
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Next layout ( ] )</TooltipContent>
              </Tooltip>
            </div>
          )}
          {onShuffle && compact && (
            <Button type="button" variant="outline" size="sm" onClick={onShuffle}>
              <Shuffle className="h-4 w-4" aria-hidden="true" />
              Surprise me
            </Button>
          )}
          {!compact && (
            <div role="group" aria-label="Preview zoom" className="flex items-center gap-1 rounded-lg border bg-card p-1 shadow-soft">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button type="button" variant="ghost" size="icon" className="h-7 w-7" aria-label="Zoom out" onClick={() => step(-0.1)} disabled={scale <= MIN_ZOOM}>
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Zoom out</TooltipContent>
              </Tooltip>
              <span className="w-11 text-center text-xs font-semibold tabular-nums text-foreground" aria-live="polite">
                {percent}%
              </span>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button type="button" variant="ghost" size="icon" className="h-7 w-7" aria-label="Zoom in" onClick={() => step(0.1)} disabled={scale >= MAX_ZOOM}>
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Zoom in</TooltipContent>
              </Tooltip>
              <span className="mx-0.5 h-4 w-px bg-border" aria-hidden="true" />
              <Button
                type="button"
                variant={zoom === 'fit' ? 'secondary' : 'ghost'}
                size="sm"
                className="h-7 gap-1 px-2 text-xs"
                aria-pressed={zoom === 'fit'}
                onClick={() => setZoom('fit')}
              >
                <Maximize className="h-3.5 w-3.5" aria-hidden="true" />
                Fit
              </Button>
              <Button
                type="button"
                variant={zoom === 1 ? 'secondary' : 'ghost'}
                size="sm"
                className="h-7 px-2 text-xs"
                aria-pressed={zoom === 1}
                onClick={() => setZoom(1)}
              >
                100%
              </Button>
            </div>
          )}
        </div>
      </div>

      <div
        ref={ref}
        data-testid="preview-stage"
        className={cn('stage-bg app-scroll flex min-h-0 flex-1 overflow-auto', compact ? 'rounded-none' : 'mx-3 mb-3 rounded-xl border sm:mx-4')}
        style={{ padding: STAGE_PADDING }}
      >
        <div
          className="m-auto shrink-0 bg-white shadow-page"
          style={{ position: 'relative', width: A4_WIDTH * scale, height: A4_HEIGHT * scale, overflow: 'hidden' }}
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
      </div>
    </section>
  );
};

export default CoverPreview;
