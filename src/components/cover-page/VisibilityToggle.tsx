import React from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

interface VisibilityToggleProps {
  /** Name of the field, used in the accessible label ("Show University Name on the cover"). */
  label: string;
  visible: boolean;
  onChange: (visible: boolean) => void;
  id?: string;
  className?: string;
}

/** Eye button that shows or hides one field on the cover. Pressed (open eye) means "shown". */
const VisibilityToggle: React.FC<VisibilityToggleProps> = ({ label, visible, onChange, id, className }) => (
  <Tooltip>
    <TooltipTrigger asChild>
      <button
        type="button"
        id={id}
        aria-pressed={visible}
        aria-label={`Show ${label} on the cover`}
        onClick={() => onChange(!visible)}
        className={cn(
          'inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border transition-colors',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background',
          visible
            ? 'border-primary/25 bg-primary/10 text-primary hover:bg-primary/15'
            : 'border-dashed border-input bg-transparent text-muted-foreground hover:bg-accent',
          className,
        )}
      >
        {visible ? <Eye className="h-4 w-4" aria-hidden="true" /> : <EyeOff className="h-4 w-4" aria-hidden="true" />}
      </button>
    </TooltipTrigger>
    <TooltipContent>{visible ? `Shown on cover. Click to hide ${label}.` : `Hidden. Click to show ${label}.`}</TooltipContent>
  </Tooltip>
);

export default VisibilityToggle;
