import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { CourseLines, DateLine, DocLabel, PartyBlock, ProjectTitle, UniName } from './parts';
import { LOGO_MAX, M, onColor, partyColumns } from './helpers';

const CARD_W = PAGE_W - M * 2;
const PAD = 44;
const IN_W = CARD_W - PAD * 2;

/** Full-bleed primary page with a reversed paper card carrying the content; header and date sit on the colour. */
export const ReversedCard: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const cols = partyColumns(p);
  const tagInk = onColor(palette.accent, p);

  return (
    <div style={{ width: '100%', height: '100%', boxSizing: 'border-box', background: palette.primary, padding: `${M}px ${M}px ${M}px`, display: 'flex', flexDirection: 'column', gap: 28 }}>
      {(showLogo || v.universityName) && (
        <header style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={LOGO_MAX} />}
          <UniName p={p} width={showLogo ? CARD_W - LOGO_MAX - 20 : CARD_W} size={30} color={palette.onPrimary} tracking="0.04em" style={{ flex: 1, minWidth: 0 }} />
        </header>
      )}

      <div
        style={{
          flex: 1,
          minHeight: 0,
          background: palette.paper,
          boxShadow: `14px 14px 0 ${palette.accent}`,
          boxSizing: 'border-box',
          padding: PAD,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 24,
          marginRight: 14,
          marginBottom: 14,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22, alignItems: 'flex-start' }}>
          {v.documentType && (
            <div style={{ background: palette.accent, padding: '8px 16px', maxWidth: '100%', boxSizing: 'border-box' }}>
              <DocLabel p={p} size={16} color={tagInk} />
            </div>
          )}
          <ProjectTitle p={p} width={IN_W - 14} size={60} maxHeight={300} maxLines={5} color={palette.primary} />
          {hasCourse && <div style={{ width: 72, height: 8, background: palette.accent }} />}
          <CourseLines p={p} size={16} />
        </div>

        {cols.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols.length}, minmax(0, 1fr))`, borderTop: `4px solid ${palette.ink}`, paddingTop: 18 }}>
            {cols.map((c, i) => (
              <PartyBlock
                key={c.key}
                p={p}
                column={c}
                nameSize={18}
                rowSize={14}
                style={{ paddingLeft: i > 0 ? 24 : 0, paddingRight: i < cols.length - 1 ? 24 : 0, borderLeft: i > 0 ? `2px solid ${palette.paperAlt}` : undefined }}
              />
            ))}
          </div>
        )}
      </div>

      <DateLine p={p} color={palette.onPrimary} labelColor={palette.onPrimary} ruleColor={palette.accent} ruleWidth={CARD_W} />
    </div>
  );
};
