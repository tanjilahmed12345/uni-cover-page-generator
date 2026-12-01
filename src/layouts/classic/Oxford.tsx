import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { DateLine, DocType, PartyInline, ProjectTitle, UniName } from './parts';
import { courseRows, labelStyle, partyBy, partyTo } from './helpers';
import { logoShown } from '../shared/page';

const LEFT = 118;
const RIGHT = 62;
const WIDTH = 794 - LEFT - RIGHT;
const LOGO = 112;

/** Oxford: left-aligned serif beside a tall vertical rule, logo top right, ruled two-row table at the foot. */
export const Oxford: React.FC<LayoutProps> = (p) => {
  const { data, visibility: v, palette, fonts, logo } = p;
  const course = courseRows(p);
  const rows = [
    { title: 'Submitted by', items: partyBy(p) },
    { title: 'Submitted to', items: partyTo(p) },
  ].filter((r) => r.items.length > 0);
  const hasTitle = v.projectTitle && data.projectTitle.trim() !== '';
  const showLogo = logoShown(p);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', boxSizing: 'border-box' }}>
      {/* tall vertical rule */}
      <div aria-hidden="true" style={{ position: 'absolute', left: 72, top: 60, bottom: 60, width: 4, background: palette.primary }} />
      <div aria-hidden="true" style={{ position: 'absolute', left: 83, top: 60, bottom: 60, width: 1, background: palette.accent }} />

      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          padding: `60px ${RIGHT}px 60px ${LEFT}px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          textAlign: 'left',
        }}
      >
        <header style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 28 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, flex: 1, minWidth: 0 }}>
            <UniName
              p={p}
              size={31}
              width={showLogo ? WIDTH - LOGO - 28 : WIDTH}
              maxLines={3}
              charWidth={0.6}
              weight={700}
              style={{ lineHeight: 1.2 }}
            />
            <DocType
              p={p}
              size={17}
              width={showLogo ? WIDTH - LOGO - 28 : WIDTH}
              family="body"
              charWidth={0.85}
              style={{ textTransform: 'uppercase', letterSpacing: '0.18em', fontWeight: 500, color: palette.muted }}
            />
          </div>
          <Logo logo={logo} visible={v.logo} maxSize={LOGO} />
        </header>

        <main style={{ display: 'flex', flexDirection: 'column', gap: 28, minHeight: 0 }}>
          {hasTitle && <div aria-hidden="true" style={{ width: 64, height: 5, background: palette.accent }} />}
          <ProjectTitle p={p} size={50} width={WIDTH} maxLines={6} maxHeight={330} charWidth={0.56} style={{ lineHeight: 1.18 }} />
          {course.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {course.map((row) => (
                <p key={row.key} style={{ margin: 0, fontFamily: fonts.body, fontSize: 19, fontStyle: 'italic', color: palette.ink, lineHeight: 1.3, overflowWrap: 'anywhere' }}>
                  <span style={{ ...labelStyle(p, 12), fontStyle: 'normal', display: 'inline-block', width: 118 }}>{row.label}</span>
                  {row.value}
                </p>
              ))}
            </div>
          )}
        </main>

        <footer style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {rows.length > 0 && (
            <div style={{ borderTop: `2px solid ${palette.primary}`, borderBottom: `2px solid ${palette.primary}` }}>
              {rows.map((row, i) => (
                <div
                  key={row.title}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '128px minmax(0, 1fr)',
                    columnGap: 16,
                    padding: '14px 0',
                    borderTop: i > 0 ? `1px solid ${palette.accent}` : undefined,
                    alignItems: 'baseline',
                  }}
                >
                  <span style={labelStyle(p, 12.5, palette.primary)}>{row.title}</span>
                  <PartyInline p={p} items={row.items} align="left" nameSize={20} rowSize={16} />
                </div>
              ))}
            </div>
          )}
          <DateLine p={p} align="left" size={17} />
        </footer>
      </div>
    </div>
  );
};
