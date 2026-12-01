import React from 'react';
import type { LayoutProps, Palette } from '../types';
import { Logo } from '../shared/Logo';
import { DateLine, DocType, PartyLines, ProjectTitle, UniName } from './parts';
import { courseRows, labelStyle, partyBy, partyTo } from './helpers';
import { DiamondRule } from '../shared/decor';
import { logoShown } from '../shared/page';

const AW = 372; // arch width
const AH = 424; // arch height
const R = AW * 0.8; // arc radius (lancet arch)
const SPRING = Math.sqrt(AW * R - (AW * AW) / 4); // height of the arc above the spring line

/** Pointed-arch outline offset inwards by `inset`, concentric with the outer arch. */
const archPath = (inset: number): string => {
  const r = R - inset;
  const apexY = SPRING - Math.sqrt(r * r - (R - AW / 2) ** 2);
  return `M${inset} ${AH - inset} V${SPRING} A${r} ${r} 0 0 1 ${AW / 2} ${apexY} A${r} ${r} 0 0 1 ${AW - inset} ${SPRING} V${AH - inset} Z`;
};

const ArchWindow: React.FC<{ palette: Palette }> = ({ palette }) => {
  const cx = AW / 2;
  const cy = 92;
  return (
    <svg aria-hidden="true" width={AW} height={AH} viewBox={`0 0 ${AW} ${AH}`} style={{ position: 'absolute', top: 0, left: 0 }}>
      <path d={archPath(2)} fill={palette.paperAlt} stroke={palette.primary} strokeWidth={4} strokeLinejoin="round" />
      <path d={archPath(12)} fill="none" stroke={palette.accent} strokeWidth={1.4} />
      <path d={archPath(18)} fill="none" stroke={palette.primary} strokeWidth={0.8} />
      {/* quatrefoil tracery in the head of the arch */}
      <circle cx={cx} cy={cy} r={27} fill="none" stroke={palette.primary} strokeWidth={1.4} />
      {[0, 90, 180, 270].map((a) => {
        const x = cx + 13 * Math.cos((a * Math.PI) / 180);
        const y = cy + 13 * Math.sin((a * Math.PI) / 180);
        return <circle key={a} cx={x} cy={y} r={11} fill="none" stroke={palette.accent} strokeWidth={1.3} />;
      })}
      <circle cx={cx} cy={cy} r={4} fill={palette.primary} />
      {/* sill */}
      <path d={`M-0 ${AH - 2} H${AW}`} stroke={palette.primary} strokeWidth={4} />
    </svg>
  );
};

/** Gothic hall: a pointed-arch window frames the logo and university name; blackletter display type. */
export const GothicHall: React.FC<LayoutProps> = (p) => {
  const { data, visibility: v, palette, fonts, logo } = p;
  const course = courseRows(p);
  const hasTitle = v.projectTitle && data.projectTitle.trim() !== '';
  const showArch = logoShown(p) || (v.universityName && data.universityName.trim() !== '');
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
        padding: '48px 64px 50px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        textAlign: 'center',
      }}
    >
      {showArch ? (
        <div style={{ position: 'relative', width: AW, height: AH, flexShrink: 0 }}>
          <ArchWindow palette={palette} />
          <div
            style={{
              position: 'absolute',
              top: 136,
              left: 34,
              right: 34,
              bottom: 26,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12,
            }}
          >
            <Logo logo={logo} visible={v.logo} maxSize={104} />
            <UniName p={p} size={31} width={AW - 76} maxLines={4} maxHeight={132} charWidth={0.5} weight={700} style={{ lineHeight: 1.32 }} />
          </div>
        </div>
      ) : (
        <div />
      )}

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, width: '100%' }}>
        <DocType p={p} size={32} width={640} charWidth={0.5} style={{ fontWeight: 700, lineHeight: 1.32 }} />
        <DiamondRule line={palette.accent} gem={palette.primary} width={260} />
        {course.length > 0 && (
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', columnGap: 30, rowGap: 2 }}>
            {course.map((row) => (
              <p key={row.key} style={{ margin: 0, fontFamily: fonts.body, fontSize: 18, color: palette.ink, lineHeight: 1.3, overflowWrap: 'anywhere' }}>
                <span style={{ ...labelStyle(p, 12), marginRight: 8 }}>{row.label}</span>
                {row.value}
              </p>
            ))}
          </div>
        )}
        {hasTitle && (
          <ProjectTitle
            p={p}
            size={36}
            width={660}
            maxLines={4}
            maxHeight={150}
            family="body"
            weight={700}
            charWidth={0.52}
            style={{ marginTop: 6 }}
          />
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, width: '100%' }}>
        {parties.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${parties.length}, minmax(0, 1fr))`, columnGap: 22, textAlign: 'left' }}>
            {parties.map((x) => (
              <div key={x.title} style={{ minWidth: 0, borderTop: `3px double ${palette.primary}`, paddingTop: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
                <span style={{ fontFamily: fonts.heading, fontSize: 21, fontWeight: 700, color: palette.primary, lineHeight: 1.45 }}>{x.title}</span>
                <PartyLines p={p} items={x.items} nameSize={18.5} rowSize={15} gap={1} />
              </div>
            ))}
          </div>
        )}
        <DateLine p={p} size={16.5} width={300} style={{ alignSelf: 'center' }} />
      </div>
    </div>
  );
};
