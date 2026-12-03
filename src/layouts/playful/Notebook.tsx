import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { mix, withAlpha } from '../shared/color';
import { Art, Course, DArrow, DFlower, DHeart, DPencil, DSpark, DSpiral, DStar, DSquig, DateLine, DocType, PartyBlock, ProjectTitle, UniName, partyColumns, squiggle } from './parts';

const LEFT = 156;
const RIGHT = 64;
const TEXT_W = PAGE_W - LEFT - RIGHT;

/** Ruled notebook page: punched holes, a red-pen margin full of doodles and left-aligned text on the lines. */
export const Notebook: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const lines = mix(palette.paper, palette.secondary, 0.4);
  const hole = mix(palette.paper, palette.ink, 0.1);
  const cols = partyColumns(p);
  const hasHeader = v.universityName || showLogo || v.documentType;

  const rulesY: number[] = [];
  for (let y = 132; y < PAGE_H - 36; y += 34) rulesY.push(y);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        {rulesY.map((y) => (
          <line key={y} x1={0} y1={y} x2={PAGE_W} y2={y} stroke={lines} strokeWidth={1.6} />
        ))}
        <rect x={0} y={0} width={LEFT - 38} height={PAGE_H} fill={withAlpha(palette.paperAlt, 0.55)} />
        <line x1={LEFT - 38} y1={0} x2={LEFT - 38} y2={PAGE_H} stroke={palette.accent} strokeWidth={2.5} />
        <line x1={LEFT - 31} y1={0} x2={LEFT - 31} y2={PAGE_H} stroke={palette.accent} strokeWidth={1.2} />
        {[196, 561, 926].map((y) => (
          <g key={y}>
            <circle cx={44} cy={y} r={14} fill={hole} stroke={mix(palette.paper, palette.ink, 0.28)} strokeWidth={1.5} />
            <circle cx={44} cy={y} r={14} fill="none" stroke={palette.paper} strokeWidth={1} strokeDasharray="3 90" />
          </g>
        ))}
        <DStar x={76} y={350} c1={palette.accent} c2={palette.primary} s={0.9} rot={-10} w={2.5} />
        <DSpiral x={72} y={450} c1={palette.secondary} s={0.95} />
        <DHeart x={74} y={690} c1={palette.paper} c2={palette.primary} s={0.85} rot={8} />
        <DSquig x={70} y={780} c1={palette.accent} rot={-72} s={0.8} />
        <DArrow x={74} y={850} c1={palette.primary} rot={90} s={0.8} w={3} />
        <DFlower x={72} y={1040} c1={palette.paper} c2={palette.accent} s={0.9} w={2.5} />
        <DSpark x={74} y={130} c1={palette.accent} c2={palette.primary} s={0.9} w={1.5} />
        <DPencil x={650} y={1062} c1={palette.accent} c2={palette.primary} rot={-14} s={0.95} w={2.5} />
      </Art>

      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          padding: `58px ${RIGHT}px 78px ${LEFT}px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'stretch',
        }}
      >
        <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 8 }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={90} />}
          <UniName p={p} width={TEXT_W} size={38} align="left" />
          <DocType p={p} align="left" size={21} color={palette.ink} style={{ backgroundImage: `linear-gradient(transparent 58%, ${withAlpha(palette.accent, 0.55)} 58%)`, padding: '0 6px', marginLeft: -6 }} />
        </header>

        <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 14, minHeight: 0 }}>
          <ProjectTitle p={p} width={TEXT_W - 8} size={46} align="left" maxHeight={230} />
          {hasHeader && v.projectTitle && (
            <svg aria-hidden="true" width={190} height={14} viewBox="0 0 190 14" style={{ display: 'block' }}>
              <path d={squiggle(2, 188, 7, 3.5, 12)} fill="none" stroke={palette.accent} strokeWidth={3.5} strokeLinecap="round" />
            </svg>
          )}
          {hasCourse && <Course p={p} align="left" size={17} />}
        </main>

        <footer style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {cols.length > 0 && (
            <div style={{ display: 'flex', gap: 30 }}>
              {cols.map((c) => (
                <PartyBlock
                  key={c.key}
                  p={p}
                  col={c}
                  style={{ flex: 1, paddingTop: 2 }}
                  titleStyle={{ display: 'inline-block', borderBottom: `3px solid ${c.key === 'by' ? palette.accent : palette.secondary}`, paddingBottom: 0 }}
                />
              ))}
            </div>
          )}
          <DateLine p={p} align="left" ruleWidth={400} />
        </footer>
      </div>
    </div>
  );
};
