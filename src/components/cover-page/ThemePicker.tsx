import React from 'react';
import { Check, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { FontPair, Palette } from '@/layouts/types';
import { palettes } from '@/layouts/palettes';
import { fontPairs } from '@/layouts/fonts';

interface ThemePickerProps {
  palette: Palette;
  fonts: FontPair;
  isLayoutDefault: boolean;
  onSelectPalette: (id: string) => void;
  onSelectFontPair: (id: string) => void;
  onResetToLayoutDefault: () => void;
}

const ring = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2';

/** Colour palette swatches and font pairing buttons that apply to the current layout. */
const ThemePicker: React.FC<ThemePickerProps> = ({
  palette,
  fonts,
  isLayoutDefault,
  onSelectPalette,
  onSelectFontPair,
  onResetToLayoutDefault,
}) => (
  <section aria-label="Colours and fonts" className="space-y-4 rounded-xl border bg-card p-3 shadow-soft">
    <div className="flex items-center justify-between gap-2">
      <h3 className="whitespace-nowrap text-sm font-bold text-foreground">Colours and fonts</h3>
      <Button type="button" variant="outline" size="sm" className="h-8 px-2.5 text-xs" onClick={onResetToLayoutDefault} disabled={isLayoutDefault} aria-label="Reset to layout default" title="Reset palette and fonts to this layout's default">
        <RotateCcw className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
        Reset to default
      </Button>
    </div>

    <div>
      <p id="palette-label" className="mb-2 text-xs font-medium text-muted-foreground">
        Palette: <span className="text-foreground">{palette.name}</span>
      </p>
      <div role="group" aria-labelledby="palette-label" className="flex flex-wrap gap-2">
        {palettes.map((p) => {
          const selected = p.id === palette.id;
          return (
            <button
              key={p.id}
              type="button"
              aria-pressed={selected}
              aria-label={p.name}
              title={p.name}
              onClick={() => onSelectPalette(p.id)}
              className={cn(
                'relative h-9 w-9 rounded-full border border-border',
                ring,
                selected && 'ring-2 ring-primary ring-offset-2',
              )}
              style={{
                background: `linear-gradient(135deg, ${p.primary} 0 45%, ${p.accent} 45% 70%, ${p.paper} 70% 100%)`,
              }}
            >
              {selected && (
                <Check
                  className="absolute inset-0 m-auto h-4 w-4 drop-shadow"
                  style={{ color: p.onPrimary }}
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>

    <div>
      <p id="font-label" className="mb-2 text-xs font-medium text-muted-foreground">
        Font pairing: <span className="text-foreground">{fonts.name}</span>
      </p>
      <div
        role="group"
        aria-labelledby="font-label"
        className="grid max-h-60 gap-2 overflow-y-auto pr-1"
        style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))' }}
      >
        {fontPairs.map((f) => {
          const selected = f.id === fonts.id;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={selected}
              aria-label={f.name}
              onClick={() => onSelectFontPair(f.id)}
              className={cn(
                'rounded-md border p-2 text-left transition-colors hover:bg-muted',
                ring,
                selected && 'border-primary bg-primary/10 ring-1 ring-primary',
              )}
            >
              <span className="block truncate text-lg leading-tight text-foreground" style={{ fontFamily: f.heading }}>
                Aa University
              </span>
              <span className="block truncate text-xs text-muted-foreground" style={{ fontFamily: f.body }}>
                {f.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  </section>
);

export default ThemePicker;
