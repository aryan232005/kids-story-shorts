// Building blocks for scenes. Every part is positioned by its CENTER (x, y) on the 1080x1920 frame.
// Art lives between y=170 and y=1380 (captions own the space below). Optional `at` = local frame it springs in.
// Optional `out` = local frame it fades away.
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { ICONS } from "./icons";
import { springIn, ease } from "./motion";
import { col, shade, useLook, FONT } from "./theme";

type Base = { x: number; y: number; at?: number; out?: number; rotate?: number; scale?: number; style?: React.CSSProperties };

/** Spring-in / fade-out / rotate / scale for one part, positioned by center. */
function useEnter({ at, out }: { at?: number; out?: number }) {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const p = at === undefined ? 1 : f < at ? 0 : springIn(f, fps, at);
  const o = (at === undefined ? 1 : Math.min(1, (f - at) / 4)) * (out === undefined ? 1 : 1 - ease(f, out, 8));
  return { p, o, f };
}
const Place: React.FC<Base & { w?: number; h?: number; children: React.ReactNode }> = ({ x, y, at, out, rotate = 0, scale = 1, style, children }) => {
  const { p, o } = useEnter({ at, out });
  if (o <= 0) return null;
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${scale * (0.25 + 0.75 * p)}) rotate(${rotate}deg)`, opacity: o, ...style }}>{children}</div>;
};

/** Pseudo-3D block, the signature "box world" prop. Label is printed on its front face. */
export const Box: React.FC<Base & { w?: number; h?: number; d?: number; color?: string; label?: React.ReactNode; labelSize?: number; labelColor?: string; radius?: number; icon?: string }> =
  ({ w = 240, h = 240, d = 44, color = "blue", label, labelSize, labelColor, radius = 14, icon, ...b }) => {
    const look = useLook(); const c = col(color);
    const top = shade(c, 0.35), side = shade(c, -0.28);
    return (
      <Place {...b}>
        <div style={{ position: "relative", width: w + d, height: h + d, filter: look.glow(c) }}>
          <svg width={w + d} height={h + d} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
            <path d={`M0 ${d} L${d} 0 H${w + d} L${w} ${d} Z`} fill={top} />
            <path d={`M${w} ${d} L${w + d} 0 V${h} L${w} ${h + d} Z`} fill={side} />
            <rect x={0} y={d} width={w} height={h} rx={Math.min(radius, 4)} fill={c} />
          </svg>
          <div style={{ position: "absolute", left: 0, top: d, width: w, height: h, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6 }}>
            {icon && <Glyph name={icon} size={Math.min(w, h) * (label ? 0.5 : 0.7)} color="white" />}
            {label !== undefined && <div style={{ fontFamily: FONT, fontWeight: 800, color: labelColor ?? "white", fontSize: labelSize ?? Math.min(w / 4.2, h / 2.6, 72), textAlign: "center", lineHeight: 1.05, padding: "0 10px" }}>{label}</div>}
          </div>
        </div>
      </Place>
    );
  };

/** Text. bg makes it a pill/sticker. */
export const Txt: React.FC<Base & { children: React.ReactNode; size?: number; color?: string; weight?: number; bg?: string; maxWidth?: number; align?: "center" | "left" | "right"; stroke?: boolean }> =
  ({ children, size = 96, color, weight = 800, bg, maxWidth = 960, align = "center", stroke, ...b }) => {
    const look = useLook(); const c = col(color ?? look.ink);
    return (
      <Place {...b}>
        <div style={{ fontFamily: FONT, fontWeight: weight, fontSize: size, color: bg ? "white" : c, textAlign: align, lineHeight: 1.08, maxWidth, width: "max-content",
          background: bg ? col(bg) : undefined, padding: bg ? `${size * 0.18}px ${size * 0.42}px` : undefined, borderRadius: bg ? size * 0.4 : undefined,
          WebkitTextStroke: stroke ? `${size / 10}px ${look.neon ? "#000" : "white"}` : undefined, paintOrder: "stroke fill",
          filter: look.neon ? look.glow(bg ?? c, 10) : bg ? "drop-shadow(0 10px 14px rgba(30,41,59,0.18))" : undefined, whiteSpace: "pre-wrap" }}>{children}</div>
      </Place>
    );
  };

/** Raw icon without placement (used inside Box/Card). */
export const Glyph: React.FC<{ name: string; size?: number; color?: string }> = ({ name, size = 200, color = "blue" }) => {
  const c = col(color); const draw = ICONS[name];
  if (!draw) return <div style={{ width: size, height: size, background: "#f0f", color: "white", fontSize: 30 }}>no icon "{name}"</div>;
  return <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}>{draw({ c, d: shade(c, -0.42), l: shade(c, 0.78) })}</svg>;
};
/** Icon from kit/icons.tsx. Names: see ICONS (phone, wifi, chip, satellite, clock, lock, person, car, ...). */
export const Icon: React.FC<Base & { name: string; size?: number; color?: string }> = ({ name, size = 240, color = "blue", ...b }) => {
  const look = useLook();
  return <Place {...b}><div style={{ filter: look.glow(color), lineHeight: 0 }}><Glyph name={name} size={size} color={color} /></div></Place>;
};

/** Rounded panel, optionally with an icon on top of a label (a "thing" card). */
export const Card: React.FC<Base & { w?: number; h?: number; color?: string; icon?: string; label?: React.ReactNode; size?: number; children?: React.ReactNode }> =
  ({ w = 320, h = 320, color = "blue", icon, label, size = 52, children, ...b }) => {
    const look = useLook(); const c = col(color);
    return (
      <Place {...b}>
        <div style={{ width: w, height: h, borderRadius: 36, background: look.panel, border: `8px solid ${c}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10,
          boxShadow: look.neon ? `0 0 30px ${c}88, inset 0 0 24px ${c}33` : "0 18px 30px rgba(30,41,59,0.16)" }}>
          {icon && <Glyph name={icon} size={Math.min(w, h) * (label ? 0.52 : 0.7)} color={c} />}
          {label !== undefined && <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: size, color: look.ink, textAlign: "center", lineHeight: 1.05, padding: "0 14px" }}>{label}</div>}
          {children}
        </div>
      </Place>
    );
  };

