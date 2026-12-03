import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { withAlpha } from '../shared/color';
import { Art, Course, DateLine, DiamondRule, DocType, LOGO_MAX, PartyRow, ProjectTitle, UniName, partyCols } from './parts';

const SIDE = 84;
const INNER_W = PAGE_W - SIDE * 2;

/** Symmetrical formal tiers: crest, title band, course, parties, date, each divided by a thin gold rule. Dark paper by default. */
export const BlackTie: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const cols = partyCols(p);
  const hasCourse = v.courseCode || v.courseTitle;

  const tiers: Array<{ key: string; node: React.ReactNode }> = [];
  if (v.universityName || v.documentType || showLogo) {
    tiers.push({
      key: 'head',
      node: (
        <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={LOGO_MAX - 20} />}
          <UniName p={p} width={INNER_W} size={36} maxLines={3} />
          <DocType p={p} maxWidth={INNER_W} />
        </header>
      ),
    });
  }
  if (v.projectTitle) {
    tiers.push({
      key: 'title',
      node: (
        <div style={{ boxSizing: 'border-box', width: '100%', padding: '34px 44px', background: palette.paperAlt, borderTop: `1px solid ${palette.accent}`, borderBottom: `1px solid ${palette.accent}` }}>
          <ProjectTitle p={p} width={INNER_W - 88} size={34} maxHeight={220} />
        </div>
      ),
    });
  }
  if (hasCourse) tiers.push({ key: 'course', node: <Course p={p} /> });
  if (cols.length > 0) tiers.push({ key: 'parties', node: <PartyRow p={p} align="center" divider={palette.accent} gap={26} style={{ width: '100%' }} block={{ nameSize: 18, rowSize: 14 }} /> });
  if (v.submissionDate) tiers.push({ key: 'date', node: <DateLine p={p} variant="stack" ruleWidth={240} /> });

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <rect x={28} y={28} width={PAGE_W - 56} height={PAGE_H - 56} fill="none" stroke={palette.accent} strokeWidth={1.4} />
        <rect x={37} y={37} width={PAGE_W - 74} height={PAGE_H - 74} fill="none" stroke={withAlpha(palette.accent, 0.5)} strokeWidth={0.7} />
        {[
          [28, 28],
          [PAGE_W - 28, 28],
          [28, PAGE_H - 28],
          [PAGE_W - 28, PAGE_H - 28],
        ].map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x - 5} y={y - 5} width={10} height={10} transform={`rotate(45 ${x} ${y})`} fill={palette.paper} stroke={palette.accent} strokeWidth={1.4} />
        ))}
      </Art>

      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          padding: `88px ${SIDE}px 80px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        {tiers.map((t, i) => (
          <React.Fragment key={t.key}>
            {i > 0 && <DiamondRule color={palette.accent} width={INNER_W} />}
            {t.node}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
