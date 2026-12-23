// x08: Bobo the Story Explorer, Episode 8: "Jaggu the Blue Jackal | Panchatantra Full Story"  (16:9 long video, daily run 2026-12-23)
// PANCHATANTRA SERIES #3, retelling "The Blue Jackal" (the jackal who fell into the indigo vat), kid-safe.
// Jaggu, a young jackal from the Whispering Woods, sings to the full moon with his friends Tiku and Moti. One hot afternoon he
// sniffs into Granny Bear's yard, admires her tub of blue dye ("a piece of the sky!"), wags his tail, bumps it and the tub tips:
// blue dye all over him (he is okay). He can't wash it off. In the woods Pip, Rocky, Mimi and Little Deer think he came from the
// sky, and Jaggu fibs: "I am the Sky King!" Leafy crown, berries, leaf fans, a big flat rock for a throne ... and he tells Tiku
// and Moti he is too busy to play. Being a king is tiring (no chase, no scratching, a deep voice all day; Bobo spots his jackal
// tail). On the full-moon night his friends sing far away, he can't help it: AH-WOOO! He takes off his crown and tells the
// truth, says sorry; his friends thank him for the truth and like the real him. He runs to Tiku and Moti, everyone sings
// together, the blue fades day by day, and Jaggu is happy being Jaggu.
// Original ending softened: nobody chases or hurts him and nobody laughs at him; he tells the truth himself and is forgiven.
// Opens with Bobo's hook question (Aryan's rule from 2026-12-23), then the greeting. Places (new): Granny's yard at hot NOON (tub, blue wool on a line), the stream, the forest clearing with the big flat rock
// (day and moonlit night), the moon hill. Frame 1920x1080, feet on GY = 800, captions y 846-1046. Props for the Short (e24) exported.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import timing from "../timing/x08.json";
import { episode, useLine, Character, Icon, Txt, Sparkles, Hearts, Shake, Show, Pop, Mark, Bush, Waves, ease } from "../kit";
import type { Mood, Pose } from "../kit";
import { TitleSign } from "./x01";
import { Thought, StarField, Moon } from "./x05";

const T: React.FC<React.ComponentProps<typeof Txt>> = (p) => <Txt maxWidth={1760} {...p} />;
const FULL: React.CSSProperties = { position: "absolute", inset: 0 };
const W = 1920, H = 1080, GY = 800;
const rnd = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export type P = [number, number];
export type Who = Partial<{ x: number; y: number; size: number; mood: Mood; pose: Pose; look: P; face: "left" | "right"; holding: string; walk: boolean; jump: number; at: number; out: number; arms: [number, number]; talk: boolean; scarf: string; earTilt: number }>;

/* ============================== colours ============================== */
export const TAN = "#d6a76a", BLUE = "#3b82f6", DYE = "#2563eb", DYE_D = "#1e3a8a";
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Mix two #rrggbb colours (t = 0 -> a, 1 -> b). */
export const mixHex = (a: string, b: string, t: number) => { const A = hex(a), B = hex(b); return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * clamp01(t)).toString(16).padStart(2, "0")).join(""); };

/* ============================== exported props (also used in e24) ============================== */

/** Jaggu the jackal. blue 0..1 = how blue his fur is; crown = the leafy Sky King crown. */
export const Jaggu: React.FC<Who & { blue?: number; crown?: boolean }> = ({ blue = 0, crown, ...p }) => (
  <Character id="jaggu" x={p.x ?? 960} y={p.y ?? GY} size={p.size ?? 0.66} {...p} tint={mixHex(TAN, BLUE, blue)} crown={crown} />
);
export const Moti: React.FC<Who> = (p) => <Character id="moti" x={1500} y={GY} size={0.58} scarf="#f472b6" {...p} />;
export const Tiku: React.FC<Who> = (p) => <Character id="tiku" x={1300} y={GY} size={0.6} {...p} />;

/** Granny's big wooden tub of blue dye. (x, y) = bottom centre. tip = degrees, tipping LEFT around its bottom-left corner. */
export const Tub: React.FC<{ x: number; y: number; s?: number; tip?: number; level?: number; shine?: number }> = ({ x, y, s = 1, tip = 0, level = 1, shine = 0 }) => {
  const f = useCurrentFrame();
  return <svg width={360 * s} height={260 * s} viewBox="-180 -240 360 260" style={{ position: "absolute", left: x - 180 * s, top: y - 240 * s, overflow: "visible" }}>
    <ellipse cx={0} cy={6} rx={160} ry={18} fill="rgba(30,41,59,0.18)" />
    <g transform={`rotate(${-tip} -150 0)`}>
      <path d="M-150 -190 L-132 0 H132 L150 -190 Z" fill="#b7793f" stroke="#78350f" strokeWidth={7} strokeLinejoin="round" />
      {[-96, -48, 0, 48, 96].map((sx) => <line key={sx} x1={sx * 1.08} y1={-188} x2={sx * 0.94} y2={-2} stroke="#92582a" strokeWidth={5} />)}
      {[-160, -40].map((hy) => <path key={hy} d={`M${-150 + (hy + 190) * 0.095 - 4} ${hy} H${150 - (hy + 190) * 0.095 + 4}`} stroke="#64748b" strokeWidth={14} strokeLinecap="round" />)}
      <ellipse cx={0} cy={-190} rx={150} ry={30} fill="#92582a" stroke="#78350f" strokeWidth={7} />
      {level > 0 && <ellipse cx={0} cy={-186 + (1 - level) * 20} rx={134 * (0.7 + 0.3 * level)} ry={22 * (0.7 + 0.3 * level)} fill={DYE} stroke={DYE_D} strokeWidth={4} />}
      {level > 0 && <><ellipse cx={-40 + Math.sin(f / 20) * 10} cy={-190} rx={40} ry={7} fill="#93c5fd" opacity={0.7} /><ellipse cx={50} cy={-182} rx={22} ry={4} fill="#bfdbfe" opacity={0.6 + 0.3 * Math.sin(f / 9)} /></>}
      {shine > 0 && <circle cx={0} cy={-190} r={150} fill="#bfdbfe" opacity={shine * (0.25 + 0.1 * Math.sin(f / 8))} />}
    </g>
  </svg>;
};

/** A blue dye puddle spreading on the ground (p 0..1). */
export const Spill: React.FC<{ x: number; y: number; p: number; w?: number }> = ({ x, y, p, w = 520 }) => p <= 0 ? null : (
  <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <ellipse cx={x} cy={y} rx={w / 2 * p} ry={34 * p} fill={DYE} stroke={DYE_D} strokeWidth={4} opacity={0.9} />
    <ellipse cx={x - w * 0.12 * p} cy={y - 8} rx={w * 0.12 * p} ry={7 * p} fill="#93c5fd" opacity={0.7} />
  </svg>
);

/** A big blue splash burst around (x, y), p 0..1 (rises and falls). */
export const Splash: React.FC<{ x: number; y: number; p: number; s?: number }> = ({ x, y, p, s = 1 }) => {
  if (p <= 0 || p >= 1) return null; const k = Math.sin(p * Math.PI);
  return <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    {Array.from({ length: 12 }, (_, i) => { const a = -Math.PI * (0.08 + 0.84 * (i / 11)), r = (120 + rnd(i) * 160) * s * p;
      return <ellipse key={i} cx={x + Math.cos(a) * r} cy={y + Math.sin(a) * r + p * p * 160 * s} rx={(18 + rnd(i + 9) * 14) * s * k} ry={(26 + rnd(i + 3) * 14) * s * k} fill={i % 3 ? DYE : "#60a5fa"} stroke={DYE_D} strokeWidth={3} />; })}
  </svg>;
};

/** Blue drops dripping off (x = centre, y = top), looped. */
export const Drips: React.FC<{ x: number; y: number; w?: number; h?: number; n?: number; o?: number }> = ({ x, y, w = 220, h = 300, n = 6, o = 1 }) => {
  const f = useCurrentFrame(); if (o <= 0) return null;
  return <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: o }}>
    {Array.from({ length: n }, (_, i) => { const t = ((f / 40) + rnd(i + 5)) % 1, dx = (rnd(i) - 0.5) * w;
      return <path key={i} transform={`translate(${x + dx} ${y + t * h})`} d="M0 -14 Q9 0 0 8 Q-9 0 0 -14 Z" fill="#60a5fa" stroke={DYE_D} strokeWidth={2} opacity={Math.sin(t * Math.PI)} />; })}
  </svg>;
};

/** Skeins of blue wool hanging on Granny's washing line (between x1 and x2 at height y). */
export const WoolLine: React.FC<{ x1: number; x2: number; y: number; post?: number }> = ({ x1, x2, y, post = GY }) => {
  const f = useCurrentFrame(); const n = 4;
  return <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <rect x={x1 - 8} y={y - 30} width={16} height={post - y + 30} fill="#92400e" /><rect x={x2 - 8} y={y - 30} width={16} height={post - y + 30} fill="#92400e" />
    <path d={`M${x1} ${y} Q${(x1 + x2) / 2} ${y + 30} ${x2} ${y}`} stroke="#e5e7eb" strokeWidth={5} fill="none" />
    {Array.from({ length: n }, (_, i) => { const t = (i + 0.6) / (n + 0.2), sx = mix(x1, x2, t), sy = y + Math.sin(t * Math.PI) * 26, sw = Math.sin(f / 22 + i) * 3;
      return <g key={i} transform={`rotate(${sw} ${sx} ${sy})`}>
        <path d={`M${sx - 30} ${sy} Q${sx - 40} ${sy + 80} ${sx - 22} ${sy + 150} Q${sx} ${sy + 162} ${sx + 22} ${sy + 150} Q${sx + 40} ${sy + 80} ${sx + 30} ${sy} Z`} fill={i % 2 ? "#3b82f6" : "#2563eb"} stroke={DYE_D} strokeWidth={4} />
        {[30, 60, 90, 120].map((dy) => <path key={dy} d={`M${sx - 28} ${sy + dy} q28 10 56 0`} stroke="#93c5fd" strokeWidth={3} fill="none" opacity={0.7} />)}
      </g>; })}
  </svg>;
};

/** The big flat grey rock in the clearing (the "throne"). (x, y) = bottom centre; top surface at y - 120*s. */
export const FlatRock: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <svg width={520 * s} height={170 * s} viewBox="-260 -150 520 170" style={{ position: "absolute", left: x - 260 * s, top: y - 150 * s, overflow: "visible" }}>
    <ellipse cx={0} cy={8} rx={250} ry={20} fill="rgba(30,41,59,0.2)" />
    <path d="M-236 6 Q-252 -70 -200 -112 Q-120 -132 0 -128 Q140 -134 210 -108 Q256 -70 236 6 Z" fill="#a8a29e" stroke="#57534e" strokeWidth={7} strokeLinejoin="round" />
    <path d="M-200 -110 Q-110 -138 0 -130 Q140 -138 208 -108 Q120 -94 0 -98 Q-120 -94 -200 -110 Z" fill="#d6d3d1" />
    <path d="M-150 -40 q30 -14 60 0 M90 -60 q26 -10 50 4" stroke="#78716c" strokeWidth={5} fill="none" strokeLinecap="round" />
    <path d="M-220 0 q20 -22 40 0 q14 -16 30 0 M180 0 q16 -20 32 0" fill="#4ade80" stroke="#15803d" strokeWidth={3} />
  </svg>
);
export const ROCK_TOP = 120;

/** A leafy crown on its own (being made / held). (x, y) = centre. */
export const CrownProp: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <svg width={200 * s} height={120 * s} viewBox="-100 -60 200 120" style={{ position: "absolute", left: x - 100 * s, top: y - 60 * s, overflow: "visible", transform: `rotate(${rot}deg)` }}>
    {[-80, -55, -28, 0, 28, 55, 80].map((dx, i) => <ellipse key={dx} cx={dx} cy={-8 - Math.cos(dx / 60) * 8} rx={14} ry={32} fill={i % 2 ? "#22c55e" : "#4ade80"} stroke="#15803d" strokeWidth={4} transform={`rotate(${dx * 0.4} ${dx} 0)`} />)}
    <path d="M-92 18 Q0 34 92 18" stroke="#a16207" strokeWidth={10} fill="none" strokeLinecap="round" />
    {[[-50, 6, "#f472b6"], [0, 0, "#fde047"], [50, 6, "#f472b6"]].map(([fx, fy, fc]) => <g key={fx as number}>{[0, 72, 144, 216, 288].map((r) => <circle key={r} cx={(fx as number) + Math.cos((r * Math.PI) / 180) * 10} cy={(fy as number) + Math.sin((r * Math.PI) / 180) * 10} r={9} fill={fc as string} stroke="#be185d" strokeWidth={2} />)}<circle cx={fx as number} cy={fy as number} r={7} fill="#fb923c" /></g>)}
  </svg>
);

