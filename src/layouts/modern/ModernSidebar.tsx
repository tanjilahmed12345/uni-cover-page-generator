import React from 'react';
import type { LayoutProps } from '../types';
import { CourseBlock, DateBlock, DocType, Hair, Label, LogoTile, Party, ProjectTitle, UniversityName } from './parts';
import { derive } from './helpers';
import { withAlpha } from '../shared/color';

const SIDEBAR_W = 270;
const SIDE_PAD = 30;
const MAIN_PAD_L = 52;
const MAIN_PAD_R = 48;
const MAIN_W = 794 - SIDEBAR_W - MAIN_PAD_L - MAIN_PAD_R;
const LABEL_COL = 104;

/** Full-height primary sidebar (logo, stacked university name, date) beside a title-led main column. */
export const ModernSidebar: React.FC<LayoutProps> = (p) => {
  const { palette, fonts } = p;
  const d = derive(p);
  const rows: { key: string; label: string; node: React.ReactNode }[] = [];
  if (d.hasCourse) rows.push({ key: 'course', label: 'Course', node: <CourseBlock p={p} d={d} codeColor={palette.primary} titleColor={palette.ink} codeSize={22} titleSize={15} /> });
  const partyColors = { title: palette.muted, name: palette.ink, row: palette.muted, label: palette.ink };
  if (d.by.length > 0) rows.push({ key: 'by', label: 'Submitted by', node: <Party fonts={fonts} title="" items={d.by} colors={partyColors} nameSize={17} rowSize={14} /> });
  if (d.to.length > 0) rows.push({ key: 'to', label: 'Submitted to', node: <Party fonts={fonts} title="" items={d.to} colors={partyColors} nameSize={17} rowSize={14} /> });

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex' }}>
      <aside
        data-allow-overflow
        style={{
          position: 'relative',
          width: SIDEBAR_W,
          flexShrink: 0,
          boxSizing: 'border-box',
          background: palette.primary,
          padding: `52px ${SIDE_PAD}px 48px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          overflow: 'hidden',
        }}
      >
        {[150, 210, 270].map((r) => (
          <div
            key={r}
            aria-hidden="true"
            data-allow-overflow
            style={{
              position: 'absolute',
              left: 20 - r,
              bottom: -r,
              width: r * 2,
              height: r * 2,
              boxSizing: 'border-box',
              borderRadius: '50%',
              border: `1.5px solid ${withAlpha(palette.onPrimary, 0.16)}`,
            }}
          />
        ))}
        <div style={{ position: 'absolute', top: 0, right: 0, bottom: 0, width: 8, background: palette.accent }} />

        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 26, minHeight: 0 }}>
          <LogoTile p={p} maxSize={96} pad={12} radius={16} />
          {d.hasUni && (
            <div>
              <UniversityName p={p} color={palette.onPrimary} size={25} width={SIDEBAR_W - SIDE_PAD * 2 - 14} maxLines={6} maxHeight={330} charWidth={0.6} />
              <div style={{ width: 44, height: 4, background: palette.accent, marginTop: 20 }} />
            </div>
          )}
        </div>

        <DateBlock
          p={p}
          d={d}
          label="Submitted on"
          labelColor={palette.onPrimary}
          labelOpacity={0.72}
          valueColor={palette.onPrimary}
          ruleColor={palette.onPrimary}
          style={{ position: 'relative' }}
        />
      </aside>

      <main
        style={{
          flex: 1,
          minWidth: 0,
          boxSizing: 'border-box',
          padding: `60px ${MAIN_PAD_R}px 52px ${MAIN_PAD_L}px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 28,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 26, minHeight: 0 }}>
          {d.hasDoc && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ width: 36, height: 5, background: palette.accent }} />
              <DocType p={p} color={palette.primary} size={13} />
            </div>
          )}
          {d.hasTitle && <ProjectTitle p={p} color={palette.ink} size={42} width={MAIN_W} maxLines={7} maxHeight={330} charWidth={0.6} />}
        </div>

        {rows.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {rows.map((row) => (
              <div key={row.key}>
                <Hair color={palette.ink} opacity={0.18} />
                <div style={{ display: 'flex', gap: 16, padding: '16px 0' }}>
                  <Label fonts={fonts} color={palette.primary} size={11} style={{ width: LABEL_COL, flexShrink: 0, paddingTop: 3 }}>
                    {row.label}
                  </Label>
                  <div style={{ flex: 1, minWidth: 0 }}>{row.node}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};
