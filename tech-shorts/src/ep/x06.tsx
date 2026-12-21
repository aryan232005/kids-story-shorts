// x06: Bobo the Story Explorer, Episode 6: "Kachu the Chatty Turtle | Panchatantra Full Story"  (16:9 long video, daily run 2026-12-21)
// PANCHATANTRA SERIES #1, retelling "The Talkative Tortoise" (the tortoise and the two geese), kid-safe.
// A hot, dry summer: chatty little turtle Kachu's pond by the old willow shrinks to a puddle. His goose friends Hansa and
// Neela know Lily Lake, far over the hills. Kachu tries walking (still next to his pond!) and flapping (not one bit up),
// then has the idea: the geese hold a stick in their beaks, he holds the middle with his mouth. "Keep your mouth closed,
// all the way!" "Easy-peasy!" At pink-and-gold sunrise they fly just above the treetops; down in the meadow Pip and Rocky
// cheer "Who thought of that?" and Kachu just HAS to say "It was my ideeeaaa!" ... and plops, unhurt, into a soft haystack.
// He says sorry, tries again, holds on quietly (only smiling), and at Lily Lake wise old Tula welcomes him: NOW he can talk!
// Original ending softened: nobody is hurt and nobody laughs at him (the friends giggle WITH him).
// Places (new): the willow pond on a hot dry afternoon (shrinking, cracked mud), the sky at SUNRISE, the morning meadow
// with a haystack, and Lily Lake. Frame 1920x1080, feet on GY = 800, captions y 846-1046. Props for the Short (e22) are exported.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import timing from "../timing/x06.json";
import { episode, useLine, Character, Icon, Txt, Sparkles, Hearts, Move, Shake, Show, Pop, Mark, ease } from "../kit";
import type { Mood, Pose } from "../kit";
import { TitleSign, Cal } from "./x01";
import { vp } from "./x04";
import { Thought } from "./x05";

const T: React.FC<React.ComponentProps<typeof Txt>> = (p) => <Txt maxWidth={1760} {...p} />;
const FULL: React.CSSProperties = { position: "absolute", inset: 0 };
const W = 1920, GY = 800;
const rnd = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export type P = [number, number];

export type Who = Partial<{ x: number; y: number; size: number; mood: Mood; pose: Pose; look: P; face: "left" | "right"; holding: string; walk: boolean; jump: number; at: number; out: number; arms: [number, number]; earTilt: number; talk: boolean }>;
const KX = 820, HX = 1260, NX = 1540;
const Kachu: React.FC<Who> = (p) => <Character id="kachu" x={KX} y={GY} size={0.66} {...p} />;
const Hansa: React.FC<Who> = (p) => <Character id="hansa" x={HX} y={GY} size={0.66} face="left" look={[-1, 0]} {...p} />;
const Neela: React.FC<Who> = (p) => <Character id="neela" x={NX} y={GY} size={0.66} face="left" look={[-1, 0]} {...p} />;
const Bobo: React.FC<Who> = (p) => <Character id="bobo" x={600} y={GY} size={0.72} {...p} />;
const Pip: React.FC<Who> = (p) => <Character id="pip" x={860} y={GY} size={0.66} {...p} />;
const Rocky: React.FC<Who> = (p) => <Character id="rocky" x={1100} y={GY} size={0.68} {...p} />;

/** Close-up that brings (x, y) toward (tx, ty) at scale `to`, never showing past the frame edges. */
const Focus: React.FC<{ x: number; y: number; to: number; tx?: number; ty?: number; at?: number; dur?: number; children: React.ReactNode }> = ({ x, y, to, tx = 960, ty = 470, at = 0, dur = 1, children }) => {
  const f = useCurrentFrame(); const e = ease(f, at, dur); const s = 1 + (to - 1) * e;
  const cl = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
  const dx = cl(x + (tx - x) * e, W - (W - x) * s, x * s), dy = cl(y + (ty - y) * e, 1080 - (1080 - y) * s, y * s);
  return <AbsoluteFill style={{ transform: `translate(${dx - x}px, ${dy - y}px) scale(${s})`, transformOrigin: `${x}px ${y}px` }}>{children}</AbsoluteFill>;
};

/* ============================== exported props (also used in e22) ============================== */

/** The long, strong stick (from (x1,y1) to (x2,y2)), with a knot and a little leaf. */
export const Stick: React.FC<{ x1: number; y1: number; x2: number; y2: number; w?: number }> = ({ x1, y1, x2, y2, w = 18 }) => {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  return <svg width={4000} height={4000} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#5b3a1e" strokeWidth={w + 8} strokeLinecap="round" />
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#a16207" strokeWidth={w} strokeLinecap="round" />
    <line x1={x1 + (x2 - x1) * 0.1} y1={y1 + (y2 - y1) * 0.1 - w * 0.18} x2={x1 + (x2 - x1) * 0.9} y2={y1 + (y2 - y1) * 0.9 - w * 0.18} stroke="#ca8a04" strokeWidth={w * 0.25} strokeLinecap="round" />
    <circle cx={x1 + (x2 - x1) * 0.28} cy={y1 + (y2 - y1) * 0.28} r={w * 0.3} fill="#713f12" />
    <path d={`M${mx + (x2 - mx) * 0.55} ${my + (y2 - my) * 0.55 - w * 0.4} q${w * 0.6} ${-w * 1.6} ${w * 2} ${-w * 1.4} q${-w * 0.4} ${w * 1.2} ${-w * 2} ${w * 1.4} Z`} fill="#4ade80" stroke="#15803d" strokeWidth={3} />
  </svg>;
};

/** A goose flying (side view, facing right), drawn around its BEAK TIP (bx, by), neck bent down to hold the stick. */
export const FlyGoose: React.FC<{ id: "hansa" | "neela"; bx: number; by: number; s?: number; flap?: number; phase?: number; look?: number }> = ({ id, bx, by, s = 1, flap = 1, phase = 0, look = 0 }) => {
  const f = useCurrentFrame();
  const c = id === "hansa" ? "#f8fafc" : "#cbd5e1", d = id === "hansa" ? "#94a3b8" : "#64748b";
  const a = Math.sin(f / 5 + phase) * 34 * flap;
  return <svg width={300 * s} height={240 * s} viewBox="-230 -190 300 240" style={{ position: "absolute", left: bx - 230 * s, top: by - 190 * s, overflow: "visible" }}>
    <g transform={`rotate(${-a * 0.8} -86 -98)`}><path d="M-86 -98 Q-120 -170 -190 -168 Q-150 -128 -110 -92 Z" fill={d} opacity={0.75} /></g>
    <path d="M-140 -86 L-198 -104 L-182 -84 L-204 -70 L-146 -66 Z" fill={c} stroke={d} strokeWidth={4} strokeLinejoin="round" />
    <ellipse cx={-92} cy={-80} rx={66} ry={32} fill={c} stroke={d} strokeWidth={4} transform="rotate(-6 -92 -80)" />
    <path d="M-110 -60 q12 6 24 0 M-80 -58 q12 6 24 0" stroke={d} strokeWidth={3} fill="none" strokeLinecap="round" />
    <ellipse cx={-104} cy={-50} rx={14} ry={7} fill="#f97316" stroke="#c2410c" strokeWidth={3} />
    <path d="M-40 -92 Q-6 -98 -6 -52" stroke={d} strokeWidth={32} fill="none" strokeLinecap="round" />
    <path d="M-40 -92 Q-6 -98 -6 -52" stroke={c} strokeWidth={24} fill="none" strokeLinecap="round" />
    {id === "neela" && <path d="M-22 -90 Q-8 -88 -4 -76" stroke="#60a5fa" strokeWidth={14} fill="none" strokeLinecap="round" />}
    <circle cx={-6} cy={-38} r={21} fill={c} stroke={d} strokeWidth={4} />
    <path d="M-18 -24 Q-6 -30 8 -24 L1 0 Z" fill="#fb923c" stroke="#9a3412" strokeWidth={3} strokeLinejoin="round" />
    <circle cx={1 + look * 2} cy={-42} r={5} fill="#1e293b" /><circle cx={3 + look * 2} cy={-44} r={1.8} fill="white" />
    <circle cx={-14} cy={-32} r={5} fill="#fb7185" opacity={0.4} />
    <g transform={`rotate(${a} -80 -100)`}><path d="M-80 -100 Q-110 -186 -186 -186 Q-160 -150 -150 -122 Q-120 -98 -96 -84 Z" fill={c} stroke={d} strokeWidth={4} strokeLinejoin="round" />
      <path d="M-150 -150 l10 18 M-128 -158 l8 22 M-108 -150 l6 20" stroke={d} strokeWidth={3} strokeLinecap="round" /></g>
  </svg>;
};

/** The flying team: stick centred at (x, y) (half length = 300*s), a goose holding each end, Kachu hanging from the middle.
 *  kachu = extra props for Kachu (mood etc.), noKachu = he isn't on it, kdrop = px he has dropped below the stick. */
export const Flyers: React.FC<{ x: number; y: number; s?: number; kachu?: Who; noKachu?: boolean; kdrop?: number; krot?: number; flap?: number; bob?: boolean }> = ({ x, y, s = 1, kachu = {}, noKachu, kdrop = 0, krot = 0, flap = 1, bob = true }) => {
  const f = useCurrentFrame(); const yy = y + (bob ? Math.sin(f / 18) * 10 * s : 0);
  const half = 300 * s, ks = 0.5 * s;
  return <>
    <FlyGoose id="neela" bx={x - half + 10 * s} by={yy} s={0.9 * s} flap={flap} />
    <FlyGoose id="hansa" bx={x + half} by={yy - 6 * s} s={0.9 * s} flap={flap} phase={1.3} />
    {!noKachu && <div style={{ ...FULL, transform: `rotate(${krot}deg)`, transformOrigin: `${x}px ${yy + kdrop}px` }}>
      <Character id="kachu" x={x} y={yy + 349 * ks + kdrop} size={ks} pose="open" arms={[60, 60]} mood="happy" look={[0, 0.3]} {...kachu} />
    </div>}
    <Stick x1={x - half} y1={yy} x2={x + half} y2={yy - 6 * s} w={16 * s} />
  </>;
};

/** A soft golden haystack. (x, y) = bottom centre. puff = local frame it bounces (Kachu lands). */
export const Hay: React.FC<{ x: number; y: number; s?: number; puff?: number }> = ({ x, y, s = 1, puff }) => {
  const f = useCurrentFrame();
  const b = puff !== undefined && f >= puff && f < puff + 30 ? Math.sin(((f - puff) / 30) * Math.PI) : 0;
  return <>
    <svg width={520 * s} height={360 * s} viewBox="-260 -340 520 360" style={{ position: "absolute", left: x - 260 * s, top: y - 340 * s, overflow: "visible" }}>
      <g transform={`scale(${1 + b * 0.08} ${1 - b * 0.14})`}>
        <path d="M-240 10 Q-250 -150 -150 -250 Q-40 -340 70 -300 Q210 -250 240 -100 Q256 -20 240 10 Z" fill="#facc15" stroke="#a16207" strokeWidth={8} strokeLinejoin="round" />
        {Array.from({ length: 26 }, (_, i) => { const px = -200 + rnd(i + 3) * 400, py = -250 + rnd(i + 9) * 240; return <path key={i} d={`M${px} ${py} q${10 - rnd(i) * 20} ${-24} ${-6 + rnd(i + 1) * 12} ${-46}`} stroke={i % 2 ? "#ca8a04" : "#fde047"} strokeWidth={6} fill="none" strokeLinecap="round" />; })}
        <path d="M-236 0 Q0 30 236 0" stroke="#a16207" strokeWidth={8} fill="none" />
      </g>
    </svg>
    {puff !== undefined && f >= puff && f < puff + 50 && Array.from({ length: 10 }, (_, i) => {
      const t = (f - puff) / 50, a = (i / 10) * Math.PI - Math.PI, r = 120 + t * 260 * s;
      return <div key={i} style={{ position: "absolute", left: x + Math.cos(a) * r, top: y - 260 * s + Math.sin(a) * r * 0.7 + t * t * 160, width: 46 * s, height: 8 * s, borderRadius: 4, background: i % 2 ? "#facc15" : "#ca8a04", transform: `rotate(${i * 37 + t * 200}deg)`, opacity: 1 - t }} />;
    })}
  </>;
};

/** A little dragonfly (wings flutter). */
export const Dragonfly: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#22d3ee" }) => {
  const f = useCurrentFrame(); const w = 0.6 + 0.4 * Math.abs(Math.sin(f / 2.2 + x));
  return <svg width={140 * s} height={100 * s} viewBox="-70 -50 140 100" style={{ position: "absolute", left: x - 70 * s, top: y - 50 * s + Math.sin(f / 14 + x) * 10, overflow: "visible" }}>
    <ellipse cx={-14} cy={-20} rx={30} ry={10 * w} fill="#e0f2fe" opacity={0.8} stroke="#7dd3fc" strokeWidth={2} transform="rotate(-20 -14 -20)" />
    <ellipse cx={14} cy={-20} rx={30} ry={10 * w} fill="#e0f2fe" opacity={0.8} stroke="#7dd3fc" strokeWidth={2} transform="rotate(20 14 -20)" />
    <rect x={-5} y={-30} width={10} height={70} rx={5} fill={c} stroke="#0e7490" strokeWidth={2} />
    <circle cx={0} cy={-32} r={9} fill={c} stroke="#0e7490" strokeWidth={2} /><circle cx={-3} cy={-34} r={2.5} fill="#1e293b" /><circle cx={4} cy={-34} r={2.5} fill="#1e293b" />
  </svg>;
};

