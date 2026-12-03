import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { mix } from '../shared/color';
import { fitFontSize, upperFor } from '../shared/text';
import { DateLine, DocLabel, PartyBlock, ProjectTitle, UniName } from './parts';
import { LOGO_MAX, M, cw, hw, lhFor, onColor, partyColumns } from './helpers';

const STRIP = Math.round(PAGE_W * 0.3);
const MAIN = PAGE_W - STRIP;
const LEFT_W = MAIN - M - 44;
const STRIP_PAD_L = 34;
const STRIP_W = STRIP - STRIP_PAD_L - M + 8;

/** A 70/30 vertical split: title content on the paper, course, parties and date in a contrasting primary strip. */
export const SplitSeventy: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo, data, fonts } = p;
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const cols = partyColumns(p);
  const soft = mix(palette.onPrimary, palette.primary, 0.18);
  const tagInk = onColor(palette.accent, p);
  const hasStrip = hasCourse || cols.length > 0 || v.submissionDate;
  const codeSize = v.courseCode ? fitFontSize(data.courseCode, { maxSize: 36, minSize: 20, width: STRIP_W, maxLines: 2, charWidth: cw(p, 'heading', data.courseCode, true), lineHeight: lhFor(p, 'heading', data.courseCode, 1) }) : 0;
  const mainW = hasStrip ? LEFT_W : PAGE_W - M * 2;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      {hasStrip && (
        <>
          <div aria-hidden="true" style={{ position: 'absolute', right: 0, top: 0, width: STRIP, height: '100%', background: palette.primary }} />
          <div aria-hidden="true" style={{ position: 'absolute', right: STRIP, top: 0, width: 12, height: '100%', background: palette.accent }} />
        </>
      )}

      <div style={{ position: 'absolute', left: M, top: 0, width: mainW, height: '100%', boxSizing: 'border-box', padding: `${M}px 0`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 24 }}>
        <header style={{ display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'flex-start' }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={LOGO_MAX} />}
          <UniName p={p} width={mainW} size={28} color={palette.ink} maxLines={4} />
        </header>

        <main style={{ display: 'flex', flexDirection: 'column', gap: 20, alignItems: 'flex-start', minHeight: 0 }}>
          {v.documentType && (
            <div style={{ background: palette.accent, padding: '7px 14px', maxWidth: '100%', boxSizing: 'border-box' }}>
              <DocLabel p={p} size={16} color={tagInk} />
            </div>
          )}
          <ProjectTitle p={p} width={mainW - 8} size={56} maxHeight={430} maxLines={7} color={palette.primary} lineHeight={1.05} />
        </main>
      </div>

      {hasStrip && (
        <div style={{ position: 'absolute', right: 0, top: 0, width: STRIP, height: '100%', boxSizing: 'border-box', padding: `${M}px ${M - 8}px ${M}px ${STRIP_PAD_L}px`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 22 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {hasCourse && (
              <>
                {v.courseCode && (
                  <>
                    <span style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: palette.accent, fontFamily: fonts.body }}>Course</span>
                    <span style={{ fontFamily: fonts.heading, fontWeight: hw(p), fontSize: codeSize, lineHeight: lhFor(p, 'heading', data.courseCode, 1), color: palette.onPrimary, overflowWrap: 'anywhere', ...upperFor(data.courseCode) }}>
                      {data.courseCode}
                    </span>
                  </>
                )}
                {v.courseTitle && <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.35, fontWeight: 600, color: soft, overflowWrap: 'anywhere' }}>{data.courseTitle}</p>}
              </>
            )}
          </div>

          {cols.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {cols.map((c) => (
                <PartyBlock
                  key={c.key}
                  p={p}
                  column={c}
                  nameSize={16.5}
                  rowSize={13.5}
                  titleColor={palette.accent}
                  nameColor={palette.onPrimary}
                  rowColor={soft}
                  labelColor={palette.onPrimary}
                  titleSize={11.5}
                  style={{ borderTop: `2px solid ${soft}`, paddingTop: 12 }}
                />
              ))}
            </div>
          )}

          <DateLine p={p} size={14.5} color={palette.onPrimary} labelColor={soft} ruleColor={palette.accent} />
        </div>
      )}
    </div>
  );
};
