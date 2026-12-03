import React from 'react';
import type { LayoutProps } from '../types';
import { FieldList } from '../shared/fields';
import { Logo } from '../shared/Logo';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { Art, Course, DateLine, DocType, ProjectTitle, UniName } from './parts';
import { Rosette } from './motifs';
import { LOGO_MAX, hw, partyColumns } from './util';
import { diamond, r1 } from './geo';

const BAND_OUT = 28;
const BAND_IN = 62;
const SIDE = 112;
const CONTENT_W = PAGE_W - SIDE * 2;

/** Row of painted flowers and leaves, like the chain above a rickshaw back panel. */
const FlowerChain: React.FC<{ line: string; petal: string; heart: string; leaf: string; width?: number }> = ({ line, petal, heart, leaf, width = 380 }) => {
  const mid = width / 2;
  return (
    <svg aria-hidden="true" width={width} height={34} viewBox={`0 0 ${width} 34`} style={{ display: 'block', flexShrink: 0 }}>
      <line x1={0} y1={17} x2={width} y2={17} stroke={line} strokeWidth={2} />
      {[-2, -1, 1, 2].map((k) => (
        <g key={k}>
          <path d={`M${mid + k * 62 - 22} 17Q${mid + k * 62 - 11} 4 ${mid + k * 62} 17Q${mid + k * 62 - 11} 30 ${mid + k * 62 - 22} 17Z`} fill={leaf} />
          <path d={`M${mid + k * 62 + 22} 17Q${mid + k * 62 + 11} 4 ${mid + k * 62} 17Q${mid + k * 62 + 11} 30 ${mid + k * 62 + 22} 17Z`} fill={leaf} />
          <circle cx={mid + k * 62} cy={17} r={5} fill={heart} />
        </g>
      ))}
      <Rosette x={mid} y={17} n={8} len={15} wid={6} fill={petal} />
      <circle cx={mid} cy={17} r={4.5} fill={heart} />
    </svg>
  );
};

/** Painted rickshaw-art panel: a beaded border band, a banner for the university and party cards. */
export const Rickshaw: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo, fonts } = p;
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const columns = partyColumns(p);
  const hasMain = v.projectTitle || hasCourse;

  const beads: React.ReactNode[] = [];
  const mid = (BAND_OUT + BAND_IN) / 2;
  for (let i = 0; i < 27; i += 1) {
    const x = 78 + i * 26.5;
    if (x > PAGE_W - 70) break;
    const alt = i % 2 === 0;
    for (const y of [mid, PAGE_H - mid]) {
      beads.push(alt ? <circle key={`h${i}-${y}`} cx={r1(x)} cy={y} r={5.5} fill={palette.onPrimary} /> : <path key={`h${i}-${y}`} d={diamond(x, y, 11, 14)} fill={palette.accent} />);
    }
  }
  for (let i = 0; i < 38; i += 1) {
    const y = 78 + i * 26.5;
    if (y > PAGE_H - 70) break;
    const alt = i % 2 === 0;
    for (const x of [mid, PAGE_W - mid]) {
      beads.push(alt ? <circle key={`v${i}-${x}`} cx={x} cy={r1(y)} r={5.5} fill={palette.onPrimary} /> : <path key={`v${i}-${x}`} d={diamond(x, y, 14, 11)} fill={palette.accent} />);
    }
  }

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <rect x={BAND_OUT} y={BAND_OUT} width={PAGE_W - BAND_OUT * 2} height={PAGE_H - BAND_OUT * 2} rx={14} fill={palette.primary} />
        <rect x={BAND_IN} y={BAND_IN} width={PAGE_W - BAND_IN * 2} height={PAGE_H - BAND_IN * 2} rx={4} fill={palette.paperAlt} />
        <rect x={BAND_IN + 12} y={BAND_IN + 12} width={PAGE_W - (BAND_IN + 12) * 2} height={PAGE_H - (BAND_IN + 12) * 2} rx={2} fill="none" stroke={palette.primary} strokeWidth={1.6} />
        {beads}
        {[
          [BAND_OUT + 17, BAND_OUT + 17],
          [PAGE_W - BAND_OUT - 17, BAND_OUT + 17],
          [BAND_OUT + 17, PAGE_H - BAND_OUT - 17],
          [PAGE_W - BAND_OUT - 17, PAGE_H - BAND_OUT - 17],
        ].map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r={20} fill={palette.accent} />
            <Rosette x={x} y={y} n={8} len={14} wid={5.5} fill={palette.primary} />
            <circle cx={x} cy={y} r={3.6} fill={palette.accent} />
          </g>
        ))}
      </Art>

      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          padding: `98px ${SIDE}px 98px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, width: '100%' }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={LOGO_MAX - 20} />}
          {v.universityName && (
            <div
              style={{
                width: '100%',
                boxSizing: 'border-box',
                padding: '12px 26px',
                borderRadius: 14,
                background: palette.primary,
                boxShadow: `inset 0 0 0 4px ${palette.primary}, inset 0 0 0 6px ${palette.accent}`,
              }}
            >
              <UniName p={p} width={CONTENT_W - 60} size={32} color={palette.onPrimary} />
            </div>
          )}
          <DocType p={p} maxWidth={CONTENT_W - 40} />
        </header>

        <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, width: '100%', minHeight: 0 }}>
          {hasMain && <FlowerChain line={palette.primary} petal={palette.secondary} heart={palette.accent} leaf={palette.primary} />}
          <ProjectTitle p={p} width={CONTENT_W - 10} size={30} maxHeight={185} />
          <Course p={p} />
        </main>

        <footer style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
          {columns.length > 0 && (
            <div style={{ display: 'flex', gap: 16, width: '100%', justifyContent: 'center', textAlign: 'left' }}>
              {columns.map((col) => (
                <div
                  key={col.title}
                  style={{ flex: '1 1 0', minWidth: 0, maxWidth: 400, border: `2px solid ${palette.primary}`, borderRadius: 14, background: palette.paper, overflow: 'hidden' }}
                >
                  <h4
                    style={{
                      margin: 0,
                      padding: '6px 14px',
                      background: palette.primary,
                      color: palette.onPrimary,
                      fontFamily: fonts.heading,
                      fontWeight: hw(fonts),
                      fontSize: 13,
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {col.title}
                  </h4>
                  <div style={{ padding: '10px 14px 12px' }}>
                    <FieldList
                      items={col.items}
                      gap={3}
                      nameStyle={{ fontSize: 16, fontWeight: 700, color: palette.ink, lineHeight: 1.35 }}
                      rowStyle={{ fontSize: 13.5, color: palette.muted, lineHeight: 1.4 }}
                      labelStyle={{ color: palette.ink }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
          <DateLine p={p} ruleWidth={300} />
        </footer>
      </div>
    </div>
  );
};
