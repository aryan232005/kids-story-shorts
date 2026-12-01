// Storybook scenery. Ground line is y = 1250 (characters' feet). Everything below is grass/floor.
//   <Backdrop place="meadow" time="day" />   one line = a full background
// Or compose: <Sky time="sunset" /> <Hills /> <Tree x={...} /> <House x={...} /> ...
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ease } from "./motion";
import { col, shade } from "./theme";

export type Time = "day" | "sunset" | "night";
export const GROUND = 1250;
const SKY: Record<Time, [string, string]> = { day: ["#7dd3fc", "#e0f2fe"], sunset: ["#fb923c", "#fde68a"], night: ["#1e1b4b", "#4338ca"] };
const GRASS: Record<Time, [string, string]> = { day: ["#86efac", "#4ade80"], sunset: ["#bef264", "#84cc16"], night: ["#166534", "#14532d"] };

export const Sky: React.FC<{ time?: Time; sun?: boolean; clouds?: number }> = ({ time = "day", sun = true, clouds = 3 }) => {
  const f = useCurrentFrame(); const [a, b] = SKY[time];
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${a} 0%, ${b} 70%)` }}>
      {time === "night" && Array.from({ length: 40 }, (_, i) => {
        const x = (i * 263) % 1080, y = (i * 137) % 900 + 40, tw = 0.5 + 0.5 * Math.sin(f / 12 + i);
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: 6 + (i % 3) * 3, height: 6 + (i % 3) * 3, borderRadius: "50%", background: "#fef9c3", opacity: 0.4 + tw * 0.6 }} />;
      })}
      {sun && (time === "night"
        ? <div style={{ position: "absolute", left: 760, top: 200, width: 170, height: 170, borderRadius: "50%", background: "#fef9c3", boxShadow: "0 0 80px #fef08a" }}><div style={{ position: "absolute", left: 50, top: -20, width: 170, height: 170, borderRadius: "50%", background: SKY.night[0] }} /></div>
        : <div style={{ position: "absolute", left: 790, top: time === "sunset" ? 640 : 190, width: 190, height: 190, borderRadius: "50%", background: time === "sunset" ? "#fb7185" : "#fde047", boxShadow: `0 0 0 ${24 + Math.sin(f / 15) * 6}px ${time === "sunset" ? "#fda4af66" : "#fef08a88"}` }} />)}
      {Array.from({ length: clouds }, (_, i) => <Cloud key={i} x={((i * 390 + f * (0.6 + i * 0.2)) % 1500) - 210} y={170 + i * 150} scale={0.8 + (i % 2) * 0.4} dim={time === "night"} />)}
    </AbsoluteFill>
  );
};

export const Cloud: React.FC<{ x: number; y: number; scale?: number; dim?: boolean; color?: string }> = ({ x, y, scale = 1, dim, color }) => (
  <svg style={{ position: "absolute", left: x, top: y, overflow: "visible" }} width={260 * scale} height={110 * scale} viewBox="0 0 260 110">
    <path d="M40 100 A40 40 0 0 1 50 30 A55 55 0 0 1 150 20 A45 45 0 0 1 225 55 A28 28 0 0 1 225 100 Z" fill={color ?? (dim ? "#6366f1" : "white")} opacity={dim ? 0.35 : 0.95} />
  </svg>
);

export const Hills: React.FC<{ time?: Time; far?: boolean }> = ({ time = "day", far = true }) => {
  const [a, b] = GRASS[time];
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      {far && <path d="M-50 1120 Q200 960 470 1080 Q760 940 1130 1060 V1920 H-50 Z" fill={shade(a, -0.08)} opacity={0.85} />}
      <path d={`M-50 ${GROUND - 60} Q300 ${GROUND - 170} 600 ${GROUND - 70} Q860 ${GROUND - 140} 1130 ${GROUND - 80} V1920 H-50 Z`} fill={a} />
      <rect x={-50} y={GROUND - 20} width={1180} height={700} fill={b} />
      <path d={`M-50 ${GROUND - 20} Q540 ${GROUND - 50} 1130 ${GROUND - 20}`} fill={b} />
    </svg>
  );
};

/** Tree. kind: round | pine | apple (with red apples) | blossom. y = base of the trunk. */
export const Tree: React.FC<{ x: number; y?: number; scale?: number; kind?: "round" | "pine" | "apple" | "blossom"; sway?: boolean }> =
  ({ x, y = GROUND - 20, scale = 1, kind = "round", sway = true }) => {
    const f = useCurrentFrame(); const r = sway ? Math.sin(f / 30 + x) * 1.5 : 0;
    const leaf = kind === "blossom" ? "#f9a8d4" : kind === "pine" ? "#15803d" : "#22c55e";
    return (
      <svg style={{ position: "absolute", left: x - 160 * scale, top: y - 420 * scale, overflow: "visible", transform: `rotate(${r}deg)`, transformOrigin: "50% 100%" }} width={320 * scale} height={420 * scale} viewBox="0 0 320 420">
        <path d="M140 420 L146 250 H174 L180 420 Z" fill="#92400e" />
        {kind === "pine"
          ? [0, 1, 2].map((k) => <path key={k} d={`M${160} ${30 + k * 80} L${60 - k * 15} ${190 + k * 80} H${260 + k * 15} Z`} fill={shade(leaf, k * 0.06)} />)
          : <g><circle cx={160} cy={150} r={115} fill={leaf} /><circle cx={92} cy={200} r={70} fill={shade(leaf, -0.08)} /><circle cx={230} cy={196} r={74} fill={shade(leaf, -0.08)} /><circle cx={130} cy={100} r={44} fill={shade(leaf, 0.18)} opacity={0.6} />
              {kind === "apple" && [[110, 150], [200, 120], [170, 210], [240, 190], [90, 230]].map(([ax, ay]) => <circle key={ax} cx={ax} cy={ay} r={14} fill="#ef4444" stroke="#991b1b" strokeWidth={3} />)}
              {kind === "blossom" && [[110, 150], [200, 110], [170, 220], [250, 190], [80, 210], [150, 70]].map(([ax, ay]) => <circle key={ax} cx={ax} cy={ay} r={10} fill="white" />)}</g>}
      </svg>
    );
  };

export const Bush: React.FC<{ x: number; y?: number; scale?: number; berries?: string; at?: number }> = ({ x, y = GROUND, scale = 1, berries, at }) => {
  const f = useCurrentFrame(); const p = at === undefined ? 1 : ease(f, at, 14); if (p <= 0) return null;
  return <svg style={{ position: "absolute", left: x - 130 * scale, top: y - 150 * scale, overflow: "visible", transform: `scale(${0.4 + 0.6 * p})`, transformOrigin: "50% 100%", opacity: Math.min(1, p * 3) }} width={260 * scale} height={160 * scale} viewBox="0 0 260 160">
    <path d="M10 160 A60 60 0 0 1 60 70 A70 70 0 0 1 190 60 A60 60 0 0 1 250 160 Z" fill="#16a34a" />
    <path d="M40 150 A50 50 0 0 1 110 80 A50 50 0 0 1 200 110" fill="none" stroke="#22c55e" strokeWidth={14} strokeLinecap="round" opacity={0.7} />
    {berries && [[70, 110], [120, 80], [170, 100], [200, 130], [100, 130], [150, 125]].map(([bx, by]) => <circle key={bx + by} cx={bx} cy={by} r={11} fill={col(berries)} stroke={shade(col(berries), -0.4)} strokeWidth={3} />)}
  </svg>;
};

export const Flowers: React.FC<{ y?: number; count?: number; seed?: number }> = ({ y = GROUND + 60, count = 9, seed = 1 }) => {
  const f = useCurrentFrame(); const colors = ["#f472b6", "#facc15", "#a78bfa", "#fb7185", "#ffffff"];
  return <>{Array.from({ length: count }, (_, i) => {
    const x = ((i * 127 + seed * 61) % 1000) + 40, yy = y + ((i * 53 + seed * 17) % 220), c = colors[(i + seed) % colors.length], s = Math.sin(f / 20 + i) * 4;
    return <svg key={i} style={{ position: "absolute", left: x - 25, top: yy - 60, overflow: "visible", transform: `rotate(${s}deg)`, transformOrigin: "50% 100%" }} width={50} height={60} viewBox="0 0 50 60">
      <path d="M25 30 V60" stroke="#15803d" strokeWidth={4} />{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={25 + Math.cos((a * Math.PI) / 180) * 10} cy={22 + Math.sin((a * Math.PI) / 180) * 10} r={8} fill={c} />)}<circle cx={25} cy={22} r={6} fill="#f59e0b" />
    </svg>;
  })}</>;
};

export const House: React.FC<{ x: number; y?: number; scale?: number; color?: string; roof?: string; light?: boolean }> = ({ x, y = GROUND - 10, scale = 1, color = "#fde68a", roof = "#ef4444", light }) => (
  <svg style={{ position: "absolute", left: x - 180 * scale, top: y - 380 * scale, overflow: "visible" }} width={360 * scale} height={380 * scale} viewBox="0 0 360 380">
    <rect x={50} y={160} width={260} height={220} rx={10} fill={col(color)} stroke={shade(col(color), -0.35)} strokeWidth={5} />
    <path d="M20 180 L180 40 L340 180 Z" fill={col(roof)} stroke={shade(col(roof), -0.35)} strokeWidth={6} strokeLinejoin="round" />
    <rect x={250} y={60} width={34} height={70} fill="#78350f" />
    <rect x={150} y={260} width={70} height={120} rx={30} fill="#92400e" /><circle cx={205} cy={320} r={6} fill="#facc15" />
    {[80, 240].map((wx) => <g key={wx}><rect x={wx} y={200} width={50} height={50} rx={6} fill={light ? "#fde047" : "#bae6fd"} stroke="#334155" strokeWidth={4} /><path d={`M${wx + 25} 200 V250 M${wx} 225 H${wx + 50}`} stroke="#334155" strokeWidth={3} /></g>)}
  </svg>
);

export const Pond: React.FC<{ x?: number; y?: number; w?: number }> = ({ x = 540, y = GROUND + 120, w = 640 }) => {
  const f = useCurrentFrame();
  return <svg style={{ position: "absolute", left: x - w / 2, top: y - w * 0.18, overflow: "visible" }} width={w} height={w * 0.36} viewBox="0 0 100 36">
    <ellipse cx={50} cy={18} rx={50} ry={18} fill="#38bdf8" /><ellipse cx={50} cy={16} rx={44} ry={13} fill="#7dd3fc" />
    {[0, 1, 2].map((i) => { const t = ((f / 60 + i / 3) % 1); return <ellipse key={i} cx={50} cy={17} rx={8 + t * 30} ry={3 + t * 9} fill="none" stroke="white" strokeWidth={0.6} opacity={1 - t} />; })}
    <ellipse cx={22} cy={22} rx={7} ry={3} fill="#22c55e" /><ellipse cx={78} cy={12} rx={6} ry={2.6} fill="#22c55e" />
  </svg>;
};

export const Fence: React.FC<{ y?: number; from?: number; to?: number }> = ({ y = GROUND - 40, from = 0, to = 1080 }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
    <rect x={from} y={y - 70} width={to - from} height={16} fill="#d97706" /><rect x={from} y={y - 30} width={to - from} height={16} fill="#d97706" />
    {Array.from({ length: Math.ceil((to - from) / 90) }, (_, i) => <path key={i} d={`M${from + 20 + i * 90} ${y} V${y - 110} L${from + 40 + i * 90} ${y - 130} L${from + 60 + i * 90} ${y - 110} V${y} Z`} fill="#fbbf24" stroke="#b45309" strokeWidth={4} />)}
  </svg>
);

export const Rock: React.FC<{ x: number; y?: number; scale?: number }> = ({ x, y = GROUND, scale = 1 }) => (
  <svg style={{ position: "absolute", left: x - 90 * scale, top: y - 90 * scale, overflow: "visible" }} width={180 * scale} height={100 * scale} viewBox="0 0 180 100">
    <path d="M10 100 Q20 30 80 20 Q150 10 170 100 Z" fill="#94a3b8" stroke="#64748b" strokeWidth={5} /><path d="M50 50 Q70 36 96 40" fill="none" stroke="#cbd5e1" strokeWidth={8} strokeLinecap="round" />
  </svg>
);

/** Inside a cosy room: wall, floor, window (shows the time of day), rug. Floor line = GROUND. */
export const Room: React.FC<{ wall?: string; time?: Time; bed?: boolean }> = ({ wall = "#fde68a", time = "day", bed }) => (
  <AbsoluteFill>
    <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, ${shade(wall, 0.25)} 0%, ${wall} 100%)` }} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1={i * 100 + 20} y1={0} x2={i * 100 + 20} y2={GROUND - 40} stroke={shade(wall, -0.06)} strokeWidth={14} />)}
      <rect x={640} y={330} width={300} height={300} rx={20} fill={`url(#win)`} stroke="#92400e" strokeWidth={18} />
      <defs><linearGradient id="win" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={SKY[time][0]} /><stop offset="1" stopColor={SKY[time][1]} /></linearGradient></defs>
      <path d="M790 330 V630 M640 480 H940" stroke="#92400e" strokeWidth={12} />
      {time === "night" && <circle cx={880} cy={390} r={26} fill="#fef9c3" />}
      <rect x={0} y={GROUND - 40} width={1080} height={700} fill="#d6a46c" />
      {Array.from({ length: 8 }, (_, i) => <line key={i} x1={0} y1={GROUND - 40 + i * 90} x2={1080} y2={GROUND - 40 + i * 90} stroke="#c08457" strokeWidth={5} />)}
      <ellipse cx={540} cy={GROUND + 40} rx={420} ry={80} fill="#f87171" opacity={0.85} /><ellipse cx={540} cy={GROUND + 40} rx={330} ry={56} fill="#fca5a5" opacity={0.85} />
      {bed && <g><rect x={60} y={GROUND - 260} width={360} height={200} rx={24} fill="#60a5fa" stroke="#1d4ed8" strokeWidth={6} /><rect x={50} y={GROUND - 340} width={40} height={320} rx={12} fill="#92400e" /><rect x={100} y={GROUND - 250} width={120} height={70} rx={30} fill="white" /></g>}
    </svg>
  </AbsoluteFill>
);

