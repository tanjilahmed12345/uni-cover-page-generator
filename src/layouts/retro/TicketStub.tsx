import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { layoutBits } from '../shared/page';
import { withAlpha } from '../shared/color';
import { Art, Course, DateLine, DocType, Parties, ProjectTitle, UniName } from './parts';

const TX = 56;
const TY = 56;
const TW = 682;
const TH = 1011;
const R = 15;
const BAND_H = 168;
const PERF = 770;
const PAD = 40;
const INNER_W = TW - PAD * 2;
const BARS = [2, 1, 3, 1, 1, 2, 4, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 4, 1, 2, 1, 1, 3, 2, 1, 2];

/** Concave-cornered ticket path. */
const ticketPath = `M${TX + R} ${TY} H${TX + TW - R} A${R} ${R} 0 0 0 ${TX + TW} ${TY + R} V${TY + TH - R} A${R} ${R} 0 0 0 ${TX + TW - R} ${TY + TH} H${TX + R} A${R} ${R} 0 0 0 ${TX} ${TY + TH - R} V${TY + R} A${R} ${R} 0 0 0 ${TX + R} ${TY} Z`;
const bandPath = `M${TX + R} ${TY} H${TX + TW - R} A${R} ${R} 0 0 0 ${TX + TW} ${TY + R} V${TY + BAND_H} H${TX} V${TY + R} A${R} ${R} 0 0 0 ${TX + R} ${TY} Z`;

/** A tall admission ticket: colour band, boxed document type, perforation and a stub holding the parties. */
export const TicketStub: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  let x = 0;
  const bars = BARS.map((w, i) => {
    const bar = i % 2 === 0 ? <rect key={i} x={x} y={0} width={w * 2.4} height={36} fill={palette.ink} /> : null;
    x += w * 2.4;
    return bar;
  });
  const barsW = x;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <path d={ticketPath} fill={palette.paperAlt} />
        <path d={bandPath} fill={palette.primary} />
        <rect x={TX + 20} y={TY + BAND_H + 16} width={TW - 40} height={PERF - TY - BAND_H - 32} fill="none" stroke={withAlpha(palette.primary, 0.45)} strokeWidth={1.5} strokeDasharray="2 5" />
        <circle cx={TX} cy={PERF} r={17} fill={palette.paper} />
        <circle cx={TX + TW} cy={PERF} r={17} fill={palette.paper} />
        <line x1={TX + 26} y1={PERF} x2={TX + TW - 26} y2={PERF} stroke={palette.primary} strokeWidth={2.5} strokeLinecap="round" strokeDasharray="1 8" />
      </Art>

      <div style={{ position: 'absolute', left: TX, top: TY, width: TW, height: TH, display: 'flex', flexDirection: 'column' }}>
        <div style={{ height: BAND_H, boxSizing: 'border-box', padding: `0 ${PAD}px`, display: 'flex', alignItems: 'center', gap: 20, flexShrink: 0 }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={80} />}
          <div style={{ flex: 1, minWidth: 0 }}>
            <UniName p={p} width={showLogo ? INNER_W - 100 : INNER_W} size={29} maxLines={2} cw={0.5} lh={1.45} color={palette.onPrimary} upper track="0.04em" />
          </div>
        </div>

        <div style={{ height: PERF - TY - BAND_H, boxSizing: 'border-box', padding: `34px ${PAD}px 30px`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-evenly', gap: 16, minHeight: 0 }}>
          <DocType
            p={p}
            align="center"
            size={19}
            track="0.14em"
            maxWidth={INNER_W - 30}
            weight={600}
            style={{ padding: '8px 22px', border: `3px double ${palette.primary}`, boxSizing: 'border-box' }}
          />
          <ProjectTitle p={p} width={INNER_W - 20} size={40} align="center" maxLines={4} maxHeight={230} cw={0.66} lh={1.45} weight={400} />
          <Course p={p} align="center" size={15} />
        </div>

        <div style={{ flex: 1, boxSizing: 'border-box', padding: `26px ${PAD}px 34px`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14, minHeight: 0 }}>
          <Parties p={p} gap={24} nameSize={15} rowSize={13} titleSize={12} columnStyle={(i) => ({ paddingLeft: i > 0 ? 24 : 0, borderLeft: i > 0 ? `2px dashed ${withAlpha(palette.primary, 0.45)}` : undefined })} />
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 20 }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <DateLine p={p} size={15} ruleWidth="100%" />
            </div>
            <svg aria-hidden="true" width={barsW} height={36} viewBox={`0 0 ${barsW} 36`} style={{ display: 'block', flexShrink: 0 }}>
              {bars}
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};
