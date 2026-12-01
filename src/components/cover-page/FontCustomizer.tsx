import React from 'react';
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
    { property: 'size', title: 'Font Size', current: value.size, options: FONT_SIZE_OPTIONS },
    { property: 'family', title: 'Font Family', current: value.family, options: FONT_FAMILY_OPTIONS },
    { property: 'style', title: 'Font Style', current: value.style, options: FONT_STYLE_OPTIONS },
  ] as const;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:ml-4 p-3 bg-muted/30 rounded">
      {controls.map(({ property, title, current, options }) => (
        <div key={property}>
          <Label className="text-xs font-medium text-foreground">{title}</Label>
          <Select value={current} onValueChange={(v) => onFontChange(property, v)}>
            <SelectTrigger className="mt-1" aria-label={`${label} ${title.toLowerCase()}`}>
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
  );
};

export default FontCustomizer;
