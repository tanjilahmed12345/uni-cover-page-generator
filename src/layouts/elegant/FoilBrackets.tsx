import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { mix } from '../shared/color';
import { Art, Course, DateLine, DocType, LOGO_MAX, PartyRow, ProjectTitle, UniName } from './parts';

const SIDE = 118;
const RULE_GAP = 34;
const TEXT_W = PAGE_W - SIDE * 2 - RULE_GAP;
const INSET = 40;
const ARM = 100;

/** L-shaped double bracket for one corner; sx/sy are +1 or -1 depending on the corner. */
const bracket = (x: number, y: number, sx: number, sy: number) => ({
  outer: `M${x} ${y + sy * ARM} V${y} H${x + sx * ARM}`,
  inner: `M${x + sx * 11} ${y + sy * (ARM - 30)} V${y + sy * 11} H${x + sx * (ARM - 30)}`,
});

/** Gold-foil corner brackets with the whole text stack centred vertically, left-aligned against a foil rule. */
export const FoilBrackets: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const gradId = `elegant-foil-${palette.accent.slice(1)}-${palette.paper.slice(1)}`;
  const corners = [
    bracket(INSET, INSET, 1, 1),
    bracket(PAGE_W - INSET, INSET, -1, 1),
    bracket(INSET, PAGE_H - INSET, 1, -1),
    bracket(PAGE_W - INSET, PAGE_H - INSET, -1, -1),
  ];
  const foil = `linear-gradient(180deg, ${palette.accent}, ${mix(palette.accent, palette.paper, 0.55)} 50%, ${palette.accent})`;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <defs>
          <linearGradient id={gradId} gradientUnits="userSpaceOnUse" x1={0} y1={0} x2={PAGE_W} y2={PAGE_H}>
            <stop offset="0" stopColor={palette.accent} />
            <stop offset="0.28" stopColor={mix(palette.accent, palette.paper, 0.38)} />
            <stop offset="0.55" stopColor={palette.accent} />
            <stop offset="0.8" stopColor={mix(palette.accent, palette.paper, 0.32)} />
            <stop offset="1" stopColor={palette.accent} />
          </linearGradient>
        </defs>
        {corners.map((c, i) => (
          <g key={i} fill="none" stroke={`url(#${gradId})`} strokeLinecap="square">
            <path d={c.outer} strokeWidth={3.2} />
            <path d={c.inner} strokeWidth={1.1} />
          </g>
        ))}
      </Art>

      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          padding: `120px ${SIDE}px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'stretch',
        }}
      >
        <div style={{ position: 'relative', paddingLeft: RULE_GAP, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 28 }}>
          <div aria-hidden="true" data-allow-overflow style={{ position: 'absolute', left: 0, top: 4, bottom: 4, width: 2, background: foil }} />

          <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 12 }}>
            {showLogo && <Logo logo={logo} visible={v.logo} maxSize={LOGO_MAX - 30} style={{ marginBottom: 6 }} />}
            <UniName p={p} width={TEXT_W} size={30} align="left" maxLines={3} />
            <DocType p={p} align="left" maxWidth={TEXT_W} color={palette.secondary} />
          </header>

          <ProjectTitle p={p} width={TEXT_W} size={38} align="left" maxHeight={240} />

          <Course p={p} align="left" />

          <PartyRow p={p} divider={palette.accent} gap={20} style={{ width: '100%', marginTop: 6 }} block={{ nameSize: 18, rowSize: 14 }} />

          <DateLine p={p} align="left" ruleWidth={260} />
        </div>
      </div>
    </div>
  );
};
