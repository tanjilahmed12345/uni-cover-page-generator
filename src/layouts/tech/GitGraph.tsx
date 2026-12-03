import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { layoutBits } from '../shared/page';
import { withAlpha } from '../shared/color';
import { FieldList } from '../shared/fields';
import { buildSubmittedBy, buildSubmittedTo, type FieldItem } from '../shared/party';
import { Course, DocType, LOGO_MAX, MONO, ProjectTitle, UniName } from './parts';

const GUTTER = 112;
const TEXT_W = 794 - 56 - 56 - GUTTER;
const MAIN_X = 22;
const BY_X = 56;
const TO_X = 90;
const FORK_H = 40;

/** Commit-graph timeline: a main lane with nodes, a fork into two branches (by / to) and a merge, then a release tag. */
export const GitGraph: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, data, logo, options } = p;
  const { showLogo } = layoutBits(v, logo);
  const cMain = palette.primary;
  const cBy = palette.secondary;
  const cTo = palette.accent;
  const by = buildSubmittedBy(data, v);
  const to = buildSubmittedTo(data, v);
  const hasBranch = by.length > 0 || to.length > 0;

  const Meta: React.FC<{ hash: string; label: string }> = ({ hash, label }) => (
    <p style={{ margin: '0 0 6px', fontFamily: MONO, fontSize: 11.5, fontWeight: 600, color: palette.muted, letterSpacing: '0.04em' }}>
      <span style={{ color: palette.primary }}>{hash}</span> {label}
    </p>
  );
  const Node: React.FC<{ x: number; color: string; big?: boolean }> = ({ x, color, big }) => (
    <span
      aria-hidden="true"
      style={{
        position: 'absolute',
        left: x - (big ? 10 : 8),
        top: 1,
        width: big ? 20 : 16,
        height: big ? 20 : 16,
        boxSizing: 'border-box',
        borderRadius: 10,
        background: big ? palette.paper : color,
        border: `${big ? 5 : 3}px solid ${color}`,
        boxShadow: `0 0 0 4px ${palette.paper}`,
      }}
    />
  );
  const Row: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
    <div style={{ position: 'relative', paddingLeft: GUTTER, minHeight: 28, ...style }}>{children}</div>
  );
  const rows = (items: FieldItem[]) => (
    <FieldList items={items} gap={3} nameStyle={{ fontSize: 17, fontWeight: 700, color: palette.ink, lineHeight: 1.3 }} rowStyle={{ fontSize: 14, color: palette.muted, lineHeight: 1.35 }} labelStyle={{ color: palette.ink }} />
  );
  const lane = (x: number, color: string, top: number, bottom: number): React.ReactNode => (
    <span aria-hidden="true" style={{ position: 'absolute', left: x - 1.5, width: 3, top, bottom, background: color }} />
  );
  const Curve: React.FC<{ d: string; color: string }> = ({ d, color }) => (
    <path d={d} fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" />
  );

  return (
    <div style={{ width: '100%', height: '100%', boxSizing: 'border-box', padding: '56px 56px 56px', background: palette.paper }}>
      <div style={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        {/* the main lane runs the full height behind the rows */}
        <span aria-hidden="true" style={{ position: 'absolute', left: MAIN_X - 1.5, top: 10, bottom: 12, width: 3, background: cMain }} />

        <Row>
          <Node x={MAIN_X} color={cMain} />
          <Meta hash="a1f3c9e" label="init: university" />
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            {showLogo && <Logo logo={logo} visible={v.logo} maxSize={Math.min(LOGO_MAX, 72)} />}
            <UniName p={p} width={TEXT_W - (showLogo ? 88 : 0)} size={27} maxLines={2} style={{ minWidth: 0 }} />
          </div>
        </Row>

        {(v.documentType || v.courseCode || v.courseTitle) && (
          <Row>
            <Node x={MAIN_X} color={cMain} />
            <Meta hash="7e2d41a" label="docs: type and course" />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 8 }}>
              <DocType p={p} variant="tag" maxWidth={TEXT_W} size={13} />
              <Course p={p} size={14.5} />
            </div>
          </Row>
        )}

        {v.projectTitle && (
          <Row>
            <Node x={MAIN_X} color={palette.accent} big />
            <Meta hash="c04b88d" label="feat: project title" />
            <ProjectTitle p={p} width={TEXT_W - 4} size={31} maxHeight={200} maxLines={6} />
          </Row>
        )}

        {hasBranch && (
          <div style={{ position: 'relative' }}>
            {by.length > 0 && lane(BY_X, cBy, FORK_H, 0)}
            {to.length > 0 && lane(TO_X, cTo, FORK_H, 0)}
            <svg aria-hidden="true" width={GUTTER} height={FORK_H} viewBox={`0 0 ${GUTTER} ${FORK_H}`} style={{ position: 'absolute', left: 0, top: 0, display: 'block' }}>
              {by.length > 0 && <Curve d={`M${MAIN_X} 0 C${MAIN_X} ${FORK_H * 0.6}, ${BY_X} ${FORK_H * 0.4}, ${BY_X} ${FORK_H}`} color={cBy} />}
              {to.length > 0 && <Curve d={`M${MAIN_X} 0 C${MAIN_X} ${FORK_H * 0.7}, ${TO_X} ${FORK_H * 0.3}, ${TO_X} ${FORK_H}`} color={cTo} />}
            </svg>
            <div style={{ height: FORK_H }} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {by.length > 0 && (
                <Row>
                  <Node x={BY_X} color={cBy} />
                  <Meta hash="3b9f0c2" label="feat/submitted-by" />
                  {rows(by)}
                </Row>
              )}
              {to.length > 0 && (
                <Row>
                  <Node x={TO_X} color={cTo} />
                  <Meta hash="d58e17f" label="feat/submitted-to" />
                  {rows(to)}
                </Row>
              )}
            </div>
            <div style={{ position: 'relative', height: FORK_H, marginTop: 6 }}>
              {by.length > 0 && lane(BY_X, cBy, 0, FORK_H * 0.5)}
              {to.length > 0 && lane(TO_X, cTo, 0, FORK_H * 0.5)}
              <svg aria-hidden="true" width={GUTTER} height={FORK_H} viewBox={`0 0 ${GUTTER} ${FORK_H}`} style={{ position: 'absolute', left: 0, top: 0, display: 'block' }}>
                {by.length > 0 && <Curve d={`M${BY_X} 0 V${FORK_H * 0.1} C${BY_X} ${FORK_H * 0.7}, ${MAIN_X} ${FORK_H * 0.4}, ${MAIN_X} ${FORK_H}`} color={cBy} />}
                {to.length > 0 && <Curve d={`M${TO_X} 0 V${FORK_H * 0.1} C${TO_X} ${FORK_H * 0.8}, ${MAIN_X} ${FORK_H * 0.3}, ${MAIN_X} ${FORK_H}`} color={cTo} />}
              </svg>
            </div>
          </div>
        )}

        {v.submissionDate && (
          <Row>
            <span aria-hidden="true" data-allow-overflow style={{ position: 'absolute', left: 0, width: GUTTER - 6, top: 25, bottom: 0, background: palette.paper }} />
            <Node x={MAIN_X} color={cMain} big />
            <Meta hash="9f60ea3" label="release" />
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', ...(options.dateBorder ? { borderTop: `2px solid ${palette.accent}`, paddingTop: 10, maxWidth: 320 } : {}) }}>
              <span style={{ fontFamily: MONO, fontSize: 11.5, fontWeight: 700, color: palette.onPrimary, background: palette.primary, padding: '3px 9px', borderRadius: 4, border: `1px solid ${withAlpha(palette.primary, 0.9)}` }}>v1.0</span>
              <p style={{ margin: 0, fontSize: 15.5, fontWeight: 600, color: palette.ink, overflowWrap: 'anywhere' }}>
                Submission Date: <span style={{ color: palette.primary }}>{data.submissionDate}</span>
              </p>
            </div>
          </Row>
        )}
      </div>
    </div>
  );
};
