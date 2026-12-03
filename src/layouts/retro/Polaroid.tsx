import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { mix, withAlpha } from '../shared/color';
import { Course, DateLine, DocType, Parties, ProjectTitle, UniName } from './parts';

const SIDE = 64;
const CONTENT_W = PAGE_W - SIDE * 2;
const CARD_W = 520;
const PHOTO_W = 472;
const PHOTO_H = 352;

/** A tilted Polaroid: the title sits in the sky of the photo, course and logo in the caption strip. */
export const Polaroid: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const frame = palette.isDark ? palette.paperAlt : '#ffffff';
  const ground = mix(palette.primary, '#000000', 0.28);
  const hasCaption = hasCourse || showLogo;

  return (
    <div style={{ width: '100%', height: '100%', boxSizing: 'border-box', padding: `${SIDE}px`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', gap: 22 }}>
      <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, width: '100%' }}>
        <UniName p={p} width={CONTENT_W} size={30} align="center" maxLines={2} cw={0.58} lh={1.35} />
        <DocType
          p={p}
          align="center"
          size={14}
          maxWidth={CONTENT_W - 60}
          color={palette.ink}
          style={{ padding: '7px 4px', borderTop: `2px solid ${palette.accent}`, borderBottom: `2px solid ${palette.accent}` }}
        />
      </header>

      <div
        data-allow-overflow
        style={{
          position: 'relative',
          width: CARD_W,
          boxSizing: 'border-box',
          padding: '24px 24px 0',
          background: frame,
          transform: 'rotate(-1.5deg)',
          boxShadow: `0 12px 28px ${withAlpha('#000000', 0.22)}, 0 1px 3px ${withAlpha('#000000', 0.25)}`,
          flexShrink: 0,
        }}
      >
        <div aria-hidden="true" style={{ position: 'absolute', top: -10, left: -26, width: 96, height: 26, background: withAlpha(palette.accent, 0.62), transform: 'rotate(-34deg)' }} />
        <div aria-hidden="true" style={{ position: 'absolute', top: -10, right: -26, width: 96, height: 26, background: withAlpha(palette.accent, 0.62), transform: 'rotate(34deg)' }} />

        <div style={{ position: 'relative', width: PHOTO_W, height: PHOTO_H, background: palette.primary, overflow: 'hidden' }}>
          <svg aria-hidden="true" width={PHOTO_W} height={PHOTO_H} viewBox={`0 0 ${PHOTO_W} ${PHOTO_H}`} style={{ position: 'absolute', inset: 0, display: 'block' }}>
            <circle cx={338} cy={272} r={46} fill={palette.accent} />
            <path d={`M0 296 Q120 244 240 290 T${PHOTO_W} 274 V${PHOTO_H} H0 Z`} fill={palette.secondary} />
            <path d={`M0 322 Q150 288 300 320 T${PHOTO_W} 308 V${PHOTO_H} H0 Z`} fill={ground} />
          </svg>
          <div style={{ position: 'relative', boxSizing: 'border-box', height: 214, padding: '0 28px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ProjectTitle p={p} width={PHOTO_W - 56} size={30} align="center" maxLines={5} maxHeight={196} cw={0.6} lh={1.4} color={palette.onPrimary} weight={700} />
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, boxSizing: 'border-box', minHeight: hasCaption ? 92 : 58, padding: '12px 4px' }}>
          <Course p={p} size={14} style={{ flex: 1 }} allowOverlap />
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={64} />}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, width: '100%' }}>
        <Parties
          p={p}
          gap={16}
          nameSize={16}
          rowSize={13.5}
          titleSize={12}
          columnStyle={() => ({ padding: '12px 16px 14px', background: palette.paperAlt, borderRadius: 4, borderTop: `4px solid ${palette.secondary}` })}
        />
        <DateLine p={p} align="center" ruleWidth={300} size={15} />
      </div>
    </div>
  );
};
