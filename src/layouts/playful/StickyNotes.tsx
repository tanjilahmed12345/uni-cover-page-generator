import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { mix, withAlpha } from '../shared/color';
import { Art, Course, DSpark, DStar, DateLine, DocType, PartyBlock, ProjectTitle, UniName, partyColumns, tint } from './parts';

const SIDE = 60;
const W = PAGE_W - SIDE * 2;

/** A note with a soft offset shadow, tilted slightly, optionally pinned or taped. */
const Note: React.FC<{ bg: string; ink: string; rot: number; pad?: number; style?: React.CSSProperties; pin?: string; tape?: string; children: React.ReactNode }> = ({
  bg,
  ink,
  rot,
  pad = 22,
  style,
  pin,
  tape,
  children,
}) => (
  <div
    style={{
      position: 'relative',
      boxSizing: 'border-box',
      padding: pad,
      background: bg,
      transform: `rotate(${rot}deg)`,
      boxShadow: `4px 6px 0 ${withAlpha(ink, 0.14)}`,
      borderRadius: 3,
      ...style,
    }}
  >
    {pin && (
      <svg aria-hidden="true" data-allow-overflow width={26} height={26} viewBox="0 0 26 26" style={{ position: 'absolute', top: -12, left: '50%', marginLeft: -13, overflow: 'visible' }}>
        <circle cx={14} cy={15} r={9} fill={withAlpha(ink, 0.2)} />
        <circle cx={13} cy={13} r={9} fill={pin} stroke={ink} strokeWidth={1.5} />
        <circle cx={10} cy={10} r={2.6} fill={withAlpha('#ffffff', 0.7)} />
      </svg>
    )}
    {tape && <div aria-hidden="true" data-allow-overflow style={{ position: 'absolute', top: -13, left: '50%', width: 96, height: 26, marginLeft: -48, background: withAlpha(tape, 0.75), transform: 'rotate(-3deg)' }} />}
    {children}
  </div>
);

/** Fields written on sticky notes pinned to the page; tape strip for the document type. */
export const StickyNotes: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const yellow = tint(palette.accent, palette, 0.45);
  const pink = tint(palette.secondary, palette, 0.55);
  const blue = tint(palette.primary, palette, 0.8);
  const cream = mix(palette.paper, palette.paperAlt, 0.5);
  const cols = partyColumns(p);
  const ink = palette.ink;
  const hasUni = v.universityName || showLogo;
  const dateW = 214;
  const uniW = hasUni && v.submissionDate ? W - dateW - 36 : W;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        {Array.from({ length: 30 }, (_, r) => Array.from({ length: 23 }, (_, c) => <circle key={`${r}-${c}`} cx={20 + c * 35} cy={22 + r * 37} r={1.6} fill={withAlpha(palette.secondary, 0.4)} />))}
        <DStar x={740} y={1070} c1={palette.accent} c2={palette.primary} s={0.8} rot={12} w={2.5} />
        <DSpark x={52} y={1072} c1={palette.secondary} s={0.9} />
      </Art>

      <div style={{ position: 'relative', width: '100%', height: '100%', boxSizing: 'border-box', padding: `70px ${SIDE}px 70px`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        {v.documentType && (
          <div style={{ alignSelf: 'center', maxWidth: 540, padding: '6px 10px' }}>
            <DocType
              p={p}
              size={21}
              color={palette.onPrimary}
              style={{ background: withAlpha(palette.primary, 0.92), padding: '8px 30px', transform: 'rotate(-1deg)', boxShadow: `3px 4px 0 ${withAlpha(ink, 0.14)}` }}
            />
          </div>
        )}

        {(hasUni || v.submissionDate) && (
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 36, padding: '8px 6px 10px' }}>
            {hasUni && (
              <Note bg={yellow} ink={ink} rot={-1.4} pin={palette.secondary} style={{ width: uniW, display: 'flex', alignItems: 'center', gap: 16 }}>
                {showLogo && <Logo logo={logo} visible={v.logo} maxSize={80} />}
                <UniName p={p} width={uniW - 44 - (showLogo ? 96 : 0)} size={32} align="left" color={ink} />
              </Note>
            )}
            {v.submissionDate && (
              <Note bg={pink} ink={ink} rot={3} pad={16} tape={palette.accent} style={{ width: dateW, marginLeft: hasUni ? 0 : 'auto' }}>
                <DateLine p={p} align="left" size={15} ruleWidth="100%" style={{ display: 'flex', flexDirection: 'column' }} />
              </Note>
            )}
          </div>
        )}

        {(v.projectTitle || hasCourse) && (
          <Note bg={cream} ink={ink} rot={0.7} pad={30} pin={palette.primary} style={{ width: W - 24, alignSelf: 'center', display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'center' }}>
            <ProjectTitle p={p} width={W - 24 - 60} size={44} maxHeight={210} />
            {v.projectTitle && hasCourse && <div style={{ width: '70%', borderTop: `2.5px dashed ${palette.accent}` }} />}
            <Course p={p} size={17} />
          </Note>
        )}

        {cols.length > 0 && (
          <div style={{ display: 'flex', gap: 30, alignItems: 'flex-start', padding: '10px 6px' }}>
            {cols.map((c, i) => (
              <Note key={c.key} bg={i === 0 ? blue : yellow} ink={ink} rot={i === 0 ? -1.3 : 1.5} pad={20} tape={i === 0 ? palette.secondary : undefined} pin={i === 1 ? palette.primary : undefined} style={{ flex: 1, minWidth: 0 }}>
                <PartyBlock p={p} col={c} nameSize={17} rowSize={14} rowColor={ink} />
              </Note>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
