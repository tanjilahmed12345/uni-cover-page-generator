import React, { useState } from 'react';
import { CalendarDays } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { formatCoverDate, parseCoverDate } from '@/lib/coverDate';

interface DatePickerButtonProps {
  value: string;
  onPick: (value: string) => void;
}

/** Calendar button for the submission date. Typing a custom string in the field still works. */
const DatePickerButton: React.FC<DatePickerButtonProps> = ({ value, onPick }) => {
  const [open, setOpen] = useState(false);
  const selected = parseCoverDate(value);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <Tooltip>
        <TooltipTrigger asChild>
          <PopoverTrigger asChild>
            <Button type="button" variant="outline" size="icon" aria-label="Pick a date from the calendar" className="shrink-0">
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
            </Button>
          </PopoverTrigger>
        </TooltipTrigger>
        <TooltipContent>Pick a date</TooltipContent>
      </Tooltip>
      <PopoverContent align="end" className="w-auto p-0">
        <Calendar
          mode="single"
          selected={selected}
          defaultMonth={selected}
          onSelect={(date) => {
            if (!date) return;
            onPick(formatCoverDate(date));
            setOpen(false);
          }}
          initialFocus
        />
        <div className="border-t p-2">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="w-full"
            onClick={() => {
              onPick(formatCoverDate(new Date()));
              setOpen(false);
            }}
          >
            Use today
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default DatePickerButton;
