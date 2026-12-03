import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { pts } from './geo';
import { Course, DateLine, DocType, Parties, ProjectTitle, UniName } from './parts';

const SIDE = 64;
const CONTENT_W = PAGE_W - SIDE * 2;
const CH_H = 210;
const CH_W = 192;
const GAP = 30;
const TITLE_W = CONTENT_W - CH_W - GAP;
const ARROW = 'polygon(0 0, calc(100% - 13px) 0, 100% 50%, calc(100% - 13px) 100%, 0 100%)';

/** Three chevrons lead the eye to the title; the doc type and party labels are arrow-shaped tags. */
export const Chevron: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const nameW = CONTENT_W - (showLogo ? 84 + 22 : 0) - 4;
  const fills = [palette.primary, palette.secondary, palette.accent];

  return (
    <div
      style={{
        position: 'relative',
        boxSizing: 'border-box',
        width: '100%',
        height: '100%',
        padding: `56px ${SIDE}px`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'flex-start' }}>
        {(v.universityName || showLogo) && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 22, width: '100%' }}>
            <Logo logo={logo} visible={v.logo} maxSize={84} />
            <UniName p={p} width={nameW} align="left" size={30} maxLines={3} style={{ flex: 1, minWidth: 0 }} />
          </div>
        )}
        <DocType
          p={p}
          align="left"
          color={palette.onPrimary}
          maxWidth={560}
          style={{ display: 'inline-block', background: palette.primary, padding: '9px 34px 9px 18px', clipPath: ARROW }}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {v.projectTitle && (
          <div style={{ display: 'flex', alignItems: 'center', gap: GAP, minHeight: CH_H }}>
            <svg aria-hidden="true" width={CH_W} height={CH_H} viewBox={`0 0 ${CH_W} ${CH_H}`} style={{ display: 'block', flexShrink: 0 }}>
              {fills.map((fill, i) => {
                const x = i * 52;
                return (
                  <polygon
                    key={i}
                    points={pts([[x, 0], [x + 34, 0], [x + 88, CH_H / 2], [x + 34, CH_H], [x, CH_H], [x + 54, CH_H / 2]])}
                    fill={fill}
                  />
                );
              })}
            </svg>
            <div style={{ flex: 1, minWidth: 0 }}>
              <ProjectTitle p={p} align="left" width={TITLE_W - 8} size={36} maxHeight={220} maxLines={6} />
            </div>
          </div>
        )}
        <Course p={p} align="left" style={{ paddingLeft: v.projectTitle ? CH_W + GAP : 0 }} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
        <Parties
          p={p}
          gap={28}
          nameSize={17}
          rowSize={13.5}
          titleColor={palette.onPrimary}
          titleStyle={{ display: 'inline-block', background: palette.primary, padding: '5px 26px 5px 12px', clipPath: ARROW, margin: '0 0 12px', fontSize: 12 }}
        />
        <DateLine p={p} align="left" ruleWidth={CONTENT_W} />
      </div>
    </div>
  );
};
