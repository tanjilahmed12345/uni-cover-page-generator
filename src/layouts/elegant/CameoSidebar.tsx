import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { layoutBits } from '../shared/page';
import { withAlpha } from '../shared/color';
import { Course, DateLine, DiamondRule, DocType, PartyBlock, ProjectTitle, UniName, partyCols, r1 } from './parts';

const SIDEBAR = 290;
const SIDEBAR_PAD = 48;
const SIDEBAR_TEXT = SIDEBAR - SIDEBAR_PAD * 2;
const MAIN_L = 56;
const MAIN_R = 64;
const MAIN_W = 794 - SIDEBAR - MAIN_L - MAIN_R;

const CAMEO_W = 176;
const CAMEO_H = 216;

/** Eight-petal rosette shown inside the cameo when there is no logo. */
const Rosette: React.FC<{ color: string; cx: number; cy: number }> = ({ color, cx, cy }) => (
  <g fill="none" stroke={color} strokeWidth={1.2}>
    {Array.from({ length: 8 }, (_, i) => (
      <ellipse key={i} cx={cx} cy={r1(cy - 20)} rx={7} ry={19} transform={`rotate(${i * 45} ${cx} ${cy})`} />
    ))}
    <circle cx={cx} cy={cy} r={5} fill={color} stroke="none" />
  </g>
);

/** Oval cameo frame: beaded ring, fine rings, and a paper-coloured inner oval that holds the logo. */
const Cameo: React.FC<{ p: LayoutProps; showLogo: boolean }> = ({ p, showLogo }) => {
  const { palette, visibility: v, logo } = p;
  const cx = CAMEO_W / 2;
  const cy = CAMEO_H / 2;
  return (
    <div style={{ position: 'relative', width: CAMEO_W, height: CAMEO_H, flexShrink: 0 }}>
      <svg aria-hidden="true" width={CAMEO_W} height={CAMEO_H} viewBox={`0 0 ${CAMEO_W} ${CAMEO_H}`} style={{ position: 'absolute', left: 0, top: 0, display: 'block' }}>
        <ellipse cx={cx} cy={cy} rx={cx - 2} ry={cy - 2} fill="none" stroke={palette.accent} strokeWidth={1.4} />
        <ellipse cx={cx} cy={cy} rx={cx - 10} ry={cy - 10} fill="none" stroke={palette.accent} strokeWidth={3} strokeLinecap="round" strokeDasharray="0.1 7" />
        <ellipse cx={cx} cy={cy} rx={cx - 18} ry={cy - 18} fill="none" stroke={palette.accent} strokeWidth={1.4} />
        <ellipse cx={cx} cy={cy} rx={cx - 24} ry={cy - 24} fill={palette.paper} stroke={withAlpha(palette.primary, 0.5)} strokeWidth={0.8} />
        {!showLogo && <Rosette color={palette.accent} cx={cx} cy={cy} />}
      </svg>
      {showLogo && (
        <div style={{ position: 'absolute', left: 36, right: 36, top: 36, bottom: 36, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Logo logo={logo} visible={v.logo} maxSize={92} />
        </div>
      )}
    </div>
  );
};

/** Cameo oval medallion holding the logo, on a tinted left sidebar; the document text sits on the right. */
export const CameoSidebar: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const cols = partyCols(p);
  const hasCourse = v.courseCode || v.courseTitle;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex' }}>
      <aside
        style={{
          position: 'relative',
          width: SIDEBAR,
          flexShrink: 0,
          boxSizing: 'border-box',
          padding: `0 ${SIDEBAR_PAD}px`,
          background: palette.paperAlt,
          borderRight: `1px solid ${palette.accent}`,
          boxShadow: `inset -8px 0 0 ${palette.paperAlt}, inset -9px 0 0 ${withAlpha(palette.accent, 0.5)}`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 28,
        }}
      >
        <Cameo p={p} showLogo={showLogo} />
        <UniName p={p} width={SIDEBAR_TEXT} size={24} maxLines={6} />
      </aside>

      <section
        style={{
          flex: 1,
          minWidth: 0,
          boxSizing: 'border-box',
          padding: `88px ${MAIN_R}px 72px ${MAIN_L}px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'stretch',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'flex-start' }}>
          <DocType p={p} align="left" maxWidth={MAIN_W} />
          {v.documentType && <DiamondRule color={palette.accent} width={120} align="left" />}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, minHeight: 0 }}>
          <ProjectTitle p={p} width={MAIN_W} size={32} align="left" maxHeight={260} />
          <Course p={p} align="left" size={15} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          {cols.map((c) => (
            <PartyBlock key={c.title} p={p} col={c} nameSize={17} rowSize={14} style={{ paddingLeft: 16, borderLeft: `2px solid ${palette.accent}` }} />
          ))}
          <DateLine p={p} align="left" ruleWidth={MAIN_W} />
        </div>
      </section>
    </div>
  );
};
