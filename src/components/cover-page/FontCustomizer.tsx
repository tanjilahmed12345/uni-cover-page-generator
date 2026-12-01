import React from 'react';
import { Type } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FONT_FAMILY_OPTIONS, FONT_SIZE_OPTIONS, FONT_STYLE_OPTIONS } from '@/constants/cover-page';
import type { FontOverride } from '@/layouts/types';

interface FontCustomizerProps {
  /** Which text this customises, used for accessible names ("University name"). */
  label: string;
  value: FontOverride;
  onFontChange: (property: string, value: string) => void;
}

const FontCustomizer: React.FC<FontCustomizerProps> = ({ label, value, onFontChange }) => {
  const controls = [
    { property: 'size', title: 'Size', current: value.size, options: FONT_SIZE_OPTIONS },
    { property: 'family', title: 'Font', current: value.family, options: FONT_FAMILY_OPTIONS },
    { property: 'style', title: 'Style', current: value.style, options: FONT_STYLE_OPTIONS },
  ] as const;

  return (
    <div className="rounded-lg border bg-muted/40 p-3">
      <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
        <Type className="h-3.5 w-3.5" aria-hidden="true" />
        {label} text style
      </p>
      <div className="grid grid-cols-3 gap-2">
        {controls.map(({ property, title, current, options }) => (
          <div key={property} className="min-w-0">
            <Label className="text-xs font-semibold text-foreground">{title}</Label>
            <Select value={current} onValueChange={(v) => onFontChange(property, v)}>
              <SelectTrigger className="mt-1 h-9 px-2 text-xs" aria-label={`${label} ${title === 'Font' ? 'font family' : title === 'Size' ? 'font size' : 'font style'}`}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {options.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FontCustomizer;
