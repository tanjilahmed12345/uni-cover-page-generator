import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { withAlpha } from '../shared/color';
import { Course, DateLine, DocType, LOGO_MAX, Party, Title, Uni, Label, partiesOf } from './parts';

const M = 60;
const W = PAGE_W - M * 2;

/** Magazine cover: heavy masthead, an issue strip, a tinted cover plate with the title and a cover-lines footer. */
export const Magazine: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const parties = partiesOf(p);
  const hasMast = v.universityName || v.documentType || showLogo;
  const hasPlate = hasCourse || v.projectTitle;
  const rule = (h: number) => <div style={{ height: h, background: palette.primary, flexShrink: 0 }} />;

  return (
    <div style={{ width: '100%', height: '100%', boxSizing: 'border-box', padding: `52px ${M}px 56px`, display: 'flex', flexDirection: 'column', gap: 26 }}>
      {hasMast && (
        <header style={{ display: 'flex', flexDirection: 'column', gap: 12, flexShrink: 0 }}>
          {rule(6)}
          <Uni p={p} width={W} size={58} weight={800} maxLines={2} align="center" />
          <div style={{ borderTop: `1.5px solid ${palette.ink}`, borderBottom: `1.5px solid ${palette.ink}`, padding: '9px 2px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 20 }}>
            <DocType p={p} size={13} maxWidth={showLogo ? W - 80 : W} color={palette.ink} style={{ flex: 1 }} />
            {showLogo && <Logo logo={logo} visible={v.logo} maxSize={44} />}
          </div>
        </header>
      )}

      {hasPlate && (
        <section
          style={{
            flex: 1,
            minHeight: 0,
            position: 'relative',
            overflow: 'hidden',
            background: palette.paperAlt,
            borderLeft: `10px solid ${palette.primary}`,
            padding: '34px 40px 40px 44px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 24,
          }}
        >
          <svg aria-hidden="true" data-allow-overflow width={230} height={230} viewBox="0 0 230 230" style={{ position: 'absolute', top: 0, right: 0 }}>
            {[60, 100, 140, 180, 220].map((r, i) => (
              <circle key={r} cx={230} cy={0} r={r} fill="none" stroke={i % 2 ? withAlpha(palette.accent, 0.55) : withAlpha(palette.primary, 0.3)} strokeWidth={i % 2 ? 2 : 1.5} />
            ))}
            <circle cx={230} cy={0} r={22} fill={palette.accent} />
          </svg>
          {hasCourse && (
            <div style={{ maxWidth: 380, position: 'relative' }}>
              <Label color={palette.primary} style={{ marginBottom: 8 }}>
                In this issue
              </Label>
              <Course p={p} size={15} />
            </div>
          )}
          <Title p={p} width={W - 94} size={56} weight={800} maxLines={5} maxHeight={330} lineHeight={1.08} />
        </section>
      )}

      {(parties.length > 0 || v.submissionDate) && (
        <footer style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 18 }}>
          {parties.length > 0 && (
            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${parties.length}, minmax(0, 1fr))`, gap: 30 }}>
              {parties.map((party) => (
                <div key={party.title} style={{ borderTop: `3px solid ${palette.primary}`, paddingTop: 12 }}>
                  <Party p={p} party={party} nameSize={19} rowSize={14} />
                </div>
              ))}
            </div>
          )}
          <DateLine p={p} size={15} ruleWidth={W} valueColor={palette.ink} />
        </footer>
      )}
    </div>
  );
};
