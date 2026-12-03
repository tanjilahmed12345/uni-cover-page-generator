import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { layoutBits } from '../shared/page';
import { mix, withAlpha } from '../shared/color';
import { FieldList } from '../shared/fields';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';
import { trackingFor } from '../shared/text';
import { Art, Course, LOGO_MAX, MONO, ProjectTitle, UniName } from './parts';

const W = 666;

/** A terminal window on the page: the fields are the output of prompt lines. */
export const Terminal: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, data, logo, fonts } = p;
  const { showLogo } = layoutBits(v, logo);
  const bg = palette.isDark ? palette.paperAlt : mix(palette.ink, palette.primary, 0.28);
  const fg = palette.isDark ? palette.ink : palette.paper;
  const dim = mix(fg, bg, 0.42);
  const prompt = palette.isDark ? palette.primary : palette.accent;
  const by = buildSubmittedBy(data, v);
  const to = buildSubmittedTo(data, v);

  const Cmd: React.FC<{ cmd: string }> = ({ cmd }) => (
    <p style={{ margin: '0 0 7px', fontFamily: MONO, fontSize: 12.5, color: dim, fontWeight: 600 }}>
      <span style={{ color: prompt }}>$</span> {cmd}
    </p>
  );
  const rows = (items: typeof by) => (
    <FieldList
      items={items}
      gap={3}
      nameStyle={{ fontSize: 17, fontWeight: 700, color: fg, lineHeight: 1.3 }}
      rowStyle={{ fontSize: 13.5, color: dim, lineHeight: 1.4 }}
      labelStyle={{ color: fg }}
    />
  );

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', background: palette.paper }}>
      <Art>
        {Array.from({ length: 30 }, (_, r) =>
          Array.from({ length: 33 }, (_, c) => <circle key={`${r}-${c}`} cx={20 + c * 24} cy={20 + r * 37} r={1.1} fill={withAlpha(palette.secondary, 0.35)} />),
        )}
      </Art>
      <div style={{ position: 'relative', width: '100%', height: '100%', boxSizing: 'border-box', padding: '56px 64px', display: 'flex', flexDirection: 'column', gap: 30 }}>
        <header style={{ display: 'flex', alignItems: 'center', gap: 18, background: palette.paper, boxShadow: `0 0 0 10px ${palette.paper}` }}>
          {showLogo && <Logo logo={logo} visible={v.logo} maxSize={Math.min(LOGO_MAX, 84)} />}
          <UniName p={p} width={showLogo ? W - 102 : W} size={30} maxLines={2} style={{ flex: 1, minWidth: 0 }} />
        </header>

        <section
          style={{
            flex: 1,
            minHeight: 0,
            display: 'flex',
            flexDirection: 'column',
            borderRadius: 10,
            overflow: 'hidden',
            border: `1.5px solid ${palette.primary}`,
            boxShadow: `8px 8px 0 ${withAlpha(palette.primary, 0.2)}`,
          }}
        >
          <div style={{ height: 34, flexShrink: 0, display: 'flex', alignItems: 'center', gap: 7, padding: '0 14px', background: palette.primary }}>
            {[0.9, 0.6, 0.35].map((a) => (
              <span key={a} style={{ width: 11, height: 11, borderRadius: 6, background: withAlpha(palette.onPrimary, a) }} />
            ))}
            <span style={{ flex: 1, textAlign: 'center', marginRight: 40, fontFamily: MONO, fontSize: 12, color: palette.onPrimary, fontWeight: 600 }}>cover.sh</span>
          </div>
          <div style={{ flex: 1, minHeight: 0, boxSizing: 'border-box', background: bg, padding: '26px 30px 28px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
            {v.documentType && (
              <div>
                <Cmd cmd="cat doc_type.txt" />
                <h2 style={{ margin: 0, fontFamily: fonts.heading, fontSize: 16, fontWeight: 700, lineHeight: 1.4, color: palette.isDark ? palette.primary : fg, overflowWrap: 'anywhere', ...trackingFor(data.documentType, '0.12em', true) }}>
                  {data.documentType}
                </h2>
              </div>
            )}
            {(v.courseCode || v.courseTitle) && (
              <div>
                <Cmd cmd="echo $COURSE" />
                <Course p={p} size={14.5} valueColor={fg} labelColor={dim} />
              </div>
            )}
            {v.projectTitle && (
              <div>
                <Cmd cmd="./build --title" />
                <div style={{ borderLeft: `4px solid ${prompt}`, paddingLeft: 16 }}>
                  <ProjectTitle p={p} width={W - 3 - 60 - 22} size={30} color={fg} maxHeight={210} maxLines={6} />
                </div>
              </div>
            )}
            {(by.length > 0 || to.length > 0) && (
              <div style={{ display: 'grid', gridTemplateColumns: by.length > 0 && to.length > 0 ? '1fr 1fr' : '1fr', gap: 26 }}>
                {by.length > 0 && (
                  <div style={{ minWidth: 0 }}>
                    <Cmd cmd="whoami" />
                    {rows(by)}
                  </div>
                )}
                {to.length > 0 && (
                  <div style={{ minWidth: 0 }}>
                    <Cmd cmd="submit --to" />
                    {rows(to)}
                  </div>
                )}
              </div>
            )}
            {v.submissionDate && (
              <div style={p.options.dateBorder ? { borderTop: `1.5px dashed ${dim}`, paddingTop: 12 } : undefined}>
                <Cmd cmd="date" />
                <p style={{ margin: 0, fontSize: 15, fontWeight: 600, color: dim }}>
                  Submission Date: <span style={{ color: fg }}>{data.submissionDate}</span>
                  <span style={{ display: 'inline-block', width: 9, height: 17, marginLeft: 8, verticalAlign: '-3px', background: prompt }} />
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
