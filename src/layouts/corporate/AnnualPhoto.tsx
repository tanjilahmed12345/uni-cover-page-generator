import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { mix } from '../shared/color';
import { Course, DateBlock, DocType, LOGO_MAX, PartyCol, ProjectTitle, UniName, hasParty } from './parts';

const PHOTO_H = 440;
const PAD = 48;
const W = PAGE_W - PAD * 2;
const RADIUS = 120;
/** Skyline bars (x, width, height) drawn from the bottom edge of the photo block. */
const BARS: [number, number, number][] = [
  [330, 38, 150],
  [374, 30, 210],
  [410, 46, 120],
  [462, 34, 260],
  [502, 52, 180],
  [560, 30, 110],
  [596, 44, 230],
  [646, 36, 160],
  [688, 50, 280],
  [744, 40, 130],
];

/** Annual report: a large abstract "photo" block (SVG skyline and light) with a label plate, title below, three-column footer band. */
export const AnnualPhoto: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const hasPlate = v.universityName || showLogo;
  const cols: { key: string; fr: number }[] = [];
  if (hasParty(p, 'by')) cols.push({ key: 'by', fr: 1.25 });
  if (hasParty(p, 'to')) cols.push({ key: 'to', fr: 1.25 });
  if (v.submissionDate) cols.push({ key: 'date', fr: 0.85 });
  const tone = (t: number) => mix(palette.primary, palette.secondary, t);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div aria-hidden="true" data-allow-overflow style={{ position: 'absolute', top: 0, left: 0, width: PAGE_W, height: PHOTO_H, overflow: 'hidden', pointerEvents: 'none' }}>
        <svg width={PAGE_W} height={PHOTO_H} viewBox={`0 0 ${PAGE_W} ${PHOTO_H}`} style={{ display: 'block' }}>
          <rect width={PAGE_W} height={PHOTO_H} fill={palette.primary} />
          <circle cx={600} cy={150} r={210} fill={palette.secondary} opacity={0.45} />
          <circle cx={640} cy={118} r={92} fill={palette.accent} opacity={0.92} />
          <polygon points={`0,${PHOTO_H} 0,210 520,${PHOTO_H}`} fill={tone(0.35)} opacity={0.55} />
          <polygon points={`0,${PHOTO_H} 0,300 330,${PHOTO_H}`} fill={tone(0.65)} opacity={0.5} />
          {BARS.map(([x, w, h], i) => (
            <rect key={x} x={x} y={PHOTO_H - h} width={w} height={h} fill={tone(0.2 + (i % 4) * 0.2)} opacity={0.85} />
          ))}
          {BARS.filter((_, i) => i % 2 === 0).map(([x, w, h]) =>
            [0, 1, 2, 3].map((r) => <rect key={`${x}-${r}`} x={x + 7} y={PHOTO_H - h + 18 + r * 22} width={w - 14} height={5} fill={palette.paper} opacity={0.28} />),
          )}
          <path d={`M${PAGE_W} ${PHOTO_H} H${PAGE_W - RADIUS} A${RADIUS} ${RADIUS} 0 0 0 ${PAGE_W} ${PHOTO_H - RADIUS} Z`} fill={palette.paper} />
        </svg>
      </div>

      {hasPlate && (
        <div
          style={{
            position: 'absolute',
            left: PAD,
            top: PAD,
            width: 400,
            boxSizing: 'border-box',
            padding: '16px 22px',
            background: palette.paper,
            borderLeft: `5px solid ${palette.accent}`,
            display: 'flex',
            alignItems: 'center',
            gap: 16,
          }}
        >
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={LOGO_MAX - 20} />}
          <div style={{ minWidth: 0, flex: 1 }}>
            <UniName p={p} width={showLogo ? 270 - Math.min(logo.width, LOGO_MAX - 20) + 40 : 330} size={22} maxLines={3} />
          </div>
        </div>
      )}

      <div style={{ height: PHOTO_H, flexShrink: 0 }} />

      <div style={{ flex: 1, minHeight: 0, padding: `34px ${PAD}px 20px`, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 14 }}>
        <DocType p={p} maxWidth={W} />
        {(v.documentType || v.projectTitle) && <div style={{ width: 56, height: 4, background: palette.accent }} />}
        <ProjectTitle p={p} width={W} size={42} maxLines={5} maxHeight={230} color={palette.ink} />
        <Course p={p} style={{ marginTop: 4 }} />
      </div>

      {cols.length > 0 && (
        <footer
          style={{
            flexShrink: 0,
            padding: `26px ${PAD}px 34px`,
            background: palette.paperAlt,
            display: 'grid',
            gridTemplateColumns: cols.map((c) => `${c.fr}fr`).join(' '),
            gap: 28,
            alignItems: 'start',
          }}
        >
          {cols.map((c) =>
            c.key === 'date' ? (
              <DateBlock key={c.key} p={p} />
            ) : (
              <PartyCol key={c.key} p={p} who={c.key as 'by' | 'to'} nameSize={16.5} rowSize={13.5} rowColor={palette.ink} />
            ),
          )}
        </footer>
      )}
    </div>
  );
};
