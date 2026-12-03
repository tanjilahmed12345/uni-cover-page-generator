import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { pts } from './geo';
import { Art, Course, DateLine, DocType, Parties, ProjectTitle, UniName } from './parts';

const SIDE = 64;
const CONTENT_W = PAGE_W - SIDE * 2;
const SASH_Y = 690;
const ANGLE = -5;

/** Diagonal striped sash across the lower third: centred title above it, a mirrored party pair below. */
export const Sash: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const stripes: React.ReactNode[] = [];
  for (let x = -640, i = 0; x < 640; x += 28, i += 1) {
    stripes.push(
      <polygon
        key={i}
        points={pts([[x, 34], [x + 68, -34], [x + 82, -34], [x + 14, 34]])}
        fill={i % 5 === 2 ? palette.accent : palette.primary}
      />,
    );
  }

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <g transform={`translate(${PAGE_W / 2} ${SASH_Y}) rotate(${ANGLE})`}>
          <rect x={-700} y={-54} width={1400} height={5} fill={palette.primary} />
          {stripes}
          <rect x={-700} y={49} width={1400} height={5} fill={palette.primary} />
        </g>
      </Art>

      <div
        style={{
          position: 'absolute',
          left: SIDE,
          right: SIDE,
          top: 56,
          height: 520,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          textAlign: 'center',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, width: '100%' }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={72} />}
          <UniName p={p} width={CONTENT_W - 4} size={30} />
          <DocType p={p} variant="rules" maxWidth={CONTENT_W - 60} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, width: '100%', minHeight: 0 }}>
          <ProjectTitle p={p} width={CONTENT_W - 6} size={38} maxHeight={170} maxLines={4} />
          <Course p={p} size={15} />
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          left: SIDE,
          right: SIDE,
          top: 806,
          bottom: 56,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Parties
          p={p}
          gap={0}
          nameSize={17}
          rowSize={13.5}
          style={{ width: '100%' }}
          columnStyle={(i, count) =>
            count === 1
              ? { textAlign: 'center' }
              : i === 0
                ? { textAlign: 'right', padding: '0 28px 0 0', borderRight: `2px solid ${palette.accent}` }
                : { textAlign: 'left', padding: '0 0 0 28px' }
          }
        />
        <DateLine p={p} ruleWidth={300} />
      </div>
    </div>
  );
};
