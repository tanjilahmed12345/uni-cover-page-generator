import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { mix } from '../shared/color';
import { Course, DateLine, DocType, Party, Title, Uni, partiesOf } from './parts';

const M = 64;
const W = PAGE_W - M * 2;
const DIGITS = /(?<![0-9০-৯])[0-9০-৯]{1,2}(?![0-9০-৯])/;

/** The big glyph: the day from the date when it is shown, else the university initial when shown, else nothing. */
function bigGlyph(p: LayoutProps): string | null {
  const { visibility: v, data } = p;
  if (v.submissionDate) {
    const m = data.submissionDate.match(DIGITS);
    if (m) return m[0];
  }
  if (v.universityName) {
    const first = Array.from(data.universityName.trim())[0];
    if (first) return first;
  }
  return null;
}

/** Sunday-supplement cover: a giant serif numeral beside the logo and course, a running head, and a wide title. */
export const Sunday: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const parties = partiesOf(p);
  const glyph = bigGlyph(p);
  const glyphSize = glyph && Array.from(glyph).length > 1 ? 230 : 290;
  const hasSide = showLogo || v.documentType || hasCourse;
  const soft = mix(palette.paper, palette.primary, 0.12);

  return (
    <div style={{ width: '100%', height: '100%', boxSizing: 'border-box', padding: `52px ${M}px 56px`, display: 'flex', flexDirection: 'column', gap: 26 }}>
      {v.universityName && (
        <header style={{ flexShrink: 0 }}>
          <div style={{ borderTop: `5px solid ${palette.primary}`, paddingTop: 3 }}>
            <div style={{ borderTop: `1px solid ${palette.primary}` }} />
          </div>
          <Uni p={p} width={W} size={19} weight={600} maxLines={2} align="center" caps="0.22em" color={palette.ink} style={{ padding: '14px 0' }} />
          <div style={{ borderTop: `1px solid ${palette.primary}`, paddingTop: 3 }}>
            <div style={{ borderTop: `5px solid ${palette.primary}` }} />
          </div>
        </header>
      )}

      {(glyph || hasSide) && (
        <section data-allow-overflow style={{ flexShrink: 0, display: 'flex', alignItems: 'stretch', gap: 30, background: soft, padding: '24px 30px 26px', borderBottom: `4px solid ${palette.accent}` }}>
          {glyph && (
            <div
              aria-hidden="true"
              data-allow-overflow
              style={{
                fontFamily: p.fonts.heading,
                fontWeight: 800,
                fontSize: glyphSize,
                lineHeight: 0.82,
                paddingBottom: '0.34em',
                marginBottom: '-0.34em',
                color: palette.primary,
                flexShrink: 0,
                alignSelf: 'flex-start',
                marginTop: 22,
                minWidth: 60,
              }}
            >
              {glyph}
            </div>
          )}
          {hasSide && (
            <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18, borderLeft: glyph ? `2px solid ${palette.accent}` : undefined, paddingLeft: glyph ? 28 : 0 }}>
              {showLogo && <Logo logo={logo} visible={v.logo} maxSize={84} />}
              <DocType p={p} size={16} color={palette.primary} track="0.14em" />
              <Course p={p} size={15} gap={5} />
            </div>
          )}
        </section>
      )}

      <main style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <Title p={p} width={W} size={54} weight={800} maxLines={5} maxHeight={340} lineHeight={1.1} color={palette.ink} />
      </main>

      {(parties.length > 0 || v.submissionDate) && (
        <footer style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 16, borderTop: `2px solid ${palette.ink}`, paddingTop: 16 }}>
          {parties.length > 0 && (
            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${parties.length}, minmax(0, 1fr))`, gap: 30 }}>
              {parties.map((party) => (
                <Party key={party.title} p={p} party={party} nameSize={17} rowSize={14} />
              ))}
            </div>
          )}
          <DateLine p={p} size={15} ruleWidth={W} valueColor={palette.ink} />
        </footer>
      )}
    </div>
  );
};