/** A big green leaf fan on a stick, waving. (x, y) = where the paw holds it. */
export const LeafFan: React.FC<{ x: number; y: number; s?: number; phase?: number; flip?: boolean }> = ({ x, y, s = 1, phase = 0, flip }) => {
  const f = useCurrentFrame(); const a = Math.sin(f / 7 + phase) * 22 + (flip ? 20 : -20);
  return <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`}>
      <path d="M0 0 L0 -150" stroke="#78350f" strokeWidth={10} strokeLinecap="round" />
      <path d="M0 -130 Q-80 -190 -30 -300 Q0 -330 30 -300 Q80 -190 0 -130 Z" fill="#22c55e" stroke="#14532d" strokeWidth={6} />
      <path d="M0 -140 V-300 M0 -180 l-30 -30 M0 -220 l-26 -28 M0 -180 l30 -30 M0 -220 l26 -28" stroke="#15803d" strokeWidth={4} fill="none" />
    </g>
  </svg>;
};

/** A muddy puddle with a reflection of Jaggu's face in it. (x, y) = centre. */
export const Puddle: React.FC<{ x: number; y: number; w?: number; h?: number; blue?: number; face?: boolean; mood?: Mood; ripple?: number; sky?: string }> = ({ x, y, w = 600, h = 200, blue = 1, face = true, mood = "surprised", ripple = 0, sky = "linear-gradient(180deg, #bae6fd 0%, #7dd3fc 100%)" }) => {
  const f = useCurrentFrame(); const size = (h * 0.72) / 322; const Hc = 702 * size; const fy = 0.56 * h + 0.622 * Hc;
  return <div style={{ position: "absolute", left: x - w / 2 - 22, top: y - h / 2 - 16, width: w + 44, height: h + 32, borderRadius: "50%", background: "#8b5e34" }}>
    <div style={{ position: "absolute", left: 22, top: 16, width: w, height: h, borderRadius: "50%", overflow: "hidden", background: sky, border: "6px solid #6b4423", boxSizing: "border-box" }}>
      {face && <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, transform: `translateY(${Math.sin(f / 10) * ripple * 6}px)`, opacity: 0.9 }}>
        <Character id="jaggu" x={w / 2} y={fy} size={size} mood={mood} tint={mixHex(TAN, BLUE, blue)} look={[0, -0.3]} />
      </div>}
      <div style={{ position: "absolute", left: w * 0.12, top: h * 0.2, width: w * 0.22, height: h * 0.08, borderRadius: "50%", background: "white", opacity: 0.55 }} />
      {ripple > 0 && [0, 1].map((k) => { const t = ((f / 40) + k / 2) % 1; return <div key={k} style={{ position: "absolute", left: w / 2 - w * 0.45 * t, top: h / 2 - h * 0.45 * t, width: w * 0.9 * t, height: h * 0.9 * t, borderRadius: "50%", border: "4px solid white", opacity: (1 - t) * 0.7 * ripple }} />; })}
    </div>
  </div>;
};

/** Music notes floating up from (x, y). */
export const Notes: React.FC<{ x: number; y: number; at?: number; n?: number; spread?: number }> = ({ x, y, at = 0, n = 4, spread = 110 }) => {
  const f = useCurrentFrame(); if (f < at) return null;
  return <>{Array.from({ length: n }, (_, i) => { const t = (((f - at) / 50) + i / n) % 1; return <div key={i} style={{ position: "absolute", left: x + (i - (n - 1) / 2) * spread + Math.sin(t * 6) * 20, top: y - t * 220, fontSize: 72, color: ["#fde047", "#f9a8d4", "#93c5fd", "#bef264"][i % 4], WebkitTextStroke: "3px #1e1b4b", paintOrder: "stroke fill", opacity: Math.sin(t * Math.PI), fontWeight: 900, fontFamily: "Rubik" }}>♪</div>; })}</>;
};

/** "Itchy" zigzags around a point. */
const Itch: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const f = useCurrentFrame();
  return <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    {[0, 1, 2].map((i) => { const a = -0.9 + i * 0.7, r = 60 + ((f / 2 + i * 7) % 14); return <path key={i} d={`M${x + Math.cos(a) * r} ${y + Math.sin(a) * r} l12 -10 l8 12 l12 -10`} stroke="#f43f5e" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />; })}
  </svg>;
};

/* ============================== the places ============================== */
type Tm = "day" | "noon" | "night";
const SKY: Record<Tm, string> = {
  day: "linear-gradient(180deg, #7dd3fc 0%, #bae6fd 55%, #fef9c3 100%)",
  noon: "linear-gradient(180deg, #38bdf8 0%, #7dd3fc 45%, #fef3c7 100%)",
  night: "linear-gradient(180deg, #0b1340 0%, #1e1b6b 55%, #3730a3 100%)",
};
const Puff: React.FC<{ x: number; y: number; s?: number; c?: string; o?: number }> = ({ x, y, s = 1, c = "white", o = 0.95 }) => (
  <svg width={300 * s} height={130 * s} viewBox="0 0 300 130" style={{ position: "absolute", left: x - 150 * s, top: y - 65 * s, overflow: "visible", opacity: o }}>
    <path d="M40 118 A44 44 0 0 1 56 40 A62 62 0 0 1 170 26 A52 52 0 0 1 258 62 A32 32 0 0 1 256 118 Z" fill={c} />
  </svg>
);
const Sun: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 95 }) => {
  const f = useCurrentFrame();
  return <>
    <div style={{ position: "absolute", left: x - r * 3, top: y - r * 3, width: r * 6, height: r * 6, borderRadius: "50%", background: "radial-gradient(circle, rgba(254,249,195,0.85) 0%, rgba(254,240,138,0.3) 40%, rgba(254,240,138,0) 70%)" }} />
    <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <g transform={`translate(${x} ${y}) rotate(${f * 0.4})`}>{Array.from({ length: 12 }, (_, i) => <line key={i} x1={r * 1.2} y1={0} x2={r * 1.55} y2={0} stroke="#fde047" strokeWidth={12} strokeLinecap="round" transform={`rotate(${i * 30})`} />)}</g>
      <circle cx={x} cy={y} r={r} fill="#fde047" stroke="#facc15" strokeWidth={6} />
    </svg>
  </>;
};
/** Heat shimmer wiggles over the ground. */
const Heat: React.FC<{ y?: number }> = ({ y = 690 }) => {
  const f = useCurrentFrame();
  return <svg width={W} height={H} style={{ ...FULL, pointerEvents: "none" }}>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${200 + i * 380} ${y - (i % 2) * 40} q20 -16 40 0 q20 16 40 0 q20 -16 40 0`} stroke="white" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.25 + 0.25 * Math.sin(f / 10 + i)} transform={`translate(0 ${-((f / 2 + i * 9) % 30)})`} />)}</svg>;
};
/** A round leafy tree (trunk at x, ground at y). */
const RTree: React.FC<{ x: number; y?: number; s?: number; c?: string; dark?: boolean }> = ({ x, y = GY, s = 1, c = "#22c55e", dark }) => (
  <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <rect x={x - 26 * s} y={y - 260 * s} width={52 * s} height={262 * s} rx={14 * s} fill={dark ? "#3b2a1a" : "#92400e"} stroke={dark ? "#1c140c" : "#713f12"} strokeWidth={5} />
    {[[0, -380, 170], [-120, -300, 120], [120, -300, 125], [-60, -470, 110], [70, -460, 115]].map(([dx, dy, r], i) => <circle key={i} cx={x + dx * s} cy={y + dy * s} r={r * s} fill={dark ? (i % 2 ? "#14532d" : "#166534") : (i % 2 ? c : mixHex(c, "#14532d", 0.25))} />)}
  </svg>
);
const Grass: React.FC<{ y?: number; c?: string; d?: string; n?: number; seed?: number; skip?: [number, number] }> = ({ y = GY, c = "#22c55e", d = "#15803d", n = 26, seed = 40, skip }) => (
  <svg width={W} height={H} style={FULL}>{Array.from({ length: n }, (_, i) => { const gx = rnd(i + seed) * W, gy = y - 10 + rnd(i + seed + 30) * 60; return skip && gx > skip[0] && gx < skip[1] ? null : <path key={i} d={`M${gx - 9} ${gy} l5 -18 l5 13 l5 -16 l5 21`} fill={c} stroke={d} strokeWidth={2} />; })}</svg>
);
const Flowers: React.FC<{ y?: number; n?: number; seed?: number }> = ({ y = 700, n = 12, seed = 90 }) => (
  <svg width={W} height={H} style={FULL}>{Array.from({ length: n }, (_, i) => { const fx = 60 + rnd(i + seed) * 1800, fy = y + rnd(i + seed + 9) * 120; return <g key={i}>{[0, 72, 144, 216, 288].map((an) => <circle key={an} cx={fx + Math.cos(an * Math.PI / 180) * 9} cy={fy + Math.sin(an * Math.PI / 180) * 9} r={8} fill={["#f9a8d4", "#fde047", "#c4b5fd", "#ffffff"][i % 4]} />)}<circle cx={fx} cy={fy} r={6} fill="#fb923c" /></g>; })}</svg>
);

/** The edge of the Whispering Woods: trees on the left, the open meadow on the right (towards Granny's cottage). */
const Woods: React.FC<{ time?: Tm }> = ({ time = "day" }) => {
  const f = useCurrentFrame(); const night = time === "night";
  return <AbsoluteFill>
    <div style={{ ...FULL, background: SKY[time] }} />
    {night ? <><StarField n={50} h={420} seed={3} /><Moon x={1560} y={170} r={80} /></> : <Sun x={time === "noon" ? 1180 : 1580} y={time === "noon" ? 120 : 170} r={time === "noon" ? 100 : 85} />}
    {!night && <><Puff x={420 + Math.sin(f / 90) * 20} y={150} s={0.8} /><Puff x={1640} y={90} s={0.55} /></>}
    <svg width={W} height={H} style={FULL}>
      <path d="M-50 640 Q500 560 1000 610 Q1500 560 1970 620 V1080 H-50 Z" fill={night ? "#1e3a2f" : "#86c07a"} />
      <path d="M-50 690 Q700 640 1300 680 Q1700 650 1970 690 V1080 H-50 Z" fill={night ? "#244d3a" : "#65b35f"} />
      <rect x={-50} y={GY - 20} width={2020} height={400} fill={night ? "#2f5d45" : "#5aa654"} />
      {/* a little cottage far away (Granny's) */}
      {!night && <g><rect x={1600} y={560} width={150} height={100} fill="#fef3c7" stroke="#92400e" strokeWidth={5} /><path d="M1585 565 L1675 500 L1765 565 Z" fill="#f472b6" stroke="#9d174d" strokeWidth={5} /><rect x={1660} y={605} width={30} height={55} fill="#b45309" /></g>}
      {/* path */}
      <path d={`M300 ${GY + 280} Q700 ${GY + 40} 1640 664`} stroke={night ? "#4b5563" : "#e7d3a6"} strokeWidth={70} fill="none" strokeLinecap="round" opacity={0.8} />
    </svg>
    {[[-40, 0.95], [190, 1.1], [420, 0.8]].map(([tx, s], i) => <RTree key={i} x={tx} s={s} dark={night} />)}
    <Grass c={night ? "#166534" : "#22c55e"} d={night ? "#0f3d23" : "#15803d"} />
    {!night && <Flowers y={720} n={10} />}
    {time === "noon" && <Heat />}
  </AbsoluteFill>;
};

