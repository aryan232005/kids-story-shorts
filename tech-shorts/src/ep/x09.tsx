// x09: Bobo the Story Explorer, Episode 9: "Chutki and the Giant Elephants | Panchatantra Full Story"  (16:9 long video, daily run 2026-12-24)
// PANCHATANTRA SERIES #4, retelling "The Mice and the Elephants" (the elephant herd and the mice who set them free), kid-safe.
// Under the roots of an old fig tree lies a tiny mouse village. Every morning at pink dawn a herd of elephants (led by wise
// Grandma Gajra, with baby Gullu at the back) walks through it to the lake and squishes the leafy houses flat (the mice always
// scamper away in time; nobody is hurt). Little Chutki goes to the lake to ask them to walk another way: her squeak isn't
// heard, her leaf flag isn't seen, so she hops onto a big round rock. Gullu spots her, Grandma Gajra bends low to listen,
// says sorry and promises to take the long way by the bamboo grove. Chutki: "If you ever need help, we'll help you too!"
// One golden afternoon the herd walks into a giant tangle of twisty vines in the bamboo grove (not hurt, but stuck). Gullu runs
// for help: Bobo and Rocky tug (too tough!), then Chutki brings a hundred mice: nibble, nibble, snip, snap, free! That
// evening the elephants help build the strongest little village ever, Gullu gives Chutki a ride, fireflies twinkle.
// Original softened: no hunters and no traps; the vines are just vines, nobody is hurt, nobody is laughed at.
// Line 0 = Bobo's hook question (Aryan's rule), then the greeting. Places (new): the mouse village under the fig tree at pink
// DAWN and at dusk with fireflies, the lake in the morning, the bamboo grove on a golden afternoon, a meadow picnic.
// Frame 1920x1080, feet on GY = 800, captions y 846-1046. Props for the Short (e25) exported.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import timing from "../timing/x09.json";
import { episode, useLine, Character, Icon, Txt, Sparkles, Hearts, Shake, Show, Pop, Mark, Waves, Counter, ease } from "../kit";
import type { Mood, Pose } from "../kit";
import { TitleSign } from "./x01";
import { Thought } from "./x05";

const T: React.FC<React.ComponentProps<typeof Txt>> = (p) => <Txt maxWidth={1760} {...p} />;
const FULL: React.CSSProperties = { position: "absolute", inset: 0 };
const W = 1920, H = 1080, GY = 800;
const rnd = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export type P = [number, number];
export type Who = Partial<{ x: number; y: number; size: number; mood: Mood; pose: Pose; look: P; face: "left" | "right"; holding: string; walk: boolean; jump: number; at: number; out: number; arms: [number, number]; talk: boolean; earTilt: number }>;

/* ============================== the cast (sizes for the two scales) ============================== */
// "Big scale" (elephants fill the frame): Gajra ~0.95, Gullu ~0.6, Bobo ~0.6, mice ~0.2.
// "Mouse scale" (in the village): mice ~0.42 and the elephants are only giant feet.
export const Chutki: React.FC<Who> = (p) => <Character id="chutki" x={960} y={GY} size={0.42} {...p} />;
export const Tinku: React.FC<Who> = (p) => <Character id="tinku" x={1300} y={GY} size={0.42} {...p} />;
export const Gajra: React.FC<Who> = (p) => <Character id="gajra" x={1300} y={GY} size={0.95} {...p} />;
export const Gullu: React.FC<Who> = (p) => <Character id="gullu" x={900} y={GY} size={0.6} {...p} />;
export const Auntie: React.FC<Who> = (p) => <Character id="auntie" x={1600} y={GY} size={0.85} {...p} />;
const Bobo: React.FC<Who> = (p) => <Character id="bobo" x={500} y={GY} size={0.7} {...p} />;
const Pip: React.FC<Who> = (p) => <Character id="pip" x={700} y={GY} size={0.58} {...p} />;
const Rocky: React.FC<Who> = (p) => <Character id="rocky" x={900} y={GY} size={0.6} {...p} />;
/** Where the top of a character's head is (for someone riding on it). */
export const headTop = (y: number, size: number) => y - 588 * size;

/** An elephant bending down low (bend 0..1): tips forward around the feet and sinks a little. */
export const Bend: React.FC<{ x: number; y?: number; bend: number; dir?: 1 | -1; children: React.ReactNode }> = ({ x, y = GY, bend, dir = -1, children }) => (
  <AbsoluteFill style={{ transform: `translateY(${bend * 120}px) rotate(${dir * bend * 14}deg)`, transformOrigin: `${x}px ${y}px` }}>{children}</AbsoluteFill>
);

/* ============================== props (also used in e25) ============================== */
/** A tiny mouse house: twig walls, a leafy roof, a round door, a pebble step. (x, y) = bottom centre. squish 0..1 = flattened. */
export const MouseHouse: React.FC<{ x: number; y?: number; s?: number; squish?: number; roof?: string; light?: boolean; strong?: boolean }> = ({ x, y = GY, s = 1, squish = 0, roof = "#22c55e", light, strong }) => {
  const k = 1 - 0.82 * clamp01(squish);
  return <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <g transform={`translate(${x} ${y}) scale(${s * (1 + 0.25 * clamp01(squish))} ${s * k})`}>
      <ellipse cx={0} cy={4} rx={120} ry={12} fill="rgba(30,41,59,0.18)" />
      <rect x={-90} y={-150} width={180} height={150} rx={10} fill={strong ? "#c08457" : "#d6a76a"} stroke="#78350f" strokeWidth={6} />
      {[-60, -30, 0, 30, 60].map((tx) => <line key={tx} x1={tx} y1={-146} x2={tx + 4} y2={-4} stroke="#92582a" strokeWidth={5} />)}
      {strong && <path d="M-90 -100 H90 M-90 -50 H90" stroke="#78350f" strokeWidth={6} />}
      <path d="M-30 0 V-60 A30 30 0 0 1 30 -60 V0 Z" fill={light ? "#fde68a" : "#7c2d12"} stroke="#451a03" strokeWidth={5} />
      <circle cx={18} cy={-30} r={4} fill="#fde047" />
      <path d="M-122 -140 Q-60 -250 0 -268 Q60 -250 122 -140 Q60 -160 0 -150 Q-60 -160 -122 -140 Z" fill={roof} stroke="#14532d" strokeWidth={6} strokeLinejoin="round" />
      <path d="M0 -262 V-152 M-60 -210 L-14 -170 M60 -210 L14 -170" stroke="#14532d" strokeWidth={4} fill="none" opacity={0.6} />
      {[-70, -40, 40, 70].map((px, i) => <ellipse key={px} cx={px} cy={6} rx={14} ry={8} fill={["#cbd5e1", "#e2e8f0", "#94a3b8", "#cbd5e1"][i]} stroke="#64748b" strokeWidth={2} />)}
    </g>
  </svg>;
};

/** Scattered twigs and leaves (after a squish). */
export const Twigs: React.FC<{ x: number; y?: number; s?: number; o?: number }> = ({ x, y = GY, s = 1, o = 1 }) => o <= 0 ? null : (
  <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: o }}>
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {Array.from({ length: 7 }, (_, i) => <line key={i} x1={-120 + i * 38} y1={-6 - (i % 3) * 8} x2={-80 + i * 38} y2={4 - (i % 2) * 14} stroke="#92582a" strokeWidth={8} strokeLinecap="round" />)}
      {[-90, 10, 100].map((lx, i) => <path key={lx} d={`M${lx} -10 q30 -26 60 0 q-30 16 -60 0 Z`} fill={i % 2 ? "#4ade80" : "#22c55e"} stroke="#14532d" strokeWidth={3} transform={`rotate(${i * 20 - 15} ${lx} -10)`} />)}
    </g>
  </svg>
);

/** A giant grey elephant leg coming down from the top of the frame (mouse scale). down 0..1 = foot on the ground. */
export const BigFoot: React.FC<{ x: number; down: number; y?: number; w?: number; color?: string }> = ({ x, down, y = GY + 10, w = 300, color = "#a3aab8" }) => {
  const fy = mix(-80, y, clamp01(down));
  return <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <ellipse cx={x} cy={y + 6} rx={w * 0.62 * clamp01(down)} ry={22 * clamp01(down)} fill="rgba(30,41,59,0.25)" />
    <path d={`M${x - w / 2} -200 L${x - w / 2 - 6} ${fy - 30} Q${x - w / 2} ${fy} ${x - w / 2 + 30} ${fy} L${x + w / 2 - 30} ${fy} Q${x + w / 2} ${fy} ${x + w / 2 + 6} ${fy - 30} L${x + w / 2} -200 Z`} fill={color} stroke="#64748b" strokeWidth={7} />
    {[-0.3, 0, 0.3].map((t) => <ellipse key={t} cx={x + t * w} cy={fy - 18} rx={w * 0.11} ry={16} fill="#f1f5f9" stroke="#94a3b8" strokeWidth={3} />)}
    {[0.25, 0.45, 0.65].map((t) => <path key={t} d={`M${x - w * 0.3} ${fy - 80 - t * 300} q${w * 0.3} 18 ${w * 0.6} 0`} stroke="#7b8494" strokeWidth={5} fill="none" opacity={0.6} />)}
  </svg>;
};

/** A little pebble hammer (twig handle, pebble head). (x, y) = the hand; rot = swing angle. */
export const Hammer: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <line x1={0} y1={0} x2={0} y2={-90} stroke="#92582a" strokeWidth={10} strokeLinecap="round" />
      <ellipse cx={0} cy={-100} rx={34} ry={22} fill="#cbd5e1" stroke="#475569" strokeWidth={5} />
    </g>
  </svg>
);

/** A big green leaf on a twig, waved like a flag. */
export const LeafFlag: React.FC<{ x: number; y: number; s?: number; wave?: number }> = ({ x, y, s = 1, wave = 1 }) => {
  const f = useCurrentFrame(); const a = Math.sin(f / 5) * 24 * wave;
  return <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <line x1={0} y1={0} x2={0} y2={-150} stroke="#92582a" strokeWidth={8} strokeLinecap="round" />
      <path d="M0 -140 Q70 -200 120 -150 Q70 -100 0 -140 Z" fill="#22c55e" stroke="#14532d" strokeWidth={5} />
      <path d="M6 -140 L110 -150" stroke="#14532d" strokeWidth={3} />
    </g>
  </svg>;
};

/** A light-weight little mouse for crowds (side view, running). (x, y) = feet. */
export const TinyMouse: React.FC<{ x: number; y: number; s?: number; flip?: boolean; c?: string; i?: number; run?: boolean }> = ({ x, y, s = 1, flip, c = "#cbb8a9", i = 0, run = true }) => {
  const f = useCurrentFrame(); const b = run ? -Math.abs(Math.sin(f / 4 + i)) * 10 : 0;
  return <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <g transform={`translate(${x} ${y + b * s}) scale(${flip ? -s : s} ${s})`}>
      <path d="M-40 -18 C-80 -14 -96 -40 -110 -30" stroke="#f9a8d4" strokeWidth={5} fill="none" strokeLinecap="round" />
      <ellipse cx={0} cy={-30} rx={46} ry={30} fill={c} stroke="#57534e" strokeWidth={4} />
      <circle cx={36} cy={-44} r={24} fill={c} stroke="#57534e" strokeWidth={4} />
      <circle cx={30} cy={-70} r={16} fill={c} stroke="#57534e" strokeWidth={4} /><circle cx={30} cy={-70} r={9} fill="#fbcfe8" />
      <circle cx={60} cy={-42} r={6} fill="#f472b6" />
      <circle cx={42} cy={-50} r={4.5} fill="#1e293b" /><circle cx={43.5} cy={-52} r={1.6} fill="white" />
      <ellipse cx={-22 + Math.sin(f / 3 + i) * 6} cy={-2} rx={12} ry={6} fill="#57534e" /><ellipse cx={20 - Math.sin(f / 3 + i) * 6} cy={-2} rx={12} ry={6} fill="#57534e" />
    </g>
  </svg>;
};
const MOUSE_COLS = ["#cbb8a9", "#a8a29e", "#d6d3d1", "#b9a38f", "#e7d7c9"];
/** A crowd of tiny mice between x0 and x1 (count n), running to the right (or left with flip). */
export const MiceCrowd: React.FC<{ n: number; x0: number; x1: number; y?: number; s?: number; flip?: boolean; dx?: number; rows?: number }> = ({ n, x0, x1, y = GY, s = 0.7, flip, dx = 0, rows = 3 }) => (
  <>{Array.from({ length: n }, (_, i) => { const r = i % rows; return <TinyMouse key={i} i={i} x={mix(x0, x1, rnd(i + 3)) + dx} y={y - 26 * r + rnd(i + 8) * 14} s={s * (1 - r * 0.12)} flip={flip} c={MOUSE_COLS[i % 5]} />; })}</>
);

/** Twisty vines across the bamboo grove. cut 0..1 = how many are nibbled through (they drop away); tight 0..1 = pulled tighter. */
export const Vines: React.FC<{ x0?: number; x1?: number; y0?: number; y1?: number; cut?: number; tight?: number; n?: number; o?: number; w?: number; h?: number; seed?: number }> = ({ x0 = 700, x1 = 1900, y0 = 480, y1 = 780, cut = 0, tight = 0, n = 7, o = 1, w = W, h = H, seed = 0 }) => {
  const f = useCurrentFrame(); if (o <= 0) return null;
  return <svg width={w} height={h} style={{ ...FULL, opacity: o, pointerEvents: "none" }}>
    {Array.from({ length: n }, (_, i) => {
      const gone = clamp01(cut * n - i); if (gone >= 1) return null;
      const ya = mix(y0, y1, rnd(i + 21 + seed)), yb = mix(y0, y1, rnd(i + 44 + seed)), sag = (60 + rnd(i + seed) * 90) * (1 - 0.6 * tight);
      const d = `M${x0 - 40} ${ya} C${mix(x0, x1, 0.3)} ${ya + sag} ${mix(x0, x1, 0.6)} ${yb - sag} ${x1 + 40} ${yb}`;
      return <g key={i} opacity={1 - gone} transform={`translate(0 ${gone * 200})`}>
        <path d={d} stroke="#166534" strokeWidth={16 + tight * 4} fill="none" strokeLinecap="round" />
        <path d={d} stroke="#4ade80" strokeWidth={6 + tight * 2} fill="none" strokeLinecap="round" opacity={0.8} />
        {[0.2, 0.45, 0.7, 0.9].map((t, k) => { const lx = mix(x0, x1, t), ly = mix(ya, yb, t) + Math.sin(t * Math.PI * 2) * sag * 0.5; return <path key={k} d={`M${lx} ${ly} q22 -30 48 -8 q-22 22 -48 8 Z`} fill="#4ade80" stroke="#14532d" strokeWidth={3} transform={`rotate(${Math.sin(f / 20 + i + k) * 10} ${lx} ${ly})`} />; })}
      </g>;
    })}
  </svg>;
};

