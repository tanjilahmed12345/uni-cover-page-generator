import React from 'react';
import type { LayoutProps, Palette } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { mix } from '../shared/color';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';
import { Art, Course, DateLine, DocType, Parties, ProjectTitle, UniName } from './parts';
import { Rosette } from './motifs';
import { LOGO_MAX } from './util';
import { diamond, r1 } from './geo';

const SIDE = 92;
const CONTENT_W = PAGE_W - SIDE * 2;
const TILES = 9;
const TILE_W = PAGE_W / TILES;
const FRIEZE_H = 88;

/** Relief motif for one tile, drawn in the pale slip colour. Four original patterns repeat across the frieze. */
const TileMotif: React.FC<{ kind: number; cx: number; cy: number; ink: string; accent: string }> = ({ kind, cx, cy, ink, accent }) => {
  switch (kind % 4) {
    case 0:
      return (
        <g fill="none" stroke={ink} strokeWidth={2}>
          <path d={diamond(cx, cy, 52, 52)} />
          <path d={diamond(cx, cy, 36, 36)} />
          <path d={diamond(cx, cy, 20, 20)} fill={ink} />
        </g>
      );
    case 1:
      return (
        <g>
          <Rosette x={cx} y={cy} n={8} len={26} wid={8} stroke={ink} strokeWidth={1.8} />
          <circle cx={cx} cy={cy} r={8} fill={accent} />
        </g>
      );
    case 2: {
      const s = 8;
      const pts = [
        [-3, 3],
        [-3, -3],
        [3, -3],
        [3, 2],
        [0, 2],
        [0, 0],
      ]
        .map(([x, y]) => `${r1(cx + x * s)},${r1(cy + y * s)}`)
        .join(' ');
      return <polyline points={pts} fill="none" stroke={ink} strokeWidth={3} strokeLinejoin="miter" />;
    }
    default:
      return (
        <g fill={ink} stroke={ink} strokeWidth={1.4} strokeLinejoin="round">
          <path d={`M${cx} ${cy - 24}Q${cx + 9} ${cy - 6} ${cx} ${cy + 14}Q${cx - 9} ${cy - 6} ${cx} ${cy - 24}Z`} />
          <path d={`M${cx - 20} ${cy - 6}Q${cx - 18} ${cy + 12} ${cx} ${cy + 18}Q${cx - 6} ${cy + 4} ${cx - 20} ${cy - 6}Z`} fill="none" />
          <path d={`M${cx + 20} ${cy - 6}Q${cx + 18} ${cy + 12} ${cx} ${cy + 18}Q${cx + 6} ${cy + 4} ${cx + 20} ${cy - 6}Z`} fill="none" />
        </g>
      );
  }
};

const Frieze: React.FC<{ y: number; offset: number; palette: Palette }> = ({ y, offset, palette }) => {
  const clay = palette.isDark ? mix(palette.paper, palette.secondary, 0.55) : mix(palette.primary, palette.paper, 0.1);
  const slip = palette.isDark ? palette.ink : palette.paper;
  return (
    <g>
      {Array.from({ length: TILES }, (_, i) => {
        const x = i * TILE_W;
        const cx = x + TILE_W / 2;
        const cy = y + FRIEZE_H / 2;
        return (
          <g key={i}>
            <rect x={r1(x + 1.5)} y={y + 1.5} width={r1(TILE_W - 3)} height={FRIEZE_H - 3} fill={i % 2 === 0 ? clay : mix(clay, palette.secondary, 0.35)} />
            <rect x={r1(x + 7)} y={y + 7} width={r1(TILE_W - 14)} height={FRIEZE_H - 14} fill="none" stroke={slip} strokeOpacity={0.5} strokeWidth={1.2} />
            <TileMotif kind={i + offset} cx={cx} cy={cy} ink={slip} accent={palette.accent} />
          </g>
        );
      })}
    </g>
  );
};

/** Paharpur-style terracotta plaques (original patterns) as friezes top and bottom, parties on a footer band. */
export const Terracotta: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const hasParties = buildSubmittedBy(p.data, v).length + buildSubmittedTo(p.data, v).length > 0;
  const hasBand = hasParties || v.submissionDate;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <Frieze y={0} offset={0} palette={palette} />
        <Frieze y={PAGE_H - FRIEZE_H} offset={2} palette={palette} />
      </Art>

      <div
        style={{
          position: 'absolute',
          left: 0,
          top: FRIEZE_H,
          width: '100%',
          height: PAGE_H - FRIEZE_H * 2,
          boxSizing: 'border-box',
          paddingTop: 36,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, width: '100%', padding: `0 ${SIDE}px`, boxSizing: 'border-box' }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={LOGO_MAX} />}
          <UniName p={p} width={CONTENT_W} size={35} />
          <DocType p={p} variant="pill" maxWidth={CONTENT_W - 80} />
        </header>

        <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, width: '100%', padding: `0 ${SIDE}px`, boxSizing: 'border-box', minHeight: 0 }}>
          <ProjectTitle p={p} width={CONTENT_W} size={31} maxHeight={190} />
          <Course p={p} />
        </main>

        {hasBand ? (
          <footer
            style={{
              width: '100%',
              boxSizing: 'border-box',
              padding: `22px ${SIDE}px 24px`,
              background: palette.paperAlt,
              borderTop: `3px solid ${palette.primary}`,
              borderBottom: `3px solid ${palette.primary}`,
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
            }}
          >
            <Parties
              p={p}
              gap={0}
              nameSize={17}
              rowSize={14}
              columnStyle={(i) => ({
                padding: i === 0 ? '0 24px 0 0' : '0 0 0 24px',
                borderLeft: i > 0 ? `2px solid ${palette.secondary}` : undefined,
              })}
            />
            <DateLine p={p} ruleWidth={CONTENT_W} />
          </footer>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
};
