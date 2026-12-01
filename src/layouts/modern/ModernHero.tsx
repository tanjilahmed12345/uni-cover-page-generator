import React from 'react';
import type { LayoutProps } from '../types';
import { CourseBlock, DateBlock, DocType, Hair, LogoTile, Party, ProjectTitle, UniversityName } from './parts';
import { derive } from './helpers';
import { withAlpha } from '../shared/color';

const HERO_H = 505;
const PAD_X = 56;
const CONTENT_W = 794 - PAD_X * 2;

/** Top 45% solid hero block with a huge title; the logo tile straddles its bottom edge; details in two columns below. */
export const ModernHero: React.FC<LayoutProps> = (p) => {
  const { palette, fonts } = p;
  const d = derive(p);
  const colors = { title: palette.primary, name: palette.ink, row: palette.muted, label: palette.ink };
  const hasParties = d.by.length > 0 || d.to.length > 0;
  const cols = [
    { key: 'by', title: 'Submitted by', items: d.by },
    { key: 'to', title: 'Submitted to', items: d.to },
  ].filter((c) => c.items.length > 0);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <div
        data-allow-overflow
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: HERO_H,
          boxSizing: 'border-box',
          background: palette.primary,
          padding: `50px ${PAD_X}px 84px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 20,
          overflow: 'hidden',
        }}
      >
        <div aria-hidden="true" style={{ position: 'absolute', top: -120, right: -110, width: 300, height: 300, borderRadius: '50%', background: palette.accent }} />
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: -74,
            right: -64,
            width: 208,
            height: 208,
            boxSizing: 'border-box',
            borderRadius: '50%',
            border: `2px solid ${withAlpha(palette.primary, 0.35)}`,
          }}
        />

        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 540 }}>
          {d.hasUni && <UniversityName p={p} color={palette.onPrimary} size={21} width={540} maxLines={2} charWidth={0.6} />}
          {d.hasDoc && <DocType p={p} color={palette.onPrimary} opacity={0.8} size={12} />}
        </div>

        {d.hasTitle && (
          <div style={{ position: 'relative' }}>
            <div style={{ width: 56, height: 6, background: palette.accent, marginBottom: 22 }} />
            <ProjectTitle p={p} color={palette.onPrimary} size={58} width={CONTENT_W} maxLines={5} maxHeight={240} charWidth={0.6} />
          </div>
        )}
      </div>

      <LogoTile
        p={p}
        maxSize={104}
        pad={14}
        radius={22}
        style={{
          position: 'absolute',
          right: PAD_X,
          top: HERO_H,
          transform: 'translateY(-50%)',
          border: `1px solid ${withAlpha(palette.ink, 0.1)}`,
          borderBottom: `4px solid ${withAlpha(palette.ink, 0.14)}`,
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: HERO_H,
          left: 0,
          right: 0,
          bottom: 0,
          boxSizing: 'border-box',
          padding: `42px ${PAD_X}px 52px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 24,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 30, minHeight: 0 }}>
          {d.hasCourse && (
            <div style={{ maxWidth: 520 }}>
              <CourseBlock p={p} d={d} codeColor={palette.primary} titleColor={palette.ink} codeSize={26} titleSize={17} />
            </div>
          )}
          {hasParties && (
            <div>
              <Hair color={palette.ink} opacity={0.18} />
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: `repeat(${cols.length}, minmax(0, 1fr))`,
                  gap: 36,
                  paddingTop: 22,
                }}
              >
                {cols.map((c) => (
                  <Party key={c.key} fonts={fonts} title={c.title} items={c.items} colors={colors} nameSize={19} rowSize={15} />
                ))}
              </div>
            </div>
          )}
        </div>
        <DateBlock p={p} d={d} labelColor={palette.primary} valueColor={palette.ink} ruleColor={palette.primary} size={17} />
      </div>
    </div>
  );
};
