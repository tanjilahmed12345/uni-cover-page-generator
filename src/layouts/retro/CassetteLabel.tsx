import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { mix, withAlpha } from '../shared/color';
import { Art, Course, DateLine, DocType, PartyList, ProjectTitle, UniName } from './parts';
import { partyColumns } from './columns';

const X = 72;
const Y = 236;
const W = PAGE_W - X * 2; // 650
const H = 520;
const LX = X + 34;
const LY = Y + 30;
const LW = W - 68;
const LH = 340;
const TEXT_PAD = 26;
const TEXT_W = LW - TEXT_PAD * 2;

/** A cassette seen from above: body, label with stripes holding course and title, reel window, track-list parties below. */
export const CassetteLabel: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, fonts, logo } = p;
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const dark = mix(palette.primary, '#000000', 0.32);
  const light = mix(palette.primary, '#ffffff', 0.55);
  const labelBg = palette.paper;
  const mid = X + W / 2;
  const winY = LY + LH - 76;
  const reel = (cx: number, key: string) => (
    <g key={key}>
      <circle cx={cx} cy={winY + 32} r={26} fill={labelBg} />
      <circle cx={cx} cy={winY + 32} r={9} fill={dark} />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <line key={a} x1={cx + Math.cos((a * Math.PI) / 180) * 9} y1={winY + 32 + Math.sin((a * Math.PI) / 180) * 9} x2={cx + Math.cos((a * Math.PI) / 180) * 21} y2={winY + 32 + Math.sin((a * Math.PI) / 180) * 21} stroke={dark} strokeWidth={3} />
      ))}
    </g>
  );
  const cols = partyColumns(p, ['Submitted By', 'Submitted To']);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <rect x={X} y={Y} width={W} height={H} rx={24} fill={palette.primary} />
        <rect x={X + 8} y={Y + 8} width={W - 16} height={H - 16} rx={18} fill="none" stroke={withAlpha('#ffffff', 0.28)} strokeWidth={2} />
        {[[X + 22, Y + 22], [X + W - 22, Y + 22], [X + 22, Y + H - 22], [X + W - 22, Y + H - 22]].map(([sx, sy]) => (
          <g key={`${sx}-${sy}`}>
            <circle cx={sx} cy={sy} r={8} fill={light} />
            <line x1={sx - 5} y1={sy - 5} x2={sx + 5} y2={sy + 5} stroke={dark} strokeWidth={2} />
          </g>
        ))}
        <rect x={LX} y={LY} width={LW} height={LH} rx={10} fill={labelBg} />
        <rect x={LX} y={LY} width={LW} height={10} fill={palette.secondary} />
        <rect x={LX} y={LY + 14} width={LW} height={10} fill={palette.accent} />
        <rect x={LX} y={LY + 28} width={LW} height={6} fill={palette.primary} />
        <circle cx={LX + LW - 36} cy={LY + 19} r={20} fill={palette.primary} />
        <text x={LX + LW - 36} y={LY + 27} textAnchor="middle" fontSize={22} fontWeight={700} fontFamily={fonts.heading} fill={palette.onPrimary}>A</text>
        <rect x={mid - 130} y={winY} width={260} height={64} rx={32} fill={dark} />
        <rect x={mid - 126} y={winY + 4} width={252} height={56} rx={28} fill="none" stroke={withAlpha('#ffffff', 0.3)} strokeWidth={1.5} />
        {reel(mid - 76, 'l')}
        {reel(mid + 76, 'r')}
        <path d={`M${X + 118} ${Y + 404} H${X + W - 118} L${X + W - 150} ${Y + H} H${X + 150} Z`} fill={dark} />
        <circle cx={X + 214} cy={Y + 452} r={11} fill={labelBg} />
        <circle cx={X + W - 214} cy={Y + 452} r={11} fill={labelBg} />
        <rect x={mid - 22} y={Y + 440} width={44} height={22} rx={5} fill={labelBg} />
        <circle cx={X + 188} cy={Y + 484} r={5} fill={light} />
        <circle cx={X + W - 188} cy={Y + 484} r={5} fill={light} />
      </Art>

      <header style={{ position: 'absolute', left: X, top: 56, width: W, height: 150, display: 'flex', alignItems: 'center', gap: 20 }}>
        {showLogo && <Logo logo={logo} visible={v.logo} maxSize={84} />}
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <UniName p={p} width={showLogo ? W - 104 : W} size={32} maxLines={2} cw={0.5} lh={1.3} upper track="0.03em" />
          <DocType p={p} size={15} track="0.16em" color={palette.ink} weight={600} style={{ paddingLeft: 12, borderLeft: `4px solid ${palette.accent}` }} />
        </div>
      </header>

      <div style={{ position: 'absolute', left: LX + TEXT_PAD, top: LY + 46, width: TEXT_W, height: LH - 76 - 56, display: 'flex', flexDirection: 'column', gap: 8, overflow: 'hidden' }}>
        {hasCourse && <Course p={p} size={14} />}
        <ProjectTitle p={p} width={TEXT_W} size={32} maxLines={4} maxHeight={150} cw={0.5} lh={1.3} weight={700} />
      </div>

      <div style={{ position: 'absolute', left: X, top: Y + H + 36, width: W, display: 'flex', flexDirection: 'column', gap: 16 }}>
        {cols.length > 0 && (
          <div style={{ display: 'flex', gap: 28 }}>
            {cols.map((col) => (
              <div key={col.title} style={{ flex: 1, minWidth: 0, borderTop: `3px solid ${palette.primary}`, paddingTop: 8 }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 8 }}>
                  <span style={{ fontFamily: fonts.heading, fontSize: 28, fontWeight: 700, lineHeight: 1.25, color: palette.secondary }}>{col.title === 'Submitted By' ? '01' : '02'}</span>
                  <h4 style={{ margin: 0, fontFamily: fonts.heading, fontSize: 14, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: palette.primary }}>{col.title}</h4>
                </div>
                <PartyList items={col.items} nameSize={16} rowSize={13.5} nameColor={palette.ink} rowColor={palette.muted} labelColor={palette.ink} gap={3} />
              </div>
            ))}
          </div>
        )}
        <DateLine p={p} size={15} ruleWidth={360} />
      </div>
    </div>
  );
};
