import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { mix, withAlpha } from '../shared/color';
import { Art, Course, DateLine, DocType, Parties, ProjectTitle, UniName } from './parts';
import { smoothOpen, type Pt } from './geo';

const CARD_X = 40;
const CARD_Y = 76;
const CARD_W = PAGE_W - CARD_X * 2;
const CARD_H = 742;
const PAD = 44;
const INNER_W = CARD_W - PAD * 2;

const LAYERS: Pt[][] = [
  [[-40, 842], [90, 812], [250, 846], [420, 806], [600, 850], [760, 818], [840, 836]],
  [[-40, 900], [120, 868], [300, 912], [480, 872], [660, 918], [840, 880]],
  [[-40, 962], [140, 930], [330, 972], [520, 934], [700, 976], [840, 944]],
  [[-40, 1030], [160, 1004], [360, 1040], [560, 1008], [840, 1036]],
];

const hill = (pts: Pt[], dy = 0): string => `${smoothOpen(pts.map(([x, y]): Pt => [x, y + dy]))} L${PAGE_W + 40} ${PAGE_H} L-40 ${PAGE_H} Z`;

/** Paper-cut scene: a sheet of paper standing in front of a sun and cloud, with layered hills (each casting a shadow) cut across its foot. */
export const PaperCut: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const bg = palette.paperAlt;
  const shadow = withAlpha('#000000', 0.16);
  const hills = [
    mix(bg, palette.secondary, 0.3),
    mix(bg, palette.secondary, 0.58),
    palette.isDark ? mix(palette.secondary, palette.paper, 0.2) : mix(palette.primary, palette.secondary, 0.4),
    palette.isDark ? mix(palette.secondary, palette.paper, 0.45) : palette.primary,
  ];
  const sun = mix(palette.accent, '#ffffff', 0.4);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <rect x={0} y={0} width={PAGE_W} height={PAGE_H} fill={bg} />
        {/* sun: three stacked paper discs behind the sheet */}
        <circle cx={640} cy={92} r={64} fill={shadow} transform="translate(0 5)" />
        <circle cx={640} cy={92} r={64} fill={palette.accent} />
        <circle cx={640} cy={92} r={44} fill={sun} />
        {/* cloud behind the sheet */}
        <g transform="translate(0 4)" fill={shadow}>
          <circle cx={150} cy={74} r={22} />
          <circle cx={180} cy={60} r={28} />
          <circle cx={214} cy={72} r={20} />
          <rect x={130} y={72} width={106} height={22} rx={11} />
        </g>
        <g fill={palette.paper}>
          <circle cx={150} cy={74} r={22} />
          <circle cx={180} cy={60} r={28} />
          <circle cx={214} cy={72} r={20} />
          <rect x={130} y={72} width={106} height={22} rx={11} />
        </g>
        {/* the sheet */}
        <rect x={CARD_X} y={CARD_Y + 8} width={CARD_W} height={CARD_H} rx={20} fill={shadow} />
        <rect x={CARD_X} y={CARD_Y} width={CARD_W} height={CARD_H} rx={20} fill={palette.paper} />
        {LAYERS.map((pts, i) => (
          <g key={i}>
            <path d={hill(pts, -8)} fill={shadow} />
            <path d={hill(pts)} fill={hills[i]} />
          </g>
        ))}
      </Art>

      <div
        style={{
          position: 'absolute',
          left: CARD_X,
          top: CARD_Y,
          width: CARD_W,
          height: CARD_H - 52,
          boxSizing: 'border-box',
          padding: `${PAD - 6}px ${PAD}px ${PAD - 10}px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'stretch',
        }}
      >
        <header style={{ display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'flex-start' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 22, width: '100%' }}>
            {showLogo && <Logo logo={logo} visible={v.logo} maxSize={104} />}
            <UniName p={p} width={showLogo ? INNER_W - 126 : INNER_W} size={34} align="left" style={{ flex: 1, minWidth: 0 }} />
          </div>
          <DocType p={p} variant="pill" align="left" maxWidth={INNER_W} />
        </header>

        <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 14, minHeight: 0 }}>
          <ProjectTitle p={p} width={INNER_W} size={33} align="left" maxHeight={180} />
          <Course p={p} align="left" />
        </main>

        <footer style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Parties
            p={p}
            gap={0}
            nameSize={17}
            rowSize={13.5}
            columnStyle={(i) => ({ padding: i === 0 ? '0 22px 0 0' : '0 0 0 22px', borderLeft: i > 0 ? `3px solid ${palette.accent}` : undefined })}
          />
          <DateLine p={p} align="left" ruleWidth={INNER_W} />
        </footer>
      </div>
    </div>
  );
};
