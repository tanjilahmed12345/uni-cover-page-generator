import React from 'react';
import type { LayoutProps, Palette } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { mix } from '../shared/color';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';
import { Art, Course, DateLine, DocType, LeafRule, Parties, ProjectTitle, UniName } from './parts';
import { leafPath, petalPath, r1 } from './geo';

const SIDE = 76;
const CONTENT_W = PAGE_W - SIDE * 2;
const WREATH = 300;
const RING = 112;
const LOGO_IN = 124;

const Flower: React.FC<{ x: number; y: number; scale: number; petals: string; heart: string; centre: string; rot?: number }> = ({ x, y, scale, petals, heart, centre, rot = 0 }) => (
  <g transform={`translate(${r1(x)} ${r1(y)}) rotate(${rot}) scale(${scale})`}>
    {[0, 1, 2, 3, 4].map((i) => (
      <path key={i} d={petalPath(26, 10)} transform={`rotate(${i * 72})`} fill={petals} />
    ))}
    {[0, 1, 2, 3, 4].map((i) => (
      <path key={i} d={petalPath(15, 5.5)} transform={`rotate(${i * 72 + 36})`} fill={heart} />
    ))}
    <circle r={5} fill={centre} />
  </g>
);

/** Ring of leaves, berries and flowers drawn around the origin. */
const WreathArt: React.FC<{ palette: Palette }> = ({ palette }) => {
  const leafA = palette.primary;
  const leafB = palette.secondary;
  const leafC = mix(palette.secondary, palette.paper, 0.45);
  const tones = [leafA, leafB, leafC, leafB];
  const items: React.ReactNode[] = [];
  const N = 30;
  for (let i = 0; i < N; i += 1) {
    const a = (i / N) * 360;
    const rad = (a * Math.PI) / 180;
    const outward = i % 2 === 0;
    const r = RING + (outward ? 3 : -3);
    const x = Math.cos(rad) * r;
    const y = Math.sin(rad) * r;
    const heading = a + 180 + (outward ? -38 : 38);
    items.push(<path key={`l${i}`} d={leafPath(outward ? 44 : 36, outward ? 13 : 11)} transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(heading)})`} fill={tones[i % tones.length]} />);
  }
  const berries: React.ReactNode[] = [];
  for (let i = 0; i < 18; i += 1) {
    const a = ((i * 20 + 7) * Math.PI) / 180;
    const r = RING + (i % 2 === 0 ? 24 : -26);
    berries.push(<circle key={i} cx={r1(Math.cos(a) * r)} cy={r1(Math.sin(a) * r)} r={i % 3 === 0 ? 4.2 : 3} fill={palette.accent} />);
  }
  const flowers: Array<[number, number, string]> = [
    [-62, 1.05, palette.accent],
    [40, 0.9, palette.secondary],
    [118, 1.1, palette.accent],
    [215, 0.85, palette.secondary],
  ];
  return (
    <g>
      <circle r={RING} fill="none" stroke={palette.primary} strokeWidth={2.4} />
      {items}
      {berries}
      {flowers.map(([deg, s, col], i) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <Flower
            key={i}
            x={Math.cos(rad) * RING}
            y={Math.sin(rad) * RING}
            scale={s}
            rot={i * 23}
            petals={col}
            heart={mix(col, palette.paper, 0.6)}
            centre={palette.primary}
          />
        );
      })}
    </g>
  );
};

/** Compact horizontal garland used when there is no logo to wreathe. */
const Garland: React.FC<{ palette: Palette }> = ({ palette }) => {
  const tones = [palette.primary, palette.secondary, mix(palette.secondary, palette.paper, 0.45)];
  const leaves: React.ReactNode[] = [];
  for (let i = 0; i < 9; i += 1) {
    const x = 20 + i * 20;
    for (const s of [-1, 1]) {
      leaves.push(<path key={`${i}${s}`} d={leafPath(30, 9)} transform={`translate(${x} 40) rotate(${s * (62 + (i % 3) * 8)})`} fill={tones[(i + (s > 0 ? 1 : 0)) % 3]} />);
    }
  }
  return (
    <svg aria-hidden="true" width={360} height={80} viewBox="0 0 360 80" style={{ display: 'block' }}>
      <g>
        <line x1={20} y1={40} x2={340} y2={40} stroke={palette.primary} strokeWidth={2.4} strokeLinecap="round" />
        {leaves}
        <Flower x={180} y={40} scale={1.15} petals={palette.accent} heart={mix(palette.accent, palette.paper, 0.6)} centre={palette.primary} />
        <Flower x={96} y={40} scale={0.7} petals={palette.secondary} heart={mix(palette.secondary, palette.paper, 0.6)} centre={palette.primary} rot={20} />
        <Flower x={264} y={40} scale={0.7} petals={palette.secondary} heart={mix(palette.secondary, palette.paper, 0.6)} centre={palette.primary} rot={40} />
      </g>
    </svg>
  );
};

/** A wreath of leaves and flowers around the logo; centred text below. */
export const Wreath: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const hasFooter = v.submissionDate || buildSubmittedBy(p.data, v).length + buildSubmittedTo(p.data, v).length > 0;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <circle cx={PAGE_W / 2} cy={showLogo ? 196 : 90} r={showLogo ? 250 : 170} fill={palette.paperAlt} opacity={0.55} />
        <rect x={SIDE} y={1123 - 54} width={CONTENT_W} height={1.5} fill={palette.accent} />
      </Art>

      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          padding: `${showLogo ? 36 : 64}px ${SIDE}px 74px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, width: '100%' }}>
          {showLogo ? (
            <div style={{ position: 'relative', width: WREATH, height: WREATH, flexShrink: 0 }}>
              <svg aria-hidden="true" data-allow-overflow width={WREATH} height={WREATH} viewBox={`${-WREATH / 2} ${-WREATH / 2} ${WREATH} ${WREATH}`} style={{ position: 'absolute', inset: 0 }}>
                <WreathArt palette={palette} />
              </svg>
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Logo logo={logo} visible={v.logo} maxSize={LOGO_IN} />
              </div>
            </div>
          ) : (
            <Garland palette={palette} />
          )}
          <UniName p={p} width={CONTENT_W} size={35} />
          <DocType p={p} maxWidth={CONTENT_W - 80} />
        </header>

        <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, width: '100%', minHeight: 0 }}>
          <ProjectTitle p={p} width={CONTENT_W} size={31} maxHeight={showLogo ? 150 : 180} />
          <Course p={p} />
        </main>

        <footer style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
          {hasFooter && <LeafRule line={palette.accent} leaf={palette.secondary} width={260} />}
          <Parties
            p={p}
            gap={0}
            style={{ width: '100%' }}
            nameSize={17}
            rowSize={13.5}
            columnStyle={(i) => ({ padding: i === 0 ? '0 24px 0 0' : '0 0 0 24px', borderLeft: i > 0 ? `2px solid ${palette.accent}` : undefined })}
          />
          <DateLine p={p} ruleWidth={CONTENT_W} />
        </footer>
      </div>
    </div>
  );
};
