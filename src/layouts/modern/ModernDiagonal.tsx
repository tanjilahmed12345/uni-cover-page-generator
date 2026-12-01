import React from 'react';
import type { LayoutProps } from '../types';
import { CourseBlock, DateBlock, DocType, LogoTile, Party, ProjectTitle, UniversityName } from './parts';
import { derive } from './helpers';
import { PAGE_H, PAGE_W } from '../shared/page';

const PAD_X = 56;
/** Height of the diagonal edge at the left and right page borders. */
const EDGE_LEFT = 730;
const EDGE_RIGHT = 500;
const STRIPE = 16;

/** Page cut by a diagonal: title on the primary area above, details on the paper area below. */
export const ModernDiagonal: React.FC<LayoutProps> = (p) => {
  const { palette, fonts } = p;
  const d = derive(p);
  const colors = { title: palette.primary, name: palette.ink, row: palette.muted, label: palette.ink };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <svg aria-hidden="true" width={PAGE_W} height={PAGE_H} viewBox={`0 0 ${PAGE_W} ${PAGE_H}`} style={{ position: 'absolute', top: 0, left: 0 }}>
        <polygon points={`0,0 ${PAGE_W},0 ${PAGE_W},${EDGE_RIGHT} 0,${EDGE_LEFT}`} fill={palette.primary} />
        <polygon
          points={`0,${EDGE_LEFT} ${PAGE_W},${EDGE_RIGHT} ${PAGE_W},${EDGE_RIGHT + STRIPE} 0,${EDGE_LEFT + STRIPE}`}
          fill={palette.accent}
        />
      </svg>

      {/* Coloured area: identity and title */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: PAD_X,
          width: PAGE_W - PAD_X * 2,
          height: 456,
          boxSizing: 'border-box',
          paddingTop: 52,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 18,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 22 }}>
          <LogoTile p={p} maxSize={80} pad={10} radius={16} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, minWidth: 0, paddingTop: 4 }}>
            {d.hasUni && <UniversityName p={p} color={palette.onPrimary} size={22} width={460} maxLines={2} charWidth={0.6} />}
            {d.hasDoc && <DocType p={p} color={palette.onPrimary} opacity={0.82} size={12} style={{ maxWidth: 460 }} />}
          </div>
        </div>
        {d.hasTitle && (
          <div style={{ width: 620 }}>
            <div style={{ width: 56, height: 6, background: palette.accent, marginBottom: 22 }} />
            <ProjectTitle p={p} color={palette.onPrimary} size={50} width={620} maxLines={5} maxHeight={250} charWidth={0.6} />
          </div>
        )}
      </div>

      {/* Paper area: course on the upper right, parties below */}
      {d.hasCourse && (
        <div style={{ position: 'absolute', left: 452, top: 640, width: PAGE_W - PAD_X - 452 }}>
          <CourseBlock p={p} d={d} codeColor={palette.primary} titleColor={palette.ink} codeSize={28} titleSize={16} />
        </div>
      )}

      <div
        style={{
          position: 'absolute',
          left: PAD_X,
          width: PAGE_W - PAD_X * 2,
          top: 790,
          bottom: 50,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 18,
        }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: d.by.length > 0 && d.to.length > 0 ? '300px minmax(0, 1fr)' : 'minmax(0, 1fr)', columnGap: 48 }}>
          <Party fonts={fonts} title="Submitted by" items={d.by} colors={colors} nameSize={18} rowSize={14.5} />
          <Party fonts={fonts} title="Submitted to" items={d.to} colors={colors} nameSize={18} rowSize={14.5} />
        </div>
        <DateBlock p={p} d={d} labelColor={palette.primary} valueColor={palette.ink} ruleColor={palette.primary} size={17} />
      </div>
    </div>
  );
};
