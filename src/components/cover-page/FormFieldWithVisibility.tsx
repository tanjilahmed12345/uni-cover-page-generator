import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import VisibilityToggle from './VisibilityToggle';

interface FormFieldWithVisibilityProps {
  id: string;
  label: string;
  value: string | number;
  onChange: (value: string) => void;
  visibilityChecked: boolean;
  onVisibilityChange: (checked: boolean) => void;
  type?: string;
  placeholder?: string;
  /** Short hint shown under the field. */
  helper?: string;
  /** Renders a multi-line box (line breaks are removed from the value). */
  multiline?: boolean;
  /** Extra control rendered between the input and the eye toggle (for example a date picker button). */
  adornment?: React.ReactNode;
}

const FormFieldWithVisibility: React.FC<FormFieldWithVisibilityProps> = ({
  id,
  label,
  value,
  onChange,
  visibilityChecked,
  onVisibilityChange,
  type = 'text',
  placeholder,
  helper,
  multiline = false,
  adornment,
}) => {
  const helperId = helper ? `${id}-help` : undefined;
  return (
    <div>
      <Label htmlFor={id} className="mb-1.5 block text-[13px] font-semibold text-foreground">
        {label}
      </Label>
      <div className="flex items-start gap-2">
        {multiline ? (
          <Textarea
            id={id}
            rows={3}
            value={value}
            placeholder={placeholder}
            aria-describedby={helperId}
            onChange={(e) => onChange(e.target.value.replace(/[\r\n]+/g, ' '))}
            className="min-h-[5.25rem] flex-1 resize-y"
          />
        ) : (
          <Input
            id={id}
            type={type}
            value={value}
            placeholder={placeholder}
            aria-describedby={helperId}
            onChange={(e) => onChange(e.target.value)}
            className="flex-1"
          />
        )}
        {adornment}
        <VisibilityToggle id={`show-${id}`} label={label} visible={visibilityChecked} onChange={onVisibilityChange} />
      </div>
      {helper && (
        <p id={helperId} className="mt-1.5 text-xs text-muted-foreground">
          {helper}
        </p>
      )}
    </div>
  );
};

export default FormFieldWithVisibility;
