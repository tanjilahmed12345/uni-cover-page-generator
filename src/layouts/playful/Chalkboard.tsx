import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { mix, withAlpha } from '../shared/color';
import { Art, Course, DArrow, DCloud, DSpark, DSpiral, DStar, DateLine, DocType, PartyBlock, ProjectTitle, UniName, partyColumns, squiggle, vSquiggle, wobblyRect } from './parts';

const SIDE = 108;
const TEXT_W = PAGE_W - SIDE * 2;

/** A framed classroom board with a chalk tray: centred chalk-style text, doodles in the corners, parties side by side. */
export const Chalkboard: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const wood = mix(palette.accent, palette.paper, 0.35);
  const woodDark = mix(wood, palette.ink, 0.25);
  const chalk = palette.ink;
  const cols = partyColumns(p);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <rect x={30} y={30} width={PAGE_W - 60} height={PAGE_H - 60} rx={16} fill={wood} stroke={woodDark} strokeWidth={3} />
        <rect x={52} y={52} width={PAGE_W - 104} height={PAGE_H - 104} rx={6} fill={palette.paperAlt} stroke={woodDark} strokeWidth={3} />
        <ellipse cx={400} cy={430} rx={300} ry={200} fill={withAlpha(chalk, 0.025)} />
        <ellipse cx={300} cy={800} rx={260} ry={150} fill={withAlpha(chalk, 0.02)} />
        <path d={wobblyRect(78, 78, PAGE_W - 156, PAGE_H - 200, 2.5, 7)} fill="none" stroke={withAlpha(chalk, 0.28)} strokeWidth={2} strokeDasharray="2 9" strokeLinecap="round" />
        <rect x={52} y={PAGE_H - 94} width={PAGE_W - 104} height={42} fill={woodDark} />
        <rect x={52} y={PAGE_H - 94} width={PAGE_W - 104} height={7} fill={withAlpha(chalk, 0.25)} />
        <rect x={124} y={PAGE_H - 112} width={46} height={14} rx={5} fill={palette.paper} stroke={chalk} strokeWidth={1.5} />
        <rect x={180} y={PAGE_H - 108} width={34} height={11} rx={4} fill={palette.accent} stroke={chalk} strokeWidth={1.2} />
        <rect x={PAGE_W - 250} y={PAGE_H - 122} width={92} height={28} rx={5} fill={palette.secondary} stroke={chalk} strokeWidth={1.5} />
        <rect x={PAGE_W - 250} y={PAGE_H - 108} width={92} height={14} fill={mix(woodDark, palette.paper, 0.5)} />
        <DStar x={112} y={118} c1={withAlpha(palette.primary, 0.0)} c2={palette.primary} s={0.9} rot={-12} w={2.5} />
        <DSpark x={PAGE_W - 116} y={120} c1={palette.secondary} s={0.9} />
        <DCloud x={PAGE_W - 132} y={166} c1="none" c2={withAlpha(chalk, 0.7)} s={0.7} w={2.5} />
        <DSpiral x={124} y={PAGE_H - 150} c1={withAlpha(chalk, 0.7)} s={0.8} w={2.5} />
        <DArrow x={PAGE_W - 130} y={PAGE_H - 148} c1={palette.accent} s={0.9} rot={-10} w={3} />
        <DStar x={PAGE_W - 86} y={PAGE_H - 196} c1="none" c2={palette.accent} s={0.5} w={2.5} />
      </Art>

      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          padding: `100px ${SIDE}px 128px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, width: '100%' }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={84} />}
          <UniName p={p} width={TEXT_W} size={34} color={chalk} />
          <DocType
            p={p}
            size={20}
            color={palette.primary}
            style={{ border: `2.5px solid ${withAlpha(palette.primary, 0.85)}`, borderRadius: '10px 16px 9px 14px / 14px 9px 16px 10px', padding: '4px 22px', marginTop: 4, maxWidth: TEXT_W - 20 }}
          />
        </header>

        <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, minHeight: 0, width: '100%' }}>
          <ProjectTitle p={p} width={TEXT_W} size={44} maxHeight={220} color={palette.primary} />
          {v.projectTitle && (
            <svg aria-hidden="true" width={250} height={16} viewBox="0 0 250 16" style={{ display: 'block' }}>
              <path d={squiggle(3, 247, 8, 4, 12)} fill="none" stroke={chalk} strokeWidth={3} strokeLinecap="round" opacity={0.85} />
            </svg>
          )}
          {hasCourse && <Course p={p} size={17} color={chalk} valueColor={palette.secondary} />}
        </main>

        <footer style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, width: '100%' }}>
          {cols.length > 0 && (
            <div style={{ display: 'flex', width: '100%', alignItems: 'stretch' }}>
              {cols.map((c, i) => (
                <React.Fragment key={c.key}>
                  {i > 0 && (
                    <svg aria-hidden="true" width={14} height={170} viewBox="0 0 14 170" preserveAspectRatio="none" style={{ flexShrink: 0, alignSelf: 'stretch', height: 'auto', margin: '0 12px' }}>
                      <path d={vSquiggle(7, 4, 166, 3, 14)} fill="none" stroke={withAlpha(chalk, 0.6)} strokeWidth={2.5} strokeLinecap="round" />
                    </svg>
                  )}
                  <PartyBlock p={p} col={c} align="center" style={{ flex: 1 }} titleColor={i === 0 ? palette.primary : palette.secondary} nameColor={chalk} rowColor={chalk} />
                </React.Fragment>
              ))}
            </div>
          )}
          <DateLine p={p} size={17} valueColor={chalk} labelColor={palette.primary} ruleWidth={400} />
        </footer>
      </div>
    </div>
  );
};
