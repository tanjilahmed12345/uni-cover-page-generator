import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { PAGE_W, layoutBits } from '../shared/page';
import { withAlpha, mix } from '../shared/color';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';
import { Art, Course, DateLine, DocType, Parties, ProjectTitle, UniName } from './parts';

const CX = PAGE_W / 2;
const CY = 214;
const RX = 180;
const RY = 58;
const ANGLES = [0, 60, 120];
const PLATE_R = 62;
const SIDE = 64;
const W = PAGE_W - SIDE * 2;

/** Point on an orbit ellipse (rotated by `deg` about the centre) at parameter `t` radians. */
function orbitPoint(deg: number, t: number): [number, number] {
  const a = (deg * Math.PI) / 180;
  const x = RX * Math.cos(t);
  const y = RY * Math.sin(t);
  return [CX + x * Math.cos(a) - y * Math.sin(a), CY + x * Math.sin(a) + y * Math.cos(a)];
}

/** Three tilted electron orbits around a nucleus (or the logo). Decorative only. */
const AtomArt: React.FC<{ orbit: string; electron: string; nucleus: string; nucleus2: string; showNucleus: boolean }> = ({ orbit, electron, nucleus, nucleus2, showNucleus }) => {
  const electrons: Array<[number, number]> = [[0, 0.9], [60, 3.6], [120, 5.5]];
  return (
    <>
      {ANGLES.map((a) => (
        <ellipse key={a} cx={CX} cy={CY} rx={RX} ry={RY} fill="none" stroke={orbit} strokeWidth={1.8} transform={`rotate(${a} ${CX} ${CY})`} />
      ))}
      {electrons.map(([a, t]) => {
        const [x, y] = orbitPoint(a, t);
        return (
          <g key={a}>
            <circle cx={x} cy={y} r={11} fill={withAlpha(electron, 0.22)} />
            <circle cx={x} cy={y} r={6.5} fill={electron} />
          </g>
        );
      })}
      {showNucleus && (
        <g>
          {[[-9, -6], [8, -9], [10, 8], [-8, 9], [0, 0]].map(([dx, dy], i) => (
            <circle key={i} cx={CX + dx} cy={CY + dy} r={13} fill={i % 2 ? nucleus2 : nucleus} stroke="none" opacity={0.95} />
          ))}
        </g>
      )}
    </>
  );
};

/** Centred cover under an atom whose orbits circle the logo, with the parties and date in a solid footer band. */
export const Atom: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo } = p;
  const { showLogo } = layoutBits(v, logo);
  const hasParties = buildSubmittedBy(p.data, v).length + buildSubmittedTo(p.data, v).length > 0;
  const bandText = palette.onPrimary;
  const bandSoft = mix(palette.onPrimary, palette.primary, 0.14);
  const hasBand = hasParties || v.submissionDate;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Art>
        <AtomArt orbit={withAlpha(palette.secondary, 0.85)} electron={palette.accent} nucleus={palette.primary} nucleus2={palette.secondary} showNucleus={!showLogo} />
      </Art>
      {showLogo && (
        <div
          style={{
            position: 'absolute',
            left: CX - PLATE_R,
            top: CY - PLATE_R,
            width: PLATE_R * 2,
            height: PLATE_R * 2,
            borderRadius: '50%',
            background: palette.paper,
            border: `3px solid ${palette.primary}`,
            boxSizing: 'border-box',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          <Logo logo={logo} visible={v.logo} maxSize={84} />
        </div>
      )}

      <div style={{ flex: 1, minHeight: 0, boxSizing: 'border-box', padding: `${CY + 178}px ${SIDE}px 28px`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
        <UniName p={p} width={W} size={32} align="center" maxLines={2} />
        <DocType p={p} variant="rules" align="center" maxWidth={W - 120} />
        <ProjectTitle p={p} width={W} size={36} align="center" maxLines={5} maxHeight={180} style={{ marginTop: 6 }} />
        <Course p={p} align="center" size={16} />
      </div>

      {hasBand && (
        <footer style={{ background: palette.primary, borderTop: `5px solid ${palette.accent}`, padding: `30px ${SIDE}px 44px`, display: 'flex', flexDirection: 'column', gap: 22 }}>
          <Parties
            p={p}
            gap={0}
            nameSize={18}
            rowSize={14}
            titleColor={bandText}
            nameColor={bandText}
            rowColor={bandSoft}
            labelColor={bandText}
            headStyle={{ paddingBottom: 6, borderBottom: `1px solid ${withAlpha(bandText, 0.45)}` }}
            columnStyle={(i) => ({ padding: i === 0 ? '0 28px 0 0' : '0 0 0 28px', borderLeft: i > 0 ? `1px solid ${withAlpha(bandText, 0.35)}` : undefined })}
          />
          {v.submissionDate && (
            <DateLine p={p} align="center" ruleWidth={W} textColor={bandText} valueColor={bandText} ruleColor={withAlpha(bandText, 0.5)} />
          )}
        </footer>
      )}
    </div>
  );
};
