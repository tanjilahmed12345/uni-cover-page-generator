import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { layoutBits } from '../shared/page';
import { withAlpha } from '../shared/color';
import { Course, DocType, LOGO_MAX, MONO, Parties, ProjectTitle, UniName, hasParties } from './parts';

const FRAME = 34;
const BW = 8;
const INNER_W = 794 - 2 * (FRAME + BW + 38);

const HEART = ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...'];
const STAR = ['...#...', '...#...', '..###..', '#######', '.#####.', '.##.##.', '.#...#.'];
const ROBOT = ['...#.#...', '...#.#...', '.#######.', '#.#####.#', '#.#.#.#.#', '#########', '.#.....#.', '.#.....#.'];

/** Renders a bitmap (rows of '#'/'.') as crisp square pixels. */
const Sprite: React.FC<{ rows: string[]; px: number; color: string }> = ({ rows, px, color }) => (
  <svg aria-hidden="true" width={rows[0].length * px} height={rows.length * px} viewBox={`0 0 ${rows[0].length} ${rows.length}`} shapeRendering="crispEdges" style={{ display: 'block', flexShrink: 0 }}>
    {rows.flatMap((row, y) => Array.from(row).map((c, x) => (c === '#' ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={color} /> : null)))}
  </svg>
);

const stepped = (s: number) =>
  `polygon(0 ${s}px, ${s}px ${s}px, ${s}px 0, calc(100% - ${s}px) 0, calc(100% - ${s}px) ${s}px, 100% ${s}px, 100% calc(100% - ${s}px), calc(100% - ${s}px) calc(100% - ${s}px), calc(100% - ${s}px) 100%, ${s}px 100%, ${s}px calc(100% - ${s}px), 0 calc(100% - ${s}px))`;

/** Chunky pixel-cornered box: a stepped outer shape in the border colour with a stepped inner fill and a hard shadow. */
const PixelBox: React.FC<{ border: string; fill: string; shadow?: string; bw?: number; step?: number; style?: React.CSSProperties; innerStyle?: React.CSSProperties; children: React.ReactNode }> = ({ border, fill, shadow, bw = 4, step = 4, style, innerStyle, children }) => (
  <div style={{ filter: shadow ? `drop-shadow(5px 5px 0 ${shadow})` : undefined, ...style }}>
    <div style={{ background: border, clipPath: stepped(step), padding: bw }}>
      <div style={{ background: fill, clipPath: stepped(step), ...innerStyle }}>{children}</div>
    </div>
  </div>
);

/** 8-bit game-screen cover: stepped pixel frame, banner, dialog-box title, player cards, ground strip with sprites. */
export const PixelFrame: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, logo, options, data } = p;
  const { showLogo } = layoutBits(v, logo);
  const shadow = withAlpha(palette.primary, 0.25);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', background: palette.paper }}>
      <PixelBox border={palette.primary} fill={palette.paper} bw={BW} step={BW} style={{ position: 'absolute', left: FRAME, top: FRAME, right: FRAME, bottom: FRAME }} innerStyle={{ height: '100%' }}>
        <span />
      </PixelBox>
      <div style={{ position: 'absolute', left: FRAME + BW + 8, top: FRAME + BW + 8, right: FRAME + BW + 8, bottom: FRAME + BW + 8, border: `2px dotted ${withAlpha(palette.secondary, 0.7)}`, pointerEvents: 'none' }} />

      <div style={{ position: 'absolute', left: FRAME + BW + 38, right: FRAME + BW + 38, top: FRAME + BW + 36, bottom: FRAME + BW + 28, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <PixelBox border={palette.primary} fill={palette.primary} shadow={shadow}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '14px 20px' }}>
            {showLogo && (
              <span style={{ background: palette.paper, padding: 6, display: 'flex' }}>
                <Logo logo={logo} visible={v.logo} maxSize={Math.min(LOGO_MAX, 60)} />
              </span>
            )}
            <UniName p={p} width={INNER_W - 8 - 40 - (showLogo ? 90 : 0)} size={24} maxLines={2} color={palette.onPrimary} align={showLogo ? 'left' : 'center'} style={{ flex: 1, minWidth: 0 }} />
          </div>
        </PixelBox>

        {v.documentType && (
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <PixelBox border={palette.primary} fill={palette.paperAlt} shadow={shadow} style={{ maxWidth: '100%' }}>
              <DocType p={p} variant="plain" align="center" size={13} color={palette.primary} style={{ padding: '9px 20px' }} />
            </PixelBox>
          </div>
        )}

        <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 18 }}>
          {v.projectTitle && (
            <PixelBox border={palette.primary} fill={palette.paperAlt} shadow={shadow} bw={5} step={5}>
              <div style={{ position: 'relative', padding: '28px 28px 34px' }}>
                <ProjectTitle p={p} width={INNER_W - 10 - 56 - 10} size={30} align="center" family="body" maxHeight={220} maxLines={6} charWidth={0.66} style={{ paddingBottom: 4 }} />
                <span style={{ position: 'absolute', right: 14, bottom: 10, display: 'flex' }}>
                  <svg aria-hidden="true" width={16} height={12} viewBox="0 0 8 6" shapeRendering="crispEdges">
                    <path d="M0 0H8V2H6V4H4V6H2V4H0V2Z M0 0" fill={palette.accent} />
                  </svg>
                </span>
              </div>
            </PixelBox>
          )}
          <Course p={p} align="center" size={15} />
        </div>

        {hasParties(p) && (
          <Parties
            p={p}
            gap={20}
            nameSize={16}
            rowSize={13.5}
            titleText={(t, i) => `P${i + 1} ${t}`}
            titleColor={palette.onPrimary}
            titleStyle={{ background: palette.primary, margin: '0 -14px 10px', padding: '6px 14px' }}
            columnStyle={() => ({ background: palette.paperAlt, border: `4px solid ${palette.primary}`, padding: '0 14px 14px', boxSizing: 'border-box', boxShadow: `5px 5px 0 ${shadow}` })}
          />
        )}

        {v.submissionDate && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            {options.dateBorder && <span style={{ width: 260, height: 4, background: palette.accent }} />}
            <p style={{ margin: 0, fontFamily: MONO, fontSize: 15, fontWeight: 700, color: palette.ink, textAlign: 'center', overflowWrap: 'anywhere' }}>
              Submission Date: <span style={{ color: palette.primary }}>{data.submissionDate}</span>
            </p>
          </div>
        )}

        <div aria-hidden="true" style={{ height: 44, flexShrink: 0, position: 'relative', boxSizing: 'border-box', paddingBottom: 10, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <Sprite rows={HEART} px={4} color={palette.accent} />
          <div style={{ position: 'absolute', left: 60, right: 60, bottom: 10, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <Sprite rows={ROBOT} px={4} color={palette.primary} />
            <Sprite rows={STAR} px={4} color={palette.secondary} />
          </div>
          <Sprite rows={HEART} px={4} color={palette.accent} />
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 8, backgroundImage: `repeating-linear-gradient(90deg, ${palette.primary} 0 24px, ${palette.secondary} 24px 48px)` }} />
        </div>
      </div>
    </div>
  );
};
