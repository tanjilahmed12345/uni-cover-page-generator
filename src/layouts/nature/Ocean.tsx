import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { mix, withAlpha } from '../shared/color';
import { Art, Course, DateLine, DocType, LOGO_MAX, Parties, ProjectTitle, UniName } from './parts';
import { r1 } from './geo';

const SIDE = 64;
const HEADER_H = 300;
const R = 40;

/** Wave line across the page at `y` with `crests` crests, closed downwards to `bottom`. */
function wavePath(y: number, amp: number, crests: number, phase: number, bottom: number): string {
  const w = PAGE_W / crests;
  let d = `M-10 ${r1(y)}`;
  for (let i = 0; i <= crests; i += 1) {
    const x0 = -10 + i * w;
    d += ` C${r1(x0 + w * 0.25)} ${r1(y - amp + phase)} ${r1(x0 + w * 0.5)} ${r1(y - amp + phase)} ${r1(x0 + w * 0.5)} ${r1(y)} S${r1(x0 + w * 0.75)} ${r1(y + amp - phase)} ${r1(x0 + w)} ${r1(y)}`;
  }
  return `${d} V${bottom} H-10 Z`;
}

/** Japanese "seigaiha" wave scales filling the header, drawn row by row from the top. */
function scales(a: string, b: string, line: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  const rows = Math.ceil((HEADER_H + 20) / (R / 2)) + 1;
  for (let row = 0; row < rows; row += 1) {
    const cy = row * (R / 2);
    const offset = row % 2 === 0 ? 0 : R;
    for (let cx = -R + offset; cx < PAGE_W + R; cx += R * 2) {
      out.push(
        <g key={`${row}-${cx}`} stroke={line} strokeWidth={1.1}>
          <circle cx={cx} cy={cy} r={R} fill={a} />
          <circle cx={cx} cy={cy} r={R * 0.7} fill={b} />
          <circle cx={cx} cy={cy} r={R * 0.4} fill={a} />
        </g>,
      );
    }
  }
  return out;
}

/** Deep-water header of seigaiha wave scales topped by a foam edge, with a left-aligned body below. */
export const Ocean: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const deep = palette.primary;
  const a = mix(deep, palette.secondary, 0.16);
  const b = mix(deep, palette.secondary, 0.3);
  const line = mix(deep, palette.secondary, 0.5);
  const foam = mix(palette.paper, palette.secondary, 0.35);
  const headerText = palette.onPrimary;
  const uniW = showLogo ? PAGE_W - SIDE * 2 - LOGO_MAX - 28 : PAGE_W - SIDE * 2;
  const ticks: React.ReactNode[] = [];
  for (let y = HEADER_H + 50; y < PAGE_H - 70; y += 24) {
    ticks.push(<line key={y} x1={30} y1={y} x2={(y - HEADER_H - 50) % 120 === 0 ? 46 : 38} y2={y} stroke={palette.secondary} strokeWidth={1.3} />);
  }

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <rect x={0} y={0} width={PAGE_W} height={HEADER_H + 40} fill={deep} />
        {scales(a, b, line)}
        <path d={wavePath(HEADER_H + 2, 12, 4, 4, HEADER_H + 70)} fill={foam} />
        <path d={wavePath(HEADER_H + 14, 12, 4, -4, HEADER_H + 70)} fill={palette.paper} />
        <rect x={0} y={HEADER_H + 40} width={PAGE_W} height={PAGE_H} fill={palette.paper} />
        <line x1={38} y1={HEADER_H + 50} x2={38} y2={PAGE_H - 70} stroke={palette.secondary} strokeWidth={1.3} />
        {ticks}
        <path d={wavePath(PAGE_H - 30, 7, 6, 3, PAGE_H + 20)} fill={withAlpha(palette.secondary, 0.25)} />
        <path d={wavePath(PAGE_H - 16, 6, 5, -3, PAGE_H + 20)} fill={withAlpha(palette.secondary, 0.45)} />
        <path d={wavePath(PAGE_H - 4, 5, 7, 2, PAGE_H + 20)} fill={palette.primary} />
      </Art>

      <header
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: HEADER_H - 20,
          boxSizing: 'border-box',
          padding: `0 ${SIDE}px`,
          display: 'flex',
          alignItems: 'center',
          gap: 28,
        }}
      >
        {showLogo && (
          <div style={{ padding: 10, borderRadius: 16, background: palette.paper, display: 'flex', flexShrink: 0, boxShadow: `0 3px 0 ${withAlpha('#000000', 0.18)}` }}>
            <Logo logo={logo} visible={v.logo} maxSize={LOGO_MAX} />
          </div>
        )}
        <UniName p={p} width={uniW} size={38} align="left" color={headerText} weight={800} style={{ flex: 1, minWidth: 0 }} />
      </header>

      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          padding: `${HEADER_H + 36}px ${SIDE}px 66px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'stretch',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 14, minHeight: 0 }}>
          <DocType p={p} variant="pill" align="left" maxWidth={PAGE_W - SIDE * 2} />
          <Course p={p} align="left" style={{ marginTop: 4 }} />
        </div>

        <div style={{ flex: 1, minHeight: 0, display: 'flex', alignItems: 'center' }}>
          <ProjectTitle p={p} width={PAGE_W - SIDE * 2} size={36} align="left" maxHeight={220} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Parties
            p={p}
            gap={0}
            columnStyle={(i) => ({ padding: i === 0 ? '0 24px 0 0' : '0 0 0 24px', borderLeft: i > 0 ? `3px solid ${palette.secondary}` : undefined })}
          />
          <DateLine p={p} align="left" ruleWidth={PAGE_W - SIDE * 2} />
        </div>
      </div>
    </div>
  );
};
