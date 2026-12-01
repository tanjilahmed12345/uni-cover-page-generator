import React from 'react';
import { Layers } from 'lucide-react';
import { layouts } from '@/layouts/registry';
import BrandMark from './BrandMark';
import ThemeToggle from './ThemeToggle';

interface AppHeaderProps {
  /** Download control, rendered at the right (only on the desktop layout; the compact layout has it in the bottom bar). */
  actions?: React.ReactNode;
}

const AppHeader: React.FC<AppHeaderProps> = ({ actions }) => (
  <header className="z-30 flex h-14 shrink-0 items-center gap-3 border-b bg-card/90 px-3 backdrop-blur sm:px-5">
    <a
      href="#editor"
      className="sr-only rounded-md bg-primary px-3 py-1.5 text-sm font-semibold text-primary-foreground focus:not-sr-only focus:absolute focus:left-3 focus:top-2 focus:z-50"
    >
      Skip to the editor
    </a>

    <div className="flex min-w-0 items-center gap-2.5">
      <BrandMark className="h-8 w-8 shrink-0 drop-shadow-sm" />
      <h1 className="flex min-w-0 flex-col leading-tight">
        <span className="text-[15px] font-bold tracking-tight text-foreground">CoverCraft</span>
        <span className="sr-only text-[11px] font-normal text-muted-foreground sm:not-sr-only sm:truncate">
          University Cover Page Generator
        </span>
      </h1>
    </div>

    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border bg-secondary px-2.5 py-0.5 text-xs font-semibold text-secondary-foreground">
      <Layers className="h-3 w-3 text-gold" aria-hidden="true" />
      {layouts.length} layouts
    </span>

    <p className="ml-2 hidden min-w-0 truncate border-l pl-4 text-sm text-muted-foreground xl:block">
      Pick a layout, fill in your details, download a print-ready A4 cover page.
    </p>

    <div className="ml-auto flex shrink-0 items-center gap-1.5">
      <ThemeToggle />
      {actions}
    </div>
  </header>
);

export default AppHeader;
