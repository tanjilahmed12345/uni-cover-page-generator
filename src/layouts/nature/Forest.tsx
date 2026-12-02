import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { mix } from '../shared/color';
import { Art, Course, DateLine, DocType, LOGO_MAX, LeafRule, Parties, ProjectTitle, UniName } from './parts';
import { pineTree, rng } from './geo';

const SIDE = 76;
const CONTENT_W = PAGE_W - SIDE * 2;
const TOP_PAD = 104;
const BOTTOM_PAD = 250;

/** A row of pines across the page standing on `base`, heights in [hMin, hMax]. */
function treeRow(seed: number, base: number, hMin: number, hMax: number, gap: number): string {
  const rand = rng(seed);
  const parts: string[] = [];
  for (let x = -10; x < PAGE_W + 20; x += gap * (0.75 + rand() * 0.5)) {
    const h = hMin + rand() * (hMax - hMin);
    parts.push(pineTree(x, base, h, h * 0.2));
  }
  return parts.join(' ');
}

/** A forest framing the page: a pine line along the bottom, a leafy canopy along the top and small trees down both sides. */
export const Forest: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const dark = palette.isDark;
  const far = mix(palette.paper, palette.secondary, dark ? 0.28 : 0.3);
  const mid = mix(palette.paper, palette.secondary, dark ? 0.55 : 0.65);
  const near = dark ? mix(palette.secondary, palette.paper, 0.35) : palette.primary;
  const canopyA = mix(palette.paper, palette.secondary, 0.5);
  const canopyB = dark ? mix(palette.secondary, palette.paper, 0.4) : palette.primary;
  const side = mix(palette.paper, palette.secondary, 0.7);

  const canopy: React.ReactNode[] = [];
  const rand = rng(41);
  for (let x = -10, i = 0; x < PAGE_W + 40; x += 46 + rand() * 18, i += 1) {
    canopy.push(<circle key={`a${i}`} cx={x} cy={14 + rand() * 12} r={30 + rand() * 14} fill={canopyA} />);
  }
  for (let x = 20, i = 0; x < PAGE_W + 40; x += 40 + rand() * 18, i += 1) {
    canopy.push(<circle key={`b${i}`} cx={x} cy={-4 + rand() * 12} r={22 + rand() * 12} fill={canopyB} />);
  }
  const sides: string[] = [];
  for (let y = TOP_PAD + 40; y < PAGE_H - BOTTOM_PAD + 10; y += 44) {
    sides.push(pineTree(24, y, 32, 8), pineTree(PAGE_W - 24, y, 32, 8));
  }

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        {canopy}
        <path d={sides.join(' ')} fill={side} />
        <path d={treeRow(3, PAGE_H - 70, 120, 190, 36)} fill={far} />
        <path d={treeRow(8, PAGE_H - 36, 110, 180, 40)} fill={mid} />
        <path d={treeRow(15, PAGE_H - 4, 80, 140, 44)} fill={near} />
        <rect x={0} y={PAGE_H - 22} width={PAGE_W} height={22} fill={near} />
      </Art>

      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          padding: `${TOP_PAD}px ${SIDE}px ${BOTTOM_PAD}px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, width: '100%' }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={LOGO_MAX} />}
          <UniName p={p} width={CONTENT_W} size={36} />
          <DocType p={p} maxWidth={CONTENT_W - 80} />
          {(v.universityName || v.documentType) && <LeafRule line={palette.accent} leaf={palette.secondary} />}
        </header>

        <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, width: '100%', minHeight: 0 }}>
          <ProjectTitle p={p} width={CONTENT_W} size={32} maxHeight={170} />
          <Course p={p} />
        </main>

        <footer style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Parties
            p={p}
            gap={0}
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
