import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { layoutBits } from '../shared/page';
import { mix, withAlpha } from '../shared/color';
import { Art, Course, DocType, Parties, ProjectTitle, UniName } from './parts';

const SX = 107;
const SY = 64;
const SW = 580;
const SH = 626;
const INSET = 46;
const IN_W = SW - INSET * 2; // 488
const IN_H = SH - INSET * 2; // 534
const PM = { x: 632, y: 776, r: 92 };

/** A perforated postage stamp holding the cover, with a postmark ring carrying the date and parties as an address block. */
export const PostageStamp: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, fonts, logo } = p;
  const { showLogo, hasCourse } = layoutBits(v, logo);
  const holes: React.ReactNode[] = [];
  const nx = 26;
  const ny = 28;
  for (let i = 0; i <= nx; i += 1) {
    const x = SX + (SW / nx) * i;
    holes.push(<circle key={`t${i}`} cx={x} cy={SY} r={6.5} fill={palette.paper} />);
    holes.push(<circle key={`b${i}`} cx={x} cy={SY + SH} r={6.5} fill={palette.paper} />);
  }
  for (let j = 1; j < ny; j += 1) {
    const y = SY + (SH / ny) * j;
    holes.push(<circle key={`l${j}`} cx={SX} cy={y} r={6.5} fill={palette.paper} />);
    holes.push(<circle key={`r${j}`} cx={SX + SW} cy={y} r={6.5} fill={palette.paper} />);
  }
  const ink = withAlpha(palette.primary, 0.9);
  const ticks: React.ReactNode[] = [];
  for (let i = 0; i < 36; i += 1) {
    const a = (i / 36) * Math.PI * 2;
    ticks.push(<line key={i} x1={PM.x + Math.cos(a) * (PM.r - 12)} y1={PM.y + Math.sin(a) * (PM.r - 12)} x2={PM.x + Math.cos(a) * (PM.r - 4)} y2={PM.y + Math.sin(a) * (PM.r - 4)} stroke={ink} strokeWidth={1.5} />);
  }
  const sky = mix(palette.paperAlt, palette.secondary, 0.35);
  const base = palette.primary;
  const cols = [-39, -13, 13, 39].map((dx) => IN_W / 2 + dx - 6);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Art>
        <rect x={SX} y={SY} width={SW} height={SH} fill={palette.paperAlt} />
        {holes}
        <rect x={SX + 22} y={SY + 22} width={SW - 44} height={SH - 44} fill="none" stroke={palette.primary} strokeWidth={2.5} />
        <rect x={SX + 29} y={SY + 29} width={SW - 58} height={SH - 58} fill="none" stroke={palette.accent} strokeWidth={1.2} />
        {v.submissionDate && (
          <g>
            <circle cx={PM.x} cy={PM.y} r={PM.r} fill="none" stroke={ink} strokeWidth={3} />
            <circle cx={PM.x} cy={PM.y} r={PM.r - 16} fill="none" stroke={ink} strokeWidth={1.5} />
            {ticks}
          </g>
        )}
      </Art>

      <div style={{ position: 'absolute', left: SX + INSET, top: SY + INSET, width: IN_W, height: IN_H, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={50} />}
          <div style={{ minWidth: 0, flex: showLogo ? 1 : undefined, width: showLogo ? undefined : '100%' }}>
            <UniName p={p} width={showLogo ? IN_W - 64 : IN_W} size={21} align="center" maxLines={2} cw={0.6} lh={1.35} upper track="0.08em" />
          </div>
        </div>

        <svg aria-hidden="true" width={IN_W} height={112} viewBox={`0 0 ${IN_W} 112`} style={{ display: 'block', flexShrink: 0 }}>
          <rect width={IN_W} height={112} fill={sky} />
          <circle cx={IN_W / 2} cy={70} r={48} fill={palette.accent} />
          <rect x={IN_W / 2 - 62} y={96} width={124} height={16} fill={base} />
          <rect x={IN_W / 2 - 52} y={88} width={104} height={8} fill={base} />
          <path d={`M${IN_W / 2 - 54} 46 L${IN_W / 2} 20 L${IN_W / 2 + 54} 46 Z`} fill={base} />
          {cols.map((c) => (
            <rect key={c} x={c} y={50} width={12} height={38} fill={palette.paperAlt} stroke={base} strokeWidth={2} />
          ))}
          <rect x={0} y={108} width={IN_W} height={4} fill={palette.secondary} />
        </svg>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, minHeight: 0 }}>
          <ProjectTitle p={p} width={IN_W - 10} size={30} align="center" maxLines={5} maxHeight={172} cw={0.6} lh={1.4} />
          {hasCourse && <Course p={p} size={14} align="center" />}
        </div>

        {v.documentType ? (
          <DocType
            p={p}
            align="center"
            size={15}
            track="0.16em"
            color={palette.onPrimary}
            style={{ background: palette.primary, padding: '9px 14px', boxSizing: 'border-box' }}
          />
        ) : (
          <span />
        )}
      </div>

      <div style={{ position: 'absolute', left: SX, top: 730, width: 390 }}>
        <Parties
          p={p}
          direction="column"
          gap={14}
          nameSize={15}
          rowSize={13}
          titleSize={12}
          columnStyle={() => ({ borderBottom: `1.5px solid ${withAlpha(palette.muted, 0.5)}`, paddingBottom: 8 })}
        />
      </div>

      {v.submissionDate && (
        <div style={{ position: 'absolute', left: PM.x - 70, top: PM.y - 48, width: 140, height: 96, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
          <span style={{ fontFamily: fonts.body, fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: palette.muted }}>Submission Date</span>
          <span
            style={{
              fontFamily: fonts.heading,
              fontSize: 16,
              fontWeight: 700,
              lineHeight: 1.3,
              color: palette.primary,
              overflowWrap: 'anywhere',
              marginTop: 5,
              ...(p.options.dateBorder ? { borderTop: `2px solid ${palette.accent}`, paddingTop: 6, width: 110 } : {}),
            }}
          >
            {p.data.submissionDate}
          </span>
        </div>
      )}
    </div>
  );
};
