// x12: Bobo the Story Explorer, Episode 12: "Mimi, Billu and the Monkey Judge"  (16:9 long video, daily run 2026-12-27)
// PANCHATANTRA SERIES #7: the classic tale from India of the two cats and the monkey judge (cousin of the Panchatantra's
// "The Cat as Judge"), kid-safe. Mimi and her stripy best friend Billu help Granny Bear in her windy garden and get one big
// honey cake "to share nicely". Under the big banyan tree on the hill Billu breaks it, one piece is bigger, and the two
// friends squabble (each "fix" makes the other piece bigger). Kapi, a cheeky monkey with round glasses, swings down: "I'm the
// fairest judge in the whole forest!" On his shiny scale the heavier side gets a bite, nom, then the other side, nom, nom...
// until only two crumbs are left. The friends see what fighting cost them, say sorry and giggle at their crumbs. Kapi blushes,
// says sorry and brings bananas; back in Granny's kitchen everyone bakes a banana honey cake, and Granny shows the clever way to
// share: one friend cuts, the other picks first. Slices for everyone by the warm lamplight.
// Original softened: nobody is tricked on purpose (Kapi just gets too hungry and says sorry), nobody is mocked.
// Line 0 = Bobo's hook question (Aryan's rule), then the greeting. Places (new): Granny's kitchen on a windy AFTERNOON and by
// evening LAMPLIGHT, Granny's windy garden, the big banyan tree on the hill on a golden afternoon.
// Frame 1920x1080, feet on GY = 800, captions y 846-1046. Props for the Short (e28) exported.
import React, { useId } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import timing from "../timing/x12.json";
import { episode, useLine, Character, Icon, Sparkles, Hearts, Shake, Pop, Counter, ease } from "../kit";
import type { Mood, Pose } from "../kit";
import { TitleSign } from "./x01";
import { T, Focus, SVG } from "./x11";
import type { P } from "./x11";
import { Over } from "./x07";
import { mixHex } from "./x08";
import { Thought, StarField } from "./x05";

const FULL: React.CSSProperties = { position: "absolute", inset: 0 };
const W = 1920, H = 1080, GY = 800;
const rnd = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** value that moves a -> b between local frames t0 and t0 + d */
export const tw = (f: number, a: number, b: number, t0: number, d = 18) => mix(a, b, ease(f, t0, d));
/** a little wobble that dies out after frame t0 */
export const wob = (f: number, t0: number, amp = 6) => f < t0 ? 0 : Math.sin((f - t0) / 3.2) * amp * Math.exp(-(f - t0) / 22);
export type Who = Partial<{ x: number; y: number; size: number; mood: Mood; pose: Pose; look: P; face: "left" | "right"; holding: string; walk: boolean; jump: number; at: number; out: number; arms: [number, number]; talk: boolean; earTilt: number; puff: number }>;

/* ============================== skies ============================== */
export type Sk = "day" | "gold" | "eve";
export const SKY: Record<Sk, string> = {
  day: "linear-gradient(180deg, #5ec2f2 0%, #a8e2fb 60%, #e9fbd5 100%)",
  gold: "linear-gradient(180deg, #74c3ee 0%, #bfe3f3 38%, #fde3a7 72%, #fdd58a 100%)",
  eve: "linear-gradient(180deg, #1e3a8a 0%, #5b3fae 55%, #f0a0c8 100%)",
};
export const Puff: React.FC<{ x: number; y: number; s?: number; c?: string; o?: number }> = ({ x, y, s = 1, c = "white", o = 0.95 }) => (
  <svg width={300 * s} height={130 * s} viewBox="0 0 300 130" style={{ position: "absolute", left: x - 150 * s, top: y - 65 * s, overflow: "visible", opacity: o }}>
    <path d="M40 118 A44 44 0 0 1 56 40 A62 62 0 0 1 170 26 A52 52 0 0 1 258 62 A32 32 0 0 1 256 118 Z" fill={c} />
  </svg>
);
/** Leaves blowing across in the wind (left to right). */
export const Leaves: React.FC<{ n?: number; y0?: number; y1?: number; amount?: number; seed?: number; x0?: number; w?: number; size?: number }> = ({ n = 10, y0 = 120, y1 = 700, amount = 1, seed = 1, x0 = 0, w = W, size = 1 }) => {
  const f = useCurrentFrame(); if (amount <= 0) return null;
  return <>{Array.from({ length: n }, (_, i) => {
    const sp = 4 + rnd(i + seed) * 5, x = x0 + ((f * sp + rnd(i + seed * 3) * (w + 200)) % (w + 200)) - 100;
    const y = mix(y0, y1, rnd(i + seed + 9)) + Math.sin(f / 12 + i) * 30;
    return <div key={i} style={{ position: "absolute", left: x, top: y, width: 34 * size, height: 18 * size, borderRadius: "60% 10% 60% 10%", background: ["#f59e0b", "#84cc16", "#fb923c", "#facc15"][i % 4], border: "3px solid rgba(120,53,15,0.55)", opacity: amount, transform: `rotate(${f * 6 + i * 40}deg)` }} />;
  })}</>;
};

/* ============================== props (also used in e28) ============================== */
/** The big round honey cake on a plate, side view. (x, y) = bottom of the plate. */
export const HoneyCakeG: React.FC<{ x: number; y: number; s?: number; banana?: boolean }> = ({ x, y, s = 1, banana }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={175} ry={26} fill="#f8fafc" stroke="#94a3b8" strokeWidth={5} />
    <path d="M-130 -120 V-12 Q0 22 130 -12 V-120 Z" fill={banana ? "#f6c453" : "#fbbf24"} stroke="#92400e" strokeWidth={6} strokeLinejoin="round" />
    <path d="M-130 -68 Q0 -36 130 -68 V-52 Q0 -20 -130 -52 Z" fill="#fef3c7" />
    <ellipse cx={0} cy={-120} rx={130} ry={30} fill="#f59e0b" stroke="#92400e" strokeWidth={6} />
    {[-96, -44, 22, 84].map((dx, i) => <path key={dx} d={`M${dx - 11} ${-104 + Math.abs(dx) * 0.12} V${-84 + (i % 2) * 14 + Math.abs(dx) * 0.12} a11 11 0 0 0 22 0 V${-104 + Math.abs(dx) * 0.12} Z`} fill="#f59e0b" />)}
    <ellipse cx={-50} cy={-128} rx={42} ry={8} fill="white" opacity={0.5} />
    {banana ? [-60, 0, 60].map((bx) => <g key={bx}><ellipse cx={bx} cy={-124} rx={22} ry={9} fill="#fef9c3" stroke="#ca8a04" strokeWidth={3} /><circle cx={bx} cy={-124} r={3} fill="#a16207" /></g>)
      : [[-60, -126], [8, -132], [64, -122]].map(([fx, fy]) => <g key={fx}>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={fx + Math.cos((a * Math.PI) / 180) * 8} cy={fy + Math.sin((a * Math.PI) / 180) * 5} r={6} fill="#fef3c7" stroke="#d97706" strokeWidth={1.5} />)}<circle cx={fx} cy={fy} r={4} fill="#ea580c" /></g>)}
  </g>
);
export const HoneyCake: React.FC<{ x: number; y: number; s?: number; banana?: boolean }> = (p) => <SVG><HoneyCakeG {...p} /></SVG>;

/** One piece of the honey cake, side view. amt 1 = half a cake; 0.04 = a crumb. (x, y) = bottom centre. bite = bites taken. */
export const PieceG: React.FC<{ x: number; y: number; s?: number; amt: number; bite?: number }> = ({ x, y, s = 1, amt, bite = 0 }) => {
  const id = "pc" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const a = Math.max(0.01, amt), w = 150 * Math.sqrt(a), h = 120 * Math.pow(a, 0.4), r = Math.min(18, w * 0.2);
  const bites = Array.from({ length: Math.min(3, bite) }, (_, k) => [[w / 2, -h], [-w / 2, -h], [0, -h - h * 0.15]][k]);
  const br = Math.min(w, h) * 0.32;
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs><mask id={id}><rect x={-w} y={-h * 2} width={w * 2} height={h * 3} fill="white" />{bites.map(([bx, by], k) => <circle key={k} cx={bx} cy={by} r={br} fill="black" />)}</mask></defs>
    <g mask={`url(#${id})`}>
      <rect x={-w / 2} y={-h} width={w} height={h} rx={r} fill="#fbbf24" stroke="#92400e" strokeWidth={Math.max(2, 5 * Math.sqrt(a))} />
      <rect x={-w / 2 + 3} y={-h * 0.55} width={w - 6} height={h * 0.14} fill="#fef3c7" />
      <path d={`M${-w / 2} ${-h + r} Q${-w / 2} ${-h} ${-w / 2 + r} ${-h} H${w / 2 - r} Q${w / 2} ${-h} ${w / 2} ${-h + r} V${-h * 0.72} H${-w / 2} Z`} fill="#f59e0b" stroke="#92400e" strokeWidth={Math.max(2, 5 * Math.sqrt(a))} strokeLinejoin="round" />
      {a > 0.2 && <ellipse cx={-w * 0.18} cy={-h * 0.9} rx={w * 0.16} ry={h * 0.05} fill="white" opacity={0.5} />}
    </g>
  </g>;
};
export const Piece: React.FC<{ x: number; y: number; s?: number; amt: number; bite?: number }> = (p) => <SVG><PieceG {...p} /></SVG>;

/** Kapi's little shiny balance scale. (x, y) = bottom of the stand. tilt deg, + = LEFT side down. L / R = piece on each pan. */
export const ScaleG: React.FC<{ x: number; y: number; s?: number; tilt?: number; L?: number; R?: number; bL?: number; bR?: number; ps?: number }> = ({ x, y, s = 1, tilt = 0, L = 0, R = 0, bL = 0, bR = 0, ps = 0.8 }) => {
  const top = -320, half = 230, t = (tilt * Math.PI) / 180;
  const le: P = [-half * Math.cos(t), top + half * Math.sin(t)], re: P = [half * Math.cos(t), top - half * Math.sin(t)];
  const pan = (e: P, amt: number, bite: number, k: number) => <g key={k}>
    <path d={`M${e[0]} ${e[1]} L${e[0] - 70} ${e[1] + 120} M${e[0]} ${e[1]} L${e[0] + 70} ${e[1] + 120}`} stroke="#a16207" strokeWidth={4} />
    {amt > 0 && <PieceG x={e[0]} y={e[1] + 118} amt={amt} bite={bite} s={ps} />}
    <path d={`M${e[0] - 86} ${e[1] + 118} Q${e[0]} ${e[1] + 160} ${e[0] + 86} ${e[1] + 118} Z`} fill="#fbbf24" stroke="#92400e" strokeWidth={5} strokeLinejoin="round" />
    <path d={`M${e[0] - 60} ${e[1] + 126} Q${e[0]} ${e[1] + 140} ${e[0] + 30} ${e[1] + 128}`} stroke="#fef9c3" strokeWidth={5} fill="none" strokeLinecap="round" />
  </g>;
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={110} ry={22} fill="#d97706" stroke="#92400e" strokeWidth={5} />
    <rect x={-14} y={top} width={28} height={-top} rx={10} fill="#fbbf24" stroke="#92400e" strokeWidth={5} />
    <path d={`M${le[0]} ${le[1]} L${re[0]} ${re[1]}`} stroke="#92400e" strokeWidth={20} strokeLinecap="round" />
    <path d={`M${le[0]} ${le[1]} L${re[0]} ${re[1]}`} stroke="#fbbf24" strokeWidth={11} strokeLinecap="round" />
    <circle cx={0} cy={top} r={24} fill="#fde047" stroke="#92400e" strokeWidth={5} />
    <circle cx={-7} cy={top - 7} r={6} fill="white" opacity={0.8} />
    {pan(le, L, bL, 0)}{pan(re, R, bR, 1)}
  </g>;
};
export const Scale: React.FC<React.ComponentProps<typeof ScaleG>> = (p) => <SVG><ScaleG {...p} /></SVG>;

/** A bunch of sweet bananas. (x, y) = the stem. */
export const BananasG: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {[-38, -14, 10, 34].map((a, i) => <g key={a} transform={`rotate(${a})`}><path d="M0 0 Q-34 62 6 118 Q40 128 34 116 Q2 70 16 4 Z" fill={i % 2 ? "#fde047" : "#facc15"} stroke="#a16207" strokeWidth={5} strokeLinejoin="round" /><path d="M30 114 l6 8" stroke="#713f12" strokeWidth={6} strokeLinecap="round" /></g>)}
    <rect x={-10} y={-26} width={20} height={32} rx={6} fill="#65a30d" stroke="#3f6212" strokeWidth={4} />
  </g>
);
export const Bananas: React.FC<{ x: number; y: number; s?: number; rot?: number }> = (p) => <SVG><BananasG {...p} /></SVG>;

/** Top view of the cake (cut scene). cut 0..1 draws the line down the middle, split 0..1 moves the halves apart, slices = extra cuts. */
export const TopCake: React.FC<{ x: number; y: number; r?: number; cut?: number; split?: number; slices?: number }> = ({ x, y, r = 230, cut = 0, split = 0, slices = 0 }) => {
  const half = (side: -1 | 1) => <g transform={`translate(${side * split * 46} 0)`}>
    <path d={`M0 ${-r} A${r} ${r} 0 0 ${side === 1 ? 1 : 0} 0 ${r} Z`} fill="#f6c453" stroke="#92400e" strokeWidth={8} strokeLinejoin="round" />
    <path d={`M0 ${-r * 0.82} A${r * 0.82} ${r * 0.82} 0 0 ${side === 1 ? 1 : 0} 0 ${r * 0.82} Z`} fill="#f59e0b" opacity={0.85} />
    {[0.3, 0.55].map((u) => <path key={u} d={`M0 ${-r * u} A${r * u} ${r * u} 0 0 ${side === 1 ? 1 : 0} 0 ${r * u}`} fill="none" stroke="#fde68a" strokeWidth={8} />)}
    {[[0.55, -40], [0.6, 30], [0.4, 80]].map(([u, a], k) => <g key={k}><ellipse cx={side * Math.cos((a * Math.PI) / 180) * r * u} cy={Math.sin((a * Math.PI) / 180) * r * u} rx={24} ry={11} fill="#fef9c3" stroke="#ca8a04" strokeWidth={3} /></g>)}
  </g>;
  const ang = [-50, 50, 140];
  return <SVG><g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={r * 0.12} rx={r * 1.25} ry={r * 1.2} fill="#f8fafc" stroke="#94a3b8" strokeWidth={6} />
    {half(-1)}{half(1)}
    {cut > 0 && split < 0.05 && <line x1={0} y1={-r} x2={0} y2={-r + 2 * r * cut} stroke="#92400e" strokeWidth={8} strokeLinecap="round" />}
    {ang.map((a, k) => { const p = clamp01(slices * 3 - k); if (p <= 0) return null; const sx = (a < 90 ? 1 : -1) * split * 46; return <line key={a} x1={sx} y1={0} x2={sx + Math.cos((a * Math.PI) / 180) * r * p} y2={Math.sin((a * Math.PI) / 180) * r * p} stroke="#92400e" strokeWidth={7} strokeLinecap="round" />; })}
  </g></SVG>;
};

