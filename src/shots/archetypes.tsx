import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate, AbsoluteFill } from "remotion";
import { theme } from "../theme";
import { display, mono } from "../fonts";
import { BrutalBox, Label, Crosshair, FlowDiagram, Strike } from "../components";

const CENTER: React.CSSProperties = {
  position: "absolute", inset: 0,
  display: "flex", flexDirection: "column",
  alignItems: "center", justifyContent: "center",
  padding: theme.grid.margin, textAlign: "center",
};

const SIZES: Record<string, number> = { S: 84, M: 120, L: 160, XL: 220, XXL: 300 };

// ============ 1. BigText ============
export type BigTextProps = {
  children: React.ReactNode;
  font?: "display" | "mono";
  size?: "S" | "M" | "L" | "XL" | "XXL";
  color?: "ink" | "accent" | "lime" | "paper" | "dim";
  bg?: "paper" | "ink" | "lime" | "accent";
  enter?: "spring" | "hard" | "cut";
};

export const BigText: React.FC<BigTextProps> = ({
  children, font = "display", size = "L", color = "ink", bg, enter = "spring",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fs = SIZES[size];
  const family = font === "mono" ? mono.fontFamily : display.fontFamily;

  let opacity = 1, transform = "none";
  if (enter === "hard") {
    const p = spring({ frame, fps, config: theme.spring.stiff });
    transform = `scale(${interpolate(p, [0, 1], [1.06, 1])})`;
  } else if (enter === "spring") {
    const p = spring({ frame, fps, config: theme.spring.snappy });
    transform = `translateY(${interpolate(p, [0, 1], [40, 0])}px)`;
    opacity = interpolate(p, [0, 0.3], [0, 1], { extrapolateRight: "clamp" });
  }
  const bgColor =
    bg === "ink" ? theme.colors.ink :
    bg === "lime" ? theme.colors.lime :
    bg === "accent" ? theme.colors.accent :
    bg === "paper" ? theme.colors.paper : undefined;
  const fg =
    color === "paper" ? theme.colors.paper :
    color === "accent" ? theme.colors.accent :
    color === "lime" ? theme.colors.lime :
    color === "dim" ? theme.colors.textDim : theme.colors.ink;

  return (
    <div style={{ ...CENTER, background: bgColor }}>
      <div style={{
        fontFamily: family, fontSize: fs, fontWeight: 700,
        letterSpacing: theme.tracking.tight, lineHeight: 1, color: fg,
        opacity, transform,
      }}>{children}</div>
    </div>
  );
};

// ============ 2. LabeledText ============
export const LabeledText: React.FC<{
  label: string;
  children: React.ReactNode;
  font?: "display" | "mono";
  size?: "S" | "M" | "L" | "XL";
  labelVariant?: "default" | "lime" | "ink";
}> = ({ label, children, font = "display", size = "L", labelVariant = "default" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p1 = spring({ frame, fps, config: theme.spring.smooth });
  const p2 = spring({ frame: frame - 6, fps, config: theme.spring.snappy });
  const y2 = interpolate(p2, [0, 1], [40, 0]);
  const fs = SIZES[size];
  return (
    <div style={{ ...CENTER, gap: theme.space.s5 }}>
      <div style={{ opacity: p1 }}><Label variant={labelVariant} tick>{label}</Label></div>
      <div style={{
        fontFamily: font === "mono" ? mono.fontFamily : display.fontFamily,
        fontSize: fs, fontWeight: 700, letterSpacing: theme.tracking.tight,
        lineHeight: 1, color: theme.colors.ink,
        opacity: p2, transform: `translateY(${y2}px)`,
      }}>{children}</div>
    </div>
  );
};

// ============ 3. DarkBox ============
export const DarkBox: React.FC<{
  text: string;
  fill?: "ink" | "lime" | "accent" | "paper";
  textColor?: "ink" | "lime" | "paper";
  crosshair?: boolean;
  label?: string;
}> = ({ text, fill = "lime", textColor = "ink", crosshair = false, label }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: theme.spring.bouncy });
  const s = interpolate(p, [0, 1], [0.85, 1]);
  const op = interpolate(p, [0, 0.4], [0, 1], { extrapolateRight: "clamp" });
  const fillColor = fill === "ink" ? theme.colors.ink : fill === "accent" ? theme.colors.accent : fill === "paper" ? theme.colors.paper : theme.colors.lime;
  const fg = textColor === "lime" ? theme.colors.lime : textColor === "paper" ? theme.colors.paper : theme.colors.ink;
  return (
    <div style={{ ...CENTER, gap: theme.space.s5 }}>
      {label && <Label variant="default" tick>{label}</Label>}
      <div style={{ position: "relative", transform: `scale(${s})`, opacity: op }}>
        <BrutalBox fill={fillColor} pad={40} shadow={theme.brutalism.shadowLarge}>
          <div style={{ fontFamily: display.fontFamily, fontSize: SIZES.XL, fontWeight: 700, letterSpacing: theme.tracking.tight, lineHeight: 1, color: fg }}>
            {text}
          </div>
        </BrutalBox>
        {crosshair && <Crosshair size={36} />}
      </div>
    </div>
  );
};