/** Arrow that draws itself from `from` to `to` starting at `at` over `dur` frames. bend curves it (px). */
export const Arrow: React.FC<{ from: [number, number]; to: [number, number]; at?: number; dur?: number; color?: string; width?: number; bend?: number; dashed?: boolean; head?: boolean; out?: number; flow?: boolean }> =
  ({ from, to, at = 0, dur = 14, color, width = 14, bend = 0, dashed, head = true, out, flow }) => {
    const look = useLook(); const f = useCurrentFrame(); const c = col(color ?? look.ink);
    const p = ease(f, at, dur); const o = out === undefined ? 1 : 1 - ease(f, out, 8);
    if (f < at || o <= 0) return null;
    const [x1, y1] = from, [x2, y2] = to, mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    const len = Math.hypot(x2 - x1, y2 - y1) || 1, nx = -(y2 - y1) / len, ny = (x2 - x1) / len;
    const cx = mx + nx * bend, cy = my + ny * bend;
    const d = `M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`;
    const L = len * (1 + Math.abs(bend) / len * 0.6) + 40;
    const ang = Math.atan2(y2 - cy, x2 - cx), hs = width * 2.6;
    const tip = `M${x2} ${y2} L${x2 - hs * Math.cos(ang - 0.5)} ${y2 - hs * Math.sin(ang - 0.5)} L${x2 - hs * Math.cos(ang + 0.5)} ${y2 - hs * Math.sin(ang + 0.5)} Z`;
    return (
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: o, filter: look.neon ? look.glow(c, 8) : undefined, overflow: "visible" }}>
        {dashed || flow
          ? <path d={d} fill="none" stroke={c} strokeWidth={width} strokeLinecap="round" strokeDasharray={`${width * 1.6} ${width * 1.4}`} strokeDashoffset={flow ? -f * 3 : 0}
              style={{ clipPath: undefined }} opacity={p < 1 ? p : 1} />
          : <path d={d} fill="none" stroke={c} strokeWidth={width} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - p)} />}
        {head && p > 0.85 && <path d={tip} fill={c} />}
      </svg>
    );
  };

