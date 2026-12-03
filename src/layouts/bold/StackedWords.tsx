import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { hasBengali, upperFor } from '../shared/text';
import { CourseLines, DateLine, PartyBlock, ProjectTitle, UniName } from './parts';
import { LOGO_MAX, M, fitHeadline, hw, lh, partyColumns } from './helpers';

const W = PAGE_W - M * 2;
const MAX_LINES = 4;

/** Splits the words into at most `MAX_LINES` lines with the shortest possible longest line. */
function stackWords(text: string, maxLines = MAX_LINES): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length <= 1) return words;
  const k = Math.min(maxLines, words.length);
  const total = (i: number, j: number) => words.slice(i, j).join(' ').length;
  // dp[l][j] = best longest-line length splitting the first j words into l lines.
  const dp: number[][] = Array.from({ length: k + 1 }, () => Array(words.length + 1).fill(Infinity));
  const cut: number[][] = Array.from({ length: k + 1 }, () => Array(words.length + 1).fill(0));
  dp[0][0] = 0;
  for (let l = 1; l <= k; l += 1) {
    for (let j = l; j <= words.length; j += 1) {
      for (let i = l - 1; i < j; i += 1) {
        const cost = Math.max(dp[l - 1][i], total(i, j));
        if (cost < dp[l][j]) {
          dp[l][j] = cost;
          cut[l][j] = i;
        }
      }
    }
  }
  const lines: string[] = [];
  let j = words.length;
  for (let l = k; l >= 1; l -= 1) {
    const i = cut[l][j];
    lines.unshift(words.slice(i, j).join(' '));
    j = i;
  }
  return lines;
}

/** The document type is set as huge stacked words, one phrase per line; title, course and parties sit below. */
export const StackedWords: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo, data } = p;
  const { showLogo } = layoutBits(v, logo);
  const cols = partyColumns(p);
  const lines = v.documentType ? stackWords(data.documentType) : [];
  const longest = lines.reduce((a, b) => (b.length > a.length ? b : a), '');
  const size = lines.length ? fitHeadline(p, longest, W, 150, 36, 1) : 0;
  const bn = hasBengali(data.documentType);
  const colors = [palette.primary, palette.ink, palette.primary, palette.ink];

  return (
    <div style={{ width: '100%', height: '100%', boxSizing: 'border-box', padding: M, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 20 }}>
      <header style={{ display: 'flex', alignItems: 'center', gap: 18, borderBottom: `5px solid ${palette.ink}`, paddingBottom: 16 }}>
        {showLogo && <Logo logo={logo} visible={v.logo} maxSize={72} />}
        <UniName p={p} width={showLogo ? W - 90 : W} size={22} color={palette.ink} tracking="0.06em" maxLines={2} style={{ flex: 1, minWidth: 0 }} />
      </header>

      {lines.length > 0 && (
        <h2 data-allow-overflow data-allow-overlap style={{ margin: 0, fontFamily: p.fonts.heading, fontWeight: hw(p), fontSize: size, lineHeight: lh(data.documentType, 0.98), overflowWrap: 'anywhere', ...upperFor(data.documentType) }}>
          {lines.map((line, i) => (
            <span key={`${line}-${i}`} style={{ display: 'block', color: colors[i % colors.length] }}>
              {line}
              {i < lines.length - 1 ? ' ' : ''}
            </span>
          ))}
          <span aria-hidden="true" style={{ display: 'block', width: 120, height: 14, background: palette.accent, marginTop: bn ? 8 : 16 }} />
        </h2>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <ProjectTitle p={p} width={W} size={32} maxHeight={170} maxLines={4} color={palette.ink} lineHeight={1.15} />
        <CourseLines p={p} size={15.5} />
      </div>

      <footer style={{ display: 'flex', flexDirection: 'column', gap: 16, background: palette.paperAlt, padding: '20px 24px', margin: `0 -24px`, boxSizing: 'content-box' }}>
        {cols.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols.length}, minmax(0, 1fr))`, columnGap: 28 }}>
            {cols.map((c, i) => (
              <PartyBlock key={c.key} p={p} column={c} nameSize={17} rowSize={13.5} style={{ borderLeft: i > 0 ? `4px solid ${palette.accent}` : undefined, paddingLeft: i > 0 ? 20 : 0 }} />
            ))}
          </div>
        )}
        <DateLine p={p} ruleColor={palette.primary} />
      </footer>
    </div>
  );
};
