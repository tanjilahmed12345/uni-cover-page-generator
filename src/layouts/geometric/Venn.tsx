import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { withAlpha } from '../shared/color';
import { Art, Course, DateLine, DocType, Parties, ProjectTitle, UniName } from './parts';

const SIDE = 64;
const CONTENT_W = PAGE_W - SIDE * 2;
const ZONE_X = 420;

/** Three translucent circles bleed off the bottom-left corner; the party blocks stack at bottom-right. */
export const Venn: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const nameW = CONTENT_W - (showLogo ? 84 + 22 : 0) - 4;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <circle cx={78} cy={992} r={138} fill={withAlpha(palette.primary, 0.78)} />
        <circle cx={222} cy={928} r={122} fill={withAlpha(palette.secondary, 0.7)} />
        <circle cx={236} cy={1062} r={116} fill={withAlpha(palette.accent, 0.78)} />
      </Art>

      <div
        style={{
          position: 'absolute',
          left: SIDE,
          right: SIDE,
          top: 56,
          display: 'flex',
          flexDirection: 'column',
          gap: 26,
        }}
      >
        {(v.universityName || showLogo) && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
            <Logo logo={logo} visible={v.logo} maxSize={84} />
            <UniName p={p} width={nameW} align="left" size={28} maxLines={3} style={{ flex: 1, minWidth: 0 }} />
          </div>
        )}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'flex-start' }}>
          <DocType p={p} align="left" maxWidth={CONTENT_W} />
          {v.documentType && v.projectTitle && <div style={{ width: 56, height: 5, background: palette.accent }} />}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <ProjectTitle p={p} align="left" width={CONTENT_W - 6} size={42} maxHeight={200} />
          <Course p={p} align="left" />
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          left: ZONE_X,
          right: 56,
          bottom: 56,
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
        }}
      >
        <Parties
          p={p}
          direction="column"
          gap={18}
          nameSize={17}
          rowSize={13.5}
          columnStyle={(i) => ({ borderLeft: `4px solid ${i === 0 ? palette.primary : palette.accent}`, paddingLeft: 16 })}
        />
        <DateLine p={p} align="left" ruleWidth={PAGE_W - ZONE_X - 56} />
      </div>
    </div>
  );
};
