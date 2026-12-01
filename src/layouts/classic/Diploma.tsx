import React from 'react';
import type { LayoutProps, Palette } from '../types';
import { Logo } from '../shared/Logo';
import { DateLine, DocType, PartyLines, ProjectTitle, UniName } from './parts';
import { courseRows, labelStyle, partyBy, partyTo } from './helpers';
import { DiamondRule } from '../shared/decor';
import { PAGE_H, PAGE_W } from '../shared/page';
import { starPath } from '../shared/shapes';

const SIDE = 112;
const WIDTH = PAGE_W - SIDE * 2;
const OUT = 22; // outer rule inset
const BAND_IN = 26;
const BAND_OUT = 46;
const TILE_W = (PAGE_W - BAND_IN * 2) / 38;
const TILE_H = (PAGE_H - BAND_IN * 2) / 55;

/** Certificate border: outer rule, a repeating diamond-lattice band, then two inner rules. */
const BorderArt: React.FC<{ palette: Palette }> = ({ palette }) => {
  const rect = (inset: number) => `M${inset} ${inset} H${PAGE_W - inset} V${PAGE_H - inset} H${inset} Z`;
  return (
    <svg aria-hidden="true" width={PAGE_W} height={PAGE_H} viewBox={`0 0 ${PAGE_W} ${PAGE_H}`} style={{ position: 'absolute', top: 0, left: 0 }}>
      <defs>
        <pattern id="classic-diploma-band" x={BAND_IN} y={BAND_IN} width={TILE_W} height={TILE_H} patternUnits="userSpaceOnUse">
          <rect width={TILE_W} height={TILE_H} fill={palette.paper} />
          <path
            d={`M${TILE_W / 2} 1.5 L${TILE_W - 1.5} ${TILE_H / 2} L${TILE_W / 2} ${TILE_H - 1.5} L1.5 ${TILE_H / 2} Z`}
            fill="none"
            stroke={palette.primary}
            strokeWidth={1.1}
          />
          <circle cx={TILE_W / 2} cy={TILE_H / 2} r={2.6} fill={palette.accent} />
          <circle cx={0} cy={0} r={1.5} fill={palette.accent} />
          <circle cx={TILE_W} cy={0} r={1.5} fill={palette.accent} />
          <circle cx={0} cy={TILE_H} r={1.5} fill={palette.accent} />
          <circle cx={TILE_W} cy={TILE_H} r={1.5} fill={palette.accent} />
        </pattern>
      </defs>
      <path d={rect(OUT)} fill="none" stroke={palette.primary} strokeWidth={3} />
      <path d={`${rect(BAND_IN)} ${rect(BAND_OUT)}`} fillRule="evenodd" fill="url(#classic-diploma-band)" />
      <path d={rect(BAND_IN)} fill="none" stroke={palette.accent} strokeWidth={1} />
      <path d={rect(BAND_OUT)} fill="none" stroke={palette.accent} strokeWidth={1} />
      <path d={rect(BAND_OUT + 5)} fill="none" stroke={palette.primary} strokeWidth={1.6} />
    </svg>
  );
};

/** Scalloped rosette with two ribbon tails, in the style of a certificate seal. */
const Rosette: React.FC<{ palette: Palette }> = ({ palette }) => {
  const size = 96;
  const c = size / 2;
  const petals = Array.from({ length: 18 }, (_, i) => {
    const a = (Math.PI * 2 * i) / 18;
    return { x: c + 37 * Math.cos(a), y: c - 4 + 37 * Math.sin(a) };
  });
  return (
    <svg aria-hidden="true" width={size} height={size + 22} viewBox={`0 0 ${size} ${size + 22}`} style={{ display: 'block', flexShrink: 0 }}>
      <path d={`M${c - 22} ${c + 24} L${c - 30} ${size + 20} L${c - 17} ${size + 12} L${c - 8} ${size + 22} L${c - 4} ${c + 30} Z`} fill={palette.secondary} />
      <path d={`M${c + 22} ${c + 24} L${c + 30} ${size + 20} L${c + 17} ${size + 12} L${c + 8} ${size + 22} L${c + 4} ${c + 30} Z`} fill={palette.secondary} />
      {petals.map((pt) => (
        <circle key={`${pt.x}-${pt.y}`} cx={pt.x} cy={pt.y} r={8} fill={palette.accent} />
      ))}
      <circle cx={c} cy={c - 4} r={36} fill={palette.accent} stroke={palette.primary} strokeWidth={1.2} />
      <circle cx={c} cy={c - 4} r={28} fill="none" stroke={palette.paper} strokeWidth={1.2} />
      <circle cx={c} cy={c - 4} r={24} fill={palette.primary} />
      <path d={starPath(c, c - 4, 15, 6.5)} fill={palette.accent} />
    </svg>
  );
};