/** Mixing bowl with a spoon (stir = local frame counter). */
const Bowl: React.FC<{ x: number; y: number; s?: number; stir?: number }> = ({ x, y, s = 1, stir = 0 }) => (
  <SVG><g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform={`rotate(${Math.sin(stir / 6) * 22} 0 -40)`}><rect x={-9} y={-170} width={18} height={140} rx={8} fill="#d6a76a" stroke="#7c4a1e" strokeWidth={4} /></g>
    <ellipse cx={0} cy={-40} rx={150} ry={34} fill="#fde68a" stroke="#1e40af" strokeWidth={6} />
    {[0, 1, 2].map((k) => <path key={k} d={`M${-90 + k * 60} -40 q20 ${-12 + Math.sin(stir / 5 + k) * 8} 40 0`} stroke="#f59e0b" strokeWidth={6} fill="none" strokeLinecap="round" />)}
    <path d="M-150 -40 Q-140 60 0 66 Q140 60 150 -40 Q0 -6 -150 -40 Z" fill="#60a5fa" stroke="#1e40af" strokeWidth={6} />
    <path d="M-110 0 Q0 30 110 0" stroke="#bfdbfe" strokeWidth={8} fill="none" strokeLinecap="round" />
  </g></SVG>
);
/** Mimi's little rake and the heavy blue watering can. */
const Rake: React.FC<{ x: number; y: number; rot?: number; s?: number }> = ({ x, y, rot = 0, s = 1 }) => (
  <SVG><g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-6} y={-260} width={12} height={250} rx={6} fill="#d6a76a" stroke="#7c4a1e" strokeWidth={4} />
    <path d="M-60 -10 H60" stroke="#64748b" strokeWidth={10} strokeLinecap="round" />
    {[-54, -27, 0, 27, 54].map((tx) => <path key={tx} d={`M${tx} -10 V18`} stroke="#64748b" strokeWidth={7} strokeLinecap="round" />)}
  </g></SVG>
);
const Can: React.FC<{ x: number; y: number; rot?: number; s?: number; drops?: boolean }> = ({ x, y, rot = 0, s = 1, drops }) => {
  const f = useCurrentFrame();
  return <SVG><g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M60 -60 L150 -120 L158 -108 L76 -40 Z" fill="#3b82f6" stroke="#1e3a8a" strokeWidth={5} strokeLinejoin="round" />
    <ellipse cx={154} cy={-116} rx={14} ry={20} fill="#93c5fd" stroke="#1e3a8a" strokeWidth={4} transform="rotate(-30 154 -116)" />
    <path d="M-70 -110 Q-110 -60 -70 -20" stroke="#1e3a8a" strokeWidth={14} fill="none" strokeLinecap="round" />
    <rect x={-70} y={-130} width={140} height={130} rx={22} fill="#3b82f6" stroke="#1e3a8a" strokeWidth={6} />
    <path d="M-50 -100 V-30" stroke="#93c5fd" strokeWidth={10} strokeLinecap="round" />
    {drops && [0, 1, 2].map((k) => { const t = ((f / 18) + k / 3) % 1; return <ellipse key={k} cx={168 + t * 30} cy={-100 + t * 120} rx={7} ry={10} fill="#60a5fa" opacity={1 - t} />; })}
  </g></SVG>;
};
/** Granny's apron (drawn in the character's 200x270 space, with Over). */
const ApronArt: React.FC = () => <g>
  <path d="M68 196 H132 L142 252 Q100 262 58 252 Z" fill="#fdf2f8" stroke="#db2777" strokeWidth={4} strokeLinejoin="round" />
  <path d="M84 218 H116 V238 Q100 244 84 238 Z" fill="#fbcfe8" stroke="#db2777" strokeWidth={3} />
  <path d="M68 198 Q100 206 132 198" stroke="#db2777" strokeWidth={5} fill="none" />
  {[80, 100, 120].map((dx) => <circle key={dx} cx={dx} cy={249} r={3} fill="#f472b6" />)}
</g>;
/** Pink cheeks (Kapi blushing), in the character's space. */
const BlushArt: React.FC<{ o: number }> = ({ o }) => <g opacity={o}><ellipse cx={52} cy={128} rx={17} ry={11} fill="#f43f5e" opacity={0.6} /><ellipse cx={148} cy={128} rx={17} ry={11} fill="#f43f5e" opacity={0.6} /></g>;
/** Crumbs falling (sound-of-grumbling moments). */
const CrumbRain: React.FC<{ x: number; y: number; n?: number; spread?: number; at?: number }> = ({ x, y, n = 10, spread = 160, at = 0 }) => {
  const f = useCurrentFrame(); if (f < at) return null;
  return <SVG>{Array.from({ length: n }, (_, i) => { const t = clamp01((f - at - i * 3) / 30); if (t <= 0) return null; const dx = (rnd(i + 4) - 0.5) * spread * 2; return <rect key={i} x={x + dx * t - 7} y={y - 40 * Math.sin(t * Math.PI) + t * 90} width={14} height={11} rx={3} fill={i % 3 ? "#fbbf24" : "#f59e0b"} stroke="#92400e" strokeWidth={2.5} transform={`rotate(${i * 37 + f * 4} ${x + dx * t} ${y + t * 90})`} />; })}</SVG>;
};
/** Little "nom" crumb burst at a point. */
const NomBurst: React.FC<{ x: number; y: number; at: number }> = ({ x, y, at }) => {
  const f = useCurrentFrame(); if (f < at || f > at + 34) return null; const t = (f - at) / 34;
  return <SVG>{Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2; return <rect key={i} x={x + Math.cos(a) * 80 * t - 6} y={y + Math.sin(a) * 60 * t + t * t * 60 - 6} width={12} height={10} rx={3} fill="#fbbf24" stroke="#92400e" strokeWidth={2} opacity={1 - t} />; })}</SVG>;
};

/* ============================== places ============================== */
/** Granny Bear's windy garden: cottage on the left, fence, apple tree on the right. pile = Mimi's leaf pile 0..1. */
export const Yard: React.FC<{ wind?: number; pile?: number; scatter?: number; children?: React.ReactNode }> = ({ wind = 1, pile = 0, scatter = 1, children }) => {
  const f = useCurrentFrame(); const sw = Math.sin(f / 18) * 3 * wind;
  return <AbsoluteFill>
    <div style={{ ...FULL, background: SKY.day }} />
    <div style={{ position: "absolute", left: 1640 - 70, top: 70, width: 140, height: 140, borderRadius: "50%", background: "#fde047", border: "6px solid #facc15" }} />
    <Puff x={(300 + f * 1.6 * wind) % 2300 - 200} y={130} s={0.7} /><Puff x={(1200 + f * 1.1 * wind) % 2300 - 200} y={230} s={0.5} />
    <svg width={W} height={H} style={FULL}>
      <path d="M-50 600 Q500 480 1000 560 Q1500 490 1970 590 V720 H-50 Z" fill="#a7d98c" />
      <path d="M-50 660 Q960 610 1970 665 V1080 H-50 Z" fill="#86c96a" />
      {/* Granny Bear's cottage */}
      <g transform="translate(330 690)">
        <rect x={70} y={-330} width={46} height={100} fill="#a8a29e" stroke="#57534e" strokeWidth={6} />
        <rect x={-190} y={-230} width={380} height={230} fill="#fde7c8" stroke="#78350f" strokeWidth={7} />
        <path d="M-232 -214 L0 -360 L232 -214 Z" fill="#f472b6" stroke="#9d174d" strokeWidth={7} strokeLinejoin="round" />
        <rect x={50} y={-130} width={86} height={130} rx={12} fill="#b45309" stroke="#78350f" strokeWidth={6} /><circle cx={118} cy={-64} r={6} fill="#fde047" />
        <rect x={-150} y={-170} width={120} height={96} rx={10} fill="#bae6fd" stroke="#78350f" strokeWidth={6} /><path d="M-90 -170 V-74 M-150 -122 H-30" stroke="#78350f" strokeWidth={5} />
        <rect x={-160} y={-76} width={140} height={26} rx={8} fill="#92400e" />{[-140, -110, -80, -50].map((fx, i) => <circle key={fx} cx={fx} cy={-82} r={11} fill={["#f472b6", "#fde047", "#f472b6", "#a78bfa"][i]} />)}
      </g>
      {/* fence */}
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={620 + i * 72 - 9} y={600} width={18} height={96} rx={5} fill="#f5e1c0" stroke="#92400e" strokeWidth={4} />)}
      <rect x={600} y={620} width={830} height={14} rx={6} fill="#f5e1c0" stroke="#92400e" strokeWidth={4} />
      {/* apple tree, swaying */}
      <g transform="translate(1720 690)">
        <path d="M-34 0 Q-40 -150 -20 -270 L20 -270 Q40 -150 34 0 Z" fill="#8b5a2b" stroke="#4a2c14" strokeWidth={6} />
        <g transform={`rotate(${sw} 0 -270)`}>{[[-120, -350, 120, 0], [40, -420, 150, 1], [150, -320, 110, 2], [-20, -300, 120, 1]].map(([cx, cy, r, k], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={["#16a34a", "#22c55e", "#15803d"][k]} />)}
          {[[-90, -330], [60, -380], [130, -300], [-10, -440], [0, -300]].map(([ax, ay], i) => <circle key={i} cx={ax} cy={ay} r={16} fill="#ef4444" stroke="#991b1b" strokeWidth={3} />)}</g>
      </g>
      {/* leaves on the grass */}
      {Array.from({ length: Math.round(14 * scatter) }, (_, i) => <ellipse key={i} cx={640 + rnd(i + 21) * 900} cy={760 + rnd(i + 31) * 60} rx={17} ry={9} fill={["#f59e0b", "#84cc16", "#fb923c", "#facc15"][i % 4]} stroke="#92400e" strokeWidth={2.5} transform={`rotate(${rnd(i) * 180} ${640 + rnd(i + 21) * 900} ${760 + rnd(i + 31) * 60})`} />)}
      {/* leaf pile */}
      {pile > 0 && <g transform={`translate(860 812) scale(${0.3 + 0.7 * pile})`}>{Array.from({ length: 22 }, (_, i) => { const a = rnd(i + 5) * Math.PI, rr = 40 + rnd(i + 8) * 120; return <ellipse key={i} cx={Math.cos(a) * rr * 1.2} cy={-Math.sin(a) * rr * 0.55} rx={26} ry={14} fill={["#f59e0b", "#fb923c", "#facc15", "#ea580c"][i % 4]} stroke="#92400e" strokeWidth={3} transform={`rotate(${i * 33} ${Math.cos(a) * rr * 1.2} ${-Math.sin(a) * rr * 0.55})`} />; })}</g>}
      {Array.from({ length: 9 }, (_, i) => { const fx = 80 + i * 230 + rnd(i) * 60, fy = 820 + rnd(i + 3) * 10; return <g key={i} transform={`translate(${fx} ${fy})`}><path d="M0 0 V-26" stroke="#15803d" strokeWidth={4} />{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 9} cy={-30 + Math.sin((a * Math.PI) / 180) * 9} r={7} fill={["#f472b6", "#facc15", "#ffffff", "#a78bfa"][i % 4]} />)}<circle cx={0} cy={-30} r={5} fill="#fb923c" /></g>; })}
    </svg>
    <Leaves n={9} amount={wind} y0={140} y1={620} seed={2} />
    {children}
  </AbsoluteFill>;
};

/** The big banyan tree on the hill, golden afternoon. blanket = the picnic cloth. kapi = Kapi sitting on the long branch. */
export const BRANCH: P = [1150, 352];
export const Hill: React.FC<{ sky?: Sk; wind?: number; blanket?: boolean; kapi?: (Who & { blush?: number }) | false; children?: React.ReactNode }> = ({ sky = "gold", wind = 1, blanket = false, kapi = false, children }) => {
  const f = useCurrentFrame(); const sw = Math.sin(f / 30) * 0.8 * wind;
  return <AbsoluteFill>
    <div style={{ ...FULL, background: SKY[sky] }} />
    <div style={{ position: "absolute", left: 300 - 260, top: 170 - 260, width: 520, height: 520, borderRadius: "50%", background: "radial-gradient(circle, rgba(254,243,199,0.9) 0%, rgba(253,224,71,0.35) 40%, rgba(253,224,71,0) 70%)" }} />
    <div style={{ position: "absolute", left: 300 - 85, top: 170 - 85, width: 170, height: 170, borderRadius: "50%", background: "#fde047", border: "7px solid #f59e0b" }} />
    <Puff x={(620 + f * 0.9 * wind) % 2300 - 200} y={120} s={0.6} c="#fff7ed" /><Puff x={(1300 + f * 0.6 * wind) % 2300 - 200} y={210} s={0.45} c="#fef3c7" />
    <svg width={W} height={H} style={FULL}>
      <path d="M-50 600 Q400 500 800 572 Q1200 498 1970 585 V720 H-50 Z" fill="#a9cf8e" />
      <path d="M-50 690 Q700 600 1970 650 V1080 H-50 Z" fill="#7cc46a" />
      <path d="M-50 760 Q700 690 1970 730" stroke="#8fd27a" strokeWidth={30} fill="none" opacity={0.7} />
      {Array.from({ length: 16 }, (_, i) => { const gx = rnd(i + 40) * 1900, gy = 700 + rnd(i + 70) * 110; return <path key={i} d={`M${gx - 9} ${gy} l5 -18 l5 13 l5 -16 l5 21`} fill="#5aa84f" transform={`rotate(${Math.sin(f / 10 + i) * 4 * wind} ${gx} ${gy})`} />; })}
      {/* the banyan: prop roots, trunk, the long branch, hanging roots, the canopy */}
      {[1470, 1856].map((rx) => <rect key={rx} x={rx - 10} y={380} width={20} height={420} rx={8} fill="#9a6a3a" stroke="#4a2c14" strokeWidth={4} />)}
      <path d="M1540 806 Q1590 600 1600 330 L1730 330 Q1740 600 1800 806 Q1740 790 1670 800 Q1600 790 1540 806 Z" fill="#8b5a2b" stroke="#4a2c14" strokeWidth={6} />
      <path d="M1640 760 Q1650 600 1630 420 M1700 760 Q1690 600 1710 440" stroke="#6b4423" strokeWidth={6} fill="none" />
      <path d="M1620 390 Q1350 330 980 352" stroke="#7c4a1e" strokeWidth={44} fill="none" strokeLinecap="round" />
      <path d="M1330 360 Q1220 300 1120 250" stroke="#7c4a1e" strokeWidth={22} fill="none" strokeLinecap="round" />
      {[[1060, 120], [1180, 70], [1300, 150], [1400, 90]].map(([hx, len], i) => <path key={hx} d={`M${hx} 352 Q${hx + Math.sin(f / 20 + i) * 10 * wind} ${352 + len / 2} ${hx + Math.sin(f / 16 + i) * 14 * wind} ${352 + len}`} stroke="#a16207" strokeWidth={6} fill="none" strokeLinecap="round" />)}
      <g transform={`rotate(${sw} 1660 340)`}>
        {Array.from({ length: 26 }, (_, i) => { const cx = 900 + rnd(i + 2) * 1080, cy = -30 + rnd(i + 12) * 300 - Math.max(0, 1100 - cx) * 0.25; return <circle key={i} cx={cx} cy={cy} r={90 + rnd(i + 7) * 70} fill={["#15803d", "#16a34a", "#22c55e"][i % 3]} />; })}
        {Array.from({ length: 14 }, (_, i) => <circle key={"f" + i} cx={960 + rnd(i + 50) * 940} cy={60 + rnd(i + 60) * 220} r={9} fill="#dc2626" opacity={0.85} />)}
      </g>
      {blanket && <g><defs><pattern id="x12check" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="#fff1f2" /><rect width="30" height="30" fill="#fb7185" /><rect x="30" y="30" width="30" height="30" fill="#fb7185" /></pattern></defs>
        <path d="M600 742 H1320 L1380 826 H540 Z" fill="url(#x12check)" stroke="#be123c" strokeWidth={6} strokeLinejoin="round" /></g>}
    </svg>
    {kapi && <Kapi x={BRANCH[0]} y={BRANCH[1]} size={0.4} {...kapi} />}
    <Leaves n={7} amount={wind} y0={120} y1={640} seed={6} />
    {children}
  </AbsoluteFill>;
};

