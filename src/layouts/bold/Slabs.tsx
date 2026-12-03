import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { CourseLines, DateLine, DocLabel, PartyBlock, ProjectTitle, UniName } from './parts';
import { LOGO_MAX, M, partyColumns } from './helpers';

const W = PAGE_W - M * 2;

/** Thick primary slabs top and bottom with condensed uppercase type; centred title between them. */
export const Slabs: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const cols = partyColumns(p);
  const hasTop = showLogo || v.universityName;
  const hasBottom = cols.length > 0 || v.submissionDate;

  return (
    <div style={{ width: '100%', height: '100%', boxSizing: 'border-box', display: 'flex', flexDirection: 'column' }}>
      {hasTop && (
        <header
          style={{
            background: palette.primary,
            borderBottom: `16px solid ${palette.accent}`,
            padding: `${M}px ${M}px 40px`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 18,
            flexShrink: 0,
          }}
        >
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={LOGO_MAX} />}
          <UniName p={p} width={W} size={44} align="center" color={palette.onPrimary} maxLines={3} tracking="0.03em" />
        </header>
      )}

      <main style={{ flex: 1, minHeight: 0, padding: `28px ${M}px`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22, textAlign: 'center' }}>
        {v.documentType && (
          <div style={{ borderTop: `6px solid ${palette.ink}`, borderBottom: `6px solid ${palette.ink}`, padding: '10px 0', width: '100%' }}>
            <DocLabel p={p} size={22} align="center" color={palette.primary} tracking="0.12em" />
          </div>
        )}
        <ProjectTitle p={p} width={W} size={56} align="center" upper maxHeight={300} maxLines={5} color={palette.ink} lineHeight={1.05} />
        {hasCourse && <CourseLines p={p} size={16} align="center" style={{ alignItems: 'center' }} />}
      </main>

      {hasBottom && (
        <footer
          style={{
            background: palette.primary,
            borderTop: `16px solid ${palette.accent}`,
            padding: `32px ${M}px ${M}px`,
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
            flexShrink: 0,
          }}
        >
          {cols.length > 0 && (
            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols.length}, minmax(0, 1fr))`, columnGap: 40 }}>
              {cols.map((c, i) => (
                <PartyBlock
                  key={c.key}
                  p={p}
                  column={c}
                  nameSize={18}
                  rowSize={14}
                  titleColor={palette.accent}
                  nameColor={palette.onPrimary}
                  rowColor={palette.onPrimary}
                  style={{ borderLeft: i > 0 ? `3px solid ${palette.accent}` : undefined, paddingLeft: i > 0 ? 28 : 0 }}
                />
              ))}
            </div>
          )}
          <DateLine p={p} color={palette.onPrimary} labelColor={palette.onPrimary} ruleColor={palette.accent} />
        </footer>
      )}
    </div>
  );
};
