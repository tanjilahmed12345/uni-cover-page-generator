import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { layoutBits } from '../shared/page';
import { withAlpha } from '../shared/color';
import { Course, DateLine, DocType, LOGO_MAX, PartyCol, ProjectTitle, UniName, hasParty } from './parts';

const PAD = 48;
const W = 794 - PAD * 2; // 698
const SLIDE_H = 393; // 16:9
const TEXT_W = 410;
const BARS = [70, 104, 92, 150, 126, 196];

/** Pitch deck title slide: a 16:9 panel on the A4 page holding the university and title, a thumbnail strip beneath and the details below. */
export const PitchSlide: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const hasTop = showLogo || v.documentType;
  const hasParties = hasParty(p, 'by') || hasParty(p, 'to');
  const ink25 = withAlpha(palette.ink, 0.25);

  return (
    <div style={{ width: '100%', height: '100%', boxSizing: 'border-box', padding: `${PAD}px ${PAD}px 52px`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
        {hasTop && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: showLogo ? 'space-between' : 'flex-end', gap: 24, minHeight: 40 }}>
            {showLogo && <Logo logo={logo} visible={v.logo} maxSize={LOGO_MAX - 24} />}
            <DocType p={p} align="right" size={13} maxWidth={440} />
          </div>
        )}

        <div style={{ position: 'relative', width: W, height: SLIDE_H, boxSizing: 'border-box', borderRadius: 8, background: palette.primary, overflow: 'hidden', flexShrink: 0 }}>
          <svg aria-hidden="true" data-allow-overflow width={W} height={SLIDE_H} viewBox={`0 0 ${W} ${SLIDE_H}`} style={{ position: 'absolute', left: 0, top: 0, display: 'block' }}>
            <circle cx={W - 70} cy={70} r={120} fill="none" stroke={palette.onPrimary} strokeWidth={1.5} opacity={0.18} />
            <circle cx={W - 70} cy={70} r={74} fill="none" stroke={palette.onPrimary} strokeWidth={1.5} opacity={0.18} />
            <rect x={470} y={SLIDE_H - 44} width={W - 470 - 40} height={1.5} fill={palette.onPrimary} opacity={0.4} />
            {BARS.map((h, i) => (
              <rect key={h} x={486 + i * 33} y={SLIDE_H - 45 - h} width={22} height={h} rx={2} fill={i === BARS.length - 1 ? palette.accent : palette.secondary} opacity={i === BARS.length - 1 ? 1 : 0.6} />
            ))}
            <rect x={0} y={0} width={8} height={SLIDE_H} fill={palette.accent} />
          </svg>
          <div style={{ position: 'relative', height: '100%', boxSizing: 'border-box', padding: '34px 40px 34px 44px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: TEXT_W + 84 }}>
            <div>
              <UniName p={p} width={TEXT_W} size={19} color={palette.onPrimary} maxLines={3} />
            </div>
            <ProjectTitle p={p} width={TEXT_W} size={32} maxLines={6} maxHeight={200} color={palette.onPrimary} />
          </div>
        </div>

        <svg aria-hidden="true" data-allow-overflow width={W} height={73} viewBox={`0 0 ${W} 73`} style={{ display: 'block' }}>
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={`translate(${i * 142} 0)`}>
              <rect x={0.75} y={0.75} width={128.5} height={71.5} rx={4} fill={palette.paperAlt} stroke={i === 0 ? palette.accent : ink25} strokeWidth={i === 0 ? 2 : 1} />
              <rect x={12} y={12} width={52} height={5} fill={palette.primary} opacity={0.9} />
              <rect x={12} y={24} width={78} height={3} fill={palette.muted} opacity={0.45} />
              <rect x={12} y={31} width={64} height={3} fill={palette.muted} opacity={0.45} />
              <rect x={12} y={55} width={104} height={2} fill={palette.secondary} opacity={0.7} />
              {i % 2 === 1 && <circle cx={104} cy={26} r={11} fill={palette.secondary} opacity={0.55} />}
            </g>
          ))}
        </svg>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <Course p={p} />
        {hasParties && (
          <div style={{ display: 'flex', gap: 0, paddingTop: 18, borderTop: `1.5px solid ${ink25}` }}>
            {(['by', 'to'] as const).map((who, i) =>
              hasParty(p, who) ? (
                <PartyCol key={who} p={p} who={who} nameSize={17} rowSize={13.5} style={{ flex: 1, padding: i === 0 ? '0 24px 0 0' : '0 0 0 24px', borderLeft: i > 0 && hasParty(p, 'by') ? `1.5px solid ${ink25}` : undefined }} />
              ) : null,
            )}
          </div>
        )}
        <DateLine p={p} ruleWidth={260} />
      </div>
    </div>
  );
};
