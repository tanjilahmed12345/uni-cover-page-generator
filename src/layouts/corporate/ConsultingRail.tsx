import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { withAlpha } from '../shared/color';
import { Art, Course, DateLine, DocType, LOGO_MAX, PartyCol, ProjectTitle, UniName, hasParty, sectionNumber } from './parts';

const LEFT = 116;
const RIGHT = 56;
const W = PAGE_W - LEFT - RIGHT;
const TICKS = Array.from({ length: Math.floor(PAGE_H / 40) + 1 }, (_, i) => i * 40);

/** Consulting report: thin full-height side rail with ruler ticks, a section number taken from the course code, left-aligned text column. */
export const ConsultingRail: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, fonts, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const num = sectionNumber(p);
  const logoBox = showLogo ? Math.min(logo.width, LOGO_MAX) + 28 : 0;
  const hasHeader = v.universityName || showLogo;
  const hasParties = hasParty(p, 'by') || hasParty(p, 'to');

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <rect x={0} y={0} width={26} height={PAGE_H} fill={palette.primary} />
        <rect x={36} y={0} width={3} height={PAGE_H} fill={palette.accent} />
        {TICKS.map((y) => (
          <rect key={y} x={y % 200 === 0 ? 6 : 12} y={y} width={y % 200 === 0 ? 14 : 8} height={1.5} fill={palette.onPrimary} opacity={0.4} />
        ))}
        <rect x={0} y={64} width={26} height={44} fill={palette.accent} />
      </Art>

      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          padding: `60px ${RIGHT}px 56px ${LEFT}px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <header style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {hasHeader && (
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 24 }}>
              <div style={{ minWidth: 0, flex: 1 }}>
                <UniName p={p} width={W - logoBox} size={26} />
              </div>
              {showLogo && <Logo logo={logo} visible={v.logo} maxSize={LOGO_MAX} />}
            </div>
          )}
          {hasHeader && <div style={{ height: 1.5, background: withAlpha(palette.ink, 0.25) }} />}
        </header>

        <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 14, minHeight: 0 }}>
          {num && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              <span style={{ fontFamily: fonts.heading, fontSize: 12.5, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: palette.muted }}>Section</span>
              <span style={{ fontFamily: fonts.heading, fontSize: 84, fontWeight: 800, lineHeight: 1.4, color: palette.primary }}>{num}</span>
              <div style={{ width: 72, height: 4, background: palette.accent, marginTop: 2 }} />
            </div>
          )}
          <DocType p={p} maxWidth={W} />
          <ProjectTitle p={p} width={W} size={38} maxLines={6} maxHeight={250} color={palette.ink} />
          <Course p={p} style={{ marginTop: 4 }} />
        </main>

        <footer style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          {hasParties && (
            <div style={{ display: 'flex', gap: 0 }}>
              {(['by', 'to'] as const).map((who, i) =>
                hasParty(p, who) ? (
                  <PartyCol
                    key={who}
                    p={p}
                    who={who}
                    nameSize={17}
                    rowSize={13.5}
                    style={{ flex: 1, padding: i === 0 ? '0 20px 0 0' : '0 0 0 20px', borderLeft: i > 0 && hasParty(p, 'by') ? `3px solid ${palette.accent}` : undefined }}
                  />
                ) : null,
              )}
            </div>
          )}
          <DateLine p={p} ruleWidth={260} />
        </footer>
      </div>
    </div>
  );
};
