import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_H, PAGE_W, layoutBits } from '../shared/page';
import { clamp } from './geo';
import { Art, Course, DateLine, DocType, Parties, ProjectTitle, UniName } from './parts';

const SIDE = 64;
const CONTENT_W = PAGE_W - SIDE * 2;
const GAP = 22;
const FIELD_TOP = 884;

/** Right-aligned column above a square dot matrix that fades out upwards from the bottom edge. */
export const DotMatrix: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const dots: React.ReactNode[] = [];
  for (let row = 0; FIELD_TOP + row * GAP < PAGE_H + GAP; row += 1) {
    const y = FIELD_TOP + row * GAP;
    const t = clamp((y - FIELD_TOP) / (PAGE_H - FIELD_TOP), 0, 1);
    for (let col = 0; col < 37; col += 1) {
      const lit = (col + row) % 7 === 0;
      dots.push(
        <circle
          key={`${col}-${row}`}
          cx={11 + col * GAP}
          cy={y}
          r={lit ? 4.2 : 3.1}
          fill={lit ? palette.accent : palette.primary}
          opacity={0.06 + 0.84 * Math.pow(t, 1.4)}
        />,
      );
    }
  }

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>{dots}</Art>
      <div
        style={{
          position: 'relative',
          boxSizing: 'border-box',
          width: '100%',
          height: '100%',
          padding: `56px ${SIDE}px 262px`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          textAlign: 'right',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 14, width: '100%' }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={84} />}
          <UniName p={p} width={CONTENT_W - 4} align="right" size={30} maxLines={2} />
          <DocType p={p} align="right" maxWidth={CONTENT_W} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 16, width: '100%', minHeight: 0 }}>
          {(v.projectTitle || v.courseCode || v.courseTitle) && (
            <div style={{ display: 'flex', gap: 6 }}>
              <div style={{ width: 28, height: 6, background: palette.primary }} />
              <div style={{ width: 28, height: 6, background: palette.secondary }} />
              <div style={{ width: 28, height: 6, background: palette.accent }} />
            </div>
          )}
          <ProjectTitle p={p} align="right" width={CONTENT_W - 6} size={40} maxHeight={200} />
          <Course p={p} align="right" />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 18, width: '100%' }}>
          <Parties
            p={p}
            gap={0}
            align="right"
            nameSize={17}
            rowSize={13.5}
            style={{ width: 580, maxWidth: '100%' }}
            columnStyle={(i) => ({ padding: i === 0 ? '0 22px 0 0' : '0 0 0 22px', borderLeft: i > 0 ? `2px solid ${palette.accent}` : undefined })}
          />
          <DateLine p={p} align="right" ruleWidth={280} />
        </div>
      </div>
    </div>
  );
};