/** Granny Bear's yard at hot noon: her cottage (left), a fence, the washing line with blue wool (right) and the dye tub. */
export const TUBX = 1060;
const Yard: React.FC<{ tub?: boolean; tip?: number; level?: number; shine?: number; spill?: number }> = ({ tub = true, tip = 0, level = 1, shine = 0, spill = 0 }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill>
    <div style={{ ...FULL, background: SKY.noon }} />
    <Sun x={1000} y={110} r={90} />
    <Puff x={1500 + Math.sin(f / 80) * 20} y={120} s={0.6} />
    <svg width={W} height={H} style={FULL}>
      <path d="M-50 620 Q600 560 1200 600 Q1600 570 1970 610 V1080 H-50 Z" fill="#86c07a" />
      <rect x={-50} y={GY - 40} width={2020} height={400} fill="#8fcf72" />
      <rect x={-50} y={GY + 40} width={2020} height={400} fill="#d9c08f" opacity={0.5} />
      {/* fence */}
      {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${560 + i * 64} 700 V620 l14 -16 l14 16 V700 Z`} fill="#fef3c7" stroke="#b45309" strokeWidth={4} />)}
      <rect x={560} y={636} width={1400} height={12} fill="#fde68a" stroke="#b45309" strokeWidth={3} />
      {/* Granny's cottage */}
      <rect x={40} y={430} width={440} height={340} fill="#fef3c7" stroke="#92400e" strokeWidth={8} />
      <path d="M10 440 L260 270 L510 440 Z" fill="#f472b6" stroke="#9d174d" strokeWidth={8} strokeLinejoin="round" />
      <rect x={340} y={290} width={60} height={110} fill="#a8a29e" stroke="#57534e" strokeWidth={6} />
      <rect x={90} y={500} width={130} height={110} rx={12} fill="#bae6fd" stroke="#92400e" strokeWidth={7} /><path d="M155 500 V610 M90 555 H220" stroke="#92400e" strokeWidth={5} />
      <path d="M80 615 H230" stroke="#16a34a" strokeWidth={18} strokeLinecap="round" />
      {[100, 140, 180, 214].map((px) => <circle key={px} cx={px} cy={604} r={10} fill="#f9a8d4" />)}
      <path d={`M300 ${GY - 30} V600 A60 60 0 0 1 420 600 V${GY - 30} Z`} fill="#b45309" stroke="#78350f" strokeWidth={7} />
      <circle cx={398} cy={680} r={8} fill="#fde047" />
      {/* a ball of blue wool + basket by the door */}
      <path d="M480 760 h120 l-12 -70 h-96 Z" fill="#d97706" stroke="#92400e" strokeWidth={5} />
      <circle cx={520} cy={680} r={30} fill="#3b82f6" stroke={DYE_D} strokeWidth={4} /><circle cx={566} cy={686} r={26} fill="#60a5fa" stroke={DYE_D} strokeWidth={4} />
    </svg>
    <WoolLine x1={1440} x2={1860} y={420} />
    <Spill x={TUBX - 200} y={GY + 4} p={spill} />
    {tub && <Tub x={TUBX} y={GY} s={0.95} tip={tip} level={level} shine={shine} />}
    <Grass y={GY + 30} c="#4ade80" d="#15803d" n={18} skip={[TUBX - 400, TUBX + 200]} />
    <Heat y={660} />
  </AbsoluteFill>;
};

/** The stream at the edge of the woods (noon). */
const Stream: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill>
    <div style={{ ...FULL, background: SKY.noon }} />
    <Sun x={1500} y={110} r={80} />
    <svg width={W} height={H} style={FULL}>
      <path d="M-50 600 Q600 540 1200 590 Q1600 560 1970 600 V1080 H-50 Z" fill="#86c07a" />
      <rect x={-50} y={660} width={2020} height={500} fill="#65b35f" />
      <path d={`M-50 720 Q500 690 960 730 Q1400 770 1970 720 V900 Q1400 940 960 900 Q500 870 -50 900 Z`} fill="#38bdf8" stroke="#0284c7" strokeWidth={6} />
      {Array.from({ length: 9 }, (_, i) => { const x = ((i * 240 + f * 2) % 2200) - 100; return <path key={i} d={`M${x} ${780 + (i % 3) * 36} q30 -10 60 0`} stroke="white" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />; })}
      {[[200, 700], [1700, 700], [1500, 910], [420, 905]].map(([rx, ry], i) => <ellipse key={i} cx={rx} cy={ry} rx={60} ry={24} fill="#a8a29e" stroke="#57534e" strokeWidth={5} />)}
      {[120, 160, 1780, 1820, 1860].map((rx, i) => <path key={i} d={`M${rx} 720 Q${rx + 6} 640 ${rx + (i % 2 ? 16 : -12)} 600`} stroke="#15803d" strokeWidth={8} fill="none" strokeLinecap="round" />)}
    </svg>
    {[[-60, 0.9], [140, 0.7]].map(([tx, s], i) => <RTree key={i} x={tx} y={680} s={s} />)}
  </AbsoluteFill>;
};

/** The forest clearing with the big flat rock: berry bushes, trees around, by day or by moonlight. moonY = moon height. */
export const ROCKX = 960;
const Clearing: React.FC<{ time?: "day" | "night"; rock?: boolean; moonY?: number }> = ({ time = "day", rock = true, moonY = 170 }) => {
  const f = useCurrentFrame(); const night = time === "night";
  return <AbsoluteFill>
    <div style={{ ...FULL, background: night ? SKY.night : SKY.day }} />
    {night ? <><StarField n={60} h={460} seed={7} /><Moon x={1500} y={moonY} r={95} /></> : <><Puff x={500 + Math.sin(f / 90) * 20} y={120} s={0.8} /><Puff x={1450} y={160} s={0.6} /></>}
    <svg width={W} height={H} style={FULL}>
      <path d="M-50 560 Q300 470 700 540 Q1100 460 1500 530 Q1750 480 1970 540 V1080 H-50 Z" fill={night ? "#1a3a2c" : "#4d9a58"} />
      <rect x={-50} y={640} width={2020} height={500} fill={night ? "#25503b" : "#6dbb62"} />
      <ellipse cx={960} cy={GY + 30} rx={900} ry={110} fill={night ? "#2c5c44" : "#86cf75"} />
    </svg>
    {[[60, 1.0], [300, 0.75], [1650, 0.8], [1880, 1.05]].map(([tx, s], i) => <RTree key={i} x={tx} y={680} s={s} c="#16a34a" dark={night} />)}
    <Bush x={520} y={700} scale={0.9} berries={night ? "#be123c" : "#dc2626"} />
    <Bush x={1420} y={700} scale={0.85} berries={night ? "#7c3aed" : "#7c3aed"} />
    {rock && <FlatRock x={ROCKX} y={GY - 6} s={1} />}
    <Grass c={night ? "#166534" : "#22c55e"} d={night ? "#0f3d23" : "#15803d"} skip={[ROCKX - 260, ROCKX + 260]} seed={70} />
    {!night && <Flowers y={760} n={9} seed={33} />}
    {night && <div style={{ ...FULL, background: "radial-gradient(ellipse at 1500px 170px, rgba(254,249,195,0.12) 0%, rgba(15,23,42,0.25) 70%)" }} />}
  </AbsoluteFill>;
};

/** The moon hill at night: a grassy hilltop where the jackals sing. */
const Hill: React.FC<{ moonY?: number; moonX?: number }> = ({ moonY = 220, moonX = 1460 }) => (
  <AbsoluteFill>
    <div style={{ ...FULL, background: SKY.night }} />
    <StarField n={80} h={520} seed={11} />
    <Moon x={moonX} y={moonY} r={140} />
    <svg width={W} height={H} style={FULL}>
      <path d="M-50 640 Q200 560 420 610 Q700 520 980 600 Q1300 540 1600 610 Q1800 570 1970 620 V1080 H-50 Z" fill="#14532d" />
      {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={i * 130 - 20} cy={600 + (i % 3) * 14} r={60 + (i % 4) * 14} fill="#0f3d23" />)}
      <path d="M-50 1080 V760 Q500 640 960 650 Q1450 640 1970 760 V1080 Z" fill="#2f6b48" stroke="#1e4d33" strokeWidth={6} />
      <path d="M300 720 Q960 640 1620 720" stroke="#3f8a5e" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.7} />
    </svg>
    <Grass c="#166534" d="#0f3d23" seed={12} n={20} />
  </AbsoluteFill>
);

/** Close-up push-in toward (x, y). */
const Focus: React.FC<{ x: number; y: number; to: number; tx?: number; ty?: number; at?: number; dur?: number; children: React.ReactNode }> = ({ x, y, to, tx = 960, ty = 460, at = 0, dur = 1, children }) => {
  const f = useCurrentFrame(); const e = ease(f, at, dur); const s = 1 + (to - 1) * e;
  const cl = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
  const dx = cl(x + (tx - x) * e, W - (W - x) * s, x * s), dy = cl(y + (ty - y) * e, H - (H - y) * s, y * s);
  return <AbsoluteFill style={{ transform: `translate(${dx - x}px, ${dy - y}px) scale(${s})`, transformOrigin: `${x}px ${y}px` }}>{children}</AbsoluteFill>;
};

/** A picture inside a soft panel (memories / far away). */
const Panel: React.FC<{ x: number; y: number; w: number; h: number; at?: number; bg?: string; children: React.ReactNode }> = ({ x, y, w, h, at = 0, bg = SKY.night, children }) => (
  <Pop at={at}><div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: 50, overflow: "hidden", border: "10px solid white", boxShadow: "0 14px 30px rgba(30,27,75,0.25)", background: bg }}>
    <div style={{ position: "relative", width: w, height: h }}>{children}</div>
  </div></Pop>
);

/** An old storybook (opening). */
const StoryBook: React.FC<{ x: number; y: number; open?: number }> = ({ x, y, open = 1 }) => (
  <div style={{ position: "absolute", left: x - 290, top: y - 200, width: 580, height: 400 }}>
    <svg width={580} height={400} viewBox="-290 -200 580 400" style={{ overflow: "visible" }}>
      <path d="M0 -150 Q-130 -190 -260 -150 L-260 150 Q-130 120 0 160 Z" fill="#fef3c7" stroke="#92400e" strokeWidth={8} transform={`scale(${0.3 + 0.7 * open} 1)`} />
      <path d="M0 -150 Q130 -190 260 -150 L260 150 Q130 120 0 160 Z" fill="#fef3c7" stroke="#92400e" strokeWidth={8} transform={`scale(${0.3 + 0.7 * open} 1)`} />
      {open > 0.8 && [-90, -40, 10, 60, 110].map((ly) => <line key={ly} x1={-210} y1={ly} x2={-50} y2={ly - 10} stroke="#d97706" strokeWidth={6} strokeLinecap="round" opacity={0.6} />)}
      {open > 0.8 && <><circle cx={130} cy={-60} r={50} fill="#fef9c3" stroke="#fde68a" strokeWidth={4} /><path d="M40 130 Q130 60 220 130 Z" fill="#4ade80" /></>}
      <line x1={0} y1={-150} x2={0} y2={160} stroke="#92400e" strokeWidth={8} />
    </svg>
    {open > 0.8 && <Character id="jaggu" x={430} y={320} size={0.24} mood="happy" tint={BLUE} look={[0, -1]} />}
  </div>
);

/* ---- shot helpers ---- */
// the clearing friends, standard spots
const PX = 470, RX = 650, MX = 1330, DXX = 1530;
const Pip: React.FC<Who> = (p) => <Character id="pip" x={PX} y={GY} size={0.6} {...p} />;
const Rocky: React.FC<Who> = (p) => <Character id="rocky" x={RX} y={GY} size={0.62} {...p} />;
const Mimi: React.FC<Who> = (p) => <Character id="mimi" x={MX} y={GY} size={0.58} {...p} />;
const Deer: React.FC<Who> = (p) => <Character id="deer" x={DXX} y={GY} size={0.6} {...p} />;
const Bobo: React.FC<Who> = (p) => <Character id="bobo" x={600} y={GY} size={0.7} {...p} />;
const KY = GY - ROCK_TOP; // Jaggu sitting on the rock
/** Jaggu on his rock throne in the clearing, crowned and blue. */
const Throne: React.FC<Who & { blue?: number; crown?: boolean }> = ({ blue = 1, crown = true, ...p }) => <Jaggu x={ROCKX} y={KY} size={0.62} blue={blue} crown={crown} {...p} />;
const hopY = (f: number, starts: number[], h = 50, d = 20) => starts.reduce((acc, s) => acc + (f >= s && f < s + d ? -Math.sin(((f - s) / d) * Math.PI) * h : 0), 0);

/* ============================== scenes ============================== */

// H  Bobo: "Little explorers, what would YOU do if you suddenly turned bright blue?"  (the hook question, before the greeting)
const SH = () => { const { at, sec, frame } = useLine(); const b = ease(frame, at("blue"), 24); return <>
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #a3d98f 0%, #6dbb62 100%)" }} />
  <Grass y={140} n={20} seed={5} /><Grass y={1000} n={20} seed={9} />
  <Puddle x={1260} y={430} w={980} h={600} blue={b} ripple={0.4} sky={SKY.noon} />
  <Bobo x={380} size={0.84} mood="excited" pose="point" look={[1, -0.2]} at={sec(0.05)} />
  <T x={1260} y={100} size={80} bg="#7c3aed" rotate={-2} at={sec(0.05)}>What would YOU do...</T>
  <Pop at={at("blue")}><T x={1260} y={790} size={100} color="#60a5fa" stroke rotate={2}>...if you turned BLUE?</T></Pop>
  <Sparkles x={1260} y={430} at={at("blue")} spread={360} color="#bfdbfe" count={9} />
</>; };

// 0  Bobo's greeting
const S0 = () => { const { at, sec, frame } = useLine(); return <>
  <Clearing />
  <TitleSign x={1380} y={290} at={sec(0.05)} />
  <Bobo x={560} size={0.84} mood="excited" pose={frame >= at("ready") ? "cheer" : "wave"} look={[0.3, 0.2]} at={sec(0.05)} jump={at("begin")} />
  <T x={1380} y={620} size={66} bg="#2563eb" rotate={2} at={at("explorers")}>Hello, little explorers!</T>
  <Sparkles x={560} y={300} at={at("begin")} spread={300} count={10} color="#fef08a" />
</>; };

// 1  Bobo: "Today's story is a Panchatantra tale, a very old story from India."
const S1 = () => { const { at, frame } = useLine(); const o = ease(frame, at("panchatantra"), 30); return <>
  <Clearing />
  <Bobo x={460} size={0.8} mood="excited" pose="point" look={[1, -0.3]} />
  <Pop at={at("story")}><StoryBook x={1300} y={430} open={o} /></Pop>
  {o > 0.5 && <Sparkles x={1300} y={400} spread={320} color="#93c5fd" />}
  <Pop at={at("panchatantra")}><T x={1300} y={140} size={96} bg="#b45309" rotate={-3}>Panchatantra</T></Pop>
  <Pop at={at("india")}><T x={1300} y={710} size={70} color="#fde047" stroke rotate={2}>A very old story from India</T></Pop>
</>; };

// 2  Bobo: "It's about a little jackal who turned bright blue!"
const S2 = () => { const { at, frame } = useLine(); const b = ease(frame, at("blue"), 24); return <>
  <Clearing />
  <Bobo x={420} size={0.72} mood="excited" pose="open" look={[1, -0.2]} />
  <Jaggu x={1150} size={0.72} mood={b > 0.5 ? "surprised" : "happy"} pose={b > 0.5 ? "shrug" : "wave"} look={[0, -0.2]} at={at("jackal")} blue={b} />
  <Sparkles x={1150} y={450} at={at("blue")} spread={300} color="#93c5fd" count={9} />
  <Pop at={at("jackal")}><T x={1150} y={140} size={84} bg="#b45309" rotate={-3}>A little jackal</T></Pop>
  <Pop at={at("blue")}><T x={1600} y={330} size={110} color="#60a5fa" stroke rotate={4}>BLUE!</T></Pop>
</>; };

// 3  "At the edge of the Whispering Woods lived a young jackal named Jaggu."
const S3 = () => { const { at, sec } = useLine(); return <>
  <Woods />
  <T x={960} y={110} size={64} bg="#7c3aed" at={sec(0.05)}>Jaggu the Blue Jackal</T>
  <Pop at={at("whispering")}><T x={1200} y={260} size={86} bg="#15803d" rotate={-3}>The Whispering Woods</T></Pop>
  <Jaggu x={900} size={0.68} mood="excited" pose="wave" look={[0.3, 0]} at={at("jaggu")} />
  <Pop at={at("jaggu")}><T x={900} y={290} size={110} color="#fbbf24" stroke rotate={3}>Jaggu!</T></Pop>
</>; };

// 4  "Jaggu had a bushy tail, pointy ears, and a big voice."
const S4 = () => { const { at, frame } = useLine(); const v = at("voice"); return <>
  <Focus x={900} y={560} to={1.25} tx={900} ty={560}><Woods />
    <Jaggu x={900} size={0.68} mood={frame >= v ? "excited" : "happy"} look={[0.2, 0]} talk={frame >= v} /></Focus>
  <Pop at={at("tail")}><T x={1460} y={560} size={78} bg="#b45309" rotate={3}>Bushy tail</T></Pop>
  <Pop at={at("ears")}><T x={480} y={180} size={78} bg="#db2777" rotate={-3}>Pointy ears</T></Pop>
  <Waves x={900} y={520} at={v} color="#fde047" size={500} />
  <Pop at={v}><T x={1460} y={220} size={96} color="#fde047" stroke rotate={-3}>A BIG voice!</T></Pop>
</>; };

// 5  "Every full moon, Jaggu sang with his best friends, Tiku and Moti."
const S5 = () => { const { at } = useLine(); return <>
  <Hill />
  <Jaggu x={760} size={0.66} mood="happy" look={[1, 0]} />
  <Tiku x={1080} at={at("tiku")} mood="excited" pose="wave" look={[-1, 0]} face="left" />
  <Moti x={1360} at={at("moti")} mood="excited" pose="wave" look={[-1, 0]} face="left" />
  <Pop at={at("full")}><T x={480} y={180} size={86} bg="#4338ca" rotate={-3}>Every full moon</T></Pop>
  <Pop at={at("tiku")}><T x={1080} y={340} size={74} color="#fde68a" stroke rotate={-2}>Tiku</T></Pop>
  <Pop at={at("moti")}><T x={1360} y={360} size={74} color="#f9a8d4" stroke rotate={2}>Moti</T></Pop>
</>; };

// 6  "They sat on the hill and sang to the moon. Ah-woo!"
const S6 = () => { const { at, frame } = useLine(); const s = at("sang"); const up = frame >= s ? -1 : 0; return <>
  <Hill moonY={200} />
  <Jaggu x={700} size={0.66} mood={frame >= s ? "excited" : "happy"} look={[0.4, up]} talk={frame >= s} />
  <Tiku x={980} mood={frame >= s ? "excited" : "happy"} look={[0.4, up]} talk={frame >= s} />
  <Moti x={1240} mood={frame >= s ? "excited" : "happy"} look={[0.4, up]} talk={frame >= s} />
  <Notes x={980} y={330} at={s} n={5} spread={160} />
  <Pop at={at("hill")}><T x={420} y={170} size={80} bg="#15803d" rotate={-3}>On the hill</T></Pop>
  <Pop at={at("moon")}><T x={1040} y={150} size={120} color="#fef08a" stroke rotate={3}>Ah-woo!</T></Pop>
</>; };

// 7  "One hot afternoon, the sun was high and bright."
const S7 = () => { const { at, frame } = useLine(); return <>
  <Woods time="noon" />
  <Pop at={at("hot")}><T x={560} y={200} size={100} bg="#ea580c" rotate={-3}>A hot afternoon</T></Pop>
  <Pop at={at("hot")}><Icon name="thermometer" x={260} y={420} size={170} color="#ef4444" rotate={-8} /></Pop>
  <Pop at={at("high")}><T x={1180} y={330} size={84} color="#fde047" stroke rotate={3}>High and bright!</T></Pop>
  {frame >= at("bright") && <Sparkles x={1180} y={120} spread={200} color="#fef08a" />}
</>; };

// 8  "Jaggu wandered out of the woods, sniffing here and there."
const S8 = () => { const { at, frame, dur } = useLine(); const x = mix(280, 1200, ease(frame, 0, dur)); const sn = at("sniffing"); return <>
  <Woods time="noon" />
  <Jaggu x={x} size={0.64} mood="happy" walk look={[frame >= sn ? Math.sin(frame / 10) : 1, 0.6]} />
  <Pop at={at("wandered")}><T x={960} y={170} size={84} bg="#b45309" rotate={-3}>Out of the woods</T></Pop>
  <Show at={sn}><T x={x - 150} y={380} size={66} color="#fde68a" stroke rotate={-6}>sniff</T></Show>
  <Show at={sn + 25}><T x={x + 200} y={330} size={66} color="#fde68a" stroke rotate={6}>sniff</T></Show>
  <Pop at={at("there")}><T x={1500} y={260} size={72} bg="#16a34a" rotate={3}>Here and there</T></Pop>
</>; };

// 9  Jaggu: "Sniff, sniff. What's in Granny Bear's yard today?"
const S9 = () => { const { at, frame } = useLine(); return <>
  <Yard />
  <Jaggu x={720} size={0.66} mood={frame >= at("yard") ? "excited" : "happy"} look={[1, frame < at("yard") ? 0.5 : 0]} />
  <Pop at={at("sniff")}><T x={500} y={210} size={84} color="#fde68a" stroke rotate={-4}>Sniff, sniff!</T></Pop>
  <Pop at={at("yard")}><T x={1200} y={200} size={84} bg="#db2777" rotate={3}>Granny Bear's yard</T></Pop>
  <Pop at={at("today")}><Icon name="question" x={900} y={330} size={120} color="#a78bfa" rotate={12} /></Pop>
</>; };

// 10  "In Granny's yard stood a big wooden tub, full of blue dye."
const S10 = () => { const { at, frame } = useLine(); return <>
  <Focus x={TUBX} y={640} to={1.35} tx={960} ty={580}><Yard shine={frame >= at("dye") ? 1 : 0} /></Focus>
  <Pop at={at("tub")}><T x={560} y={200} size={86} bg="#92400e" rotate={-3}>A big wooden tub</T></Pop>
  <Pop at={at("dye")}><T x={1440} y={240} size={100} color="#60a5fa" stroke rotate={3}>Blue dye!</T></Pop>
  <Sparkles x={960} y={420} at={at("dye")} spread={260} color="#bfdbfe" />
</>; };

// 11  "Granny used the dye to make her wool blue, for cosy blankets."
const Blanket: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <svg width={340 * s} height={240 * s} viewBox="-170 -120 340 240" style={{ position: "absolute", left: x - 170 * s, top: y - 120 * s, overflow: "visible" }}>
    <path d="M-160 -100 Q0 -120 160 -100 L150 100 Q0 116 -150 100 Z" fill="#3b82f6" stroke={DYE_D} strokeWidth={6} />
    {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => (r + c) % 2 ? <rect key={`${r}${c}`} x={-140 + c * 72} y={-90 + r * 62} width={66} height={56} rx={8} fill="#93c5fd" /> : null))}
    {[-120, -60, 0, 60, 120].map((fx) => <line key={fx} x1={fx} y1={104} x2={fx} y2={124} stroke={DYE_D} strokeWidth={5} strokeLinecap="round" />)}
  </svg>
);
const S11 = () => { const { at } = useLine(); return <>
  <Yard />
  <Character id="granny" x={1300} y={GY} size={0.66} mood="happy" pose="hold" holding="basket" specs="eyes" look={[-0.5, 0]} face="left" at={at("granny")} />
  <Pop at={at("wool")}><T x={1650} y={200} size={84} bg="#2563eb" rotate={3}>Blue wool</T></Pop>
  <Panel x={560} y={330} w={560} h={380} at={at("blankets")} bg="linear-gradient(180deg, #fde68a 0%, #fbcfe8 100%)">
    <Blanket x={280} y={180} s={1.2} />
  </Panel>
  <Pop at={at("cosy")}><T x={560} y={620} size={80} color="#fde047" stroke rotate={-2}>Cosy blankets!</T></Pop>
</>; };

// 12  Jaggu: "Ooh! It looks like a piece of the sky!"
const S12 = () => { const { at } = useLine(); return <>
  <Focus x={TUBX - 160} y={600} to={1.4} tx={900} ty={560}><Yard shine={0.6} />
    <Jaggu x={TUBX - 330} size={0.66} mood="excited" look={[1, 0.6]} /></Focus>
  <Pop at={at("ooh")}><T x={500} y={170} size={110} color="#fde047" stroke rotate={-4}>Ooh!</T></Pop>
  <Thought x={1460} y={260} w={480} h={300} at={at("sky")} tail={[1100, 420]}><div style={{ ...FULL, background: SKY.day }} /><Puff x={240} y={170} s={0.9} /></Thought>
  <Pop at={at("sky")}><T x={1460} y={520} size={74} bg="#0284c7" rotate={3}>A piece of the sky!</T></Pop>
</>; };

// 13  "He wagged his tail, excited. Wag, wag... bump!"
const S13 = () => { const { at, frame } = useLine(); const b = at("bump"); const wig = frame < b ? Math.sin(frame / 3) * 6 : 0; return <>
  <Yard tip={frame >= b ? Math.sin(Math.min(1, (frame - b) / 10) * Math.PI) * 8 : 0} />
  <div style={{ ...FULL, transform: `rotate(${wig}deg)`, transformOrigin: `${TUBX - 300}px ${GY}px` }}><Jaggu x={TUBX - 300} size={0.66} mood={frame >= b ? "surprised" : "excited"} look={[1, 0.5]} /></div>
  <Pop at={at("wag")}><T x={500} y={220} size={90} color="#fde68a" stroke rotate={-5}>Wag, wag...</T></Pop>
  <Show at={b}><Shake at={b} dur={14}><T x={1300} y={260} size={120} color="#fde047" stroke rotate={4}>BUMP!</T></Shake></Show>
</>; };

// 14  "Splash! The tub tipped over, and blue dye poured all over Jaggu!"
const S14 = () => { const { at, frame } = useLine(); const sp = at("splash"), tp = at("tipped"), po = at("poured");
  const tip = frame < sp ? 0 : ease(frame, sp, 14) * 70; const blue = ease(frame, sp + 4, 30); return <>
  <Yard tip={tip} level={1 - ease(frame, sp + 8, 30)} spill={ease(frame, sp + 10, 30)} />
  <Jaggu x={TUBX - 300} size={0.66} mood="surprised" pose={frame >= sp ? "cover" : "idle"} look={[0.6, -0.4]} blue={blue} />
  <Splash x={TUBX - 300} y={420} p={clamp01((frame - sp) / 34)} s={1.1} />
  <Drips x={TUBX - 300} y={420} o={frame >= po ? 1 : 0} />
  <Show at={sp}><Shake at={sp} dur={16}><T x={480} y={220} size={140} color="#60a5fa" stroke rotate={-4}>SPLASH!</T></Shake></Show>
  <Pop at={tp}><T x={1450} y={220} size={80} bg="#92400e" rotate={3}>The tub tipped over!</T></Pop>
  <Pop at={po}><T x={1450} y={390} size={80} color="#93c5fd" stroke rotate={-2}>Blue all over!</T></Pop>
</>; };

// 15  "He blinked and shook himself. Shake, shake, shake!"
const S15 = () => { const { at, frame } = useLine(); const s1 = at("shake"); const shaking = frame >= s1; const sx = shaking ? Math.sin(frame * 1.6) * 16 : 0; return <>
  <Yard tip={70} level={0} spill={1} />
  <div style={{ ...FULL, transform: `translateX(${sx}px)` }}><Jaggu x={TUBX - 300} size={0.66} mood={frame >= at("blinked") && frame < s1 ? "surprised" : "happy"} look={[0, 0]} blue={1} /></div>
  <Drips x={TUBX - 300} y={380} w={shaking ? 520 : 220} n={shaking ? 12 : 5} />
  <Pop at={at("blinked")}><T x={480} y={210} size={84} bg="#475569" rotate={-3}>Blink, blink</T></Pop>
  {[0, 1, 2].map((i) => <Show key={i} at={at("shake", i + 1)}><Shake at={at("shake", i + 1)} dur={10}><T x={1180 + i * 230} y={200 + i * 120} size={86} color="#93c5fd" stroke rotate={i % 2 ? 5 : -5}>Shake!</T></Shake></Show>)}
</>; };

// 16  Jaggu: "I'm okay! But... why is my tail blue?"
const S16 = () => { const { at, frame } = useLine(); const t = at("tail"); return <>
  <Focus x={TUBX - 300} y={560} to={1.3} tx={900} ty={560}><Yard tip={70} level={0} spill={1} />
    <Jaggu x={TUBX - 300} size={0.66} mood={frame >= t ? "surprised" : "happy"} pose={frame >= t ? "shrug" : "cheer"} look={frame >= t ? [1, 0.6] : [0, 0]} blue={1} /></Focus>
  <Pop at={at("okay")}><T x={500} y={200} size={90} bg="#16a34a" rotate={-3}>I'm okay!</T></Pop>
  <Pop at={t}><Icon name="question" x={1420} y={360} size={140} color="#a78bfa" rotate={12} /></Pop>
  <Pop at={at("blue")}><T x={1460} y={170} size={96} color="#60a5fa" stroke rotate={3}>Blue tail?!</T></Pop>
</>; };

// 17  "He looked into a puddle. A bright blue face looked back!"
const S17 = () => { const { at, frame } = useLine(); return <>
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #86c07a 0%, #5aa654 100%)" }} />
  <Grass y={260} n={30} seed={5} /><Grass y={1000} n={30} seed={9} />
  <Puddle x={960} y={480} w={1100} h={600} blue={1} face={frame >= at("face")} ripple={frame < at("face") ? 1 : 0.3} sky={SKY.noon} />
  <Pop at={at("puddle")}><T x={420} y={130} size={80} bg="#92400e" rotate={-3}>A puddle</T></Pop>
  <Pop at={at("face")}><T x={1500} y={130} size={84} color="#60a5fa" stroke rotate={3}>A blue face!</T></Pop>
</>; };

// 18  Jaggu: "Who is that? Wait... is that me?"
const S18 = () => { const { at, frame } = useLine(); const me = at("me"); return <>
  <Woods time="noon" />
  <Puddle x={1260} y={GY + 20} w={420} h={110} blue={1} face={false} sky={SKY.noon} />
  <Jaggu x={900} size={0.68} mood={frame >= me ? "surprised" : "thinking"} pose={frame >= me ? "cover" : "think"} look={[1, 1]} blue={1} jump={me} />
  <Pop at={at("who")}><Icon name="question" x={1260} y={430} size={130} color="#a78bfa" rotate={-10} /></Pop>
  <Pop at={at("wait")}><T x={480} y={200} size={86} bg="#7c3aed" rotate={-3}>Wait...</T></Pop>
  <Show at={me}><Shake at={me} dur={14}><T x={1300} y={200} size={110} color="#fde047" stroke rotate={4}>Is that ME?!</T></Shake></Show>
</>; };

// 19  "Jaggu was blue from his ears to the tip of his tail."
const S19 = () => { const { at } = useLine(); return <>
  <Woods time="noon" />
  <Jaggu x={960} size={0.76} mood="worried" pose="shrug" look={[0, -0.2]} blue={1} />
  <Pop at={at("ears")}><T x={560} y={170} size={84} bg="#2563eb" rotate={-3}>Blue ears</T></Pop>
  <Pop at={at("tail")}><T x={1440} y={560} size={84} bg="#2563eb" rotate={3}>Blue tail</T></Pop>
  <Pop at={at("tip")}><T x={1420} y={220} size={96} color="#60a5fa" stroke rotate={-2}>All blue!</T></Pop>
</>; };

// 20  "He washed in the stream. Scrub, scrub, scrub! Still blue."
const S20 = () => { const { at, frame } = useLine(); const st = at("still"); const sc = [at("scrub"), at("scrub", 2), at("scrub", 3)]; const rub = sc.some((s) => frame >= s && frame < s + 16); return <>
  <Stream />
  <Jaggu x={960} y={GY + 40} size={0.66} mood={frame >= st ? "sad" : "thinking"} pose={rub ? "cover" : "hold"} look={[0, 0.6]} blue={1} />
  <svg width={W} height={H} style={FULL}><path d={`M700 ${GY + 30} Q960 ${GY + 60} 1220 ${GY + 30} Q960 ${GY + 90} 700 ${GY + 30} Z`} fill="#38bdf8" opacity={0.8} /></svg>
  {frame >= sc[0] && <Waves x={960} y={GY + 40} color="#e0f2fe" size={420} />}
  {sc.map((s, i) => <Show key={i} at={s}><T x={420 + i * 0} y={200 + i * 130} size={80} color="#e0f2fe" stroke rotate={i % 2 ? 4 : -4}>Scrub!</T></Show>)}
  <Pop at={at("stream")}><T x={1450} y={170} size={80} bg="#0284c7" rotate={3}>The stream</T></Pop>
  <Pop at={st}><T x={1450} y={340} size={96} color="#60a5fa" stroke rotate={-3}>Still blue!</T></Pop>
</>; };

// 21  Jaggu: "Oh no! What will everyone say?"
const S21 = () => { const { at } = useLine(); return <>
  <Woods time="noon" />
  <Jaggu x={760} size={0.68} mood="worried" pose="cover" look={[0.4, -0.4]} blue={1} />
  <Pop at={at("oh")}><T x={420} y={190} size={100} bg="#475569" rotate={-3}>Oh no!</T></Pop>
  <Thought x={1360} y={330} w={620} h={380} at={at("everyone")} tail={[960, 450]}>
    <div style={{ ...FULL, background: SKY.day }} />
    {["pip", "rocky", "mimi", "deer"].map((id, i) => <Character key={id} id={id} x={110 + i * 135} y={350} size={0.27} mood="surprised" look={[0, 0]} />)}
    {[0, 1, 2].map((i) => <Icon key={i} name="question" x={150 + i * 160} y={80} size={70} color="#a78bfa" rotate={i * 10 - 10} />)}
  </Thought>
</>; };

// 22  "He tiptoed back into the woods, very slowly."
const S22 = () => { const { at, frame, dur } = useLine(); const x = mix(1500, 500, ease(frame, 0, dur)); const tip = Math.abs(Math.sin(frame / 14)) * -14; return <>
  <Woods time="day" />
  <Jaggu x={x} y={GY + tip} size={0.62} mood="worried" look={[-1, 0]} face="left" blue={1} />
  <Pop at={at("tiptoed")}><T x={960} y={180} size={90} bg="#7c3aed" rotate={-3}>Tiptoe, tiptoe...</T></Pop>
  <Pop at={at("slowly")}><T x={1400} y={330} size={80} color="#c4b5fd" stroke rotate={3}>Very slowly</T></Pop>
</>; };

// 23  "Pip and Rocky were picking berries by the big flat rock."
const S23 = () => { const { at } = useLine(); return <>
  <Clearing />
  <Pip x={560} mood="happy" pose="hold" holding="strawberry" look={[-0.4, -0.2]} at={at("pip")} face="left" />
  <Rocky x={380} mood="happy" pose="hold" holding="strawberry" look={[0.6, -0.2]} at={at("rocky")} />
  <Pop at={at("berries")}><T x={480} y={240} size={84} bg="#dc2626" rotate={-3}>Picking berries</T></Pop>
  <Pop at={at("rock")}><T x={ROCKX + 300} y={430} size={84} bg="#57534e" rotate={3}>The big flat rock</T></Pop>
</>; };

// 24  Pip: "Rocky, look! A bright blue animal!"
const S24 = () => { const { at, frame } = useLine(); const lk = at("look"); return <>
  <Clearing />
  <Pip x={560} mood={frame >= lk ? "surprised" : "happy"} pose={frame >= lk ? "point" : "hold"} holding="strawberry" look={[1, 0]} />
  <Rocky x={380} mood="happy" holding="strawberry" look={[1, 0]} />
  <Jaggu x={1500} size={0.62} mood="worried" look={[-1, 0]} face="left" blue={1} at={at("look")} />
  <Pop at={lk}><T x={560} y={230} size={96} color="#fde047" stroke rotate={-4}>Look!</T></Pop>
  <Pop at={at("animal")}><T x={1450} y={250} size={80} bg="#2563eb" rotate={3}>A blue animal!</T></Pop>
</>; };

// 25  Rocky: "Whoa! I've never seen a blue animal before!"
const S25 = () => { const { at } = useLine(); return <>
  <Clearing />
  <Rocky x={620} mood="surprised" pose="shrug" look={[1, 0]} jump={at("whoa")} />
  <Pip x={420} mood="excited" look={[1, 0]} />
  <Jaggu x={1400} size={0.64} mood="worried" look={[-1, 0]} face="left" blue={1} />
  <Show at={at("whoa")}><Shake at={at("whoa")} dur={12}><T x={620} y={200} size={110} color="#fde047" stroke rotate={-4}>Whoa!</T></Shake></Show>
  <Pop at={at("never")}><T x={1300} y={210} size={80} bg="#7c3aed" rotate={3}>Never seen one!</T></Pop>
</>; };

// 26  "Mimi and Little Deer came running to see."
const S26 = () => { const { at, frame } = useLine(); const r = ease(frame, at("running"), 40); return <>
  <Clearing />
  <Pip x={420} mood="excited" look={[1, 0]} /><Rocky x={600} mood="surprised" look={[1, 0]} />
  <Jaggu x={1000} size={0.64} mood="worried" look={[1, 0]} blue={1} />
  <Mimi x={mix(2100, 1340, r)} mood="excited" walk={r > 0 && r < 1} look={[-1, 0]} face="left" at={at("mimi")} />
  <Deer x={mix(2350, 1580, r)} mood="excited" walk={r > 0 && r < 1} look={[-1, 0]} face="left" at={at("mimi")} />
  <Pop at={at("running")}><T x={1460} y={210} size={80} bg="#db2777" rotate={3}>Running to see!</T></Pop>
</>; };

// 27  Little Deer: "Are you from the sky? You're the colour of the sky!"
const S27 = () => { const { at } = useLine(); return <>
  <Clearing />
  <Pip x={420} mood="excited" look={[1, 0]} /><Rocky x={600} mood="surprised" look={[1, 0]} />
  <Jaggu x={1000} size={0.64} mood="surprised" look={[1, 0]} blue={1} />
  <Mimi x={1340} mood="excited" look={[-1, 0]} face="left" />
  <Deer x={1580} mood="excited" pose="point" look={[-1, -0.2]} face="left" />
  <Thought x={1300} y={240} w={440} h={260} at={at("sky")} tail={[1560, 440]}><div style={{ ...FULL, background: SKY.day }} /><Puff x={220} y={150} s={0.8} /></Thought>
  <Pop at={at("colour")}><T x={560} y={230} size={80} bg="#0284c7" rotate={-3}>From the sky?</T></Pop>
</>; };

// 28  "Jaggu opened his mouth to say, I'm just Jaggu."
const S28 = () => { const { at, frame } = useLine(); return <>
  <Focus x={1000} y={500} to={1.3} tx={960} ty={520}><Clearing />
    <Jaggu x={1000} size={0.64} mood="neutral" look={[0, 0]} blue={1} talk={frame >= at("opened") && frame < at("opened") + 30} />
    <Mimi x={1340} mood="excited" look={[-1, 0]} face="left" /></Focus>
  <Pop at={at("just")}><T x={500} y={250} size={90} bg="#b45309" rotate={-3}>"I'm just Jaggu..."</T></Pop>
</>; };

// 29  "But then he had an idea. A fibbing idea."
const S29 = () => { const { at, frame } = useLine(); const fb = at("fibbing"); return <>
  <Clearing />
  <Jaggu x={1000} size={0.66} mood={frame >= fb ? "excited" : "thinking"} pose="think" look={[0.6, -0.8]} blue={1} />
  <Pop at={at("idea")}><Icon name="bulb" x={1260} y={260} size={160} color="#facc15" /></Pop>
  <Pop at={fb}><T x={560} y={220} size={92} bg="#7c3aed" rotate={-3}>A fibbing idea...</T></Pop>
  <Pop at={fb}><Mark kind="cross" x={1480} y={420} size={120} /></Pop>
</>; };

// 30  Jaggu: "Yes! I am... the Sky King! The sky sent me here!"
const S30 = () => { const { at, frame } = useLine(); const k = at("king"); return <>
  <Clearing />
  <Pip x={420} mood="surprised" look={[1, -0.2]} /><Rocky x={600} mood="surprised" look={[1, -0.2]} />
  <Jaggu x={1000} size={0.7} mood="excited" pose={frame >= k ? "cheer" : "wave"} look={[0, -0.2]} blue={1} jump={k} />
  <Mimi x={1340} mood="surprised" look={[-1, -0.2]} face="left" /><Deer x={1580} mood="surprised" look={[-1, -0.2]} face="left" />
  <Sparkles x={1000} y={330} at={k} spread={340} color="#93c5fd" count={10} />
  <Pop at={k}><T x={1000} y={150} size={120} color="#60a5fa" stroke rotate={-3}>THE SKY KING!</T></Pop>
</>; };

// 31  Mimi: "A Sky King? In our woods? Wow!"
const S31 = () => { const { at } = useLine(); return <>
  <Clearing />
  <Jaggu x={700} size={0.66} mood="happy" look={[1, 0]} blue={1} />
  <Mimi x={1160} size={0.64} mood="excited" pose="cheer" look={[-1, -0.2]} face="left" jump={at("wow")} />
  <Deer x={1420} mood="excited" look={[-1, 0]} face="left" />
  <Pop at={at("woods")}><T x={1200} y={200} size={84} bg="#15803d" rotate={-3}>In our woods?</T></Pop>
  <Pop at={at("wow")}><T x={1600} y={340} size={110} color="#fde047" stroke rotate={4}>Wow!</T></Pop>
  <Sparkles x={1160} y={400} at={at("wow")} spread={200} />
</>; };

// 32  "The friends made him a crown of leaves and flowers."
const S32 = () => { const { at, frame } = useLine(); const c = at("crown"), fl = at("flowers"); const mv = ease(frame, fl, 24); return <>
  <Clearing />
  <Jaggu x={1000} size={0.66} mood="excited" look={[-0.4, -0.6]} blue={1} crown={frame >= fl + 24} />
  <Pip x={620} mood="happy" pose="cheer" look={[0.6, -0.6]} /><Mimi x={1380} mood="happy" pose="cheer" look={[-0.6, -0.6]} face="left" />
  {frame >= c && frame < fl + 24 && <CrownProp x={mix(800, 1000, mv)} y={mix(330, 290, mv)} s={mix(1.2, 0.8, mv)} />}
  <Pop at={c}><T x={560} y={200} size={86} bg="#16a34a" rotate={-3}>A leafy crown!</T></Pop>
  <Pop at={fl}><T x={1450} y={200} size={80} bg="#db2777" rotate={3}>And flowers!</T></Pop>
</>; };

// 33  "They brought him berries, nuts, and sweet red apples."
const S33 = () => { const { at } = useLine(); return <>
  <Clearing />
  <Throne mood="excited" look={[0, 0.4]} />
  <Pip x={560} mood="happy" pose="hold" holding="strawberry" look={[1, -0.3]} />
  <Rocky x={1380} mood="happy" pose="hold" holding="apple" look={[-1, -0.3]} face="left" />
  <Pop at={at("berries")}><Icon name="strawberry" x={760} y={GY - 40} size={120} color="#ef4444" /></Pop>
  <Pop at={at("nuts")}><Icon name="acorn" x={1160} y={GY - 40} size={110} color="#a16207" /></Pop>
  <Pop at={at("apples")}><Icon name="apple" x={1260} y={GY - 50} size={130} color="#ef4444" /></Pop>
  <Pop at={at("berries")}><T x={480} y={210} size={80} bg="#dc2626" rotate={-3}>Berries!</T></Pop>
  <Pop at={at("nuts")}><T x={960} y={140} size={80} bg="#a16207" rotate={2}>Nuts!</T></Pop>
  <Pop at={at("apples")}><T x={1480} y={220} size={80} bg="#ef4444" rotate={3}>Apples!</T></Pop>
</>; };

// 34  "They fanned him with big green leaves. Whoosh, whoosh!"
const S34 = () => { const { at } = useLine(); return <>
  <Clearing />
  <Throne mood="happy" look={[0, -0.2]} />
  <Deer x={640} mood="happy" look={[1, -0.3]} />
  <Rocky x={1300} mood="happy" look={[-1, -0.3]} face="left" />
  <LeafFan x={760} y={560} s={1.2} />
  <LeafFan x={1180} y={560} s={1.2} phase={2} flip />
  <Pop at={at("whoosh")}><T x={420} y={220} size={96} color="#bbf7d0" stroke rotate={-5}>Whoosh!</T></Pop>
  <Pop at={at("whoosh", 2)}><T x={1550} y={220} size={96} color="#bbf7d0" stroke rotate={5}>Whoosh!</T></Pop>
</>; };

// 35  "Jaggu sat on the big flat rock, like a king on a throne."
const S35 = () => { const { at, dur } = useLine(); return <>
  <Focus x={ROCKX} y={560} to={1.25} tx={960} ty={560} dur={dur}><Clearing />
    <Throne mood="happy" pose="open" look={[0, 0]} /></Focus>
  <Pop at={at("rock")}><T x={480} y={220} size={86} bg="#57534e" rotate={-3}>A rock throne</T></Pop>
  <Pop at={at("king")}><Icon name="crown" x={1460} y={260} size={150} color="#facc15" rotate={10} /></Pop>
  <Pop at={at("throne")}><T x={1460} y={460} size={86} color="#fde047" stroke rotate={3}>Like a king!</T></Pop>
</>; };

// 36  Jaggu: "Being a Sky King is wonderful!"
const S36 = () => { const { at } = useLine(); return <>
  <Clearing />
  <Throne mood="excited" pose="cheer" look={[0, -0.4]} />
  <Sparkles x={ROCKX} y={300} at={at("wonderful")} spread={320} color="#93c5fd" count={10} />
  <Pop at={at("wonderful")}><T x={960} y={140} size={110} color="#fde047" stroke rotate={-3}>Wonderful!</T></Pop>
</>; };

// 37  "Just then, Tiku and Moti came trotting by."
const S37 = () => { const { at, frame } = useLine(); const r = ease(frame, at("trotting"), 50); return <>
  <Clearing />
  <Throne mood="happy" look={[1, 0]} />
  <Tiku x={mix(2100, 1380, r)} walk={r < 1 && r > 0} mood="happy" look={[-1, 0]} face="left" />
  <Moti x={mix(2350, 1620, r)} walk={r < 1 && r > 0} mood="happy" look={[-1, 0]} face="left" />
  <Pop at={at("tiku")}><T x={1500} y={200} size={84} bg="#b45309" rotate={3}>Tiku and Moti!</T></Pop>
  <Pop at={at("trotting")}><T x={520} y={230} size={80} color="#fde68a" stroke rotate={-3}>Trot, trot!</T></Pop>
</>; };

// 38  Tiku: "Jaggu? Is that you? Why are you blue?"
const S38 = () => { const { at } = useLine(); return <>
  <Clearing />
  <Throne mood="worried" look={[1, 0]} />
  <Tiku x={1380} mood="surprised" pose="point" look={[-1, -0.3]} face="left" />
  <Moti x={1620} mood="surprised" look={[-1, -0.3]} face="left" />
  <Pop at={at("jaggu")}><T x={1500} y={200} size={90} bg="#b45309" rotate={3}>Jaggu?</T></Pop>
  <Pop at={at("blue")}><T x={520} y={220} size={90} color="#60a5fa" stroke rotate={-3}>Why blue?</T></Pop>
  <Pop at={at("blue")}><Icon name="question" x={1500} y={380} size={110} color="#a78bfa" rotate={10} /></Pop>
</>; };

// 39  "Jaggu felt a wobble inside. If they told, everyone would know."
const S39 = () => { const { at, frame } = useLine(); const wob = frame >= at("wobble") ? Math.sin(frame / 3) * 10 : 0; return <>
  <Focus x={ROCKX} y={520} to={1.3} tx={760} ty={540}><Clearing /><Throne mood="worried" look={[0.6, 0]} /></Focus>
  <Pop at={at("wobble")}><div style={{ position: "absolute", left: 0, top: 0, transform: `rotate(${wob}deg)`, transformOrigin: "520px 300px" }}><Icon name="heart" x={520} y={300} size={150} color="#f472b6" /></div></Pop>
  <Pop at={at("wobble")}><T x={520} y={480} size={80} bg="#db2777" rotate={-3}>A wobble inside</T></Pop>
  <Thought x={1460} y={330} w={560} h={340} at={at("told")} tail={[1060, 400]}>
    <div style={{ ...FULL, background: SKY.day }} />
    {["pip", "rocky", "mimi", "deer"].map((id, i) => <Character key={id} id={id} x={90 + i * 125} y={320} size={0.25} mood="surprised" look={[0, 0]} />)}
    <Icon name="eye" x={280} y={80} size={90} color="#7c3aed" />
  </Thought>
</>; };

// 40  Jaggu: "Sorry, the Sky King is too busy to play today."
const S40 = () => { const { at } = useLine(); return <>
  <Clearing />
  <Throne mood="neutral" look={[-1, -0.4]} pose="shrug" />
  <Tiku x={1380} mood="sad" look={[-1, -0.3]} face="left" />
  <Moti x={1620} mood="sad" look={[-1, -0.3]} face="left" />
  <Pop at={at("busy")}><T x={520} y={220} size={92} bg="#64748b" rotate={-3}>Too busy...</T></Pop>
</>; };

// 41  "Tiku and Moti looked at each other, and slowly walked away."
const S41 = () => { const { at, frame } = useLine(); const w = at("walked"); const r = ease(frame, w, 70); return <>
  <Clearing />
  <Throne mood="neutral" look={[1, 0]} />
  <Tiku x={mix(1380, 2150, r)} mood="sad" look={frame < w ? [1, 0] : [1, 0]} walk={r > 0 && r < 1} />
  <Moti x={mix(1620, 2350, r)} mood="sad" look={frame < w ? [-1, 0] : [1, 0]} face={frame < w ? "left" : "right"} walk={r > 0 && r < 1} />
  <Pop at={at("looked")}><T x={1250} y={200} size={78} bg="#64748b" rotate={3}>They look at each other</T></Pop>
  <Pop at={at("slowly")}><T x={600} y={240} size={80} color="#cbd5e1" stroke rotate={-3}>Slowly away...</T></Pop>
</>; };

// 42  Moti: "Okay... maybe another day."
const S42 = () => { const { at } = useLine(); return <>
  <Woods />
  <Moti x={960} size={0.7} mood="sad" look={[-1, 0.2]} face="left" />
  <Tiku x={1300} size={0.66} mood="sad" look={[-1, 0.2]} face="left" />
  <Pop at={at("another")}><T x={960} y={190} size={86} bg="#64748b" rotate={-2}>Maybe another day...</T></Pop>
</>; };

// 43  "Jaggu felt a small, heavy pinch in his heart."
const S43 = () => { const { at, frame } = useLine(); const p = at("pinch"); return <>
  <Focus x={ROCKX} y={520} to={1.35} tx={960} ty={560}><Clearing /><Throne mood="sad" look={[1, 0.4]} /></Focus>
  <Pop at={at("heavy")}><Icon name="heart" x={1440} y={330} size={170} color="#f472b6" /></Pop>
  {frame >= p && <svg width={W} height={H} style={FULL}><path d="M1440 270 l-14 30 l20 18 l-16 34" stroke="#9f1239" strokeWidth={8} fill="none" strokeLinecap="round" /></svg>}
  <Pop at={p}><T x={500} y={240} size={92} bg="#9f1239" rotate={-3}>A little pinch</T></Pop>
</>; };

// 44  "Day after day, being a Sky King got harder and harder."
const S44 = () => { const { at, frame, dur } = useLine(); const t = ease(frame, 0, dur); const sunX = mix(200, 1800, (t * 3) % 1); return <>
  <Clearing />
  <Sun x={sunX} y={160 + Math.sin(((t * 3) % 1) * Math.PI) * -60} r={60} />
  <Throne mood={t > 0.6 ? "sleepy" : "neutral"} look={[0, 0]} />
  <Pop at={at("day")}><T x={480} y={240} size={86} bg="#0284c7" rotate={-3}>Day after day...</T></Pop>
  <Pop at={at("harder")}><T x={1460} y={300} size={86} bg="#475569" rotate={3}>Harder</T></Pop>
  <Pop at={at("harder", 2)}><T x={1500} y={440} size={96} color="#cbd5e1" stroke rotate={-2}>and harder!</T></Pop>
</>; };

// 45  "He couldn't play chase. A king must sit still!"
const S45 = () => { const { at, frame } = useLine(); const cx = 300 + ((frame * 9) % 1700); return <>
  <Clearing />
  <Pip x={cx} mood="excited" walk look={[1, 0]} /><Rocky x={cx - 220} mood="excited" walk look={[1, 0]} />
  <Throne mood="sad" look={[Math.sin(frame / 20) * 0.8, 0]} />
  <Pop at={at("chase")}><T x={480} y={200} size={86} bg="#16a34a" rotate={-3}>Chase!</T></Pop>
  <Mark kind="cross" x={720} y={340} size={120} at={at("chase") + 6} />
  <Pop at={at("still")}><T x={1440} y={220} size={86} bg="#7c3aed" rotate={3}>Sit still!</T></Pop>
</>; };

// 46  "He couldn't scratch his ear with his foot, like jackals do."
const S46 = () => { const { at } = useLine(); return <>
  <Clearing />
  <Throne mood="worried" look={[-0.6, -0.6]} arms={[16, 16]} />
  <Itch x={ROCKX - 110} y={KY - 400} />
  <Thought x={1460} y={330} w={500} h={360} at={at("foot")} tail={[1080, 420]}>
    <div style={{ ...FULL, background: SKY.day }} />
    <div style={{ position: "absolute", left: 0, top: 0, width: 500, height: 360, transform: "rotate(-14deg)", transformOrigin: "250px 330px" }}><Character id="jaggu" x={250} y={330} size={0.36} mood="happy" arms={[16, 150]} /></div>
  </Thought>
  <Pop at={at("scratch")}><T x={480} y={220} size={86} bg="#b45309" rotate={-3}>No scratching!</T></Pop>
  <Pop at={at("jackals")}><T x={1460} y={600} size={70} color="#fde68a" stroke rotate={2}>Like jackals do</T></Pop>
</>; };

// 47  Jaggu: "Itchy, itchy! But Sky Kings don't scratch!"
const S47 = () => { const { at, frame } = useLine(); const wig = Math.sin(frame / 2.5) * 4; return <>
  <Focus x={ROCKX} y={460} to={1.4} tx={960} ty={560}><Clearing />
    <div style={{ ...FULL, transform: `rotate(${wig}deg)`, transformOrigin: `${ROCKX}px ${KY}px` }}><Throne mood="worried" arms={[10, 10]} look={[0, -0.4]} /></div>
    <Itch x={ROCKX - 110} y={KY - 400} /><Itch x={ROCKX + 110} y={KY - 420} /></Focus>
  <Show at={at("itchy")}><Shake at={at("itchy")} dur={10}><T x={440} y={220} size={100} color="#fda4af" stroke rotate={-5}>Itchy!</T></Shake></Show>
  <Show at={at("itchy", 2)}><Shake at={at("itchy", 2)} dur={10}><T x={500} y={380} size={100} color="#fda4af" stroke rotate={5}>Itchy!</T></Shake></Show>
  <Pop at={at("scratch")}><T x={1480} y={240} size={80} bg="#7c3aed" rotate={3}>No scratching!</T></Pop>
</>; };

// 48  "He had to talk in a big, deep voice all day long."
const S48 = () => { const { at } = useLine(); return <>
  <Clearing />
  <Throne mood="neutral" look={[0, 0]} talk />
  <Pip x={560} mood="neutral" look={[1, -0.3]} /><Deer x={1380} mood="neutral" look={[-1, -0.3]} face="left" />
  <Waves x={ROCKX} y={KY - 260} at={at("deep")} color="#a78bfa" size={520} />
  <Pop at={at("deep")}><T x={960} y={150} size={100} color="#c4b5fd" stroke rotate={-2}>A BIG, DEEP VOICE</T></Pop>
  <Pop at={at("long")}><T x={1500} y={330} size={70} bg="#475569" rotate={3}>All day long</T></Pop>
</>; };

// 49  Jaggu: "Ahem. The Sky King... would like... more berries."
const S49 = () => { const { at, frame } = useLine(); const b = at("berries"); const r = ease(frame, b, 30); return <>
  <Clearing />
  <Throne mood="neutral" pose="point" look={[-1, 0]} />
  <Rocky x={mix(300, 640, r)} mood="sleepy" pose="hold" holding="basket" look={[1, -0.2]} walk={r > 0 && r < 1} />
  <Pop at={at("ahem")}><T x={480} y={210} size={90} bg="#7c3aed" rotate={-3}>Ahem!</T></Pop>
  <Pop at={b}><T x={1440} y={240} size={92} color="#fca5a5" stroke rotate={3}>More berries!</T></Pop>
</>; };

// 50  "One day, Bobo came to the woods with a pot of honey."
const S50 = () => { const { at, frame } = useLine(); const r = ease(frame, at("bobo"), 60); return <>
  <Clearing />
  <Throne mood="sleepy" look={[-1, 0]} />
  <Bobo x={mix(-200, 560, r)} mood="happy" pose="hold" holding="honey" walk={r > 0 && r < 1} look={[1, 0]} />
  <Pop at={at("bobo")}><T x={560} y={200} size={96} color="#93c5fd" stroke rotate={-3}>Bobo!</T></Pop>
  <Pop at={at("honey")}><T x={1460} y={240} size={80} bg="#d97706" rotate={3}>A pot of honey</T></Pop>
</>; };

// 51  Bobo: "Hello, Sky King! You look a little bit tired."
const S51 = () => { const { at } = useLine(); return <>
  <Clearing />
  <Throne mood="sleepy" look={[-1, 0]} />
  <Bobo x={560} mood="happy" pose="wave" holding="honey" look={[1, -0.3]} />
  <Pop at={at("hello")}><T x={560} y={200} size={86} bg="#2563eb" rotate={-3}>Hello, Sky King!</T></Pop>
  <Pop at={at("tired")}><T x={1460} y={260} size={92} color="#c4b5fd" stroke rotate={3}>Tired?</T></Pop>
</>; };

// 52  Jaggu: "Kings are never tired! Yawn..."
const S52 = () => { const { at, frame } = useLine(); const y = at("yawn"); return <>
  <Focus x={ROCKX} y={480} to={1.3} tx={1000} ty={540}><Clearing /><Bobo x={560} mood="happy" holding="honey" look={[1, -0.3]} />
    <Throne mood={frame >= y ? "sleepy" : "excited"} pose={frame >= y ? "idle" : "cheer"} look={[-0.6, 0]} talk={frame >= y && frame < y + 40} /></Focus>
  <Pop at={at("never")}><T x={1480} y={200} size={86} bg="#7c3aed" rotate={3}>Never tired!</T></Pop>
  <Pop at={y}><T x={1480} y={380} size={100} color="#c4b5fd" stroke rotate={-3}>Yaaawn...</T></Pop>
</>; };

// 53  "Bobo smiled. He spotted a bushy tail, just like a jackal's."
const S53 = () => { const { at, frame } = useLine(); const sp = at("spotted"); return <>
  <Focus x={ROCKX + 120} y={560} to={frame >= sp ? 1.45 : 1} tx={1100} ty={560} at={sp} dur={30}><Clearing />
    <Bobo x={560} mood="happy" holding="honey" look={[1, 0.3]} />
    <Throne mood="sleepy" look={[-0.6, 0]} /></Focus>
  <Pop at={at("smiled")}><T x={480} y={200} size={84} bg="#2563eb" rotate={-3}>Bobo smiled</T></Pop>
  <Pop at={sp}><Icon name="search" x={1480} y={300} size={150} color="#0ea5e9" rotate={-10} /></Pop>
  <Pop at={at("tail")}><T x={1460} y={520} size={80} color="#fde68a" stroke rotate={3}>A jackal's tail!</T></Pop>
</>; };

// 54  "Then came the night of the full moon."
const S54 = () => { const { at, sec } = useLine(); return <>
  <Clearing time="night" moonY={260} />
  <Throne mood="neutral" look={[0.6, -0.6]} />
  <Pop at={sec(0.1)}><T x={500} y={200} size={90} bg="#312e81" rotate={-3}>That night...</T></Pop>
  <Pop at={at("moon")}><T x={1500} y={460} size={90} color="#fef08a" stroke rotate={3}>Full moon!</T></Pop>
</>; };

// 55  "The big round moon rose over the hill, bright and silver."
const S55 = () => { const { frame, dur, at } = useLine(); return <>
  <Hill moonY={mix(760, 240, ease(frame, 0, dur * 0.8))} moonX={1000} />
  <Pop at={at("rose")}><T x={460} y={200} size={86} bg="#4338ca" rotate={-3}>The moon rose</T></Pop>
  <Pop at={at("silver")}><T x={1500} y={260} size={86} color="#e2e8f0" stroke rotate={3}>Bright and silver</T></Pop>
</>; };

// 56  "Far away, Tiku and Moti began to sing. Ah-woo!"
const S56 = () => { const { at, frame } = useLine(); const s = at("sing"); return <>
  <Clearing time="night" moonY={200} />
  <Throne mood="neutral" look={[1, -0.4]} />
  <Panel x={1460} y={380} w={620} h={400} at={at("far")}>
    <div style={{ ...FULL, background: SKY.night }} />
    <div style={{ position: "absolute", left: 470, top: 70, width: 90, height: 90, borderRadius: "50%", background: "#fef9c3" }} />
    <svg width={620} height={400} style={FULL}><path d="M0 400 V300 Q310 230 620 300 V400 Z" fill="#2f6b48" /></svg>
    <Character id="tiku" x={230} y={360} size={0.32} mood="excited" look={[0.6, -1]} talk={frame >= s} />
    <Character id="moti" x={400} y={360} size={0.3} mood="excited" look={[0.6, -1]} talk={frame >= s} scarf="#f472b6" />
  </Panel>
  <Notes x={1460} y={260} at={s} n={3} />
  <Pop at={at("far")}><T x={480} y={200} size={84} bg="#312e81" rotate={-3}>Far away...</T></Pop>
  <Pop at={s}><T x={1460} y={680} size={96} color="#fef08a" stroke rotate={2}>Ah-woo!</T></Pop>
</>; };

// 57  "Jaggu's ears popped up. His tail began to wag."
const S57 = () => { const { at, frame } = useLine(); const e = at("popped"); const tilt = frame >= e ? -14 * Math.min(1, (frame - e) / 6) : 10; return <>
  <Focus x={ROCKX} y={460} to={1.4} tx={960} ty={540}><Clearing time="night" />
    <Throne mood={frame >= e ? "surprised" : "neutral"} look={[1, -0.6]} earTilt={tilt} jump={e} /></Focus>
  <Pop at={e}><T x={480} y={210} size={92} color="#fde047" stroke rotate={-4}>Ears up!</T></Pop>
  <Pop at={at("wag")}><T x={1460} y={330} size={92} color="#fde68a" stroke rotate={4}>Wag, wag!</T></Pop>
</>; };

// 58  Jaggu: "Must stay quiet... Must stay quiet..."
const S58 = () => { const { at } = useLine(); return <>
  <Clearing time="night" />
  <Throne mood="worried" pose="cover" look={[0, -0.2]} />
  <Notes x={1600} y={300} n={2} />
  <Pop at={at("quiet")}><T x={480} y={210} size={96} bg="#312e81" rotate={-3}>Shhh...</T></Pop>
  <Pop at={at("quiet", 2)}><T x={520} y={380} size={80} color="#c4b5fd" stroke rotate={3}>Stay quiet!</T></Pop>
</>; };

// 59  "But the song was so happy, and he missed his friends."
const S59 = () => { const { at } = useLine(); return <>
  <Clearing time="night" />
  <Throne mood="sad" look={[1, -0.6]} />
  <Notes x={1500} y={330} n={3} at={0} />
  <Pop at={at("happy")}><T x={480} y={200} size={86} bg="#db2777" rotate={-3}>A happy song</T></Pop>
  <Thought x={1450} y={330} w={520} h={340} at={at("missed")} tail={[1080, 420]}>
    <div style={{ ...FULL, background: SKY.night }} />
    <Character id="jaggu" x={140} y={320} size={0.27} mood="excited" look={[1, 0]} />
    <Character id="tiku" x={280} y={320} size={0.26} mood="excited" look={[-1, 0]} face="left" />
    <Character id="moti" x={400} y={320} size={0.25} mood="excited" look={[-1, 0]} face="left" scarf="#f472b6" />
  </Thought>
  <Hearts x={1450} y={300} at={at("missed")} count={4} />
</>; };

// 60  "Jaggu lifted his nose to the moon and sang. AH-WOOO!"
const S60 = () => { const { at, frame } = useLine(); const s = at("sang"); return <>
  <Clearing time="night" moonY={170} />
  <Throne mood={frame >= s ? "excited" : "happy"} pose={frame >= s ? "cheer" : "idle"} look={[1, -1]} talk={frame >= s} />
  {frame >= s && <Waves x={ROCKX + 60} y={KY - 300} at={s} color="#fef08a" size={700} />}
  <Notes x={ROCKX + 200} y={300} at={s} n={4} spread={140} />
  <Pop at={at("nose")}><T x={460} y={220} size={80} bg="#312e81" rotate={-3}>Nose to the moon</T></Pop>
  <Show at={s}><Shake at={s} dur={20}><T x={1480} y={540} size={140} color="#fef08a" stroke rotate={-4}>AH-WOOO!</T></Shake></Show>
</>; };

// 61  "Everyone in the clearing jumped."
const S61 = () => { const { at } = useLine(); const j = at("jumped"); return <>
  <Clearing time="night" />
  <Throne mood="surprised" look={[0, 0]} />
  <Pip x={460} mood="surprised" look={[1, -0.3]} jump={j} /><Rocky x={660} mood="surprised" look={[1, -0.3]} jump={j + 4} />
  <Mimi x={1280} mood="surprised" look={[-1, -0.3]} face="left" jump={j + 2} /><Deer x={1500} mood="surprised" look={[-1, -0.3]} face="left" jump={j + 6} />
  <Show at={j}><Shake at={j} dur={14}><T x={960} y={160} size={110} color="#fde047" stroke rotate={-3}>Jump!</T></Shake></Show>
</>; };

// 62  Rocky: "The Sky King sings just like a jackal!"
const S62 = () => { const { at } = useLine(); return <>
  <Clearing time="night" />
  <Throne mood="worried" look={[-1, 0]} />
  <Rocky x={620} mood="surprised" pose="point" look={[1, -0.3]} />
  <Pip x={420} mood="surprised" look={[1, -0.3]} />
  <Mimi x={1300} mood="surprised" look={[-1, -0.3]} face="left" /><Deer x={1520} mood="surprised" look={[-1, -0.3]} face="left" />
  <Pop at={at("jackal")}><T x={960} y={160} size={96} bg="#b45309" rotate={-3}>Just like a jackal!</T></Pop>
</>; };

// 63  "Jaggu took off his leafy crown and sighed."
const S63 = () => { const { at, frame } = useLine(); const t = at("took"); const off = ease(frame, t, 20); return <>
  <Focus x={ROCKX} y={480} to={1.3} tx={960} ty={540}><Clearing time="night" />
    <Throne mood={frame >= at("sighed") ? "sad" : "neutral"} crown={frame < t} pose={frame >= t ? "hold" : "idle"} look={[0, 0.4]} />
    {frame >= t && <CrownProp x={mix(ROCKX, ROCKX + 120, off)} y={mix(KY - 420, KY - 150, off)} s={0.7} rot={off * 20} />}</Focus>
  <Pop at={t}><T x={480} y={220} size={86} bg="#16a34a" rotate={-3}>Crown off</T></Pop>
  <Pop at={at("sighed")}><T x={1460} y={260} size={92} color="#cbd5e1" stroke rotate={3}>Sigh...</T></Pop>
</>; };

// 64  Jaggu: "I'm not a Sky King. I'm Jaggu, a jackal. I fell into blue dye."
const S64 = () => { const { at } = useLine(); return <>
  <Clearing time="night" />
  <Jaggu x={ROCKX} y={KY} size={0.62} mood="sad" look={[0, 0.2]} blue={1} />
  <CrownProp x={ROCKX + 200} y={KY - 20} s={0.6} rot={10} />
  <Pip x={460} mood="surprised" look={[1, -0.3]} /><Deer x={1500} mood="surprised" look={[-1, -0.3]} face="left" />
  <Pop at={at("jackal")}><T x={480} y={200} size={86} bg="#b45309" rotate={-3}>Just Jaggu</T></Pop>
  <Panel x={1460} y={330} w={520} h={340} at={at("dye")} bg={SKY.noon}>
    <Tub x={330} y={330} s={0.6} tip={60} level={0} />
    <Spill x={210} y={332} p={1} w={260} />
    <Character id="jaggu" x={150} y={330} size={0.3} mood="surprised" tint={BLUE} />
  </Panel>
</>; };

// 65  Jaggu: "I'm sorry I pretended. I just wanted to feel special."
const S65 = () => { const { at } = useLine(); return <>
  <Clearing time="night" />
  <Jaggu x={ROCKX} y={KY} size={0.62} mood="sad" look={[0, 0.4]} blue={1} />
  <CrownProp x={ROCKX + 200} y={KY - 20} s={0.6} rot={10} />
  <Pop at={at("sorry")}><T x={500} y={200} size={100} bg="#db2777" rotate={-3}>I'm sorry</T></Pop>
  <Pop at={at("special")}><T x={1440} y={260} size={86} color="#fde047" stroke rotate={3}>To feel special</T></Pop>
  <Sparkles x={1440} y={260} at={at("special")} spread={200} count={5} />
</>; };

// 66  "It was very quiet for a moment."
const S66 = () => { const { at } = useLine(); return <>
  <Clearing time="night" />
  <Jaggu x={ROCKX} y={KY} size={0.62} mood="sad" look={[0, 0.4]} blue={1} />
  <Pip x={460} mood="neutral" look={[1, -0.3]} /><Rocky x={660} mood="neutral" look={[1, -0.3]} />
  <Mimi x={1280} mood="neutral" look={[-1, -0.3]} face="left" /><Deer x={1500} mood="neutral" look={[-1, -0.3]} face="left" />
  <Pop at={at("quiet")}><T x={960} y={170} size={100} color="#cbd5e1" stroke rotate={-2}>. . .</T></Pop>
</>; };

// 67  "Then Little Deer gave him a gentle smile."
const S67 = () => { const { at, frame } = useLine(); const s = at("smile"); const st = ease(frame, at("gave"), 30); return <>
  <Clearing time="night" />
  <Jaggu x={ROCKX} y={KY} size={0.62} mood={frame >= s ? "happy" : "sad"} look={[1, 0]} blue={1} />
  <Deer x={mix(1500, 1260, st)} size={0.64} mood="happy" look={[-1, -0.2]} face="left" walk={st > 0 && st < 1} />
  <Hearts x={1260} y={380} at={s} count={4} />
  <Pop at={s}><T x={500} y={220} size={86} bg="#db2777" rotate={-3}>A gentle smile</T></Pop>
</>; };

// 68  Little Deer: "Thank you for telling the truth, Jaggu."
const S68 = () => { const { at } = useLine(); return <>
  <Clearing time="night" />
  <Jaggu x={ROCKX} y={KY} size={0.62} mood="happy" look={[1, 0]} blue={1} />
  <Deer x={1260} size={0.64} mood="happy" look={[-1, -0.2]} face="left" />
  <Pop at={at("thank")}><T x={500} y={200} size={86} bg="#16a34a" rotate={-3}>Thank you!</T></Pop>
  <Pop at={at("truth")}><T x={520} y={360} size={100} color="#bbf7d0" stroke rotate={3}>The truth!</T></Pop>
  <Mark kind="check" x={1560} y={300} size={150} at={at("truth") + 6} />
</>; };

// 69  Pip: "You don't need a crown. We like the real you!"
const S69 = () => { const { at, frame } = useLine(); const r = at("real"); return <>
  <Clearing time="night" />
  <Jaggu x={ROCKX} y={KY} size={0.62} mood={frame >= r ? "excited" : "happy"} look={[-1, 0]} blue={1} />
  <CrownProp x={ROCKX + 200} y={KY - 20} s={0.6} rot={10} />
  <Pip x={560} size={0.64} mood="excited" pose="cheer" look={[1, -0.3]} jump={r} />
  <Rocky x={380} mood="happy" look={[1, -0.3]} /><Deer x={1300} mood="happy" look={[-1, -0.2]} face="left" /><Mimi x={1520} mood="happy" look={[-1, -0.2]} face="left" />
  <Mark kind="cross" x={ROCKX + 200} y={KY - 40} size={100} at={at("crown")} />
  <Hearts x={ROCKX} y={300} at={r} count={6} />
  <Pop at={r}><T x={960} y={140} size={110} color="#fde047" stroke rotate={-3}>The real YOU!</T></Pop>
</>; };

// 70  Bobo: "And your singing is the best in the woods!"
const S70 = () => { const { at } = useLine(); return <>
  <Clearing time="night" />
  <Jaggu x={ROCKX} y={KY} size={0.62} mood="excited" look={[-1, 0]} blue={1} />
  <Bobo x={560} size={0.72} mood="excited" pose="cheer" look={[1, -0.3]} jump={at("best")} />
  <Notes x={ROCKX} y={300} at={at("singing")} n={3} />
  <Pop at={at("best")}><Icon name="star" x={1460} y={300} size={170} color="#facc15" rotate={10} /></Pop>
  <Pop at={at("best")}><T x={1380} y={520} size={86} color="#fde047" stroke rotate={3}>The best singing!</T></Pop>
</>; };

// 71  "Jaggu ran up the hill to find Tiku and Moti."
const S71 = () => { const { at, frame, dur } = useLine(); const x = mix(200, 900, ease(frame, 0, dur)); return <>
  <Hill moonY={200} />
  <Jaggu x={x} size={0.64} mood="excited" walk look={[1, 0]} blue={1} />
  <Tiku x={1300} mood="neutral" look={[-1, 0]} face="left" at={at("tiku")} />
  <Moti x={1540} mood="neutral" look={[-1, 0]} face="left" at={at("tiku")} />
  <Pop at={at("ran")}><T x={600} y={200} size={86} bg="#4338ca" rotate={-3}>Up the hill!</T></Pop>
</>; };

// 72  Jaggu: "I'm sorry, my friends. I missed you so much!"
const S72 = () => { const { at } = useLine(); return <>
  <Hill moonY={200} />
  <Jaggu x={900} size={0.66} mood="sad" pose="open" look={[1, 0]} blue={1} />
  <Tiku x={1300} mood="happy" look={[-1, 0]} face="left" />
  <Moti x={1540} mood="happy" look={[-1, 0]} face="left" />
  <Pop at={at("sorry")}><T x={500} y={200} size={90} bg="#db2777" rotate={-3}>I'm sorry!</T></Pop>
  <Hearts x={1100} y={360} at={at("missed")} count={5} />
</>; };

// 73  Tiku: "We missed you too, blue or not!"
const S73 = () => { const { at } = useLine(); return <>
  <Hill moonY={200} />
  <Jaggu x={900} size={0.66} mood="excited" look={[1, 0]} blue={1} />
  <Tiku x={1200} size={0.62} mood="excited" pose="cheer" look={[-1, 0]} face="left" jump={at("missed")} />
  <Moti x={1460} mood="excited" look={[-1, 0]} face="left" />
  <Pop at={at("too")}><T x={1300} y={170} size={86} bg="#b45309" rotate={3}>We missed you too!</T></Pop>
  <Pop at={at("blue")}><T x={500} y={240} size={96} color="#60a5fa" stroke rotate={-3}>Blue or not!</T></Pop>
  <Hearts x={1050} y={380} at={at("missed")} count={6} />
</>; };

// 74  Moti: "Come on! The moon is waiting!"
const S74 = () => { const { at } = useLine(); return <>
  <Hill moonY={200} />
  <Jaggu x={900} size={0.66} mood="excited" look={[1, -0.4]} blue={1} />
  <Tiku x={1200} mood="excited" look={[0.4, -1]} face="left" />
  <Moti x={1440} size={0.6} mood="excited" pose="point" look={[0.4, -1]} />
  <Pop at={at("come")}><T x={500} y={220} size={90} bg="#db2777" rotate={-3}>Come on!</T></Pop>
  <Pop at={at("waiting")}><T x={1000} y={160} size={86} color="#fef08a" stroke rotate={3}>The moon is waiting!</T></Pop>
</>; };

// 75  "So everyone sang together under the big moon. Ah-woo!"
const S75 = () => { const { at, frame } = useLine(); const s = at("sang"); const sing = frame >= s; const up: P = [0.3, sing ? -1 : 0]; return <>
  <Hill moonY={190} moonX={1000} />
  {[["pip", 230, 0.5], ["rocky", 400, 0.52], ["bobo", 590, 0.58], ["mimi", 1420, 0.5], ["deer", 1600, 0.52]].map(([id, x, s2]) => <Character key={id as string} id={id as string} x={x as number} y={GY} size={s2 as number} mood={sing ? "excited" : "happy"} look={up} talk={sing} />)}
  <Jaggu x={800} size={0.6} mood={sing ? "excited" : "happy"} look={up} talk={sing} blue={1} />
  <Tiku x={1020} size={0.56} mood={sing ? "excited" : "happy"} look={up} talk={sing} />
  <Moti x={1220} size={0.54} mood={sing ? "excited" : "happy"} look={up} talk={sing} />
  <Notes x={960} y={340} at={s} n={6} spread={200} />
  <Pop at={at("together")}><T x={500} y={140} size={84} bg="#4338ca" rotate={-3}>All together!</T></Pop>
  <Pop at={at("moon")}><T x={1500} y={150} size={110} color="#fef08a" stroke rotate={3}>Ah-woo!</T></Pop>
</>; };

// 76  "Day by day, the blue faded away, a little at a time."
const S76 = () => { const { at, frame, dur } = useLine(); const t = ease(frame, at("faded"), dur - at("faded")); return <>
  <Woods time="day" />
  <Jaggu x={960} size={0.72} mood="happy" look={[0.3, 0]} blue={1 - t} />
  <Sparkles x={960} y={420} at={at("faded")} spread={260} color="#bfdbfe" />
  <Pop at={at("day")}><T x={500} y={200} size={86} bg="#0284c7" rotate={-3}>Day by day...</T></Pop>
  <Pop at={at("little")}><T x={1460} y={260} size={80} color="#93c5fd" stroke rotate={3}>A little at a time</T></Pop>
</>; };

// 77  "And Jaggu was happy just being Jaggu."
const S77 = () => { const { at, frame } = useLine(); return <>
  <Woods time="day" />
  <Jaggu x={960} size={0.74} mood="excited" pose="cheer" look={[0, -0.2]} jump={at("happy")} />
  <Tiku x={1300} mood="excited" look={[-1, 0]} face="left" /><Pip x={620} mood="excited" look={[1, 0]} />
  <Hearts x={960} y={360} at={at("happy")} count={6} />
  <Pop at={at("being")}><T x={960} y={150} size={110} color="#fbbf24" stroke rotate={-3}>Just Jaggu!</T></Pop>
  {frame >= at("happy") && <Sparkles x={960} y={420} spread={300} />}
</>; };

// 78  Bobo: "Pretending to be someone else is tiring. Being yourself is the best!"
const S78 = () => { const { at } = useLine(); return <>
  <Clearing />
  <Bobo x={380} size={0.82} mood="excited" pose="cheer" look={[0.6, -0.2]} jump={at("best")} />
  <Jaggu x={1680} size={0.6} mood="happy" look={[-1, 0]} face="left" />
  <T x={1060} y={200} size={80} bg="#64748b" rotate={-2} at={at("pretending")}>Pretending is tiring...</T>
  <Pop at={at("yourself")}><T x={1060} y={380} size={96} bg="#db2777" rotate={2}>Being YOURSELF</T></Pop>
  <Pop at={at("best")}><T x={1060} y={540} size={120} color="#fde047" stroke rotate={-2}>is the BEST!</T></Pop>
  <Sparkles x={1060} y={420} at={at("best")} spread={420} count={10} />
</>; };

// 79  Bobo: "Little explorers, what is one special thing about the real YOU?"
const S79 = () => { const { at } = useLine(); return <>
  <Clearing />
  <Bobo x={480} size={0.82} mood="happy" pose="point" look={[0.6, -0.3]} />
  <Thought x={1300} y={300} w={560} h={360} at={at("special")} tail={[700, 380]}>
    <div style={{ ...FULL, background: SKY.day }} /><Icon name="star" x={280} y={180} size={180} color="#facc15" />
  </Thought>
  <Pop at={at("special")}><T x={1300} y={600} size={80} bg="#7c3aed" rotate={-2}>One special thing?</T></Pop>
  <Pop at={at("you")}><T x={1300} y={740} size={76} bg="#16a34a" rotate={2}>The real YOU!</T></Pop>
</>; };

// 80  Bobo: "Bye-bye, little explorers! See you in the next story!"
const S80 = () => { const { at, sec } = useLine(); return <>
  <Clearing />
  <Jaggu x={1400} size={0.62} mood="happy" pose="wave" look={[-1, 0]} face="left" />
  <Moti x={1620} size={0.56} mood="happy" pose="wave" look={[-1, 0]} face="left" />
  <Bobo x={520} size={0.82} mood="excited" pose="wave" look={[0.3, 0.2]} jump={at("bye-bye")} />
  <TitleSign x={960} y={290} scale={0.8} at={sec(0.05)} />
  <Pop at={at("next")}><T x={960} y={600} size={76} bg="#2563eb" rotate={2}>See you next time!</T></Pop>
  <Hearts x={960} y={500} at={at("story")} count={5} />
</>; };

/* ============================== thumbnail art (no text) ============================== */
// Jaggu BIG and bright blue on his rock throne with the leafy crown, proudly cheering; Mimi peeks up at him, amazed.
// The title sits LEFT, so the picture is on the right.
const ThumbArt: React.FC = () => <>
  <Clearing rock={false} />
  <div style={{ position: "absolute", left: 1350 - 420, top: 80, width: 840, height: 840, borderRadius: "50%", background: "radial-gradient(circle, rgba(191,219,254,0.8) 0%, rgba(191,219,254,0) 70%)" }} />
  <FlatRock x={1360} y={1060} s={1.3} />
  <Character id="jaggu" x={1360} y={1060 - ROCK_TOP * 1.3} size={1.12} mood="excited" pose="cheer" look={[-0.3, -0.2]} tint={BLUE} crown />
  <Character id="mimi" x={1740} y={1090} size={0.66} mood="surprised" look={[-1, -0.6]} face="left" />
  <Sparkles x={1360} y={300} spread={300} color="#bfdbfe" count={9} />
</>;

export default episode({
  id: "x08",
  timing,
  world: "story",
  wide: true,
  accent: "#60a5fa",
  flags: {},
  thumb: { art: ThumbArt, title: "Would YOU fib to be king?", sub: "A jackal turns BLUE!", side: "left", color: "#fde047" },
  scenes: [SH, S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27, S28, S29, S30, S31, S32, S33, S34, S35, S36, S37, S38, S39, S40, S41, S42, S43, S44, S45, S46, S47, S48, S49, S50, S51, S52, S53, S54, S55, S56, S57, S58, S59, S60, S61, S62, S63, S64, S65, S66, S67, S68, S69, S70, S71, S72, S73, S74, S75, S76, S77, S78, S79, S80],
});