/** Diploma: ornate lattice border, script document type, everything centred, signature-style foot. */
export const Diploma: React.FC<LayoutProps> = (p) => {
  const { data, visibility: v, palette, fonts, logo } = p;
  const course = courseRows(p);
  const by = partyBy(p);
  const to = partyTo(p);
  const hasDate = v.submissionDate && data.submissionDate.trim() !== '';
  const hasTitle = v.projectTitle && data.projectTitle.trim() !== '';
  const parties = [
    { title: 'Submitted by', items: by },
    { title: 'Submitted to', items: to },
  ].filter((x) => x.items.length > 0);
  const showSeal = parties.length > 0 || hasDate;

  const partyCol = (x: { title: string; items: typeof by }) => (
    <div key={x.title} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, minWidth: 0 }}>
      <div aria-hidden="true" style={{ width: 70, borderTop: `1px solid ${palette.primary}` }} />
      <span style={labelStyle(p, 12, palette.primary)}>{x.title}</span>
      <PartyLines p={p} items={x.items} align="center" nameSize={18} rowSize={15} gap={2} />
    </div>
  );

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', boxSizing: 'border-box', background: palette.paper }}>
      <BorderArt palette={palette} />
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          padding: `92px ${SIDE}px 84px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, width: '100%' }}>
          <Logo logo={logo} visible={v.logo} maxSize={104} />
          <UniName
            p={p}
            size={29}
            width={WIDTH}
            charWidth={0.78}
            style={{ textTransform: 'uppercase', letterSpacing: '0.1em', lineHeight: 1.25 }}
          />
          <div style={{ paddingTop: 6 }}>
              <DiamondRule line={palette.accent} gem={palette.primary} width={220} />
            </div>
          <DocType
            p={p}
            size={56}
            width={WIDTH}
            family="accent"
            charWidth={0.42}
            style={{ fontWeight: 400, lineHeight: 1.32, marginTop: 4 }}
          />
        </header>

        <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, width: '100%', minHeight: 0 }}>
          {course.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {course.map((row) => (
                <p key={row.key} style={{ margin: 0, fontFamily: fonts.body, fontSize: 18.5, fontStyle: 'italic', color: palette.muted, lineHeight: 1.3, overflowWrap: 'anywhere' }}>
                  {row.label}: <span style={{ fontStyle: 'normal', color: palette.ink, fontWeight: 500 }}>{row.value}</span>
                </p>
              ))}
            </div>
          )}
          {hasTitle && (
            <>
              <ProjectTitle p={p} size={34} width={WIDTH} maxLines={5} maxHeight={220} style={{ marginTop: 4 }} />
            </>
          )}
        </main>

        <footer style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', gap: 14 }}>
          {showSeal && parties.length === 2 && (
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 124px minmax(0, 1fr)', columnGap: 12, width: '100%', alignItems: 'start' }}>
              {partyCol(parties[0])}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                <Rosette palette={palette} />
                <DateLine p={p} size={15} width={124} label="Date" />
              </div>
              {partyCol(parties[1])}
            </div>
          )}
          {showSeal && parties.length < 2 && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, width: '100%' }}>
              {parties.map(partyCol)}
              <Rosette palette={palette} />
              <DateLine p={p} size={16} width={260} />
            </div>
          )}
        </footer>
      </div>
    </div>
  );
};
