import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { mix, withAlpha } from '../shared/color';
import { hasBengali } from '../shared/text';
import { Course, DateLine, DocType, LOGO_MAX, PartyBlock, ProjectTitle, UniName, initialsOf, partyCols, r1, rng } from './parts';

const SIDE = 64;
const TEXT_W = PAGE_W - SIDE * 2;
const SEAL = 176;

/** Slightly irregular scalloped disc, like pressed wax. */
const waxPath = (): string => {
  const rand = rng(7);
  const c = SEAL / 2;
  const pts: string[] = [];
  const n = 120;
  for (let i = 0; i < n; i += 1) {
    const t = (Math.PI * 2 * i) / n;
    const r = 80 + 3.4 * Math.cos(t * 18) + (rand() - 0.5) * 1.6;
    pts.push(`${r1(c + r * Math.cos(t))} ${r1(c + r * Math.sin(t))}`);
  }
  return `M${pts.join(' L')} Z`;
};

const WAX = waxPath();

/** Round wax seal carrying the university's initials in script (a plain sparkle when the name is hidden). */
const Seal: React.FC<{ p: LayoutProps }> = ({ p }) => {
  const { palette, fonts, data, visibility } = p;
  const c = SEAL / 2;
  const initials = visibility.universityName ? initialsOf(data.universityName) : '';
  const family = hasBengali(initials) ? fonts.heading : fonts.accent ?? fonts.heading;
  const size = initials.length > 1 ? 58 : 70;
  return (
    <svg aria-hidden="true" width={SEAL} height={SEAL} viewBox={`0 0 ${SEAL} ${SEAL}`} style={{ display: 'block', flexShrink: 0 }}>
      <path d={WAX} transform="translate(2 4)" fill={withAlpha(palette.ink, 0.22)} />
      <path d={WAX} fill={palette.primary} />
      <circle cx={c} cy={c} r={62} fill="none" stroke={withAlpha(palette.onPrimary, 0.55)} strokeWidth={1.2} />
      <circle cx={c} cy={c} r={56} fill={mix(palette.primary, palette.ink, 0.12)} stroke={withAlpha(palette.onPrimary, 0.3)} strokeWidth={0.8} />
      {initials ? (
        <text x={c} y={c} dy="0.34em" textAnchor="middle" fontFamily={family} fontSize={size} fill={palette.onPrimary}>
          {initials}
        </text>
      ) : (
        <path d={`M${c} ${c - 32} C${c + 3} ${c - 10} ${c + 10} ${c - 3} ${c + 32} ${c} C${c + 10} ${c + 3} ${c + 3} ${c + 10} ${c} ${c + 32} C${c - 3} ${c + 10} ${c - 10} ${c + 3} ${c - 32} ${c} C${c - 10} ${c - 3} ${c - 3} ${c - 10} ${c} ${c - 32} Z`} fill={palette.onPrimary} />
      )}
    </svg>
  );
};

/** Wax seal with a script monogram in the middle of the page; parties split left and right with the date between. */
export const MonogramSeal: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const cols = partyCols(p);
  const by = cols.find((c) => c.title === 'Submitted By');
  const to = cols.find((c) => c.title === 'Submitted To');
  const footerOn = by || to || v.submissionDate;
  const hairline = { flex: 1, height: 1, background: palette.accent } as const;

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        padding: `64px ${SIDE}px 62px`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'stretch',
      }}
    >
      <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
        {showLogo && <Logo logo={logo} visible={v.logo} maxSize={LOGO_MAX - 20} />}
        <UniName p={p} width={TEXT_W} size={32} maxLines={2} />
        <DocType p={p} variant="rules" maxWidth={400} style={{ marginTop: 6 }} />
      </header>

      <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22, minHeight: 0 }}>
        <div aria-hidden="true" style={{ display: 'flex', alignItems: 'center', gap: 18, width: '100%' }}>
          <div style={hairline} />
          <Seal p={p} />
          <div style={hairline} />
        </div>
        <ProjectTitle p={p} width={TEXT_W - 60} size={32} maxHeight={190} />
        <Course p={p} />
      </main>

      {footerOn ? (
        <footer style={{ display: 'grid', gridTemplateColumns: '1fr 176px 1fr', gap: 24, alignItems: 'start' }}>
          <div>{by && <PartyBlock p={p} col={by} align="left" />}</div>
          <div>
            <DateLine p={p} variant="stack" align="center" ruleWidth={176} />
          </div>
          <div>{to && <PartyBlock p={p} col={to} align="right" />}</div>
        </footer>
      ) : (
        <div />
      )}
    </div>
  );
};
