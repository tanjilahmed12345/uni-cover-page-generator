import React from "react";
import type { LayoutProps } from "../types";
import {
  CourseBlock,
  DateBlock,
  DocType,
  Hair,
  Label,
  LogoTile,
  Party,
  ProjectTitle,
  UniversityName,
} from "./parts";
import { derive } from "./helpers";
import { withAlpha } from "../shared/color";

const PAD_X = 48;
const CONTENT_W = 794 - PAD_X * 2;
const HEADER_H = 470;
const PANEL_PAD = 36;

/** Soft multi-stop gradient header with a frosted paper-coloured panel (plain rgba overlay, no backdrop-filter). */
export const ModernMesh: React.FC<LayoutProps> = (p) => {
  const { palette, fonts } = p;
  const d = derive(p);
  const colors = {
    title: palette.primary,
    name: palette.ink,
    row: palette.muted,
    label: palette.ink,
  };
  const cols = [
    { key: "by", title: "Submitted by", items: d.by },
    { key: "to", title: "Submitted to", items: d.to },
  ].filter((c) => c.items.length > 0);
  const hasPanel = d.hasTitle || d.hasCourse;

  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      {/* Gradient header: base ramp plus two soft glows. Each layer is its own element so html2canvas paints it reliably. */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: HEADER_H,
          borderRadius: "0 0 44px 44px",
          background: `linear-gradient(135deg, ${palette.primary} 0%, ${palette.secondary} 52%, ${palette.accent} 100%)`,
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: HEADER_H,
          borderRadius: "0 0 44px 44px",
          background: `radial-gradient(circle at 84% 86%, ${withAlpha(palette.accent, 0.85)} 0%, ${withAlpha(palette.accent, 0)} 52%)`,
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: HEADER_H,
          borderRadius: "0 0 44px 44px",
          background: `radial-gradient(circle at 12% 8%, ${withAlpha(palette.primary, 0.9)} 0%, ${withAlpha(palette.primary, 0)} 60%)`,
        }}
      />

      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          boxSizing: "border-box",
          padding: `52px ${PAD_X}px 46px`,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        <header
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: 24,
            minHeight: 130,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 12,
              minWidth: 0,
              maxWidth: 470,
            }}
          >
            {d.hasUni && (
              <UniversityName
                p={p}
                color={palette.onPrimary}
                size={25}
                width={470}
                maxLines={3}
                charWidth={0.6}
              />
            )}
            {d.hasDoc && (
              <DocType
                p={p}
                color={palette.onPrimary}
                opacity={0.85}
                size={12}
              />
            )}
          </div>
          <LogoTile p={p} maxSize={84} pad={12} radius={18} />
        </header>

        {hasPanel && (
          <div
            style={{
              flexShrink: 0,
              margin: "0 -10px",
              padding: 10,
              borderRadius: 38,
              background: withAlpha(palette.paper, 0.3),
            }}
          >
            <section
              style={{
                boxSizing: "border-box",
                background: palette.isDark ? palette.paper : withAlpha(palette.paper, 0.94),
              border: `1px solid ${withAlpha(palette.primary, 0.2)}`,
                borderRadius: 28,
                padding: `${PANEL_PAD}px ${PANEL_PAD + 4}px`,
                display: "flex",
                flexDirection: "column",
                gap: 22,
                flexShrink: 0,
              }}
            >
              {d.hasTitle && (
                <div>
                  <Label
                    fonts={fonts}
                    color={palette.primary}
                    style={{ marginBottom: 14 }}
                  >
                    Project
                  </Label>
                  <ProjectTitle
                    p={p}
                    color={palette.ink}
                    size={40}
                    width={CONTENT_W - (PANEL_PAD + 4) * 2}
                    maxLines={5}
                    maxHeight={235}
                    charWidth={0.6}
                  />
                </div>
              )}
              {d.hasTitle && d.hasCourse && (
                <Hair color={palette.ink} opacity={0.15} />
              )}
              {d.hasCourse && (
                <div
                  style={{ display: "flex", alignItems: "baseline", gap: 20 }}
                >
                  <Label
                    fonts={fonts}
                    color={palette.primary}
                    style={{ flexShrink: 0 }}
                  >
                    Course
                  </Label>
                  <CourseBlock
                    p={p}
                    d={d}
                    codeColor={palette.primary}
                    titleColor={palette.ink}
                    codeSize={22}
                    titleSize={16}
                  />
                </div>
              )}
            </section>
          </div>
        )}

        <div
          style={{
            flex: 1,
            minHeight: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 20,
            paddingTop: 8,
          }}
        >
          {cols.length > 0 ? (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: `repeat(${cols.length}, minmax(0, 1fr))`,
                gap: 40,
                padding: "0 6px",
              }}
            >
              {cols.map((c) => (
                <Party
                  key={c.key}
                  fonts={fonts}
                  title={c.title}
                  items={c.items}
                  colors={colors}
                  nameSize={19}
                  rowSize={14.5}
                />
              ))}
            </div>
          ) : (
            <div />
          )}
          <DateBlock
            p={p}
            d={d}
            labelColor={palette.primary}
            valueColor={palette.ink}
            ruleColor={palette.primary}
            size={17}
            style={{ padding: "0 6px" }}
          />
        </div>
      </div>
    </div>
  );
};
