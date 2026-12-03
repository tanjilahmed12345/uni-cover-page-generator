import React from 'react';
import type { LayoutProps } from '../types';
import { Logo } from '../shared/Logo';
import { layoutBits } from '../shared/page';
import { withAlpha } from '../shared/color';
import { FieldList } from '../shared/fields';
import { buildSubmittedBy, buildSubmittedTo } from '../shared/party';
import { Label, DocType, LOGO_MAX, ProjectTitle, UniName, initialOf, MONO } from './parts';

const W = 682;
const BARS = [22, 34, 28, 44, 38, 56, 48, 66, 58, 78, 70, 92];

/** Dashboard of rounded cards: header bar, a hero title card with a sparkline, KPI tiles and two person cards. */
export const Dashboard: React.FC<LayoutProps> = (p) => {
  const { visibility: v, palette, data, logo, options } = p;
  const { showLogo } = layoutBits(v, logo);
  const card: React.CSSProperties = { background: palette.paperAlt, borderRadius: 14, boxSizing: 'border-box' };

  const tiles: { key: string; label: string; value: string; wide?: boolean; date?: boolean }[] = [];
  if (v.courseCode) tiles.push({ key: 'code', label: 'Course code', value: data.courseCode });
  if (v.courseTitle) tiles.push({ key: 'title', label: 'Course title', value: data.courseTitle, wide: true });
  if (v.submissionDate) tiles.push({ key: 'date', label: 'Submission date', value: data.submissionDate, date: true });

  const person = (title: string, items: ReturnType<typeof buildSubmittedBy>) => {
    if (items.length === 0) return null;
    const name = items.find((i) => i.isName);
    const rest = items.filter((i) => !i.isName);
    return (
      <div key={title} style={{ ...card, flex: 1, minWidth: 0, padding: '16px 18px 18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
          {name && (
            <span style={{ width: 40, height: 40, borderRadius: 20, flexShrink: 0, background: palette.primary, color: palette.onPrimary, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: p.fonts.heading, fontWeight: 700, fontSize: 18 }}>
              {initialOf(name.value)}
            </span>
          )}
          <div style={{ minWidth: 0 }}>
            <Label color={palette.muted}>{title}</Label>
            {name && <p style={{ margin: '2px 0 0', fontSize: 17, fontWeight: 700, color: palette.ink, lineHeight: 1.3, overflowWrap: 'anywhere' }}>{name.value}</p>}
          </div>
        </div>
        <FieldList items={rest} gap={3} rowStyle={{ fontSize: 13.5, color: palette.muted, lineHeight: 1.4 }} labelStyle={{ color: palette.ink }} />
      </div>
    );
  };

  return (
    <div style={{ width: '100%', height: '100%', boxSizing: 'border-box', padding: '56px 56px 56px', background: palette.paper, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <header style={{ ...card, padding: '18px 22px', display: 'flex', alignItems: 'center', gap: 16, border: `1.5px solid ${withAlpha(palette.primary, 0.25)}` }}>
        {showLogo && <Logo logo={logo} visible={v.logo} maxSize={Math.min(LOGO_MAX, 62)} />}
        <UniName p={p} width={W - 44 - (showLogo ? 78 : 0)} size={26} maxLines={2} style={{ flex: 1, minWidth: 0 }} />
      </header>

      {v.documentType && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ width: 10, height: 10, borderRadius: 5, background: palette.accent, flexShrink: 0 }} />
          <DocType p={p} variant="plain" size={13.5} maxWidth={W - 24} />
        </div>
      )}

      <section style={{ flex: 1, minHeight: 0, position: 'relative', overflow: 'hidden', borderRadius: 18, background: palette.primary, color: palette.onPrimary, padding: '44px 32px 24px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-start' }}>
        <svg aria-hidden="true" data-allow-overflow width={W} height={120} viewBox={`0 0 ${W} 120`} style={{ position: 'absolute', right: 0, bottom: 0, display: 'block' }}>
          {BARS.map((h, i) => (
            <rect key={i} x={W - 36 - (BARS.length - i) * 30} y={120 - h} width={20} height={h} rx={4} fill={withAlpha(palette.onPrimary, i === BARS.length - 1 ? 0.5 : 0.16)} />
          ))}
          <polyline points={BARS.map((h, i) => `${W - 26 - (BARS.length - i) * 30},${112 - h - 8}`).join(' ')} fill="none" stroke={palette.accent} strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />
        </svg>
        {[0.2, 0.4, 0.6, 0.8].map((t) => (
          <span key={t} aria-hidden="true" style={{ position: 'absolute', left: 0, right: 0, top: `${t * 100}%`, height: 1, background: withAlpha(palette.onPrimary, 0.1) }} />
        ))}
        <div style={{ position: 'relative' }}>
          <span style={{ fontFamily: MONO, fontSize: 11.5, letterSpacing: '0.16em', fontWeight: 700, color: withAlpha(palette.onPrimary, 0.8) }}>PROJECT</span>
          <div style={{ marginTop: 12 }}>
            <ProjectTitle p={p} width={W - 64 - 10} size={40} color={palette.onPrimary} maxHeight={230} maxLines={6} />
          </div>
        </div>
      </section>

      {tiles.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: tiles.map((t) => (t.wide ? '1.7fr' : '1fr')).join(' '), gap: 14 }}>
          {tiles.map((t) => (
            <div key={t.key} style={{ ...card, padding: '14px 16px 16px', minWidth: 0, borderTop: t.date && options.dateBorder ? `4px solid ${palette.accent}` : undefined }}>
              <Label color={palette.muted} size={11} style={{ display: 'block', marginBottom: 6 }}>
                {t.label}
              </Label>
              <p style={{ margin: 0, fontSize: t.wide ? 15.5 : 18, fontWeight: 700, color: palette.ink, lineHeight: 1.3, overflowWrap: 'anywhere' }}>{t.value}</p>
            </div>
          ))}
        </div>
      )}

      <div style={{ display: 'flex', gap: 14 }}>
        {person('Submitted by', buildSubmittedBy(data, v))}
        {person('Submitted to', buildSubmittedTo(data, v))}
      </div>
    </div>
  );
};
