import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { mix, withAlpha } from '../shared/color';
import { Art, Course, DSpark, DStar, DateLine, DocType, PartyBlock, ProjectTitle, UniName, partyColumns, tint } from './parts';

const SIDE = 64;
const W = PAGE_W - SIDE * 2;

/** Sketchbook cover: coil binding along the top, a stitched label plate for the title, parties as stacked labelled rows. */
export const Sketchbook: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const kraft = mix(palette.paperAlt, palette.paper, 0.15);
  const metal = mix(palette.ink, palette.paper, 0.45);
  const cols = partyColumns(p);
  const hasUni = v.universityName || showLogo;
  const rings: number[] = [];
  for (let x = 46; x < PAGE_W - 30; x += 28) rings.push(x);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', background: kraft }}>
      <Art>
        <rect x={0} y={0} width={PAGE_W} height={46} fill={withAlpha(palette.ink, 0.07)} />
        {rings.map((x) => (
          <g key={x}>
            <rect x={x - 7} y={14} width={14} height={22} rx={7} fill={withAlpha(palette.ink, 0.35)} />
            <path d={`M${x - 11} 40 L${x - 11} 14 Q${x - 11} -6 ${x} -6 Q${x + 11} -6 ${x + 11} 14 L${x + 11} 26`} fill="none" stroke={metal} strokeWidth={5} strokeLinecap="round" />
            <path d={`M${x - 9} 14 Q${x - 9} -2 ${x} -2`} fill="none" stroke={palette.paper} strokeWidth={1.5} strokeLinecap="round" opacity={0.7} />
          </g>
        ))}
        <DStar x={140} y={1084} c1={palette.accent} c2={palette.primary} s={0.8} rot={12} w={2.5} />
        <DSpark x={64} y={1074} c1={palette.secondary} c2={palette.primary} s={0.7} w={1.5} />
      </Art>

      <div style={{ position: 'relative', width: '100%', height: '100%', boxSizing: 'border-box', padding: `78px ${SIDE}px 58px`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <header style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-start' }}>
          {hasUni && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              {showLogo && <Logo logo={logo} visible={v.logo} maxSize={76} />}
              <UniName p={p} width={W - (showLogo ? 92 : 0)} size={34} align="left" />
            </div>
          )}
          <DocType p={p} align="left" size={20} color={palette.onPrimary} style={{ background: palette.primary, padding: '3px 18px', borderRadius: 4, maxWidth: W - 20 }} />
        </header>

        {(v.projectTitle || hasCourse) && (
          <div style={{ position: 'relative', background: palette.paper, borderRadius: 14, padding: 14, boxShadow: `0 6px 0 ${withAlpha(palette.ink, 0.15)}` }}>
            <div style={{ border: `3px dashed ${palette.secondary}`, borderRadius: 8, padding: '32px 32px 28px', display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'center' }}>
              <ProjectTitle p={p} width={W - 28 - 70} size={44} maxHeight={220} />
              {v.projectTitle && hasCourse && <div style={{ width: 120, borderTop: `3px solid ${palette.accent}` }} />}
              <Course p={p} size={17} />
            </div>
            {[
              { left: 0, top: 0, rot: 0 },
              { right: 0, top: 0, rot: 90 },
              { right: 0, bottom: 0, rot: 180 },
              { left: 0, bottom: 0, rot: 270 },
            ].map((c, i) => (
              <svg key={i} aria-hidden="true" data-allow-overflow width={30} height={30} viewBox="0 0 30 30" style={{ position: 'absolute', ...c, transform: `rotate(${c.rot}deg)` }}>
                <path d="M0 0 L30 0 L0 30 Z" fill={palette.accent} stroke={withAlpha(palette.ink, 0.35)} strokeWidth={1.5} />
              </svg>
            ))}
          </div>
        )}

        {cols.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', background: palette.paper, borderRadius: 10, overflow: 'hidden', border: `2px solid ${palette.primary}` }}>
            {cols.map((c, i) => (
              <div key={c.key} style={{ display: 'flex', alignItems: 'stretch', borderTop: i > 0 ? `2px dashed ${palette.secondary}` : undefined }}>
                <div style={{ width: 148, flexShrink: 0, background: i === 0 ? palette.primary : tint(palette.primary, palette, 0.75), display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '10px 12px', boxSizing: 'border-box' }}>
                  <span style={{ fontFamily: p.fonts.heading, fontSize: 22, fontWeight: 700, lineHeight: 1.55, textAlign: 'center', color: i === 0 ? palette.onPrimary : palette.primary }}>{c.title}</span>
                </div>
                <div style={{ flex: 1, minWidth: 0, padding: '14px 22px' }}>
                  <PartyBlock p={p} col={c} noTitle nameSize={18} rowSize={14} rowColor={palette.ink} />
                </div>
              </div>
            ))}
          </div>
        )}

        {v.submissionDate && (
          <div style={{ alignSelf: 'flex-end', background: tint(palette.accent, palette, 0.4), borderRadius: '6px 22px 22px 6px', padding: '8px 24px 8px 20px', boxShadow: `3px 4px 0 ${withAlpha(palette.ink, 0.15)}`, maxWidth: W }}>
            <DateLine p={p} align="right" size={17} ruleWidth="100%" />
          </div>
        )}
      </div>
    </div>
  );
};