export type Place = "meadow" | "forest" | "pond" | "village" | "room" | "bedroom" | "orchard" | "garden";
/** Full background in one line. */
export const Backdrop: React.FC<{ place?: Place; time?: Time }> = ({ place = "meadow", time = "day" }) => {
  if (place === "room" || place === "bedroom") return <Room time={time} bed={place === "bedroom"} />;
  return (
    <AbsoluteFill>
      <Sky time={time} />
      <Hills time={time} far={place !== "forest"} />
      {place === "forest" && <>{[-40, 180, 860, 1060].map((x, i) => <Tree key={x} x={x} kind={i % 2 ? "pine" : "round"} scale={1.3} />)}<Tree x={720} kind="pine" scale={0.8} y={GROUND - 120} /></>}
      {place === "meadow" && <><Tree x={110} scale={0.9} /><Bush x={960} /><Flowers seed={2} /></>}
      {place === "orchard" && <>{[90, 990].map((x) => <Tree key={x} x={x} kind="apple" scale={1.1} />)}<Tree x={540} kind="apple" scale={0.6} y={GROUND - 140} /><Flowers seed={5} count={6} /></>}
      {place === "garden" && <><Fence /><Flowers seed={3} count={14} y={GROUND} /><Tree x={980} kind="blossom" scale={0.9} /></>}
      {place === "pond" && <><Tree x={80} scale={0.9} /><Pond /><Rock x={930} /></>}
      {place === "village" && <><House x={240} scale={0.9} light={time === "night"} /><House x={860} scale={0.75} color="#bfdbfe" roof="#8b5cf6" light={time === "night"} /><Bush x={560} scale={0.8} /></>}
    </AbsoluteFill>
  );
};

