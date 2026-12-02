import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { mix, withAlpha } from '../shared/color';
import { Art, Course, DateLine, DocType, LOGO_MAX, Parties, ProjectTitle, UniName } from './parts';
import { r1, ridgePath, type Pt } from './geo';

const SIDE = 72;
const CONTENT_W = PAGE_W - SIDE * 2;
const BASE = 1123;

const BACK: Pt[] = [[0, 884], [70, 838], [150, 870], [250, 798], [330, 848], [420, 814], [500, 860], [600, 790], [690, 842], [794, 808]];
const MID: Pt[] = [[0, 936], [100, 892], [190, 928], [300, 880], [400, 934], [520, 886], [640, 938], [740, 898], [794, 924]];
const FRONT: Pt[] = [[0, 1004], [90, 970], [180, 1004], [300, 964], [420, 1010], [540, 972], [660, 1006], [794, 966]];

/** Snow cap on a peak: from the apex down `h` px, with a jagged lower edge. */
function capPath(peak: Pt, left: Pt, right: Pt, h: number): string {
  const lx = peak[0] - ((peak[0] - left[0]) * h) / (left[1] - peak[1]);
  const rx = peak[0] + ((right[0] - peak[0]) * h) / (right[1] - peak[1]);
  const y = peak[1] + h;
  const mid = (lx + rx) / 2;
  return `M${peak[0]} ${peak[1]} L${r1(lx)} ${r1(y)} L${r1(lx + (mid - lx) * 0.5)} ${r1(y - h * 0.28)} L${r1(mid)} ${r1(y + h * 0.12)} L${r1(mid + (rx - mid) * 0.5)} ${r1(y - h * 0.3)} L${r1(rx)} ${r1(y)} Z`;
}

/** y on the polyline `pts` at x. */
function ridgeY(pts: Pt[], x: number): number {
  for (let i = 0; i < pts.length - 1; i += 1) {
    const [x0, y0] = pts[i];
    const [x1, y1] = pts[i + 1];
    if (x >= x0 && x <= x1) return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
  }
  return pts[pts.length - 1][1];
}

/** Pine tree silhouette standing on (x, y). */
const pine = (x: number, y: number, h: number): string =>
  `M${x} ${y} L${r1(x - h * 0.2)} ${r1(y)} L${r1(x - h * 0.02)} ${r1(y - h * 0.4)} L${r1(x - h * 0.16)} ${r1(y - h * 0.4)} L${x} ${r1(y - h)} L${r1(x + h * 0.16)} ${r1(y - h * 0.4)} L${r1(x + h * 0.02)} ${r1(y - h * 0.4)} L${r1(x + h * 0.2)} ${r1(y)} Z`;

/** Layered mountain silhouettes along the bottom edge, with a low sun, snow caps and a pine line. */
export const Mountain: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const dark = palette.isDark;
  const far = mix(palette.paper, palette.secondary, dark ? 0.3 : 0.28);
  const near = mix(palette.paper, palette.secondary, dark ? 0.5 : 0.55);
  const front = dark ? mix(palette.secondary, palette.paper, 0.4) : palette.primary;
  const pines = dark ? mix(palette.secondary, palette.paper, 0.62) : mix(palette.primary, '#000000', 0.25);
  const snow = dark ? mix(palette.paper, palette.primary, 0.85) : mix(palette.paper, '#ffffff', 0.7);
  const trees: string[] = [];
  for (let x = 6; x < PAGE_W; x += 23 + ((x * 7) % 9)) {
    trees.push(pine(x, ridgeY(FRONT, x) + 4, 24 + ((x * 13) % 17)));
  }

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <circle cx={622} cy={826} r={92} fill={withAlpha(palette.accent, 0.12)} />
        <circle cx={622} cy={826} r={74} fill={withAlpha(palette.accent, 0.22)} />
        <circle cx={622} cy={826} r={56} fill={palette.accent} />
        <path d={ridgePath(BACK, BASE)} fill={far} />
        <path d={capPath(BACK[3], BACK[2], BACK[4], 34)} fill={snow} />
        <path d={capPath(BACK[7], BACK[6], BACK[8], 36)} fill={snow} />
        <path d={capPath(BACK[5], BACK[4], BACK[6], 22)} fill={snow} />
        <path d={ridgePath(MID, BASE)} fill={near} />
        <path d={ridgePath(FRONT, BASE)} fill={front} />
        <path d={trees.join(' ')} fill={pines} />
        <rect x={0} y={1040} width={PAGE_W} height={83} fill={front} />
        <g fill="none" stroke={palette.muted} strokeWidth={2} strokeLinecap="round">
          <path d="M520 770 q7 -9 14 0 q7 -9 14 0" />
          <path d="M556 748 q5 -7 10 0 q5 -7 10 0" />
          <path d="M500 744 q4 -6 8 0 q4 -6 8 0" />
        </g>
      </Art>

      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          padding: `50px ${SIDE}px 392px`,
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
          <DocType p={p} variant="rules" maxWidth={CONTENT_W - 120} style={{ minWidth: 220 }} />
        </header>

        <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, width: '100%', minHeight: 0 }}>
          <ProjectTitle p={p} width={CONTENT_W} size={31} maxHeight={170} />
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
