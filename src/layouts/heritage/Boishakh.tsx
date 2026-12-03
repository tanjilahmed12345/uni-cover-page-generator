import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';
import { Art, Course, DateLine, DocType, Parties, ProjectTitle, UniName } from './parts';
import { diamond, r1 } from './geo';

const SIDE = 92;
const CONTENT_W = PAGE_W - SIDE * 2;
const BAND_Y = 452;
const BAND_H = 96;
const TILT = -4;
const UNIT = 72;

/** One repeating unit of the festive band: a sun disc, then a lozenge, separated by dots. */
const Unit: React.FC<{ k: number; ink: string; accent: string }> = ({ k, ink, accent }) => {
  const x = k * UNIT;
  const y = BAND_Y;
  const sun = k % 2 === 0;
  return (
    <g>
      {sun ? (
        <g>
          <circle cx={x} cy={y} r={13} fill={accent} />
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i / 12) * Math.PI * 2;
            return <line key={i} x1={r1(x + Math.cos(a) * 19)} y1={r1(y + Math.sin(a) * 19)} x2={r1(x + Math.cos(a) * 29)} y2={r1(y + Math.sin(a) * 29)} stroke={ink} strokeWidth={3} strokeLinecap="round" />;
          })}
        </g>
      ) : (
        <g>
          <path d={diamond(x, y, 34, 52)} fill="none" stroke={ink} strokeWidth={2.6} />
          <path d={diamond(x, y, 14, 22)} fill={accent} />
        </g>
      )}
      <circle cx={x + UNIT / 2} cy={y - 15} r={3.4} fill={ink} />
      <circle cx={x + UNIT / 2} cy={y + 15} r={3.4} fill={ink} />
    </g>
  );
};

/** Pohela Boishakh cover: a tilted festive pattern band, centred title and a colour-block footer for the parties. */
export const Boishakh: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const hasFooter = v.submissionDate || buildSubmittedBy(p.data, v).length + buildSubmittedTo(p.data, v).length > 0;
  const zig: string[] = [];
  for (let x = 0; x < PAGE_W + 20; x += 20) zig.push(`${x},14 ${x + 10},0 ${x + 20},14`);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <g transform={`rotate(${TILT} ${PAGE_W / 2} ${BAND_Y})`}>
          <rect x={-80} y={BAND_Y - BAND_H / 2 - 13} width={PAGE_W + 160} height={3} fill={palette.accent} />
          <rect x={-80} y={BAND_Y - BAND_H / 2} width={PAGE_W + 160} height={BAND_H} fill={palette.primary} />
          <rect x={-80} y={BAND_Y - BAND_H / 2 + 6} width={PAGE_W + 160} height={2} fill={palette.accent} />
          <rect x={-80} y={BAND_Y + BAND_H / 2 - 8} width={PAGE_W + 160} height={2} fill={palette.accent} />
          <rect x={-80} y={BAND_Y + BAND_H / 2 + 10} width={PAGE_W + 160} height={3} fill={palette.accent} />
          {Array.from({ length: 14 }, (_, i) => (
            <Unit key={i} k={i - 1} ink={palette.onPrimary} accent={palette.accent} />
          ))}
        </g>
      </Art>

      <header
        style={{
          position: 'absolute',
          top: 50,
          left: 0,
          width: '100%',
          boxSizing: 'border-box',
          padding: `0 ${SIDE}px`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
          textAlign: 'center',
        }}
      >
        {showLogo && <Logo logo={logo} visible={v.logo} maxSize={96} />}
        <UniName p={p} width={CONTENT_W} size={33} />
        <DocType p={p} variant="plain" maxWidth={CONTENT_W - 140} />
      </header>

      <div
        style={{
          position: 'absolute',
          left: 0,
          top: BAND_Y + 86,
          width: '100%',
          bottom: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <main style={{ flex: 1, minHeight: 0, boxSizing: 'border-box', padding: `10px ${SIDE}px 18px`, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 12, textAlign: 'center' }}>
          <ProjectTitle p={p} width={CONTENT_W} size={30} maxHeight={170} />
          <Course p={p} />
        </main>

        {hasFooter && (
          <footer style={{ position: 'relative', background: palette.primary, padding: `30px ${SIDE}px 48px`, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 16 }}>
            <svg aria-hidden="true" data-allow-overflow width={PAGE_W} height={14} viewBox={`0 0 ${PAGE_W} 14`} style={{ position: 'absolute', left: 0, top: -13, display: 'block' }}>
              <polygon points={`0,14 ${zig.join(' ')} ${PAGE_W},14`} fill={palette.primary} />
            </svg>
            <Parties
              p={p}
              gap={0}
              nameSize={17}
              rowSize={14}
              titleColor={palette.onPrimary}
              nameColor={palette.onPrimary}
              rowColor={palette.onPrimary}
              columnStyle={(i) => ({
                padding: i === 0 ? '0 24px 0 0' : '0 0 0 24px',
                borderLeft: i > 0 ? `2px solid ${palette.accent}` : undefined,
              })}
            />
            <DateLine p={p} color={palette.onPrimary} valueColor={palette.onPrimary} ruleWidth={CONTENT_W} />
          </footer>
        )}
      </div>
    </div>
  );
};
