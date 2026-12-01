import React, { useState } from 'react';
import { Eye, LayoutGrid, PenLine, type LucideIcon } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

type View = 'edit' | 'preview' | 'layouts';

interface MobileShellProps {
  editor: React.ReactNode;
  preview: React.ReactNode;
  layouts: React.ReactNode;
  /** The download control, kept in the bottom bar so it is always reachable. */
  download: React.ReactNode;
}

const VIEWS: { value: View; label: string; icon: LucideIcon }[] = [
  { value: 'edit', label: 'Edit', icon: PenLine },
  { value: 'preview', label: 'Preview', icon: Eye },
  { value: 'layouts', label: 'Layouts', icon: LayoutGrid },
];

/**
 * Phone and tablet layout: one view at a time (Edit, Preview or Layouts) with a bottom bar that
 * holds the view tabs and the Download button. All three panels stay mounted so form state, scroll
 * position and the accordion survive switching tabs.
 */
const MobileShell: React.FC<MobileShellProps> = ({ editor, preview, layouts, download }) => {
  const [view, setView] = useState<View>('preview');

  const panel = 'mt-0 min-h-0 flex-1 data-[state=inactive]:hidden focus-visible:outline-none';
  return (
    <Tabs value={view} onValueChange={(v) => setView(v as View)} className="flex min-h-0 flex-1 flex-col">
      <main className="flex min-h-0 flex-1 flex-col">
        <TabsContent value="edit" forceMount id="editor" className={`${panel} app-scroll overflow-y-auto p-3 sm:p-4`}>
          {editor}
        </TabsContent>
        <TabsContent value="preview" forceMount className={`${panel} flex flex-col`}>
          {preview}
        </TabsContent>
        <TabsContent value="layouts" forceMount className={`${panel} app-scroll overflow-y-auto p-3 sm:p-4`}>
          {layouts}
        </TabsContent>
      </main>

      <nav
        aria-label="Editor views and download"
        className="flex shrink-0 items-stretch gap-2 border-t bg-card px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 shadow-[0_-8px_24px_-16px_hsl(var(--foreground)/0.25)]"
      >
        <TabsList className="grid h-auto flex-1 grid-cols-3 gap-1 bg-transparent p-0">
          {VIEWS.map(({ value, label, icon: Icon }) => (
            <TabsTrigger
              key={value}
              value={value}
              className="min-h-[3rem] flex-col gap-0.5 rounded-lg px-1 py-1 text-[11px] font-semibold text-muted-foreground data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=active]:shadow-none"
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              {label}
            </TabsTrigger>
          ))}
        </TabsList>
        <div className="flex w-[11.5rem] shrink-0 items-stretch [&>div]:w-full [&_button]:h-full [&_button:first-child]:px-3">
          {download}
        </div>
      </nav>
    </Tabs>
  );
};

export default MobileShell;
