import React from 'react';
import type { LayoutProps } from '../types';
import { CourseBlock, DocType, Hair, Label, LogoTile, Party, ProjectTitle, UniversityName } from './parts';
import { derive } from './helpers';

const PAD_X = 64;
const CONTENT_W = 794 - PAD_X * 2;
const BAND_H = 314;

/** Content on top; a solid primary footer band (about 28%) holds submitted by, submitted to and the date. */
export const ModernBand: React.FC<LayoutProps> = (p) => {
  const { palette, fonts, data } = p;
  const d = derive(p);
  const colors = { title: palette.onPrimary, name: palette.onPrimary, row: palette.onPrimary, label: palette.onPrimary };
  const cols = [
    { key: 'by', title: 'Submitted by', items: d.by },
    { key: 'to', title: 'Submitted to', items: d.to },
  ].filter((c) => c.items.length > 0);
  const hasBand = cols.length > 0 || d.hasDate;

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div
        style={{
          flex: 1,
          minHeight: 0,
          boxSizing: 'border-box',
          padding: `56px ${PAD_X}px 40px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 24,
        }}
      >
        <header style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          {(d.hasLogo || d.hasUni) && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
              <LogoTile p={p} maxSize={84} pad={0} radius={0} style={{ background: 'transparent' }} />
              {d.hasUni && (
                <UniversityName p={p} color={palette.primary} size={24} width={d.hasLogo ? CONTENT_W - 106 : CONTENT_W} maxLines={3} charWidth={0.6} />
              )}
            </div>
          )}
          {(d.hasLogo || d.hasUni) && d.hasDoc && <Hair color={palette.ink} opacity={0.18} />}
          {d.hasDoc && <DocType p={p} color={palette.muted} size={13} />}
        </header>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 28, minHeight: 0 }}>
          {d.hasTitle && (
            <div style={{ display: 'flex', gap: 22 }}>
              <div aria-hidden="true" style={{ width: 8, background: palette.accent, borderRadius: 4, flexShrink: 0 }} />
              <ProjectTitle p={p} color={palette.ink} size={48} width={CONTENT_W - 30} maxLines={6} maxHeight={300} charWidth={0.6} />
            </div>
          )}
          {d.hasCourse && (
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 18, paddingLeft: 30 }}>
              <Label fonts={fonts} color={palette.primary} style={{ flexShrink: 0 }}>
                Course
              </Label>
              <CourseBlock p={p} d={d} codeColor={palette.ink} titleColor={palette.muted} codeSize={20} titleSize={16} />
            </div>
          )}
        </div>
      </div>

      {hasBand && (
        <footer
          style={{
            position: 'relative',
            flexShrink: 0,
            minHeight: BAND_H,
            boxSizing: 'border-box',
            background: palette.primary,
            padding: `40px ${PAD_X}px 38px`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 22,
          }}
        >
          <div aria-hidden="true" style={{ position: 'absolute', top: 0, left: 0, width: 160, height: 8, background: palette.accent }} />
          {cols.length > 0 && (
            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols.length}, minmax(0, 1fr))`, gap: 44 }}>
              {cols.map((c) => (
                <Party key={c.key} fonts={fonts} title={c.title} items={c.items} colors={colors} nameSize={18} rowSize={14} gap={3} titleOpacity={0.7} />
              ))}
            </div>
          )}
          {d.hasDate && (
            <div>
              {p.options.dateBorder ? (
                <Hair color={palette.onPrimary} opacity={0.5} thickness={2} style={{ marginBottom: 12 }} />
              ) : null}
              <p style={{ margin: 0, fontSize: 15, fontWeight: 600, color: palette.onPrimary }}>
                <span style={{ fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', fontSize: 11, color: palette.onPrimary, opacity: 0.7, marginRight: 14 }}>
                  Submitted
                </span>
                {data.submissionDate}
              </p>
            </div>
          )}
        </footer>
      )}
    </div>
  );
};
