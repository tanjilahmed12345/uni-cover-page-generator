import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { mix } from '../shared/color';
import { Course, DateLine, DocType, Label, Party, Title, Uni, partiesOf } from './parts';

const M = 64;
const W = PAGE_W - M * 2;

/** The title set as an oversized pull quote with a big quotation mark, an attribution line and a two-column details table. */
export const PullQuote: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const parties = partiesOf(p);
  const by = parties.find((x) => x.title === 'Submitted By');
  const to = parties.find((x) => x.title === 'Submitted To');
  const nameItem = by?.items.find((i) => i.isName);
  const byRest = by ? { ...by, items: by.items.filter((i) => !i.isName) } : undefined;
  const hair = mix(palette.paper, palette.ink, 0.3);
  const tableCols = [byRest && byRest.items.length > 0 ? byRest : null, to ?? null].filter(Boolean) as typeof parties;

  return (
    <div style={{ width: '100%', height: '100%', boxSizing: 'border-box', padding: `56px ${M}px 56px`, display: 'flex', flexDirection: 'column', gap: 26 }}>
      {(v.universityName || showLogo) && (
        <header style={{ flexShrink: 0, display: 'flex', alignItems: 'center', gap: 18, paddingBottom: 16, borderBottom: `1px solid ${hair}` }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={64} />}
          <Uni p={p} width={W - (showLogo ? 90 : 0)} size={26} weight={700} maxLines={2} color={palette.ink} />
        </header>
      )}
      {(v.documentType || hasCourse) && (
        <div style={{ flexShrink: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 30 }}>
          <DocType p={p} size={13} maxWidth="46%" />
          <Course p={p} size={14} align="right" color={palette.muted} valueColor={palette.ink} style={{ maxWidth: '48%' }} />
        </div>
      )}

      <main style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 6 }}>
        {v.projectTitle && (
          <>
            <svg aria-hidden="true" width={104} height={84} viewBox="0 0 104 84" style={{ display: 'block', flexShrink: 0 }}>
              <path d="M0 84 V42 C0 16 14 3 40 0 V16 C26 19 22 28 22 42 H44 V84 Z" fill={palette.accent} />
              <path d="M56 84 V42 C56 16 70 3 96 0 V16 C82 19 78 28 78 42 H100 V84 Z" fill={palette.accent} />
            </svg>
            <div style={{ borderLeft: `7px solid ${palette.primary}`, padding: '4px 0 4px 34px' }}>
              <Title p={p} width={W - 60} size={48} weight={500} maxLines={6} maxHeight={400} lineHeight={1.15} color={palette.ink} />
            </div>
          </>
        )}
        {nameItem && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, paddingLeft: 41, marginTop: 22 }}>
            <div style={{ width: 36, height: 3, background: palette.accent, flexShrink: 0 }} />
            <div style={{ minWidth: 0 }}>
              <Label color={palette.muted} size={11} style={{ marginBottom: 2 }}>
                Submitted by
              </Label>
              <p style={{ margin: 0, fontSize: 20, fontWeight: 700, color: palette.primary, overflowWrap: 'anywhere', lineHeight: 1.3 }}>{nameItem.value}</p>
            </div>
          </div>
        )}
      </main>

      <footer style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 16 }}>
        {tableCols.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${tableCols.length}, minmax(0, 1fr))`, gap: 0, borderTop: `3px solid ${palette.primary}` }}>
            {tableCols.map((party, i) => (
              <div key={party.title} style={{ padding: i === 0 ? '14px 24px 0 0' : '14px 0 0 24px', borderLeft: i > 0 ? `1px solid ${hair}` : undefined }}>
                <Party p={p} party={party} nameSize={17} rowSize={14} showTitle titleColor={palette.muted} />
              </div>
            ))}
          </div>
        )}
        <DateLine p={p} size={15} ruleWidth={W} valueColor={palette.ink} />
      </footer>
    </div>
  );
};
