import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { layoutBits } from '../shared/page';
import { Course, DateLine, DocType, LOGO_MAX, PartyCol, ProjectTitle, UniName, hasParty } from './parts';

const PAD = 48;
const W = 794 - PAD * 2;
const TAB_W = 236;
const GAP = 36;

/** Whitepaper: a colour tab hangs from a top band holding the document type; university and logo sit beside it; large left-aligned title; two-column footer. */
export const WhitepaperTab: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const rightW = W - TAB_W - GAP;
  const hasParties = hasParty(p, 'by') || hasParty(p, 'to');

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', boxSizing: 'border-box', padding: `0 ${PAD}px 56px`, display: 'flex', flexDirection: 'column' }}>
      <div aria-hidden="true" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: 10, background: palette.primary }} />

      <header style={{ display: 'flex', alignItems: 'flex-start', gap: GAP, flexShrink: 0 }}>
        <div
          style={{
            width: TAB_W,
            boxSizing: 'border-box',
            flexShrink: 0,
            minHeight: v.documentType ? 150 : 48,
            padding: v.documentType ? '46px 22px 24px' : 0,
            background: palette.primary,
            borderBottom: `6px solid ${palette.accent}`,
            position: 'relative',
            zIndex: 1,
          }}
        >
          <DocType p={p} size={14} color={palette.onPrimary} />
        </div>
        <div style={{ width: rightW, paddingTop: 46, display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start', minWidth: 0 }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={LOGO_MAX - 16} />}
          <UniName p={p} width={rightW} size={24} maxLines={3} />
        </div>
      </header>

      <main style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 16 }}>
        {v.projectTitle && <div style={{ width: 56, height: 5, background: palette.accent }} />}
        <ProjectTitle p={p} width={W} size={46} maxLines={6} maxHeight={290} color={palette.ink} />
        <Course p={p} style={{ marginTop: 6 }} />
        <DateLine p={p} ruleWidth={260} style={{ marginTop: 14 }} />
      </main>

      {hasParties && (
        <footer style={{ flexShrink: 0, display: 'grid', gridTemplateColumns: hasParty(p, 'by') && hasParty(p, 'to') ? '1fr 1fr' : '1fr', gap: 40, paddingTop: 20, borderTop: `4px solid ${palette.primary}` }}>
          {(['by', 'to'] as const).map((who) =>
            hasParty(p, who) ? <PartyCol key={who} p={p} who={who} nameSize={17} rowSize={13.5} /> : null,
          )}
        </footer>
      )}
    </div>
  );
};
