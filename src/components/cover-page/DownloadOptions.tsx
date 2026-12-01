import React from 'react';
import { ChevronDown, Download, FileImage, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

interface DownloadOptionsProps {
  onDownloadPDF: () => void;
  onDownloadImage: (format: 'png' | 'jpg' | 'webp') => void;
  isExporting?: boolean;
  className?: string;
}

const IMAGE_FORMATS = [
  { format: 'png', hint: 'Lossless, best for screens' },
  { format: 'jpg', hint: 'Smaller files' },
  { format: 'webp', hint: 'Small and sharp' },
] as const;

/** Primary "Download PDF" button with a menu for the image formats. */
const DownloadOptions: React.FC<DownloadOptionsProps> = ({ onDownloadPDF, onDownloadImage, isExporting = false, className }) => (
  <div className={cn('inline-flex rounded-md shadow-soft', className)}>
    <Button
      type="button"
      onClick={onDownloadPDF}
      disabled={isExporting}
      className="flex-1 rounded-r-none px-4 font-semibold"
    >
      {isExporting ? <Loader2 className="animate-spin" aria-hidden="true" /> : <Download aria-hidden="true" />}
      {isExporting ? 'Exporting...' : 'Download PDF'}
    </Button>
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          disabled={isExporting}
          aria-label="More download formats"
          className="w-9 rounded-l-none border-l border-primary-foreground/25 px-0"
        >
          <ChevronDown aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel className="text-xs text-muted-foreground">Download as image</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {IMAGE_FORMATS.map(({ format, hint }) => (
          <DropdownMenuItem key={format} onSelect={() => onDownloadImage(format)} className="cursor-pointer gap-2.5">
            <FileImage className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
            <span className="flex flex-col">
              <span className="font-semibold">Download {format.toUpperCase()}</span>
              <span className="text-xs text-muted-foreground">{hint}</span>
            </span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  </div>
);

export default DownloadOptions;
