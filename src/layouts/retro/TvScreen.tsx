import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { mix, withAlpha } from '../shared/color';
import { Art, Course, DateLine, DocType, Parties, ProjectTitle, UniName } from './parts';

const BODY_X = 52;
const BODY_Y = 172;
const BODY_W = 690;
const BODY_H = 560;
const SCR_X = 98;
const SCR_Y = 216;
const SCR_W = 502;
const SCR_H = 472;
const PAD = 30;
const IN_W = SCR_W - PAD * 2;

/** A tube TV: antenna, rounded cabinet, a dark screen carrying the title and a control panel; parties listed below. */
export const TvScreen: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const screenBg = palette.isDark ? palette.paperAlt : palette.ink;
  const screenFg = palette.isDark ? palette.ink : palette.paper;
  const dim = mix(screenFg, screenBg, 0.22);
  const dark = mix(palette.primary, '#000000', 0.38);
  const knob = mix(palette.primary, '#ffffff', 0.7);
  const cx = BODY_X + BODY_W / 2;
  const panelX = SCR_X + SCR_W + 20;
  const panelW = BODY_X + BODY_W - 22 - panelX;
  const knobX = panelX + panelW / 2;
  const scan: React.ReactNode[] = [];
  for (let y = SCR_Y + 6; y < SCR_Y + SCR_H - 4; y += 6) {
    scan.push(<line key={y} x1={SCR_X + 8} y1={y} x2={SCR_X + SCR_W - 8} y2={y} stroke={withAlpha(screenFg, 0.07)} strokeWidth={2} />);
  }
  const grille: React.ReactNode[] = [];
  for (let i = 0; i < 9; i += 1) {
    grille.push(<rect key={i} x={panelX + 6} y={BODY_Y + 330 + i * 17} width={panelW - 12} height={6} rx={3} fill={dark} />);
  }

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <g stroke={dark} strokeWidth={5} strokeLinecap="round">
          <line x1={cx} y1={BODY_Y} x2={cx - 104} y2={82} />
          <line x1={cx} y1={BODY_Y} x2={cx + 104} y2={82} />
        </g>
        <circle cx={cx - 104} cy={82} r={7} fill={palette.accent} />
        <circle cx={cx + 104} cy={82} r={7} fill={palette.accent} />
        <path d={`M${cx - 40} ${BODY_Y + 2} A40 40 0 0 1 ${cx + 40} ${BODY_Y + 2} Z`} fill={dark} />
        <rect x={BODY_X + 56} y={BODY_Y + BODY_H - 4} width={46} height={26} rx={5} fill={dark} />
        <rect x={BODY_X + BODY_W - 102} y={BODY_Y + BODY_H - 4} width={46} height={26} rx={5} fill={dark} />
        <rect x={BODY_X} y={BODY_Y} width={BODY_W} height={BODY_H} rx={58} fill={palette.primary} />
        <rect x={BODY_X + 10} y={BODY_Y + 10} width={BODY_W - 20} height={BODY_H - 20} rx={50} fill="none" stroke={withAlpha('#ffffff', 0.25)} strokeWidth={2} />
        <rect x={SCR_X - 14} y={SCR_Y - 14} width={SCR_W + 28} height={SCR_H + 28} rx={50} fill={dark} />
        <rect x={SCR_X} y={SCR_Y} width={SCR_W} height={SCR_H} rx={38} fill={screenBg} />
        {scan}
        <path d={`M${SCR_X + 30} ${SCR_Y + 12} Q${SCR_X + 90} ${SCR_Y + 4} ${SCR_X + 150} ${SCR_Y + 10}`} fill="none" stroke={withAlpha(screenFg, 0.25)} strokeWidth={4} strokeLinecap="round" />
        <circle cx={knobX} cy={BODY_Y + 84} r={30} fill={knob} stroke={dark} strokeWidth={4} />
        <line x1={knobX} y1={BODY_Y + 84} x2={knobX + 14} y2={BODY_Y + 68} stroke={dark} strokeWidth={4} strokeLinecap="round" />
        <circle cx={knobX} cy={BODY_Y + 178} r={30} fill={knob} stroke={dark} strokeWidth={4} />
        <line x1={knobX} y1={BODY_Y + 178} x2={knobX - 15} y2={BODY_Y + 164} stroke={dark} strokeWidth={4} strokeLinecap="round" />
        <circle cx={knobX} cy={BODY_Y + 260} r={7} fill={palette.accent} />
        {grille}
      </Art>

      <div style={{ position: 'absolute', left: SCR_X + PAD, top: SCR_Y + 28, width: IN_W, height: SCR_H - 56, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 10, overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={56} />}
          <div style={{ flex: 1, minWidth: 0 }}>
            <UniName p={p} width={showLogo ? IN_W - 70 : IN_W} size={21} maxLines={2} cw={0.62} lh={1.35} color={screenFg} upper track="0.05em" />
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'flex-start', minHeight: 0 }}>
          <DocType p={p} size={13} track="0.14em" color={screenFg} style={{ border: `1.5px solid ${dim}`, padding: '4px 10px', maxWidth: '100%', boxSizing: 'border-box' }} />
          <ProjectTitle p={p} width={IN_W} size={31} maxLines={5} maxHeight={190} cw={0.62} lh={1.4} color={screenFg} />
        </div>

        {hasCourse ? <Course p={p} size={14} color={screenFg} valueColor={screenFg} /> : <span />}
      </div>

      <div style={{ position: 'absolute', left: 64, top: BODY_Y + BODY_H + 56, width: PAGE_W - 128, display: "flex", flexDirection: "column", gap: 16 }}>
        <Parties
          p={p}
          gap={28}
          nameSize={16}
          rowSize={13.5}
          titleSize={12}
          titleStyle={{ paddingLeft: 10, borderLeft: `4px solid ${palette.accent}` }}
        />
        <DateLine p={p} size={15} ruleWidth={360} />
      </div>
    </div>
  );
};
