import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';
import { mix, withAlpha } from '../shared/color';
import { Art, DateLine, DocType, PartyList, ProjectTitle, UniName } from './parts';

const CX = 56;
const CY = 56;
const CW_ = PAGE_W - CX * 2;
const CH = PAGE_H - CY * 2;
const TOP_LINE = CY + 150;
const MARGIN_X = CX + 176;
const LEFT_X = CX + 38;
const MAIN_X = MARGIN_X + 24;
const MAIN_W = CX + CW_ - 40 - MAIN_X;
const LINE_GAP = 31;

/** A library catalogue card: ruled lines, red top rule and margin, call number at left, hole punch at the foot. */
export const IndexCard: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, fonts, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const card = palette.isDark ? palette.paperAlt : mix(palette.paperAlt, '#ffffff', 0.55);
  const ruleColor = withAlpha(palette.secondary, 0.22);
  const by = buildSubmittedBy(p.data, v);
  const to = buildSubmittedTo(p.data, v);
  const lines: React.ReactNode[] = [];
  for (let y = TOP_LINE + LINE_GAP; y < CY + CH - 70; y += LINE_GAP) {
    lines.push(<line key={y} x1={CX + 14} y1={y} x2={CX + CW_ - 14} y2={y} stroke={ruleColor} strokeWidth={1.2} />);
  }
  const callNo: React.CSSProperties = { margin: 0, fontFamily: fonts.body, fontSize: 15, fontWeight: 700, color: palette.primary, lineHeight: 1.4, overflowWrap: 'anywhere' };
  const partyTitle: React.CSSProperties = { margin: '0 0 6px', fontFamily: fonts.heading, fontSize: 13, color: palette.muted, fontWeight: 400, letterSpacing: '0.08em', textTransform: 'uppercase' };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <rect x={CX} y={CY} width={CW_} height={CH} rx={6} fill={card} stroke={withAlpha(palette.ink, 0.3)} strokeWidth={1.5} />
        {lines}
        <line x1={CX} y1={TOP_LINE} x2={CX + CW_} y2={TOP_LINE} stroke={palette.accent} strokeWidth={2.5} />
        <line x1={MARGIN_X} y1={CY} x2={MARGIN_X} y2={CY + CH} stroke={withAlpha(palette.accent, 0.75)} strokeWidth={1.5} />
        <circle cx={PAGE_W / 2} cy={CY + CH - 36} r={13} fill={palette.paper} stroke={withAlpha(palette.ink, 0.3)} strokeWidth={1.5} />
      </Art>

      <div style={{ position: 'absolute', left: LEFT_X, top: CY + 22, width: MARGIN_X - LEFT_X - 16, height: TOP_LINE - CY - 36, display: 'flex', flexDirection: 'column', gap: 4, overflow: 'hidden' }}>
        {v.courseCode && <p style={callNo}>{p.data.courseCode}</p>}
        {showLogo && <Logo logo={logo} visible={v.logo} maxSize={52} />}
      </div>

      <div style={{ position: 'absolute', left: MAIN_X, top: CY + 20, width: MAIN_W, height: TOP_LINE - CY - 34, display: 'flex', alignItems: 'center' }}>
        <DocType p={p} size={16} track="0.14em" color={palette.ink} family="heading" weight={400} style={{ width: '100%' }} />
      </div>

      <div style={{ position: 'absolute', left: MAIN_X, top: TOP_LINE + 24, width: MAIN_W, bottom: CY + 84, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, minHeight: 0 }}>
          <UniName p={p} width={MAIN_W} size={22} maxLines={2} cw={0.62} lh={1.4} weight={400} color={palette.ink} />
          <ProjectTitle p={p} width={MAIN_W} size={28} maxLines={5} maxHeight={200} cw={0.62} lh={1.45} weight={400} />
          {v.courseTitle && (
            <p style={{ margin: 0, fontFamily: fonts.body, fontSize: 15, color: palette.muted, lineHeight: 1.5, overflowWrap: 'anywhere' }}>
              Course Title: <span style={{ color: palette.ink, fontWeight: 700 }}>{p.data.courseTitle}</span>
            </p>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, minHeight: 0 }}>
          {by.length > 0 && (
            <div>
              <h4 style={partyTitle}>Submitted By</h4>
              <PartyList items={by} nameSize={17} rowSize={14} nameColor={palette.ink} rowColor={palette.muted} labelColor={palette.ink} gap={2} />
            </div>
          )}
          {to.length > 0 && (
            <div>
              <h4 style={partyTitle}>Submitted To</h4>
              <PartyList items={to} nameSize={17} rowSize={14} nameColor={palette.ink} rowColor={palette.muted} labelColor={palette.ink} gap={2} />
            </div>
          )}
          <DateLine p={p} size={15} ruleWidth={350} style={{ alignSelf: 'flex-start' }} />
        </div>
      </div>
    </div>
  );
};
