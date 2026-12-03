import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { layoutBits } from '../shared/page';
import { withAlpha } from '../shared/color';
import { Art, Course, DateLine, DocType, Parties, ProjectTitle, UniName } from './parts';

const SIDE = 52;
const W = 794 - SIDE * 2;
const R = 54; // bond length / ring radius

type V2 = [number, number];
const polar = (c: V2, r: number, deg: number): V2 => [c[0] + r * Math.cos((deg * Math.PI) / 180), c[1] + r * Math.sin((deg * Math.PI) / 180)];
/** Vertices of a pointy-top hexagon. */
const ringPts = (c: V2): V2[] => [-90, -30, 30, 90, 150, 210].map((a) => polar(c, R, a));
const poly = (pts: V2[]) => pts.map((q, i) => `${i ? 'L' : 'M'}${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' ') + ' Z';

interface Atom {
  at: V2;
  label: string;
  /** Subscript digit shown after the label. */
  sub?: string;
}

/** Skeletal structure: a fused three-ring system (phenanthrene shape) with a zig-zag chain to a benzene ring carrying OH, NH2 and a carbonyl O. */
const Structure: React.FC<{ bond: string; ring: string; ringFill: string; hetero: string; heteroText: string; font: string }> = ({ bond, ring, ringFill, hetero, heteroText, font }) => {
  const a: V2 = [62, 1012];
  const b: V2 = [a[0] + R * Math.sqrt(3), a[1]];
  const c = polar(b, R * Math.sqrt(3), -60);
  const rings = [a, b, c];

  // zig-zag chain leaving the lower-right vertex of ring B
  const chain: V2[] = [ringPts(b)[2]];
  const dirs = [-30, 30, -30, 30, -30, 30];
  dirs.forEach((dg) => chain.push(polar(chain[chain.length - 1], R, dg)));
  const last = chain[chain.length - 1];
  const vertex = polar(last, R, -30);
  const rc: V2 = [vertex[0] + R * Math.cos(Math.PI / 6), vertex[1] + R * Math.sin(Math.PI / 6)];
  const rp = ringPts(rc);
  const oh = polar(rp[0], R, -90);
  const nh: V2 = polar(rp[2], R, 30);
  const carbonyl: V2 = polar(chain[3], R, -90);
  const atoms: Atom[] = [
    { at: oh, label: 'OH' },
    { at: nh, label: 'NH', sub: '2' },
    { at: carbonyl, label: 'O' },
  ];

  const segs: Array<[V2, V2]> = [];
  for (let i = 0; i < chain.length - 1; i += 1) segs.push([chain[i], chain[i + 1]]);
  segs.push([last, vertex]);
  segs.push([rp[0], oh], [rp[2], nh]);

  const offset = (p1: V2, p2: V2, d: number): [V2, V2] => {
    const dx = p2[0] - p1[0];
    const dy = p2[1] - p1[1];
    const l = Math.hypot(dx, dy);
    const nx = (-dy / l) * d;
    const ny = (dx / l) * d;
    return [[p1[0] + nx, p1[1] + ny], [p2[0] + nx, p2[1] + ny]];
  };
  const dbl = [offset(chain[3], carbonyl, 3.5), offset(chain[3], carbonyl, -3.5)];

  return (
    <>
      {[...rings, rc].map((ctr, i) => (
        <g key={i}>
          <path d={poly(ringPts(ctr))} fill={ringFill} stroke={bond} strokeWidth={2.4} strokeLinejoin="round" />
          <circle cx={ctr[0]} cy={ctr[1]} r={R * 0.52} fill="none" stroke={ring} strokeWidth={1.8} />
        </g>
      ))}
      {segs.map(([p1, p2], i) => (
        <line key={i} x1={p1[0]} y1={p1[1]} x2={p2[0]} y2={p2[1]} stroke={bond} strokeWidth={2.4} strokeLinecap="round" />
      ))}
      {dbl.map(([q1, q2], i) => (
        <line key={i} x1={q1[0]} y1={q1[1]} x2={q2[0]} y2={q2[1]} stroke={bond} strokeWidth={2.2} strokeLinecap="round" />
      ))}
      {atoms.map((at) => (
        <g key={at.label}>
          <circle cx={at.at[0]} cy={at.at[1]} r={17} fill={hetero} stroke={bond} strokeWidth={2} />
          <text x={at.at[0]} y={at.at[1] + 5} fontSize={14} fontWeight={700} fontFamily={font} textAnchor="middle" fill={heteroText}>
            {at.label}
            {at.sub && <tspan fontSize={9} dy={3}>{at.sub}</tspan>}
          </text>
        </g>
      ))}
      <circle cx={chain[1][0]} cy={chain[1][1]} r={5} fill={bond} />
      <circle cx={chain[5][0]} cy={chain[5][1]} r={5} fill={bond} />
    </>
  );
};

/** Right-aligned cover with a skeletal molecular structure spread along the lower edge. */
export const Molecule: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, fonts, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <Structure
          bond={palette.primary}
          ring={palette.secondary}
          ringFill={withAlpha(palette.secondary, 0.14)}
          hetero={palette.accent}
          heteroText={palette.ink}
          font={fonts.heading}
        />
      </Art>

      <div style={{ position: 'relative', width: '100%', height: '100%', boxSizing: 'border-box', padding: `52px ${SIDE}px 268px`, display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
        <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 10, width: '100%' }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={76} />}
          <UniName p={p} width={W} size={32} align="right" maxLines={3} />
          <DocType p={p} variant="tag" align="right" maxWidth={W} />
        </header>

        <main style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'center', gap: 18, width: '100%' }}>
          {v.projectTitle && <div style={{ width: 72, height: 7, background: palette.accent }} />}
          <ProjectTitle p={p} width={W - 40} size={38} align="right" maxLines={6} maxHeight={200} />
          <Course p={p} align="right" size={16} />
        </main>

        <section style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 18, width: '100%', paddingTop: 12 }}>
          <Parties
            p={p}
            align="right"
            gap={0}
            style={{ width: 600 }}
            columnStyle={(i) => ({ padding: i === 0 ? '0 24px 0 0' : '0 0 0 24px', borderLeft: i > 0 ? `2px solid ${palette.accent}` : undefined })}
          />
          <DateLine p={p} align="right" ruleWidth={300} />
        </section>
      </div>
    </div>
  );
};
