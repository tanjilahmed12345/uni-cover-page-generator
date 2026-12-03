import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { Art, Course, DateLine, DocType, Parties, ProjectTitle, UniName } from './parts';

const SIDE = 64;
const CONTENT_W = PAGE_W - SIDE * 2;
const STEP = 38;
const PARTY_X = 276;

/** 70s stripe arches sweeping out of the bottom-left corner, a small echo top-right, parties tucked bottom-right. */
export const SunsetStripes: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const bands = [palette.primary, palette.secondary, palette.accent, palette.primary, palette.secondary, palette.accent];
  const hasHeader = v.universityName || v.documentType;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        {bands.map((c, i) => {
          const r = 300 - i * STEP;
          return <path key={`bl${i}`} d={`M0 ${PAGE_H - r} A${r} ${r} 0 0 1 ${r} ${PAGE_H} L0 ${PAGE_H} Z`} fill={c} stroke={palette.paper} strokeWidth={4} />;
        })}
        {[palette.primary, palette.secondary, palette.accent].map((c, i) => {
          const r = 118 - i * 38;
          return <path key={`tr${i}`} d={`M${PAGE_W} ${r} A${r} ${r} 0 0 1 ${PAGE_W - r} 0 L${PAGE_W} 0 Z`} fill={c} stroke={palette.paper} strokeWidth={4} />;
        })}
      </Art>

      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          padding: `${SIDE}px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 14,
        }}
      >
        <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 12, minHeight: 0 }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={88} />}
          <UniName p={p} width={470} size={31} maxLines={3} cw={0.56} lh={1.45} style={{ maxWidth: 470 }} />
          <DocType p={p} size={15} maxWidth={470} color={palette.ink} track="0.2em" />
          {hasHeader && (
            <svg aria-hidden="true" width={132} height={16} viewBox="0 0 132 16" style={{ display: 'block' }}>
              <rect x={0} y={0} width={132} height={4} fill={palette.primary} />
              <rect x={0} y={6} width={132} height={4} fill={palette.secondary} />
              <rect x={0} y={12} width={132} height={4} fill={palette.accent} />
            </svg>
          )}
        </header>

        <main style={{ display: 'flex', flexDirection: 'column', gap: 16, minHeight: 0 }}>
          <ProjectTitle p={p} width={CONTENT_W} size={40} maxLines={4} maxHeight={240} cw={0.66} lh={1.45} weight={400} />
          <Course p={p} size={16} />
        </main>

        <footer style={{ marginLeft: PARTY_X, display: 'flex', flexDirection: 'column', gap: 16, minHeight: 0 }}>
          <Parties
            p={p}
            direction="column"
            gap={16}
            nameSize={16}
            rowSize={13.5}
            titleSize={12}
            columnStyle={() => ({ paddingLeft: 14, borderLeft: `4px solid ${palette.accent}` })}
          />
          <DateLine p={p} ruleWidth={CONTENT_W - PARTY_X} size={15} />
        </footer>
      </div>
    </div>
  );
};