/** Granny Bear's cosy kitchen. eve 0..1 = afternoon -> evening lamplight; oven 0..1 = oven glow. */
export const Kitchen: React.FC<{ eve?: number; oven?: number; children?: React.ReactNode }> = ({ eve = 0, oven = 0, children }) => {
  const f = useCurrentFrame(); const wall = mixHex("#fde7c8", "#efbf8e", eve);
  return <AbsoluteFill>
    <div style={{ ...FULL, background: wall }} />
    <svg width={W} height={H} style={FULL}>
      {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(i % 10) * 200 + (Math.floor(i / 10) % 2) * 100 + 40} cy={80 + Math.floor(i / 10) * 200} r={10} fill={mixHex("#fbcfe8", "#f9a8d4", eve)} opacity={0.6} />)}
    </svg>
    {/* window: afternoon sky with a windy tree, fading to evening */}
    <div style={{ position: "absolute", left: 1300, top: 110, width: 380, height: 300, overflow: "hidden", borderRadius: 14 }}>
      <div style={{ position: "absolute", inset: 0, background: SKY.day }} />
      <div style={{ position: "absolute", inset: 0, background: SKY.eve, opacity: eve }} />
      {eve > 0 && <div style={{ position: "absolute", inset: 0, opacity: eve }}><StarField x0={0} y0={0} w={380} h={180} n={14} seed={3} size={0.7} /><div style={{ position: "absolute", left: 270, top: 40, width: 60, height: 60, borderRadius: "50%", background: "#f8fafc" }} /></div>}
      <svg width={380} height={300} style={{ position: "absolute", inset: 0 }}>
        <path d="M0 250 Q190 200 380 240 V300 H0 Z" fill={mixHex("#86c96a", "#2f6458", eve)} />
        <g transform={`rotate(${Math.sin(f / 16) * 4 * (1 - eve)} 90 260)`}><rect x={80} y={170} width={20} height={90} fill="#8b5a2b" /><circle cx={90} cy={150} r={60} fill={mixHex("#22c55e", "#166534", eve)} /></g>
      </svg>
      {eve < 0.5 && <Leaves n={4} y0={20} y1={220} w={380} seed={9} size={0.7} amount={1 - eve * 2} />}
    </div>
    <svg width={W} height={H} style={FULL}>
      <rect x={1300} y={110} width={380} height={300} rx={14} fill="none" stroke="#b45309" strokeWidth={18} />
      <path d="M1490 110 V410 M1300 260 H1680" stroke="#b45309" strokeWidth={12} />
      <path d="M1270 96 Q1300 260 1250 430 L1330 430 Q1350 260 1330 96 Z" fill="#fb7185" stroke="#be123c" strokeWidth={5} />
      <path d="M1710 96 Q1680 260 1730 430 L1650 430 Q1630 260 1650 96 Z" fill="#fb7185" stroke="#be123c" strokeWidth={5} />
      <rect x={1240} y={84} width={500} height={20} rx={10} fill="#92400e" />
      {/* shelf with honey jars */}
      <rect x={560} y={270} width={520} height={20} rx={8} fill="#92400e" />
      {[[620, "#f59e0b"], [720, "#fbbf24"], [830, "#f97316"], [940, "#f59e0b"], [1030, "#a3e635"]].map(([jx, jc], i) => <g key={i} transform={`translate(${jx} 270)`}>
        <rect x={-34} y={-92} width={68} height={92} rx={16} fill={jc as string} stroke="#78350f" strokeWidth={5} />
        <rect x={-38} y={-108} width={76} height={22} rx={8} fill={i % 2 ? "#f472b6" : "#60a5fa"} stroke="#78350f" strokeWidth={4} />
        <rect x={-20} y={-66} width={40} height={30} rx={6} fill="#fef3c7" />
      </g>)}
      {/* oven */}
      <g transform="translate(250 800)">
        <rect x={-170} y={-360} width={340} height={360} rx={24} fill="#f8fafc" stroke="#64748b" strokeWidth={7} />
        <rect x={-170} y={-380} width={340} height={40} rx={14} fill="#cbd5e1" stroke="#64748b" strokeWidth={6} />
        {[-90, 90].map((bx) => <ellipse key={bx} cx={bx} cy={-384} rx={56} ry={12} fill="#334155" />)}
        <rect x={-130} y={-260} width={260} height={180} rx={20} fill={mixHex("#334155", "#fb923c", oven * (0.75 + 0.25 * Math.sin(f / 6)))} stroke="#64748b" strokeWidth={7} />
        <rect x={-110} y={-300} width={220} height={18} rx={9} fill="#94a3b8" />
        {[-100, -40, 40, 100].map((kx) => <circle key={kx} cx={kx} cy={-330} r={12} fill="#ef4444" stroke="#7f1d1d" strokeWidth={3} />)}
      </g>
      {/* floor */}
      <rect x={0} y={720} width={W} height={H - 720} fill={mixHex("#c08457", "#a86c40", eve)} />
      {Array.from({ length: 9 }, (_, i) => <line key={i} x1={i * 240} y1={720} x2={i * 240 - 60} y2={1080} stroke="#8a5a32" strokeWidth={6} />)}
      <ellipse cx={960} cy={800} rx={560} ry={46} fill="#f9a8d4" opacity={0.8} />
      {/* hanging lamp */}
      <line x1={960} y1={0} x2={960} y2={120} stroke="#57534e" strokeWidth={6} />
      <path d="M890 190 L920 120 H1000 L1030 190 Z" fill="#fbbf24" stroke="#92400e" strokeWidth={6} strokeLinejoin="round" />
      <ellipse cx={960} cy={196} rx={26} ry={14} fill={mixHex("#fef3c7", "#fef08a", eve)} />
    </svg>
    {eve > 0 && <div style={{ ...FULL, background: "radial-gradient(circle at 50% 22%, rgba(254,240,138,0.55) 0%, rgba(254,240,138,0.15) 35%, rgba(120,53,15,0.22) 85%)", opacity: eve }} />}
    {children}
  </AbsoluteFill>;
};
/** The round kitchen table with a checked cloth (draw it AFTER the characters standing behind it). */
export const TABLE_X = 960, TABLE_TOP = 640;
export const Table: React.FC<{ x?: number; w?: number; children?: React.ReactNode }> = ({ x = TABLE_X, w = 620, children }) => (
  <><SVG>
    {[-0.36, 0.36].map((u) => <rect key={u} x={x + u * w - 12} y={TABLE_TOP} width={24} height={800 - TABLE_TOP} rx={8} fill="#92400e" stroke="#78350f" strokeWidth={4} />)}
    <path d={`M${x - w / 2} ${TABLE_TOP} Q${x - w / 2 - 6} ${TABLE_TOP + 60} ${x - w / 2 + 20} ${TABLE_TOP + 92} ${Array.from({ length: 8 }, (_, i) => `Q${x - w / 2 + 20 + (i + 0.5) * ((w - 40) / 8)} ${TABLE_TOP + 112} ${x - w / 2 + 20 + (i + 1) * ((w - 40) / 8)} ${TABLE_TOP + 92}`).join(" ")} Q${x + w / 2 + 6} ${TABLE_TOP + 60} ${x + w / 2} ${TABLE_TOP} Z`} fill="#f8fafc" stroke="#2563eb" strokeWidth={5} strokeLinejoin="round" />
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${x - w / 2 + 30 + i * ((w - 60) / 6)} ${TABLE_TOP + 20} V${TABLE_TOP + 96}`} stroke="#93c5fd" strokeWidth={8} />)}
    <ellipse cx={x} cy={TABLE_TOP} rx={w / 2} ry={34} fill="#dbeafe" stroke="#2563eb" strokeWidth={5} />
  </SVG>{children}</>
);

/* ============================== the cast ============================== */
export const CS = 0.62;
export const Mimi: React.FC<Who> = (p) => <Character id="mimi" x={620} y={GY} size={CS} {...p} />;
export const Billu: React.FC<Who> = (p) => <Character id="billu" x={1300} y={GY} size={CS} face="left" {...p} />;
export const Kapi: React.FC<Who & { blush?: number }> = ({ blush = 0, ...p }) => { const x = p.x ?? 960, y = p.y ?? GY, s = p.size ?? 0.56;
  return <><Character id="kapi" x={x} y={y} size={s} specs="eyes" specsColor="#1e293b" {...p} />{blush > 0 && <Over x={x} y={y} size={s} face={p.face ?? "right"}><BlushArt o={blush} /></Over>}</>; };
export const Granny: React.FC<Who & { apron?: number }> = ({ apron = 0, ...p }) => { const x = p.x ?? 470, y = p.y ?? GY, s = p.size ?? 0.7;
  return <><Character id="granny" x={x} y={y} size={s} specs="eyes" {...p} />{apron > 0 && <Over x={x} y={y} size={s} face={p.face ?? "right"}><g opacity={clamp01(apron)}><ApronArt /></g></Over>}</>; };
const Bobo: React.FC<Who> = (p) => <Character id="bobo" x={420} y={GY} size={0.8} {...p} />;

/** The judging shot on the hill: Mimi left, the scale, Kapi, Billu right. */
export const SC_X = 820;
export const Judge: React.FC<{ tilt?: number; L?: number; R?: number; bL?: number; bR?: number; m?: Who; b?: Who; k?: Who & { blush?: number }; scale?: boolean; children?: React.ReactNode }> = ({ tilt = 0, L = 0.7, R = 1.15, bL = 0, bR = 0, m = {}, b = {}, k = {}, scale = true, children }) => (
  <Hill blanket>
    <Mimi x={360} look={[1, -0.1]} {...m} />
    <Kapi x={1220} face="left" look={[-1, 0.3]} {...k} />
    <Billu x={1590} look={[-1, 0]} {...b} />
    {scale && <Scale x={SC_X} y={812} tilt={tilt} L={L} R={R} bL={bL} bR={bR} />}
    {children}
  </Hill>
);
/** The picnic two-shot under the banyan: Mimi left, Billu right, each with a piece on the cloth. */
export const Picnic: React.FC<{ m?: Who; b?: Who; a?: number; c?: number; ba?: number; bc?: number; cake?: boolean; children?: React.ReactNode }> = ({ m = {}, b = {}, a = 0, c = 0, ba = 0, bc = 0, cake, children }) => (
  <Hill blanket>
    <Mimi x={560} look={[1, 0.2]} {...m} />
    <Billu x={1360} look={[-1, 0.2]} {...b} />
    {cake && <HoneyCake x={960} y={800} s={0.9} />}
    {a > 0 && <Piece x={800} y={818} amt={a} bite={ba} s={1.3} />}
    {c > 0 && <Piece x={1120} y={818} amt={c} bite={bc} s={1.3} />}
    {children}
  </Hill>
);
/** The kitchen with the two cats behind the table. */
const KitchenTable: React.FC<{ eve?: number; oven?: number; m?: Who; b?: Who; g?: (Who & { apron?: number }) | false; k?: (Who & { blush?: number }) | false; bo?: Who | false; cake?: "honey" | "banana" | false; children?: React.ReactNode; top?: React.ReactNode }> = ({ eve = 0, oven = 0, m = {}, b = {}, g = {}, k = false, bo = false, cake = false, children, top }) => (
  <Kitchen eve={eve} oven={oven}>
    <Mimi x={760} look={[0.6, 0.2]} {...m} />
    {bo && <Character id="bobo" x={960} y={GY} size={0.6} look={[0, 0.2]} {...bo} />}
    <Billu x={1160} look={[-0.6, 0.2]} {...b} />
    <Table>{cake && <HoneyCake x={TABLE_X} y={TABLE_TOP + 8} s={0.95} banana={cake === "banana"} />}{top}</Table>
    {g && <Granny x={470} look={[1, -0.1]} {...g} />}
    {k && <Kapi x={1460} face="left" look={[-1, 0]} {...k} />}
    {children}
  </Kitchen>
);

/* ============================== scenes ============================== */
// 0  Bobo: "Little explorers, how do YOU share a cake when one piece looks bigger?"  (the big moment at once)
const S0 = () => { const { at, sec, frame } = useLine(); const t = -12 + wob(frame, 0, 8) + Math.sin(frame / 14) * 3; return <>
  <Judge tilt={t} m={{ mood: "worried", look: [1, -0.2], at: sec(0.05) }} b={{ mood: "angry", pose: "shrug", at: sec(0.05) }} k={{ mood: "excited", pose: "point", look: [-1, 0.4], at: sec(0.05) }} />
  <T x={980} y={110} size={74} bg="#7c3aed" rotate={-2} at={sec(0.05)}>One piece looks BIGGER...</T>
  <Pop at={at("share")}><T x={980} y={250} size={92} bg="#db2777" rotate={2}>How do YOU share it?</T></Pop>
</>; };

// 1  greeting
const S1 = () => { const { at, sec, frame } = useLine(); return <>
  <Hill sky="day" wind={0.6} />
  <TitleSign x={1000} y={300} at={sec(0.05)} />
  <Bobo x={420} size={0.84} mood="excited" pose={frame >= at("ready") ? "cheer" : "wave"} look={[0.3, 0.2]} at={sec(0.05)} jump={at("begin")} />
  <T x={1000} y={640} size={66} bg="#2563eb" rotate={2} at={at("explorers")}>Hello, little explorers!</T>
  <Sparkles x={420} y={300} at={at("begin")} spread={300} count={10} color="#fef08a" />
</>; };

// 2  "Today's story is a very old tale from India: two cats and a monkey judge!"
const S2 = () => { const { at, frame } = useLine(); return <>
  <Hill sky="day" wind={0.6} />
  <Bobo x={360} size={0.8} mood="excited" pose="point" look={[1, -0.3]} />
  <Pop at={at("tale")}><T x={1100} y={120} size={88} bg="#b45309" rotate={-3}>A very old tale</T></Pop>
  <Pop at={at("india")}><T x={1100} y={250} size={70} color="#fde047" stroke rotate={2}>from India!</T></Pop>
  <Character id="mimi" x={820} y={GY} size={0.46} mood="happy" pose="wave" at={at("cats")} look={[1, 0]} />
  <Character id="billu" x={1060} y={GY} size={0.46} mood="happy" pose="wave" at={at("cats") + 8} face="left" look={[-1, 0]} />
  <Kapi x={1360} size={0.48} mood="excited" pose="cheer" at={at("monkey")} face="left" look={[-1, 0]} />
  {frame >= at("judge") && <Scale x={1580} y={810} s={0.55} tilt={Math.sin(frame / 8) * 10} L={0.5} R={0.5} />}
  <Pop at={at("judge")}><T x={1500} y={420} size={72} bg="#7c3aed" rotate={3}>A monkey judge!</T></Pop>
</>; };

// 3  "In Hoppleberry Hill lived two best friends, Mimi and Billu."
const S3 = () => { const { at, frame, dur } = useLine(); const p = ease(frame, 0, Math.min(70, dur)); return <>
  <Yard wind={0.5}>
    <Mimi x={mix(-200, 760, p)} walk={p < 1} mood="happy" look={[1, 0]} />
    <Billu x={mix(-500, 1080, p)} face="left" walk={p < 1} mood="happy" look={[-1, 0]} />
  </Yard>
  {frame >= at("friends") && <Hearts x={920} y={360} at={at("friends")} count={5} />}
  <Pop at={at("hoppleberry")}><T x={1000} y={120} size={78} bg="#16a34a" rotate={-2}>Hoppleberry Hill</T></Pop>
  <Pop at={at("mimi")}><T x={760} y={260} size={80} bg="#ca8a04" rotate={-3}>Mimi</T></Pop>
  <Pop at={at("billu")}><T x={1110} y={260} size={80} bg="#475569" rotate={3}>Billu</T></Pop>
</>; };

// 4  "Mimi was a little yellow kitten with a soft, sweet meow."
const S4 = () => { const { at, dur, frame } = useLine(); return <>
  <Focus x={760} y={560} to={1.5} tx={760} ty={600} dur={dur}><Yard wind={0.4}><Mimi x={760} mood={frame >= at("meow") ? "excited" : "happy"} pose="wave" look={[0.4, -0.1]} talk={frame >= at("meow") && frame < at("meow") + 30} /></Yard></Focus>
  <Pop at={at("yellow")}><T x={1450} y={220} size={92} bg="#ca8a04" rotate={2}>Little yellow kitten</T></Pop>
  <Pop at={at("meow")}><T x={1450} y={420} size={110} color="#fde68a" stroke rotate={-3}>"Meow!"</T></Pop>
</>; };

// 5  "Billu was a stripy grey cat with a very bouncy tail."
const S5 = () => { const { at, dur, frame } = useLine(); return <>
  <Focus x={1160} y={560} to={1.5} tx={1200} ty={600} dur={dur}><Yard wind={0.4}><Billu x={1160} mood="excited" pose="cheer" look={[-0.4, -0.1]} jump={at("bouncy")} /></Yard></Focus>
  <Pop at={at("stripy")}><T x={480} y={220} size={96} bg="#475569" rotate={-2}>Stripy grey!</T></Pop>
  <Pop at={at("bouncy")}><Shake at={at("bouncy")}><T x={480} y={420} size={104} color="#e2e8f0" stroke rotate={3}>Bouncy tail!</T></Shake></Pop>
  {frame >= at("bouncy") && <Sparkles x={1300} y={500} at={at("bouncy")} spread={180} />}
</>; };

// 6  "They did everything together. They played, they napped, and they helped."
const S6 = () => { const { at, frame } = useLine(); const panel = (i: number, from: number, c: React.ReactNode, label: string, bg: string) => <Pop at={from}><div style={{ position: "absolute", left: 90 + i * 600, top: 180, width: 540, height: 560, borderRadius: 40, overflow: "hidden", border: "10px solid white", boxShadow: "0 12px 30px rgba(0,0,0,0.2)" }}><div style={{ position: "absolute", left: -(270 + i * 0) , top: -260, width: W, height: H, transform: "scale(1)" }}>{c}</div></div><T x={360 + i * 600} y={760} size={64} bg={bg}>{label}</T></Pop>; return <>
  <div style={{ ...FULL, background: "linear-gradient(180deg,#fde68a,#fbcfe8)" }} />
  <Pop at={0}><T x={960} y={100} size={74} color="#7c3aed" stroke>Always together!</T></Pop>
  {panel(0, at("played"), <Yard wind={0.3}><Mimi x={420} mood="excited" pose="cheer" /><Billu x={760} mood="excited" pose="cheer" jump={at("played") + 10} /><Icon name="ball" x={590} y={560 + Math.abs(Math.sin(frame / 8)) * -90} size={90} color="#ef4444" /></Yard>, "Play!", "#ef4444")}
  {panel(1, at("napped"), <Yard wind={0.2}><Mimi x={460} mood="sleepy" /><Billu x={680} mood="sleepy" /></Yard>, "Nap!", "#6366f1")}
  {panel(2, at("helped"), <Yard wind={0.3}><Mimi x={460} mood="happy" pose="hold" /><Billu x={720} mood="happy" pose="hold" /><Can x={760} y={660} s={0.55} rot={-10} /></Yard>, "Help!", "#16a34a")}
  {frame >= at("napped") && <div style={{ position: "absolute", left: 690, top: 300, fontFamily: "Rubik", fontWeight: 900, fontSize: 70, color: "#6366f1", WebkitTextStroke: "3px white", paintOrder: "stroke fill" }}>z z z</div>}
</>; };

// 7  "One windy afternoon, they helped Granny Bear in her garden."
const S7 = () => { const { at, frame } = useLine(); return <>
  <Yard wind={1.6} scatter={1}>
    <Granny x={700} mood="happy" pose="wave" look={[1, 0]} at={at("granny") - 6} />
    <Mimi x={1060} face="left" mood="happy" look={[-1, -0.2]} />
    <Billu x={1320} mood="happy" look={[-1, -0.2]} />
  </Yard>
  <Leaves n={8} amount={1} y0={300} y1={760} seed={13} size={1.3} />
  <Pop at={at("windy")}><Shake at={at("windy")} amount={10}><T x={560} y={150} size={92} color="#e0f2fe" stroke rotate={-3}>Whoosh! So windy!</T></Shake></Pop>
  <Pop at={at("garden")}><T x={1400} y={180} size={80} bg="#be185d" rotate={2}>Granny Bear's garden</T></Pop>
</>; };

// 8  "Mimi raked up the leaves. Billu carried the heavy watering can."
const S8 = () => { const { at, frame } = useLine(); const pile = clamp01((frame - at("raked")) / 70); const rk = Math.sin(frame / 7) * 14; const lift = frame >= at("billu") ? Math.sin(frame / 5) * 4 : 0; return <>
  <Yard wind={1} pile={0.2 + pile * 0.8} scatter={1 - pile}>
    <Mimi x={560} mood="happy" pose="hold" look={[1, 0.4]} />
    <Rake x={700} y={812} rot={-20 + rk} s={0.9} />
    <Billu x={1260} mood="worried" pose="hold" look={[0, 0.3]} y={GY + lift} walk={frame >= at("billu")} />
    <Can x={1390} y={760 + lift} rot={-4 + lift} s={0.85} />
  </Yard>
  <Pop at={at("raked")}><T x={560} y={170} size={92} bg="#ea580c" rotate={-3}>Rake, rake!</T></Pop>
  <Pop at={at("heavy")}><Shake at={at("heavy")} amount={6}><T x={1300} y={170} size={100} color="#bfdbfe" stroke rotate={3}>So heavy!</T></Shake></Pop>
</>; };

// 9  Granny: "Thank you, my little helpers! Come inside. I have a surprise!"
const S9 = () => { const { at, frame } = useLine(); return <>
  <Yard wind={0.8} pile={1} scatter={0}>
    <Granny x={560} mood="happy" pose={frame >= at("inside") ? "point" : "open"} look={[1, 0]} />
    <Mimi x={1060} face="left" mood="excited" look={[-1, -0.3]} jump={at("surprise")} />
    <Billu x={1340} mood="excited" look={[-1, -0.3]} jump={at("surprise") + 6} />
  </Yard>
  <Pop at={at("thank")}><T x={1200} y={150} size={84} bg="#be185d" rotate={-2}>Thank you, helpers!</T></Pop>
  <Pop at={at("surprise")}><Icon name="gift" x={1200} y={350} size={170} color="#a855f7" /></Pop>
  <Pop at={at("surprise")}><T x={1460} y={330} size={84} color="#fde047" stroke rotate={4}>A surprise!</T></Pop>
</>; };

// 10  "Granny Bear's kitchen smelled warm and sweet."
const S10 = () => { const { at, frame } = useLine(); return <>
  <Kitchen oven={0.4}>
    <Table><HoneyCake x={TABLE_X} y={TABLE_TOP + 8} s={0.95} /></Table>
  </Kitchen>
  {frame >= at("smelled") && [0, 1, 2].map((k) => { const t = ((frame / 50) + k / 3) % 1; return <div key={k} style={{ position: "absolute", left: 900 + k * 50 + Math.sin(frame / 10 + k) * 30, top: 470 - t * 260, fontSize: 70, fontWeight: 900, color: "#f59e0b", opacity: Math.sin(t * Math.PI), fontFamily: "Rubik", WebkitTextStroke: "3px white", paintOrder: "stroke fill" }}>~</div>; })}
  <Pop at={at("kitchen")}><T x={600} y={110} size={80} bg="#b45309" rotate={-2}>Granny's kitchen</T></Pop>
  <Pop at={at("warm")}><T x={1460} y={520} size={86} color="#fde047" stroke rotate={3}>Warm and sweet!</T></Pop>
</>; };

// 11  "On the table sat a big, round honey cake."
const S11 = () => { const { at, dur } = useLine(); return <>
  <Focus x={960} y={560} to={1.8} tx={960} ty={560} dur={dur}><Kitchen><Table><HoneyCake x={TABLE_X} y={TABLE_TOP + 8} s={0.95} /></Table></Kitchen></Focus>
  <Sparkles x={960} y={420} at={at("cake")} spread={300} color="#fde047" count={10} />
  <Pop at={at("big")}><T x={420} y={200} size={96} bg="#d97706" rotate={-3}>Big and round!</T></Pop>
  <Pop at={at("honey")}><T x={1500} y={200} size={104} color="#fde047" stroke rotate={3}>Honey cake!</T></Pop>
</>; };

// 12  Mimi: "Ooh! It's so shiny and golden!"
const S12 = () => { const { at } = useLine(); return <>
  <KitchenTable cake="honey" m={{ mood: "excited", pose: "cheer", look: [0.5, 0.6] }} b={{ mood: "happy", look: [-1, 0] }} g={{ mood: "happy", look: [1, 0] }} />
  <Sparkles x={960} y={540} at={at("shiny")} spread={200} color="#fef08a" count={9} />
  <Pop at={at("ooh")}><T x={700} y={190} size={110} color="#fde68a" stroke rotate={-3}>Ooh!</T></Pop>
  <Pop at={at("golden")}><T x={1300} y={190} size={88} bg="#ca8a04" rotate={2}>Shiny and golden!</T></Pop>
</>; };

// 13  Billu: "And it smells like honey and sunshine!"
const S13 = () => { const { at, frame } = useLine(); return <>
  <KitchenTable cake="honey" m={{ mood: "happy", look: [1, 0] }} b={{ mood: frame >= at("sunshine") ? "sleepy" : "happy", look: [-0.5, 0.6] }} g={{ mood: "happy", look: [1, 0] }} />
  {[0, 1, 2].map((k) => { const t = ((frame / 45) + k / 3) % 1; return <div key={k} style={{ position: "absolute", left: 1000 + k * 40 + t * 90, top: 520 - t * 200, fontSize: 60, fontWeight: 900, color: "#f59e0b", opacity: Math.sin(t * Math.PI), fontFamily: "Rubik", WebkitTextStroke: "3px white", paintOrder: "stroke fill" }}>~</div>; })}
  <Pop at={at("honey")}><Icon name="honey" x={1500} y={240} size={150} color="#f59e0b" /></Pop>
  <Pop at={at("sunshine")}><Icon name="sun" x={1720} y={250} size={150} color="yellow" /></Pop>
  <Pop at={at("smells")}><T x={1480} y={440} size={76} bg="#f59e0b" rotate={3}>Honey + sunshine!</T></Pop>
</>; };

// 14  Granny: "One cake, for my two best helpers. Share it nicely!"
const S14 = () => { const { at, frame } = useLine(); return <>
  <KitchenTable cake="honey" m={{ mood: "happy", look: [-1, -0.2] }} b={{ mood: "happy", look: [-1, -0.2] }} g={{ mood: "happy", pose: frame >= at("share") ? "open" : "point", look: [1, 0] }} />
  <Pop at={at("one")}><T x={430} y={150} size={92} bg="#d97706" rotate={-3}>ONE cake</T></Pop>
  <Pop at={at("two")}><T x={1010} y={150} size={92} bg="#475569" rotate={2}>TWO friends</T></Pop>
  <Pop at={at("share")}><T x={1460} y={300} size={100} color="#fda4af" stroke rotate={-2}>Share it nicely!</T></Pop>
  {frame >= at("share") && <Hearts x={960} y={420} at={at("share")} count={5} />}
</>; };

// 15  "The two friends said thank you, and carried the cake outside."
const S15 = () => { const { at, frame, dur } = useLine(); const p = ease(frame, at("carried"), Math.max(20, dur - at("carried"))); const cx = mix(740, 1380, p); const bob = Math.sin(frame / 7) * 6; return <>
  <Yard wind={0.7} pile={1} scatter={0}>
    <Granny x={420} mood="happy" pose="wave" look={[1, 0]} />
    <Mimi x={cx - 170} walk={p > 0 && p < 1} pose="cheer" mood="happy" look={[1, -0.2]} />
    <Billu x={cx + 170} face="right" walk={p > 0 && p < 1} pose="cheer" mood="happy" look={[1, -0.2]} />
    <HoneyCake x={cx} y={430 + bob} s={0.8} />
  </Yard>
  <Pop at={at("thank")}><T x={760} y={140} size={84} bg="#be185d" rotate={-2}>"Thank you, Granny!"</T></Pop>
</>; };

// 16  "They walked all the way to the big banyan tree on the hill."
const S16 = () => { const { at, frame, dur } = useLine(); const p = ease(frame, 0, dur); const cx = mix(-100, 760, p); const bob = Math.sin(frame / 7) * 6; return <>
  <Hill>
    <Mimi x={cx - 160} walk pose="cheer" mood="happy" look={[1, -0.2]} />
    <Billu x={cx + 160} face="right" walk pose="cheer" mood="happy" look={[1, -0.2]} />
    <HoneyCake x={cx} y={430 + bob} s={0.75} />
  </Hill>
  <Pop at={at("banyan")}><T x={1300} y={560} size={86} bg="#15803d" rotate={-2}>The big banyan tree</T></Pop>
  <Pop at={at("hill")}><T x={1500} y={700} size={70} color="#fef9c3" stroke rotate={2}>on the hill!</T></Pop>
</>; };

// 17  Billu: "This is the perfect spot for a cake picnic!"
const S17 = () => { const { at } = useLine(); return <>
  <Picnic cake m={{ mood: "excited", look: [1, 0.3] }} b={{ mood: "excited", pose: "cheer", look: [-1, -0.2], jump: at("picnic") }} />
  <Pop at={at("perfect")}><T x={960} y={140} size={90} bg="#be123c" rotate={-2}>The perfect spot!</T></Pop>
  <Pop at={at("picnic")}><T x={960} y={300} size={110} color="#fde047" stroke rotate={2}>Picnic time!</T></Pop>
</>; };

// 18  "Billu broke the cake into two pieces. Crack!"
const S18 = () => { const { at, frame } = useLine(); const sp = ease(frame, at("crack"), 14); return <>
  <Focus x={960} y={700} to={1.6} tx={960} ty={560}>
    <Picnic m={{ mood: "surprised", look: [1, 0.4] }} b={{ mood: "happy", pose: "hold", look: [-1, 0.4] }} />
    {sp <= 0 ? <HoneyCake x={960} y={800} s={0.9} /> : <><Piece x={960 - 40 - sp * 40} y={812} amt={0.8} /><Piece x={960 + 70 + sp * 50} y={812} amt={1.2} /></>}
  </Focus>
  <CrumbRain x={960} y={560} at={at("crack")} n={10} spread={140} />
  <Pop at={at("two")}><T x={480} y={160} size={86} bg="#475569" rotate={-2}>Two pieces...</T></Pop>
  <Pop at={at("crack")}><Shake at={at("crack")}><T x={1450} y={180} size={150} color="#fde047" stroke rotate={4}>CRACK!</T></Shake></Pop>
</>; };

// 19  "But one piece was a little bit bigger than the other."
const S19 = () => { const { at, frame } = useLine(); const g = ease(frame, at("bigger"), 16); return <>
  <div style={{ ...FULL, background: "radial-gradient(circle at 50% 50%, #fff7ed 0%, #fde68a 100%)" }} />
  <Piece x={640} y={760} amt={0.8} s={2.2} />
  <Piece x={1280} y={760} amt={1.2} s={2.2 * (1 + 0.06 * g * Math.abs(Math.sin(frame / 8)))} />
  <SVG><path d={`M480 ${760 - 120 * Math.pow(0.8, 0.4) * 2.2 - 30} H1480`} stroke="#7c3aed" strokeWidth={6} strokeDasharray="20 14" opacity={g} /></SVG>
  <Pop at={at("one")}><T x={960} y={110} size={80} bg="#7c3aed" rotate={-2}>One piece...</T></Pop>
  <Pop at={at("bigger")}><T x={1280} y={240} size={110} color="#fde047" stroke rotate={3}>BIGGER!</T></Pop>
  <Pop at={at("other")}><T x={640} y={300} size={74} bg="#64748b" rotate={-3}>a bit smaller</T></Pop>
</>; };

// 20  Mimi: "Hmm. Billu, your piece is bigger than mine."
const S20 = () => { const { at, frame } = useLine(); return <>
  <Picnic a={0.8} c={1.2} m={{ mood: "thinking", pose: frame >= at("your") ? "point" : "think", look: [1, 0.3] }} b={{ mood: "neutral", look: [-1, 0.3] }} />
  <Pop at={at("hmm")}><T x={560} y={200} size={110} color="#fde68a" stroke rotate={-3}>Hmm...</T></Pop>
  <Pop at={at("bigger")}><T x={1200} y={200} size={88} bg="#7c3aed" rotate={2}>Yours is bigger!</T></Pop>
</>; };

// 21  Billu: "No, it isn't! Well... maybe just a tiny bit."
const S21 = () => { const { at, frame } = useLine(); return <>
  <Picnic a={0.8} c={1.2} m={{ mood: "thinking", look: [1, 0] }} b={{ mood: frame >= at("well") ? "worried" : "angry", pose: frame >= at("well") ? "shrug" : "cover", look: [-1, 0] }} />
  <Pop at={at("no")}><T x={1360} y={190} size={120} color="#fca5a5" stroke rotate={3}>"No!"</T></Pop>
  <Pop at={at("tiny")}><T x={1360} y={350} size={84} bg="#475569" rotate={-2}>...a tiny bit</T></Pop>
</>; };

// 22  Mimi: "Then I should get the big one. I raked all the leaves!"
const S22 = () => { const { at } = useLine(); return <>
  <Picnic a={0.8} c={1.2} m={{ mood: "angry", pose: "point", look: [1, -0.2] }} b={{ mood: "worried", look: [-1, 0] }} />
  <Thought x={420} y={250} w={420} h={260} at={at("raked")} tail={[540, 420]}><svg width={420} height={260}>{Array.from({ length: 14 }, (_, i) => { const a = rnd(i + 5) * Math.PI, r = 30 + rnd(i + 8) * 90; return <ellipse key={i} cx={210 + Math.cos(a) * r * 1.3} cy={210 - Math.sin(a) * r * 0.9} rx={24} ry={12} fill={["#f59e0b", "#fb923c", "#facc15"][i % 3]} stroke="#92400e" strokeWidth={3} />; })}</svg></Thought>
  <Pop at={at("big")}><T x={1200} y={150} size={90} bg="#ca8a04" rotate={-2}>The big one is mine!</T></Pop>
</>; };

// 23  Billu: "But I carried the heavy watering can!"
const S23 = () => { const { at } = useLine(); return <>
  <Picnic a={0.8} c={1.2} m={{ mood: "angry", look: [1, 0] }} b={{ mood: "angry", pose: "open", look: [-1, -0.2] }} />
  <Thought x={1500} y={250} w={420} h={260} at={at("heavy")} tail={[1380, 420]}><Can x={180} y={230} s={0.95} /></Thought>
  <Pop at={at("but")}><T x={760} y={150} size={110} color="#cbd5e1" stroke rotate={-3}>"But..."</T></Pop>
</>; };

// 24  "Mimi's tail puffed up. Billu's ears went flat."
const S24 = () => { const { at, frame } = useLine(); const pf = ease(frame, at("puffed"), 10), fl = ease(frame, at("flat"), 10); return <>
  <Picnic a={0.8} c={1.2} m={{ mood: "angry", puff: pf, look: [1, 0] }} b={{ mood: "angry", earTilt: fl * 55, look: [-1, 0] }} />
  <Pop at={at("puffed")}><Shake at={at("puffed")}><T x={460} y={200} size={110} color="#fde68a" stroke rotate={-4}>PUFF!</T></Shake></Pop>
  <Pop at={at("flat")}><T x={1460} y={200} size={96} bg="#475569" rotate={3}>Ears flat!</T></Pop>
</>; };

// 25  Mimi: "I want the big piece!"
const S25 = () => { const { at } = useLine(); return <>
  <Focus x={700} y={520} to={1.35} tx={760} ty={560}><Picnic a={0.8} c={1.2} m={{ mood: "angry", pose: "point", puff: 1, look: [1, 0.2] }} b={{ mood: "angry", earTilt: 55, look: [-1, 0] }} /></Focus>
  <Pop at={at("big")}><T x={1460} y={180} size={110} color="#fde047" stroke rotate={3}>The BIG piece!</T></Pop>
</>; };

// 26  Billu: "No, it's mine!"
const S26 = () => { const { at } = useLine(); return <>
  <Focus x={1260} y={520} to={1.35} tx={1160} ty={560}><Picnic a={0.8} c={1.2} m={{ mood: "angry", puff: 1, look: [1, 0] }} b={{ mood: "angry", pose: "cover", earTilt: 55, look: [-1, 0.2] }} /></Focus>
  <Pop at={at("no")}><Shake at={at("no")}><T x={480} y={180} size={130} color="#fca5a5" stroke rotate={-3}>"MINE!"</T></Shake></Pop>
</>; };

// 27  "Mimi tried to make it fair. She broke a bit off Billu's piece."
const S27 = () => { const { at, frame } = useLine(); const t = ease(frame, at("broke"), 26); return <>
  <Picnic a={mix(0.8, 1.25, t)} c={mix(1.2, 0.75, t)} m={{ mood: "thinking", pose: "hold", puff: 0.6, look: [1, 0.5] }} b={{ mood: "surprised", earTilt: 30, look: [-1, 0.5] }} />
  {frame >= at("broke") && t < 1 && <Piece x={mix(1120, 800, t)} y={818 - Math.sin(t * Math.PI) * 120} amt={0.12} s={1.3} />}
  <CrumbRain x={1100} y={730} at={at("broke")} n={8} spread={70} />
  <Pop at={at("fair")}><T x={960} y={150} size={90} bg="#7c3aed" rotate={-2}>Make it fair...</T></Pop>
  <Pop at={at("broke")}><T x={1460} y={330} size={84} color="#fde047" stroke rotate={3}>Snap!</T></Pop>
</>; };

// 28  "But now Mimi's piece was bigger!"
const S28 = () => { const { at, frame } = useLine(); return <>
  <Picnic a={1.25} c={0.75} m={{ mood: "surprised", look: [1, 0.5] }} b={{ mood: "surprised", earTilt: 30, look: [-1, 0.5] }} />
  <Pop at={at("now")}><T x={820} y={420} size={96} color="#fde047" stroke rotate={-3}>Now THIS one!</T></Pop>
  {frame >= at("bigger") && <SVG><path d="M820 520 L820 600" stroke="#fde047" strokeWidth={14} strokeLinecap="round" /><path d="M790 580 L820 620 L850 580" fill="none" stroke="#fde047" strokeWidth={14} strokeLinecap="round" /></SVG>}
  <Pop at={at("bigger")}><T x={960} y={140} size={100} bg="#ca8a04" rotate={2}>Mimi's is bigger!</T></Pop>
</>; };

// 29  Billu: "Hey! That's not fair either!"
const S29 = () => { const { at } = useLine(); return <>
  <Picnic a={1.25} c={0.75} m={{ mood: "worried", look: [1, 0] }} b={{ mood: "angry", pose: "point", earTilt: 55, look: [-1, 0], jump: at("hey") }} />
  <Pop at={at("hey")}><T x={1400} y={180} size={130} color="#fca5a5" stroke rotate={3}>"Hey!"</T></Pop>
  <Pop at={at("fair")}><T x={600} y={180} size={96} bg="#475569" rotate={-2}>Not fair!</T></Pop>
</>; };

// 30  "So Billu broke a bit off Mimi's piece. Now his was bigger again!"
const S30 = () => { const { at, frame } = useLine(); const t = ease(frame, at("broke"), 26); return <>
  <Picnic a={mix(1.25, 0.7, t)} c={mix(0.75, 1.15, t)} m={{ mood: "surprised", puff: 0.8, look: [1, 0.5] }} b={{ mood: "thinking", pose: "hold", earTilt: 30, look: [-1, 0.5] }} />
  {frame >= at("broke") && t < 1 && <Piece x={mix(800, 1120, t)} y={818 - Math.sin(t * Math.PI) * 120} amt={0.12} s={1.3} />}
  <CrumbRain x={820} y={730} at={at("broke")} n={8} spread={70} />
  <Pop at={at("broke")}><T x={500} y={330} size={84} color="#fde047" stroke rotate={-3}>Snap!</T></Pop>
  <Pop at={at("again")}><T x={1100} y={150} size={100} bg="#475569" rotate={2}>Bigger AGAIN!</T></Pop>
</>; };

// 31  "Crumbs fell everywhere. The two friends frowned and grumbled."
const S31 = () => { const { at, frame } = useLine(); return <>
  <Picnic a={0.7} c={1.15} m={{ mood: "angry", puff: 1, look: [1, 0], face: "left" }} b={{ mood: "angry", earTilt: 55, look: [-1, 0], face: "right" }} />
  <CrumbRain x={960} y={600} at={at("crumbs")} n={16} spread={300} />
  <Pop at={at("crumbs")}><T x={960} y={150} size={86} bg="#d97706" rotate={-2}>Crumbs everywhere!</T></Pop>
  <Pop at={at("grumbled")}><Shake at={at("grumbled")} dur={30} amount={8}><T x={960} y={330} size={110} color="#cbd5e1" stroke rotate={2}>Grumble, grumble...</T></Shake></Pop>
  {frame >= at("frowned") && <><Puff x={560} y={250} s={0.55} c="#94a3b8" o={0.85} /><Puff x={1360} y={250} s={0.55} c="#94a3b8" o={0.85} /></>}
</>; };

// 32  "Up in the banyan tree, someone was watching."
const S32 = () => { const { at, frame, dur } = useLine(); const glint = frame >= at("watching") ? 0.6 + 0.4 * Math.sin(frame / 4) : 0.3; return <>
  <Focus x={1150} y={300} to={1.9} tx={960} ty={420} dur={Math.min(60, dur)}><Hill blanket /></Focus>
  {/* two eyes with round glasses peeking from the leaves */}
  <SVG><g transform="translate(960 330) scale(1.9)">{[-46, 46].map((dx) => <g key={dx}><circle cx={dx} cy={0} r={38} fill="#e0f2fe" fillOpacity={0.5} stroke="#1e293b" strokeWidth={9} /><circle cx={dx + 8 * Math.sin(frame / 20)} cy={6} r={12} fill="#1e293b" /><circle cx={dx - 14} cy={-14} r={9} fill="white" opacity={glint} /></g>)}<path d="M-8 0 Q0 -8 8 0" stroke="#1e293b" strokeWidth={8} fill="none" /></g></SVG>
  <Pop at={at("someone")}><T x={960} y={150} size={92} color="#fef9c3" stroke rotate={-2}>Someone is watching...</T></Pop>
</>; };

// 33  "It was Kapi, a cheeky monkey with round glasses."
const S33 = () => { const { at, frame } = useLine(); return <>
  <Focus x={1150} y={300} to={1.7} tx={960} ty={560}><Hill blanket kapi={{ mood: frame >= at("cheeky") ? "excited" : "happy", pose: frame >= at("kapi") ? "wave" : "idle", face: "left", look: [-0.6, 0.6], at: 0 }} /></Focus>
  <Pop at={at("kapi")}><T x={420} y={200} size={130} color="#fcd34d" stroke rotate={-3}>Kapi!</T></Pop>
  <Pop at={at("cheeky")}><T x={1520} y={240} size={80} bg="#b45309" rotate={3}>A cheeky monkey</T></Pop>
  <Pop at={at("glasses")}><T x={1520} y={420} size={80} bg="#1e293b" rotate={-2}>Round glasses!</T></Pop>
</>; };

// 34  "Kapi swung down from a branch. Whee! Thump!"
const S34 = () => { const { at, frame } = useLine(); const p = ease(frame, at("swung"), Math.max(10, at("thump") - at("swung"))); const ang = mix(-0.2, 1, p) * Math.PI / 2; const kx = BRANCH[0] - Math.sin(ang) * 120 * p - p * 80, ky = mix(BRANCH[1], GY, p); return <>
  <Hill blanket>
    <Mimi x={500} mood={frame >= at("thump") ? "surprised" : "angry"} look={[1, -0.3]} />
    <Billu x={1580} mood={frame >= at("thump") ? "surprised" : "angry"} look={[-1, -0.3]} />
    <Kapi x={kx} y={ky} size={mix(0.4, 0.56, p)} face="left" mood="excited" pose={p < 1 ? "cheer" : "open"} look={[-0.4, 0.4]} />
    <Piece x={820} y={812} amt={0.7} /><Piece x={1100} y={812} amt={1.15} />
  </Hill>
  <Pop at={at("whee")}><T x={600} y={180} size={120} color="#fde047" stroke rotate={-4}>Wheee!</T></Pop>
  <Pop at={at("thump")}><Shake at={at("thump")}><T x={1300} y={300} size={130} color="#fdba74" stroke rotate={3}>THUMP!</T></Shake></Pop>
</>; };

// 35  Kapi: "Hello, hello! Do I hear two friends who need a judge?"
const S35 = () => { const { at, frame } = useLine(); return <>
  <Judge scale={false} m={{ mood: "surprised", look: [1, -0.1] }} b={{ mood: "surprised", look: [-1, -0.1] }} k={{ x: 960, face: "right", mood: "excited", pose: frame >= at("judge") ? "point" : "wave", look: [0, -0.2] }}>
    <Piece x={680} y={812} amt={0.7} /><Piece x={1260} y={812} amt={1.15} />
  </Judge>
  <Pop at={at("hello")}><T x={960} y={140} size={92} bg="#b45309" rotate={-2}>Hello, hello!</T></Pop>
  <Pop at={at("judge")}><T x={1460} y={300} size={96} color="#fde047" stroke rotate={3}>A judge?</T></Pop>
</>; };

// 36  Mimi: "Yes! We can't share this cake fairly."
const S36 = () => { const { at } = useLine(); return <>
  <Judge scale={false} m={{ mood: "worried", pose: "open", look: [1, -0.2] }} b={{ mood: "worried", look: [-1, -0.2] }} k={{ x: 960, face: "right", mood: "thinking", pose: "think", look: [-0.8, 0] }}>
    <Piece x={680} y={812} amt={0.7} /><Piece x={1260} y={812} amt={1.15} />
  </Judge>
  <Pop at={at("yes")}><T x={420} y={200} size={110} color="#fde68a" stroke rotate={-3}>"Yes!"</T></Pop>
  <Pop at={at("share")}><T x={1300} y={170} size={84} bg="#7c3aed" rotate={2}>We can't share fairly!</T></Pop>
</>; };

// 37  Kapi: "Don't worry! I'm the fairest judge in the whole forest!"
const S37 = () => { const { at, frame } = useLine(); return <>
  <Focus x={960} y={480} to={1.35} tx={960} ty={560}><Judge scale={false} m={{ mood: "happy", look: [1, -0.2] }} b={{ mood: "happy", look: [-1, -0.2] }} k={{ x: 960, face: "right", mood: "excited", pose: frame >= at("fairest") ? "cheer" : "open", look: [0, -0.3], jump: at("fairest") }}>
    <Piece x={680} y={812} amt={0.7} /><Piece x={1260} y={812} amt={1.15} />
  </Judge></Focus>
  <Sparkles x={960} y={300} at={at("fairest")} spread={260} color="#fde047" />
  <Pop at={at("worry")}><T x={420} y={160} size={84} bg="#16a34a" rotate={-3}>Don't worry!</T></Pop>
  <Pop at={at("fairest")}><T x={1380} y={180} size={84} color="#fde047" stroke rotate={3}>The FAIREST judge!</T></Pop>
</>; };

// 38  "Kapi pulled out a little shiny scale. Ting!"
const S38 = () => { const { at, frame } = useLine(); return <>
  <Judge scale={false} m={{ mood: "surprised", look: [1, -0.2] }} b={{ mood: "surprised", look: [-1, -0.2] }} k={{ mood: "excited", pose: "point", look: [-1, 0.3] }}>
    {frame >= at("scale") && <Pop at={at("scale")} from="up"><Scale x={SC_X} y={812} tilt={wob(frame, at("scale"), 6)} /></Pop>}
  </Judge>
  {frame >= at("ting") && <Sparkles x={SC_X} y={490} at={at("ting")} spread={160} color="#fef08a" count={10} />}
  <Pop at={at("shiny")}><T x={820} y={140} size={86} bg="#ca8a04" rotate={-2}>A shiny scale!</T></Pop>
  <Pop at={at("ting")}><Shake at={at("ting")}><T x={1350} y={300} size={130} color="#fef08a" stroke rotate={4}>TING!</T></Shake></Pop>
</>; };

// 39  "He put one piece on each side. Down went one side!"
const S39 = () => { const { at, frame } = useLine(); const pl = frame >= at("piece"), pr = frame >= at("each"); const t = tw(frame, 0, -12, at("down"), 14) + wob(frame, at("down"), 5); return <>
  <Judge tilt={t} L={pl ? 0.7 : 0} R={pr ? 1.15 : 0} m={{ mood: "neutral", look: [1, -0.2] }} b={{ mood: "neutral", look: [-1, -0.2] }} k={{ mood: "happy", pose: "hold", look: [-1, 0.2] }} />
  <Pop at={at("each")}><T x={820} y={140} size={84} bg="#7c3aed" rotate={-2}>One on each side...</T></Pop>
  <Pop at={at("down")}><Shake at={at("down")}><T x={1450} y={330} size={120} color="#fde047" stroke rotate={3}>DOWN!</T></Shake></Pop>
</>; };

// 40  Kapi: "Oh dear! This piece is heavier. Let me fix it."
const S40 = () => { const { at, frame } = useLine(); return <>
  <Judge tilt={-12 + Math.sin(frame / 10) * 1.5} m={{ mood: "neutral", look: [1, -0.2] }} b={{ mood: "neutral", look: [-1, -0.2] }} k={{ mood: frame >= at("fix") ? "excited" : "surprised", pose: "point", look: [-1, 0.5] }} />
  <Pop at={at("oh")}><T x={1300} y={140} size={96} color="#fdba74" stroke rotate={-3}>"Oh dear!"</T></Pop>
  <Pop at={at("heavier")}><T x={1050} y={330} size={80} bg="#475569" rotate={2}>Heavier!</T></Pop>
  <Pop at={at("fix")}><T x={480} y={180} size={84} bg="#16a34a" rotate={-2}>Let me fix it...</T></Pop>
</>; };

// 41  "Kapi took a big bite from the heavier piece. Nom!"
const S41 = () => { const { at, frame } = useLine(); const b = frame >= at("nom") ? 1 : 0; const R = tw(frame, 1.15, 0.55, at("nom"), 8); const t = tw(frame, -12, -4, at("nom"), 14) + wob(frame, at("nom"), 4); const e = Math.cos(t * Math.PI / 180) * 230; return <>
  <Focus x={1080} y={520} to={1.6} tx={960} ty={560}><Judge tilt={t} R={R} bR={b} m={{ mood: "surprised", look: [1, -0.2] }} b={{ mood: "surprised", look: [-1, -0.2] }} k={{ mood: "excited", pose: "hold", look: [-1, 0.4], talk: frame >= at("bite") && frame < at("nom") + 30 }} /></Focus>
  <NomBurst x={960 + (SC_X + e - 1080) * 1.6} y={560 + (600 - 520) * 1.6} at={at("nom")} />
  <Pop at={at("bite")}><T x={420} y={180} size={86} bg="#b45309" rotate={-2}>A big bite...</T></Pop>
  <Pop at={at("nom")}><Shake at={at("nom")}><T x={1500} y={200} size={140} color="#fde047" stroke rotate={4}>NOM!</T></Shake></Pop>
</>; };

// 42  "Now the other side was heavier."
const S42 = () => { const { at, frame } = useLine(); const t = tw(frame, -4, 12, at("other"), 16) + wob(frame, at("other") + 16, 5); return <>
  <Judge tilt={t} R={0.55} bR={1} m={{ mood: "surprised", look: [1, -0.2] }} b={{ mood: "surprised", look: [-1, -0.2] }} k={{ mood: "surprised", pose: "shrug", look: [-1, 0.4] }} />
  <Pop at={at("other")}><T x={820} y={150} size={96} color="#fde047" stroke rotate={-3}>Now THIS side!</T></Pop>
</>; };

// 43  Kapi: "Oh dear, oh dear! Now this one is heavier!"
const S43 = () => { const { at, frame } = useLine(); return <>
  <Judge tilt={12 + Math.sin(frame / 10) * 1.5} R={0.55} bR={1} m={{ mood: "worried", look: [1, 0.2] }} b={{ mood: "worried", look: [-1, 0.2] }} k={{ mood: "excited", pose: "point", look: [-1, 0.5] }} />
  <Pop at={at("oh")}><T x={1300} y={140} size={96} color="#fdba74" stroke rotate={-3}>"Oh dear, oh dear!"</T></Pop>
  <Pop at={at("heavier")}><T x={540} y={300} size={80} bg="#475569" rotate={2}>Heavier!</T></Pop>
</>; };

// 44  "Nom! He took a bite from that piece too."
const S44 = () => { const { at, frame } = useLine(); const L = tw(frame, 0.7, 0.35, at("nom"), 8); const t = tw(frame, 12, -3, at("nom"), 14) + wob(frame, at("nom"), 4); return <>
  <Focus x={700} y={520} to={1.5} tx={860} ty={560}><Judge tilt={t} L={L} bL={frame >= at("nom") ? 1 : 0} R={0.55} bR={1} m={{ mood: "surprised", look: [1, 0] }} b={{ mood: "surprised", look: [-1, -0.2] }} k={{ mood: "excited", pose: "hold", look: [-1, 0.4], talk: frame < 30 }} /></Focus>
  <NomBurst x={860 + (SC_X - 230 - 700) * 1.5} y={560 + (600 - 520) * 1.5} at={at("nom")} />
  <Pop at={at("nom")}><Shake at={at("nom")}><T x={1450} y={180} size={140} color="#fde047" stroke rotate={4}>NOM!</T></Shake></Pop>
  <Pop at={at("too")}><T x={1450} y={380} size={80} bg="#b45309" rotate={-2}>That piece too!</T></Pop>
</>; };

// 45  "Mimi and Billu watched with big, round eyes."
const S45 = () => { const { at, frame } = useLine(); const half = (c: React.ReactNode, left: boolean) => <div style={{ position: "absolute", left: left ? 0 : 960, top: 0, width: 960, height: H, overflow: "hidden" }}>{c}</div>; return <>
  {half(<Focus x={360} y={420} to={2.1} tx={480} ty={560}><Judge tilt={-3} L={0.35} R={0.55} bL={1} bR={1} m={{ mood: "surprised", look: [1, -0.1] }} /></Focus>, true)}
  {half(<div style={{ position: "absolute", left: -960, top: 0, width: W, height: H }}><Focus x={1590} y={420} to={2.1} tx={1440} ty={560}><Judge tilt={-3} L={0.35} R={0.55} bL={1} bR={1} b={{ mood: "surprised", look: [-1, -0.1] }} /></Focus></div>, false)}
  <div style={{ position: "absolute", left: 954, top: 0, width: 12, height: H, background: "white" }} />
  <Pop at={at("big")}><T x={960} y={120} size={96} bg="#7c3aed" rotate={-2}>Big, round eyes!</T></Pop>
  {frame >= at("round") && <Sparkles x={960} y={480} at={at("round")} spread={120} color="#fef08a" count={6} />}
</>; };

// 46  "Nom, nom! Left side, right side. Bite, bite, bite!"
const S46 = () => { const { at, frame } = useLine(); const hits = [at("nom"), at("nom", 2), at("left"), at("right"), at("bite"), at("bite", 2), at("bite", 3)];
  const n = hits.filter((h) => frame >= h).length; const L = 0.35 - Math.floor((n + 1) / 2) * 0.03, R = 0.55 - Math.floor(n / 2) * 0.06; const t = (n % 2 ? 10 : -10) + wob(frame, hits[Math.max(0, n - 1)], 6); return <>
  <Judge tilt={n ? t : -3} L={Math.max(0.16, L)} R={Math.max(0.18, R)} bL={Math.min(3, 1 + Math.floor((n + 1) / 2))} bR={Math.min(3, 1 + Math.floor(n / 2))} m={{ mood: "surprised", look: [1, 0.2] }} b={{ mood: "surprised", look: [-1, 0.2] }} k={{ mood: "excited", pose: "hold", look: [n % 2 ? -1 : -0.6, 0.4], talk: true }} />
  {hits.map((h, i) => <NomBurst key={i} x={SC_X + (i % 2 ? -230 : 230)} y={610} at={h} />)}
  <Pop at={at("nom")}><T x={500} y={150} size={110} color="#fde047" stroke rotate={-4}>Nom, nom!</T></Pop>
  <Pop at={at("left")}><T x={360} y={330} size={84} bg="#db2777" rotate={-2}>Left!</T></Pop>
  <Pop at={at("right")}><T x={1580} y={330} size={84} bg="#2563eb" rotate={2}>Right!</T></Pop>
  <Pop at={at("bite")}><Shake at={at("bite")} dur={40}><T x={1300} y={150} size={96} color="#fdba74" stroke rotate={3}>Bite, bite, bite!</T></Shake></Pop>
</>; };

// 47  "The cake got smaller, and smaller, and smaller."
const S47 = () => { const { at, frame } = useLine(); const k = (frame >= at("smaller") ? 1 : 0) + (frame >= at("smaller", 2) ? 1 : 0) + (frame >= at("smaller", 3) ? 1 : 0); const a = [0.18, 0.13, 0.09, 0.06][k]; return <>
  <Focus x={SC_X} y={560} to={1.7} tx={960} ty={540}><Judge tilt={Math.sin(frame / 5) * 8} L={a} R={a * 1.1} bL={2} bR={2} m={{ mood: "worried" }} b={{ mood: "worried" }} k={{ mood: "excited", pose: "hold", talk: true }} /></Focus>
  {["Smaller...", "and smaller...", "and SMALLER!"].map((s, i) => <Pop key={i} at={at("smaller", i + 1)}><T x={[380, 960, 1540][i]} y={[160, 120, 160][i]} size={[90, 80, 70][i]} bg={["#7c3aed", "#6d28d9", "#5b21b6"][i]} rotate={i % 2 ? 2 : -2}>{s}</T></Pop>)}
</>; };

// 48  Billu: "Um, Kapi? Our cake is getting very tiny."
const S48 = () => { const { at } = useLine(); return <>
  <Judge tilt={4} L={0.06} R={0.07} bL={2} bR={2} m={{ mood: "worried", look: [1, 0.3] }} b={{ mood: "worried", pose: "point", look: [-1, 0] }} k={{ mood: "happy", pose: "hold", look: [-1, 0.4] }} />
  <Pop at={at("um")}><T x={1560} y={220} size={110} color="#cbd5e1" stroke rotate={3}>"Um..."</T></Pop>
  <Pop at={at("tiny")}><T x={820} y={150} size={96} bg="#475569" rotate={-2}>Very tiny!</T></Pop>
</>; };

// 49  Kapi: "Almost fair! Just one more bite!"
const S49 = () => { const { at, frame } = useLine(); return <>
  <Focus x={1220} y={430} to={1.5} tx={1100} ty={560}><Judge tilt={4 + Math.sin(frame / 9) * 2} L={0.06} R={0.07} bL={2} bR={2} m={{ mood: "worried" }} b={{ mood: "worried", look: [-1, 0] }} k={{ mood: "excited", pose: frame >= at("one") ? "point" : "open", look: [-0.4, -0.2] }} /></Focus>
  <Pop at={at("almost")}><T x={420} y={130} size={88} bg="#b45309" rotate={-2}>Almost fair!</T></Pop>
  <Pop at={at("one")}><T x={440} y={340} size={92} color="#fde047" stroke rotate={3}>ONE more bite!</T></Pop>
</>; };

// 50  "Nom! Now there were only two little crumbs left."
const S50 = () => { const { at, frame } = useLine(); const a = tw(frame, 0.06, 0.03, at("nom"), 8); return <>
  <Focus x={SC_X} y={560} to={1.8} tx={960} ty={520}><Judge tilt={tw(frame, 4, 0, at("nom"), 20) + wob(frame, at("nom"), 4)} L={a} R={a} m={{ mood: "surprised" }} b={{ mood: "surprised" }} k={{ mood: "happy", pose: "hold" }} /></Focus>
  <NomBurst x={960 + 230 * 1.8} y={660} at={at("nom")} />
  <Pop at={at("nom")}><Shake at={at("nom")}><T x={480} y={160} size={120} color="#fde047" stroke rotate={-4}>NOM!</T></Shake></Pop>
  {frame >= at("two") && <Counter x={1560} y={190} from={1} to={2} at={at("two")} dur={20} size={150} color="#fde047" />}
  <Pop at={at("crumbs")}><T x={960} y={120} size={86} bg="#7c3aed" rotate={2}>Two little crumbs</T></Pop>
</>; };

// 51  Kapi: "There! Perfectly fair! One crumb each!"
const S51 = () => { const { at, frame } = useLine(); return <>
  <Judge tilt={0} L={0.03} R={0.03} m={{ mood: "surprised", look: [1, 0.3] }} b={{ mood: "surprised", look: [-1, 0.3] }} k={{ mood: "excited", pose: frame >= at("each") ? "open" : "cheer", look: [-0.4, -0.2], jump: at("perfectly") }} />
  <Sparkles x={1220} y={300} at={at("perfectly")} spread={200} color="#fde047" />
  <Pop at={at("perfectly")}><T x={960} y={140} size={92} color="#fde047" stroke rotate={-2}>"Perfectly fair!"</T></Pop>
  <Pop at={at("each")}><T x={960} y={300} size={86} bg="#b45309" rotate={2}>One crumb each!</T></Pop>
</>; };

// 52  "Mimi looked at her crumb. Billu looked at his crumb."
const S52 = () => { const { at, frame } = useLine(); const half = (c: React.ReactNode, left: boolean, show: boolean) => <div style={{ position: "absolute", left: left ? 0 : 960, top: 0, width: 960, height: H, overflow: "hidden", opacity: show ? 1 : 0.3 }}>{c}</div>;
  const Close: React.FC<{ id: "mimi" | "billu" }> = ({ id }) => <><div style={{ ...FULL, background: SKY.gold }} /><svg width={960} height={H} style={FULL}><path d="M0 720 Q480 660 960 700 V1080 H0 Z" fill="#7cc46a" /></svg>
    <Character id={id} x={480} y={1180} size={1.05} mood="sad" look={[0, 0.9]} face={id === "billu" ? "left" : "right"} />
    <SVG><PieceG x={480} y={760} amt={0.03} s={2.4} /></SVG></>; return <>
  {half(<Close id="mimi" />, true, true)}
  {half(<Close id="billu" />, false, frame >= at("billu"))}
  <div style={{ position: "absolute", left: 954, top: 0, width: 12, height: H, background: "white" }} />
  <Pop at={at("crumb")}><T x={480} y={110} size={76} bg="#ca8a04" rotate={-2}>Mimi's crumb</T></Pop>
  <Pop at={at("crumb", 2)}><T x={1440} y={110} size={76} bg="#475569" rotate={2}>Billu's crumb</T></Pop>
</>; };

// 53  "Then they looked at each other."
const S53 = () => { const { at, frame } = useLine(); const lk = frame >= at("looked") ? 1 : 0; return <>
  <Focus x={960} y={480} to={1.3} tx={960} ty={540}><Hill blanket>
    <Mimi x={700} mood="sad" look={lk ? [1, -0.1] : [0.3, 0.8]} />
    <Billu x={1220} mood="sad" look={lk ? [-1, -0.1] : [-0.3, 0.8]} />
    <Piece x={850} y={812} amt={0.03} s={1.6} /><Piece x={1070} y={812} amt={0.03} s={1.6} />
  </Hill></Focus>
  <Pop at={at("each")}><T x={960} y={150} size={86} bg="#7c3aed" rotate={-2}>Each other...</T></Pop>
</>; };

// 54  Mimi: "Oh, Billu. We were so busy fighting, we lost our whole cake."
const S54 = () => { const { at } = useLine(); return <>
  <Hill blanket>
    <Mimi x={700} mood="sad" pose="open" look={[1, -0.1]} />
    <Billu x={1220} mood="sad" look={[-1, -0.1]} />
    <Piece x={850} y={812} amt={0.03} s={1.6} /><Piece x={1070} y={812} amt={0.03} s={1.6} />
  </Hill>
  <Thought x={420} y={260} w={380} h={260} at={at("fighting")} tail={[620, 430]}><svg width={380} height={260}><HoneyCakeG x={190} y={210} s={0.6} /><path d="M60 40 L320 220" stroke="#ef4444" strokeWidth={16} strokeLinecap="round" opacity={0.85} /></svg></Thought>
  <Pop at={at("lost")}><T x={1380} y={180} size={92} bg="#475569" rotate={2}>We lost our cake!</T></Pop>
</>; };

// 55  Billu: "You're right. I'm sorry I was so grumpy, Mimi."
const S55 = () => { const { at, frame } = useLine(); return <>
  <Hill blanket>
    <Mimi x={700} mood="sad" look={[1, -0.1]} />
    <Billu x={1220} mood={frame >= at("sorry") ? "worried" : "sad"} pose={frame >= at("sorry") ? "open" : "idle"} look={[-1, -0.1]} />
    <Piece x={850} y={812} amt={0.03} s={1.6} /><Piece x={1070} y={812} amt={0.03} s={1.6} />
  </Hill>
  <Pop at={at("sorry")}><T x={1360} y={180} size={110} color="#fda4af" stroke rotate={3}>"I'm sorry."</T></Pop>
</>; };

// 56  Mimi: "I'm sorry too. Being friends matters more than cake."
const S56 = () => { const { at, frame } = useLine(); return <>
  <Hill blanket>
    <Mimi x={720} mood="happy" pose={frame >= at("friends") ? "open" : "idle"} look={[1, -0.1]} />
    <Billu x={1200} mood="happy" look={[-1, -0.1]} />
  </Hill>
  {frame >= at("friends") && <Hearts x={960} y={330} at={at("friends")} count={7} />}
  <Pop at={at("sorry")}><T x={500} y={160} size={86} bg="#db2777" rotate={-2}>Sorry too!</T></Pop>
  <Pop at={at("friends")}><T x={1300} y={150} size={92} color="#fda4af" stroke rotate={2}>Friends matter</T></Pop>
  <Pop at={at("more")}><T x={1300} y={290} size={92} bg="#7c3aed" rotate={-2}>more than cake!</T></Pop>
</>; };

// 57  "Billu's tail curled up happily. Mimi's fur went soft again."
const S57 = () => { const { at, frame } = useLine(); return <>
  <Hill blanket>
    <Mimi x={760} mood="happy" look={[1, -0.1]} puff={1 - ease(frame, at("soft"), 20)} />
    <Billu x={1160} mood="excited" look={[-1, -0.1]} jump={at("curled")} />
  </Hill>
  <Hearts x={960} y={360} at={at("happily")} count={6} />
  <Pop at={at("curled")}><T x={1450} y={180} size={86} bg="#475569" rotate={3}>Happy tail!</T></Pop>
  <Pop at={at("soft")}><T x={480} y={180} size={86} color="#fde68a" stroke rotate={-3}>Soft fur again!</T></Pop>
</>; };

// 58  "Then the two friends began to giggle at their tiny crumbs."
const S58 = () => { const { at, frame } = useLine(); const g = frame >= at("giggle"); const sh = g ? Math.sin(frame / 3) * 6 : 0; return <>
  <Hill blanket>
    <Mimi x={760} y={GY + (g ? Math.abs(sh) : 0)} mood={g ? "excited" : "happy"} look={[0.6, 0.4]} talk={g} />
    <Billu x={1160} y={GY + (g ? Math.abs(sh) : 0)} mood={g ? "excited" : "happy"} look={[-0.6, 0.4]} talk={g} />
    <Piece x={900} y={812} amt={0.03} s={1.6} /><Piece x={1020} y={812} amt={0.03} s={1.6} />
  </Hill>
  <Pop at={at("giggle")}><T x={480} y={200} size={100} color="#fde047" stroke rotate={-4}>Hee hee!</T></Pop>
  <Pop at={at("giggle") + 12}><T x={1460} y={200} size={100} color="#fde047" stroke rotate={4}>Ha ha!</T></Pop>
  <Pop at={at("tiny")}><T x={960} y={110} size={76} bg="#7c3aed" rotate={-2}>Tiny crumbs!</T></Pop>
</>; };

// 59  "Kapi looked at the crumbs too, and his cheeks went pink."
const S59 = () => { const { at, frame } = useLine(); return <>
  <Focus x={1220} y={430} to={1.6} tx={1100} ty={560}><Judge tilt={0} L={0.03} R={0.03} m={{ mood: "happy" }} b={{ mood: "happy", look: [-1, -0.2] }} k={{ mood: frame >= at("pink") ? "worried" : "neutral", look: [-0.6, 0.6], blush: ease(frame, at("pink"), 16) }} /></Focus>
  <Pop at={at("crumbs")}><T x={420} y={160} size={84} bg="#7c3aed" rotate={-2}>Kapi looks...</T></Pop>
  <Pop at={at("pink")}><T x={420} y={330} size={100} color="#fda4af" stroke rotate={3}>Pink cheeks!</T></Pop>
</>; };

// 60  Kapi: "Oh my. I think I nibbled a teeny bit too much."
const S60 = () => { const { at, frame } = useLine(); return <>
  <Judge scale={false} m={{ mood: "happy", look: [1, -0.1] }} b={{ mood: "happy", look: [-1, -0.1] }} k={{ x: 960, face: "right", mood: "worried", pose: frame >= at("teeny") ? "cover" : "shrug", look: [0, 0.2], blush: 1 }} />
  <Pop at={at("oh")}><T x={960} y={140} size={96} color="#fdba74" stroke rotate={-2}>"Oh my..."</T></Pop>
  <Pop at={at("teeny")}><T x={1460} y={320} size={80} bg="#b45309" rotate={3}>A teeny bit too much!</T></Pop>
</>; };

// 61  Kapi: "I'm sorry, friends. Let me make it up to you."
const S61 = () => { const { at, frame } = useLine(); return <>
  <Judge scale={false} m={{ mood: "happy", look: [1, -0.1] }} b={{ mood: "happy", look: [-1, -0.1] }} k={{ x: 960, face: "right", mood: frame >= at("make") ? "happy" : "worried", pose: "open", look: [0, 0], blush: 1 - ease(frame, at("make"), 30) * 0.6 }} />
  <Pop at={at("sorry")}><T x={960} y={140} size={100} color="#fda4af" stroke rotate={-2}>"Sorry, friends!"</T></Pop>
  {frame >= at("sorry") && <Hearts x={960} y={330} at={at("sorry")} count={4} />}
  <Pop at={at("make")}><T x={960} y={300} size={80} bg="#16a34a" rotate={2}>Let me make it up!</T></Pop>
</>; };

// 62  Kapi: "I know where the sweetest bananas grow!"
const S62 = () => { const { at, frame } = useLine(); return <>
  <Judge scale={false} m={{ mood: "excited", look: [1, -0.2], jump: at("bananas") }} b={{ mood: "excited", look: [-1, -0.2], jump: at("bananas") + 6 }} k={{ x: 960, face: "right", mood: "excited", pose: "cheer", look: [0, -0.4], blush: 0.3 }} />
  {frame >= at("bananas") && <Pop at={at("bananas")}><Bananas x={960} y={150} s={1.2} rot={Math.sin(frame / 10) * 8} /></Pop>}
  {frame >= at("bananas") && <Sparkles x={960} y={220} at={at("bananas")} spread={200} color="#fde047" />}
  <Pop at={at("sweetest")}><T x={1460} y={240} size={92} color="#fde047" stroke rotate={3}>Sweet bananas!</T></Pop>
</>; };

// 63  "So the three new friends hurried back to Granny Bear's kitchen."
const S63 = () => { const { at, frame, dur } = useLine(); const p = ease(frame, 0, dur); const x0 = mix(1900, 900, p); return <>
  <Yard wind={0.6} pile={1} scatter={0}>
    <Mimi x={x0} face="left" walk mood="happy" look={[-1, 0]} />
    <Kapi x={x0 + 260} face="left" walk mood="happy" look={[-1, 0]} />
    <Bananas x={x0 + 180} y={500} s={0.55} rot={-20} />
    <Billu x={x0 + 520} face="left" walk mood="happy" look={[-1, 0]} />
  </Yard>
  <Pop at={at("three")}><T x={1200} y={150} size={84} bg="#7c3aed" rotate={-2}>Three new friends!</T></Pop>
  <Pop at={at("kitchen")}><T x={600} y={250} size={80} bg="#be185d" rotate={2}>Back to Granny's!</T></Pop>
</>; };

// 64  Granny: "Back so soon? Where is the cake?"
const S64 = () => { const { at, frame } = useLine(); return <>
  <KitchenTable m={{ mood: "worried", look: [-1, -0.1] }} b={{ mood: "worried", look: [-1, -0.1] }} g={{ mood: frame >= at("where") ? "surprised" : "happy", pose: frame >= at("where") ? "shrug" : "wave", look: [1, -0.1] }} k={{ mood: "worried", blush: 0.5 }} />
  <Pop at={at("back")}><T x={600} y={150} size={92} bg="#be185d" rotate={-2}>Back so soon?</T></Pop>
  <Pop at={at("cake")}><Icon name="question" x={960} y={430} size={160} color="#7c3aed" /></Pop>
</>; };

// 65  Mimi: "We had a little trouble sharing, Granny."
const S65 = () => { const { at } = useLine(); return <>
  <KitchenTable m={{ mood: "worried", pose: "open", look: [-1, -0.1] }} b={{ mood: "worried", look: [-1, -0.1] }} g={{ mood: "neutral", look: [1, -0.1] }} k={{ mood: "worried", blush: 0.5 }}
    top={<><Piece x={900} y={TABLE_TOP + 4} amt={0.03} s={1.6} /><Piece x={1020} y={TABLE_TOP + 4} amt={0.03} s={1.6} /></>} />
  <Pop at={at("trouble")}><T x={960} y={150} size={86} bg="#475569" rotate={-2}>A little trouble...</T></Pop>
  <Pop at={at("sharing")}><T x={960} y={290} size={80} color="#fde68a" stroke rotate={2}>...sharing!</T></Pop>
</>; };

// 66  Billu: "Can we help you bake a new one? Kapi brought bananas!"
const S66 = () => { const { at, frame } = useLine(); return <>
  <KitchenTable m={{ mood: "happy", look: [-1, -0.1] }} b={{ mood: "excited", pose: "open", look: [-1, -0.1] }} g={{ mood: frame >= at("bananas") ? "excited" : "happy", look: [1, -0.1] }} k={{ mood: "excited", pose: "cheer", look: [-1, -0.2] }} />
  {frame >= at("bananas") && <Pop at={at("bananas")}><Bananas x={1460} y={300} s={0.8} rot={Math.sin(frame / 8) * 10} /></Pop>}
  <Pop at={at("bake")}><T x={760} y={150} size={92} bg="#16a34a" rotate={-2}>Bake a new one?</T></Pop>
  <Pop at={at("bananas")}><T x={1460} y={170} size={80} color="#fde047" stroke rotate={3}>Bananas!</T></Pop>
</>; };

// 67  "Granny Bear smiled and tied on her apron."
const S67 = () => { const { at, frame, dur } = useLine(); return <>
  <Focus x={470} y={500} to={1.5} tx={700} ty={560} dur={dur}><KitchenTable m={{ mood: "happy", look: [-1, -0.1] }} b={{ mood: "happy", look: [-1, -0.1] }} g={{ mood: "happy", pose: frame >= at("tied") ? "cheer" : "idle", look: [1, -0.1], apron: ease(frame, at("apron"), 14) }} k={{ mood: "happy" }} /></Focus>
  <Pop at={at("smiled")}><T x={1400} y={200} size={86} bg="#be185d" rotate={2}>Granny smiles</T></Pop>
  <Pop at={at("apron")}><T x={1400} y={370} size={96} color="#fbcfe8" stroke rotate={-3}>Apron on!</T></Pop>
</>; };

// 68  "They mashed and mixed and stirred. Bobo came to help too!"
const S68 = () => { const { at, frame } = useLine(); return <>
  <KitchenTable m={{ mood: "excited", pose: "hold", look: [0.5, 0.6] }} b={{ mood: "excited", pose: "hold", look: [-0.5, 0.6] }} g={{ mood: "happy", pose: "hold", apron: 1, look: [1, 0.4] }} k={{ mood: "excited", pose: "cheer" }}
    bo={frame >= at("bobo") ? { mood: "excited", pose: "cheer", at: at("bobo"), jump: at("help") } : false}
    top={<><Bowl x={TABLE_X} y={TABLE_TOP + 30} s={0.8} stir={frame} />{frame < at("mixed") && <BananasG x={TABLE_X + 200} y={TABLE_TOP - 70} s={0.5} rot={60} />}</>} />
  {["Mash!", "Mix!", "Stir!"].map((w, i) => <Pop key={w} at={at(["mashed", "mixed", "stirred"][i])}><Shake at={at(["mashed", "mixed", "stirred"][i])}><T x={[420, 960, 1500][i]} y={[160, 120, 160][i]} size={100} color="#fde047" stroke rotate={i % 2 ? 3 : -3}>{w}</T></Shake></Pop>)}
  <Pop at={at("bobo")}><T x={960} y={290} size={76} bg="#2563eb" rotate={2}>Bobo helps too!</T></Pop>
</>; };

// 69  "Soon, a warm banana honey cake came out of the oven."
const S69 = () => { const { at, frame } = useLine(); const p = ease(frame, at("out"), 30); return <>
  <Kitchen oven={1 - p * 0.6} eve={0.35}>
    <Mimi x={760} look={[-1, 0]} mood="excited" />
    <Character id="bobo" x={960} y={GY} size={0.6} mood="excited" look={[-1, 0]} />
    <Billu x={1160} look={[-1, 0]} mood="excited" />
    <Table />
    <Granny x={mix(430, 560, p)} face="right" mood="happy" pose="hold" apron={1} look={[1, 0]} />
    <HoneyCake x={mix(250, 700, p)} y={mix(700, 520, p)} s={0.7} banana />
    <Kapi x={1460} face="left" mood="excited" look={[-1, 0]} />
  </Kitchen>
  {p > 0.1 && [0, 1, 2].map((k) => { const t = ((frame / 40) + k / 3) % 1; return <div key={k} style={{ position: "absolute", left: mix(250, 700, p) - 40 + k * 40, top: mix(560, 380, p) - t * 140, fontSize: 56, fontWeight: 900, color: "white", opacity: Math.sin(t * Math.PI) * 0.9, fontFamily: "Rubik" }}>~</div>; })}
  <Pop at={at("warm")}><T x={960} y={120} size={86} bg="#d97706" rotate={-2}>Banana honey cake!</T></Pop>
  <Pop at={at("oven")}><T x={1460} y={300} size={80} color="#fde68a" stroke rotate={3}>Warm and yummy!</T></Pop>
</>; };

// 70  Granny: "Now, here's a clever way to share."
const S70 = () => { const { at, frame } = useLine(); return <>
  <KitchenTable eve={0.6} cake="banana" m={{ mood: "happy", look: [-1, -0.2] }} b={{ mood: "happy", look: [-1, -0.2] }} g={{ mood: "happy", pose: "think", apron: 1, look: [1, -0.3] }} k={{ mood: "happy", look: [-1, -0.2] }} />
  <Pop at={at("clever")}><Icon name="bulb" x={470} y={170} size={150} color="yellow" /></Pop>
  {frame >= at("clever") && <Sparkles x={470} y={170} at={at("clever")} spread={120} color="#fef08a" />}
  <Pop at={at("clever")}><T x={1100} y={170} size={96} color="#fde047" stroke rotate={2}>A clever way!</T></Pop>
</>; };

// 71  Granny: "One friend cuts the cake, and the other friend picks first."
const S71 = () => { const { at } = useLine(); return <>
  <div style={{ ...FULL, background: "radial-gradient(circle at 50% 45%, #fff7ed 0%, #fde68a 100%)" }} />
  <Pop at={at("cuts")}><Character id="mimi" x={500} y={760} size={0.6} mood="happy" pose="hold" look={[0.8, 0.4]} /></Pop>
  <Pop at={at("cuts")}><TopCake x={500} y={300} r={130} cut={1} /></Pop>
  <Pop at={at("cuts")}><T x={500} y={110} size={80} bg="#ca8a04" rotate={-2}>1. One cuts</T></Pop>
  <Pop at={at("picks")}><Character id="billu" x={1420} y={760} size={0.6} face="left" mood="excited" pose="point" look={[-0.8, -0.4]} /></Pop>
  <Pop at={at("picks")}><TopCake x={1420} y={300} r={130} cut={1} split={1} /></Pop>
  <Pop at={at("picks")}><T x={1420} y={110} size={80} bg="#475569" rotate={2}>2. One picks first</T></Pop>
  <Pop at={at("other")}><T x={960} y={430} size={110} color="#7c3aed" stroke>+</T></Pop>
</>; };

// 72  "With Granny's help, Mimi cut the cake right down the middle."
const S72 = () => { const { at, frame } = useLine(); const c = ease(frame, at("cut"), Math.max(20, at("middle") - at("cut") + 10)); return <>
  <Kitchen eve={0.75}>
    <Granny x={560} mood="happy" pose="point" apron={1} look={[1, 0.6]} size={0.66} />
    <Character id="mimi" x={1400} y={GY} size={0.62} face="left" mood="thinking" pose="hold" look={[-1, 0.4]} />
  </Kitchen>
  <TopCake x={960} y={430} r={240} cut={c} />
  <SVG><g transform={`translate(960 ${430 - 240 + 480 * c})`}><rect x={-10} y={-120} width={20} height={110} rx={8} fill="#d6a76a" stroke="#7c4a1e" strokeWidth={4} /><path d="M-14 -10 H14 L6 30 H-6 Z" fill="#cbd5e1" stroke="#64748b" strokeWidth={4} /></g></SVG>
  <Pop at={at("help")}><T x={420} y={130} size={80} bg="#be185d" rotate={-2}>Granny helps</T></Pop>
  <Pop at={at("middle")}><T x={1460} y={170} size={90} color="#fde047" stroke rotate={3}>Right down the middle!</T></Pop>
</>; };

// 73  Billu: "Wow! Both pieces look exactly the same!"
const S73 = () => { const { at, frame } = useLine(); const sp = ease(frame, at("wow"), 20); return <>
  <Kitchen eve={0.8}>
    <Character id="billu" x={1460} y={GY} size={0.62} face="left" mood="excited" pose="cheer" look={[-1, 0.2]} jump={at("same")} />
    <Character id="mimi" x={440} y={GY} size={0.6} mood="happy" look={[1, 0.2]} />
  </Kitchen>
  <TopCake x={960} y={430} r={240} cut={1} split={sp} />
  <Pop at={at("same")}><T x={960} y={430} size={150} color="#fde047" stroke>=</T></Pop>
  <Pop at={at("wow")}><T x={960} y={110} size={110} color="#fde68a" stroke rotate={-3}>"Wow!"</T></Pop>
  <Pop at={at("exactly")}><T x={960} y={760} size={84} bg="#16a34a" rotate={2}>Exactly the same!</T></Pop>
</>; };

// 74  "Then they cut slices for Kapi, Bobo and Granny too."
const S74 = () => { const { at, frame } = useLine(); const sl = clamp01((frame - at("slices")) / 50); return <>
  <Kitchen eve={0.85} />
  <TopCake x={960} y={440} r={250} cut={1} split={0.5} slices={sl} />
  <Pop at={at("kapi")}><Character id="kapi" x={330} y={760} size={0.5} mood="excited" pose="wave" look={[1, -0.2]} /></Pop>
  <Pop at={at("bobo")}><Character id="bobo" x={1560} y={760} size={0.5} face="left" mood="excited" pose="wave" look={[-1, -0.2]} /></Pop>
  <Pop at={at("granny")}><Character id="granny" x={1800} y={800} size={0.48} face="left" specs="eyes" mood="happy" pose="wave" look={[-1, -0.2]} /></Pop>
  <Pop at={at("slices")}><T x={960} y={110} size={86} bg="#d97706" rotate={-2}>Slices for everyone!</T></Pop>
</>; };

// 75  "Everyone ate cake together by the warm lamplight. Yum!"
const S75 = () => { const { at } = useLine(); return <>
  <Kitchen eve={1}>
    <Mimi x={760} mood="happy" look={[0.3, 0.2]} talk />
    <Character id="bobo" x={960} y={GY} size={0.6} mood="excited" look={[0, 0.2]} talk />
    <Billu x={1160} mood="happy" look={[-0.3, 0.2]} talk />
    <Table>{[[760, 0.12], [900, 0.12], [1020, 0.12], [1160, 0.12]].map(([px, a]) => <Piece key={px} x={px} y={TABLE_TOP + 26} amt={a} s={0.85} />)}</Table>
    <Granny x={470} mood="happy" apron={1} look={[1, 0]} />
    <Kapi x={1460} face="left" mood="excited" look={[-1, 0]} talk />
  </Kitchen>
  <Pop at={at("lamplight")}><T x={960} y={330} size={76} color="#fef08a" stroke rotate={-2}>Warm lamplight</T></Pop>
  <Pop at={at("yum")}><Shake at={at("yum")}><T x={1560} y={150} size={130} color="#fde047" stroke rotate={4}>Yum!</T></Shake></Pop>
  <Hearts x={960} y={300} at={at("yum")} count={6} />
</>; };

// 76  Kapi: "This is the fairest cake I've ever tasted!"
const S76 = () => { const { at } = useLine(); return <>
  <Focus x={1460} y={500} to={1.4} tx={1300} ty={560}><Kitchen eve={1}>
    <Billu x={1160} mood="happy" look={[1, -0.1]} />
    <Table>{[[1020, 0.12], [1160, 0.12]].map(([px, a]) => <Piece key={px} x={px} y={TABLE_TOP + 26} amt={a} s={0.85} />)}</Table>
    <Kapi x={1460} face="left" mood="excited" pose="cheer" look={[-0.4, -0.3]} jump={at("fairest")} />
  </Kitchen></Focus>
  <Sparkles x={1300} y={300} at={at("fairest")} spread={240} color="#fde047" />
  <Pop at={at("fairest")}><T x={560} y={200} size={100} color="#fde047" stroke rotate={-3}>The FAIREST cake!</T></Pop>
</>; };

/** Bobo's lesson corner: the warm evening kitchen, Bobo on the left. */
const Lesson: React.FC<{ b?: Who; children?: React.ReactNode }> = ({ b = {}, children }) => <>
  <Kitchen eve={1} />
  <div style={{ ...FULL, background: "rgba(255,247,237,0.35)" }} />
  <Bobo x={360} size={0.82} mood="happy" look={[0.6, -0.2]} {...b} />
  {children}
</>;

// 77  Bobo: "When friends fight over who gets more, everyone can end up with less."
const S77 = () => { const { at, frame } = useLine(); return <>
  <Lesson b={{ pose: "point" }} />
  <Pop at={at("fight")}><T x={1150} y={130} size={92} bg="#475569" rotate={-2}>Fight for MORE...</T></Pop>
  <Pop at={at("less")}><T x={1150} y={350} size={110} color="#fca5a5" stroke rotate={2}>...get LESS!</T></Pop>
  {frame >= at("less") && <SVG><PieceG x={1060} y={620} amt={0.03} s={2.6} /><PieceG x={1240} y={620} amt={0.03} s={2.6} /></SVG>}
</>; };

// 78  Bobo: "But when we share kindly, there's enough for everyone!"
const S78 = () => { const { at, frame } = useLine(); return <>
  <Lesson b={{ mood: "excited", pose: frame >= at("everyone") ? "cheer" : "open", jump: at("everyone") }} />
  <Pop at={at("share")}><T x={1150} y={130} size={92} bg="#db2777" rotate={-2}>Share kindly...</T></Pop>
  <Pop at={at("enough")}><T x={1150} y={350} size={96} color="#fde047" stroke rotate={2}>Enough for EVERYONE!</T></Pop>
  {frame >= at("enough") && <SVG>{[0, 1, 2, 3, 4].map((i) => <PieceG key={i} x={900 + i * 130} y={640} amt={0.3} s={1.2} />)}</SVG>}
  <Hearts x={1150} y={480} at={at("kindly")} count={6} />
</>; };

// 79  Bobo: "Little explorers, next time one piece looks bigger, how will YOU share it?"
const S79 = () => { const { at, frame } = useLine(); return <>
  <Lesson b={{ pose: "point", look: [0.6, -0.3] }} />
  <Pop at={at("piece")}><Piece x={1000} y={620} amt={0.8} s={1.5} /></Pop>
  <Pop at={at("bigger")}><Piece x={1330} y={620} amt={1.2} s={1.5} /></Pop>
  {frame >= at("how") && <Pop at={at("how")}><Icon name="question" x={1660} y={430} size={190} color="#7c3aed" /></Pop>}
  <Pop at={at("explorers")}><T x={1200} y={120} size={70} bg="#7c3aed" rotate={-2}>One piece looks bigger...</T></Pop>
  <Pop at={at("you")}><T x={1200} y={760} size={90} color="#fde047" stroke rotate={2}>How will YOU share it?</T></Pop>
</>; };

// 80  Bobo: "Bye-bye, little explorers! See you in the next story!"
const S80 = () => { const { at, sec } = useLine(); return <>
  <Kitchen eve={1}>
    <Mimi x={760} mood="excited" pose="wave" look={[0, 0]} />
    <Character id="bobo" x={960} y={GY} size={0.64} mood="excited" pose="wave" look={[0, 0]} jump={at("byebye")} />
    <Billu x={1160} mood="excited" pose="wave" look={[0, 0]} />
    <Table><HoneyCake x={TABLE_X} y={TABLE_TOP + 8} s={0.7} banana /></Table>
    <Granny x={430} mood="happy" pose="wave" apron={1} look={[0.5, 0]} />
    <Kapi x={1490} face="left" mood="excited" pose="wave" look={[-0.5, 0]} />
  </Kitchen>
  <TitleSign x={960} y={210} scale={0.62} at={sec(0.05)} />
  <Pop at={at("next")}><T x={1560} y={420} size={70} bg="#2563eb" rotate={2}>See you next time!</T></Pop>
</>; };

/* ============================== thumbnail art (no text) ============================== */
// Kapi BIG in the middle holding the tipping scale, NOM crumbs flying, the two cats wide-eyed. Title on the LEFT.
const ThumbArt: React.FC = () => <>
  <Hill blanket wind={0} />
  <div style={{ position: "absolute", left: 1300 - 560, top: -100, width: 1120, height: 1120, borderRadius: "50%", background: "radial-gradient(circle, rgba(254,249,195,0.6) 0%, rgba(254,249,195,0) 70%)" }} />
  <Character id="billu" x={1790} y={1090} size={0.9} face="left" mood="surprised" look={[-1, -0.4]} />
  <Kapi x={1390} y={1160} size={1.25} face="left" mood="excited" pose="hold" look={[-0.6, 0.2]} />
  <Scale x={1080} y={1060} s={1.35} tilt={-14} L={0.25} R={0.55} bL={2} bR={1} />
  <NomBurst x={1390} y={500} at={-12} />
</>;

export default episode({
  id: "x12",
  timing,
  world: "story",
  wide: true,
  accent: "#fbbf24",
  flags: {},
  thumb: { art: ThumbArt, title: "Is this judge FAIR?", sub: "Watch the cake!", side: "left", color: "#fde047" },
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27, S28, S29, S30, S31, S32, S33, S34, S35, S36, S37, S38, S39, S40, S41, S42, S43, S44, S45, S46, S47, S48, S49, S50, S51, S52, S53, S54, S55, S56, S57, S58, S59, S60, S61, S62, S63, S64, S65, S66, S67, S68, S69, S70, S71, S72, S73, S74, S75, S76, S77, S78, S79, S80],
});
