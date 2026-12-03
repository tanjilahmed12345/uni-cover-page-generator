import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { withAlpha } from '../shared/color';
import { Art, Course, DateLine, DocType, LOGO_MAX, MONO, Parties, ProjectTitle, UniName, hasParties } from './parts';

/** Fixed geometry (px). The chip body and header plate have fixed boxes so the trace art always meets them. */
const CHIP = { x: 157, y: 316, w: 480, h: 330 };
const PLATE = { x: 117, y: 48, w: 560, h: 186 };
const CARDS_Y = 706;
const PIN_L = 20;

function pinsTop(): number[] {
  return Array.from({ length: 20 }, (_, j) => CHIP.x + 31 + j * 22);
}

/** Dense routed board: a QFP-style chip holds the title, 45-degree trace bundles fan out to the board edge and to pads. */
export const Pcb: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const trace = withAlpha(palette.secondary, 0.85);
  const copper = palette.primary;
  const midY = CHIP.y + CHIP.h / 2;

  const sidePaths: React.ReactNode[] = [];
  for (let i = 0; i < 13; i += 1) {
    const y0 = midY + (i - 6) * 22;
    const off = i - 6;
    const dy = off * 10;
    const near = 6 - Math.abs(off); // 0 for the outer traces: they bend closest to the chip
    const xa = CHIP.x - PIN_L - 6 - near * 12 - 0;
    const yEnd = y0 + dy;
    const xd = xa - Math.abs(dy);
    for (const side of [0, 1]) {
      const m = (x: number) => (side === 0 ? x : PAGE_W - x);
      const d = `M${m(CHIP.x - PIN_L)} ${y0} H${m(xa)} L${m(xd)} ${yEnd} H${m(30)}`;
      sidePaths.push(<path key={`s${i}-${side}`} d={d} fill="none" stroke={trace} strokeWidth={1.8} strokeLinejoin="round" />);
      sidePaths.push(<circle key={`v${i}-${side}`} cx={m(30)} cy={yEnd} r={4.5} fill={palette.paper} stroke={palette.accent} strokeWidth={2} />);
      sidePaths.push(<rect key={`p${i}-${side}`} x={side === 0 ? CHIP.x - PIN_L : CHIP.x + CHIP.w} y={y0 - 4} width={PIN_L} height={8} fill={copper} />);
    }
  }

  const vertPaths: React.ReactNode[] = pinsTop().flatMap((x, j) => {
    const s = j % 2 === 0 ? 6 : -6;
    const up = `M${x} ${CHIP.y - PIN_L} V${CHIP.y - 40} L${x + s} ${CHIP.y - 52} V${PLATE.y + PLATE.h + 2}`;
    const by = CHIP.y + CHIP.h;
    const down = `M${x} ${by + PIN_L} V${by + 32} L${x + s} ${by + 44} V${CARDS_Y - 2}`;
    return [
      <path key={`u${j}`} d={up} fill="none" stroke={trace} strokeWidth={1.8} strokeLinejoin="round" />,
      <path key={`d${j}`} d={down} fill="none" stroke={trace} strokeWidth={1.8} strokeLinejoin="round" />,
      <rect key={`pu${j}`} x={x - 4} y={CHIP.y - PIN_L} width={8} height={PIN_L} fill={copper} />,
      <rect key={`pd${j}`} x={x - 4} y={by} width={8} height={PIN_L} fill={copper} />,
      <rect key={`gu${j}`} x={x + s - 4.5} y={PLATE.y + PLATE.h - 4} width={9} height={9} fill={palette.accent} />,
      <rect key={`gd${j}`} x={x + s - 4.5} y={CARDS_Y - 5} width={9} height={9} fill={palette.accent} />,
    ];
  });

  const holes = [
    [30, 30],
    [PAGE_W - 30, 30],
    [30, PAGE_H - 30],
    [PAGE_W - 30, PAGE_H - 30],
  ];

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <rect x={14} y={14} width={PAGE_W - 28} height={PAGE_H - 28} fill="none" stroke={withAlpha(palette.primary, 0.5)} strokeWidth={1.2} />
        {sidePaths}
        {vertPaths}
        {holes.map(([cx, cy]) => (
          <g key={`${cx}-${cy}`}>
            <circle cx={cx} cy={cy} r={9} fill={palette.paper} stroke={palette.primary} strokeWidth={2} />
            <path d={`M${cx - 5} ${cy}H${cx + 5}M${cx} ${cy - 5}V${cy + 5}`} stroke={palette.primary} strokeWidth={1.4} />
          </g>
        ))}
      </Art>

      <header
        style={{
          position: 'absolute',
          left: PLATE.x,
          top: PLATE.y,
          width: PLATE.w,
          height: PLATE.h,
          boxSizing: 'border-box',
          padding: '16px 24px',
          background: palette.paper,
          border: `2px solid ${palette.primary}`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, maxWidth: '100%' }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={Math.min(LOGO_MAX, 64)} />}
          <UniName p={p} width={showLogo ? 412 : 500} size={26} maxLines={2} align={showLogo ? 'left' : 'center'} style={{ minWidth: 0 }} />
        </div>
        <DocType p={p} variant="rules" align="center" maxWidth={500} size={13} />
      </header>

      <div
        style={{
          position: 'absolute',
          left: CHIP.x,
          top: CHIP.y,
          width: CHIP.w,
          height: CHIP.h,
          boxSizing: 'border-box',
          background: palette.paperAlt,
          border: `2.5px solid ${palette.primary}`,
          borderRadius: 4,
          padding: '34px 34px 28px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 14,
        }}
      >
        <span style={{ position: 'absolute', left: 12, top: 12, width: 12, height: 12, borderRadius: 6, background: palette.accent }} />
        <span style={{ position: 'absolute', right: 14, top: 10, fontFamily: MONO, fontSize: 11.5, fontWeight: 700, letterSpacing: '0.12em', color: palette.muted }}>U1</span>
        <div style={{ position: 'absolute', inset: 6, border: `1px dashed ${withAlpha(palette.primary, 0.45)}`, borderRadius: 2, pointerEvents: 'none' }} />
        <ProjectTitle p={p} width={CHIP.w - 68 - 6} size={31} align="center" maxHeight={v.courseCode || v.courseTitle ? 190 : 250} maxLines={6} />
        {(v.courseCode || v.courseTitle) && <Course p={p} align="center" size={14} />}
      </div>

      <div style={{ position: 'absolute', left: 56, top: CARDS_Y, width: PAGE_W - 112, bottom: 56, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
        {hasParties(p) ? (
          <Parties
            p={p}
            gap={20}
            nameSize={16}
            rowSize={13.5}
            titleText={(t, i) => `J${i + 1} / ${t}`}
            columnStyle={() => ({
              background: palette.paper,
              backgroundImage: `repeating-linear-gradient(90deg, ${palette.primary} 0 6px, transparent 6px 12px)`,
              backgroundSize: 'calc(100% - 36px) 8px',
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center bottom 14px',
              border: `2px solid ${palette.primary}`,
              padding: '14px 18px 36px',
              minHeight: 248,
              boxSizing: 'border-box',
            })}
          />
        ) : (
          <span />
        )}
        <DateLine p={p} align="center" ruleWidth={280} />
      </div>
    </div>
  );
};
