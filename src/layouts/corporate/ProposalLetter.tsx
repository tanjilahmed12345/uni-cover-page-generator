import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_H, layoutBits } from '../shared/page';
import { withAlpha } from '../shared/color';
import { Art, Course, DateBlock, DocType, LOGO_MAX, PartyCol, ProjectTitle, UniName, hasParty } from './parts';

const PAD = 64;
const W = 794 - PAD * 2;

/** Proposal with a cover-letter feel: right-aligned letterhead, a full-bleed addressee strip, title, and a signature-style sign-off. */
export const ProposalLetter: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const hasHead = v.universityName || showLogo;
  const hasStrip = hasParty(p, 'to') || v.submissionDate;
  const hair = withAlpha(palette.ink, 0.5);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Art>
        {[PAGE_H / 3, (PAGE_H * 2) / 3].map((y) => (
          <rect key={y} x={0} y={y} width={16} height={1.5} fill={hair} />
        ))}
        <circle cx={26} cy={PAGE_H / 2} r={7} fill="none" stroke={hair} strokeWidth={1.5} />
      </Art>

      {hasHead && (
        <header style={{ padding: `54px ${PAD}px 0`, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 12 }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={LOGO_MAX - 12} />}
          <UniName p={p} width={W - 120} size={28} align="right" />
          <div style={{ alignSelf: 'stretch', height: 3, background: palette.primary, marginTop: 6 }} />
        </header>
      )}

      {hasStrip && (
        <section
          style={{
            marginTop: 34,
            padding: `22px ${PAD}px`,
            background: palette.paperAlt,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: 32,
            flexShrink: 0,
          }}
        >
          {hasParty(p, 'to') ? <PartyCol p={p} who="to" nameSize={17} rowSize={14} rowColor={palette.ink} style={{ flex: 1 }} /> : <span />}
          <DateBlock p={p} align="right" style={{ flexShrink: 0, maxWidth: 240 }} />
        </section>
      )}

      <main style={{ flex: 1, minHeight: 0, padding: `0 ${PAD}px`, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 16 }}>
        <DocType p={p} maxWidth={W} />
        <ProjectTitle p={p} width={W} size={40} maxLines={6} maxHeight={250} color={palette.ink} />
        <Course p={p} style={{ marginTop: 6, paddingLeft: 14, borderLeft: `3px solid ${palette.accent}` }} />
      </main>

      <footer style={{ padding: `0 ${PAD}px 60px`, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24, minHeight: 90 }}>
        {hasParty(p, 'by') ? (
          <div style={{ width: 330, maxWidth: '70%', paddingTop: 12, borderTop: `1.5px solid ${palette.ink}` }}>
            <PartyCol p={p} who="by" title="Submitted By" nameSize={18} rowSize={13.5} />
          </div>
        ) : (
          <span />
        )}
        <svg aria-hidden="true" width={84} height={84} viewBox="0 0 84 84" style={{ flexShrink: 0 }}>
          <circle cx={42} cy={42} r={38} fill="none" stroke={palette.accent} strokeWidth={2} />
          <circle cx={42} cy={42} r={30} fill="none" stroke={palette.primary} strokeWidth={1} />
          {Array.from({ length: 24 }, (_, i) => {
            const a = (i / 24) * Math.PI * 2;
            return <line key={i} x1={42 + Math.cos(a) * 33} y1={42 + Math.sin(a) * 33} x2={42 + Math.cos(a) * 37} y2={42 + Math.sin(a) * 37} stroke={palette.accent} strokeWidth={1.5} />;
          })}
          <path d="M26 46 L38 58 L60 28" fill="none" stroke={palette.primary} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </footer>
    </div>
  );
};
