import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { mix, withAlpha } from '../shared/color';
import { Course, DateLine, DocType, LOGO_MAX, PartyBlock, ProjectTitle, UniName, partyCols } from './parts';

const SIDE = 64;
const RIBBON_W = PAGE_W - SIDE * 2;
const FOLD = 16;
const TAIL = 70;

/** Swallow-tailed ribbon end, drawn stretched to the ribbon's height. */
const Tail: React.FC<{ side: 'l' | 'r'; fill: string }> = ({ side, fill }) => (
  <svg
    aria-hidden="true"
    data-allow-overflow
    width={TAIL}
    viewBox="0 0 70 100"
    preserveAspectRatio="none"
    style={{ position: 'absolute', top: FOLD, height: '100%', [side === 'l' ? 'left' : 'right']: -(TAIL - 36), display: 'block' }}
  >
    <polygon points={side === 'l' ? '0,0 70,0 70,100 0,100 18,50' : '0,0 70,0 52,50 70,100 0,100'} fill={fill} />
  </svg>
);

/** Fold triangle where the ribbon turns behind itself. */
const Fold: React.FC<{ side: 'l' | 'r'; fill: string }> = ({ side, fill }) => (
  <svg aria-hidden="true" data-allow-overflow width={36} height={FOLD} viewBox={`0 0 36 ${FOLD}`} style={{ position: 'absolute', bottom: -FOLD, [side]: 0, display: 'block' }}>
    <polygon points={side === 'l' ? `36,0 36,${FOLD} 0,${FOLD}` : `0,0 0,${FOLD} 36,${FOLD}`} fill={fill} />
  </svg>
);

/** Centred layout with a folded ribbon banner across the upper third; parties sit in two side-by-side cards. */
export const RibbonBanner: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const cols = partyCols(p);
  const hasCourse = v.courseCode || v.courseTitle;
  const tail = mix(palette.primary, palette.ink, 0.3);
  const fold = mix(palette.primary, palette.ink, 0.55);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        padding: `74px ${SIDE}px 62px`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'stretch',
      }}
    >
      <header data-allow-overflow style={{ display: 'flex', flexDirection: 'column', alignItems: 'stretch', gap: 22 }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={LOGO_MAX} />}
          <DocType p={p} maxWidth={RIBBON_W - 40} />
        </div>
        {v.universityName && (
          <div style={{ position: 'relative', width: RIBBON_W, marginBottom: FOLD }}>
            <Tail side="l" fill={tail} />
            <Tail side="r" fill={tail} />
            <div
              style={{
                position: 'relative',
                zIndex: 1,
                boxSizing: 'border-box',
                padding: '28px 48px',
                background: palette.primary,
                boxShadow: `inset 0 0 0 5px ${palette.primary}, inset 0 0 0 6px ${withAlpha(palette.onPrimary, 0.55)}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <UniName p={p} width={RIBBON_W - 96} size={30} color={palette.onPrimary} maxLines={3} />
            </div>
            <Fold side="l" fill={fold} />
            <Fold side="r" fill={fold} />
          </div>
        )}
      </header>

      <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, minHeight: 0 }}>
        <ProjectTitle p={p} width={RIBBON_W - 40} size={34} maxHeight={220} />
        {hasCourse && <Course p={p} />}
      </main>

      <footer style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        {cols.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols.length}, minmax(0, 1fr))`, gap: 18 }}>
            {cols.map((c) => (
              <PartyBlock
                key={c.title}
                p={p}
                col={c}
                nameSize={17}
                rowSize={14}
                style={{ boxSizing: 'border-box', padding: '16px 20px 18px', background: palette.paperAlt, borderTop: `3px solid ${palette.accent}` }}
              />
            ))}
          </div>
        )}
        <DateLine p={p} ruleWidth={260} />
      </footer>
    </div>
  );
};
