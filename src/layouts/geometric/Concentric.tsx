import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { Decor, Course, DateLine, DocType, Parties, ProjectTitle, UniName } from './parts';

const SIDE = 64;
const CONTENT_W = PAGE_W - SIDE * 2;
const FW = 560;
const FH = 540;
const INSET = 42;
const TEXT_W = FW - INSET * 2 - 48 - 8;

/** Centred column; the title and course sit on a plate framed by stepped concentric squares. */
export const Concentric: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const bands: Array<[string, number]> = [
    [palette.primary, 12],
    [palette.paper, 6],
    [palette.secondary, 12],
    [palette.paper, 6],
    [palette.accent, 6],
  ];
  const rects: React.ReactNode[] = [];
  let inset = 0;
  bands.forEach(([fill, th], i) => {
    rects.push(<rect key={i} x={inset} y={inset} width={FW - inset * 2} height={FH - inset * 2} fill={fill} />);
    inset += th;
  });
  const hasPlate = v.documentType || v.projectTitle || v.courseCode || v.courseTitle;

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
        alignItems: 'center',
        justifyContent: 'space-between',
        textAlign: 'center',
      }}
    >
      <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, width: '100%' }}>
        {showLogo && <Logo logo={logo} visible={v.logo} maxSize={80} />}
        <UniName p={p} width={CONTENT_W - 4} size={30} />
      </header>

      {hasPlate && (
        <div style={{ position: 'relative', width: FW, height: FH, flexShrink: 0 }}>
          <Decor style={{ width: FW, height: FH }}>
            <svg width={FW} height={FH} viewBox={`0 0 ${FW} ${FH}`} style={{ display: 'block' }}>
              {rects}
              <rect x={inset} y={inset} width={FW - inset * 2} height={FH - inset * 2} fill={palette.paper} />
            </svg>
          </Decor>
          <div
            style={{
              position: 'absolute',
              left: INSET,
              top: INSET,
              right: INSET,
              bottom: INSET,
              boxSizing: 'border-box',
              padding: 24,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 16,
              minHeight: 0,
            }}
          >
            <DocType p={p} maxWidth={TEXT_W} />
            {v.documentType && v.projectTitle && <div style={{ width: 48, height: 4, background: palette.accent }} />}
            <ProjectTitle p={p} width={TEXT_W - 8} size={34} maxHeight={190} />
            <Course p={p} size={15} />
          </div>
        </div>
      )}

      <footer style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20, width: '100%' }}>
        <Parties
          p={p}
          gap={0}
          align="center"
          style={{ width: '100%' }}
          columnStyle={(i) => ({ padding: '0 20px', borderLeft: i > 0 ? `2px solid ${palette.accent}` : undefined })}
        />
        <DateLine p={p} ruleWidth={340} />
      </footer>
    </div>
  );
};
