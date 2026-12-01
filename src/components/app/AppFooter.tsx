import React from 'react';
import { cn } from '@/lib/utils';

/** Credits. Slim bar on desktop; inline block at the end of the editor on the compact layout. */
const AppFooter: React.FC<{ className?: string }> = ({ className }) => (
  <footer className={cn('text-xs text-muted-foreground', className)}>
    <p>
      CoverCraft &middot; University Cover Page Generator &middot; Built with React, Tailwind CSS and shadcn/ui &middot;
      Fonts by Google Fonts.
    </p>
    <p className="mt-0.5">Your details stay in this browser and are autosaved on this device.</p>
  </footer>
);

export default AppFooter;