/** Water sprayed up from an elephant's trunk (arc of drops), looping. (x, y) = trunk tip. */
export const Spray: React.FC<{ x: number; y: number; dir?: 1 | -1; s?: number; at?: number }> = ({ x, y, dir = 1, s = 1, at = 0 }) => {
  const f = useCurrentFrame(); if (f < at) return null;
  return <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    {Array.from({ length: 14 }, (_, i) => { const t = (((f - at) / 36) + i / 14) % 1; const px = x + dir * t * 320 * s, py = y - Math.sin(t * Math.PI) * 300 * s - t * 40;
      return <path key={i} transform={`translate(${px} ${py})`} d="M0 -16 Q11 0 0 10 Q-11 0 0 -16 Z" fill="#7dd3fc" stroke="#0284c7" strokeWidth={2.5} opacity={Math.sin(t * Math.PI)} />; })}
  </svg>;
};

/** Fireflies drifting and blinking. */
export const Fireflies: React.FC<{ n?: number; y0?: number; y1?: number; w?: number; seed?: number }> = ({ n = 18, y0 = 200, y1 = 760, w = W, seed = 1 }) => {
  const f = useCurrentFrame();
  return <>{Array.from({ length: n }, (_, i) => { const x = rnd(i + seed) * w + Math.sin(f / 40 + i) * 40, y = mix(y0, y1, rnd(i + seed + 50)) + Math.cos(f / 33 + i * 2) * 26, o = 0.35 + 0.65 * Math.abs(Math.sin(f / 18 + i * 1.7));
    return <div key={i} style={{ position: "absolute", left: x - 18, top: y - 18, width: 36, height: 36, borderRadius: "50%", background: "radial-gradient(circle, #fef9c3 0%, #fde047 30%, rgba(253,224,71,0) 70%)", opacity: o }} />; })}</>;
};

/* ============================== the places ============================== */
export type Tm = "dawn" | "day" | "gold" | "dusk";
export const SKY: Record<Tm, string> = {
  dawn: "linear-gradient(180deg, #f9a8d4 0%, #fbcfe8 38%, #fde68a 100%)",
  day: "linear-gradient(180deg, #7dd3fc 0%, #bae6fd 55%, #fef9c3 100%)",
  gold: "linear-gradient(180deg, #fb923c 0%, #fdba74 40%, #fef3c7 100%)",
  dusk: "linear-gradient(180deg, #1e1b4b 0%, #5b21b6 45%, #f0abfc 100%)",
};
const Puff: React.FC<{ x: number; y: number; s?: number; c?: string; o?: number }> = ({ x, y, s = 1, c = "white", o = 0.95 }) => (
  <svg width={300 * s} height={130 * s} viewBox="0 0 300 130" style={{ position: "absolute", left: x - 150 * s, top: y - 65 * s, overflow: "visible", opacity: o }}>
    <path d="M40 118 A44 44 0 0 1 56 40 A62 62 0 0 1 170 26 A52 52 0 0 1 258 62 A32 32 0 0 1 256 118 Z" fill={c} />
  </svg>
);
const SunDisc: React.FC<{ x: number; y: number; r?: number; c?: string }> = ({ x, y, r = 90, c = "#fde047" }) => (
  <>
    <div style={{ position: "absolute", left: x - r * 3, top: y - r * 3, width: r * 6, height: r * 6, borderRadius: "50%", background: "radial-gradient(circle, rgba(254,249,195,0.85) 0%, rgba(254,240,138,0.3) 40%, rgba(254,240,138,0) 70%)" }} />
    <div style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: "50%", background: c, border: "6px solid #facc15" }} />
  </>
);
const Grass: React.FC<{ y?: number; c?: string; d?: string; n?: number; seed?: number; skip?: [number, number] }> = ({ y = GY, c = "#22c55e", d = "#15803d", n = 26, seed = 40, skip }) => (
  <svg width={W} height={H} style={FULL}>{Array.from({ length: n }, (_, i) => { const gx = rnd(i + seed) * W, gy = y - 10 + rnd(i + seed + 30) * 60; return skip && gx > skip[0] && gx < skip[1] ? null : <path key={i} d={`M${gx - 9} ${gy} l5 -18 l5 13 l5 -16 l5 21`} fill={c} stroke={d} strokeWidth={2} />; })}</svg>
);
const Flowers: React.FC<{ y?: number; n?: number; seed?: number }> = ({ y = 700, n = 12, seed = 90 }) => (
  <svg width={W} height={H} style={FULL}>{Array.from({ length: n }, (_, i) => { const fx = 60 + rnd(i + seed) * 1800, fy = y + rnd(i + seed + 9) * 120; return <g key={i}>{[0, 72, 144, 216, 288].map((an) => <circle key={an} cx={fx + Math.cos(an * Math.PI / 180) * 9} cy={fy + Math.sin(an * Math.PI / 180) * 9} r={8} fill={["#f9a8d4", "#fde047", "#c4b5fd", "#ffffff"][i % 4]} />)}<circle cx={fx} cy={fy} r={6} fill="#fb923c" /></g>; })}</svg>
);
const sky = (t: Tm) => <><div style={{ ...FULL, background: SKY[t] }} />
  {t === "dawn" && <SunDisc x={1500} y={600} r={110} c="#fdba74" />}
  {t === "day" && <SunDisc x={1600} y={150} r={80} />}
  {t === "gold" && <SunDisc x={1560} y={300} r={100} c="#fcd34d" />}
  {t === "dusk" && <>{Array.from({ length: 30 }, (_, i) => <div key={i} style={{ position: "absolute", left: rnd(i + 5) * W, top: rnd(i + 77) * 340, width: 6, height: 6, borderRadius: "50%", background: "#fef9c3", opacity: 0.8 }} />)}<div style={{ position: "absolute", left: 1600, top: 110, width: 110, height: 110, borderRadius: "50%", boxShadow: "-26px 10px 0 0 #fef9c3", transform: "rotate(-20deg)" }} /></>}
</>;
const hillCol = (t: Tm) => t === "dusk" ? ["#3b2f6b", "#2e3f5c", "#355a4a"] : t === "gold" ? ["#a3a14a", "#7fae5a", "#6aa556"] : t === "dawn" ? ["#c4b5a0", "#8fbf80", "#74b366"] : ["#86c07a", "#65b35f", "#5aa654"];

/** The old fig tree: a huge trunk with arching roots (the village lives among them) and a leafy crown at the top. (x = trunk centre) */
export const FigTree: React.FC<{ x: number; y?: number; s?: number; dusk?: boolean }> = ({ x, y = GY, s = 1, dusk }) => (
  <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[[-420, 210, 0], [-140, 310, -60], [180, 300, -40], [420, 220, -100], [-300, 140, 120], [40, 200, 150]].map(([cx, r, cy], i) => <circle key={i} cx={cx} cy={-900 + cy} r={r} fill={dusk ? (i % 2 ? "#14532d" : "#166534") : (i % 2 ? "#16a34a" : "#22c55e")} />)}
      <path d="M-140 0 Q-150 -300 -110 -620 L110 -620 Q150 -300 140 0 Z" fill={dusk ? "#5b3a22" : "#8b5a2b"} stroke="#4a2c14" strokeWidth={8} />
      {[-70, 0, 70].map((rx) => <path key={rx} d={`M${rx} -40 Q${rx + 10} -300 ${rx - 6} -600`} stroke="#6b4423" strokeWidth={6} fill="none" opacity={0.6} />)}
      {/* roots arching out */}
      <path d="M-120 -60 Q-300 -120 -420 0" stroke={dusk ? "#5b3a22" : "#8b5a2b"} strokeWidth={46} fill="none" strokeLinecap="round" />
      <path d="M120 -60 Q300 -130 440 0" stroke={dusk ? "#5b3a22" : "#8b5a2b"} strokeWidth={46} fill="none" strokeLinecap="round" />
      <path d="M-60 -20 Q-150 -40 -200 0 M60 -20 Q160 -50 220 0" stroke={dusk ? "#5b3a22" : "#8b5a2b"} strokeWidth={30} fill="none" strokeLinecap="round" />
      {/* aerial roots hanging */}
      {[-300, -220, 200, 300, 380].map((ax, i) => <path key={ax} d={`M${ax} ${-760 + (i % 2) * 40} Q${ax + 8} -500 ${ax - 4} ${-280 - i * 30}`} stroke="#7c5230" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.85} />)}
      {/* round figs */}
      {[[-360, -860], [-200, -980], [60, -1040], [260, -880], [420, -960], [-40, -820]].map(([fx, fy], i) => <circle key={i} cx={fx} cy={fy} r={16} fill="#be185d" stroke="#831843" strokeWidth={3} />)}
    </g>
  </svg>
);

/** The mouse village under the fig tree (MOUSE scale). squish = per house [0..1]; strong = rebuilt houses; light = lit windows. */
export const HOUSES: [number, string][] = [[760, "#22c55e"], [1060, "#84cc16"], [1360, "#16a34a"], [1660, "#4ade80"]];
export const Village: React.FC<{ time?: Tm; squish?: number[]; strong?: boolean; houses?: boolean; shake?: number; twigs?: boolean }> = ({ time = "dawn", squish = [], strong, houses = true, shake = 0, twigs }) => {
  const f = useCurrentFrame(); const [h1, h2, h3] = hillCol(time); const dusk = time === "dusk";
  const sh = shake > 0 ? Math.sin(f * 2.3) * 8 * shake : 0;
  return <AbsoluteFill style={{ transform: `translate(${sh}px, ${Math.abs(sh) * 0.5}px)` }}>
    {sky(time)}
    {!dusk && <><Puff x={700 + Math.sin(f / 90) * 20} y={140} s={0.7} c={time === "dawn" ? "#fff1f2" : "white"} /><Puff x={1200} y={90} s={0.5} c={time === "dawn" ? "#fff1f2" : "white"} /></>}
    <svg width={W} height={H} style={FULL}>
      <path d="M-50 600 Q500 520 1000 580 Q1500 520 1970 590 V1080 H-50 Z" fill={h1} />
      <path d="M-50 660 Q700 610 1300 650 Q1700 620 1970 660 V1080 H-50 Z" fill={h2} />
      <rect x={-50} y={GY - 30} width={2020} height={400} fill={h3} />
      <path d={`M560 ${GY + 30} Q1200 ${GY + 10} 1960 ${GY + 34}`} stroke={dusk ? "#6b6476" : "#e7d3a6"} strokeWidth={46} fill="none" strokeLinecap="round" opacity={0.7} />
      {Array.from({ length: 22 }, (_, i) => <ellipse key={i} cx={600 + i * 64} cy={GY + 30 + (i % 3) * 4} rx={14} ry={8} fill={["#cbd5e1", "#e2e8f0", "#94a3b8"][i % 3]} stroke="#64748b" strokeWidth={2} />)}
    </svg>
    <FigTree x={250} dusk={dusk} />
    {houses && HOUSES.map(([hx, rc], i) => <MouseHouse key={i} x={hx} s={0.95} roof={rc} squish={squish[i] ?? 0} strong={strong} light={dusk} />)}
    {twigs && HOUSES.map(([hx], i) => (squish[i] ?? 0) > 0.5 ? <Twigs key={i} x={hx} y={GY + 20} o={clamp01((squish[i] - 0.5) * 2)} /> : null)}
    <Grass c={dusk ? "#166534" : "#22c55e"} d={dusk ? "#0f3d23" : "#15803d"} y={GY + 40} n={16} skip={[600, 1800]} />
    {dusk && <Fireflies n={16} seed={4} />}
  </AbsoluteFill>;
};

/** The village seen from the elephants' size (BIG scale): the fig tree far left, a row of tiny houses, the path. */
export const VillageFar: React.FC<{ time?: Tm; squish?: number }> = ({ time = "dawn", squish = 0 }) => {
  const [h1, h2, h3] = hillCol(time); const dusk = time === "dusk";
  return <AbsoluteFill>
    {sky(time)}
    <svg width={W} height={H} style={FULL}>
      <path d="M-50 600 Q500 520 1000 580 Q1500 520 1970 590 V1080 H-50 Z" fill={h1} />
      <path d="M-50 660 Q700 610 1300 650 Q1700 620 1970 660 V1080 H-50 Z" fill={h2} />
      <rect x={-50} y={GY - 30} width={2020} height={400} fill={h3} />
      <path d={`M-50 ${GY + 10} Q960 ${GY - 30} 1970 ${GY + 10}`} stroke={dusk ? "#6b6476" : "#e7d3a6"} strokeWidth={90} fill="none" opacity={0.6} />
    </svg>
    <FigTree x={150} s={0.6} dusk={dusk} />
    {[420, 520, 620, 720].map((hx, i) => <MouseHouse key={hx} x={hx} y={GY + 20} s={0.3} roof={HOUSES[i][1]} squish={squish} light={dusk} />)}
    <Grass c={dusk ? "#166534" : "#22c55e"} d={dusk ? "#0f3d23" : "#15803d"} y={GY + 40} n={22} seed={9} />
    {dusk && <Fireflies n={14} seed={11} />}
  </AbsoluteFill>;
};

