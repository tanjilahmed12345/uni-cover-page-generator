import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { CourseLines, DateLine, DocLabel, PartyBlock, ProjectTitle, UniName } from './parts';
import { LOGO_MAX, M, partyColumns, readableTint } from './helpers';

const W = PAGE_W - M * 2;

const mark = (color: string): React.CSSProperties => ({
  background: `linear-gradient(transparent 56%, ${color} 56%, ${color} 93%, transparent 93%)`,
  WebkitBoxDecorationBreak: 'clone',
  boxDecorationBreak: 'clone',
});

/** Heavy marker-stroke highlights sit behind the document type and the project title. */
export const Highlighter: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const cols = partyColumns(p);
  const hlTitle = readableTint(palette.paper, palette.accent, palette.ink);
  const hlDoc = readableTint(palette.paper, palette.accent, palette.primary);

  return (
    <div style={{ width: '100%', height: '100%', boxSizing: 'border-box', padding: M, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 24 }}>
      <header style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 24, borderBottom: `8px solid ${palette.ink}`, paddingBottom: 20 }}>
        {showLogo ? <Logo logo={logo} visible={v.logo} maxSize={LOGO_MAX} /> : <span />}
        <UniName p={p} width={showLogo ? W - LOGO_MAX - 24 : W} size={24} align={showLogo ? 'right' : 'left'} color={palette.ink} tracking="0.05em" maxLines={3} style={{ flex: 1, minWidth: 0 }} />
      </header>

      <main style={{ display: 'flex', flexDirection: 'column', gap: 30, alignItems: 'flex-start' }}>
        {v.documentType && (
          <div style={{ width: '100%' }}>
            <DocLabel p={p} size={20} color={palette.primary} tracking="0.12em" style={{ display: 'inline', ...mark(hlDoc) }} />
          </div>
        )}
        {v.projectTitle && (
          <ProjectTitle
            p={p}
            width={W - 24}
            size={52}
            maxHeight={380}
            maxLines={6}
            color={palette.ink}
            lineHeight={1.3}
            inline={mark(hlTitle)}
          />
        )}
        {hasCourse && <CourseLines p={p} size={16} style={{ marginTop: 6 }} />}
      </main>

      <footer style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {cols.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols.length}, minmax(0, 1fr))`, columnGap: 36 }}>
            {cols.map((c) => (
              <PartyBlock key={c.key} p={p} column={c} nameSize={18} rowSize={14} titleColor={palette.primary} titleStyle={{ borderBottom: `5px solid ${palette.accent}`, paddingBottom: 6, display: 'inline-block' }} />
            ))}
          </div>
        )}
        <DateLine p={p} align="right" ruleColor={palette.ink} ruleWidth={300} />
      </footer>
    </div>
  );
};