// ============ 4. InvertText ============
export const InvertText: React.FC<{ label: string; text: string; size?: "M" | "L" | "XL" }> = ({
  label, text, size = "XL",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p1 = spring({ frame, fps, config: theme.spring.smooth });
  const p2 = spring({ frame: frame - 5, fps, config: theme.spring.snappy });
  const y2 = interpolate(p2, [0, 1], [40, 0]);
  return (
    <AbsoluteFill style={{ background: theme.colors.ink, ...CENTER, gap: theme.space.s4, position: "absolute", padding: theme.grid.margin }}>
      <div style={{ opacity: p1, fontFamily: mono.fontFamily, fontSize: theme.type.bodyS, letterSpacing: theme.tracking.wider, color: theme.colors.lime, textTransform: "uppercase" }}>
        {label}
      </div>
      <div style={{ opacity: p2, transform: `translateY(${y2}px)`, fontFamily: display.fontFamily, fontSize: SIZES[size], fontWeight: 700, letterSpacing: theme.tracking.tight, lineHeight: 1, color: theme.colors.paper }}>
        {text}
      </div>
    </AbsoluteFill>
  );
};

// ============ 5. WordRiseShot ============
export const WordRiseShot: React.FC<{
  parts: (string | { text: string; color?: string })[];
  size?: "M" | "L" | "XL";
  font?: "display" | "mono";
  stagger?: number;
}> = ({ parts, size = "L", font = "display", stagger = 4 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fs = SIZES[size];
  return (
    <div style={{ ...CENTER, display: "flex", flexDirection: "row", flexWrap: "wrap", gap: "0.25em" }}>
      {parts.map((p, i) => {
        const isObj = typeof p !== "string";
        const text = isObj ? p.text : p;
        const color = isObj ? p.color : undefined;
        const s = spring({ frame: frame - i * stagger, fps, config: theme.spring.snappy });
        const y = interpolate(s, [0, 1], [60, 0]);
        return (
          <span key={i} style={{
            display: "inline-block", opacity: s, transform: `translateY(${y}px)`,
            fontFamily: font === "mono" ? mono.fontFamily : display.fontFamily,
            fontSize: fs, fontWeight: 700, letterSpacing: theme.tracking.tight,
            lineHeight: 1, color: color ?? theme.colors.ink,
          }}>{text}</span>
        );
      })}
    </div>
  );
};

// ============ 6. StrikeShot ============
export const StrikeShot: React.FC<{
  label?: string;
  lines: string[];
  tail?: string;
  tailBox?: { text: string; fill: "accent" | "lime" };
}> = ({ label, lines, tail, tailBox }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: theme.spring.snappy });
  const y = interpolate(p, [0, 1], [40, 0]);
  return (
    <div style={{ ...CENTER, gap: theme.space.s4 }}>
      {label && <Label variant="default" tick>{label}</Label>}
      <div style={{ opacity: p, transform: `translateY(${y}px)`, fontFamily: display.fontFamily, fontSize: SIZES.L, fontWeight: 700, letterSpacing: theme.tracking.tight, lineHeight: 0.95, color: theme.colors.ink }}>
        {lines.map((l, i) => (
          <div key={i}><Strike delay={14 + i * 6} color={theme.colors.lime} thickness={18}>{l}</Strike></div>
        ))}
      </div>
      {tail && <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyM, letterSpacing: theme.tracking.wider, color: theme.colors.textDim, textTransform: "uppercase" }}>{tail}</div>}
      {tailBox && (
        <BrutalBox fill={tailBox.fill === "accent" ? theme.colors.accent : theme.colors.lime} pad={24}>
          <div style={{ fontFamily: display.fontFamily, fontSize: SIZES.S, fontWeight: 700, letterSpacing: theme.tracking.tight, color: tailBox.fill === "accent" ? theme.colors.paper : theme.colors.ink }}>
            {tailBox.text}
          </div>
        </BrutalBox>
      )}
    </div>
  );
};

// ============ 7. FlowShot ============
export const FlowShot: React.FC<{
  label?: string;
  nodes: { label: string; sub?: string; highlight?: boolean }[];
  arrowLabel?: string;
}> = ({ label, nodes, arrowLabel }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: theme.spring.bouncy });
  const s = interpolate(p, [0, 1], [0.7, 1]);
  const op = interpolate(p, [0, 0.35], [0, 1], { extrapolateRight: "clamp" });
  return (
    <div style={{ ...CENTER, gap: theme.space.s4 }}>
      {label && <Label variant="default">{label}</Label>}
      <div style={{ transform: `scale(${s})`, opacity: op }}>
        <FlowDiagram nodes={nodes} arrowLabel={arrowLabel} nodeW={230} nodeH={150} />
      </div>
    </div>
  );
};

// ============ 8. StackShot ============
const LIMIT_ITEMS = [
  { label: "kompatibilitas", sub: "aplikasi" },
  { label: "jaringan", sub: "seluler · wifi" },
  { label: "hardware", sub: "persyaratan perangkat" },
  { label: "grafis", sub: "dukungan GPU", accent: true },
  { label: "app store", sub: "trend · kripto" },
];

