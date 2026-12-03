import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { mix, withAlpha } from '../shared/color';
import { Course, DateLine, DocType, LOGO_MAX, PartyBlock, ProjectTitle, UniName, partyCols, r1, rng } from './parts';

const PANEL_H = 420;
const SIDE = 72;
const BODY_W = PAGE_W - SIDE * 2;

/** One marble vein: a meandering, slightly diagonal curve across the panel (quadratic through midpoints). */
function vein(seed: number, y0: number, slope: number): string {
  const rand = rng(seed);
  const step = 46;
  const pts: Array<[number, number]> = [];
  let drift = 0;
  for (let i = 0, x = -40; x <= PAGE_W + 60; i += 1, x += step) {
    drift += (rand() - 0.5) * 34;
    drift *= 0.82;
    pts.push([x, y0 + slope * (x + 40) + drift]);
  }
  let d = `M${r1(pts[0][0])} ${r1(pts[0][1])}`;
  for (let i = 1; i < pts.length - 1; i += 1) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2;
    const my = (pts[i][1] + pts[i + 1][1]) / 2;
    d += ` Q${r1(pts[i][0])} ${r1(pts[i][1])} ${r1(mx)} ${r1(my)}`;
  }
  return d;
}

const VEINS: Array<{ seed: number; y: number; slope: number; w: number; o: number }> = [
  { seed: 3, y: 40, slope: 0.34, w: 2.2, o: 0.5 },
  { seed: 8, y: 150, slope: 0.12, w: 1.1, o: 0.45 },
  { seed: 13, y: -60, slope: 0.46, w: 1.6, o: 0.4 },
  { seed: 21, y: 300, slope: -0.18, w: 1.4, o: 0.42 },
  { seed: 34, y: 220, slope: 0.22, w: 0.7, o: 0.55 },
  { seed: 55, y: 90, slope: 0.28, w: 0.6, o: 0.5 },
  { seed: 89, y: 380, slope: -0.32, w: 1.8, o: 0.35 },
  { seed: 144, y: 20, slope: 0.08, w: 0.6, o: 0.45 },
];

/** Soft marble slab with veins drawn as thin SVG strokes plus a single gold seam. */
const Marble: React.FC<{ p: LayoutProps }> = ({ p }) => {
  const { palette } = p;
  const tone = mix(palette.paperAlt, palette.primary, 0.32);
  return (
    <svg aria-hidden="true" data-allow-overflow width={PAGE_W} height={PANEL_H} viewBox={`0 0 ${PAGE_W} ${PANEL_H}`} style={{ position: 'absolute', left: 0, top: 0, display: 'block' }}>
      <rect width={PAGE_W} height={PANEL_H} fill={palette.paperAlt} />
      <ellipse cx={560} cy={120} rx={300} ry={160} fill={mix(palette.paperAlt, palette.paper, 0.55)} />
      {VEINS.map((s) => (
        <path key={s.seed} d={vein(s.seed, s.y, s.slope)} fill="none" stroke={withAlpha(tone, s.o)} strokeWidth={s.w} strokeLinecap="round" />
      ))}
      <path d={vein(233, 170, 0.2)} fill="none" stroke={withAlpha(palette.accent, 0.85)} strokeWidth={1.3} strokeLinecap="round" />
    </svg>
  );
};

/** Marble header panel (with a plate for the university) over a left-aligned body whose parties sit in a table. */
export const MarbleVein: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const cols = partyCols(p);
  const plateOn = v.universityName || v.documentType || showLogo;
  const plateW = 520 - 88;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ position: 'relative', height: PANEL_H, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <Marble p={p} />
        {plateOn && (
          <div
            style={{
              position: 'relative',
              width: 520,
              boxSizing: 'border-box',
              padding: '30px 44px',
              background: palette.paper,
              boxShadow: `inset 0 0 0 5px ${palette.paper}, inset 0 0 0 6px ${palette.accent}, 0 6px 22px ${withAlpha(palette.ink, 0.14)}`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 12,
            }}
          >
            {showLogo && <Logo logo={logo} visible={v.logo} maxSize={LOGO_MAX - 20} />}
            <UniName p={p} width={plateW} size={30} maxLines={3} />
            <DocType p={p} maxWidth={plateW} size={13} />
          </div>
        )}
      </div>
      <div aria-hidden="true" style={{ height: 3, background: palette.accent, flexShrink: 0 }} />
      <div aria-hidden="true" style={{ height: 1, background: palette.accent, marginTop: 4, flexShrink: 0 }} />

      <div
        style={{
          flex: 1,
          minHeight: 0,
          boxSizing: 'border-box',
          padding: `44px ${SIDE}px 56px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'stretch',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <ProjectTitle p={p} width={BODY_W} size={35} align="left" maxHeight={200} />
          <Course p={p} align="left" />
        </div>

        {cols.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {cols.map((c, i) => (
              <div
                key={c.title}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '150px minmax(0, 1fr)',
                  gap: 20,
                  padding: '14px 0',
                  borderTop: `1px solid ${palette.accent}`,
                  borderBottom: i === cols.length - 1 ? `1px solid ${palette.accent}` : undefined,
                }}
              >
                <h4 style={{ margin: 0, paddingTop: 4, fontFamily: p.fonts.heading, fontSize: 12, fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: palette.secondary }}>{c.title}</h4>
                <PartyBlock p={p} col={c} noTitle nameSize={19} rowSize={14} />
              </div>
            ))}
          </div>
        )}

        <DateLine p={p} align="right" ruleWidth={280} />
      </div>
    </div>
  );
};