/** The lake in the morning: a big blue lake, reeds, lily pads and the big round rock on the shore (left). */
export const ROCK_X = 430, ROCK_TOP = 150;
export const RoundRock: React.FC<{ x: number; y?: number; s?: number }> = ({ x, y = GY, s = 1 }) => (
  <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={6} rx={150} ry={16} fill="rgba(30,41,59,0.22)" />
      <path d="M-140 4 Q-160 -110 -60 -150 Q0 -168 60 -150 Q160 -110 140 4 Z" fill="#a8a29e" stroke="#57534e" strokeWidth={7} strokeLinejoin="round" />
      <path d="M-80 -130 Q-20 -158 50 -142" stroke="#d6d3d1" strokeWidth={12} fill="none" strokeLinecap="round" />
      <path d="M-60 -50 q24 -10 48 2 M40 -80 q20 -8 40 4" stroke="#78716c" strokeWidth={5} fill="none" strokeLinecap="round" />
    </g>
  </svg>
);
export const Lake: React.FC<{ time?: Tm; rock?: boolean }> = ({ time = "day", rock = true }) => {
  const f = useCurrentFrame(); const [h1, , h3] = hillCol(time);
  return <AbsoluteFill>
    {sky(time)}
    <Puff x={600 + Math.sin(f / 90) * 20} y={130} s={0.7} /><Puff x={1250} y={190} s={0.5} />
    <svg width={W} height={H} style={FULL}>
      <path d="M-50 560 Q400 480 900 540 Q1400 470 1970 540 V1080 H-50 Z" fill={h1} />
      <path d="M560 600 Q1200 560 1970 590 V760 Q1300 790 560 760 Z" fill="#38bdf8" stroke="#0284c7" strokeWidth={6} />
      {Array.from({ length: 8 }, (_, i) => { const x = 640 + ((i * 190 + f * 1.5) % 1300); return <path key={i} d={`M${x} ${630 + (i % 3) * 40} q26 -10 52 0`} stroke="white" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />; })}
      {[[760, 700], [1700, 650], [1500, 735]].map(([lx, ly], i) => <g key={i}><ellipse cx={lx} cy={ly} rx={44} ry={14} fill="#4ade80" stroke="#15803d" strokeWidth={3} /><circle cx={lx + 10} cy={ly - 8} r={9} fill="#f9a8d4" /></g>)}
      <rect x={-50} y={GY - 40} width={2020} height={400} fill={h3} />
      <path d={`M-50 ${GY - 40} Q900 ${GY - 70} 1970 ${GY - 40}`} stroke={h3} strokeWidth={30} fill="none" />
      {[580, 610, 1880, 1850].map((rx, i) => <path key={i} d={`M${rx} ${GY - 40} Q${rx + 6} ${GY - 160} ${rx + (i % 2 ? 16 : -12)} ${GY - 210}`} stroke="#15803d" strokeWidth={8} fill="none" strokeLinecap="round" />)}
      {[600, 1860].map((rx) => <ellipse key={rx} cx={rx + 4} cy={GY - 200} rx={9} ry={26} fill="#92400e" />)}
    </svg>
    {rock && <RoundRock x={ROCK_X} />}
    <Grass y={GY + 20} n={18} skip={[ROCK_X - 160, ROCK_X + 160]} />
  </AbsoluteFill>;
};

/** The bamboo grove on a golden afternoon: tall striped stalks with leaves. */
const Bamboo: React.FC<{ x: number; h?: number; c?: string; lean?: number }> = ({ x, h = 820, c = "#65a30d", lean = 0 }) => {
  const f = useCurrentFrame(); const sw = Math.sin(f / 40 + x) * 4 + lean;
  return <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <g transform={`rotate(${sw * 0.3} ${x} ${GY})`}>
      <rect x={x - 22} y={GY - h} width={44} height={h} rx={14} fill={c} stroke="#3f6212" strokeWidth={4} />
      {Array.from({ length: Math.floor(h / 120) }, (_, i) => <rect key={i} x={x - 25} y={GY - 120 * (i + 1)} width={50} height={10} rx={5} fill="#3f6212" />)}
      {[0.35, 0.6, 0.85].map((t, i) => <path key={i} d={`M${x} ${GY - h * t} q${i % 2 ? 60 : -60} -30 ${i % 2 ? 120 : -120} -10 q${i % 2 ? -60 : 60} 20 ${i % 2 ? -120 : 120} 10 Z`} fill="#84cc16" stroke="#3f6212" strokeWidth={3} />)}
    </g>
  </svg>;
};
export const Grove: React.FC<{ time?: Tm; front?: boolean }> = ({ time = "gold", front = true }) => {
  const [h1, , h3] = hillCol(time);
  return <AbsoluteFill>
    {sky(time)}
    <svg width={W} height={H} style={FULL}>
      <path d="M-50 600 Q500 540 1000 580 Q1500 530 1970 590 V1080 H-50 Z" fill={h1} />
      <rect x={-50} y={GY - 40} width={2020} height={400} fill={h3} />
      <path d={`M-50 ${GY + 30} Q960 ${GY - 10} 1970 ${GY + 30}`} stroke="#d9b779" strokeWidth={70} fill="none" opacity={0.55} />
    </svg>
    {[60, 180, 330, 1820, 1700].map((bx, i) => <Bamboo key={bx} x={bx} h={900 - (i % 2) * 120} c={i % 2 ? "#4d7c0f" : "#65a30d"} />)}
    {front && [480, 640].map((bx, i) => <Bamboo key={bx} x={bx} h={760 + i * 60} c="#65a30d" lean={i ? 2 : -2} />)}
    <Grass y={GY + 30} n={20} c="#65a30d" d="#3f6212" seed={61} />
  </AbsoluteFill>;
};

