import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { fitFontSize, upperFor } from '../shared/text';
import { DateLine, PartyBlock, ProjectTitle, UniName } from './parts';
import { LOGO_MAX, M, cw, hw, lhFor, onColor, partyColumns } from './helpers';

const W = PAGE_W - M * 2;
const PANEL_H = 460;
const D = 250;
const CIRCLE_LEFT = PAGE_W - M - D + 10;
const CIRCLE_TOP = PANEL_H - 100;

/** Poster: a primary headline panel and a big rotated circle sticker carrying the course code. */
export const CircleSticker: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo, data, fonts } = p;
  const { showLogo } = layoutBits(v, logo);
  const cols = partyColumns(p);
  const sticker = v.courseCode && data.courseCode.trim() !== '';
  const ink = onColor(palette.accent, p);
  const headline = v.documentType ? data.documentType : '';
  const hSize = headline ? fitFontSize(headline, { maxSize: 72, minSize: 26, width: W - 40, maxLines: 3, charWidth: cw(p, 'heading', headline, true), lineHeight: lhFor(p, 'heading', headline, 1), maxHeight: 190 }) : 0;
  const codeSize = sticker ? fitFontSize(data.courseCode, { maxSize: 46, minSize: 20, width: 166, maxLines: 2, charWidth: cw(p, 'heading', data.courseCode, true), lineHeight: lhFor(p, 'heading', data.courseCode, 1) }) : 0;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <div aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: PANEL_H, background: palette.primary }} />
      <div aria-hidden="true" style={{ position: 'absolute', left: 0, top: PANEL_H, width: '100%', height: 12, background: palette.accent }} />

      <div style={{ position: 'absolute', left: M, top: M, width: W, height: PANEL_H - M - 112, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
        <header style={{ display: 'flex', alignItems: 'flex-start', gap: 20, justifyContent: 'space-between' }}>
          <UniName p={p} width={showLogo ? W - LOGO_MAX - 20 : W} size={26} color={palette.onPrimary} tracking="0.05em" maxLines={3} style={{ flex: 1, minWidth: 0 }} />
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={LOGO_MAX} />}
        </header>
        {headline && (
          <h2 style={{ margin: 0, fontFamily: fonts.heading, fontWeight: hw(p), fontSize: hSize, lineHeight: lhFor(p, 'heading', headline, 1), color: palette.onPrimary, overflowWrap: 'anywhere', maxWidth: sticker ? W - 40 : W, ...upperFor(headline) }}>
            {headline}
          </h2>
        )}
      </div>

      {sticker && (
        <div style={{ position: 'absolute', left: CIRCLE_LEFT, top: CIRCLE_TOP, width: D, height: D, transform: 'rotate(-9deg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg aria-hidden="true" width={D} height={D} viewBox={`0 0 ${D} ${D}`} style={{ position: 'absolute', left: 0, top: 0 }}>
            <circle cx={D / 2} cy={D / 2} r={D / 2} fill={palette.accent} />
            <circle cx={D / 2} cy={D / 2} r={D / 2 - 12} fill="none" stroke={ink} strokeWidth={2.5} strokeDasharray="3 7" strokeLinecap="round" />
          </svg>
          <div style={{ position: 'relative', width: 170, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, textAlign: 'center' }}>
            <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: ink, fontFamily: fonts.body }}>Course Code</span>
            <span style={{ fontFamily: fonts.heading, fontWeight: hw(p), fontSize: codeSize, lineHeight: lhFor(p, 'heading', data.courseCode, 1), color: ink, overflowWrap: 'anywhere', ...upperFor(data.courseCode) }}>
              {data.courseCode}
            </span>
          </div>
        </div>
      )}

      <div style={{ position: 'absolute', left: M, right: M, top: PANEL_H + 12 + 24, bottom: M, display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div style={{ minHeight: sticker ? D / 2 + 4 : 0, maxWidth: sticker ? CIRCLE_LEFT - M - 24 : W, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          {v.courseTitle && (
            <p style={{ margin: 0, fontSize: 18, fontWeight: 700, lineHeight: 1.3, color: palette.ink, overflowWrap: 'anywhere' }}>
              <span style={{ display: 'block', fontSize: 12, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: palette.primary, marginBottom: 4 }}>Course Title</span>
              {data.courseTitle}
            </p>
          )}
        </div>

        <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <ProjectTitle p={p} width={W} size={44} maxHeight={200} maxLines={5} color={palette.primary} lineHeight={1.08} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {cols.length > 0 && (
            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols.length}, minmax(0, 1fr))`, columnGap: 28, borderTop: `7px solid ${palette.ink}`, paddingTop: 16 }}>
              {cols.map((c) => (
                <PartyBlock key={c.key} p={p} column={c} nameSize={17} rowSize={13.5} />
              ))}
            </div>
          )}
          <DateLine p={p} ruleColor={palette.primary} ruleWidth={W} />
        </div>
      </div>
    </div>
  );
};
