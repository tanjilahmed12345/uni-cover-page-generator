import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { DateLine, DocType, PartyLines, ProjectTitle, UniName } from './parts';
import { courseRows, labelStyle, partyBy, partyTo } from './helpers';
import { DiamondRule } from '../shared/decor';
import { logoShown } from '../shared/page';

const SIDE = 64;
const WIDTH = 794 - SIDE * 2;

/** Royal band: a broad full-bleed primary band across the middle holds the title; logo above, details below. */
export const RoyalBand: React.FC<LayoutProps> = (p) => {
  const { data, visibility: v, palette, fonts, logo } = p;
  const course = courseRows(p);
  const hasTitle = v.projectTitle && data.projectTitle.trim() !== '';
  const hasDoc = v.documentType && data.documentType.trim() !== '';
  const showBand = hasTitle || hasDoc;
  const showTop = logoShown(p) || v.universityName;
  const parties = [
    { title: 'Submitted by', items: partyBy(p) },
    { title: 'Submitted to', items: partyTo(p) },
  ].filter((x) => x.items.length > 0);

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        padding: '58px 0 54px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      {showTop ? (
        <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, padding: `0 ${SIDE}px`, textAlign: 'center' }}>
          <Logo logo={logo} visible={v.logo} maxSize={116} />
          <UniName p={p} size={33} width={WIDTH} charWidth={0.6} style={{ letterSpacing: '0.02em' }} />
          <DiamondRule line={palette.accent} gem={palette.primary} width={220} />
        </header>
      ) : (
        <div />
      )}

      {showBand && (
        <section
          style={{
            background: palette.primary,
            padding: '12px 0',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'stretch',
          }}
        >
          <div
            style={{
              margin: '0 24px',
              borderTop: `1px solid ${palette.accent}`,
              borderBottom: `1px solid ${palette.accent}`,
              padding: '26px 52px 30px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 18,
              textAlign: 'center',
            }}
          >
            <DocType
              p={p}
              size={18}
              width={WIDTH - 40}
              family="body"
              charWidth={0.85}
              style={{ color: palette.onPrimary, textTransform: 'uppercase', letterSpacing: '0.26em', fontWeight: 500 }}
            />
            {hasDoc && hasTitle && <div aria-hidden="true" style={{ width: 70, height: 2, background: palette.accent }} />}
            <ProjectTitle p={p} size={40} width={WIDTH - 40} maxLines={5} maxHeight={210} charWidth={0.56} color={palette.onPrimary} />
          </div>
        </section>
      )}

      <div style={{ padding: `0 ${SIDE}px`, display: 'flex', flexDirection: 'column', gap: 22 }}>
        {course.length > 0 && (
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', columnGap: 36, rowGap: 4, textAlign: 'center' }}>
            {course.map((row) => (
              <p key={row.key} style={{ margin: 0, fontFamily: fonts.body, fontSize: 18.5, color: palette.ink, lineHeight: 1.3, overflowWrap: 'anywhere' }}>
                <span style={{ ...labelStyle(p, 12), marginRight: 10 }}>{row.label}</span>
                {row.value}
              </p>
            ))}
          </div>
        )}
        {parties.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${parties.length}, minmax(0, 1fr))`, columnGap: 20 }}>
            {parties.map((x) => (
              <div
                key={x.title}
                style={{
                  minWidth: 0,
                  background: palette.paperAlt,
                  borderLeft: `4px solid ${palette.primary}`,
                  padding: '14px 18px 16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <span style={labelStyle(p, 12, palette.primary)}>{x.title}</span>
                <PartyLines p={p} items={x.items} nameSize={19} rowSize={15.5} gap={2} />
              </div>
            ))}
          </div>
        )}
        <DateLine p={p} size={17} width={320} style={{ alignSelf: 'center' }} />
      </div>
    </div>
  );
};
