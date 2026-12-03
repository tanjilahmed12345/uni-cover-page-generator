import React from 'react';
import type { LayoutProps } from '../types';
import { FieldList } from '../shared/fields';
import { Logo } from '../shared/Logo';
import { PAGE_H, layoutBits } from '../shared/page';
import { Art, Course, DateLine, DocType, ProjectTitle, UniName } from './parts';
import { withAlpha } from '../shared/color';
import { LOGO_MAX, hw, partyColumns } from './util';
import { diamond } from './geo';

const BAND = 150;
const LEFT = 206;
const RIGHT = 64;
const COL_W = 794 - LEFT - RIGHT;

/** Woven lozenge lattice, the way a jamdani sari carries its jaal. */
const Lattice: React.FC<{ line: string; small: string; big: string }> = ({ line, small, big }) => {
  const cell = 50;
  const lines: React.ReactNode[] = [];
  for (let k = -24; k <= 8; k += 1) {
    lines.push(<line key={`a${k}`} x1={k * cell} y1={0} x2={k * cell + PAGE_H} y2={PAGE_H} stroke={line} strokeWidth={1.2} />);
    lines.push(<line key={`b${k}`} x1={k * cell + PAGE_H} y1={0} x2={k * cell} y2={PAGE_H} stroke={line} strokeWidth={1.2} />);
  }
  const marks: React.ReactNode[] = [];
  for (let r = 0; r < 23; r += 1) {
    for (let c = 0; c < 4; c += 1) {
      const x = c * cell + (r % 2 === 0 ? 25 : 0);
      const y = r * cell + 25;
      if (x > BAND) continue;
      marks.push(<path key={`m${r}-${c}`} d={diamond(x, y, r % 2 === 0 ? 20 : 12, r % 2 === 0 ? 20 : 12)} fill={r % 2 === 0 ? big : small} />);
    }
  }
  return (
    <g clipPath="url(#heritage-jamdani-clip)">
      {lines}
      {marks}
    </g>
  );
};

/** A woven jamdani band down the left edge; left-aligned text with the parties set in a ruled table. */
export const Jamdani: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo, fonts } = p;
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const columns = partyColumns(p);
  const hasMain = v.projectTitle || hasCourse;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <defs>
          <clipPath id="heritage-jamdani-clip">
            <rect x={0} y={0} width={BAND} height={PAGE_H} />
          </clipPath>
        </defs>
        <rect x={0} y={0} width={BAND} height={PAGE_H} fill={palette.primary} />
        <Lattice line={withAlpha(palette.onPrimary, 0.28)} small={palette.onPrimary} big={palette.accent} />
        <rect x={BAND} y={0} width={5} height={PAGE_H} fill={palette.accent} />
        <rect x={BAND + 12} y={0} width={1.5} height={PAGE_H} fill={palette.primary} />
      </Art>

      {showLogo && (
        <div
          style={{
            position: 'absolute',
            left: 15,
            top: 56,
            width: 120,
            height: 120,
            borderRadius: 8,
            background: palette.paper,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: `0 0 0 3px ${palette.accent}`,
          }}
        >
          <Logo logo={logo} visible={v.logo} maxSize={Math.min(LOGO_MAX, 100)} />
        </div>
      )}

      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          padding: `64px ${RIGHT}px 60px ${LEFT}px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          textAlign: 'left',
        }}
      >
        <header style={{ display: 'flex', flexDirection: 'column', gap: 14, width: COL_W }}>
          <UniName p={p} width={COL_W} size={33} align="left" />
          <DocType p={p} align="left" maxWidth={COL_W} style={{ paddingLeft: 14, borderLeft: `5px solid ${palette.accent}` }} />
        </header>

        <main style={{ display: 'flex', flexDirection: 'column', gap: 14, width: COL_W, minHeight: 0 }}>
          {hasMain && <div style={{ width: 64, height: 5, background: palette.primary }} />}
          <ProjectTitle p={p} width={COL_W} size={30} align="left" maxHeight={200} />
          <Course p={p} align="left" />
        </main>

        <footer style={{ width: COL_W, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {columns.length > 0 && (
            <div style={{ borderTop: `2px solid ${palette.primary}`, borderBottom: `1px solid ${palette.primary}` }}>
              {columns.map((col, i) => (
                <div key={col.title} style={{ display: 'grid', gridTemplateColumns: '116px minmax(0, 1fr)', columnGap: 16, padding: '11px 0', borderTop: i > 0 ? `1px solid ${palette.accent}` : undefined }}>
                  <h4
                    style={{
                      margin: 0,
                      fontFamily: fonts.heading,
                      fontWeight: hw(fonts),
                      fontSize: 13,
                      lineHeight: 1.5,
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: palette.primary,
                    }}
                  >
                    {col.title}
                  </h4>
                  <FieldList
                    items={col.items}
                    gap={3}
                    nameStyle={{ fontSize: 16.5, fontWeight: 700, color: palette.ink, lineHeight: 1.35 }}
                    rowStyle={{ fontSize: 13.5, color: palette.muted, lineHeight: 1.4 }}
                    labelStyle={{ color: palette.ink }}
                  />
                </div>
              ))}
            </div>
          )}
          <DateLine p={p} align="left" ruleWidth={300} />
        </footer>
      </div>
    </div>
  );
};
