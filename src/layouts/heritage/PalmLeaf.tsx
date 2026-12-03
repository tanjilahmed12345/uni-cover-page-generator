import React from 'react';
import type { LayoutProps, Palette } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { mix, withAlpha } from '../shared/color';
import { Art, Course, DateLine, DocType, Parties, ProjectTitle, UniName } from './parts';
import { partyColumns } from './util';

const SIDE = 64;
const HOLE_X = 44;
const STRIP_W = PAGE_W - SIDE * 2;
const PAD_X = 78;
const TEXT_W = STRIP_W - PAD_X * 2;

const Hole: React.FC<{ side: 'left' | 'right'; palette: Palette }> = ({ side, palette }) => (
  <span
    aria-hidden="true"
    style={{
      position: 'absolute',
      top: '50%',
      marginTop: -8,
      [side]: HOLE_X - 8 - 1.5,
      width: 16,
      height: 16,
      boxSizing: 'border-box',
      borderRadius: '50%',
      background: palette.paper,
      border: `2px solid ${mix(palette.primary, palette.paperAlt, 0.35)}`,
    }}
  />
);

/** One palm-leaf strip: ribbed surface, rounded ends and two string holes. */
const Strip: React.FC<{ palette: Palette; children: React.ReactNode; style?: React.CSSProperties }> = ({ palette, children, style }) => (
  <section
    style={{
      position: 'relative',
      boxSizing: 'border-box',
      width: STRIP_W,
      padding: `16px ${PAD_X}px`,
      borderRadius: 12,
      border: `1.5px solid ${mix(palette.primary, palette.paperAlt, 0.5)}`,
      background: `repeating-linear-gradient(0deg, ${withAlpha(palette.primary, 0)} 0px, ${withAlpha(palette.primary, 0)} 6px, ${withAlpha(palette.primary, 0.08)} 6px, ${withAlpha(palette.primary, 0.08)} 7px), ${palette.paperAlt}`,
      ...style,
    }}
  >
    <Hole side="left" palette={palette} />
    <Hole side="right" palette={palette} />
    {children}
  </section>
);

/** A bound stack of palm-leaf manuscript strips: each block of the cover is its own leaf, threaded on two cords. */
export const PalmLeaf: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const hasHead = v.universityName || v.documentType || showLogo;
  const hasTitle = v.projectTitle || hasCourse;
  const hasParties = partyColumns(p).length > 0;
  const cordA = SIDE + HOLE_X;
  const cordB = PAGE_W - SIDE - HOLE_X;
  const innerW = showLogo ? TEXT_W - 120 : TEXT_W;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          padding: `${SIDE - 8}px ${SIDE}px ${SIDE - 8}px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          textAlign: 'left',
        }}
      >
        {hasHead && (
          <Strip palette={palette} style={{ display: 'flex', alignItems: 'center', gap: 20, padding: '22px 78px' }}>
            {showLogo && <Logo logo={logo} visible={v.logo} maxSize={100} />}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1, minWidth: 0 }}>
              <UniName p={p} width={innerW} size={31} align="left" />
              <DocType p={p} align="left" maxWidth={innerW} style={{ paddingTop: 8, borderTop: `2px solid ${palette.accent}`, width: 'fit-content' }} />
            </div>
          </Strip>
        )}

        {hasTitle && (
          <Strip palette={palette} style={{ padding: '26px 78px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <ProjectTitle p={p} width={TEXT_W} size={29} align="left" maxHeight={190} />
            <Course p={p} align="left" size={15} />
          </Strip>
        )}

        {hasParties && (
          <Strip palette={palette} style={{ padding: '20px 78px' }}>
            <Parties
              p={p}
              gap={0}
              nameSize={16}
              rowSize={13.5}
              columnStyle={(i) => ({
                padding: i === 0 ? '0 18px 0 0' : '0 0 0 18px',
                borderLeft: i > 0 ? `2px solid ${palette.accent}` : undefined,
              })}
            />
          </Strip>
        )}

        {v.submissionDate && (
          <Strip palette={palette} style={{ padding: '16px 78px 18px' }}>
            <DateLine p={p} align="left" ruleWidth={TEXT_W} />
          </Strip>
        )}
      </div>

      <Art>
        {[cordA, cordB].map((x) => (
          <g key={x}>
            <line x1={x} y1={30} x2={x} y2={PAGE_H - 30} stroke={palette.primary} strokeWidth={2.6} strokeLinecap="round" />
            <circle cx={x} cy={30} r={6} fill={palette.accent} stroke={palette.primary} strokeWidth={1.6} />
            <circle cx={x} cy={PAGE_H - 30} r={6} fill={palette.accent} stroke={palette.primary} strokeWidth={1.6} />
          </g>
        ))}
      </Art>
    </div>
  );
};