export const StackShot: React.FC<{ count: number; hot?: number }> = ({ count, hot = -1 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ ...CENTER, alignItems: "center" }}>
      <div style={{ width: 880, display: "flex", flexDirection: "column", gap: theme.space.s3 }}>
        <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyS, letterSpacing: theme.tracking.wider, color: theme.colors.textDim, textTransform: "uppercase", marginBottom: theme.space.s2 }}>
          keterbatasan · {String(count).padStart(2, "0")} / 05
        </div>
        {LIMIT_ITEMS.slice(0, count).map((item, i) => {
          const isNew = i === count - 1;
          const p = isNew ? spring({ frame, fps, config: theme.spring.snappy }) : 1;
          const y = isNew ? interpolate(p, [0, 1], [30, 0]) : 0;
          const isHot = i === hot;
          return (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: theme.space.s3,
              padding: "20px 24px",
              background: isHot ? theme.colors.lime : theme.colors.paper,
              border: `${theme.brutalism.border}px solid ${theme.colors.ink}`,
              boxShadow: `${theme.brutalism.shadowSmall}px ${theme.brutalism.shadowSmall}px 0 ${theme.colors.ink}`,
              opacity: p, transform: `translateY(${y}px)`,
            }}>
              <div style={{ width: 28, height: 28, background: theme.colors.ink, color: theme.colors.lime, fontFamily: mono.fontFamily, fontWeight: 700, fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center" }}>
                {i + 1}
              </div>
              <div style={{ fontFamily: display.fontFamily, fontSize: 52, fontWeight: 700, letterSpacing: theme.tracking.tight, color: theme.colors.ink, lineHeight: 1 }}>
                {item.label}
              </div>
              <div style={{ flex: 1 }} />
              <div style={{ fontFamily: mono.fontFamily, fontSize: 20, letterSpacing: theme.tracking.wide, color: theme.colors.textDim, textTransform: "uppercase" }}>
                {item.sub}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ============ 9. SyscallShot ============
export const SyscallShot: React.FC<{ items: string[]; label?: string }> = ({ items, label }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ ...CENTER, alignItems: "flex-start", minWidth: 520 }}>
      {label && <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyS, letterSpacing: theme.tracking.wider, color: theme.colors.textDim, textTransform: "uppercase", marginBottom: theme.space.s3 }}>{label}</div>}
      {items.map((s, i) => {
        const p = spring({ frame: frame - i * 3, fps, config: theme.spring.snappy });
        return (
          <div key={s} style={{ display: "flex", alignItems: "center", gap: theme.space.s3, opacity: p, marginBottom: theme.space.s2 }}>
            <div style={{ width: 20, height: 20, background: theme.colors.lime, border: `2px solid ${theme.colors.ink}` }} />
            <div style={{ fontFamily: mono.fontFamily, fontSize: 44, fontWeight: 700, color: theme.colors.ink }}>{s}()</div>
          </div>
        );
      })}
    </div>
  );
};

// ============ 10. VSShot ============
export const VSShot: React.FC<{ left: string; right: string }> = ({ left, right }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: theme.spring.bouncy });
  const s = interpolate(p, [0, 1], [0.3, 1]);
  const op = interpolate(p, [0, 0.4], [0, 1], { extrapolateRight: "clamp" });
  return (
    <div style={{ ...CENTER, flexDirection: "row", gap: theme.space.s4 }}>
      <div style={{ fontFamily: display.fontFamily, fontSize: SIZES.S, fontWeight: 700, color: theme.colors.ink }}>{left}</div>
      <div style={{ fontFamily: display.fontFamily, fontSize: 220, fontWeight: 700, color: theme.colors.accent, transform: `scale(${s})`, opacity: op, lineHeight: 1 }}>VS</div>
      <div style={{ fontFamily: display.fontFamily, fontSize: SIZES.S, fontWeight: 700, color: theme.colors.ink }}>{right}</div>
    </div>
  );
};

// ============ 11. ArrowText ============
export const ArrowText: React.FC<{ text: React.ReactNode; arrow?: boolean; size?: "M" | "L" }> = ({
  text, arrow = false, size = "L",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p1 = spring({ frame, fps, config: theme.spring.snappy });
  const p2 = spring({ frame: frame - 14, fps, config: theme.spring.snappy });
  const y1 = interpolate(p1, [0, 1], [40, 0]);
  const y2 = interpolate(p2, [0, 1], [0, 20]);
  return (
    <div style={{ ...CENTER, gap: theme.space.s5 }}>
      <div style={{ opacity: p1, transform: `translateY(${y1}px)`, fontFamily: display.fontFamily, fontSize: SIZES[size], fontWeight: 700, letterSpacing: theme.tracking.tight, lineHeight: 1.05, color: theme.colors.ink, textAlign: "center", maxWidth: 900 }}>{text}</div>
      {arrow && <div style={{ opacity: p2, transform: `translateY(${y2}px)`, fontFamily: display.fontFamily, fontSize: 100, color: theme.colors.accent, lineHeight: 1 }}>↓</div>}
    </div>
  );
};
