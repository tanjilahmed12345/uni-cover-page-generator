import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { withAlpha } from '../shared/color';
import { Art, DateLine, DocType, LOGO_MAX, PartyCol, ProjectTitle, UniName, hasParty } from './parts';

const PAD = 56;
const W = PAGE_W - PAD * 2;

const Chip: React.FC<{ p: LayoutProps; dot: string; label: string; value: string }> = ({ p, dot, label, value }) => (
  <div style={{ display: 'inline-flex', alignItems: 'baseline', gap: 8, maxWidth: '100%', boxSizing: 'border-box', padding: '7px 14px', borderRadius: 14, border: `1.5px solid ${withAlpha(p.palette.ink, 0.28)}`, lineHeight: 1.4 }}>
    <span aria-hidden="true" style={{ width: 9, height: 9, borderRadius: 5, background: dot, flexShrink: 0, alignSelf: 'center' }} />
    <span style={{ fontSize: 12.5, fontWeight: 700, color: p.palette.muted, letterSpacing: '0.08em', textTransform: 'uppercase', flexShrink: 0 }}>{label}</span>
    <span style={{ fontSize: 14.5, fontWeight: 600, color: p.palette.ink, overflowWrap: 'anywhere', minWidth: 0 }}>{value}</span>
  </div>
);

/** Project charter: segmented status bar on top, title with a row of status chips, two summary cards and a closing date line. */
export const CharterStatus: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo, data } = p;
  const { showLogo } = layoutBits(v, logo);
  const hasHead = v.universityName || showLogo;
  const hasChips = v.documentType || v.courseCode || v.courseTitle;
  const cards = (['by', 'to'] as const).filter((w) => hasParty(p, w));
  const dots = [palette.primary, palette.secondary, palette.accent];

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', boxSizing: 'border-box', padding: `52px ${PAD}px 52px`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <Art>
        {[0.34, 0.22, 0.14, 0.12, 0.18].map((f, i, all) => {
          const gap = 4;
          const total = PAGE_W - gap * (all.length - 1);
          const x = all.slice(0, i).reduce((s, g) => s + g * total + gap, 0);
          return <rect key={i} x={x} y={0} width={f * total} height={10} fill={[palette.primary, palette.secondary, palette.accent, palette.paperAlt, palette.paperAlt][i]} />;
        })}
      </Art>

      <header style={{ display: 'flex', flexDirection: 'column', gap: 16, flexShrink: 0 }}>
        {hasHead && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <UniName p={p} width={W - 120} size={24} />
            </div>
            {showLogo && <Logo logo={logo} visible={v.logo} maxSize={LOGO_MAX - 10} />}
          </div>
        )}
        {hasHead && <div style={{ height: 1.5, background: withAlpha(palette.ink, 0.25) }} />}
      </header>

      <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 22, minHeight: 0 }}>
        <ProjectTitle p={p} width={W} size={42} maxLines={6} maxHeight={260} color={palette.ink} />
        {hasChips && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, maxWidth: '100%' }}>
            <DocType p={p} variant="chip" size={12.5} tracking="0.12em" style={{ alignSelf: 'center', maxWidth: '100%' }} />
            {v.courseCode && <Chip p={p} dot={dots[0]} label="Code" value={data.courseCode} />}
            {v.courseTitle && <Chip p={p} dot={dots[1]} label="Course" value={data.courseTitle} />}
          </div>
        )}
      </main>

      <footer style={{ display: 'flex', flexDirection: 'column', gap: 22, flexShrink: 0 }}>
        {cards.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cards.length}, minmax(0, 1fr))`, gap: 20 }}>
            {cards.map((who, i) => (
              <div key={who} style={{ position: 'relative', minWidth: 0, padding: '18px 20px 20px', background: palette.paperAlt, borderTop: `5px solid ${i === 0 && who === 'by' ? palette.primary : palette.secondary}` }}>
                <span aria-hidden="true" style={{ position: 'absolute', top: 18, right: 18, width: 10, height: 10, borderRadius: 5, background: who === 'by' ? palette.primary : palette.accent }} />
                <PartyCol p={p} who={who} nameSize={17} rowSize={13.5} nameColor={palette.ink} rowColor={palette.ink} style={{ paddingRight: 16 }} />
              </div>
            ))}
          </div>
        )}
        <DateLine p={p} ruleWidth={W} />
      </footer>
    </div>
  );
};