/** A lily pad (with an optional pink flower). */
export const LilyPad: React.FC<{ x: number; y: number; s?: number; flower?: boolean }> = ({ x, y, s = 1, flower }) => (
  <svg width={180 * s} height={90 * s} viewBox="-90 -60 180 90" style={{ position: "absolute", left: x - 90 * s, top: y - 60 * s, overflow: "visible" }}>
    <path d="M0 0 L60 -14 A64 26 0 1 1 30 -24 Z" fill="#22c55e" stroke="#15803d" strokeWidth={4} transform="translate(0 6)" />
    {flower && <g transform="translate(-6 -18)">{[-30, -10, 10, 30].map((r) => <ellipse key={r} cx={0} cy={-14} rx={9} ry={20} fill="#f9a8d4" stroke="#db2777" strokeWidth={2} transform={`rotate(${r})`} />)}<circle cx={0} cy={-6} r={7} fill="#fde047" /></g>}
  </svg>
);

/** Heat shimmer wavy lines. */
const Heat: React.FC<{ x: number; y: number; n?: number }> = ({ x, y, n = 3 }) => {
  const f = useCurrentFrame();
  return <svg width={W} height={1080} style={{ ...FULL, overflow: "visible" }}>{Array.from({ length: n }, (_, i) => { const yy = y - ((f * 1.2 + i * 40) % 120); return <path key={i} d={`M${x + i * 70 - 70} ${yy} q15 -20 0 -40 q-15 -20 0 -40`} stroke="#fb923c" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.55 * (1 - ((f * 1.2 + i * 40) % 120) / 120)} />; })}</svg>;
};

/** Hot summer sun with turning rays. */
const HotSun: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 110 }) => {
  const f = useCurrentFrame(); const pulse = 1 + Math.sin(f / 12) * 0.04;
  return <svg width={r * 4} height={r * 4} viewBox="-200 -200 400 400" style={{ position: "absolute", left: x - r * 2, top: y - r * 2, overflow: "visible" }}>
    <circle r={150 * pulse} fill="#fde68a" opacity={0.45} />
    <g transform={`rotate(${f * 0.4})`}>{Array.from({ length: 12 }, (_, i) => <path key={i} d="M-14 -120 L0 -175 L14 -120 Z" fill="#fb923c" transform={`rotate(${i * 30})`} />)}</g>
    <circle r={100} fill="#facc15" stroke="#f97316" strokeWidth={8} />
    <circle cx={-34} cy={-20} r={9} fill="#9a3412" /><circle cx={34} cy={-20} r={9} fill="#9a3412" />
    <path d="M-36 22 Q0 52 36 22" stroke="#9a3412" strokeWidth={8} fill="none" strokeLinecap="round" />
  </svg>;
};

/** A soft fluffy cloud. */
const Puff: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "white" }) => (
  <svg width={300 * s} height={130 * s} viewBox="0 0 300 130" style={{ position: "absolute", left: x - 150 * s, top: y - 65 * s, overflow: "visible" }}>
    <path d="M40 118 A44 44 0 0 1 56 40 A62 62 0 0 1 170 26 A52 52 0 0 1 258 62 A32 32 0 0 1 256 118 Z" fill={c} opacity={0.95} />
  </svg>
);

/* ============================== the places ============================== */

type Tm = "hot" | "dawn" | "morning";
const SKY: Record<Tm, string> = {
  hot: "linear-gradient(180deg, #7dd3fc 0%, #bae6fd 50%, #fef3c7 100%)",
  dawn: "linear-gradient(180deg, #8b5cf6 0%, #f472b6 38%, #fb923c 72%, #fde68a 100%)",
  morning: "linear-gradient(180deg, #60a5fa 0%, #93c5fd 50%, #fef9c3 100%)",
};
/** A rising sun near the horizon (pink-gold). up 0..1. */
const DawnSun: React.FC<{ x: number; up?: number }> = ({ x, up = 1 }) => {
  const y = 700 - up * 290;
  return <>
    <div style={{ position: "absolute", left: x - 330, top: y - 330, width: 660, height: 660, borderRadius: "50%", background: "radial-gradient(circle, rgba(254,240,138,0.75) 0%, rgba(253,186,116,0.3) 40%, rgba(253,186,116,0) 70%)" }} />
    <div style={{ position: "absolute", left: x - 110, top: y - 110, width: 220, height: 220, borderRadius: "50%", background: "radial-gradient(circle, #fffbeb 0%, #fde047 60%, #fb923c 100%)" }} />
  </>;
};

const WIL = 330; // the willow's x
/** The old willow (drooping strands that sway). */
const Willow: React.FC<{ x?: number; dry?: boolean }> = ({ x = WIL, dry }) => {
  const f = useCurrentFrame();
  const leaf = dry ? "#84cc16" : "#22c55e", leaf2 = dry ? "#65a30d" : "#16a34a";
  return <svg width={W} height={1080} style={{ ...FULL, overflow: "visible" }}>
    <path d={`M${x - 70} ${GY + 6} Q${x - 30} 600 ${x - 60} 380 L${x + 50} 380 Q${x + 40} 600 ${x + 80} ${GY + 6} Z`} fill="#6b4423" stroke="#3b2412" strokeWidth={7} />
    <path d={`M${x - 10} 680 q14 -50 -4 -110`} stroke="#3b2412" strokeWidth={6} fill="none" />
    {[[-160, 250, 190], [0, 190, 220], [160, 250, 190], [-60, 300, 170], [90, 310, 170]].map(([dx, cy, r], i) => <circle key={i} cx={x + dx} cy={cy} r={r} fill={i % 2 ? leaf2 : leaf} />)}
    {Array.from({ length: 22 }, (_, i) => { const sx = x - 320 + i * 30, sy = 230 + rnd(i) * 80, len = 240 + rnd(i + 4) * 160, sw = Math.sin(f / 30 + i * 0.6) * 16;
      return <path key={i} d={`M${sx} ${sy} q${sw} ${len * 0.5} ${sw * 1.6} ${len}`} stroke={i % 2 ? leaf2 : leaf} strokeWidth={14} fill="none" strokeLinecap="round" />; })}
  </svg>;
};

const PC: P = [1100, 700];
/** The little pond by the old willow. water 1 = full, 0.25 = a puddle; cracked mud shows as it shrinks. stick = a stick lies under the willow. */
const PondPlace: React.FC<{ water?: number; time?: Tm; sunUp?: number; stick?: boolean; heat?: boolean; noSun?: boolean }> = ({ water = 1, time = "hot", sunUp = 1, stick, heat, noSun }) => {
  const f = useCurrentFrame(); const dry = time === "hot";
  const rx = 560 * (0.3 + 0.7 * water), ry = 86 * (0.4 + 0.6 * water);
  return <AbsoluteFill>
    <div style={{ ...FULL, background: SKY[time] }} />
    {!noSun && (time === "hot" ? <HotSun x={1700} y={170} /> : <DawnSun x={1560} up={sunUp} />)}
    {time !== "hot" && <><Puff x={500} y={150} s={0.9} c="#fce7f3" /><Puff x={1150} y={110} s={0.7} c="#fde68a" /></>}
    {time === "hot" && <Puff x={760} y={130} s={0.6} />}
    <svg width={W} height={1080} style={FULL}>
      <path d="M-50 620 Q400 520 900 600 Q1400 520 1970 610 V1080 H-50 Z" fill={dry ? "#a3c45a" : "#4d9a5a"} />
      <path d="M-50 650 Q960 610 1970 650 V1080 H-50 Z" fill={dry ? "#bfd66a" : "#5fb760"} />
      {/* cracked mud where the water used to be */}
      <ellipse cx={PC[0]} cy={PC[1]} rx={590} ry={98} fill="#c69c6d" stroke="#8b5e34" strokeWidth={6} />
      {water < 0.99 && Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2, r1 = 0.62, cx = PC[0] + Math.cos(a) * 560 * r1, cy = PC[1] + Math.sin(a) * 86 * r1;
        return <path key={i} d={`M${cx} ${cy} l${Math.cos(a) * 60} ${Math.sin(a) * 14} l${16 - rnd(i) * 32} ${8 - rnd(i + 2) * 16} l${Math.cos(a) * 40} ${Math.sin(a) * 9}`} stroke="#8b5e34" strokeWidth={4} fill="none" opacity={clamp01((1 - water) * 2)} />; })}
      <ellipse cx={PC[0]} cy={PC[1]} rx={rx} ry={ry} fill="#38bdf8" stroke="#0284c7" strokeWidth={6} />
      <ellipse cx={PC[0] - rx * 0.3} cy={PC[1] - ry * 0.3} rx={rx * 0.35} ry={ry * 0.18} fill="#bae6fd" opacity={0.7} />
      {[0, 1].map((i) => { const t = ((f / 100) + i / 2) % 1; return <ellipse key={i} cx={PC[0] + 60} cy={PC[1]} rx={(30 + t * 200) * (0.3 + 0.7 * water)} ry={(5 + t * 22) * (0.4 + 0.6 * water)} fill="none" stroke="#e0f2fe" strokeWidth={3} opacity={(1 - t) * 0.6} />; })}
      {[PC[0] - 610, PC[0] + 580].map((rx2, k) => <g key={k}>{[0, 1, 2].map((j) => <path key={j} d={`M${rx2 + j * 14} ${PC[1] + 40} q${-6 + j * 5} -70 ${4 + j * 3} -130`} stroke={dry ? "#65a30d" : "#15803d"} strokeWidth={7} fill="none" strokeLinecap="round" />)}<ellipse cx={rx2 + 16} cy={PC[1] - 86} rx={9} ry={26} fill="#92400e" /></g>)}
      {Array.from({ length: 26 }, (_, i) => { const gx = rnd(i + 40) * W, gy = 800 + rnd(i + 70) * 70; return <path key={i} d={`M${gx - 9} ${gy} l5 -18 l5 13 l5 -16 l5 21`} fill={dry ? "#84cc16" : "#22c55e"} stroke={dry ? "#4d7c0f" : "#15803d"} strokeWidth={2} />; })}
      {Array.from({ length: 8 }, (_, i) => { const x = 140 + rnd(i + 90) * 1700, y = 790 + rnd(i + 99) * 50; return x > 480 && x < 1720 ? null : <g key={`f${i}`}>{[0, 72, 144, 216, 288].map((an) => <circle key={an} cx={x + Math.cos(an * Math.PI / 180) * 9} cy={y + Math.sin(an * Math.PI / 180) * 9} r={8} fill={["#f9a8d4", "#fde047", "#c4b5fd"][i % 3]} />)}<circle cx={x} cy={y} r={6} fill="#fb923c" /></g>; })}
    </svg>
    <Willow dry={dry} />
    {stick && <Stick x1={170} y1={790} x2={560} y2={770} />}
    {heat && <><Heat x={760} y={560} /><Heat x={1420} y={540} /></>}
  </AbsoluteFill>;
};

const HAYX = 1420;
/** The meadow on a fresh morning: far hills, a patchwork of fields, flowers, a big soft haystack. */
const Meadow: React.FC<{ hay?: boolean; puff?: number; time?: Tm; sun?: boolean }> = ({ hay = true, puff, time = "morning", sun = true }) => (
  <AbsoluteFill>
    <div style={{ ...FULL, background: SKY[time] }} />
    {sun && (time === "dawn" ? <DawnSun x={300} up={0.8} /> : <div style={{ position: "absolute", left: 140, top: 60, width: 200, height: 200, borderRadius: "50%", background: "radial-gradient(circle, #fffbeb 0%, #fde047 70%)", boxShadow: "0 0 90px 40px rgba(254,240,138,0.6)" }} />)}
    <Puff x={760} y={150} s={0.8} /><Puff x={1500} y={110} s={0.6} />
    <svg width={W} height={1080} style={FULL}>
      <path d="M-50 600 Q300 480 700 560 Q1100 460 1500 550 Q1760 500 1970 560 V1080 H-50 Z" fill="#86c07a" />
      <path d="M-50 640 Q500 590 1000 630 Q1500 590 1970 640 V1080 H-50 Z" fill="#65b35f" />
      {[[200, 600], [520, 580], [1700, 585]].map(([tx, ty], i) => <g key={i}><rect x={tx - 8} y={ty - 20} width={16} height={40} fill="#6b4423" /><circle cx={tx} cy={ty - 44} r={40} fill="#16a34a" /></g>)}
      {Array.from({ length: 30 }, (_, i) => { const gx = rnd(i + 140) * W, gy = 760 + rnd(i + 170) * 90; return <path key={i} d={`M${gx - 9} ${gy} l5 -18 l5 13 l5 -16 l5 21`} fill="#22c55e" stroke="#15803d" strokeWidth={2} />; })}
      {Array.from({ length: 16 }, (_, i) => { const x = rnd(i + 60) * W, y = 700 + rnd(i + 66) * 140; return <g key={`f${i}`}>{[0, 72, 144, 216, 288].map((an) => <circle key={an} cx={x + Math.cos(an * Math.PI / 180) * 8} cy={y + Math.sin(an * Math.PI / 180) * 8} r={7} fill={["#f9a8d4", "#fde047", "#c4b5fd", "#ffffff"][i % 4]} />)}<circle cx={x} cy={y} r={5} fill="#fb923c" /></g>; })}
    </svg>
    {hay && <Hay x={HAYX} y={GY + 10} puff={puff} />}
  </AbsoluteFill>
);

