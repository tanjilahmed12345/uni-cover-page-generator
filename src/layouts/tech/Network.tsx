import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { layoutBits } from '../shared/page';
import { withAlpha } from '../shared/color';
import { Art, Course, DateLine, DocType, LOGO_MAX, Parties, ProjectTitle, UniName, hasParties } from './parts';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';

const HUB = { x: 397, y: 150 };
/** Satellite nodes: x, y, radius. Kept inside x 64..730 and above y 262. */
const NODES: [number, number, number][] = [
  [92, 96, 8],
  [168, 58, 6],
  [236, 168, 10],
  [150, 232, 7],
  [84, 200, 5],
  [704, 100, 8],
  [632, 60, 6],
  [560, 176, 11],
  [650, 236, 7],
  [712, 192, 5],
];
const SPOKES = [0, 1, 2, 3, 5, 6, 7, 8];
const MESH: [number, number][] = [
  [0, 1],
  [0, 4],
  [2, 3],
  [3, 4],
  [1, 2],
  [5, 6],
  [5, 9],
  [7, 8],
  [8, 9],
  [6, 7],
];

/** Network graph header: a hub ring (holds the logo) with spokes and mesh; parties are two nodes joined by an edge that carries the date. */
export const Network: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const edge = withAlpha(palette.secondary, 0.7);
  const bothParties = buildSubmittedBy(p.data, v).length > 0 && buildSubmittedTo(p.data, v).length > 0;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        {MESH.map(([a, b]) => (
          <line key={`m${a}-${b}`} x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]} stroke={withAlpha(palette.secondary, 0.4)} strokeWidth={1.4} />
        ))}
        {SPOKES.map((i) => (
          <line key={`s${i}`} x1={HUB.x} y1={HUB.y} x2={NODES[i][0]} y2={NODES[i][1]} stroke={edge} strokeWidth={2} />
        ))}
        {NODES.map(([x, y, r], i) => (
          <g key={`n${i}`}>
            <circle cx={x} cy={y} r={r + 4} fill={palette.paper} />
            <circle cx={x} cy={y} r={r} fill={i % 3 === 0 ? palette.accent : i % 3 === 1 ? palette.secondary : palette.paper} stroke={palette.primary} strokeWidth={2} />
          </g>
        ))}
        <circle cx={HUB.x} cy={HUB.y} r={76} fill="none" stroke={withAlpha(palette.primary, 0.45)} strokeWidth={1.5} strokeDasharray="3 6" />
        <circle cx={HUB.x} cy={HUB.y} r={62} fill={palette.paper} stroke={palette.primary} strokeWidth={3} />
        {!showLogo && (
          <g stroke={palette.primary} strokeWidth={2.2} fill={palette.paper} strokeLinecap="round">
            <path d={`M${HUB.x - 22} ${HUB.y + 14} L${HUB.x} ${HUB.y - 18} L${HUB.x + 22} ${HUB.y + 14} Z`} fill="none" />
            <circle cx={HUB.x} cy={HUB.y - 18} r={7} fill={palette.accent} />
            <circle cx={HUB.x - 22} cy={HUB.y + 14} r={7} />
            <circle cx={HUB.x + 22} cy={HUB.y + 14} r={7} />
          </g>
        )}
      </Art>
      {showLogo && (
        <div style={{ position: 'absolute', left: HUB.x - 50, top: HUB.y - 50, width: 100, height: 100, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Logo logo={logo} visible={v.logo} maxSize={Math.min(LOGO_MAX, 88)} />
        </div>
      )}

      <div style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', boxSizing: 'border-box', padding: '282px 56px 56px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 22 }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, minHeight: 0 }}>
          <UniName p={p} width={640} size={30} maxLines={2} align="center" />
          <DocType p={p} variant="pill" align="center" maxWidth={600} size={12.5} />
          <div style={{ height: 6 }} />
          <ProjectTitle p={p} width={640} size={35} align="center" maxHeight={190} maxLines={5} />
          <Course p={p} align="center" size={15} />
        </div>

        {(hasParties(p) || v.submissionDate) && (
          <div style={{ display: 'flex', alignItems: 'stretch', justifyContent: 'center', gap: 0 }}>
            {hasParties(p) && (
              <Parties
                p={p}
                gap={0}
                nameSize={16}
                rowSize={13.5}
                style={{ display: 'contents' }}
                columnStyle={(i) => ({
                  flex: '0 0 252px',
                  boxSizing: 'border-box',
                  background: palette.paperAlt,
                  border: `2px solid ${palette.primary}`,
                  borderRadius: 14,
                  padding: '14px 16px 16px',
                  order: i === 0 ? 0 : 2,
                })}
              />
            )}
            <div style={{ order: 1, flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              {bothParties ? (
                <svg aria-hidden="true" width="100%" height={26} viewBox="0 0 180 26" preserveAspectRatio="none" style={{ display: 'block', marginTop: 14 }}>
                  <line x1={0} y1={13} x2={180} y2={13} stroke={palette.primary} strokeWidth={2.5} vectorEffect="non-scaling-stroke" />
                </svg>
              ) : null}
              <div style={{ marginTop: bothParties ? -19 : 0, width: 14, height: 14, borderRadius: 7, background: palette.accent, border: `3px solid ${palette.primary}`, boxSizing: 'border-box', flexShrink: 0, boxShadow: `0 0 0 4px ${palette.paper}` }} />
              <div style={{ marginTop: 10, textAlign: 'center' }}>
                <DateLine p={p} align="center" ruleWidth={130} size={14.5} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }} />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
