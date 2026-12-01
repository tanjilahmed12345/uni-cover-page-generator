import React from 'react';

/** Small logo mark: a navy tile with a white page, a gold rule and text lines. Echoes the favicon. */
const BrandMark: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
    <rect width="40" height="40" rx="10" fill="hsl(var(--primary))" />
    <path
      d="M12 8h12l6 6v18a1.5 1.5 0 0 1-1.5 1.5h-16.5A1.5 1.5 0 0 1 10.5 32V9.5A1.5 1.5 0 0 1 12 8Z"
      fill="hsl(var(--primary-foreground))"
      opacity="0.96"
    />
    <path d="M24 8v4.5A1.5 1.5 0 0 0 25.5 14H30" fill="hsl(var(--primary))" opacity="0.25" />
    <rect x="14" y="17" width="12" height="2.4" rx="1.2" fill="hsl(var(--gold))" />
    <rect x="14" y="22" width="9" height="1.8" rx="0.9" fill="hsl(var(--primary))" opacity="0.55" />
    <rect x="14" y="26" width="11" height="1.8" rx="0.9" fill="hsl(var(--primary))" opacity="0.35" />
  </svg>
);

export default BrandMark;
