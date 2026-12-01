import React, { useRef, useState } from 'react';
import { ImagePlus, UploadCloud } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import VisibilityToggle from './VisibilityToggle';

interface LogoUploaderProps {
  logoUrl: string;
  width: number;
  height: number;
  visible: boolean;
  inputRef: React.RefObject<HTMLInputElement>;
  onUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onVisibilityChange: (visible: boolean) => void;
  onSizeChange: (key: 'logoWidth' | 'logoHeight', value: number) => void;
}

/**
 * Logo picker: click to browse or drop an image on the box. Dropped files go through the same
 * `onUpload` handler as the file input (type and size checks live there), by handing the input the
 * dropped files and firing its change event.
 */
const LogoUploader: React.FC<LogoUploaderProps> = ({
  logoUrl,
  width,
  height,
  visible,
  inputRef,
  onUpload,
  onVisibilityChange,
  onSizeChange,
}) => {
  const [dragging, setDragging] = useState(false);
  const depth = useRef(0);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    depth.current = 0;
    setDragging(false);
    const input = inputRef.current;
    if (!input || !e.dataTransfer.files.length) return;
    input.files = e.dataTransfer.files;
    input.dispatchEvent(new Event('change', { bubbles: true }));
  };

  return (
    <div role="group" aria-labelledby="logo-label" className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span id="logo-label" className="text-[13px] font-semibold text-foreground">
          University logo
        </span>
        <VisibilityToggle label="the logo" visible={visible} onChange={onVisibilityChange} id="show-logo" />
      </div>

      <div
        onDragEnter={(e) => {
          e.preventDefault();
          depth.current += 1;
          setDragging(true);
        }}
        onDragOver={(e) => e.preventDefault()}
        onDragLeave={() => {
          depth.current = Math.max(0, depth.current - 1);
          if (depth.current === 0) setDragging(false);
        }}
        onDrop={handleDrop}
        className={cn(
          'relative flex items-center gap-4 rounded-lg border-2 border-dashed p-3 transition-colors',
          dragging ? 'border-primary bg-primary/10' : 'border-input bg-muted/40 hover:bg-muted/70',
        )}
      >
        <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-md border bg-white shadow-soft">
          {logoUrl ? (
            <img src={logoUrl} alt="Current logo preview" className="max-h-full max-w-full object-contain" />
          ) : (
            <ImagePlus className="h-6 w-6 text-slate-500" aria-hidden="true" />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
            <UploadCloud className="h-4 w-4 text-primary" aria-hidden="true" />
            {dragging ? 'Drop to upload' : 'Drag an image here'}
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">PNG, JPG, SVG or WebP, up to 5 MB.</p>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="mt-1.5 rounded text-xs font-semibold text-primary underline underline-offset-2 hover:text-primary-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Browse files
          </button>
        </div>
        <Input
          id="logo-file"
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={onUpload}
          className="sr-only"
          tabIndex={-1}
          aria-label="Upload logo image"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        {(
          [
            ['logoWidth', 'Logo width (px)', width],
            ['logoHeight', 'Logo height (px)', height],
          ] as const
        ).map(([key, label, value]) => (
          <div key={key}>
            <Label htmlFor={key} className="mb-1.5 block text-xs font-semibold text-foreground">
              {label}
            </Label>
            <Input
              id={key}
              type="number"
              inputMode="numeric"
              min={20}
              max={400}
              value={value}
              onChange={(e) => onSizeChange(key, parseInt(e.target.value) || 120)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default LogoUploader;