/** The meadow on a golden afternoon with Bobo's picnic blanket. */
const Picnic: React.FC = () => {
  const [h1, h2, h3] = hillCol("gold");
  return <AbsoluteFill>
    {sky("gold")}
    <svg width={W} height={H} style={FULL}>
      <path d="M-50 600 Q500 520 1000 580 Q1500 520 1970 590 V1080 H-50 Z" fill={h1} />
      <path d="M-50 660 Q700 610 1300 650 Q1700 620 1970 660 V1080 H-50 Z" fill={h2} />
      <rect x={-50} y={GY - 30} width={2020} height={400} fill={h3} />
      <path d={`M240 ${GY + 30} L1060 ${GY + 30} L980 ${GY - 40} L320 ${GY - 40} Z`} fill="#ef4444" stroke="#991b1b" strokeWidth={5} />
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${330 + i * 120} ${GY - 40} L${270 + i * 140} ${GY + 30}`} stroke="white" strokeWidth={18} opacity={0.7} />)}
      <path d={`M300 ${GY - 6} H1020`} stroke="white" strokeWidth={16} opacity={0.6} />
      <path d={`M1100 ${GY} h150 l-14 -90 h-122 Z`} fill="#d97706" stroke="#92400e" strokeWidth={6} />
      <path d={`M1120 ${GY - 90} Q1175 ${GY - 160} 1230 ${GY - 90}`} stroke="#92400e" strokeWidth={8} fill="none" />
    </svg>
    <Flowers y={GY - 10} n={10} seed={17} />
    <Grass y={GY + 30} n={18} seed={23} />
  </AbsoluteFill>;
};

/* ---- helpers ---- */
/** Close-up push-in toward (x, y). */
const Focus: React.FC<{ x: number; y: number; to: number; tx?: number; ty?: number; at?: number; dur?: number; children: React.ReactNode }> = ({ x, y, to, tx = 960, ty = 460, at = 0, dur = 1, children }) => {
  const f = useCurrentFrame(); const e = ease(f, at, dur); const s = 1 + (to - 1) * e;
  const cl = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
  const dx = cl(x + (tx - x) * e, W - (W - x) * s, x * s), dy = cl(y + (ty - y) * e, H - (H - y) * s, y * s);
  return <AbsoluteFill style={{ transform: `translate(${dx - x}px, ${dy - y}px) scale(${s})`, transformOrigin: `${x}px ${y}px` }}>{children}</AbsoluteFill>;
};
/** A picture inside a soft panel. */
const Panel: React.FC<{ x: number; y: number; w: number; h: number; at?: number; bg?: string; children: React.ReactNode }> = ({ x, y, w, h, at = 0, bg = SKY.day, children }) => (
  <Pop at={at}><div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: 50, overflow: "hidden", border: "10px solid white", boxShadow: "0 14px 30px rgba(30,27,75,0.25)", background: bg }}>
    <div style={{ position: "relative", width: w, height: h }}>{children}</div>
  </div></Pop>
);
/** Scale a whole 1920x1080 picture into a panel of width w. */
const Mini: React.FC<{ w: number; h: number; children: React.ReactNode; ox?: number; oy?: number }> = ({ w, h, children, ox = 960, oy = 540 }) => {
  const k = Math.max(w / W, h / H) * 1.05;
  return <div style={{ position: "absolute", left: w / 2 - ox * k, top: h / 2 - oy * k, width: W, height: H, transform: `scale(${k})`, transformOrigin: "0 0" }}>{children}</div>;
};
/** An old storybook (opening). */
const StoryBook: React.FC<{ x: number; y: number; open?: number }> = ({ x, y, open = 1 }) => (
  <div style={{ position: "absolute", left: x - 290, top: y - 200, width: 580, height: 400 }}>
    <svg width={580} height={400} viewBox="-290 -200 580 400" style={{ overflow: "visible" }}>
      <path d="M0 -150 Q-130 -190 -260 -150 L-260 150 Q-130 120 0 160 Z" fill="#fef3c7" stroke="#92400e" strokeWidth={8} transform={`scale(${0.3 + 0.7 * open} 1)`} />
      <path d="M0 -150 Q130 -190 260 -150 L260 150 Q130 120 0 160 Z" fill="#fef3c7" stroke="#92400e" strokeWidth={8} transform={`scale(${0.3 + 0.7 * open} 1)`} />
      {open > 0.8 && [-90, -40, 10, 60, 110].map((ly) => <line key={ly} x1={-210} y1={ly} x2={-50} y2={ly - 10} stroke="#d97706" strokeWidth={6} strokeLinecap="round" opacity={0.6} />)}
      <line x1={0} y1={-150} x2={0} y2={160} stroke="#92400e" strokeWidth={8} />
    </svg>
    {open > 0.8 && <><Character id="gajra" x={460} y={330} size={0.3} mood="happy" look={[-0.5, 0]} face="left" /><Character id="chutki" x={350} y={330} size={0.12} mood="happy" look={[1, -1]} /></>}
  </div>
);
/** A dashed path drawn on a map panel. */
const MapPanel: React.FC<{ x: number; y: number; at: number; p: number }> = ({ x, y, at, p }) => (
  <Panel x={x} y={y} w={700} h={460} at={at} bg="linear-gradient(180deg, #d9f99d 0%, #bbf7d0 100%)">
    <svg width={700} height={460} style={{ position: "absolute", left: 0, top: 0 }}>
      <ellipse cx={560} cy={130} rx={110} ry={70} fill="#38bdf8" stroke="#0284c7" strokeWidth={5} />
      <circle cx={130} cy={330} r={60} fill="#16a34a" /><rect x={118} y={330} width={24} height={60} fill="#8b5a2b" />
      {[200, 240, 280].map((hx) => <path key={hx} d={`M${hx - 16} 400 v-24 l16 -14 l16 14 v24 Z`} fill="#d6a76a" stroke="#78350f" strokeWidth={3} />)}
      {[480, 510, 540, 570, 600].map((bx) => <rect key={bx} x={bx} y={290} width={12} height={120} rx={5} fill="#65a30d" stroke="#3f6212" strokeWidth={2} />)}
      <path d="M170 360 Q330 300 520 170" stroke="#ef4444" strokeWidth={8} strokeDasharray="18 14" fill="none" opacity={0.8} />
      <path d="M300 280 l40 40 M340 280 l-40 40" stroke="#ef4444" strokeWidth={12} strokeLinecap="round" />
      <path d="M150 420 Q420 470 560 380 Q640 300 590 200" stroke="#16a34a" strokeWidth={10} strokeDasharray="22 14" fill="none" pathLength={1} strokeDashoffset={0} opacity={p} />
    </svg>
  </Panel>
);
const sayT = (frame: number, a: number, b?: number) => frame >= a && (b === undefined || frame < b);
const hopY = (f: number, starts: number[], h = 50, d = 20) => starts.reduce((acc, s) => acc + (f >= s && f < s + d ? -Math.sin(((f - s) / d) * Math.PI) * h : 0), 0);

/* ============================== scenes ============================== */
const GX = 1250, AX = 1640; // Gajra and Auntie in the big-scale shots

// 0  Bobo: "Little explorers, have you ever felt too small to help?"  (hook: the big moment at once: the herd stuck, tiny Chutki in front)
const S0 = () => { const { at, sec, frame } = useLine(); return <>
  <Grove front={false} />
  <Auntie x={AX} size={0.8} mood="worried" look={[-0.6, 0.3]} face="left" />
  <Gajra x={GX} mood="worried" look={[-0.8, 0.6]} face="left" />
  <Vines x0={880} tight={0.6} />
  <Chutki x={860} size={0.27} mood="worried" look={[1, -1]} at={sec(0.05)} jump={at("small")} />
  <Bobo x={330} size={0.76} mood="excited" pose="point" look={[1, -0.1]} at={sec(0.05)} />
  <T x={960} y={110} size={80} bg="#7c3aed" rotate={-2} at={sec(0.05)}>Have you ever felt...</T>
  <Pop at={at("small")}><T x={860} y={520} size={104} color="#fde047" stroke rotate={3}>too SMALL to help?</T></Pop>
  {frame >= at("small") && <Waves x={860} y={GY - 70} color="#fde047" size={260} />}
</>; };

// 1  Bobo's greeting
const S1 = () => { const { at, sec, frame } = useLine(); return <>
  <Lake rock={false} />
  <TitleSign x={1380} y={290} at={sec(0.05)} />
  <Bobo x={560} size={0.84} mood="excited" pose={frame >= at("ready") ? "cheer" : "wave"} look={[0.3, 0.2]} at={sec(0.05)} jump={at("begin")} />
  <T x={1380} y={620} size={66} bg="#2563eb" rotate={2} at={at("explorers")}>Hello, little explorers!</T>
  <Sparkles x={560} y={300} at={at("begin")} spread={300} count={10} color="#fef08a" />
</>; };

// 2  Bobo: "Today's story is a Panchatantra tale, a very old story from India."
const S2 = () => { const { at, frame } = useLine(); const o = ease(frame, at("panchatantra"), 30); return <>
  <Lake rock={false} />
  <Bobo x={460} size={0.8} mood="excited" pose="point" look={[1, -0.3]} />
  <Pop at={at("story")}><StoryBook x={1300} y={430} open={o} /></Pop>
  {o > 0.5 && <Sparkles x={1300} y={400} spread={320} color="#fde68a" />}
  <Pop at={at("panchatantra")}><T x={1300} y={140} size={96} bg="#b45309" rotate={-3}>Panchatantra</T></Pop>
  <Pop at={at("india")}><T x={1300} y={710} size={70} color="#fde047" stroke rotate={2}>A very old story from India</T></Pop>
</>; };

// 3  Bobo: "It's about a tiny mouse and a herd of giant elephants!"
const S3 = () => { const { at } = useLine(); return <>
  <Lake rock={false} />
  <Bobo x={330} size={0.72} mood="excited" pose="open" look={[1, -0.2]} />
  <Chutki x={720} size={0.24} mood="happy" pose="wave" look={[1, -0.8]} at={at("mouse")} />
  <Gullu x={1000} size={0.55} mood="happy" look={[-0.5, 0.3]} face="left" at={at("herd")} />
  <Gajra x={1380} size={0.92} mood="happy" look={[-0.8, 0.4]} face="left" at={at("giant")} />
  <Auntie x={1720} size={0.8} mood="happy" look={[-0.8, 0.2]} face="left" at={at("elephants")} />
  <Pop at={at("tiny")}><T x={720} y={420} size={90} color="#f9a8d4" stroke rotate={-4}>Tiny!</T></Pop>
  <Pop at={at("giant")}><T x={1380} y={110} size={110} color="#fde047" stroke rotate={3}>GIANT!</T></Pop>
</>; };

// 4  "Under the roots of an old fig tree, there was a tiny mouse village."
const S4 = () => { const { at, frame, dur } = useLine(); return <>
  <Focus x={900} y={600} to={1.12} tx={960} ty={560} dur={dur}><Village time="dawn" /></Focus>
  <Pop at={at("fig")}><T x={420} y={140} size={80} bg="#15803d" rotate={-3}>The old fig tree</T></Pop>
  <Pop at={at("village")}><T x={1260} y={250} size={92} bg="#db2777" rotate={2}>A tiny mouse village!</T></Pop>
  {frame >= at("village") && <Sparkles x={1200} y={560} spread={420} color="#fde68a" count={9} />}
</>; };

// 5  "The houses were made of leaves, twigs, and little round pebbles."
const S5 = () => { const { at } = useLine(); return <>
  <Focus x={1060} y={640} to={1.7} tx={960} ty={600}><Village time="dawn" /></Focus>
  <Pop at={at("leaves")}><T x={500} y={180} size={86} bg="#16a34a" rotate={-3}>Leaves</T></Pop>
  <Pop at={at("twigs")}><T x={1460} y={200} size={86} bg="#92400e" rotate={3}>Twigs</T></Pop>
  <Pop at={at("pebbles")}><T x={1460} y={600} size={86} bg="#64748b" rotate={-2}>Pebbles</T></Pop>
</>; };

// 6  "The smallest mouse of all was Chutki, with a pink nose and round ears."
const S6 = () => { const { at } = useLine(); return <>
  <Focus x={960} y={700} to={1.25} tx={960} ty={640}><Village time="dawn" />
    <Chutki x={920} size={0.5} mood="happy" pose="wave" look={[0.2, 0]} at={at("chutki")} /></Focus>
  <Pop at={at("smallest")}><T x={480} y={170} size={80} bg="#7c3aed" rotate={-3}>The smallest mouse</T></Pop>
  <Pop at={at("chutki")}><T x={960} y={110} size={110} color="#f9a8d4" stroke rotate={3}>Chutki!</T></Pop>
  <Pop at={at("nose")}><T x={1500} y={420} size={70} bg="#db2777" rotate={3}>Pink nose</T></Pop>
  <Pop at={at("ears")}><T x={1500} y={560} size={70} bg="#a16207" rotate={-2}>Round ears</T></Pop>
</>; };

// 7  Chutki: "Good morning, village! Time to fix my leafy roof!"
const S7 = () => { const { at, frame } = useLine(); return <>
  <Village time="dawn" />
  <Chutki x={1220} size={0.46} mood="excited" pose={frame >= at("time") ? "point" : "cheer"} look={[-0.8, -0.4]} face="left" jump={at("morning")} />
  <Pop at={at("morning")}><T x={1200} y={150} size={90} color="#fde047" stroke rotate={-3}>Good morning!</T></Pop>
  <Pop at={at("roof")}><T x={600} y={170} size={74} bg="#16a34a" rotate={3}>My leafy roof</T></Pop>
  <Sparkles x={1220} y={420} at={at("morning")} spread={200} color="#fde68a" />
</>; };

// 8  "Chutki loved building. Tap, tap, tap went her pebble hammer."
const S8 = () => { const { at, frame } = useLine(); const taps = [at("tap"), at("tap", 2), at("tap", 3)]; const sw = taps.reduce((a, t) => a + (frame >= t && frame < t + 12 ? Math.sin(((frame - t) / 12) * Math.PI) * 50 : 0), 0); return <>
  <Focus x={900} y={640} to={1.5} tx={960} ty={600}><Village time="dawn" />
    <Chutki x={920} size={0.46} mood="excited" pose="hold" look={[-0.6, -0.2]} face="left" /><Hammer x={850} y={GY - 160} s={0.7} rot={-40 + sw} /></Focus>
  <Pop at={at("building")}><T x={500} y={160} size={80} bg="#ea580c" rotate={-3}>She loved building!</T></Pop>
  {taps.map((t, i) => <Show key={i} at={t}><T x={1250 + i * 180} y={300 + i * 110} size={84} color="#fde68a" stroke rotate={i % 2 ? 6 : -6}>Tap!</T></Show>)}
  <Pop at={at("hammer")}><T x={1420} y={740} size={64} bg="#64748b" rotate={2}>A pebble hammer</T></Pop>
</>; };

// 9  "Every morning, when the sky turned pink, the ground began to shake."
const S9 = () => { const { at, frame } = useLine(); const sh = frame >= at("shake") ? 1 : 0; return <>
  <Village time="dawn" shake={sh} />
  <Chutki x={1220} size={0.44} mood={sh ? "surprised" : "happy"} look={[0, -0.6]} />
  <Tinku x={1500} size={0.42} mood={sh ? "surprised" : "happy"} look={[-0.5, -0.6]} face="left" />
  <Pop at={at("pink")}><T x={1100} y={150} size={86} bg="#db2777" rotate={-3}>A pink sky...</T></Pop>
  <Show at={at("shake")}><Shake at={at("shake")} dur={30}><T x={560} y={330} size={110} color="#fde047" stroke rotate={4}>Shake!</T></Shake></Show>
</>; };

// 10  "Boom. Boom. Boom!"
const S10 = () => { const { at, frame } = useLine(); const b = [at("boom"), at("boom", 2), at("boom", 3)]; const n = b.filter((t) => frame >= t).length;
  const sh = b.some((t) => frame >= t && frame < t + 14) ? 1 : 0; return <>
  <Village time="dawn" shake={sh} />
  <div style={{ ...FULL, background: "rgba(30,41,59,0.25)", opacity: n * 0.33 }} />
  <Chutki x={1020} size={0.46} mood="surprised" pose="cover" look={[0, -1]} />
  <Tinku x={1400} size={0.42} mood="worried" pose="cover" look={[-0.4, -1]} face="left" />
  {b.map((t, i) => <Show key={i} at={t}><Shake at={t} dur={14}><T x={420 + i * 520} y={180 + (i % 2) * 90} size={130} color="#fde047" stroke rotate={i % 2 ? 6 : -6}>BOOM!</T></Shake></Show>)}
</>; };

// 11  Tinku: "Here they come! The elephants are going to the lake!"
const S11 = () => { const { at, frame } = useLine(); return <>
  <Village time="dawn" />
  <Tinku x={1300} size={0.46} mood="worried" pose="point" look={[-1, -0.6]} face="left" />
  <Chutki x={900} size={0.44} mood="worried" look={[1, -0.2]} />
  <Pop at={at("come")}><T x={1300} y={150} size={96} color="#fde047" stroke rotate={-3}>Here they come!</T></Pop>
  <Pop at={at("elephants")}><T x={560} y={170} size={84} bg="#64748b" rotate={3}>The elephants!</T></Pop>
  {frame >= at("lake") && <Waves x={1300} y={GY - 200} color="#fde68a" size={300} />}
</>; };

// 12  "A herd of elephants walked past, on their way to the lake."
const S12 = () => { const { at, frame, dur } = useLine(); const dx = mix(-500, 260, ease(frame, 0, dur)); return <>
  <VillageFar time="dawn" />
  <div style={{ ...FULL, transform: `translateX(${dx}px)` }}>
    <Gullu x={560} size={0.52} walk mood="happy" /><Auntie x={980} size={0.78} walk mood="happy" /><Gajra x={1400} size={0.9} walk mood="happy" />
  </div>
  <Pop at={at("herd")}><T x={960} y={110} size={84} bg="#64748b" rotate={-2}>A herd of elephants</T></Pop>
  <Pop at={at("lake")}><T x={1600} y={260} size={76} bg="#0284c7" rotate={3}>To the lake!</T></Pop>
</>; };

// 13  "In front walked Grandma Gajra, the oldest and wisest elephant of all."
const S13 = () => { const { at } = useLine(); return <>
  <VillageFar time="dawn" />
  <Gajra x={1100} size={1.0} mood="happy" look={[0.3, 0]} />
  <Pop at={at("grandma")}><T x={1100} y={90} size={100} color="#fde047" stroke rotate={-3}>Grandma Gajra</T></Pop>
  <Pop at={at("oldest")}><T x={440} y={300} size={76} bg="#7c3aed" rotate={-3}>The oldest...</T></Pop>
  <Pop at={at("wisest")}><T x={440} y={460} size={76} bg="#0d9488" rotate={2}>...and wisest!</T></Pop>
  <Sparkles x={1100} y={420} at={at("wisest")} spread={260} color="#fef9c3" />
</>; };

// 14  "And at the back trotted Gullu, a baby elephant with floppy ears."
const S14 = () => { const { at, frame } = useLine(); return <>
  <VillageFar time="dawn" />
  <Gullu x={960} size={0.78} mood="excited" pose="wave" look={[0.2, 0]} jump={at("trotted")} earTilt={frame >= at("floppy") ? Math.sin(frame / 4) * 12 : 0} />
  <Pop at={at("gullu")}><T x={960} y={110} size={110} color="#93c5fd" stroke rotate={3}>Gullu!</T></Pop>
  <Pop at={at("baby")}><T x={480} y={330} size={76} bg="#2563eb" rotate={-3}>A baby elephant</T></Pop>
  <Pop at={at("floppy")}><T x={1460} y={330} size={76} bg="#db2777" rotate={3}>Floppy ears!</T></Pop>
</>; };

// 15  "The elephants were so big, they did not see the tiny village."
const S15 = () => { const { at, frame, dur } = useLine(); const dx = mix(-120, 200, ease(frame, 0, dur)); return <>
  <VillageFar time="dawn" />
  <div style={{ ...FULL, transform: `translateX(${dx}px)` }}><Gajra x={900} size={1.0} walk mood="happy" look={[1, -0.4]} /></div>
  <Pop at={at("big")}><T x={1450} y={140} size={100} color="#fde047" stroke rotate={3}>SO big!</T></Pop>
  <Pop at={at("see")}><T x={570} y={500} size={72} bg="#db2777" rotate={-3}>The tiny village?</T></Pop>
  <Pop at={at("tiny")}><Icon name="search" x={570} y={680} size={110} color="#7c3aed" /></Pop>
</>; };

// 16  "Stomp! Down went a leafy roof. Stomp! Down went a twig fence."
const S16 = () => { const { at, frame } = useLine(); const s1 = at("stomp"), s2 = at("stomp", 2);
  const d1 = frame < s1 ? 0 : frame < s1 + 30 ? ease(frame, s1 - 6, 8) : 1 - ease(frame, s1 + 30, 16);
  const d2 = frame < s2 ? 0 : ease(frame, s2 - 6, 8); return <>
  <Village time="dawn" squish={[ease(frame, s1 + 1, 6), ease(frame, s2 + 1, 6)]} twigs shake={(frame >= s1 && frame < s1 + 14) || (frame >= s2 && frame < s2 + 14) ? 1 : 0} />
  {frame >= s1 - 6 && <BigFoot x={HOUSES[0][0]} down={d1} />}
  {frame >= s2 - 6 && <BigFoot x={HOUSES[1][0]} down={d2} />}
  <Show at={s1}><Shake at={s1} dur={14}><T x={760} y={170} size={120} color="#fde047" stroke rotate={-5}>STOMP!</T></Shake></Show>
  <Show at={s2}><Shake at={s2} dur={14}><T x={1450} y={230} size={120} color="#fde047" stroke rotate={5}>STOMP!</T></Shake></Show>
</>; };

// 17  "The mice scampered away just in time. Nobody was hurt."
const S17 = () => { const { at, frame } = useLine(); const run = ease(frame, at("scampered"), 60); return <>
  <Village time="dawn" squish={[1, 1, 0, 0]} twigs />
  <MiceCrowd n={7} x0={600} x1={1100} y={GY + 30} s={0.8} dx={run * 900} />
  <Pop at={at("time")}><T x={960} y={150} size={86} bg="#ea580c" rotate={-3}>Just in time!</T></Pop>
  <Pop at={at("nobody")}><Mark kind="check" x={600} y={430} size={180} /></Pop>
  <Pop at={at("hurt")}><T x={1100} y={430} size={96} bg="#16a34a" rotate={2}>Nobody was hurt</T></Pop>
</>; };

// 18  "But their little houses were squished flat."
const S18 = () => { const { at, frame } = useLine(); const q = ease(frame, at("squished"), 12); return <>
  <Village time="dawn" squish={[1, 1, q, q]} twigs />
  <Chutki x={960} size={0.44} mood="sad" look={[0.4, 0.4]} at={at("little")} />
  <Show at={at("squished")}><Shake at={at("squished")} dur={14}><T x={1300} y={190} size={110} color="#fde047" stroke rotate={4}>Squish!</T></Shake></Show>
  <Pop at={at("flat")}><T x={560} y={190} size={86} bg="#64748b" rotate={-3}>Flat!</T></Pop>
</>; };

// 19  Tinku: "Oh no! Our houses! Again!"
const S19 = () => { const { at } = useLine(); return <>
  <Focus x={1200} y={640} to={1.3} tx={1100} ty={600}><Village time="dawn" squish={[1, 1, 1, 1]} twigs />
    <Tinku x={1200} size={0.48} mood="sad" pose="cover" look={[-0.3, 0.5]} face="left" /></Focus>
  <Pop at={at("oh")}><T x={540} y={180} size={110} color="#fde047" stroke rotate={-4}>Oh no!</T></Pop>
  <Pop at={at("again")}><T x={1500} y={200} size={96} bg="#dc2626" rotate={3}>Again!</T></Pop>
</>; };

// 20  "Chutki looked at the broken twigs, and her whiskers drooped."
const S20 = () => { const { at, dur, frame } = useLine(); return <>
  <Focus x={900} y={640} to={1.6} tx={960} ty={560} dur={dur}><Village time="dawn" squish={[1, 1, 1, 1]} twigs />
    <Chutki x={900} size={0.46} mood="sad" look={[0.3, 0.7]} /></Focus>
  <Pop at={at("twigs")}><T x={500} y={170} size={80} bg="#92400e" rotate={-3}>Broken twigs</T></Pop>
  <Pop at={at("whiskers")}><T x={1460} y={200} size={80} bg="#6366f1" rotate={3}>Droopy whiskers</T></Pop>
  {frame >= at("drooped") && <Sparkles x={900} y={300} spread={120} color="#93c5fd" count={4} />}
</>; };

// 21  Chutki: "Every morning, we build. Every morning, they squish."
const S21 = () => { const { at, frame } = useLine(); const q = ease(frame, at("squish"), 10); return <>
  <Village time="dawn" squish={[1, 1, 1, 1]} twigs />
  <Panel x={560} y={400} w={600} h={460} at={at("build")} bg={SKY.dawn}><MouseHouse x={300} y={400} s={1.1} /><Character id="chutki" x={470} y={420} size={0.28} mood="happy" pose="cheer" /></Panel>
  <Panel x={1360} y={400} w={600} h={460} at={at("every", 2)} bg={SKY.dawn}><MouseHouse x={300} y={400} s={1.1} squish={q} /><BigFoot x={300} y={410} w={260} down={frame < at("squish") ? 0.2 : 1 - ease(frame, at("squish") + 20, 14)} /></Panel>
  <Pop at={at("build")}><T x={560} y={720} size={84} bg="#16a34a" rotate={-3}>We build...</T></Pop>
  <Pop at={at("squish")}><T x={1360} y={720} size={84} bg="#dc2626" rotate={3}>They squish!</T></Pop>
</>; };

// 22  Chutki: "I'm going to talk to the elephants!"
const S22 = () => { const { at, frame } = useLine(); return <>
  <Village time="dawn" squish={[1, 1, 1, 1]} twigs />
  <Chutki x={960} size={0.5} mood={frame >= at("talk") ? "excited" : "thinking"} pose={frame >= at("talk") ? "point" : "think"} look={[1, -0.4]} jump={at("elephants")} />
  <Pop at={at("talk")}><T x={960} y={140} size={96} color="#fde047" stroke rotate={-3}>I'll talk to them!</T></Pop>
  <Sparkles x={960} y={420} at={at("elephants")} spread={240} />
</>; };

// 23  Tinku: "You? But you're so tiny, and they're so big!"
const S23 = () => { const { at } = useLine(); return <>
  <Village time="dawn" squish={[1, 1, 1, 1]} twigs />
  <Chutki x={700} size={0.46} mood="neutral" look={[1, 0]} />
  <Tinku x={1100} size={0.46} mood="worried" pose="shrug" look={[-1, 0]} face="left" />
  <Pop at={at("you")}><T x={1100} y={160} size={100} color="#fde047" stroke rotate={3}>You?!</T></Pop>
  <Pop at={at("tiny")}><T x={600} y={300} size={70} bg="#db2777" rotate={-3}>So tiny...</T></Pop>
  <Pop at={at("big")}><T x={1560} y={330} size={120} bg="#64748b" rotate={3}>SO BIG!</T></Pop>
</>; };

// 24  Chutki: "A tiny voice can still say something big."
const S24 = () => { const { at, frame } = useLine(); return <>
  <Focus x={960} y={600} to={1.2} tx={960} ty={560}><Village time="dawn" squish={[1, 1, 1, 1]} twigs />
    <Chutki x={960} size={0.5} mood="happy" pose="open" look={[0.3, -0.2]} /></Focus>
  {frame >= at("voice") && <Waves x={960} y={480} color="#f9a8d4" size={420} />}
  <Pop at={at("tiny")}><T x={520} y={200} size={84} bg="#db2777" rotate={-3}>A tiny voice...</T></Pop>
  <Pop at={at("big")}><T x={1440} y={260} size={110} color="#fde047" stroke rotate={3}>...something BIG!</T></Pop>
</>; };

// 25  "So Chutki scampered all the way to the lake."
const S25 = () => { const { at, frame, dur } = useLine(); const x = mix(80, 900, ease(frame, 0, dur)); return <>
  <Lake />
  <Chutki x={x} size={0.24} walk mood="excited" look={[1, 0]} />
  <Pop at={at("scampered")}><T x={700} y={170} size={86} bg="#ea580c" rotate={-3}>Scamper, scamper!</T></Pop>
  <Pop at={at("lake")}><T x={1300} y={380} size={86} bg="#0284c7" rotate={3}>The lake!</T></Pop>
</>; };

// 26  "The elephants were splashing and spraying water."
const S26 = () => { const { at, frame } = useLine(); return <>
  <Lake />
  <Gullu x={900} size={0.55} mood="excited" look={[0.4, -0.5]} jump={at("splashing")} />
  <Gajra x={GX} mood="happy" look={[0.5, -0.5]} />
  <Auntie x={AX} mood="excited" look={[-0.5, -0.5]} face="left" />
  <Spray x={GX} y={GY - 380} dir={1} at={at("spraying")} /><Spray x={AX} y={GY - 340} dir={-1} s={0.9} at={at("spraying") + 10} />
  <Pop at={at("splashing")}><T x={500} y={200} size={100} color="#7dd3fc" stroke rotate={-4}>Splash!</T></Pop>
  {frame >= at("water") && <Pop at={at("water")}><T x={1460} y={110} size={84} bg="#0284c7" rotate={3}>Spray!</T></Pop>}
</>; };

// 27  Chutki: "Excuse me! Elephants! Hello!"
const S27 = () => { const { at } = useLine(); return <>
  <Lake />
  <Gajra x={GX} mood="happy" look={[0.6, -0.5]} /><Auntie x={AX} mood="excited" look={[-0.5, -0.5]} face="left" />
  <Spray x={AX} y={GY - 340} dir={-1} s={0.8} />
  <Chutki x={700} size={0.24} mood="excited" pose="wave" look={[1, -1]} />
  <Pop at={at("excuse")}><T x={700} y={420} size={60} bg="#db2777" rotate={-3}>Excuse me!</T></Pop>
  <Pop at={at("hello")}><T x={700} y={300} size={60} color="#fde68a" stroke rotate={3}>Hello!</T></Pop>
</>; };

// 28  "But her voice was a tiny squeak. Nobody heard her."
const S28 = () => { const { at, frame } = useLine(); return <>
  <Focus x={700} y={700} to={1.6} tx={700} ty={620} at={at("squeak")} dur={20}><Lake />
    <Gajra x={GX} mood="happy" look={[0.6, -0.5]} /><Chutki x={700} size={0.24} mood="worried" pose="wave" look={[1, -1]} /></Focus>
  <Show at={at("squeak")}><T x={760} y={380} size={56} color="#fbcfe8" stroke rotate={6}>squeak!</T></Show>
  <Pop at={at("nobody")}><T x={1400} y={190} size={86} bg="#64748b" rotate={3}>Nobody heard</T></Pop>
  {frame >= at("heard") && <Pop at={at("heard")}><Icon name="question" x={1300} y={420} size={120} color="#a78bfa" /></Pop>}
</>; };

// 29  "She waved a big green leaf like a flag. Wave, wave!"
const S29 = () => { const { at, frame } = useLine(); return <>
  <Lake />
  <Gajra x={GX} mood="happy" look={[0.6, -0.5]} /><Auntie x={AX} mood="excited" look={[-0.5, -0.5]} face="left" />
  <Chutki x={700} size={0.26} mood="excited" pose="cheer" look={[1, -1]} />
  {frame >= at("leaf") && <LeafFlag x={740} y={GY - 150} s={1.1} wave={frame >= at("wave") ? 1.6 : 1} />}
  <Pop at={at("leaf")}><T x={600} y={250} size={80} bg="#16a34a" rotate={-3}>A leaf flag!</T></Pop>
  <Pop at={at("wave")}><T x={1000} y={130} size={96} color="#bbf7d0" stroke rotate={4}>Wave, wave!</T></Pop>
</>; };

// 30  "Still, nobody saw her. Splash, splash, went the elephants."
const S30 = () => { const { at } = useLine(); return <>
  <Lake />
  <Gajra x={GX} mood="excited" look={[0.6, -0.6]} /><Auntie x={AX} mood="excited" look={[-0.5, -0.5]} face="left" />
  <Spray x={GX} y={GY - 380} at={at("splash")} /><Spray x={AX} y={GY - 340} dir={-1} at={at("splash", 2)} />
  <Chutki x={700} size={0.24} mood="sad" look={[1, -0.8]} /><LeafFlag x={740} y={GY - 140} wave={0.2} />
  <Pop at={at("nobody")}><T x={560} y={330} size={76} bg="#64748b" rotate={-3}>Nobody saw...</T></Pop>
  <Pop at={at("splash")}><T x={1400} y={120} size={100} color="#7dd3fc" stroke rotate={3}>Splash, splash!</T></Pop>
</>; };

// 31  "So Chutki hopped up onto a big round rock."
const S31 = () => { const { at, frame } = useLine(); const h = at("hopped"); const t = ease(frame, h, 22); const jx = mix(640, ROCK_X, t), jy = mix(GY, GY - ROCK_TOP, t) - Math.sin(t * Math.PI) * 120; return <>
  <Lake />
  <Gajra x={GX} mood="happy" look={[0.6, -0.5]} />
  <Chutki x={jx} y={jy} size={0.26} mood="excited" look={[-0.4, -0.5]} face={t < 1 ? "left" : "right"} />
  <Pop at={at("hopped")}><T x={600} y={180} size={96} color="#fde047" stroke rotate={-3}>Hop!</T></Pop>
  <Pop at={at("rock")}><T x={ROCK_X} y={GY + 0} size={66} bg="#78716c" rotate={2}>A big round rock</T></Pop>
</>; };

// 32  Chutki: "Excuse me, PLEASE! Over here, on the rock!"
const S32 = () => { const { at, frame } = useLine(); return <>
  <Lake />
  <Gajra x={GX} mood="neutral" look={[0.3, -0.5]} /><Gullu x={900} size={0.55} mood="happy" look={[0.5, -0.4]} />
  <Chutki x={ROCK_X} y={GY - ROCK_TOP} size={0.28} mood="excited" pose="cheer" look={[1, -0.6]} jump={at("please")} />
  {frame >= at("please") && <Waves x={ROCK_X} y={GY - ROCK_TOP - 120} color="#f9a8d4" size={360} />}
  <Pop at={at("please")}><T x={ROCK_X + 80} y={270} size={110} color="#fde047" stroke rotate={-4}>PLEASE!</T></Pop>
  <Pop at={at("over")}><T x={ROCK_X + 60} y={130} size={66} bg="#db2777" rotate={3}>Over here!</T></Pop>
</>; };

// 33  "Gullu the baby elephant blinked."
const S33 = () => { const { at, frame } = useLine(); const b = at("blinked"); const shut = frame >= b && frame < b + 8 || frame >= b + 14 && frame < b + 20; return <>
  <Focus x={900} y={560} to={1.55} tx={960} ty={560}><Lake />
    <Gullu x={900} size={0.6} mood={shut ? "sleepy" : "surprised"} look={[-1, -0.3]} face="left" /></Focus>
  <Show at={b}><T x={1460} y={260} size={100} color="#fde68a" stroke rotate={4}>Blink, blink!</T></Show>
  <Pop at={at("gullu")}><T x={480} y={160} size={80} bg="#2563eb" rotate={-3}>Gullu</T></Pop>
</>; };

// 34  Gullu: "Grandma Gajra! There's a tiny mouse on that rock!"
const S34 = () => { const { at, frame } = useLine(); return <>
  <Lake />
  <Chutki x={ROCK_X} y={GY - ROCK_TOP} size={0.28} mood="happy" pose="wave" look={[1, -0.5]} />
  <Gullu x={900} size={0.58} mood="excited" pose="point" look={[-1, 0]} face="left" />
  <Gajra x={GX} mood={frame >= at("mouse") ? "surprised" : "happy"} look={[-1, 0.3]} face={frame >= at("tiny") ? "left" : "right"} />
  <Pop at={at("grandma")}><T x={1250} y={110} size={80} bg="#7c3aed" rotate={3}>Grandma!</T></Pop>
  <Pop at={at("mouse")}><T x={ROCK_X} y={330} size={80} color="#f9a8d4" stroke rotate={-3}>A tiny mouse!</T></Pop>
  <Pop at={at("rock")}><Icon name="search" x={680} y={520} size={100} color="#7c3aed" rotate={-10} /></Pop>
</>; };

// 35  "Grandma Gajra bent down, so low her trunk touched the grass."
const S35 = () => { const { at, frame } = useLine(); const b = ease(frame, at("bent"), 40); return <>
  <Lake />
  <Chutki x={ROCK_X} y={GY - ROCK_TOP} size={0.28} mood="surprised" look={[1, -0.3]} />
  <Bend x={900} bend={b}><Gajra x={900} mood="happy" look={[-1, 0.6]} face="left" /></Bend>
  <Pop at={at("bent")}><T x={1500} y={160} size={86} bg="#7c3aed" rotate={3}>She bent down...</T></Pop>
  <Pop at={at("low")}><T x={1500} y={320} size={100} color="#fde047" stroke rotate={-3}>SO low!</T></Pop>
  {frame >= at("grass") && <Sparkles x={760} y={720} spread={140} color="#bbf7d0" count={5} />}
</>; };

// 36  Gajra: "Hello, little one. What can I do for you?"
const S36 = () => { const { at } = useLine(); return <>
  <Focus x={640} y={560} to={1.25} tx={760} ty={520}><Lake />
    <Chutki x={ROCK_X} y={GY - ROCK_TOP} size={0.28} mood="happy" look={[1, -0.3]} />
    <Bend x={900} bend={1}><Gajra x={900} mood="happy" look={[-1, 0.6]} face="left" /></Bend></Focus>
  <Pop at={at("hello")}><T x={1400} y={140} size={84} bg="#7c3aed" rotate={3}>Hello, little one!</T></Pop>
  <Hearts x={600} y={340} at={at("hello")} count={3} />
</>; };

// 37  "Chutki took a big, brave breath."
const S37 = () => { const { at, frame, dur } = useLine(); const br = Math.sin(clamp01(frame / dur) * Math.PI); return <>
  <Focus x={ROCK_X} y={600} to={2.1} tx={760} ty={560}><Lake /><RoundRock x={ROCK_X} />
    <div style={{ ...FULL, transform: `scale(${1 + br * 0.08})`, transformOrigin: `${ROCK_X}px ${GY - ROCK_TOP}px` }}><Chutki x={ROCK_X} y={GY - ROCK_TOP} size={0.28} mood="neutral" look={[1, -0.3]} /></div></Focus>
  <Pop at={at("big")}><T x={1420} y={200} size={90} bg="#0d9488" rotate={3}>A big, brave breath...</T></Pop>
  <Show at={at("breath")}><T x={1420} y={380} size={90} color="#bae6fd" stroke rotate={-3}>Hhhh!</T></Show>
</>; };

// 38  Chutki: "Every morning, you walk through our village. Our houses get squished."
const S38 = () => { const { at, frame } = useLine(); return <>
  <Lake />
  <Bend x={900} bend={1}><Gajra x={900} mood={frame >= at("squished") ? "worried" : "neutral"} look={[-1, 0.6]} face="left" /></Bend>
  <Chutki x={ROCK_X} y={GY - ROCK_TOP} size={0.28} mood="sad" pose="open" look={[1, -0.3]} />
  <Thought x={1450} y={330} w={620} h={420} at={at("walk")} tail={[560, 520]}>
    <div style={{ ...FULL, background: SKY.dawn }} />
    <MouseHouse x={200} y={380} s={0.9} squish={frame >= at("squished") ? 1 : 0} /><MouseHouse x={440} y={380} s={0.9} roof="#84cc16" squish={frame >= at("squished") ? 1 : 0} />
  </Thought>
  <Pop at={at("squished")}><T x={1450} y={630} size={84} bg="#dc2626" rotate={2}>Squished!</T></Pop>
</>; };

// 39  Chutki: "Could you please take another path?"
const S39 = () => { const { at } = useLine(); return <>
  <Focus x={640} y={560} to={1.25} tx={760} ty={520}><Lake />
    <Bend x={900} bend={1}><Gajra x={900} mood="neutral" look={[-1, 0.6]} face="left" /></Bend>
    <Chutki x={ROCK_X} y={GY - ROCK_TOP} size={0.28} mood="happy" pose="hold" look={[1, -0.3]} /></Focus>
  <Pop at={at("please")}><T x={1450} y={160} size={110} color="#fde047" stroke rotate={-3}>Please?</T></Pop>
  <Pop at={at("path")}><T x={1450} y={330} size={80} bg="#16a34a" rotate={3}>Another path</T></Pop>
  <Hearts x={560} y={360} at={at("please")} count={3} />
</>; };

// 40  "Grandma Gajra's big ears drooped."
const S40 = () => { const { at, frame } = useLine(); const d = ease(frame, at("drooped"), 20); return <>
  <Focus x={900} y={520} to={1.3} tx={960} ty={520}><Lake />
    <Gajra x={960} mood={d > 0.3 ? "sad" : "neutral"} look={[-0.6, 0.4]} face="left" earTilt={-d * 14} /></Focus>
  <Pop at={at("ears")}><T x={420} y={200} size={84} bg="#64748b" rotate={-3}>Big ears...</T></Pop>
  <Pop at={at("drooped")}><T x={1500} y={240} size={100} color="#bfdbfe" stroke rotate={3}>...droop!</T></Pop>
</>; };

// 41  Gajra: "Oh dear. We never saw your little houses. We are so sorry."
const S41 = () => { const { at } = useLine(); return <>
  <Lake />
  <Bend x={900} bend={0.8}><Gajra x={900} mood="sad" look={[-1, 0.6]} face="left" /></Bend>
  <Chutki x={ROCK_X} y={GY - ROCK_TOP} size={0.28} mood="surprised" look={[1, -0.3]} />
  <Pop at={at("never")}><T x={1450} y={170} size={74} bg="#64748b" rotate={-3}>We never saw them!</T></Pop>
  <Pop at={at("sorry")}><T x={1450} y={360} size={110} color="#f9a8d4" stroke rotate={3}>So sorry!</T></Pop>
  <Hearts x={700} y={380} at={at("sorry")} count={4} />
</>; };

// 42  Gajra: "From today, we'll take the long way, by the bamboo grove."
const S42 = () => { const { at, frame } = useLine(); return <>
  <Lake />
  <Bend x={700} bend={0.6}><Gajra x={700} mood="happy" look={[1, -0.2]} /></Bend>
  <MapPanel x={1380} y={380} at={at("today")} p={ease(frame, at("long"), 30)} />
  <Pop at={at("long")}><T x={1380} y={700} size={80} bg="#16a34a" rotate={2}>The long way!</T></Pop>
  <Pop at={at("bamboo")}><T x={1380} y={110} size={72} bg="#65a30d" rotate={-2}>By the bamboo grove</T></Pop>
</>; };

// 43  Chutki: "Thank you! And if you ever need help, we'll help you too!"
const S43 = () => { const { at } = useLine(); return <>
  <Lake />
  <Bend x={900} bend={0.6}><Gajra x={900} mood="happy" look={[-1, 0.5]} face="left" /></Bend>
  <Chutki x={ROCK_X} y={GY - ROCK_TOP} size={0.3} mood="excited" pose="cheer" look={[1, -0.3]} jump={at("thank")} />
  <Pop at={at("thank")}><T x={ROCK_X + 60} y={290} size={90} color="#fde047" stroke rotate={-3}>Thank you!</T></Pop>
  <Pop at={at("help")}><T x={1460} y={160} size={76} bg="#db2777" rotate={3}>We'll help you too!</T></Pop>
  <Hearts x={ROCK_X} y={420} at={at("help")} count={5} />
</>; };

// 44  "Gullu tilted his head. How could tiny mice help big elephants?"
const S44 = () => { const { at } = useLine(); return <>
  <Lake />
  <div style={{ ...FULL, transform: `rotate(${0}deg)` }} />
  <Gullu x={760} size={0.62} mood="thinking" pose="think" look={[0.4, -0.5]} />
  <Thought x={1360} y={330} w={600} h={400} at={at("how")} tail={[920, 420]}>
    <div style={{ ...FULL, background: SKY.day }} />
    <TinyMouse x={170} y={330} s={1.4} run={false} /><Icon name="question" x={300} y={150} size={140} color="#a78bfa" />
    <Character id="auntie" x={470} y={380} size={0.42} mood="happy" look={[-1, 0]} face="left" />
  </Thought>
  <Pop at={at("tilted")}><T x={560} y={150} size={80} bg="#2563eb" rotate={-3}>Hmm...?</T></Pop>
</>; };

// 45  Gajra: "Every friend counts, Gullu. Big or small."
const S45 = () => { const { at } = useLine(); return <>
  <Lake />
  <Gullu x={700} size={0.58} mood="happy" look={[1, -0.5]} />
  <Gajra x={1150} mood="happy" look={[-1, 0.5]} face="left" />
  <Chutki x={ROCK_X} y={GY - ROCK_TOP} size={0.26} mood="happy" look={[1, -0.3]} />
  <Pop at={at("friend")}><T x={1500} y={130} size={80} bg="#7c3aed" rotate={3}>Every friend counts!</T></Pop>
  <Pop at={at("big")}><T x={1150} y={300} size={90} color="#fde047" stroke rotate={-3}>Big</T></Pop>
  <Pop at={at("small")}><T x={ROCK_X} y={420} size={80} color="#f9a8d4" stroke rotate={3}>or small!</T></Pop>
</>; };

// 46  "From then on, the elephants took the long path."
const S46 = () => { const { at, frame, dur } = useLine(); const dx = mix(0, 600, ease(frame, 0, dur)); return <>
  <VillageFar time="day" />
  <div style={{ ...FULL, transform: `translateX(${dx}px) translateY(-120px) scale(0.55)`, transformOrigin: "960px 800px" }}>
    <Gajra x={1600} walk mood="happy" /><Auntie x={2100} walk mood="happy" /><Gullu x={1200} walk mood="happy" />
  </div>
  <Pop at={at("long")}><T x={1100} y={150} size={90} bg="#16a34a" rotate={-3}>The long path</T></Pop>
  <Pop at={at("then")}><Mark kind="check" x={570} y={560} size={150} /></Pop>
</>; };

// 47  "The mice built new houses, and nothing got squished."
const S47 = () => { const { at, frame } = useLine(); const b = at("built"); return <>
  <Village time="day" houses={false} />
  {HOUSES.map(([hx, rc], i) => frame >= b + i * 10 ? <Pop key={i} at={b + i * 10}><MouseHouse x={hx} s={0.95} roof={rc} /></Pop> : null)}
  <Chutki x={600} size={0.42} mood="excited" pose="cheer" look={[1, -0.3]} jump={at("nothing")} />
  <Pop at={at("built")}><T x={1200} y={130} size={86} bg="#16a34a" rotate={-3}>New houses!</T></Pop>
  <Pop at={at("nothing")}><T x={1200} y={290} size={76} color="#fde047" stroke rotate={3}>No more squish!</T></Pop>
</>; };

// 48  "Then, one golden afternoon, the elephants walked through the bamboo grove."
const S48 = () => { const { at, frame, dur } = useLine(); const dx = mix(-700, 0, ease(frame, 0, dur)); return <>
  <Grove />
  <div style={{ ...FULL, transform: `translateX(${dx}px)` }}><Gullu x={700} size={0.52} walk mood="happy" /><Gajra x={GX} walk mood="happy" /><Auntie x={AX} size={0.8} walk mood="happy" /></div>
  <Pop at={at("golden")}><T x={700} y={150} size={90} bg="#ea580c" rotate={-3}>A golden afternoon</T></Pop>
  <Pop at={at("bamboo")}><T x={1300} y={300} size={80} bg="#65a30d" rotate={3}>The bamboo grove</T></Pop>
</>; };

// 49  "Twisty vines hung everywhere, like a giant tangled net."
const S49 = () => { const { at, frame } = useLine(); return <>
  <Grove />
  <Vines x0={760} o={ease(frame, at("vines"), 20)} />
  <Pop at={at("twisty")}><T x={500} y={200} size={90} bg="#166534" rotate={-3}>Twisty vines</T></Pop>
  <Pop at={at("net")}><T x={1300} y={130} size={86} color="#bbf7d0" stroke rotate={3}>A tangled net!</T></Pop>
</>; };

// 50  "Swish, swish... the elephants walked right into them!"
const S50 = () => { const { at, frame } = useLine(); const dx = mix(-560, 0, ease(frame, 0, at("into") + 20)); return <>
  <Grove />
  <div style={{ ...FULL, transform: `translateX(${dx}px)` }}><Gajra x={GX} walk={frame < at("into") + 20} mood={frame >= at("into") ? "surprised" : "happy"} /><Auntie x={AX} size={0.8} walk={frame < at("into") + 20} mood={frame >= at("into") ? "surprised" : "happy"} /></div>
  <Vines x0={880} />
  <Pop at={at("swish")}><T x={500} y={180} size={90} color="#bbf7d0" stroke rotate={-4}>Swish, swish...</T></Pop>
  <Show at={at("into")}><Shake at={at("into")} dur={14}><T x={1300} y={130} size={96} bg="#dc2626" rotate={3}>Oops!</T></Shake></Show>
</>; };

// 51  "The vines wrapped around their legs and trunks."
const S51 = () => { const { at, frame } = useLine(); return <>
  <Grove />
  <Gajra x={GX} mood="worried" look={[0, 0.6]} /><Auntie x={AX} size={0.8} mood="worried" look={[-0.5, 0.5]} face="left" />
  <Vines x0={880} tight={ease(frame, at("wrapped"), 30)} />
  <Pop at={at("legs")}><T x={560} y={540} size={80} bg="#166534" rotate={-3}>Around legs...</T></Pop>
  <Pop at={at("trunks")}><T x={560} y={300} size={80} bg="#15803d" rotate={3}>...and trunks!</T></Pop>
</>; };

// 52  Gajra: "Pull, everyone! Pull!"
const S52 = () => { const { at, frame } = useLine(); const p = [at("pull"), at("pull", 2)]; const lean = p.reduce((a, t) => a + (frame >= t ? Math.sin(Math.min(1, (frame - t) / 20) * Math.PI) * 6 : 0), 0); return <>
  <Grove />
  <div style={{ ...FULL, transform: `rotate(${-lean}deg)`, transformOrigin: `${GX}px ${GY}px` }}><Gajra x={GX} mood="worried" pose="cheer" look={[-0.6, -0.2]} face="left" /></div>
  <div style={{ ...FULL, transform: `rotate(${lean}deg)`, transformOrigin: `${AX}px ${GY}px` }}><Auntie x={AX} size={0.8} mood="worried" look={[-0.5, 0.2]} face="left" /></div>
  <Vines x0={880} tight={0.6} />
  {p.map((t, i) => <Show key={i} at={t}><Shake at={t} dur={14}><T x={500 + i * 300} y={180 + i * 130} size={120} color="#fde047" stroke rotate={i ? 5 : -5}>PULL!</T></Shake></Show>)}
</>; };

// 53  "But the more they pulled, the tighter the vines got."
const S53 = () => { const { at, frame } = useLine(); return <>
  <Grove />
  <Gajra x={GX} mood="worried" look={[0, 0.6]} /><Auntie x={AX} size={0.8} mood="worried" look={[-0.5, 0.5]} face="left" />
  <Vines x0={880} tight={0.6 + 0.4 * ease(frame, at("tighter"), 24)} n={9} />
  <Pop at={at("pulled")}><T x={520} y={200} size={80} bg="#64748b" rotate={-3}>The more they pulled...</T></Pop>
  <Pop at={at("tighter")}><Shake at={at("tighter")} dur={16}><T x={520} y={380} size={110} color="#fde047" stroke rotate={3}>TIGHTER!</T></Shake></Pop>
</>; };

// 54  Gajra: "Oh dear. We're not hurt, but we're stuck!"
const S54 = () => { const { at } = useLine(); return <>
  <Focus x={GX} y={480} to={1.25} tx={1150} ty={500}><Grove />
    <Gajra x={GX} mood="worried" look={[-0.6, 0]} face="left" /><Vines x0={880} tight={1} n={9} /></Focus>
  <Pop at={at("hurt")}><T x={480} y={220} size={80} bg="#16a34a" rotate={-3}>Not hurt</T></Pop>
  <Pop at={at("stuck")}><T x={480} y={420} size={120} color="#fde047" stroke rotate={3}>STUCK!</T></Pop>
</>; };

// 55  "Only little Gullu was free. He was playing at the back."
const S55 = () => { const { at, frame } = useLine(); return <>
  <Grove />
  <Gajra x={GX} mood="worried" look={[-1, 0.3]} face="left" /><Auntie x={AX} size={0.8} mood="worried" look={[-1, 0.3]} face="left" />
  <Vines x0={880} tight={1} n={9} />
  <Gullu x={520} size={0.56} mood="happy" look={[0.5, -0.6]} jump={at("playing")} holding="ball" />
  <Pop at={at("free")}><T x={520} y={170} size={100} color="#93c5fd" stroke rotate={-3}>Free!</T></Pop>
  {frame >= at("playing") && <Sparkles x={520} y={360} spread={160} color="#fde68a" />}
</>; };

// 56  Gajra: "Gullu! Run to the mouse village. Find Chutki!"
const S56 = () => { const { at, frame } = useLine(); return <>
  <Grove />
  <Gajra x={GX} mood="worried" look={[-1, 0.3]} face="left" /><Vines x0={880} tight={1} n={9} />
  <Gullu x={560} size={0.58} mood={frame >= at("find") ? "excited" : "worried"} look={[1, -0.4]} jump={at("chutki")} />
  <Pop at={at("run")}><T x={560} y={170} size={100} color="#fde047" stroke rotate={-3}>Run!</T></Pop>
  <Pop at={at("chutki")}><T x={1000} y={330} size={84} bg="#db2777" rotate={3}>Find Chutki!</T></Pop>
</>; };

// 57  "Gullu ran as fast as he could. Thump, thump, thump!"
const S57 = () => { const { at, frame, dur } = useLine(); const x = mix(-200, 2100, ease(frame, 0, dur)); const th = [at("thump"), at("thump", 2), at("thump", 3)]; return <>
  <VillageFar time="gold" />
  <Gullu x={x} size={0.6} walk mood="excited" look={[1, 0]} />
  {th.map((t, i) => <Show key={i} at={t}><T x={500 + i * 450} y={280 + (i % 2) * 100} size={86} color="#fde68a" stroke rotate={i % 2 ? 6 : -6}>Thump!</T></Show>)}
  <Pop at={at("fast")}><T x={960} y={110} size={84} bg="#ea580c" rotate={-2}>As fast as he could!</T></Pop>
</>; };

// 58  "On the way, he passed Bobo, Pip, and Rocky, having a picnic."
const S58 = () => { const { at, frame, dur } = useLine(); const x = mix(1950, 1500, ease(frame, 0, dur * 0.6)); return <>
  <Picnic />
  <Bobo x={480} size={0.62} mood="happy" holding="apple" look={[1, 0]} at={at("bobo")} />
  <Pip x={700} mood="happy" holding="strawberry" look={[1, 0]} at={at("pip")} />
  <Rocky x={900} mood="happy" holding="carrot" look={[1, 0]} at={at("rocky")} />
  <Gullu x={x} size={0.6} walk={frame < dur * 0.6} mood="worried" look={[-1, 0]} face="left" />
  <Pop at={at("picnic")}><T x={700} y={170} size={90} bg="#dc2626" rotate={-3}>A picnic!</T></Pop>
</>; };

// 59  Gullu: "Help! My family is stuck in the vines!"
const S59 = () => { const { at, frame } = useLine(); return <>
  <Picnic />
  <Bobo x={560} size={0.66} mood={frame >= at("stuck") ? "surprised" : "happy"} look={[1, -0.3]} />
  <Pip x={330} mood="surprised" look={[1, -0.3]} /><Rocky x={780} mood="surprised" look={[1, -0.3]} />
  <Gullu x={1350} size={0.62} mood="worried" pose="open" look={[-1, 0]} face="left" />
  <Pop at={at("help")}><T x={1350} y={130} size={110} color="#fde047" stroke rotate={3}>Help!</T></Pop>
  <Pop at={at("stuck")}><T x={760} y={180} size={76} bg="#166534" rotate={-3}>Stuck in the vines!</T></Pop>
</>; };

// 60  Bobo: "Let's go! Bobo the explorer is on the way!"
const S60 = () => { const { at, sec } = useLine(); return <>
  <Picnic />
  <Bobo x={700} size={0.74} mood="excited" pose="cheer" look={[1, -0.3]} jump={sec(0.2)} />
  <Rocky x={420} mood="excited" pose="cheer" look={[1, -0.3]} /><Gullu x={1300} size={0.6} mood="happy" look={[-1, 0]} face="left" />
  <Pop at={sec(0.1)}><T x={1000} y={150} size={110} color="#fde047" stroke rotate={-3}>Let's go!</T></Pop>
  <Pop at={at("explorer")}><T x={1100} y={330} size={76} bg="#2563eb" rotate={3}>Explorer on the way!</T></Pop>
  <Sparkles x={700} y={350} at={sec(0.2)} spread={260} />
</>; };

// 61  "Bobo and Rocky tugged at the vines. Heave-ho!"
const S61 = () => { const { at, frame } = useLine(); const tug = frame >= at("tugged") ? Math.sin(frame / 6) * 5 : 0; return <>
  <Grove />
  <Gajra x={GX} mood="worried" look={[-1, 0.4]} face="left" /><Vines x0={880} tight={1} n={9} />
  <svg width={W} height={H} style={FULL}><path d={`M560 ${GY - 230} Q760 ${GY - 260 + tug * 4} 960 ${GY - 330}`} stroke="#166534" strokeWidth={22} fill="none" strokeLinecap="round" /></svg>
  <div style={{ ...FULL, transform: `rotate(${-6 + tug}deg)`, transformOrigin: `560px ${GY}px` }}><Bobo x={560} size={0.62} mood="worried" pose="hold" look={[1, -0.2]} /></div>
  <div style={{ ...FULL, transform: `rotate(${-6 + tug}deg)`, transformOrigin: `350px ${GY}px` }}><Rocky x={350} size={0.56} mood="worried" pose="hold" look={[1, -0.2]} /></div>
  <Pop at={at("tugged")}><T x={500} y={160} size={84} bg="#ea580c" rotate={-3}>Tug, tug!</T></Pop>
  <Show at={at("tugged") + 30}><Shake at={at("tugged") + 30} dur={20}><T x={960} y={110} size={100} color="#fde047" stroke rotate={3}>Heave-ho!</T></Shake></Show>
</>; };

// 62  Rocky: "Phew! These vines are too tough!"
const S62 = () => { const { at } = useLine(); return <>
  <Grove />
  <Gajra x={GX} mood="worried" look={[-1, 0.4]} face="left" /><Vines x0={880} tight={1} n={9} />
  <Bobo x={600} size={0.62} mood="worried" look={[-1, 0]} face="left" />
  <Rocky x={380} size={0.58} mood="sleepy" pose="shrug" look={[1, 0]} />
  <Pop at={at("phew")}><T x={380} y={200} size={100} color="#bae6fd" stroke rotate={-4}>Phew!</T></Pop>
  <Pop at={at("tough")}><T x={760} y={360} size={86} bg="#166534" rotate={3}>Too tough!</T></Pop>
</>; };

// 63  "Gullu ran on, to the old fig tree."
const S63 = () => { const { at, frame, dur } = useLine(); const x = mix(1900, 700, ease(frame, 0, dur)); return <>
  <VillageFar time="gold" />
  <Gullu x={x} size={0.6} walk mood="excited" look={[-1, 0]} face="left" />
  <Pop at={at("fig")}><T x={420} y={140} size={86} bg="#15803d" rotate={-3}>The old fig tree</T></Pop>
</>; };

// 64  Gullu: "Chutki! Chutki! We need your help!"  (mouse scale: Gullu's big face peeks in)
const S64 = () => { const { at, frame } = useLine(); const p = ease(frame, 0, 20); return <>
  <Village time="gold" />
  <Gullu x={mix(2300, 1700, p)} y={GY + 300} size={1.4} mood="worried" look={[-1, 0.4]} face="left" />
  <Chutki x={900} size={0.44} mood={frame >= at("help") ? "surprised" : "happy"} look={[1, -0.6]} />
  <Pop at={at("chutki")}><T x={700} y={160} size={100} color="#f9a8d4" stroke rotate={-3}>Chutki!</T></Pop>
  <Pop at={at("help")}><T x={1000} y={330} size={86} bg="#dc2626" rotate={3}>We need help!</T></Pop>
</>; };

// 65  "Chutki didn't think twice."
const S65 = () => { const { at, sec } = useLine(); return <>
  <Focus x={900} y={600} to={1.4} tx={960} ty={560}><Village time="gold" />
    <Chutki x={900} size={0.46} mood="excited" pose="point" look={[0.4, -0.3]} jump={sec(0.3)} /></Focus>
  <Pop at={sec(0.1)}><T x={1450} y={220} size={96} color="#fde047" stroke rotate={3}>No time to lose!</T></Pop>
  <Sparkles x={900} y={360} at={at("twice")} spread={220} />
</>; };

// 66  Chutki: "Everyone! Bring your sharpest teeth! Let's go!"
const S66 = () => { const { at, frame } = useLine(); return <>
  <Village time="gold" />
  <Chutki x={600} size={0.48} mood="excited" pose="cheer" look={[1, -0.3]} jump={at("everyone")} />
  {HOUSES.map(([hx], i) => frame >= at("everyone") + i * 8 ? <TinyMouse key={i} i={i} x={hx} y={GY + 20} s={0.9} run={false} c={MOUSE_COLS[i]} /> : null)}
  <Pop at={at("everyone")}><T x={960} y={140} size={100} color="#fde047" stroke rotate={-3}>Everyone!</T></Pop>
  <Pop at={at("teeth")}><T x={1300} y={310} size={84} bg="#7c3aed" rotate={3}>Sharp teeth!</T></Pop>
</>; };

// 67  "Out came the mice. Ten, twenty, a hundred tiny mice!"
const S67 = () => { const { at, frame } = useLine(); const n = frame >= at("hundred") ? 30 : frame >= at("twenty") ? 16 : frame >= at("ten") ? 9 : 4; return <>
  <Village time="gold" />
  <MiceCrowd n={n} x0={560} x1={1800} y={GY + 40} s={0.6} rows={4} />
  <Pop at={at("ten")}><T x={500} y={200} size={100} color="#fde68a" stroke rotate={-4}>Ten!</T></Pop>
  <Pop at={at("twenty")}><T x={960} y={160} size={110} color="#fdba74" stroke rotate={3}>Twenty!</T></Pop>
  <Pop at={at("hundred")}><T x={1450} y={220} size={120} color="#fde047" stroke rotate={-3}>A HUNDRED!</T></Pop>
</>; };

// 68  "They scampered, scurried, and raced to the bamboo grove."
const S68 = () => { const { at, frame, dur } = useLine(); const dx = mix(-900, 900, ease(frame, 0, dur)); return <>
  <VillageFar time="gold" />
  <MiceCrowd n={26} x0={200} x1={1000} y={GY + 30} s={0.4} rows={4} dx={dx} />
  <Pop at={at("scampered")}><T x={420} y={180} size={80} bg="#ea580c" rotate={-3}>Scamper!</T></Pop>
  <Pop at={at("scurried")}><T x={960} y={140} size={80} bg="#db2777" rotate={3}>Scurry!</T></Pop>
  <Pop at={at("raced")}><T x={1500} y={190} size={80} bg="#7c3aed" rotate={-2}>Race!</T></Pop>
</>; };

// 69  Chutki: "Ready, everyone? Nibble!"
const S69 = () => { const { at } = useLine(); return <>
  <Grove />
  <Gajra x={GX} mood="worried" look={[-1, 0.6]} face="left" /><Auntie x={AX} size={0.8} mood="worried" look={[-1, 0.5]} face="left" />
  <Vines x0={880} tight={1} n={9} />
  <MiceCrowd n={14} x0={920} x1={1820} y={GY + 30} s={0.4} rows={2} />
  <Chutki x={760} size={0.24} mood="excited" pose="cheer" look={[1, -0.5]} jump={at("nibble")} />
  <Pop at={at("ready")}><T x={560} y={200} size={84} bg="#7c3aed" rotate={-3}>Ready?</T></Pop>
  <Pop at={at("nibble")}><T x={760} y={380} size={110} color="#fde047" stroke rotate={3}>NIBBLE!</T></Pop>
</>; };

// 70  "Nibble, nibble, nibble! Snip! One vine broke."
const S70 = () => { const { at, frame } = useLine(); const c = frame >= at("snip") ? 1 / 13 : 0; return <>
  <Grove />
  <Gajra x={GX} mood={c ? "surprised" : "worried"} look={[-1, 0.6]} face="left" /><Auntie x={AX} size={0.8} mood="worried" look={[-1, 0.5]} face="left" />
  <Vines x0={880} tight={1} n={9} cut={c} />
  <MiceCrowd n={14} x0={920} x1={1820} y={GY + 30} s={0.4} rows={2} />
  <Show at={at("nibble")}><T x={500} y={200} size={84} color="#fde68a" stroke rotate={-4}>Nibble, nibble...</T></Show>
  <Show at={at("snip")}><Shake at={at("snip")} dur={12}><T x={1050} y={150} size={120} color="#fde047" stroke rotate={4}>SNIP!</T></Shake></Show>
</>; };

// 71  "Nibble, nibble! Snap! Then another, and another!"
const S71 = () => { const { at, frame, dur } = useLine(); const c = frame < at("snap") ? 1 / 13 : mix(2 / 13, 0.75, ease(frame, at("snap"), dur - at("snap"))); return <>
  <Grove />
  <Gajra x={GX} mood="excited" look={[-1, 0.6]} face="left" /><Auntie x={AX} size={0.8} mood="happy" look={[-1, 0.5]} face="left" />
  <Vines x0={880} tight={1} n={9} cut={c} />
  <MiceCrowd n={14} x0={920} x1={1820} y={GY + 30} s={0.4} rows={2} />
  <Show at={at("snap")}><Shake at={at("snap")} dur={12}><T x={560} y={160} size={120} color="#fde047" stroke rotate={-4}>SNAP!</T></Shake></Show>
  <Pop at={at("another")}><T x={560} y={330} size={80} bg="#16a34a" rotate={3}>Another...</T></Pop>
  <Pop at={at("another", 2)}><T x={560} y={470} size={80} bg="#0d9488" rotate={-3}>...and another!</T></Pop>
</>; };

// 72  Bobo: "Wow! Go, little mice, go!"
const S72 = () => { const { at } = useLine(); return <>
  <Grove />
  <Vines x0={880} tight={1} n={9} cut={0.8} />
  <Gajra x={GX} mood="happy" look={[-1, 0.6]} face="left" />
  <MiceCrowd n={10} x0={1000} x1={1800} y={GY + 30} s={0.4} rows={2} />
  <Bobo x={300} size={0.6} mood="excited" pose="cheer" look={[1, -0.2]} jump={at("go")} />
  <Pip x={500} size={0.52} mood="excited" pose="cheer" look={[1, -0.2]} jump={at("go", 2)} />
  <Rocky x={680} size={0.54} mood="excited" pose="cheer" look={[1, -0.2]} jump={at("mice")} />
  <Pop at={at("wow")}><T x={480} y={160} size={110} color="#fde047" stroke rotate={-4}>Wow!</T></Pop>
  <Pop at={at("go")}><T x={960} y={330} size={86} bg="#db2777" rotate={3}>Go, little mice!</T></Pop>
</>; };

// 73  "One by one, the elephants stepped free."
const S73 = () => { const { at, frame } = useLine(); const a = ease(frame, at("stepped"), 30); return <>
  <Grove />
  <Vines x0={880} n={9} cut={1} />
  <div style={{ ...FULL, transform: `translateX(${-a * 260}px)` }}><Gajra x={GX} mood="excited" look={[-0.5, -0.2]} face="left" walk={a > 0 && a < 1} /></div>
  <div style={{ ...FULL, transform: `translateX(${-ease(frame, at("stepped") + 30, 30) * 200}px)` }}><Auntie x={AX} size={0.8} mood="excited" look={[-0.5, 0]} face="left" /></div>
  <Pop at={at("one")}><T x={520} y={200} size={90} bg="#16a34a" rotate={-3}>One by one...</T></Pop>
  <Pop at={at("free")}><T x={520} y={380} size={120} color="#fde047" stroke rotate={3}>FREE!</T></Pop>
  <Sparkles x={GX - 260} y={400} at={at("free")} spread={320} />
</>; };

// 74  "Grandma Gajra lifted her trunk and trumpeted with joy."
const S74 = () => { const { at, frame } = useLine(); const tr = at("trumpeted"); return <>
  <Grove />
  <Gajra x={1000} size={1.0} mood="excited" look={[0, -0.6]} talk={frame >= tr && frame < tr + 50} jump={tr} />
  {frame >= tr && <Waves x={1000} y={420} color="#fde68a" size={600} />}
  <Pop at={at("trunk")}><T x={420} y={200} size={80} bg="#7c3aed" rotate={-3}>Trunk up!</T></Pop>
  <Show at={tr}><Shake at={tr} dur={20}><T x={1550} y={180} size={130} color="#fde047" stroke rotate={4}>PAWOO!</T></Shake></Show>
  <Sparkles x={1000} y={300} at={at("joy")} spread={360} count={10} />
</>; };

// 75  Gajra: "Thank you, Chutki! You saved us!"
const S75 = () => { const { at } = useLine(); return <>
  <Grove />
  <Bend x={1200} bend={0.8}><Gajra x={1200} mood="happy" look={[-1, 0.6]} face="left" /></Bend>
  <Chutki x={760} size={0.28} mood="excited" pose="cheer" look={[1, -0.5]} />
  <MiceCrowd n={8} x0={300} x1={700} y={GY + 30} s={0.4} rows={2} />
  <Pop at={at("thank")}><T x={960} y={140} size={96} color="#fde047" stroke rotate={-3}>Thank you, Chutki!</T></Pop>
  <Pop at={at("saved")}><T x={600} y={360} size={86} bg="#db2777" rotate={3}>You saved us!</T></Pop>
  <Hearts x={900} y={500} at={at("saved")} count={6} />
</>; };

// 76  Gullu: "I was wrong. Tiny friends can be a big help!"
const S76 = () => { const { at } = useLine(); return <>
  <Grove />
  <Gullu x={900} size={0.64} mood="excited" pose="cheer" look={[-0.6, 0.3]} face="left" jump={at("big")} />
  <Chutki x={560} size={0.28} mood="happy" look={[1, -0.6]} />
  <Pop at={at("wrong")}><T x={1450} y={170} size={80} bg="#64748b" rotate={3}>I was wrong!</T></Pop>
  <Pop at={at("tiny")}><T x={560} y={330} size={84} color="#f9a8d4" stroke rotate={-3}>Tiny friends...</T></Pop>
  <Pop at={at("big")}><T x={1400} y={380} size={100} color="#fde047" stroke rotate={3}>...BIG help!</T></Pop>
</>; };

// 77  Chutki: "Friends help friends. Big or small!"
const S77 = () => { const { at } = useLine(); return <>
  <Grove />
  <Gajra x={1450} size={0.9} mood="happy" look={[-1, 0.4]} face="left" />
  <Gullu x={1000} size={0.6} mood="happy" look={[-1, 0.4]} face="left" />
  <Chutki x={600} size={0.3} mood="excited" pose="cheer" look={[1, -0.5]} jump={at("small")} />
  <Pop at={at("friends")}><T x={760} y={160} size={90} bg="#db2777" rotate={-3}>Friends help friends!</T></Pop>
  <Pop at={at("small")}><T x={760} y={340} size={90} color="#fde047" stroke rotate={3}>Big or small!</T></Pop>
  <Hearts x={800} y={480} at={at("help")} count={5} />
</>; };

// 78  "That evening, the elephants came to the village, stepping very carefully."
const S78 = () => { const { at, frame, dur } = useLine(); const dx = mix(500, 0, ease(frame, 0, dur)); const tip = Math.abs(Math.sin(frame / 12)) * -12; return <>
  <VillageFar time="dusk" />
  <div style={{ ...FULL, transform: `translate(${dx}px, ${tip}px)` }}><Gajra x={1150} size={0.92} mood="happy" look={[-0.6, 0.6]} face="left" /><Gullu x={1600} size={0.56} mood="happy" look={[-0.6, 0.6]} face="left" /></div>
  <Pop at={at("evening")}><T x={700} y={140} size={86} bg="#5b21b6" rotate={-3}>That evening...</T></Pop>
  <Pop at={at("carefully")}><T x={700} y={300} size={86} color="#fde68a" stroke rotate={3}>Tiptoe, tiptoe!</T></Pop>
</>; };

// 79  "They lifted heavy logs and big leaves with their trunks."
const Log: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><rect x={-160} y={-26} width={320} height={52} rx={24} fill="#a16207" stroke="#713f12" strokeWidth={6} /><ellipse cx={160} cy={0} rx={18} ry={26} fill="#fcd34d" stroke="#713f12" strokeWidth={5} /><path d="M-120 -8 H60 M-80 10 H100" stroke="#713f12" strokeWidth={4} opacity={0.6} /></g>
  </svg>
);
const S79 = () => { const { at, frame } = useLine(); const l = ease(frame, at("lifted"), 24), v = ease(frame, at("leaves"), 24); return <>
  <VillageFar time="dusk" />
  <Gajra x={1000} size={0.92} mood="happy" look={[0, 0.3]} />
  <Log x={1000} y={mix(GY + 10, GY - 260, l)} s={0.9} rot={-4} />
  <Gullu x={1500} size={0.6} mood="excited" look={[0, -0.3]} />
  <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path transform={`translate(1500 ${mix(GY, GY - 200, v)})`} d="M0 0 Q90 -90 180 0 Q90 60 0 0 Z" fill="#22c55e" stroke="#14532d" strokeWidth={5} /></svg>
  <Pop at={at("heavy")}><T x={500} y={200} size={84} bg="#92400e" rotate={-3}>Heavy logs!</T></Pop>
  <Pop at={at("leaves")}><T x={1500} y={130} size={80} bg="#16a34a" rotate={3}>Big leaves!</T></Pop>
</>; };

// 80  "Together, they built the strongest little village ever."
const S80 = () => { const { at } = useLine(); return <>
  <Village time="dusk" strong />
  <Chutki x={900} size={0.44} mood="excited" pose="cheer" look={[0.4, -0.3]} jump={at("strongest")} /><Tinku x={1200} size={0.42} mood="excited" pose="cheer" look={[-0.4, -0.3]} face="left" jump={at("village")} />
  <Pop at={at("together")}><T x={900} y={140} size={90} bg="#7c3aed" rotate={-3}>Together!</T></Pop>
  <Pop at={at("strongest")}><T x={1350} y={300} size={96} color="#fde047" stroke rotate={3}>The strongest!</T></Pop>
  <Sparkles x={1200} y={520} at={at("village")} spread={460} count={10} color="#fef08a" />
</>; };

// 81  "Gullu gave Chutki a gentle ride on his head."
const S81 = () => { const { at, frame, dur } = useLine(); const x = mix(1300, 900, ease(frame, 0, dur)); const up = ease(frame, at("ride"), 20); return <>
  <VillageFar time="dusk" />
  <Gullu x={x} size={0.66} walk mood="happy" look={[0, -0.6]} face="left" />
  <Chutki x={mix(x - 300, x, up)} y={mix(GY, headTop(GY, 0.66) + 12, up)} size={0.2} mood="excited" pose="cheer" look={[0, -0.4]} />
  <Pop at={at("gentle")}><T x={1450} y={150} size={84} bg="#db2777" rotate={3}>A gentle ride!</T></Pop>
  <Hearts x={x} y={300} at={at("head")} count={4} />
</>; };

// 82  Chutki: "Wheee! The world looks so big from up here!"
const S82 = () => { const { at } = useLine(); return <>
  <Focus x={960} y={500} to={1.25} tx={960} ty={560}><VillageFar time="dusk" />
    <Gullu x={960} size={0.66} mood="excited" look={[0, -0.6]} />
    <Chutki x={960} y={headTop(GY, 0.66) + 12} size={0.2} mood="excited" pose="cheer" look={[0.6, -0.3]} jump={at("wheee")} /></Focus>
  <Pop at={at("wheee")}><T x={500} y={170} size={120} color="#fde047" stroke rotate={-4}>Wheee!</T></Pop>
  <Pop at={at("big")}><T x={1450} y={250} size={84} bg="#7c3aed" rotate={3}>So big from up here!</T></Pop>
</>; };

// 83  "And the fireflies came out to twinkle, just for them."
const S83 = () => { const { at, frame } = useLine(); return <>
  <VillageFar time="dusk" />
  <Gajra x={1450} size={0.9} mood="happy" look={[-0.4, -0.6]} face="left" />
  <Gullu x={960} size={0.62} mood="happy" look={[0.3, -0.6]} />
  <Chutki x={960} y={headTop(GY, 0.62) + 12} size={0.19} mood="excited" look={[0.4, -0.6]} />
  {frame >= at("fireflies") && <Fireflies n={30} y0={120} y1={700} seed={21} />}
  <Pop at={at("fireflies")}><T x={520} y={150} size={90} color="#fef08a" stroke rotate={-3}>Fireflies!</T></Pop>
  <Pop at={at("twinkle")}><T x={520} y={310} size={76} bg="#5b21b6" rotate={3}>Twinkle, twinkle</T></Pop>
</>; };

// 84  Bobo: "Nobody is too small to help. And kindness always comes back!"
const S84 = () => { const { at } = useLine(); return <>
  <VillageFar time="dusk" />
  <Bobo x={380} size={0.82} mood="excited" pose="cheer" look={[0.6, -0.2]} jump={at("help")} />
  <Gullu x={1680} size={0.56} mood="happy" look={[-1, 0]} face="left" /><Chutki x={1680} y={headTop(GY, 0.56) + 10} size={0.17} mood="happy" pose="wave" look={[-1, 0]} face="left" />
  <T x={1060} y={180} size={90} bg="#db2777" rotate={-2} at={at("nobody")}>Nobody is too small</T>
  <Pop at={at("help")}><T x={1060} y={340} size={110} color="#fde047" stroke rotate={2}>to HELP!</T></Pop>
  <Pop at={at("kindness")}><T x={1060} y={510} size={80} bg="#16a34a" rotate={-2}>Kindness comes back!</T></Pop>
  <Hearts x={1060} y={600} at={at("back")} count={6} />
</>; };

// 85  Bobo: "Little explorers, how can YOU be a big help today?"
const S85 = () => { const { at } = useLine(); return <>
  <Lake rock={false} />
  <Bobo x={480} size={0.82} mood="happy" pose="point" look={[0.6, -0.3]} />
  <Thought x={1300} y={300} w={560} h={360} at={at("help")} tail={[700, 380]}>
    <div style={{ ...FULL, background: SKY.day }} /><Icon name="heart" x={280} y={180} size={180} color="#f43f5e" />
  </Thought>
  <Pop at={at("you")}><T x={1300} y={600} size={86} bg="#7c3aed" rotate={-2}>How can YOU help?</T></Pop>
  <Pop at={at("today")}><T x={1300} y={740} size={76} bg="#16a34a" rotate={2}>Today!</T></Pop>
</>; };

// 86  Bobo: "Bye-bye, little explorers! See you in the next story!"
const S86 = () => { const { at, sec } = useLine(); return <>
  <Lake rock={false} />
  <Gajra x={1600} size={0.85} mood="happy" look={[-1, 0]} face="left" />
  <Gullu x={1250} size={0.54} mood="happy" pose="wave" look={[-1, 0]} face="left" /><Chutki x={1250} y={headTop(GY, 0.54) + 10} size={0.17} mood="happy" pose="wave" look={[-1, 0]} face="left" />
  <Bobo x={480} size={0.82} mood="excited" pose="wave" look={[0.3, 0.2]} jump={at("bye-bye")} />
  <TitleSign x={900} y={260} scale={0.72} at={sec(0.05)} />
  <Pop at={at("next")}><T x={900} y={600} size={76} bg="#2563eb" rotate={2}>See you next time!</T></Pop>
  <Hearts x={900} y={500} at={at("story")} count={5} />
</>; };

/* ============================== thumbnail art (no text) ============================== */
// Grandma Gajra BIG and worried, tangled in vines on the right; tiny Chutki bravely cheering in front of her, the mice arriving.
// The title sits LEFT.
const ThumbArt: React.FC = () => <>
  <Grove front={false} />
  <div style={{ position: "absolute", left: 1330 - 460, top: 60, width: 920, height: 920, borderRadius: "50%", background: "radial-gradient(circle, rgba(254,243,199,0.85) 0%, rgba(254,243,199,0) 70%)" }} />
  <Character id="gajra" x={1420} y={1120} size={1.4} mood="worried" look={[-0.8, 0.7]} face="left" />
  <Vines x0={980} x1={1960} y0={620} y1={960} tight={0.8} n={6} seed={3} />
  <Character id="chutki" x={1000} y={1060} size={0.46} mood="excited" pose="cheer" look={[1, -0.8]} />
  <Sparkles x={1000} y={640} spread={160} count={6} />
</>;

export default episode({
  id: "x09",
  timing,
  world: "story",
  wide: true,
  accent: "#f9a8d4",
  flags: {},
  thumb: { art: ThumbArt, title: "Too small to help?", sub: "A mouse meets a GIANT!", side: "left", color: "#fde047" },
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27, S28, S29, S30, S31, S32, S33, S34, S35, S36, S37, S38, S39, S40, S41, S42, S43, S44, S45, S46, S47, S48, S49, S50, S51, S52, S53, S54, S55, S56, S57, S58, S59, S60, S61, S62, S63, S64, S65, S66, S67, S68, S69, S70, S71, S72, S73, S74, S75, S76, S77, S78, S79, S80, S81, S82, S83, S84, S85, S86],
});
