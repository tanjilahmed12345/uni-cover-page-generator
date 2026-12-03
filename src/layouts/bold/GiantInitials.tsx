import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { mix } from '../shared/color';
import { Art, CourseLines, DateLine, DocLabel, PartyBlock, ProjectTitle, UniName } from './parts';
import { LOGO_MAX, M, hw, partyColumns } from './helpers';

const W = PAGE_W - M * 2;
const STOP = new Set(['of', 'and', 'the', 'for', 'in', 'at', 'ও', 'এবং']);

/** Up to three initials from the university name (first letter of each significant word). */
function initialsOf(name: string): string {
  const words = name
    .split(/[\s,()\-/]+/)
    .map((w) => w.trim())
    .filter((w) => w && !STOP.has(w.toLowerCase()));
  return words
    .slice(0, 3)
    .map((w) => Array.from(w)[0])
    .join('')
    .toUpperCase();
}

/** Giant outlined university initials sit behind a left-aligned stack of title, course and parties. */
export const GiantInitials: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo, data, fonts } = p;
  const { showLogo } = layoutBits(v, logo);
  const letters = v.universityName ? initialsOf(data.universityName) : '';
  const n = Array.from(letters).length;
  const textLen = Math.min(W, n * 270);
  const cols = partyColumns(p);
  const outline = mix(palette.paper, palette.primary, 0.42);
  const fill = mix(palette.paper, palette.primary, 0.07);
  const hasHeader = showLogo || v.universityName;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      {n > 0 && (
        <Art>
          <text
            data-allow-overlap
            x={M - 6}
            y={612}
            fontFamily={fonts.heading}
            fontWeight={hw(p)}
            fontSize={446}
            fill={fill}
            stroke={outline}
            strokeWidth={3}
            strokeLinejoin="round"
            textLength={textLen}
            lengthAdjust="spacingAndGlyphs"
          >
            {letters}
          </text>
        </Art>
      )}

      <div style={{ position: 'relative', width: '100%', height: '100%', boxSizing: 'border-box', padding: `${M}px ${M}px ${M}px`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <header style={{ display: 'flex', alignItems: 'center', gap: 20, minHeight: hasHeader ? undefined : 0 }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={LOGO_MAX} />}
          <UniName p={p} width={showLogo ? W - LOGO_MAX - 20 : W} size={28} color={palette.ink} tracking="0.04em" maxLines={3} style={{ flex: 1, minWidth: 0 }} />
        </header>

        <main style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start', marginTop: 24 }}>
          {v.documentType && (
            <div style={{ background: palette.primary, padding: '8px 16px', maxWidth: W, boxSizing: 'border-box' }}>
              <DocLabel p={p} size={17} color={palette.onPrimary} />
            </div>
          )}
          <ProjectTitle p={p} width={W - 20} size={50} maxHeight={250} maxLines={5} color={palette.ink} />
          <CourseLines p={p} size={16} style={{ borderLeft: `6px solid ${palette.accent}`, paddingLeft: 14 }} />
        </main>

        <footer style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 28 }}>
          {cols.length > 0 && (
            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols.length}, minmax(0, 1fr))`, columnGap: 36, borderTop: `7px solid ${palette.ink}`, paddingTop: 16 }}>
              {cols.map((c) => (
                <PartyBlock key={c.key} p={p} column={c} nameSize={18} rowSize={14} titleColor={palette.primary} />
              ))}
            </div>
          )}
          <DateLine p={p} ruleWidth={360} ruleColor={palette.primary} />
        </footer>
      </div>
    </div>
  );
};
