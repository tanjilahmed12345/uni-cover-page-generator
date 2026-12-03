import React from 'react';
import type { LayoutProps } from '../types';
import { FieldList } from '../shared/fields';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { DateLine, DocLabel, ProjectTitle, UniName } from './parts';
import { LOGO_MAX, M, hw, lhFor, partyColumns } from './helpers';

const W = PAGE_W - M * 2;
const NUM_W = 104;

const tileLabel = (color: string): React.CSSProperties => ({
  display: 'block',
  fontSize: 11.5,
  fontWeight: 700,
  letterSpacing: '0.18em',
  textTransform: 'uppercase',
  color,
  marginBottom: 6,
});

/** Header on top, then a stacked grid of numbered tiles (01, 02, 03) for course, submitted by and submitted to. */
export const NumberedTiles: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo, data, fonts } = p;
  const { showLogo } = layoutBits(v, logo);
  const cols = partyColumns(p);
  const tiles: { key: string; node: React.ReactNode }[] = [];

  if (v.courseCode || v.courseTitle) {
    tiles.push({
      key: 'course',
      node: (
        <div style={{ display: 'grid', gridTemplateColumns: v.courseCode && v.courseTitle ? 'minmax(0, 0.8fr) minmax(0, 1.2fr)' : 'minmax(0, 1fr)', columnGap: 24 }}>
          {v.courseCode && (
            <div>
              <span style={tileLabel(palette.primary)}>Course Code</span>
              <span style={{ fontSize: 22, fontWeight: 800, color: palette.ink, overflowWrap: 'anywhere', lineHeight: 1.2 }}>{data.courseCode}</span>
            </div>
          )}
          {v.courseTitle && (
            <div>
              <span style={tileLabel(palette.primary)}>Course Title</span>
              <span style={{ fontSize: 16, fontWeight: 600, color: palette.ink, overflowWrap: 'anywhere', lineHeight: 1.3 }}>{data.courseTitle}</span>
            </div>
          )}
        </div>
      ),
    });
  }
  cols.forEach((c) => {
    const [first, ...rest] = c.items;
    tiles.push({
      key: c.key,
      node: (
        <div style={{ display: 'grid', gridTemplateColumns: first.isName && rest.length > 0 ? 'minmax(0, 1fr) minmax(0, 1fr)' : 'minmax(0, 1fr)', columnGap: 24 }}>
          <div>
            <span style={tileLabel(palette.primary)}>{c.title}</span>
            {first.isName && <span style={{ fontSize: 20, fontWeight: 800, color: palette.ink, overflowWrap: 'anywhere', lineHeight: 1.25 }}>{first.value}</span>}
          </div>
          <FieldList
            items={first.isName ? rest : c.items}
            gap={3}
            rowStyle={{ fontSize: 14.5, color: palette.muted, lineHeight: 1.35 }}
            labelStyle={{ color: palette.ink }}
          />
        </div>
      ),
    });
  });

  return (
    <div style={{ width: '100%', height: '100%', boxSizing: 'border-box', padding: M, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 22 }}>
      <header style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, width: '100%' }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={72} />}
          <UniName p={p} width={showLogo ? W - 90 : W} size={22} color={palette.ink} tracking="0.06em" maxLines={2} style={{ flex: 1, minWidth: 0 }} />
        </div>
        {v.documentType && <div style={{ width: '100%', height: 8, background: palette.primary }} />}
        <DocLabel p={p} size={20} color={palette.primary} tracking="0.12em" />
        <ProjectTitle p={p} width={W} size={46} maxHeight={240} maxLines={5} color={palette.ink} lineHeight={1.08} />
      </header>

      <section style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {tiles.map((t, i) => (
          <div key={t.key} style={{ display: 'flex', alignItems: 'stretch', background: palette.paperAlt }}>
            <div style={{ width: NUM_W, flexShrink: 0, background: i % 2 === 0 ? palette.primary : palette.accent, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontFamily: fonts.heading, fontWeight: hw(p), fontSize: 46, lineHeight: lhFor(p, 'heading', '01', 1), color: i % 2 === 0 ? palette.onPrimary : palette.ink }}>
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>
            <div style={{ flex: 1, minWidth: 0, padding: '16px 22px' }}>{t.node}</div>
          </div>
        ))}
        <DateLine p={p} ruleColor={palette.primary} style={{ marginTop: 8 }} />
      </section>
    </div>
  );
};