/** Little stars/sparkles twinkling around a point (magic, joy, an idea). */
export const Sparkles: React.FC<{ x: number; y: number; at?: number; spread?: number; color?: string; count?: number }> = ({ x, y, at = 0, spread = 220, color = "#facc15", count = 7 }) => {
  const f = useCurrentFrame(); if (f < at) return null;
  return <>{Array.from({ length: count }, (_, i) => {
    const t = ((f - at) / 40 + i / count) % 1, a = (i / count) * Math.PI * 2 + i, r = spread * (0.4 + 0.6 * t), s = Math.sin(t * Math.PI);
    return <svg key={i} style={{ position: "absolute", left: x + Math.cos(a) * r - 20, top: y + Math.sin(a) * r * 0.7 - 20 - t * 40, opacity: s }} width={40} height={40} viewBox="0 0 40 40"><path d="M20 0 L24 16 L40 20 L24 24 L20 40 L16 24 L0 20 L16 16 Z" fill={col(color)} /></svg>;
  })}</>;
};

/** Hearts floating up (love, kindness, friendship). */
export const Hearts: React.FC<{ x: number; y: number; at?: number; count?: number }> = ({ x, y, at = 0, count = 5 }) => {
  const f = useCurrentFrame(); if (f < at) return null;
  return <>{Array.from({ length: count }, (_, i) => {
    const t = ((f - at) / 70 + i / count) % 1;
    return <svg key={i} style={{ position: "absolute", left: x + Math.sin(t * 6 + i) * 60 + (i - count / 2) * 40, top: y - t * 380, opacity: 1 - t }} width={60} height={60} viewBox="0 0 100 100"><path d="M50 88 C20 66 6 50 6 32 A22 22 0 0 1 50 22 A22 22 0 0 1 94 32 C94 50 80 66 50 88 Z" fill="#f43f5e" /></svg>;
  })}</>;
};

export const Rain: React.FC<{ at?: number; heavy?: boolean }> = ({ at = 0, heavy }) => {
  const f = useCurrentFrame(); if (f < at) return null; const n = heavy ? 80 : 40;
  return <AbsoluteFill style={{ background: "rgba(30,41,59,0.15)" }}>{Array.from({ length: n }, (_, i) => {
    const x = (i * 97) % 1100, y = ((f * 22 + i * 211) % 1500) - 100;
    return <div key={i} style={{ position: "absolute", left: x, top: y, width: 6, height: 40, borderRadius: 3, background: "#93c5fd", transform: "rotate(12deg)" }} />;
  })}</AbsoluteFill>;
};

/** Quick full-screen fade to/from a color (story transitions, "the next morning..."). */
export const Dim: React.FC<{ at?: number; dur?: number; to?: number; color?: string }> = ({ at = 0, dur = 20, to = 0.55, color = "#0f172a" }) => {
  const f = useCurrentFrame(); const p = ease(f, at, dur);
  return <AbsoluteFill style={{ background: color, opacity: p * to, pointerEvents: "none" }} />;
};
