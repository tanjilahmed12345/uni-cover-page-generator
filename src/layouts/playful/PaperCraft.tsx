import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { withAlpha } from '../shared/color';
import { Art, Course, DateLine, DocType, PartyBlock, ProjectTitle, UniName, partyColumns, tint } from './parts';

const LEFT = 236;
const RIGHT = 60;
const TEXT_W = PAGE_W - LEFT - RIGHT;

/** Cut-paper collage: layered flat shapes with hard shadows down the left edge, right-aligned text on stacked paper cards. */
export const PaperCraft: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const sh = withAlpha(palette.ink, 0.16);
  const cols = partyColumns(p);
  const cardShadow = `5px 6px 0 ${sh}`;
  const card = (bg: string, extra?: React.CSSProperties): React.CSSProperties => ({ background: bg, boxShadow: cardShadow, borderRadius: 4, boxSizing: 'border-box', ...extra });

  /** A paper shape with its offset shadow copy underneath. */
  const Cut: React.FC<{ d: string; fill: string; dx?: number; dy?: number }> = ({ d, fill, dx = 6, dy = 7 }) => (
    <g>
      <path d={d} fill={sh} transform={`translate(${dx} ${dy})`} />
      <path d={d} fill={fill} />
    </g>
  );
  const circle = (cx: number, cy: number, r: number) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <Cut d={circle(34, 150, 150)} fill={palette.primary} />
        <Cut d={circle(30, 160, 82)} fill={palette.accent} />
        <Cut d="M0 380 L168 470 L0 600 Z" fill={palette.secondary} />
        <Cut d={`M0 640 L96 640 A96 96 0 0 1 0 832 Z`} fill={tint(palette.primary, palette, 0.35)} />
        <Cut d={`M104 ${PAGE_H - 50} L206 ${PAGE_H - 206} L296 ${PAGE_H - 50} Z`} fill={palette.accent} />
        <Cut d={`M0 ${PAGE_H - 330} L58 ${PAGE_H - 330} L58 ${PAGE_H - 150} L0 ${PAGE_H - 150} Z`} fill={palette.secondary} />
        <Cut d={circle(34, PAGE_H - 52, 92)} fill={palette.primary} />
        <Cut d={`M64 860 q12 -16 24 0 t24 0 t24 0 t24 0 l0 14 q-12 16 -24 0 t-24 0 t-24 0 t-24 0 Z`} fill={palette.accent} dx={4} dy={5} />
        <Cut d={circle(PAGE_W - 40, 40, 26)} fill={palette.secondary} dx={4} dy={5} />
      </Art>

      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          padding: `62px ${RIGHT}px 70px ${LEFT}px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
        }}
      >
        <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'stretch', gap: 10, width: TEXT_W }}>
          {showLogo && (
            <div style={{ ...card(palette.paper, { padding: 8 }), alignSelf: 'flex-end' }}>
              <Logo logo={logo} visible={v.logo} maxSize={64} />
            </div>
          )}
          <UniName p={p} width={TEXT_W} size={33} align="right" />
          {v.documentType && (
            <div style={{ marginTop: 4 }}>
              <DocType p={p} align="right" size={20} color={palette.onPrimary} style={{ ...card(palette.primary, { padding: '6px 18px' }), borderRadius: '4px 4px 0 0', boxShadow: 'none', width: '100%' }} />
              <svg aria-hidden="true" width="100%" height={9} viewBox="0 0 90 9" preserveAspectRatio="none" style={{ display: 'block' }}>
                <path d={`M0 0 ${Array.from({ length: 15 }, (_, i) => `L${i * 6 + 3} 9 L${i * 6 + 6} 0`).join(' ')} Z`} fill={palette.primary} />
              </svg>
            </div>
          )}
        </header>

        {(v.projectTitle || hasCourse) && (
          <main style={{ position: 'relative', width: TEXT_W + 24, marginRight: -12, padding: '18px 12px', boxSizing: 'border-box', minHeight: 0 }}>
            <div aria-hidden="true" style={{ position: 'absolute', inset: '18px 12px', background: tint(palette.secondary, palette, 0.45), transform: 'translate(-7px, 7px)', borderRadius: 4, boxShadow: cardShadow }} />
            <div style={{ ...card(palette.paper, { position: 'relative', padding: '20px 26px', display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'stretch' }) }}>
              <ProjectTitle p={p} width={TEXT_W - 52} size={38} align="right" maxHeight={165} />
              {v.projectTitle && hasCourse && <div style={{ width: 90, height: 5, background: palette.accent, borderRadius: 3, alignSelf: 'flex-end' }} />}
              <Course p={p} align="right" size={16} />
            </div>
          </main>
        )}

        <footer style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 10, width: '100%' }}>
          {cols.map((c, i) => (
            <div key={c.key} style={{ ...card(i === 0 ? tint(palette.accent, palette, 0.6) : tint(palette.secondary, palette, 0.6), { padding: '8px 18px', width: TEXT_W - 36 - i * 0, marginRight: i * 0 }), transform: `rotate(${i === 0 ? 0.6 : -0.6}deg)` }}>
              <PartyBlock p={p} col={c} align="right" labelSize={20} rowColor={palette.ink} />
            </div>
          ))}
          {v.submissionDate && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 0, width: TEXT_W - 36 }}>
              <div style={{ flex: 1, minWidth: 20, height: 0, borderTop: `2px dashed ${palette.ink}` }} />
              <div style={{ ...card(palette.paper, { padding: '8px 18px 8px 34px', position: 'relative', borderRadius: '24px 4px 4px 24px', width: 340 }) }}>
                <span aria-hidden="true" style={{ position: 'absolute', left: 12, top: '50%', marginTop: -6, width: 12, height: 12, borderRadius: 6, background: palette.paperAlt, border: `2px solid ${palette.ink}`, boxSizing: 'border-box' }} />
                <DateLine p={p} align="right" size={17} ruleWidth="100%" />
              </div>
            </div>
          )}
        </footer>
      </div>
    </div>
  );
};
