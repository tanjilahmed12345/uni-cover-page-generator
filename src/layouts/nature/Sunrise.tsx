import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { mix } from '../shared/color';
import { Art, Course, DateLine, DocType, Parties, ProjectTitle, UniName } from './parts';

const SIDE = 70;
const CONTENT_W = PAGE_W - SIDE * 2;
const BANDS = 8;
const BAND_H = 32;
const HORIZON = BANDS * BAND_H;
const PANEL_TOP = 856;
const CX = PAGE_W / 2;

/** Three-stop colour ramp used for the sky bands. */
function ramp(t: number, a: string, b: string, c: string): string {
  return t < 0.5 ? mix(a, b, t * 2) : mix(b, c, (t - 0.5) * 2);
}

/** Horizontal sunrise bands with a rising sun and its reflection; centred text and a banded footer panel. */
export const Sunrise: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const top = palette.isDark ? mix(palette.paper, palette.secondary, 0.45) : palette.primary;
  const sunColor = mix(palette.accent, '#ffffff', 0.55);
  const rays: React.ReactNode[] = [];
  for (let i = 0; i < 13; i += 1) {
    const a = Math.PI + (i / 12) * Math.PI;
    const x1 = CX + Math.cos(a) * 112;
    const y1 = HORIZON + Math.sin(a) * 112;
    const x2 = CX + Math.cos(a) * (i % 2 === 0 ? 190 : 158);
    const y2 = HORIZON + Math.sin(a) * (i % 2 === 0 ? 190 : 158);
    rays.push(<line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={sunColor} strokeWidth={4} strokeLinecap="round" opacity={0.7} />);
  }

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        {Array.from({ length: BANDS }, (_, i) => (
          <rect key={i} x={0} y={i * BAND_H} width={PAGE_W} height={BAND_H + 1} fill={ramp(i / (BANDS - 1), top, palette.secondary, palette.accent)} />
        ))}
        {rays}
        <path d={`M${CX - 98} ${HORIZON} A98 98 0 0 1 ${CX + 98} ${HORIZON} Z`} fill={sunColor} />
        <path d={`M${CX - 70} ${HORIZON} A70 70 0 0 1 ${CX + 70} ${HORIZON} Z`} fill={mix(sunColor, palette.accent, 0.35)} />
        <rect x={0} y={HORIZON} width={PAGE_W} height={5} fill={palette.primary} />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={CX - 92 + i * 22} y={HORIZON + 16 + i * 10} width={184 - i * 44} height={3.5} rx={1.75} fill={palette.accent} opacity={0.85 - i * 0.18} />
        ))}
        <rect x={0} y={PANEL_TOP} width={PAGE_W} height={1123 - PANEL_TOP} fill={palette.paperAlt} />
        <rect x={0} y={PANEL_TOP} width={PAGE_W} height={5} fill={palette.accent} />
        <rect x={0} y={PANEL_TOP + 5} width={PAGE_W} height={5} fill={palette.secondary} />
        <rect x={0} y={PANEL_TOP + 10} width={PAGE_W} height={5} fill={palette.primary} />
      </Art>

      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          padding: `${HORIZON + 50}px ${SIDE}px 0`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <div style={{ height: PANEL_TOP - HORIZON - 50 - 24, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', minHeight: 0 }}>
          <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, width: '100%' }}>
            {showLogo && <Logo logo={logo} visible={v.logo} maxSize={96} />}
            <UniName p={p} width={CONTENT_W} size={36} />
            <DocType p={p} variant="pill" maxWidth={CONTENT_W - 100} />
          </header>

          <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, width: '100%', minHeight: 0 }}>
            <ProjectTitle p={p} width={CONTENT_W} size={32} maxHeight={160} />
            <Course p={p} />
          </main>
        </div>

        <footer
          style={{
            position: 'absolute',
            left: SIDE,
            right: SIDE,
            top: PANEL_TOP + 32,
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          <Parties
            p={p}
            gap={0}
            nameSize={17}
            rowSize={13.5}
            titleColor={palette.ink}
            rowColor={palette.ink}
            columnStyle={(i) => ({ padding: i === 0 ? '0 24px 0 0' : '0 0 0 24px', borderLeft: i > 0 ? `3px solid ${palette.accent}` : undefined })}
          />
          <DateLine p={p} ruleWidth={CONTENT_W} align="left" valueColor={palette.ink} />
        </footer>
      </div>
    </div>
  );
};
