import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { mix, withAlpha } from '../shared/color';
import { Course, DocType, Label, Party, Title, Uni, partiesOf } from './parts';

const M = 56;
const W = PAGE_W - M * 2;

/** Academic poster header: a heavy title band with logo plate, an authors strip and three numbered modules over a dot grid. */
export const Poster: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, data, logo } = p;
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const parties = partiesOf(p);
  const by = parties.find((x) => x.title === 'Submitted By');
  const to = parties.find((x) => x.title === 'Submitted To');
  const nameItem = by?.items.find((i) => i.isName);
  const byRest = by?.items.filter((i) => !i.isName) ?? [];
  const onP = palette.onPrimary;
  const dot = mix(palette.paper, palette.muted, 0.32);
  const hasBand = v.universityName || showLogo || v.documentType || v.projectTitle;
  const modules = [
    hasCourse ? { no: '01', head: 'Course', body: <Course p={p} size={14} gap={6} /> } : null,
    to ? { no: '02', head: 'Submitted To', body: <Party p={p} party={to} showTitle={false} nameSize={16} rowSize={13.5} /> } : null,
    v.submissionDate
      ? {
          no: '03',
          head: 'Submission Date',
          body: (
            <p style={{ margin: 0, fontSize: 20, fontWeight: 700, color: palette.primary, overflowWrap: 'anywhere', lineHeight: 1.3, ...(p.options.dateBorder ? { borderTop: `2px solid ${palette.accent}`, paddingTop: 10 } : {}) }}>
              {data.submissionDate}
            </p>
          ),
        }
      : null,
  ].filter(Boolean) as { no: string; head: string; body: React.ReactNode }[];

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      {hasBand && (
        <header style={{ flexShrink: 0, background: palette.primary, borderBottom: `9px solid ${palette.accent}`, padding: `48px ${M}px 40px`, display: 'flex', flexDirection: 'column', gap: 26 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
            {showLogo && (
              <div style={{ background: palette.paper, padding: 9, borderRadius: 6, flexShrink: 0 }}>
                <Logo logo={logo} visible={v.logo} maxSize={78} />
              </div>
            )}
            <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <Uni p={p} width={W - (showLogo ? 110 : 0)} size={28} weight={700} maxLines={2} color={onP} />
              <DocType p={p} size={13} color={onP} style={{ opacity: 0.92 }} />
            </div>
          </div>
          <Title p={p} width={W} size={50} weight={800} maxLines={5} maxHeight={320} lineHeight={1.1} color={onP} />
        </header>
      )}

      {(nameItem || byRest.length > 0) && (
        <section style={{ flexShrink: 0, padding: `22px ${M}px 20px`, borderBottom: `1px solid ${palette.muted}`, display: 'flex', alignItems: 'baseline', flexWrap: 'wrap', columnGap: 22, rowGap: 6 }}>
          {nameItem && (
            <p style={{ margin: 0, fontSize: 22, fontWeight: 700, color: palette.ink, overflowWrap: 'anywhere' }}>
              <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: palette.primary, marginRight: 12 }}>Submitted by</span>
              {nameItem.value}
            </p>
          )}
          {byRest.map((i) => (
            <p key={i.key} style={{ margin: 0, fontSize: 14, color: palette.muted, overflowWrap: 'anywhere' }}>
              <span style={{ fontWeight: 700, color: palette.ink }}>{i.label}:</span> {i.value}
            </p>
          ))}
        </section>
      )}

      <div aria-hidden="true" data-allow-overflow style={{ flex: 1, minHeight: 0, position: 'relative', overflow: 'hidden' }}>
        <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, display: 'block' }}>
          <defs>
            <pattern id="ed-poster-dots" width={22} height={22} patternUnits="userSpaceOnUse" x={M} y={8}>
              <circle cx={2} cy={2} r={1.7} fill={dot} />
            </pattern>
          </defs>
          <rect x={M} y={0} width={W} height="100%" fill="url(#ed-poster-dots)" />
          <rect x={M} y={0} width={64} height={6} fill={withAlpha(palette.accent, 0.9)} />
        </svg>
      </div>

      {modules.length > 0 && (
        <footer style={{ flexShrink: 0, padding: `0 ${M}px 52px`, display: 'grid', gridTemplateColumns: `repeat(${modules.length}, minmax(0, 1fr))`, gap: 18 }}>
          {modules.map((m) => (
            <div key={m.no} style={{ background: palette.paperAlt, borderTop: `5px solid ${palette.primary}`, padding: '14px 18px 18px', minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 10 }}>
                <span style={{ fontFamily: p.fonts.heading, fontSize: 20, fontWeight: 800, color: palette.primary }}>{m.no}</span>
                <Label color={palette.muted} size={11} track="0.12em">
                  {m.head}
                </Label>
              </div>
              {m.body}
            </div>
          ))}
        </footer>
      )}
    </div>
  );
};