const LC: P = [1180, 700];
/** Lily Lake: a big blue lake with lily pads and pink flowers, hills behind, morning sun. */
const Lake: React.FC<{ ripple?: number }> = ({ ripple }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill>
    <div style={{ ...FULL, background: SKY.morning }} />
    <div style={{ position: "absolute", left: 1600, top: 60, width: 190, height: 190, borderRadius: "50%", background: "radial-gradient(circle, #fffbeb 0%, #fde047 70%)", boxShadow: "0 0 90px 40px rgba(254,240,138,0.6)" }} />
    <Puff x={500} y={140} s={0.8} /><Puff x={1150} y={100} s={0.6} />
    <svg width={W} height={1080} style={FULL}>
      <path d="M-50 590 Q350 470 800 560 Q1200 460 1600 540 Q1800 500 1970 550 V1080 H-50 Z" fill="#7dba73" />
      <path d="M-50 630 Q960 600 1970 630 V1080 H-50 Z" fill="#5fb760" />
      <ellipse cx={LC[0]} cy={LC[1] + 4} rx={830} ry={118} fill="#15803d" />
      <ellipse cx={LC[0]} cy={LC[1]} rx={810} ry={104} fill="#3b82f6" stroke="#1d4ed8" strokeWidth={6} />
      <ellipse cx={LC[0] - 200} cy={LC[1] - 30} rx={300} ry={24} fill="#93c5fd" opacity={0.6} />
      {[0, 1, 2].map((i) => { const t = ((f / 110) + i / 3) % 1; return <ellipse key={i} cx={LC[0] + 300} cy={LC[1] + 10} rx={40 + t * 260} ry={6 + t * 30} fill="none" stroke="#dbeafe" strokeWidth={3} opacity={(1 - t) * 0.6} />; })}
      {ripple !== undefined && f >= ripple && [0, 1, 2].map((i) => { const t = clamp01((f - ripple - i * 10) / 60); return t > 0 && t < 1 ? <ellipse key={`r${i}`} cx={LC[0] - 220} cy={LC[1] + 30} rx={40 + t * 300} ry={8 + t * 40} fill="none" stroke="white" strokeWidth={5} opacity={1 - t} /> : null; })}
      {[LC[0] - 860, LC[0] + 820].map((rx2, k) => <g key={k}>{[0, 1, 2, 3].map((j) => <path key={j} d={`M${rx2 + j * 14} ${LC[1] + 40} q${-6 + j * 4} -70 ${4 + j * 3} -130`} stroke="#15803d" strokeWidth={7} fill="none" strokeLinecap="round" />)}<ellipse cx={rx2 + 20} cy={LC[1] - 84} rx={9} ry={26} fill="#92400e" /></g>)}
      {Array.from({ length: 22 }, (_, i) => { const gx = rnd(i + 240) * W, gy = 805 + rnd(i + 270) * 60; return <path key={i} d={`M${gx - 9} ${gy} l5 -18 l5 13 l5 -16 l5 21`} fill="#22c55e" stroke="#15803d" strokeWidth={2} />; })}
    </svg>
    {[[760, 690, true], [1000, 735, false], [1480, 680, true], [1700, 730, false], [1260, 745, true]].map(([x, y, fl], i) => <LilyPad key={i} x={x as number} y={y as number} s={0.9} flower={fl as boolean} />)}
  </AbsoluteFill>;
};

/** Up in the sky: sunrise colours, drifting clouds; the ground far below (willow pond / meadow / hills / lake). */
const SkyFly: React.FC<{ time?: Tm; below?: "pond" | "meadow" | "hills" | "lake"; speed?: number; lake?: number }> = ({ time = "dawn", below = "meadow", speed = 3, lake = 0 }) => {
  const f = useCurrentFrame(); const sc = f * speed;
  const wrap = (x: number) => ((x % 2600) + 2600) % 2600 - 340;
  return <AbsoluteFill>
    <div style={{ ...FULL, background: SKY[time] }} />
    {time === "dawn" && <DawnSun x={1650} up={0.95} />}
    {[[200, 160, 1], [900, 260, 0.8], [1500, 120, 1.1], [2200, 320, 0.7], [600, 420, 0.6]].map(([x, y, s], i) => <Puff key={i} x={wrap(x - sc * (0.6 + s * 0.4))} y={y} s={s} c={time === "dawn" ? (i % 2 ? "#fce7f3" : "#fef3c7") : "white"} />)}
    <svg width={W} height={1080} style={FULL}>
      <path d="M-50 870 Q480 830 960 860 Q1440 830 1970 870 V1080 H-50 Z" fill={below === "hills" || below === "lake" ? "#6fae66" : "#5fb760"} />
      {below === "hills" || below === "lake"
        ? Array.from({ length: 7 }, (_, i) => { const x = wrap(i * 380 - sc * 1.4); return <path key={i} d={`M${x - 260} 900 Q${x} ${760 - (i % 2) * 40} ${x + 260} 900 Z`} fill={i % 2 ? "#4d9a5a" : "#5fb760"} />; })
        : Array.from({ length: 12 }, (_, i) => { const x = wrap(i * 220 - sc * 1.4); return <rect key={i} x={x} y={870 + (i % 3) * 30} width={200} height={34} rx={14} fill={["#84cc16", "#facc15", "#4ade80", "#a3e635"][i % 4]} opacity={0.85} />; })}
      {below === "pond" && <><ellipse cx={wrap(700 - sc * 1.4)} cy={930} rx={160} ry={24} fill="#38bdf8" /><circle cx={wrap(500 - sc * 1.4)} cy={880} r={60} fill="#22c55e" /></>}
      {Array.from({ length: 9 }, (_, i) => { const x = wrap(i * 300 + 80 - sc * 1.4); return <circle key={`t${i}`} cx={x} cy={890 + (i % 2) * 40} r={22} fill="#15803d" />; })}
    </svg>
    {lake > 0 && <div style={{ position: "absolute", left: 1980 - lake * 760, top: 860, width: 760, height: 110, borderRadius: "50%", background: "#3b82f6", border: "6px solid #1d4ed8" }}><div style={{ position: "absolute", left: 120, top: 20, width: 260, height: 20, borderRadius: "50%", background: "#bfdbfe", opacity: 0.8 }} /></div>}
  </AbsoluteFill>;
};

/** Wind streaks for flying. */
const Wind: React.FC<{ n?: number }> = ({ n = 6 }) => {
  const f = useCurrentFrame();
  return <svg width={W} height={1080} style={FULL}>{Array.from({ length: n }, (_, i) => { const x = W - ((f * 14 + i * 330) % (W + 400)), y = 150 + rnd(i + 3) * 600; return <path key={i} d={`M${x} ${y} h160 q30 0 30 -20`} stroke="white" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.7} />; })}</svg>;
};

/** Straw bits on Kachu's nose (character at x, GY, size, face). */
const Straw: React.FC<{ x: number; y?: number; size: number }> = ({ x, y = GY, size }) => {
  const [nx, ny] = vp(x, y, size, "right", 100, 112);
  return <svg width={W} height={1080} style={{ ...FULL, overflow: "visible" }}>
    <path d={`M${nx - 30} ${ny - 6} l60 -14 M${nx - 20} ${ny + 6} l46 10 M${nx + 4} ${ny - 18} l14 34`} stroke="#eab308" strokeWidth={7} strokeLinecap="round" />
  </svg>;
};

