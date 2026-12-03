import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { withAlpha } from '../shared/color';
import { Art, Course, DCloud, DFlower, DHeart, DSpark, DStar, DSun, DateLine, DocType, PartyBlock, ProjectTitle, UniName, partyColumns, squiggle, vSquiggle, wobblyRect } from './parts';

const SIDE = 96;
const TEXT_W = PAGE_W - SIDE * 2;

/** Crayon scribble frame (three wobbly passes) with a sun, clouds and flowers in the corners; everything centred. */
export const CrayonFrame: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const cols = partyColumns(p);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <path d={wobblyRect(30, 30, PAGE_W - 60, PAGE_H - 60, 5, 11)} fill="none" stroke={palette.primary} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" opacity={0.9} />
        <path d={wobblyRect(34, 36, PAGE_W - 68, PAGE_H - 72, 6, 23)} fill="none" stroke={palette.secondary} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" opacity={0.85} />
        <path d={wobblyRect(27, 33, PAGE_W - 54, PAGE_H - 66, 7, 37)} fill="none" stroke={palette.accent} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" opacity={0.95} />
        <DSun x={106} y={112} c1={palette.accent} c2={palette.accent} s={1.05} w={4} />
        <DCloud x={PAGE_W - 120} y={108} c1={palette.paperAlt} c2={palette.secondary} s={1.1} w={3.5} />
        <DCloud x={PAGE_W - 196} y={150} c1={palette.paper} c2={palette.secondary} s={0.6} w={3} />
        <DFlower x={104} y={PAGE_H - 106} c1={palette.accent} c2={palette.primary} s={1.2} />
        <DFlower x={170} y={PAGE_H - 84} c1={palette.secondary} c2={palette.accent} s={0.8} />
        <DHeart x={PAGE_W - 108} y={PAGE_H - 100} c1={palette.secondary} c2={palette.primary} s={1.1} rot={10} />
        <DStar x={PAGE_W - 172} y={PAGE_H - 84} c1={palette.accent} c2={palette.primary} s={0.7} rot={-12} w={2.5} />
        <DSpark x={PAGE_W - 76} y={PAGE_H - 160} c1={palette.accent} c2={palette.primary} s={0.7} w={1.5} />
      </Art>

      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          padding: `118px ${SIDE}px 128px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, width: '100%' }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={88} />}
          <UniName p={p} width={TEXT_W} size={36} />
          <DocType
            p={p}
            size={20}
            color={palette.ink}
            style={{
              border: `3px solid ${palette.secondary}`,
              borderRadius: '52% 48% 55% 45% / 62% 56% 44% 38%',
              padding: '10px 34px',
              marginTop: 6,
              maxWidth: TEXT_W - 20,
              background: withAlpha(palette.accent, 0.22),
            }}
          />
        </header>

        <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, minHeight: 0, width: '100%' }}>
          <ProjectTitle p={p} width={TEXT_W} size={46} maxHeight={230} />
          {v.projectTitle && (
            <svg aria-hidden="true" width={300} height={20} viewBox="0 0 300 20" style={{ display: 'block' }}>
              <path d={squiggle(4, 296, 10, 5, 14)} fill="none" stroke={palette.accent} strokeWidth={5} strokeLinecap="round" />
              <path d={squiggle(30, 270, 14, 3, 10)} fill="none" stroke={palette.secondary} strokeWidth={2.5} strokeLinecap="round" />
            </svg>
          )}
          {hasCourse && <Course p={p} size={17} />}
        </main>

        <footer style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, width: '100%' }}>
          {cols.length > 0 && (
            <div style={{ display: 'flex', width: '100%', alignItems: 'stretch' }}>
              {cols.map((c, i) => (
                <React.Fragment key={c.key}>
                  {i > 0 && (
                    <svg aria-hidden="true" width={16} height={150} viewBox="0 0 16 150" preserveAspectRatio="none" style={{ flexShrink: 0, alignSelf: 'stretch', height: 'auto', margin: '0 14px' }}>
                      <path d={vSquiggle(8, 3, 147, 3.5, 14)} fill="none" stroke={palette.secondary} strokeWidth={3.5} strokeLinecap="round" />
                    </svg>
                  )}
                  <PartyBlock p={p} col={c} align="center" style={{ flex: 1 }} titleColor={i === 0 ? palette.primary : palette.primary} />
                </React.Fragment>
              ))}
            </div>
          )}
          <DateLine p={p} size={17} ruleWidth={400} />
        </footer>
      </div>
    </div>
  );
};
