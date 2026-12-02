import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { mix } from '../shared/color';
import { Art, Course, DateLine, DocType, LOGO_MAX, LeafRule, Parties, ProjectTitle, UniName } from './parts';
import { leafPath, r1, rng } from './geo';

const SIDE = 76;

interface SprigSpec {
  /** Rotation in degrees; 0 grows straight up, positive turns clockwise. */
  angle: number;
  len: number;
  curl: number;
  leaf: number;
  seed: number;
}

/** One leafy branch growing from the origin, with solid leaves in alternating tones. */
const Sprig: React.FC<SprigSpec & { tones: string[]; stem: string }> = ({ angle, len, curl, leaf, seed, tones, stem }) => {
  const rand = rng(seed);
  const n = Math.round(len / 24);
  const leaves: React.ReactNode[] = [];
  for (let i = 1; i <= n; i += 1) {
    const t = 0.06 + (i / n) * 0.9;
    const x = curl * len * t * t;
    const y = -len * t;
    const tilt = (Math.atan(2 * curl * t) * 180) / Math.PI;
    const side = i % 2 === 0 ? 1 : -1;
    const size = leaf * (1.1 - t * 0.6);
    leaves.push(
      <path
        key={i}
        d={leafPath(size, size * 0.32)}
        transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(tilt + side * (40 + rand() * 20))})`}
        fill={tones[i % tones.length]}
      />,
    );
  }
  const tipSize = leaf * 0.6;
  return (
    <g transform={`rotate(${angle})`}>
      <path d={`M0 0 Q0 ${r1(-len / 2)} ${r1(curl * len)} ${r1(-len)}`} fill="none" stroke={stem} strokeWidth={2.4} strokeLinecap="round" />
      {leaves}
      <path
        d={leafPath(tipSize, tipSize * 0.32)}
        transform={`translate(${r1(curl * len)} ${r1(-len)}) rotate(${r1((Math.atan(2 * curl) * 180) / Math.PI)})`}
        fill={tones[0]}
      />
    </g>
  );
};

/** Bold, solid-filled leaf sprigs spilling into the top-right and bottom-left corners; text runs left-aligned. */
export const Sprigs: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const tones = [palette.primary, palette.secondary, mix(palette.secondary, palette.paper, 0.4)];
  const disc = palette.paperAlt;
  const stem = palette.primary;
  const LEFT_W = 440;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <circle cx={PAGE_W} cy={0} r={250} fill={disc} />
        <circle cx={PAGE_W} cy={PAGE_H} r={200} fill={disc} />
        <g transform={`translate(${PAGE_W - 6} -6)`}>
          <Sprig angle={-172} len={330} curl={0.12} leaf={52} seed={11} tones={tones} stem={stem} />
          <Sprig angle={-150} len={270} curl={-0.15} leaf={46} seed={23} tones={tones} stem={stem} />
          <Sprig angle={-127} len={215} curl={0.16} leaf={40} seed={37} tones={tones} stem={stem} />
        </g>
        <g transform={`translate(${PAGE_W - 6} ${PAGE_H + 6})`}>
          <Sprig angle={-9} len={215} curl={0.1} leaf={42} seed={5} tones={tones} stem={stem} />
          <Sprig angle={-33} len={170} curl={-0.14} leaf={37} seed={17} tones={tones} stem={stem} />
          <Sprig angle={-58} len={130} curl={0.12} leaf={32} seed={29} tones={tones} stem={stem} />
        </g>
      </Art>

      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          padding: `64px ${SIDE}px 56px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'stretch',
        }}
      >
        <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 14, width: LEFT_W }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={LOGO_MAX} />}
          <UniName p={p} width={LEFT_W} size={34} align="left" />
          <DocType p={p} align="left" maxWidth={LEFT_W} />
          {(v.universityName || v.documentType || showLogo) && <LeafRule line={palette.accent} leaf={palette.secondary} align="left" width={140} />}
        </header>

        <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 16, minHeight: 0, width: 600 }}>
          <Course p={p} align="left" />
          <ProjectTitle p={p} width={600} size={34} align="left" maxHeight={200} />
        </main>

        <footer style={{ display: 'flex', flexDirection: 'column', gap: 18, width: '100%' }}>
          <Parties
            p={p}
            gap={0}
            style={{ width: 520 }}
            columnStyle={(i) => ({ padding: i === 0 ? '0 22px 0 0' : '0 0 0 22px', borderLeft: i > 0 ? `3px solid ${palette.accent}` : undefined })}
          />
          <DateLine p={p} align="left" ruleWidth={520} />
        </footer>
      </div>
    </div>
  );
};