/** Speech bubbles full of things (Kachu has SO much to say). */
const Chatter: React.FC<{ x: number; y: number; at: number; icons?: string[] }> = ({ x, y, at, icons = ["sun", "flower", "star", "heart", "kite"] }) => {
  const f = useCurrentFrame();
  return <>{icons.map((ic, i) => { const a = at + i * 12; if (f < a) return null; const ang = -2.6 + i * 0.55, r = 300;
    return <Pop key={i} at={a}><div style={{ position: "absolute", left: x + Math.cos(ang) * r - 70, top: y + Math.sin(ang) * r * 0.75 - 60, width: 140, height: 120, borderRadius: 50, background: "white", border: "6px solid #0e7490", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Icon name={ic} x={70} y={60} size={80} color={["#facc15", "#f472b6", "#facc15", "#f43f5e", "#14b8a6"][i % 5]} />
    </div></Pop>; })}</>;
};

/** Kachu, Hansa and Neela at the pond (override any). */
const Trio: React.FC<{ k?: Who | false; h?: Who | false; n?: Who | false }> = ({ k = {}, h = {}, n = {} }) => <>
  {k && <Kachu mood="happy" look={[1, -0.2]} {...k} />}
  {h && <Hansa mood="happy" {...h} />}
  {n && <Neela mood="happy" {...n} />}
</>;

/** Hop offset (px, negative = up). */
const hopY = (f: number, starts: number[], h = 60, d = 22) => starts.reduce((acc, s) => acc + (f >= s && f < s + d ? -Math.sin(((f - s) / d) * Math.PI) * h : 0), 0);

/* ============================== scenes ============================== */

// 0  Bobo's greeting
const S0 = () => { const { at, sec, frame } = useLine(); return <>
  <Meadow hay={false} time="dawn" />
  <TitleSign x={1380} y={300} at={sec(0.05)} />
  <Bobo x={620} size={0.86} mood="excited" pose={frame >= at("ready") ? "cheer" : "wave"} look={[0.3, 0.2]} at={sec(0.05)} jump={at("begin")} />
  <T x={1380} y={640} size={66} bg="#2563eb" rotate={2} at={at("explorers")}>Hello, little explorers!</T>
  <Sparkles x={620} y={300} at={at("begin")} spread={300} count={10} color="#fef08a" />
</>; };

// 1  Bobo: "Today's story is a Panchatantra tale, a very old story from India."
const OldBook: React.FC<{ x: number; y: number; open?: number }> = ({ x, y, open = 1 }) => (
  <svg width={560} height={380} viewBox="-280 -190 560 380" style={{ position: "absolute", left: x - 280, top: y - 190, overflow: "visible" }}>
    <path d="M0 -150 Q-130 -190 -260 -150 L-260 150 Q-130 120 0 160 Z" fill="#fef3c7" stroke="#92400e" strokeWidth={8} transform={`scale(${0.3 + 0.7 * open} 1)`} />
    <path d="M0 -150 Q130 -190 260 -150 L260 150 Q130 120 0 160 Z" fill="#fef3c7" stroke="#92400e" strokeWidth={8} transform={`scale(${0.3 + 0.7 * open} 1)`} />
    {open > 0.8 && [-1, 1].map((k) => <g key={k}>{[-90, -40, 10, 60].map((ly) => <line key={ly} x1={k * 50} y1={ly} x2={k * 210} y2={ly - 10} stroke="#d97706" strokeWidth={6} strokeLinecap="round" opacity={0.6} />)}</g>)}
    {open > 0.8 && <><circle cx={-150} cy={110} r={22} fill="#4ade80" /><path d="M120 110 q30 -40 60 0" stroke="#94a3b8" strokeWidth={10} fill="none" /></>}
    <line x1={0} y1={-150} x2={0} y2={160} stroke="#92400e" strokeWidth={8} />
  </svg>
);
const S1 = () => { const { at, frame } = useLine(); const o = ease(frame, at("panchatantra"), 30); return <>
  <Meadow hay={false} time="dawn" />
  <Bobo x={460} size={0.8} mood="excited" pose="point" look={[1, -0.3]} />
  <Pop at={at("story")}><OldBook x={1300} y={420} open={o} /></Pop>
  {o > 0.5 && <Sparkles x={1300} y={400} spread={320} color="#fde047" />}
  <Pop at={at("panchatantra")}><T x={1300} y={150} size={96} bg="#b45309" rotate={-3}>Panchatantra</T></Pop>
  <Pop at={at("india")}><T x={1300} y={690} size={70} color="#fde047" stroke rotate={2}>A very old story from India</T></Pop>
</>; };

// 2  Bobo: "It's about a turtle, two geese, and one wobbly stick!"
const S2 = () => { const { at, frame } = useLine(); const wob = Math.sin(frame / 4) * 10; return <>
  <Meadow hay={false} time="dawn" />
  <Bobo x={300} size={0.72} mood="excited" pose="open" look={[1, -0.2]} />
  <Character id="kachu" x={760} y={GY} size={0.6} mood="excited" pose="wave" at={at("turtle")} look={[0, 0.2]} />
  <Character id="hansa" x={1150} y={GY} size={0.58} mood="happy" pose="wave" at={at("geese")} look={[0, 0.2]} />
  <Character id="neela" x={1430} y={GY} size={0.58} mood="happy" pose="wave" at={at("geese") + 8} look={[0, 0.2]} face="left" />
  <Show at={at("wobbly")}><div style={{ ...FULL, transform: `rotate(${wob}deg)`, transformOrigin: "1290px 210px" }}><Stick x1={1000} y1={220} x2={1580} y2={200} w={22} /></div></Show>
  <Pop at={at("wobbly")}><T x={1290} y={110} size={84} color="#fde047" stroke rotate={-3}>Wobble wobble!</T></Pop>
</>; };

// 3  "It was a hot, dry summer on Hoppleberry Hill."
const S3 = () => { const { at, sec } = useLine(); return <>
  <PondPlace heat />
  <T x={960} y={110} size={64} bg="#0e7490" at={sec(0.05)}>Kachu the Chatty Turtle</T>
  <Pop at={at("hot")}><T x={960} y={290} size={100} bg="#ea580c" rotate={-3}>A hot, dry summer</T></Pop>
  <Pop at={at("hoppleberry")}><T x={960} y={450} size={74} color="#4ade80" stroke rotate={2}>Hoppleberry Hill</T></Pop>
</>; };

// 4  "Down by the old willow tree, there was a little pond."
const S4 = () => { const { at } = useLine(); return <>
  <Focus x={700} y={600} to={1.2} tx={900} ty={560} dur={200}><PondPlace /></Focus>
  <Pop at={at("willow")}><T x={420} y={120} size={80} bg="#15803d" rotate={-3}>The old willow</T></Pop>
  <Pop at={at("pond")}><T x={1300} y={420} size={84} bg="#0284c7" rotate={3}>A little pond</T></Pop>
</>; };

// 5  "And in that pond lived Kachu, the chattiest turtle in the meadow."
const S5 = () => { const { at, frame } = useLine(); const k = at("kachu"); const up = ease(frame, k, 26); return <>
  <PondPlace />
  <div style={{ ...FULL, clipPath: `inset(0 0 ${1080 - (GY + 10)}px 0)` }}><div style={{ ...FULL, transform: `translateY(${(1 - up) * 300}px)` }}><Kachu x={1000} size={0.72} mood="excited" pose="wave" look={[0, 0.2]} /></div></div>
  {frame >= k && frame < k + 30 && <T x={1000} y={720} size={70} color="#e0f2fe" stroke>splash!</T>}
  <Pop at={k}><T x={1000} y={130} size={110} color="#a3e635" stroke rotate={-3}>Kachu!</T></Pop>
  <Pop at={at("chattiest")}><T x={1500} y={330} size={70} bg="#0e7490" rotate={3}>The chattiest turtle</T></Pop>
</>; };

// 6  Kachu: "Good morning, sun! Good morning, dragonflies! Good morning, everybody!"
const S6 = () => { const { at, frame } = useLine(); const g = [at("morning"), at("morning", 2), at("morning", 3)]; return <>
  <PondPlace />
  <Kachu x={1000} size={0.72} mood="excited" pose={frame >= g[2] ? "cheer" : "wave"} look={frame >= g[1] ? [-1, -0.4] : [1, -1]} jump={at("everybody")} />
  <Show at={at("dragonflies")}><Dragonfly x={620} y={380} s={1.2} /><Dragonfly x={760} y={260} s={0.9} c="#a78bfa" /></Show>
  <Pop at={g[0]}><T x={1440} y={420} size={70} bg="#ea580c" rotate={3}>Morning, sun!</T></Pop>
  <Pop at={at("dragonflies")}><T x={620} y={540} size={64} bg="#0891b2" rotate={-3}>Hi, dragonflies!</T></Pop>
  <Pop at={at("everybody")}><T x={1000} y={130} size={90} color="#fde047" stroke rotate={-2}>Hello, everybody!</T></Pop>
</>; };

// 7  "He talked to the flowers, to the dragonflies, and even to the clouds!"
const S7 = () => { const { at, frame } = useLine(); const c = frame >= at("clouds"), d = frame >= at("dragonflies"); return <>
  <PondPlace />
  <Puff x={1250} y={300} s={1} />
  <Dragonfly x={560} y={420} s={1.1} />
  <Kachu x={1000} size={0.72} mood="excited" pose={c ? "point" : "open"} look={c ? [0.6, -1] : d ? [-1, -0.6] : [-1, 0.6]} face={c ? "right" : "left"} talk />
  <Pop at={at("flowers")}><Bubble2 x={660} y={640} text="Hi, flowers!" /></Pop>
  <Pop at={at("dragonflies")}><Bubble2 x={560} y={260} text="Hello!" /></Pop>
  <Pop at={at("clouds")}><Bubble2 x={1300} y={150} text="Hi, clouds!" /></Pop>
  <Pop at={at("clouds")}><T x={1560} y={500} size={74} color="#fde047" stroke rotate={4}>Chatter chatter!</T></Pop>
</>; };
const Bubble2: React.FC<{ x: number; y: number; text: string }> = ({ x, y, text }) => <T x={x} y={y} size={58} bg="#0e7490" rotate={-2}>{text}</T>;

// 8  "His two best friends were Hansa and Neela, two kind geese."
const S8 = () => { const { at } = useLine(); return <>
  <PondPlace />
  <Kachu x={700} mood="excited" look={[1, -0.2]} />
  <Hansa at={at("hansa")} pose="wave" />
  <Neela at={at("neela")} pose="wave" />
  <Pop at={at("hansa")}><T x={HX} y={260} size={74} bg="#64748b" rotate={-3}>Hansa</T></Pop>
  <Pop at={at("neela")}><T x={NX} y={170} size={74} bg="#2563eb" rotate={3}>Neela</T></Pop>
  <Hearts x={1000} y={420} at={at("kind")} count={4} />
</>; };

// 9  "Every day, they flew down to visit Kachu at his pond."
const S9 = () => { const { at, frame } = useLine(); const p = ease(frame, at("flew"), 110); return <>
  <PondPlace />
  <Kachu x={700} mood="happy" look={[1, -0.8 + p * 0.8]} pose={p > 0.95 ? "wave" : "idle"} />
  {p < 0.98 ? <>
    <FlyGoose id="hansa" bx={2100 - p * 900} by={120 + p * 520} s={0.8} />
    <FlyGoose id="neela" bx={2350 - p * 870} by={60 + p * 560} s={0.8} phase={1} />
  </> : <><Hansa pose="wave" /><Neela /></>}
  <Pop at={at("every")}><T x={960} y={130} size={84} bg="#7c3aed" rotate={-2}>Every day!</T></Pop>
  <Pop at={at("visit")}><T x={600} y={300} size={70} color="#fde047" stroke rotate={3}>Hello, Kachu!</T></Pop>
</>; };

// 10  Neela: "Kachu, you tell the best stories!"
const S10 = () => { const { at } = useLine(); return <>
  <PondPlace />
  <Trio k={{ mood: "excited" }} n={{ pose: "cheer", mood: "excited" }} h={{ mood: "happy" }} />
  <Pop at={at("best")}><T x={960} y={200} size={96} bg="#2563eb" rotate={-3}>The best stories!</T></Pop>
  <Pop at={at("stories")}><Icon name="book" x={1400} y={330} size={140} color="#3b82f6" rotate={8} /></Pop>
  <Hearts x={KX} y={420} at={at("stories")} count={3} />
</>; };

// 11  Kachu: "That's because I have so much to say!"
const S11 = () => { const { at } = useLine(); return <>
  <PondPlace />
  <Trio k={{ mood: "excited", pose: "open", look: [0, -0.2] }} />
  <Chatter x={KX} y={500} at={at("much")} />
  <Pop at={at("say")}><T x={1400} y={170} size={84} color="#fde047" stroke rotate={3}>So much to say!</T></Pop>
</>; };

// 12  "But that summer, there was no rain at all."
const S12 = () => { const { at } = useLine(); return <>
  <PondPlace heat />
  <Trio k={{ mood: "worried", look: [0.4, -1] }} h={{ mood: "worried", look: [-0.4, -1] }} n={{ mood: "worried", look: [-0.4, -1] }} />
  <Pop at={at("rain")}><Icon name="cloud" x={1040} y={270} size={180} color="#94a3b8" /></Pop>
  <Pop at={at("rain")}><Icon name="drop" x={1040} y={290} size={70} color="#38bdf8" /></Pop>
  <Mark kind="cross" x={1040} y={270} size={220} at={at("all")} />
  <Pop at={at("no")}><T x={960} y={100} size={90} bg="#dc2626" rotate={-3}>No rain!</T></Pop>
</>; };

// 13  "The sun shone hot, day after day."
const S13 = () => { const { at } = useLine(); return <>
  <Focus x={1700} y={170} to={1.25} tx={1500} ty={300} dur={120}><PondPlace heat /></Focus>
  <Cal x={500} y={300} label="Mon" at={at("day")} />
  <Cal x={620} y={340} label="Tue" at={at("after")} color="#f97316" />
  <Cal x={740} y={380} label="Wed" at={at("day", 2)} color="#eab308" />
  <Pop at={at("hot")}><T x={1100} y={640} size={110} color="#fb923c" stroke rotate={-3}>So HOT!</T></Pop>
</>; };

// 14  "And Kachu's pond grew smaller... and smaller... and smaller."
const S14 = () => { const { at, frame } = useLine(); const s = [at("smaller"), at("smaller", 2), at("smaller", 3)];
  const w = 1 - s.reduce((a, t) => a + ease(frame, t, 30) * 0.25, 0); return <>
  <PondPlace water={w} heat />
  <Kachu x={480} size={0.6} mood={frame >= s[2] ? "sad" : "worried"} look={[1, 0.4]} />
  {s.map((t, i) => <Pop key={i} at={t}><T x={980 + i * 260} y={200 + i * 110} size={96 - i * 14} bg="#0284c7" rotate={i % 2 ? 3 : -3}>Smaller...</T></Pop>)}
</>; };

// 15  Kachu: "Oh no! My pond is turning into a puddle!"
const S15 = () => { const { at } = useLine(); return <>
  <PondPlace water={0.25} heat />
  <Kachu x={KX - 100} size={0.76} mood="worried" pose="cover" look={[1, 0.4]} />
  <Pop at={at("oh")}><T x={1450} y={230} size={100} bg="#dc2626" rotate={-3}>Oh no!</T></Pop>
  <Pop at={at("puddle")}><T x={1300} y={420} size={86} color="#7dd3fc" stroke rotate={3}>A puddle!</T></Pop>
</>; };

// 16  Kachu: "Where will I swim? Where will I splash?"
const S16 = () => { const { at, frame } = useLine(); return <>
  <PondPlace water={0.25} />
  <Kachu x={KX} size={0.76} mood="sad" pose="shrug" look={[Math.sin(frame / 16) * 0.8, 0]} />
  <Pop at={at("swim")}><Icon name="question" x={420} y={330} size={160} color="#facc15" rotate={-10} /></Pop>
  <Pop at={at("splash")}><Icon name="drop" x={1300} y={300} size={140} color="#38bdf8" rotate={10} /></Pop>
  <Pop at={at("splash")}><T x={1300} y={480} size={74} bg="#0284c7" rotate={3}>Where?</T></Pop>
</>; };

// 17  "Hansa and Neela were worried too."
const S17 = () => { const { at } = useLine(); return <>
  <Focus x={1400} y={600} to={1.18} tx={1200} ty={600}><PondPlace water={0.25} />
    <Trio k={{ mood: "sad" }} h={{ mood: "worried", look: [-1, 0.3], at: 0 }} n={{ mood: "worried", look: [-1, 0.3] }} /></Focus>
  <Pop at={at("worried")}><T x={500} y={200} size={90} bg="#475569" rotate={-3}>Worried too</T></Pop>
</>; };

// 18  Hansa: "Far away, over the hills, there is a big blue lake."
const LakePic: React.FC<{ w: number; h: number; name?: boolean }> = ({ w, h }) => (
  <><div style={{ ...FULL, background: SKY.morning }} />
    <svg width={w} height={h} style={FULL}>
      <path d={`M0 ${h * 0.55} Q${w * 0.3} ${h * 0.3} ${w * 0.6} ${h * 0.5} Q${w * 0.8} ${h * 0.35} ${w} ${h * 0.5} V${h} H0 Z`} fill="#7dba73" />
      <ellipse cx={w / 2} cy={h * 0.78} rx={w * 0.42} ry={h * 0.13} fill="#3b82f6" stroke="#1d4ed8" strokeWidth={5} />
    </svg>
    <LilyPad x={w * 0.36} y={h * 0.8} s={0.6} flower /><LilyPad x={w * 0.62} y={h * 0.76} s={0.55} /></>
);
const S18 = () => { const { at } = useLine(); return <>
  <PondPlace water={0.25} />
  <Hansa x={1560} size={0.72} pose="point" look={[-1, -0.6]} />
  <Kachu x={480} size={0.66} mood="surprised" look={[1, -0.6]} />
  <Thought x={1000} y={330} w={700} h={400} at={at("hills")} tail={[1400, 470]}><LakePic w={700} h={400} /></Thought>
  <Pop at={at("lake")}><T x={1000} y={630} size={80} color="#60a5fa" stroke rotate={-2}>A big blue lake!</T></Pop>
</>; };

// 19  Neela: "It's called Lily Lake. It's full of cool, fresh water!"
const S19 = () => { const { at } = useLine(); return <>
  <PondPlace water={0.25} />
  <Neela x={1560} size={0.72} pose="cheer" mood="excited" />
  <Kachu x={480} size={0.66} mood="excited" look={[1, -0.6]} />
  <Thought x={1000} y={330} w={700} h={400} at={0} tail={[1400, 470]}><LakePic w={700} h={400} /></Thought>
  <Pop at={at("lily")}><T x={1000} y={110} size={90} bg="#db2777" rotate={-3}>Lily Lake</T></Pop>
  <Sparkles x={1000} y={420} at={at("cool")} spread={300} color="#bfdbfe" />
  <Pop at={at("water")}><T x={1000} y={640} size={74} color="#7dd3fc" stroke rotate={2}>Cool, fresh water!</T></Pop>
</>; };

// 20  Kachu: "That sounds perfect! But how will I get there?"
const S20 = () => { const { at, frame } = useLine(); const how = frame >= at("how"); return <>
  <PondPlace water={0.25} />
  <Trio k={{ mood: how ? "thinking" : "excited", pose: how ? "think" : "cheer", jump: at("perfect") }} />
  <Pop at={at("perfect")}><T x={600} y={200} size={90} bg="#16a34a" rotate={-3}>Perfect!</T></Pop>
  <Pop at={at("how")}><T x={1100} y={330} size={86} color="#fde047" stroke rotate={3}>But how?</T></Pop>
  <Pop at={at("there")}><Icon name="question" x={1450} y={180} size={130} color="#a78bfa" rotate={12} /></Pop>
</>; };

// 21  Kachu: "I'm a turtle. I walk very, very slowly."
const Snail: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <svg width={180 * s} height={120 * s} viewBox="-90 -80 180 120" style={{ position: "absolute", left: x - 90 * s, top: y - 80 * s, overflow: "visible" }}>
    <path d="M-80 30 Q0 40 70 30 Q84 10 60 0 L-60 10 Z" fill="#fde68a" stroke="#a16207" strokeWidth={4} />
    <circle cx={-10} cy={-14} r={40} fill="#f472b6" stroke="#9d174d" strokeWidth={5} /><path d="M-10 -14 m-22 0 a22 22 0 1 1 22 22 a12 12 0 1 1 -12 -12" fill="none" stroke="#9d174d" strokeWidth={4} />
    <path d="M56 4 L66 -30 M64 6 L80 -24" stroke="#a16207" strokeWidth={4} /><circle cx={66} cy={-32} r={5} fill="#1e293b" /><circle cx={80} cy={-26} r={5} fill="#1e293b" />
  </svg>
);
const S21 = () => { const { at, frame } = useLine(); return <>
  <PondPlace water={0.25} />
  <Kachu x={KX} size={0.76} mood="neutral" pose="shrug" look={[0, 0.2]} />
  <Pop at={at("turtle")}><T x={1400} y={200} size={80} bg="#0e7490" rotate={-3}>I'm a turtle...</T></Pop>
  <Pop at={at("slowly")}><T x={1400} y={360} size={96} color="#fde047" stroke rotate={2}>Sloooow!</T></Pop>
  <Show at={at("very")}><Snail x={1380 + frame * 0.3 - at("very") * 0.3} y={GY - 20} s={1.1} /></Show>
</>; };

// 22  "Kachu tried walking anyway. Step... step... step."
const S22 = () => { const { at, frame } = useLine(); const st = [at("step"), at("step", 2), at("step", 3)]; const dx = st.reduce((a, s) => a + ease(frame, s, 30) * 18, 0); return <>
  <PondPlace water={0.25} />
  <Kachu x={900 - dx} size={0.7} mood="thinking" walk={frame >= st[0]} look={[-1, 0]} face="left" />
  {st.map((s, i) => <Pop key={i} at={s}><T x={520 - i * 150} y={300 + i * 90} size={74} bg="#16a34a" rotate={i % 2 ? 4 : -4}>Step...</T></Pop>)}
</>; };

// 23  "Then he looked back. He was still next to his pond!"
const S23 = () => { const { at, frame } = useLine(); const back = frame >= at("looked"); return <>
  <PondPlace water={0.25} />
  <Kachu x={846} size={0.7} mood={frame >= at("still") ? "surprised" : "thinking"} look={back ? [1, 0.2] : [-1, 0]} face={back ? "right" : "left"} />
  <Pop at={at("still")}><T x={960} y={200} size={90} color="#fde047" stroke rotate={-3}>Still at the pond!</T></Pop>
  <Pop at={at("still")}><T x={1460} y={390} size={70} bg="#dc2626" rotate={4}>Oops!</T></Pop>
</>; };

// 24  Kachu: "At this speed, I'll get there next summer!"
const S24 = () => { const { at, frame } = useLine(); return <>
  <PondPlace water={0.25} />
  <Kachu x={KX} size={0.76} mood={frame >= at("summer") ? "excited" : "happy"} pose="shrug" look={[0, 0.3]} jump={at("summer")} />
  <Cal x={1400} y={330} label="Next summer?" at={at("next")} color="#f97316" />
  <Pop at={at("summer")}><T x={480} y={260} size={86} color="#fde047" stroke rotate={-4}>Hee hee!</T></Pop>
</>; };

// 25  "Then Kachu tried flapping his little legs like wings."
const S25 = () => { const { at, frame } = useLine(); const fl = frame >= at("flapping"); const a = fl ? 60 + Math.sin(frame / 2.5) * 55 : 16; return <>
  <PondPlace water={0.25} />
  <Trio k={{ x: 900, size: 0.76, mood: "excited", arms: [a, a], look: [0, -0.5] }} h={{ mood: "surprised", x: 1400 }} n={{ mood: "surprised", x: 1660 }} />
  <Pop at={at("flapping")}><T x={440} y={260} size={84} bg="#7c3aed" rotate={-3}>Like wings!</T></Pop>
</>; };

// 26  "Flap, flap, flap! But he didn't go up, not even one bit."
const S26 = () => { const { at, frame } = useLine(); const f3 = [at("flap"), at("flap", 2), at("flap", 3)]; const flapping = frame < at("but"); const a = flapping ? 60 + Math.sin(frame / 2.5) * 55 : 16; return <>
  <PondPlace water={0.25} />
  <Trio k={{ x: 900, size: 0.76, mood: flapping ? "excited" : "surprised", arms: [a, a], look: [0, flapping ? -0.5 : 0.6] }} h={{ x: 1400, mood: "surprised" }} n={{ x: 1660, mood: "surprised" }} />
  {f3.map((s, i) => <Show key={i} at={s}><Shake at={s} dur={10}><T x={560 + i * 140} y={150 + i * 110} size={80} bg="#7c3aed" rotate={i * 6 - 6}>Flap!</T></Shake></Show>)}
  <Pop at={at("bit")}><T x={1300} y={240} size={80} bg="#475569" rotate={3}>Not one bit!</T></Pop>
</>; };

// 27  "Kachu giggled. Hansa and Neela giggled with him."
const S27 = () => { const { at, frame } = useLine(); const g = at("giggled"), g2 = at("giggled", 2); return <>
  <PondPlace water={0.25} />
  <Trio k={{ mood: "excited", look: [1, -0.2], jump: g }} h={{ mood: frame >= g2 ? "excited" : "happy", jump: g2 }} n={{ mood: frame >= g2 ? "excited" : "happy", jump: g2 + 8 }} />
  <Pop at={g}><T x={560} y={250} size={96} color="#fde047" stroke rotate={-4}>Hee hee!</T></Pop>
  <Pop at={g2}><T x={1400} y={260} size={90} color="#f9a8d4" stroke rotate={4}>Ha ha!</T></Pop>
</>; };

// 28  "Then Kachu stopped. He had an idea!"
const S28 = () => { const { at, frame } = useLine(); return <>
  <Focus x={KX} y={560} to={1.3} tx={760} ty={560}><PondPlace water={0.25} /><Trio k={{ mood: frame >= at("idea") ? "excited" : "thinking", pose: frame >= at("idea") ? "point" : "think", look: [0.3, -0.8] }} /></Focus>
  <Pop at={at("idea")}><Icon name="bulb" x={1300} y={260} size={220} color="#facc15" /></Pop>
  <Sparkles x={1300} y={260} at={at("idea")} spread={220} />
  <Pop at={at("idea")}><T x={1300} y={480} size={90} bg="#7c3aed" rotate={-3}>An idea!</T></Pop>
</>; };

// 29  Kachu: "I know! Let's find a strong stick!"
const S29 = () => { const { at } = useLine(); return <>
  <PondPlace water={0.25} />
  <Trio k={{ mood: "excited", pose: "cheer", jump: at("know") }} h={{ mood: "surprised" }} n={{ mood: "surprised" }} />
  <Pop at={at("stick")}><div style={FULL}><Stick x1={880} y1={230} x2={1500} y2={200} w={24} /></div></Pop>
  <Pop at={at("strong")}><T x={1190} y={360} size={86} color="#fde047" stroke rotate={-2}>A strong stick!</T></Pop>
</>; };

// 30/31  Kachu's plan, drawn in a thought panel (the geese hold the ends, Kachu the middle, and up they fly)
const PlanPic: React.FC<{ w: number; h: number; ends: number; mid: number; up: number }> = ({ w, h, ends, mid, up }) => (
  <><div style={{ ...FULL, background: SKY.dawn }} />
    <div style={{ ...FULL, transform: `translateY(${-up * 80}px)` }}>
      <Stick x1={w / 2 - 210} y1={h * 0.5} x2={w / 2 + 210} y2={h * 0.5} w={12} />
      {ends > 0 && <><FlyGoose id="neela" bx={w / 2 - 200} by={h * 0.5} s={0.62 * ends} flap={up} /><FlyGoose id="hansa" bx={w / 2 + 210} by={h * 0.5} s={0.62 * ends} flap={up} phase={1} /></>}
      {mid > 0 && <Character id="kachu" x={w / 2} y={h * 0.5 + 349 * 0.34} size={0.34} pose="open" arms={[60, 60]} mood="happy" />}
      {mid > 0 && <Stick x1={w / 2 - 210} y1={h * 0.5} x2={w / 2 + 210} y2={h * 0.5} w={12} />}
    </div></>
);
const S30 = () => { const { at, frame } = useLine(); return <>
  <PondPlace water={0.25} />
  <Kachu x={420} size={0.7} mood="excited" pose="point" look={[1, -0.5]} />
  <Thought x={1150} y={360} w={860} h={480} at={0} tail={[560, 470]}><PlanPic w={860} h={480} ends={ease(frame, at("ends"), 16)} mid={0} up={0} /></Thought>
  <Pop at={at("beaks")}><T x={1150} y={700} size={74} bg="#64748b" rotate={-2}>Geese hold the ends!</T></Pop>
</>; };
const S31 = () => { const { at, frame } = useLine(); return <>
  <PondPlace water={0.25} />
  <Kachu x={420} size={0.7} mood="excited" pose="cheer" look={[1, -0.5]} />
  <Thought x={1150} y={360} w={860} h={480} at={0} tail={[560, 470]}><PlanPic w={860} h={480} ends={1} mid={frame >= at("middle") ? 1 : 0} up={ease(frame, at("fly"), 40)} /></Thought>
  <Pop at={at("mouth")}><T x={1150} y={700} size={74} bg="#0e7490" rotate={-2}>Kachu holds the middle!</T></Pop>
  <Pop at={at("together")}><T x={1150} y={110} size={84} color="#fde047" stroke rotate={2}>Fly together!</T></Pop>
</>; };

// 32  Hansa: "What a clever idea, Kachu!"
const S32 = () => { const { at } = useLine(); return <>
  <PondPlace water={0.25} />
  <Trio k={{ mood: "excited", look: [1, -0.2] }} h={{ pose: "cheer", mood: "excited", jump: at("clever") }} n={{ mood: "excited", pose: "cheer" }} />
  <Pop at={at("clever")}><T x={1000} y={200} size={100} bg="#16a34a" rotate={-3}>So clever!</T></Pop>
  <Sparkles x={KX} y={400} at={at("clever")} spread={240} />
</>; };

// 33  "Neela found a long, strong stick under the willow tree."
const S33 = () => { const { at, frame } = useLine(); const got = frame >= at("stick"); const mv = ease(frame, at("willow"), 60); return <>
  <PondPlace water={0.25} stick={!got} />
  <Kachu x={1200} mood="happy" look={[-1, 0]} face="left" />
  <Neela x={560 + mv * 400} size={0.66} face={got ? "right" : "left"} look={[got ? 1 : -1, 0.3]} mood="excited" walk={mv > 0 && mv < 1} />
  {got && <Stick x1={300 + mv * 400} y1={600} x2={820 + mv * 400} y2={590} w={18} />}
  <Pop at={at("long")}><T x={1300} y={200} size={86} bg="#a16207" rotate={3}>A long, strong stick!</T></Pop>
</>; };

// 34  Hansa: "But Kachu, there is one very important thing."
const S34 = () => { const { at } = useLine(); return <>
  <Focus x={HX} y={560} to={1.3} tx={1200} ty={560}><PondPlace water={0.25} /><Trio k={{ mood: "surprised" }} h={{ mood: "thinking", pose: "point", look: [-1, 0] }} n={{ mood: "neutral" }} /></Focus>
  <Pop at={at("important")}><T x={560} y={200} size={100} bg="#dc2626" rotate={-3}>Important!</T></Pop>
  <Pop at={at("one")}><T x={560} y={380} size={120} color="#fde047" stroke rotate={3}>1</T></Pop>
</>; };

// 35  Hansa: "To hold on, you must keep your mouth closed. All the way."
const S35 = () => { const { at, frame } = useLine(); return <>
  <PondPlace water={0.25} />
  <Kachu x={KX} size={0.76} mood={frame >= at("closed") ? "neutral" : "surprised"} look={[1, 0]} />
  <Hansa x={1400} size={0.7} pose="point" mood="thinking" />
  <Pop at={at("closed")}><T x={KX} y={160} size={96} bg="#0e7490" rotate={-3}>Mouth closed!</T></Pop>
  <Pop at={at("way")}><T x={1400} y={260} size={74} color="#fde047" stroke rotate={3}>All the way!</T></Pop>
</>; };

// 36  Neela: "No talking at all. Not even one tiny word!"
const S36 = () => { const { at } = useLine(); return <>
  <PondPlace water={0.25} />
  <Trio k={{ mood: "surprised" }} n={{ pose: "cheer", mood: "thinking" }} h={{ mood: "neutral" }} />
  <Pop at={at("talking")}><Icon name="chat" x={960} y={260} size={180} color="#0e7490" /></Pop>
  <Mark kind="cross" x={960} y={260} size={260} at={at("talking") + 10} />
  <Pop at={at("tiny")}><T x={1450} y={180} size={80} bg="#dc2626" rotate={3}>Not one word!</T></Pop>
</>; };

// 37  Kachu: "No talking? Me? Easy-peasy! I promise!"
const S37 = () => { const { at, frame } = useLine(); return <>
  <PondPlace water={0.25} />
  <Trio k={{ x: 900, size: 0.76, mood: "excited", pose: frame >= at("promise") ? "cheer" : "point", look: [0, 0.2], jump: at("easy-peasy") }} h={{ x: 1420, mood: "worried" }} n={{ x: 1680, mood: "worried" }} />
  <Pop at={at("me")}><T x={460} y={180} size={80} bg="#0e7490" rotate={-4}>Me?</T></Pop>
  <Pop at={at("easy-peasy")}><T x={520} y={360} size={96} color="#fde047" stroke rotate={3}>Easy-peasy!</T></Pop>
  <Pop at={at("promise")}><T x={900} y={110} size={84} bg="#db2777" rotate={-2}>I promise!</T></Pop>
</>; };

// 38  "The next morning, the sun came up, pink and gold."
const S38 = () => { const { at, frame } = useLine(); const up = 0.2 + 0.8 * ease(frame, at("sun"), 120); return <>
  <PondPlace water={0.25} time="dawn" sunUp={up} />
  <Pop at={at("morning")}><T x={700} y={160} size={84} bg="#7c3aed" rotate={-3}>The next morning</T></Pop>
  <Pop at={at("pink")}><T x={700} y={320} size={96} color="#f9a8d4" stroke rotate={2}>Pink and gold!</T></Pop>
  <Sparkles x={1560} y={460} at={at("gold")} spread={260} color="#fde047" />
</>; };

// 39  "Kachu bit the middle of the stick. Chomp!"  (close-up)
const GroundTeam: React.FC<{ k?: Who; mouthOpen?: boolean }> = ({ k = {} }) => {
  const g = 0.66, ks = 0.68, hb = vp(560, GY, g, "right", 100, 128), nb = vp(1360, GY, g, "left", 100, 128);
  return <>
    <Character id="neela" x={560} y={GY} size={g} look={[1, 0]} mood="happy" />
    <Character id="hansa" x={1360} y={GY} size={g} face="left" look={[-1, 0]} mood="happy" />
    <Character id="kachu" x={960} y={GY} size={ks} mood="happy" look={[0, 0.2]} {...k} />
    <Stick x1={hb[0]} y1={hb[1]} x2={nb[0]} y2={nb[1]} w={18} />
  </>;
};
const S39 = () => { const { at, frame } = useLine(); return <>
  <Focus x={960} y={560} to={1.5} tx={960} ty={600}><PondPlace water={0.25} time="dawn" />{frame >= at("chomp") ? <GroundTeam k={{ mood: "excited" }} /> : <><Character id="kachu" x={960} y={GY} size={0.68} mood="thinking" look={[0, -0.4]} /><Stick x1={560} y1={560} x2={1360} y2={560} w={18} /></>}</Focus>
  <Show at={at("chomp")}><Shake at={at("chomp")} dur={14}><T x={960} y={170} size={130} color="#fde047" stroke rotate={-3}>CHOMP!</T></Shake></Show>
  <Pop at={at("middle")}><T x={1560} y={380} size={70} bg="#0e7490" rotate={3}>The middle!</T></Pop>
</>; };

// 40  "Hansa held one end. Neela held the other."
const S40 = () => { const { at } = useLine(); return <>
  <PondPlace water={0.25} time="dawn" sunUp={1} />
  <GroundTeam />
  <Pop at={at("hansa")}><T x={1360} y={150} size={74} bg="#64748b" rotate={3}>Hansa: this end!</T></Pop>
  <Pop at={at("neela")}><T x={560} y={150} size={74} bg="#2563eb" rotate={-3}>Neela: that end!</T></Pop>
</>; };

// 41  Neela: "One, two, three... flap!"
const S41 = () => { const { at, frame } = useLine(); const n = [at("one"), at("two"), at("three"), at("flap")]; const up = ease(frame, n[3], 40); return <>
  <PondPlace water={0.25} time="dawn" />
  {frame < n[3] ? <GroundTeam /> : <Flyers x={960} y={560 - up * 160} s={1.1} />}
  {["1", "2", "3"].map((t, i) => <Show key={i} at={n[i]} until={n[3]}><Pop at={n[i]}><T x={600 + i * 360} y={170} size={130} color="#fde047" stroke>{t}</T></Pop></Show>)}
  <Show at={n[3]}><Shake at={n[3]} dur={14}><T x={960} y={150} size={130} color="#a5f3fc" stroke rotate={-3}>FLAP!</T></Shake></Show>
</>; };

// 42  "Up they went, just above the treetops!"
const S42 = () => { const { at, frame } = useLine(); const p = ease(frame, 0, 200); return <>
  <div style={{ ...FULL, transform: `translateY(${p * 260}px)` }}><PondPlace water={0.25} time="dawn" /></div>
  <Flyers x={980} y={320 - p * 40} s={1} />
  <Pop at={at("up")}><T x={480} y={150} size={96} bg="#7c3aed" rotate={-3}>Up, up!</T></Pop>
  <Pop at={at("treetops")}><T x={1500} y={160} size={74} color="#a3e635" stroke rotate={3}>Over the treetops!</T></Pop>
</>; };

// 43  "Kachu felt the cool wind on his face. Whoosh!"
const S43 = () => { const { at } = useLine(); return <>
  <SkyFly below="pond" speed={4} />
  <Wind n={8} />
  <Flyers x={960} y={330} s={1.2} kachu={{ mood: "excited" }} />
  <Show at={at("whoosh")}><Shake at={at("whoosh")} dur={14}><T x={420} y={160} size={120} color="white" stroke rotate={-4}>WHOOSH!</T></Shake></Show>
</>; };

// 44  "Below him, the meadow looked like a big green blanket."
const S44 = () => { const { at } = useLine(); return <>
  <SkyFly below="meadow" speed={3} />
  <Flyers x={960} y={300} s={0.95} kachu={{ look: [0, 1] }} />
  <Pop at={at("meadow")}><T x={960} y={650} size={74} bg="#16a34a" rotate={-2}>The meadow below</T></Pop>
  <Pop at={at("blanket")}><T x={1500} y={160} size={76} color="#bef264" stroke rotate={3}>A green blanket!</T></Pop>
</>; };

// 45  "He wanted to say wow. But he kept his mouth shut tight. Mmm!"
const Close1: React.FC<{ kachu?: Who; puff?: number }> = ({ kachu = {}, puff = 0 }) => <>
  <SkyFly below="meadow" speed={3} />
  <Focus x={960} y={480} to={1.45} tx={960} ty={470}><Flyers x={960} y={400} s={1} kachu={kachu} /></Focus>
  {puff > 0 && [-1, 1].map((k) => <div key={k} style={{ position: "absolute", left: 960 + k * 120 - 30 * puff, top: 520 - 22 * puff, width: 60 * puff, height: 44 * puff, borderRadius: "50%", background: "#fb7185", opacity: 0.55 }} />)}
</>;
const S45 = () => { const { at } = useLine(); return <>
  <Close1 kachu={{ mood: "excited" }} puff={0.6} />
  <Pop at={at("wow")}><T x={1600} y={560} size={100} color="#fde047" stroke rotate={4}>Wow...</T></Pop>
  <Show at={at("shut")}><T x={1600} y={730} size={84} bg="#0e7490" rotate={-3}>Shh!</T></Show>
  <Pop at={at("mmm")}><T x={460} y={300} size={120} color="#fbcfe8" stroke rotate={-4}>Mmm!</T></Pop>
</>; };

// 46  "Down in the meadow, Bobo, Pip and Rocky were on a morning walk."
const S46 = () => { const { at } = useLine(); return <>
  <Meadow />
  <Move at={0} dur={400} by={[260, 0]}>
    <Bobo x={300} size={0.7} walk at={at("bobo")} look={[1, 0]} />
    <Pip x={540} size={0.64} walk at={at("pip")} look={[1, 0]} />
    <Rocky x={770} size={0.66} walk at={at("rocky")} look={[-1, 0]} face="left" />
  </Move>
  <Pop at={at("walk")}><T x={960} y={150} size={86} bg="#16a34a" rotate={-3}>A morning walk</T></Pop>
</>; };

// 47  "Pip looked up and pointed."
const S47 = () => { const { at, frame } = useLine(); const up = frame >= at("up"); return <>
  <Meadow />
  <Bobo x={560} look={[1, 0]} />
  <Pip x={840} size={0.72} mood={up ? "surprised" : "happy"} pose={frame >= at("pointed") ? "point" : "idle"} look={up ? [0.6, -1] : [-1, 0]} />
  <Rocky x={1080} look={[-1, 0]} face="left" />
  <Flyers x={1500} y={170} s={0.35} />
  <Pop at={at("pointed")}><T x={1100} y={330} size={74} color="#fde047" stroke rotate={3}>Look up!</T></Pop>
</>; };

// 48  Pip: "Look! A turtle is flying in the sky!"
const S48 = () => { const { at, frame } = useLine(); const p = ease(frame, 0, 300); return <>
  <Meadow />
  <Bobo x={420} mood="surprised" look={[0.6, -1]} />
  <Pip x={680} size={0.72} mood="excited" pose="point" look={[0.6, -1]} jump={at("flying")} />
  <Rocky x={930} mood="surprised" look={[0.6, -1]} />
  <Flyers x={1300 + p * 140} y={200} s={0.45} />
  <Pop at={at("turtle")}><T x={1380} y={430} size={90} color="#fde047" stroke rotate={-3}>A flying turtle?!</T></Pop>
</>; };

// 49  Rocky: "Wow! Who thought of that? It's so clever!"
const S49 = () => { const { at } = useLine(); return <>
  <Meadow />
  <Bobo x={420} mood="excited" look={[0.6, -1]} />
  <Pip x={680} size={0.66} mood="excited" look={[0.6, -1]} />
  <Rocky x={930} size={0.74} mood="excited" pose="cheer" look={[0.6, -1]} jump={at("wow")} />
  <Flyers x={1480} y={200} s={0.45} />
  <Pop at={at("who")}><T x={1400} y={440} size={84} bg="#475569" rotate={3}>Who thought of that?</T></Pop>
  <Pop at={at("clever")}><T x={600} y={150} size={84} color="#fde047" stroke rotate={-3}>So clever!</T></Pop>
</>; };

// 50  "Kachu felt very proud. His cheeks puffed up."
const S50 = () => { const { at, frame } = useLine(); const pf = ease(frame, at("puffed"), 30); return <>
  <Close1 kachu={{ mood: "excited", look: [0, 1] }} puff={0.4 + pf * 0.6} />
  <Pop at={at("proud")}><T x={460} y={230} size={100} bg="#ca8a04" rotate={-3}>So proud!</T></Pop>
  <Sparkles x={960} y={520} at={at("proud")} spread={260} />
  <Pop at={at("puffed")}><T x={1500} y={260} size={80} color="#fbcfe8" stroke rotate={3}>Puff!</T></Pop>
</>; };

// 51  "He wanted to tell everyone that it was his idea."
const S51 = () => { const { at } = useLine(); return <>
  <Close1 kachu={{ mood: "excited", look: [-0.5, -0.5] }} puff={1} />
  <Thought x={420} y={300} w={460} h={300} at={at("tell")} tail={[820, 480]}>
    <div style={{ ...FULL, background: "#fef9c3" }} />
    <Icon name="bulb" x={230} y={130} size={140} color="#facc15" />
    <T x={230} y={250} size={56} color="#0e7490" maxWidth={440}>MY idea!</T>
  </Thought>
  <Pop at={at("idea")}><Sparkles x={420} y={300} spread={200} /></Pop>
</>; };

// 52  "Hansa looked at him and shook her head. Shh!"
const S52 = () => { const { at, frame } = useLine(); const shake = frame >= at("shook") && frame < at("shook") + 60 ? Math.sin((frame - at("shook")) / 3) * 8 : 0; return <>
  <SkyFly below="meadow" speed={3} />
  <Focus x={960} y={480} to={1.45} tx={960} ty={470}><div style={{ ...FULL, transform: `rotate(${shake * 0.3}deg)`, transformOrigin: "1300px 300px" }}><Flyers x={960} y={400} s={1} kachu={{ mood: "excited" }} /></div></Focus>
  <Show at={at("shh")}><Shake at={at("shh")} dur={12}><T x={1620} y={580} size={130} color="white" stroke rotate={-4}>Shh!</T></Shake></Show>
  <Pop at={at("shook")}><T x={360} y={620} size={70} bg="#64748b" rotate={3}>No talking!</T></Pop>
</>; };

// 53  "But Kachu just couldn't wait."
const S53 = () => { const { at, frame } = useLine(); const wig = Math.sin(frame / 3) * 6; return <>
  <SkyFly below="meadow" speed={3} />
  <Focus x={960} y={480} to={1.45} tx={960} ty={470}><Flyers x={960} y={400} s={1} krot={wig} kachu={{ mood: "excited", arms: [70 + wig * 6, 70 - wig * 6] }} /></Focus>
  <Pop at={at("couldn't")}><T x={960} y={140} size={96} bg="#dc2626" rotate={-3}>Can't wait!</T></Pop>
  <Pop at={at("wait")}><T x={1560} y={360} size={80} color="#fde047" stroke rotate={4}>Must... say...</T></Pop>
</>; };

// 54  Kachu: "It was my ideeeaaa...!"  (he opens his mouth: the stick stays with the geese, he starts to slip)
const S54 = () => { const { at, frame, dur } = useLine(); const slip = ease(frame, dur - 20, 20) * 80; return <>
  <SkyFly below="meadow" speed={3} />
  <Focus x={960} y={480} to={1.4} tx={960} ty={470}><Flyers x={960} y={400} s={1} kdrop={slip} kachu={{ mood: "excited", look: [0, 1] }} /></Focus>
  <Pop at={at("ideeeaaa")}><T x={1560} y={640} size={90} bg="#0e7490" rotate={-3}>It was MY idea!</T></Pop>
</>; };

// 55  "Oops! As soon as he opened his mouth, he let go of the stick!"
const S55 = () => { const { at, frame } = useLine(); const g = ease(frame, at("go"), 40); return <>
  <SkyFly below="meadow" speed={2} />
  <Flyers x={960} y={260} s={1} kdrop={80 + g * 120} kachu={{ mood: "surprised", look: [0, -1], arms: [150, 150] }} />
  <Show at={at("oops")}><Shake at={at("oops")} dur={14}><T x={460} y={200} size={130} color="#fde047" stroke rotate={-4}>OOPS!</T></Shake></Show>
  <Pop at={at("go")}><T x={1480} y={560} size={74} bg="#dc2626" rotate={3}>He let go!</T></Pop>
</>; };

// 56  "Down, down Kachu tumbled..."  (a quick, gentle tumble toward the soft meadow)
const S56 = () => { const { at, frame, dur } = useLine(); const p = clamp01(frame / dur); return <>
  <Meadow />
  <FlyGoose id="neela" bx={600} by={140} s={0.6} /><FlyGoose id="hansa" bx={900} by={136} s={0.6} phase={1} />
  <div style={{ ...FULL, transform: `rotate(${frame * 6}deg)`, transformOrigin: `${HAYX - 200 + p * 200}px ${150 + p * 380}px` }}>
    <Character id="kachu" x={HAYX - 200 + p * 200} y={150 + p * 380 + 120} size={0.36} mood="surprised" arms={[150, 150]} />
  </div>
  <Pop at={at("down")}><T x={560} y={420} size={96} bg="#7c3aed" rotate={-3}>Down, down...</T></Pop>
  <Pop at={at("tumbled")}><T x={560} y={580} size={70} color="#fde047" stroke rotate={3}>...to the soft hay!</T></Pop>
</>; };

// 57  "Plop! Right into a big, soft haystack."
const S57 = () => { const { at, frame } = useLine(); const pl = at("plop"); return <>
  <Meadow puff={pl} />
  {frame < pl && <Character id="kachu" x={HAYX} y={480 + clamp01(frame / Math.max(1, pl)) * 80} size={0.36} mood="surprised" arms={[150, 150]} />}
  {frame >= pl && <svg width={W} height={1080} style={FULL}><ellipse cx={HAYX - 30} cy={GY - 150} rx={46} ry={24} fill="#0e7490" stroke="#164e63" strokeWidth={4} /><path d={`M${HAYX - 66} ${GY - 160} l-26 -40 M${HAYX + 6} ${GY - 160} l26 -40`} stroke="#a3e635" strokeWidth={16} strokeLinecap="round" /></svg>}
  <Show at={pl}><Shake at={pl} dur={14}><T x={HAYX} y={220} size={140} color="#fde047" stroke rotate={-3}>PLOP!</T></Shake></Show>
  <Pop at={at("soft")}><T x={620} y={260} size={90} bg="#ca8a04" rotate={3}>Soft hay!</T></Pop>
</>; };

// 58  "Bobo, Pip and Rocky ran over."
const S58 = () => { const { at } = useLine(); return <>
  <Meadow />
  <svg width={W} height={1080} style={FULL}><ellipse cx={HAYX - 30} cy={GY - 150} rx={46} ry={24} fill="#0e7490" stroke="#164e63" strokeWidth={4} /><path d={`M${HAYX - 66} ${GY - 160} l-26 -40 M${HAYX + 6} ${GY - 160} l26 -40`} stroke="#a3e635" strokeWidth={16} strokeLinecap="round" /></svg>
  <Move at={0} dur={150} by={[620, 0]}>
    <Bobo x={160} size={0.68} walk mood="worried" look={[1, 0]} />
    <Pip x={360} size={0.62} walk mood="worried" look={[1, 0]} />
    <Rocky x={560} size={0.64} walk mood="worried" look={[1, 0]} />
  </Move>
  <Pop at={at("ran")}><T x={700} y={170} size={90} bg="#2563eb" rotate={-3}>Run, run!</T></Pop>
</>; };

// 59  Bobo: "Kachu! Are you okay?"
const S59 = () => { const { at } = useLine(); return <>
  <Meadow />
  <svg width={W} height={1080} style={FULL}><ellipse cx={HAYX - 30} cy={GY - 150} rx={46} ry={24} fill="#0e7490" stroke="#164e63" strokeWidth={4} /><path d={`M${HAYX - 66} ${GY - 160} l-26 -40 M${HAYX + 6} ${GY - 160} l26 -40`} stroke="#a3e635" strokeWidth={16} strokeLinecap="round" /></svg>
  <Bobo x={1000} size={0.74} mood="worried" pose="open" look={[1, -0.3]} />
  <Pip x={560} size={0.64} mood="worried" look={[1, -0.2]} />
  <Rocky x={780} size={0.66} mood="worried" look={[1, -0.2]} />
  <Pop at={at("okay")}><T x={700} y={170} size={96} bg="#2563eb" rotate={-3}>Are you okay?</T></Pop>
</>; };

// 60  "Kachu wiggled out of the hay. He had straw on his nose."
const S60 = () => { const { at, frame } = useLine(); const out = ease(frame, at("wiggled"), 50); const wig = Math.sin(frame / 3) * 8 * (1 - out); return <>
  <Meadow />
  <Bobo x={560} size={0.68} mood={out > 0.9 ? "surprised" : "worried"} look={[1, -0.2]} />
  <Pip x={340} size={0.6} mood="worried" look={[1, -0.2]} />
  <div style={{ ...FULL, transform: `translate(${wig}px, ${(1 - out) * 240}px)`, clipPath: `inset(0 0 ${1080 - (GY - 40) - out * 60}px 0)` }}>
    <Character id="kachu" x={HAYX - 300 * out} y={GY} size={0.7} mood="surprised" pose="open" look={[-1, 0]} face="left" />
  </div>
  {out > 0.5 && <Straw x={HAYX - 300 * out} size={0.7} />}
  <Pop at={at("straw")}><T x={1000} y={170} size={86} color="#fde047" stroke rotate={-3}>Straw on his nose!</T></Pop>
</>; };

// 61  Kachu: "I'm okay! The hay was soft and tickly."
const S61 = () => { const { at } = useLine(); return <>
  <Meadow />
  <Bobo x={560} size={0.68} mood="happy" look={[1, -0.2]} />
  <Pip x={340} size={0.6} mood="happy" look={[1, -0.2]} />
  <Rocky x={760} size={0.62} mood="happy" look={[1, -0.2]} />
  <Character id="kachu" x={1120} y={GY} size={0.7} mood="excited" pose="cheer" look={[-1, 0]} face="left" jump={at("okay")} />
  <Straw x={1120} size={0.7} />
  <Pop at={at("okay")}><T x={1120} y={150} size={96} bg="#16a34a" rotate={-3}>I'm okay!</T></Pop>
  <Pop at={at("tickly")}><T x={1600} y={330} size={84} color="#fde047" stroke rotate={4}>Tickly!</T></Pop>
</>; };

// 62  Neela: "Oh, Kachu! We were so worried!"  (the geese land beside him)
const MeadowFriends: React.FC<{ k?: Who; n?: Who; h?: Who; bobo?: Who; straw?: boolean }> = ({ k = {}, n = {}, h = {}, bobo = {}, straw = true }) => <>
  <Bobo x={330} size={0.66} mood="happy" look={[1, -0.2]} {...bobo} />
  <Character id="kachu" x={800} y={GY} size={0.7} mood="happy" look={[1, 0]} {...k} />
  {straw && <Straw x={800} size={0.7} />}
  <Character id="neela" x={1200} y={GY} size={0.66} face="left" look={[-1, 0]} mood="happy" {...n} />
  <Character id="hansa" x={1480} y={GY} size={0.66} face="left" look={[-1, 0]} mood="happy" {...h} />
</>;
const S62 = () => { const { at } = useLine(); return <>
  <Meadow />
  <MeadowFriends n={{ mood: "worried", pose: "open", at: 6 }} h={{ mood: "worried", at: 16 }} />
  <Pop at={at("worried")}><T x={1200} y={170} size={90} bg="#2563eb" rotate={-3}>So worried!</T></Pop>
  <Hearts x={1000} y={420} at={at("worried")} count={4} />
</>; };

// 63  Kachu: "I'm sorry. I talked when I should have been quiet."
const S63 = () => { const { at } = useLine(); return <>
  <Meadow />
  <MeadowFriends k={{ mood: "sad", look: [0, 0.5] }} n={{ mood: "neutral" }} h={{ mood: "neutral" }} bobo={{ mood: "neutral" }} />
  <Pop at={at("sorry")}><T x={800} y={170} size={96} bg="#7c3aed" rotate={-3}>I'm sorry.</T></Pop>
  <Pop at={at("quiet")}><T x={1300} y={340} size={74} color="#c7d2fe" stroke rotate={3}>I should be quiet...</T></Pop>
</>; };

// 64  Kachu: "I just wanted everyone to know it was my idea."
const S64 = () => { const { at } = useLine(); return <>
  <Meadow />
  <MeadowFriends k={{ mood: "thinking", pose: "shrug", look: [-0.5, -0.4] }} />
  <Pop at={at("idea")}><Icon name="bulb" x={800} y={190} size={150} color="#facc15" /></Pop>
  <Pop at={at("everyone")}><T x={1300} y={300} size={74} bg="#0e7490" rotate={3}>My idea...</T></Pop>
</>; };

// 65  Bobo: "It was a great idea, Kachu! Tell us later!"
const S65 = () => { const { at } = useLine(); return <>
  <Meadow />
  <MeadowFriends bobo={{ mood: "excited", pose: "cheer", jump: at("great") }} k={{ mood: "excited", look: [-1, -0.2], face: "left" }} />
  <Pop at={at("great")}><T x={700} y={170} size={96} bg="#16a34a" rotate={-3}>A great idea!</T></Pop>
  <Pop at={at("later")}><T x={1300} y={330} size={80} color="#fde047" stroke rotate={3}>Tell us later!</T></Pop>
  <Hearts x={560} y={420} at={at("great")} count={4} />
</>; };

// 66  Hansa: "Shall we try again?"
const S66 = () => { const { at } = useLine(); return <>
  <Meadow />
  <MeadowFriends h={{ pose: "open", mood: "happy" }} k={{ mood: "happy" }} />
  <Stick x1={1080} y1={GY - 20} x2={1600} y2={GY - 30} w={16} />
  <Pop at={at("again")}><T x={1300} y={170} size={96} bg="#64748b" rotate={3}>Try again?</T></Pop>
</>; };

// 67  "Kachu nodded. This time, he didn't even say yes!"
const S67 = () => { const { at, frame } = useLine(); const nd = frame >= at("nodded") && frame < at("nodded") + 70 ? Math.abs(Math.sin((frame - at("nodded")) / 6)) * 22 : 0; return <>
  <Meadow />
  <Bobo x={330} size={0.66} mood="happy" look={[1, -0.2]} />
  <Character id="neela" x={1200} y={GY} size={0.66} face="left" look={[-1, 0]} />
  <Character id="hansa" x={1480} y={GY} size={0.66} face="left" look={[-1, 0]} />
  <div style={{ ...FULL, transform: `translateY(${nd}px)` }}><Character id="kachu" x={800} y={GY} size={0.7} mood="happy" look={[1, 0.4]} /></div>
  <Pop at={at("nodded")}><T x={800} y={150} size={96} color="#fde047" stroke rotate={-3}>Nod, nod!</T></Pop>
  <Pop at={at("yes")}><T x={1340} y={300} size={74} bg="#0e7490" rotate={3}>Not even "yes"!</T></Pop>
</>; };

// 68  "Chomp! Kachu bit the stick. Flap, flap! Up they went again."
const S68 = () => { const { at, frame } = useLine(); const up = ease(frame, at("up"), 80); return <>
  <Meadow />
  <Bobo x={330} size={0.66} mood="excited" look={[1, -0.6]} />
  <Pip x={130} size={0.58} mood="excited" look={[1, -0.6]} />
  <Flyers x={1100} y={560 - up * 330} s={0.8} flap={frame >= at("flap") ? 1 : 0.15} bob={frame >= at("flap")} />
  <Show at={at("chomp")}><Shake at={at("chomp")} dur={12}><T x={600} y={150} size={110} color="#fde047" stroke rotate={-3}>CHOMP!</T></Shake></Show>
  <Pop at={at("flap")}><T x={1600} y={150} size={96} color="#a5f3fc" stroke rotate={3}>Flap, flap!</T></Pop>
</>; };

// 69  Pip: "Go, Kachu, go! You can do it!"
const S69 = () => { const { at } = useLine(); return <>
  <Meadow />
  <Bobo x={420} mood="excited" look={[0.6, -1]} pose="cheer" />
  <Pip x={680} size={0.72} mood="excited" pose="cheer" look={[0.6, -1]} jump={at("go")} />
  <Rocky x={930} mood="excited" look={[0.6, -1]} />
  <Flyers x={1440} y={210} s={0.5} />
  <Pop at={at("go")}><T x={1400} y={460} size={100} color="#fde047" stroke rotate={-3}>Go, Kachu, go!</T></Pop>
  <Pop at={at("do")}><T x={620} y={150} size={74} bg="#db2777" rotate={3}>You can do it!</T></Pop>
</>; };

// 70  Rocky: "Kachu! Was it your idea?"
const S70 = () => { const { at } = useLine(); return <>
  <Meadow />
  <Pip x={560} mood="excited" look={[0.6, -1]} />
  <Rocky x={840} size={0.76} mood="excited" pose="point" look={[0.6, -1]} />
  <Flyers x={1440} y={210} s={0.5} />
  <Pop at={at("idea")}><T x={1400} y={460} size={86} bg="#475569" rotate={3}>Your idea?</T></Pop>
</>; };

// 71  "Kachu wanted to answer. But he just smiled, and held on tight."
const S71 = () => { const { at, frame } = useLine(); return <>
  <Close1 kachu={{ mood: frame >= at("smiled") ? "happy" : "thinking", look: [0, 1] }} />
  <Pop at={at("answer")}><T x={460} y={240} size={84} color="#c7d2fe" stroke rotate={-3}>Shh...</T></Pop>
  <Pop at={at("smiled")}><Sparkles x={960} y={520} spread={200} /></Pop>
  <Pop at={at("tight")}><T x={1480} y={250} size={90} bg="#16a34a" rotate={3}>Hold on tight!</T></Pop>
</>; };

// 72  "Over the hills they flew, until they saw something shiny and blue."
const S72 = () => { const { at, frame } = useLine(); const lk = ease(frame, at("shiny"), 80); return <>
  <SkyFly time="morning" below="lake" speed={4} lake={lk} />
  <Flyers x={860} y={330} s={0.9} kachu={{ look: [1, 1], mood: frame >= at("shiny") ? "excited" : "happy" }} />
  <Pop at={at("hills")}><T x={600} y={130} size={84} bg="#16a34a" rotate={-3}>Over the hills!</T></Pop>
  <Pop at={at("blue")}><T x={1500} y={640} size={80} color="#93c5fd" stroke rotate={3}>Shiny and blue!</T></Pop>
</>; };

// 73  Neela: "Lily Lake!"
const S73 = () => { const { at } = useLine(); return <>
  <Lake />
  <Flyers x={700} y={260} s={0.7} />
  <Pop at={at("lily")}><T x={1300} y={240} size={130} bg="#db2777" rotate={-3}>Lily Lake!</T></Pop>
  <Sparkles x={1180} y={680} at={at("lake")} spread={420} color="#bfdbfe" count={10} />
</>; };

// 74  "They landed softly by the water. Kachu let go of the stick."
const S74 = () => { const { at, frame } = useLine(); const d = ease(frame, 0, at("water") + 20); const go = frame >= at("go"); return <>
  <Lake />
  {d < 1 ? <Flyers x={500 + d * 300} y={200 + d * 260} s={0.7} flap={1 - d * 0.7} />
    : <>
      <Character id="neela" x={420} y={GY} size={0.6} look={[1, 0]} />
      <Character id="hansa" x={1180} y={GY} size={0.6} face="left" look={[-1, 0]} />
      <Character id="kachu" x={800} y={GY} size={0.64} mood="excited" pose={go ? "cheer" : "idle"} look={[0, 0.2]} />
      {!go ? <Stick x1={vp(420, GY, 0.6, "right", 100, 128)[0]} y1={vp(420, GY, 0.6, "right", 100, 128)[1]} x2={vp(1180, GY, 0.6, "left", 100, 128)[0]} y2={vp(1180, GY, 0.6, "left", 100, 128)[1]} />
        : <Stick x1={560} y1={GY + 20} x2={1060} y2={GY + 10} w={16} />}
    </>}
  <Pop at={at("landed")}><T x={1300} y={160} size={84} bg="#0284c7" rotate={3}>Soft landing!</T></Pop>
  <Pop at={at("go")}><T x={800} y={330} size={74} color="#fde047" stroke rotate={-3}>Let go!</T></Pop>
</>; };

// 75  "A wise old turtle was resting by the lily pads. It was Tula!"
const S75 = () => { const { at } = useLine(); return <>
  <Lake />
  <Character id="kachu" x={760} y={GY} size={0.64} mood="surprised" look={[1, 0]} />
  <Character id="tula" x={1380} y={GY} size={0.68} mood="happy" look={[-1, 0]} face="left" at={at("turtle")} />
  <Pop at={at("tula")}><T x={1380} y={210} size={110} color="#4ade80" stroke rotate={-3}>Tula!</T></Pop>
  <Pop at={at("wise")}><T x={1380} y={370} size={70} bg="#15803d" rotate={3}>A wise old turtle</T></Pop>
</>; };

// 76  Tula: "Welcome to Lily Lake, little one! You held on so well."
const S76 = () => { const { at } = useLine(); return <>
  <Lake />
  <Character id="neela" x={360} y={GY} size={0.56} look={[1, 0]} />
  <Character id="kachu" x={720} y={GY} size={0.64} mood="excited" look={[1, 0]} />
  <Character id="tula" x={1280} y={GY} size={0.7} mood="happy" pose="open" look={[-1, 0]} face="left" />
  <Character id="hansa" x={1620} y={GY} size={0.56} face="left" look={[-1, 0]} />
  <Pop at={at("welcome")}><T x={960} y={160} size={96} bg="#db2777" rotate={-3}>Welcome!</T></Pop>
  <Pop at={at("held")}><T x={1000} y={320} size={74} color="#fde047" stroke rotate={3}>You held on so well!</T></Pop>
  <Hearts x={720} y={420} at={at("held")} count={3} />
</>; };

// 77  Kachu: "Thank you! Now can I talk? Because I have SO much to tell you!"
const S77 = () => { const { at } = useLine(); return <>
  <Lake />
  <Character id="kachu" x={800} y={GY} size={0.74} mood="excited" pose="cheer" look={[0.4, -0.2]} jump={at("talk")} />
  <Character id="tula" x={1380} y={GY} size={0.66} mood="happy" look={[-1, 0]} face="left" />
  <Pop at={at("talk")}><T x={1380} y={170} size={86} bg="#0e7490" rotate={3}>Now can I talk?</T></Pop>
  <Chatter x={800} y={480} at={at("much")} icons={["sun", "kite", "star", "heart", "flower"]} />
</>; };

// 78  "Everyone laughed, and Kachu laughed loudest of all."
const S78 = () => { const { at, frame } = useLine(); const l = at("laughed"), l2 = at("laughed", 2); return <>
  <Lake />
  <Character id="neela" x={360} y={GY} size={0.56} mood="excited" look={[1, 0]} jump={l} />
  <Character id="kachu" x={760} y={GY} size={0.7} mood="excited" pose="cheer" look={[0, -0.3]} jump={l2} />
  <Character id="tula" x={1220} y={GY} size={0.62} mood="excited" look={[-1, 0]} face="left" />
  <Character id="hansa" x={1580} y={GY} size={0.56} face="left" mood="excited" look={[-1, 0]} jump={l + 8} />
  <Pop at={l}><T x={1400} y={200} size={100} color="#fde047" stroke rotate={4}>Ha ha ha!</T></Pop>
  {frame >= l2 && <Pop at={l2}><T x={760} y={150} size={90} bg="#0e7490" rotate={-3}>Loudest of all!</T></Pop>}
</>; };

// 79  "Then Kachu slid into the cool, blue water. Splash!"
const S79 = () => { const { at, frame } = useLine(); const sl = ease(frame, at("slid"), at("splash") - at("slid")); const inW = frame >= at("splash"); return <>
  <Lake ripple={at("splash")} />
  <Character id="tula" x={1500} y={GY} size={0.62} mood="happy" look={[-1, 0]} face="left" />
  <div style={{ ...FULL, clipPath: inW ? `inset(0 0 ${1080 - 735}px 0)` : undefined }}>
    <Character id="kachu" x={1000 - sl * 60} y={GY - sl * 40 + (inW ? 60 : 0)} size={0.64} mood="excited" pose="cheer" look={[-1, 0]} face="left" />
  </div>
  <Show at={at("splash")}><Shake at={at("splash")} dur={14}><T x={600} y={260} size={130} color="#bfdbfe" stroke rotate={-4}>SPLASH!</T></Shake></Show>
  <Pop at={at("cool")}><T x={1300} y={170} size={74} bg="#0284c7" rotate={3}>Cool, blue water!</T></Pop>
</>; };

// 80  Kachu: "Hansa, Neela, thank you for helping me!"  (Kachu in the water)
const InLake: React.FC<{ x?: number; mood?: Mood; pose?: Pose }> = ({ x = 1000, mood = "excited", pose = "wave" }) => (
  <div style={{ ...FULL, clipPath: `inset(0 0 ${1080 - 735}px 0)` }}><Character id="kachu" x={x} y={GY + 60} size={0.64} mood={mood} pose={pose} look={[-0.6, -0.2]} face="left" /></div>
);
const S80 = () => { const { at } = useLine(); return <>
  <Lake />
  <InLake />
  <Character id="neela" x={420} y={GY} size={0.62} mood="excited" look={[1, 0]} />
  <Character id="hansa" x={650} y={GY} size={0.62} mood="excited" look={[1, 0]} />
  <Pop at={at("thank")}><T x={1000} y={170} size={100} bg="#db2777" rotate={-3}>Thank you!</T></Pop>
  <Hearts x={700} y={360} at={at("thank")} count={5} />
</>; };

// 81  Bobo: "Think before you speak! Sometimes, it's best to hold on and stay quiet."  (the lesson)
const S81 = () => { const { at } = useLine(); return <>
  <Lake />
  <InLake x={1650} pose="cheer" />
  <Bobo x={300} size={0.76} mood="excited" pose="cheer" look={[0.4, -0.2]} jump={at("speak")} />
  <T x={980} y={150} size={80} bg="#db2777" rotate={-2} at={at("think")}>Think before</T>
  <Pop at={at("speak")}><T x={980} y={300} size={110} color="#fde047" stroke rotate={2}>you speak!</T></Pop>
  <Pop at={at("quiet")}><T x={980} y={480} size={70} bg="#2563eb" rotate={-2}>Hold on and stay quiet</T></Pop>
  <Sparkles x={980} y={300} at={at("speak")} spread={420} count={10} />
</>; };

// 82  Bobo: "Little explorers, when is it a good time for YOU to stay quiet?"
const S82 = () => { const { at } = useLine(); return <>
  <Lake />
  <Bobo x={620} size={0.9} mood="excited" pose="point" look={[0, 0.4]} />
  <Pop at={at("you")}><T x={1300} y={200} size={100} bg="#7c3aed" rotate={-3}>And YOU?</T></Pop>
  <Pop at={at("quiet")}><T x={1300} y={380} size={76} color="#fde047" stroke rotate={2}>When is it time for quiet?</T></Pop>
  <Pop at={at("quiet")}><T x={1300} y={540} size={90} color="#c7d2fe" stroke>Shh...</T></Pop>
</>; };

// 83  Bobo: "Bye-bye, little explorers! See you in the next story!"
const S83 = () => { const { at } = useLine(); return <>
  <Lake />
  <InLake x={1000} />
  <TitleSign x={1450} y={300} />
  <Bobo x={480} size={0.86} mood="excited" pose="wave" look={[0.3, 0.2]} jump={at("next")} />
  <Pop at={at("bye-bye")}><T x={1450} y={640} size={90} bg="#db2777" rotate={-2}>Bye-bye!</T></Pop>
  <Sparkles x={1450} y={300} at={at("story")} spread={380} count={10} color="#fef08a" />
</>; };

/* ============================== thumbnail art (no text) ============================== */

const ThumbArt: React.FC = () => <>
  <SkyFly below="meadow" speed={0} />
  <Hay x={1600} y={1060} s={0.9} />
  <AbsoluteFill style={{ transform: "scale(1.65)", transformOrigin: "1320px 470px" }}><Flyers x={1320} y={360} s={0.8} bob={false} kachu={{ mood: "excited", look: [-0.3, -0.2] }} /></AbsoluteFill>
  <Sparkles x={1320} y={640} spread={300} color="#fef08a" />
</>;

export default episode({
  id: "x06",
  timing,
  world: "story",
  wide: true,
  accent: "#a3e635",
  flags: {},
  musicVolume: 0.1,
  thumb: { art: ThumbArt, title: "Don't Say a Word!", sub: "A turtle who flew", side: "left", color: "#a3e635" },
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27, S28, S29,
    S30, S31, S32, S33, S34, S35, S36, S37, S38, S39, S40, S41, S42, S43, S44, S45, S46, S47, S48, S49, S50, S51, S52, S53, S54, S55, S56, S57, S58, S59,
    S60, S61, S62, S63, S64, S65, S66, S67, S68, S69, S70, S71, S72, S73, S74, S75, S76, S77, S78, S79, S80, S81, S82, S83],
});