/** Number that counts from `from` to `to`. */
export const Counter: React.FC<Base & { from?: number; to: number; dur?: number; size?: number; color?: string; decimals?: number; prefix?: string; suffix?: string; commas?: boolean }> =
  ({ from = 0, to, dur = 30, size = 150, color, decimals = 0, prefix = "", suffix = "", commas = true, ...b }) => {
    const f = useCurrentFrame(); const start = b.at ?? 0;
    const v = interpolate(f, [start, start + dur], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (t) => 1 - Math.pow(1 - t, 3) });
    const s = commas ? v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) : v.toFixed(decimals);
    return <Txt {...b} size={size} color={color} style={{ fontVariantNumeric: "tabular-nums" }}>{prefix + s + suffix}</Txt>;
  };

/** Horizontal bar filling to `value` (0..1). */
export const Meter: React.FC<Base & { w?: number; h?: number; value: number; from?: number; dur?: number; color?: string; label?: string }> =
  ({ w = 640, h = 64, value, from = 0, dur = 24, color = "green", label, ...b }) => {
    const look = useLook(); const f = useCurrentFrame(); const start = b.at ?? 0;
    const v = from + (value - from) * ease(f, start, dur);
    return (
      <Place {...b}>
        <div style={{ width: w, height: h, borderRadius: h / 2, background: look.neon ? "#1a2350" : "#e2e8f0", overflow: "hidden", border: `5px solid ${look.ink}` }}>
          <div style={{ width: `${Math.max(0, Math.min(1, v)) * 100}%`, height: "100%", background: col(color), filter: look.neon ? look.glow(color, 8) : undefined }} />
        </div>
        {label && <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: h * 0.8, color: look.ink, textAlign: "center", marginTop: 12 }}>{label}</div>}
      </Place>
    );
  };

/** Expanding rings (signal, sound, radar, ripple). */
export const Waves: React.FC<{ x: number; y: number; at?: number; color?: string; size?: number; count?: number; period?: number }> =
  ({ x, y, at = 0, color = "sky", size = 420, count = 3, period = 40 }) => {
    const look = useLook(); const f = useCurrentFrame(); if (f < at) return null;
    return <>{Array.from({ length: count }, (_, i) => {
      const t = (((f - at) / period + i / count) % 1);
      return <div key={i} style={{ position: "absolute", left: x - (size * t) / 2, top: y - (size * t) / 2, width: size * t, height: size * t, borderRadius: "50%",
        border: `${10 * (1 - t) + 2}px solid ${col(color)}`, opacity: 1 - t, filter: look.neon ? look.glow(color, 8) : undefined }} />;
    })}</>;
  };

/** Big check or cross stamp. */
export const Mark: React.FC<Base & { kind: "check" | "cross"; size?: number }> = ({ kind, size = 220, ...b }) => {
  const c = kind === "check" ? col("green") : col("red");
  return (
    <Place {...b}>
      <svg width={size} height={size} viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="46" fill={c} />
        <path d={kind === "check" ? "M28 52 L44 67 L73 36" : "M32 32 L68 68 M68 32 L32 68"} fill="none" stroke="white" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Place>
  );
};

/** Speech/thought bubble. tail: which side the tail points ("down-left" etc). */
export const Bubble: React.FC<Base & { children: React.ReactNode; size?: number; color?: string; tail?: "down-left" | "down-right" | "none"; thought?: boolean }> =
  ({ children, size = 64, color, tail = "down-left", thought, ...b }) => {
    const look = useLook(); const c = color ? col(color) : look.panel; const ink = color ? "white" : look.ink;
    return (
      <Place {...b}>
        <div style={{ position: "relative", background: c, color: ink, fontFamily: FONT, fontWeight: 800, fontSize: size, padding: `${size * 0.35}px ${size * 0.55}px`, borderRadius: thought ? size * 1.4 : size * 0.6,
          border: `6px solid ${look.ink}`, maxWidth: 760, width: "max-content", textAlign: "center", lineHeight: 1.1, filter: look.glow(color ?? "ink") }}>
          {children}
          {thought && tail !== "none" && [0, 1].map((k) => <div key={k} style={{ position: "absolute", bottom: -30 - k * 38, [tail === "down-left" ? "left" : "right"]: 50 - k * 22, width: 34 - k * 12, height: 34 - k * 12,
            borderRadius: "50%", background: c, border: `5px solid ${look.ink}` }} />)}
          {!thought && tail !== "none" && <div style={{ position: "absolute", bottom: -34, [tail === "down-left" ? "left" : "right"]: 60, width: 0, height: 0,
            borderLeft: "22px solid transparent", borderRight: "22px solid transparent", borderTop: `36px solid ${look.ink}` }} />}
        </div>
      </Place>
    );
  };

