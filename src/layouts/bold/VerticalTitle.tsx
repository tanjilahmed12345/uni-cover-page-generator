import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { CourseLines, DateLine, DocLabel, PartyBlock, ProjectTitle, UniName } from './parts';
import { LOGO_MAX, M, partyColumns } from './helpers';

const BAND = 232;
const STRIPE = 14;
const LEFT = BAND + STRIPE + 44;
const W = PAGE_W - LEFT - M;
const TITLE_LEN = PAGE_H - M * 2;
const TITLE_H = BAND - 28 - 32;

/** The project title runs up the left edge inside a primary band; everything else stacks in a right column. */
export const VerticalTitle: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const cols = partyColumns(p);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <div aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0, width: BAND, height: '100%', background: palette.primary }} />
      <div aria-hidden="true" style={{ position: 'absolute', left: BAND, top: 0, width: STRIPE, height: '100%', background: palette.accent }} />

      {v.projectTitle && (
        <div
          style={{
            position: 'absolute',
            left: 28,
            top: PAGE_H - M,
            width: TITLE_LEN,
            height: TITLE_H,
            transformOrigin: '0 0',
            transform: 'rotate(-90deg)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          <ProjectTitle p={p} width={TITLE_LEN} size={66} maxLines={3} maxHeight={TITLE_H} color={palette.onPrimary} lineHeight={1.05} />
        </div>
      )}

      <div style={{ position: 'absolute', left: LEFT, top: 0, width: W, height: '100%', boxSizing: 'border-box', padding: `${M}px 0`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 24 }}>
        <header style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start' }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={LOGO_MAX} />}
          <UniName p={p} width={W} size={30} color={palette.ink} maxLines={4} />
          {v.documentType && <div style={{ width: 64, height: 10, background: palette.accent }} />}
          <DocLabel p={p} size={19} color={palette.primary} />
        </header>

        {hasCourse && (
          <CourseLines p={p} size={16} style={{ borderLeft: `6px solid ${palette.primary}`, paddingLeft: 16 }} />
        )}

        <footer style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {cols.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18, borderTop: `7px solid ${palette.ink}`, paddingTop: 18 }}>
              {cols.map((c) => (
                <PartyBlock key={c.key} p={p} column={c} nameSize={18} rowSize={14} />
              ))}
            </div>
          )}
          <DateLine p={p} ruleColor={palette.primary} ruleWidth={W} />
        </footer>
      </div>
    </div>
  );
};
