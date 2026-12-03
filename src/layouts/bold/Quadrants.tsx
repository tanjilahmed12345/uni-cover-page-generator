import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { CourseLines, DateLine, DocLabel, PartyBlock, ProjectTitle, UniName } from './parts';
import { LOGO_MAX, M, onColor, partyColumns } from './helpers';

const HALF = PAGE_W / 2;
const INNER = HALF - M - 36;

/** Colour-block quadrants: two blocks on top, a wide title band, two party blocks below. */
export const Quadrants: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const accentInk = onColor(palette.accent, p);
  const altInk = onColor(palette.paperAlt, p);
  const tl = showLogo || v.universityName;
  const tr = v.documentType || hasCourse;
  const cols = partyColumns(p);
  const blocks = [
    { fill: palette.primary, ink: palette.onPrimary, muted: palette.onPrimary },
    { fill: palette.paperAlt, ink: altInk, muted: p.palette.muted },
  ];

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', boxSizing: 'border-box' }}>
      {(tl || tr) && (
        <div style={{ display: 'flex', height: 410, flexShrink: 0 }}>
          {tl && (
            <div style={{ flex: 1, minWidth: 0, background: palette.primary, boxSizing: 'border-box', padding: `${M}px 36px 40px ${M}px`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              {showLogo ? <Logo logo={logo} visible={v.logo} maxSize={LOGO_MAX} /> : <span />}
              <UniName p={p} width={tl && !tr ? PAGE_W - M * 2 : INNER} size={32} color={palette.onPrimary} maxLines={5} />
            </div>
          )}
          {tr && (
            <div style={{ flex: 1, minWidth: 0, background: palette.accent, boxSizing: 'border-box', padding: `${M}px ${M}px 40px 36px`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
              <DocLabel p={p} size={28} color={accentInk} tracking="0.06em" />
              <CourseLines p={p} size={15} labelColor={accentInk} valueColor={accentInk} style={{ borderTop: `5px solid ${accentInk}`, paddingTop: 14 }} />
            </div>
          )}
        </div>
      )}

      <div style={{ flex: 1, minHeight: 0, boxSizing: 'border-box', padding: `0 ${M}px`, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 22 }}>
        <ProjectTitle p={p} width={PAGE_W - M * 2} size={50} maxHeight={250} maxLines={5} color={palette.ink} />
        <DateLine p={p} ruleWidth={360} ruleColor={palette.primary} />
      </div>

      {cols.length > 0 && (
        <div style={{ display: 'flex', flexShrink: 0, minHeight: 250 }}>
          {cols.map((c, i) => {
            const b = blocks[i % 2];
            const first = i === 0;
            const last = i === cols.length - 1;
            return (
              <div
                key={c.key}
                style={{ flex: 1, minWidth: 0, background: b.fill, boxSizing: 'border-box', padding: `36px ${last ? M : 32}px ${M}px ${first ? M : 32}px` }}
              >
                <PartyBlock
                  p={p}
                  column={c}
                  nameSize={19}
                  rowSize={14.5}
                  titleColor={i === 0 ? palette.accent : palette.primary}
                  nameColor={b.ink}
                  rowColor={i === 0 ? palette.onPrimary : palette.muted}
                  labelColor={b.ink}
                />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
