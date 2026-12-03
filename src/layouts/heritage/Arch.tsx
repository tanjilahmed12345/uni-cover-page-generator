import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { Art, Course, DateLine, DocType, Parties, ProjectTitle, UniName } from './parts';
import { Rosette } from './motifs';


const X0 = 96;
const X1 = PAGE_W - 96;
const CX = PAGE_W / 2;
const SHOULDER = 380;
const APEX = 90;
const BASE = 1046;
const TEXT_W = 480;

/** Pointed Mughal-style arch; `i` insets every edge so the same shape can be drawn as nested outlines. */
const archPath = (i: number): string => {
  const x0 = X0 + i;
  const x1 = X1 - i;
  const ap = APEX + i * 1.7;
  return `M${x0} ${BASE}V${SHOULDER}C${x0} ${SHOULDER - 130} ${CX - 60 - i * 0.4} ${ap + 122} ${CX} ${ap}C${CX + 60 + i * 0.4} ${ap + 122} ${x1} ${SHOULDER - 130} ${x1} ${SHOULDER}V${BASE}Z`;
};

const FRAME = `M44 44H${PAGE_W - 44}V${PAGE_H - 44}H44Z`;

/** A pointed arch window set in a jali (lattice) wall; everything sits inside the arch. */
export const Arch: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <defs>
          <pattern id="heritage-arch-jali" width={26} height={26} patternUnits="userSpaceOnUse">
            <path d="M13 0L26 13L13 26L0 13Z" fill="none" stroke={palette.primary} strokeOpacity={0.4} strokeWidth={1.2} />
            <path d="M13 8L18 13L13 18L8 13Z" fill={palette.primary} fillOpacity={0.35} />
            <circle cx={0} cy={0} r={1.6} fill={palette.accent} />
            <circle cx={26} cy={0} r={1.6} fill={palette.accent} />
            <circle cx={0} cy={26} r={1.6} fill={palette.accent} />
            <circle cx={26} cy={26} r={1.6} fill={palette.accent} />
          </pattern>
          <clipPath id="heritage-arch-spandrel">
            <path d={`${FRAME} ${archPath(0)}`} clipRule="evenodd" />
          </clipPath>
        </defs>
        <path d={FRAME} fill={palette.paperAlt} />
        <rect x={44} y={44} width={PAGE_W - 88} height={PAGE_H - 88} fill="url(#heritage-arch-jali)" clipPath="url(#heritage-arch-spandrel)" />
        <path d={FRAME} fill="none" stroke={palette.primary} strokeWidth={3} />
        <rect x={54} y={54} width={PAGE_W - 108} height={PAGE_H - 108} fill="none" stroke={palette.accent} strokeWidth={1.4} />
        <path d={archPath(0)} fill={palette.paper} stroke={palette.primary} strokeWidth={4} strokeLinejoin="round" />
        <path d={archPath(10)} fill="none" stroke={palette.accent} strokeWidth={2} strokeLinejoin="round" />
        <path d={archPath(18)} fill="none" stroke={palette.primary} strokeOpacity={0.5} strokeWidth={1.2} strokeLinejoin="round" />
        <rect x={X0 - 14} y={BASE} width={X1 - X0 + 28} height={14} fill={palette.primary} />
        <rect x={X0 - 14} y={BASE + 20} width={X1 - X0 + 28} height={3} fill={palette.accent} />
        {[
          [124, 138],
          [PAGE_W - 124, 138],
        ].map(([x, y]) => (
          <g key={x}>
            <circle cx={x} cy={y} r={28} fill={palette.paper} stroke={palette.primary} strokeWidth={1.6} />
            <Rosette x={x} y={y} n={8} len={21} wid={7} fill={palette.secondary} stroke={palette.primary} strokeWidth={1} />
            <circle cx={x} cy={y} r={4.5} fill={palette.accent} />
          </g>
        ))}
        {!showLogo && (
          <g>
            <Rosette x={CX} y={226} n={12} len={46} wid={11} stroke={palette.primary} strokeWidth={1.6} />
            <Rosette x={CX} y={226} n={12} len={26} wid={8} fill={palette.secondary} stroke={palette.primary} strokeWidth={1.2} rot={15} />
            <circle cx={CX} cy={226} r={8} fill={palette.accent} />
          </g>
        )}
      </Art>

      <div
        style={{
          position: 'absolute',
          left: X0,
          width: X1 - X0,
          top: 160,
          bottom: PAGE_H - BASE + 26,
          boxSizing: 'border-box',
          padding: '0 52px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <div style={{ height: 124, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={104} />}
        </div>

        <div style={{ flex: 1, minHeight: 0, width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center' }}>
          <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, width: '100%', marginTop: 20 }}>
            <UniName p={p} width={TEXT_W} size={31} />
            <DocType p={p} variant="rules" maxWidth={TEXT_W - 60} style={{ paddingLeft: 16, paddingRight: 16 }} />
          </header>

          <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, width: '100%', minHeight: 0 }}>
            <ProjectTitle p={p} width={TEXT_W} size={28} maxHeight={170} />
            <Course p={p} size={15} />
          </main>

          <footer style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Parties
              p={p}
              gap={0}
              nameSize={16}
              rowSize={13.5}
              columnStyle={(i) => ({
                padding: i === 0 ? '0 16px 0 0' : '0 0 0 16px',
                borderLeft: i > 0 ? `2px solid ${palette.accent}` : undefined,
              })}
            />
            <DateLine p={p} ruleWidth={TEXT_W} />
          </footer>
        </div>
      </div>
    </div>
  );
};
