import React from 'react';
import type { LayoutProps, Palette } from '../types';
import { Logo } from '../shared/Logo';
import { layoutBits } from '../shared/page';
import { withAlpha } from '../shared/color';
import { FieldList } from '../shared/fields';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';
import { Course, DateLine, DocType, LOGO_MAX, ProjectTitle, UniName } from './parts';

const SIDE = 48;
const W = 698;
const TILE = 36;
const STEP = 39;

/** [atomic number, symbol, group column 1-18, kind]. Periods 1 to 3 of the table, which is a correct, well-known fragment. */
type Kind = 'nonmetal' | 'alkali' | 'earth' | 'metalloid' | 'halogen' | 'noble' | 'metal';
const ELEMENTS: Array<[number, string, number, Kind]> = [
  [1, 'H', 1, 'nonmetal'], [2, 'He', 18, 'noble'],
  [3, 'Li', 1, 'alkali'], [4, 'Be', 2, 'earth'], [5, 'B', 13, 'metalloid'], [6, 'C', 14, 'nonmetal'],
  [7, 'N', 15, 'nonmetal'], [8, 'O', 16, 'nonmetal'], [9, 'F', 17, 'halogen'], [10, 'Ne', 18, 'noble'],
  [11, 'Na', 1, 'alkali'], [12, 'Mg', 2, 'earth'], [13, 'Al', 13, 'metal'], [14, 'Si', 14, 'metalloid'],
  [15, 'P', 15, 'nonmetal'], [16, 'S', 16, 'nonmetal'], [17, 'Cl', 17, 'halogen'], [18, 'Ar', 18, 'noble'],
];
const ROW_OF = (n: number) => (n <= 2 ? 0 : n <= 10 ? 1 : 2);

function tileColors(kind: Kind, pal: Palette) {
  switch (kind) {
    case 'nonmetal':
      return { fill: pal.primary, stroke: pal.primary, text: pal.onPrimary };
    case 'alkali':
      return { fill: withAlpha(pal.accent, 0.45), stroke: pal.accent, text: pal.ink };
    case 'earth':
      return { fill: withAlpha(pal.accent, 0.2), stroke: pal.accent, text: pal.ink };
    case 'halogen':
      return { fill: withAlpha(pal.secondary, 0.4), stroke: pal.secondary, text: pal.ink };
    case 'noble':
      return { fill: withAlpha(pal.secondary, 0.18), stroke: pal.secondary, text: pal.ink };
    case 'metalloid':
      return { fill: pal.paperAlt, stroke: pal.primary, text: pal.ink };
    default:
      return { fill: pal.paper, stroke: pal.primary, text: pal.ink };
  }
}

/** Three rows of element tiles (H to Ar). Pure ornament, no user text over it. */
const TileBand: React.FC<{ palette: Palette; font: string }> = ({ palette, font }) => (
  <svg aria-hidden="true" width={W} height={STEP * 3 - 3} viewBox={`0 0 ${W} ${STEP * 3 - 3}`} style={{ display: 'block', flexShrink: 0 }}>
    {ELEMENTS.map(([n, sym, col, kind]) => {
      const c = tileColors(kind, palette);
      const x = (col - 1) * STEP;
      const y = ROW_OF(n) * STEP;
      return (
        <g key={n}>
          <rect x={x + 0.75} y={y + 0.75} width={TILE - 1.5} height={TILE - 1.5} rx={2} fill={c.fill} stroke={c.stroke} strokeWidth={1.5} />
          <text x={x + 4} y={y + 11} fontSize={8.5} fontFamily={font} fill={c.text} opacity={0.85}>{n}</text>
          <text x={x + TILE / 2} y={y + 29} fontSize={17} fontWeight={700} fontFamily={font} textAnchor="middle" fill={c.text}>{sym}</text>
        </g>
      );
    })}
    {/* The gap in periods 2 and 3 where the transition metals sit, marked with a dotted bracket. */}
    <path d={`M${2 * STEP + 2} ${STEP + 6} H${12 * STEP - 4} M${2 * STEP + 2} ${2 * STEP + 6} H${12 * STEP - 4}`} stroke={palette.secondary} strokeWidth={1.4} strokeDasharray="2 5" strokeLinecap="round" fill="none" opacity={0.7} />
  </svg>
);

interface CardProps {
  title: string;
  items: ReturnType<typeof buildSubmittedBy>;
  p: LayoutProps;
}

/** Party card styled like an element tile: a solid label bar, then the details. */
const Card: React.FC<CardProps> = ({ title, items, p }) => {
  const { palette, fonts } = p;
  return (
    <div style={{ flex: 1, minWidth: 0, border: `2px solid ${palette.primary}`, background: palette.paper, display: 'flex', flexDirection: 'column' }}>
      <h4
        style={{
          margin: 0,
          padding: '6px 16px',
          background: palette.primary,
          color: palette.onPrimary,
          fontFamily: fonts.heading,
          fontSize: 13,
          fontWeight: 700,
          lineHeight: 1.4,
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
        }}
      >
        {title}
      </h4>
      <div style={{ padding: '12px 16px 14px' }}>
        <FieldList
          items={items}
          gap={4}
          nameStyle={{ fontSize: 18, fontWeight: 700, color: palette.ink, lineHeight: 1.35 }}
          rowStyle={{ fontSize: 14, color: palette.muted, lineHeight: 1.4 }}
          labelStyle={{ color: palette.ink }}
        />
      </div>
    </div>
  );
};

/** Element-tile cover: a strip of periodic-table tiles, then the title inside one big tile and the parties in two smaller ones. */
export const Periodic: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, fonts, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const by = buildSubmittedBy(p.data, v);
  const to = buildSubmittedTo(p.data, v);
  const hasTile = v.projectTitle || v.courseCode || v.courseTitle;
  const nameW = W - (showLogo ? LOGO_MAX + 22 : 0) - 4;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', boxSizing: 'border-box', padding: `${SIDE}px ${SIDE}px 52px`, display: 'flex', flexDirection: 'column', gap: 26 }}>
      <TileBand palette={palette} font={fonts.heading} />

      {(showLogo || v.universityName || v.documentType) && (
        <header style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={LOGO_MAX} />}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 12, minWidth: 0, flex: 1 }}>
            <UniName p={p} width={nameW} size={34} align="left" maxLines={3} />
            <DocType p={p} variant="tag" align="left" maxWidth={nameW} />
          </div>
        </header>
      )}

      {hasTile && (
        <main
          style={{
            flex: 1,
            minHeight: 0,
            border: `3px solid ${palette.primary}`,
            background: palette.paperAlt,
            padding: '26px 32px 28px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 20,
            position: 'relative',
          }}
        >
          <ProjectTitle p={p} width={W - 70} size={42} align="left" maxLines={6} maxHeight={300} />
          {(v.courseCode || v.courseTitle) && (
            <Course p={p} align="left" size={16} style={{ paddingTop: 16, borderTop: `2px solid ${palette.accent}` }} />
          )}
        </main>
      )}

      {(by.length > 0 || to.length > 0) && (
        <section style={{ display: 'flex', gap: 18, alignItems: 'stretch' }}>
          {by.length > 0 && <Card title="Submitted By" items={by} p={p} />}
          {to.length > 0 && <Card title="Submitted To" items={to} p={p} />}
        </section>
      )}

      {v.submissionDate && (
        <footer style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <DateLine p={p} align="right" ruleWidth={W} />
        </footer>
      )}
    </div>
  );
};