/** Red strike-through line drawn across a thing (myth busted). */
export const Strike: React.FC<{ x: number; y: number; w?: number; at?: number; color?: string; angle?: number }> = ({ x, y, w = 600, at = 0, color = "red", angle = -8 }) => {
  const f = useCurrentFrame(); const p = ease(f, at, 8); if (f < at) return null;
  return <div style={{ position: "absolute", left: x - w / 2, top: y - 10, width: w * p, height: 20, borderRadius: 10, background: col(color), transform: `rotate(${angle}deg)`, transformOrigin: "left center" }} />;
};

/** A dot that travels along a path of points (packet, electron, car...). */
export const Traveler: React.FC<{ path: [number, number][]; at?: number; dur?: number; size?: number; color?: string; icon?: string; loop?: boolean }> =
  ({ path, at = 0, dur = 30, size = 46, color = "yellow", icon, loop }) => {
    const look = useLook(); const f = useCurrentFrame(); if (f < at || path.length < 2) return null;
    let t = (f - at) / dur; if (loop) t = t % 1; else if (t > 1) t = 1;
    const seg = Math.min(path.length - 2, Math.floor(t * (path.length - 1))), lt = t * (path.length - 1) - seg;
    const [ax, ay] = path[seg], [bx, by] = path[seg + 1], x = ax + (bx - ax) * lt, y = ay + (by - ay) * lt;
    return <div style={{ position: "absolute", left: x - size / 2, top: y - size / 2, width: size, height: size, lineHeight: 0, filter: look.glow(color, 10) }}>
      {icon ? <Glyph name={icon} size={size} color={color} /> : <div style={{ width: size, height: size, borderRadius: "50%", background: col(color), border: `5px solid ${look.ink}` }} />}
    </div>;
  };

/** Soft ground shadow under a prop. */
export const Shadow: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 360 }) => {
  const look = useLook();
  return <div style={{ position: "absolute", left: x - w / 2, top: y - w * 0.07, width: w, height: w * 0.14, borderRadius: "50%", background: look.neon ? "rgba(80,110,255,0.25)" : "rgba(30,41,59,0.13)", filter: "blur(6px)" }} />;
};

/** Many copies of the same small thing in a grid (crowds, pixels, bits). `lit` = how many are highlighted. */
export const Swarm: React.FC<Base & { cols: number; rows: number; gap?: number; size?: number; color?: string; litColor?: string; lit?: number; icon?: string; stagger?: number }> =
  ({ cols, rows, gap = 16, size = 60, color = "gray", litColor = "orange", lit = 0, icon, stagger = 1, x, y, at = 0, out }) => {
    const f = useCurrentFrame(); const look = useLook();
    const W = cols * size + (cols - 1) * gap, H = rows * size + (rows - 1) * gap;
    const o = out === undefined ? 1 : 1 - ease(f, out, 8);
    return (
      <div style={{ position: "absolute", left: x - W / 2, top: y - H / 2, width: W, height: H, opacity: o }}>
        {Array.from({ length: cols * rows }, (_, i) => {
          const show = f >= at + i * stagger; if (!show) return null;
          const c = i < lit ? litColor : color;
          return <div key={i} style={{ position: "absolute", left: (i % cols) * (size + gap), top: Math.floor(i / cols) * (size + gap), width: size, height: size, lineHeight: 0,
            filter: i < lit && look.neon ? look.glow(c, 6) : undefined }}>
            {icon ? <Glyph name={icon} size={size} color={c} /> : <div style={{ width: size, height: size, borderRadius: size * 0.22, background: col(c) }} />}
          </div>;
        })}
      </div>
    );
  };
