// x03: Bobo the Story Explorer, Episode 3: "Rocky and the Rainy Day Picnic | Full Story"  (16:9 long video, daily run 2026-12-18)
// Rocky planned a meadow picnic for a whole week. Rain! "Rain, rain, go away" doesn't work, the umbrella picnic flips
// inside out, and Rocky flops on the rug: "The whole day is ruined." Bobo: "When plans change, we make a new plan!"
// Little Deer: "Let's make a meadow, right here inside!" Paper flowers (Tula), a green blanket (Little Deer), a smiling
// paper sun (Bobo), an inside-meadow picnic, a rainy day band with pots and spoons, then a rainbow and puddle splashing.
// Places: Rocky's round house + garden on Hoppleberry Hill on a RAINY MORNING, and the cosy room inside.
// Lesson: when plans change, make a new plan; fun can find you anywhere. Frame 1920x1080, feet on GY = 800, captions y 846-1046.
// Props used again by the 9:16 Short (e19) are exported and drawn around their own x, y, scale.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import timing from "../timing/x03.json";
import { episode, useLine, Character, Icon, Txt, Card, Sparkles, Hearts, Cloud, Move, Shake, Show, Pop, Float, ease, shade } from "../kit";
import type { Mood, Pose } from "../kit";
import { World, Notes, TitleSign } from "./x01";

const T: React.FC<React.ComponentProps<typeof Txt>> = (p) => <Txt maxWidth={1760} {...p} />;
const FULL: React.CSSProperties = { position: "absolute", inset: 0 };
const W = 1920, GY = 800;
const rnd = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
type P = [number, number];

type Who = Partial<{ x: number; y: number; size: number; mood: Mood; pose: Pose; look: P; face: "left" | "right"; holding: string; walk: boolean; jump: number; at: number; out: number; arms: [number, number]; earTilt: number; boots: string; hat: string; towel: string; talk: boolean }>;
const Rocky: React.FC<Who> = (p) => <Character id="rocky" x={960} y={GY} size={0.76} {...p} />;
const Bobo: React.FC<Who> = (p) => <Character id="bobo" x={600} y={GY} size={0.76} {...p} />;
const Deer: React.FC<Who> = (p) => <Character id="deer" x={1300} y={GY} size={0.68} {...p} />;
const Tula: React.FC<Who> = (p) => <Character id="tula" x={1560} y={GY} size={0.64} hat="#fde68a" {...p} />;

/** Someone sitting down: squashed a little at the feet. */
const Sit: React.FC<{ x: number; y?: number; s?: number; children: React.ReactNode }> = ({ x, y = GY, s = 1, children }) => (
  <div style={{ ...FULL, transformOrigin: `${x}px ${y}px`, transform: `translateY(${14 * s}px) scale(${1 + 0.05 * s}, ${1 - 0.1 * s})` }}>{children}</div>
);

/* ============================== exported props (also used in e19) ============================== */

/** Falling rain over a w x h frame. amount 0..1. */
export const Rainfall: React.FC<{ w?: number; h?: number; amount?: number; tint?: boolean }> = ({ w = W, h = 1080, amount = 1, tint = true }) => {
  const f = useCurrentFrame(); if (amount <= 0) return null;
  const n = Math.round((w * h) / 17000 * amount);
  return (
    <div style={{ ...FULL, opacity: Math.min(1, amount * 1.5) }}>
      {tint && <div style={{ ...FULL, background: "rgba(30,41,59,0.12)" }} />}
      {Array.from({ length: n }, (_, i) => {
        const x = (rnd(i) * (w + 200)) - 100 + ((f * 5) % 50), y = ((f * (24 + (i % 5) * 2) + i * 211) % (h + 150)) - 100;
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: 5, height: 40, borderRadius: 3, background: "#bfdbfe", opacity: 0.85, transform: "rotate(14deg)" }} />;
      })}
    </div>
  );
};

/** Little splashes popping on the ground along a line (y), between x0 and x1. */
export const Splashes: React.FC<{ x0: number; x1: number; y: number; n?: number; size?: number }> = ({ x0, x1, y, n = 10, size = 1 }) => {
  const f = useCurrentFrame();
  return <svg width={4000} height={4000} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
    {Array.from({ length: n }, (_, i) => {
      const per = 34 + (i % 4) * 7, t = ((f + i * 13) % per) / per, x = x0 + rnd(i * 3) * (x1 - x0), yy = y + rnd(i * 5) * 40 * size;
      return <g key={i} opacity={1 - t}>
        <ellipse cx={x} cy={yy} rx={(8 + t * 30) * size} ry={(3 + t * 9) * size} fill="none" stroke="#e0f2fe" strokeWidth={3} />
        {[-1, 1].map((s) => <circle key={s} cx={x + s * t * 22 * size} cy={yy - Math.sin(t * Math.PI) * 26 * size} r={4 * size} fill="#bfdbfe" />)}
      </g>;
    })}
  </svg>;
};

/** Rocky's little round house: a grassy dome with a round green door and a round window. (x, y) = bottom centre. */
export const RoundHouse: React.FC<{ x: number; y: number; scale?: number; open?: number; knock?: number }> = ({ x, y, scale = 1, open = 0, knock }) => {
  const f = useCurrentFrame();
  const k = knock !== undefined && f >= knock && f < knock + 30 ? Math.sin((f - knock) * 1.6) * 5 : 0;
  return (
    <svg width={520 * scale} height={430 * scale} viewBox="0 0 520 430" style={{ position: "absolute", left: x - 260 * scale, top: y - 420 * scale, overflow: "visible" }}>
      <rect x={350} y={40} width={44} height={90} rx={8} fill="#a8a29e" stroke="#57534e" strokeWidth={5} />
      <path d="M20 420 Q20 70 260 60 Q500 70 500 420 Z" fill="#fbbf24" stroke="#b45309" strokeWidth={7} />
      <path d="M20 420 Q20 70 260 60 Q500 70 500 420" fill="none" stroke="#fcd34d" strokeWidth={0} />
      <path d="M8 170 Q60 70 260 52 Q460 70 512 170 Q470 120 420 140 Q380 92 330 120 Q290 84 250 116 Q200 80 160 120 Q110 92 90 140 Q40 120 8 170 Z" fill="#65a30d" stroke="#3f6212" strokeWidth={6} />
      {[[100, 150], [210, 110], [330, 112], [430, 150]].map(([fx, fy], i) => <g key={i}>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={fx + Math.cos(a * Math.PI / 180) * 9} cy={fy + Math.sin(a * Math.PI / 180) * 9} r={8} fill={["#f472b6", "#fde047", "#a78bfa", "#fb7185"][i]} />)}<circle cx={fx} cy={fy} r={6} fill="#f59e0b" /></g>)}
      <circle cx={400} cy={250} r={46} fill="#bae6fd" stroke="#92400e" strokeWidth={10} /><path d="M400 204 V296 M354 250 H446" stroke="#92400e" strokeWidth={6} />
      {/* doorway (dark when open) + the round green door swinging open */}
      <path d="M170 420 V290 A90 90 0 0 1 350 290 V420 Z" fill="#78350f" />
      <g transform={`translate(${k} 0)`}>
        <g transform={`translate(170 0) scale(${1 - open * 0.85} 1) translate(-170 0)`}>
          <path d="M170 420 V290 A90 90 0 0 1 350 290 V420 Z" fill="#16a34a" stroke="#14532d" strokeWidth={7} />
          <path d="M200 420 V296 A60 60 0 0 1 320 296 V420" fill="none" stroke="#15803d" strokeWidth={6} />
          <circle cx={318} cy={350} r={11} fill="#fde047" stroke="#a16207" strokeWidth={3} />
        </g>
      </g>
      <rect x={140} y={414} width={240} height={14} rx={6} fill="#a8a29e" />
    </svg>
  );
};

/** Red-and-white checked picnic blanket lying on the ground. spread 0..1 unrolls it; wet darkens it and makes it drip. */
export const Blanket: React.FC<{ x: number; y: number; w?: number; spread?: number; wet?: number; color?: string; plain?: boolean }> = ({ x, y, w = 520, spread = 1, wet = 0, color = "#ef4444", plain }) => {
  const f = useCurrentFrame(); if (spread <= 0) return null;
  const h = w * 0.26, cols = 8, rows = 3;
  return (
    <svg width={w * 1.2} height={h * 1.6} viewBox={`${-w * 0.6} ${-h * 0.8} ${w * 1.2} ${h * 1.6}`} style={{ position: "absolute", left: x - w * 0.6, top: y - h * 0.8, overflow: "visible", transform: `scaleX(${spread})` }}>
      <path d={`M${-w * 0.42} ${-h / 2} H${w * 0.42} L${w / 2} ${h / 2} H${-w / 2} Z`} fill={plain ? color : "white"} stroke={shade(color, -0.35)} strokeWidth={5} strokeLinejoin="round" />
      {!plain && Array.from({ length: cols * rows }, (_, i) => {
        const c = i % cols, r = Math.floor(i / cols); if ((c + r) % 2) return null;
        const t0 = r / rows, t1 = (r + 1) / rows, top = -w * 0.42 - (w * 0.08) * t0 * 2, bot = -w * 0.42 - (w * 0.08) * t1 * 2;
        const xa = (k: number, tw: number) => tw + (k / cols) * (-tw * 2);
        return <path key={i} d={`M${-xa(c, top)} ${-h / 2 + t0 * h} L${-xa(c + 1, top)} ${-h / 2 + t0 * h} L${-xa(c + 1, bot)} ${-h / 2 + t1 * h} L${-xa(c, bot)} ${-h / 2 + t1 * h} Z`} fill={color} opacity={0.9} />;
      })}
      {plain && Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${-w * 0.45 + rnd(i) * w * 0.9} ${h / 2 - 2} l${-6 + rnd(i + 3) * 12} ${-18 - rnd(i + 7) * 14}`} stroke={shade(color, 0.25)} strokeWidth={5} strokeLinecap="round" />)}
      {wet > 0 && <path d={`M${-w * 0.42} ${-h / 2} H${w * 0.42} L${w / 2} ${h / 2} H${-w / 2} Z`} fill="#1e3a8a" opacity={wet * 0.35} />}
      {wet > 0 && [0, 1, 2, 3, 4].map((i) => { const t = ((f / 22) + i * 0.2) % 1; return <ellipse key={i} cx={-w * 0.4 + i * w * 0.2} cy={h / 2 + t * 30} rx={5} ry={8} fill="#60a5fa" opacity={wet * (1 - t)} />; })}
    </svg>
  );
};

/** Rocky's big yellow umbrella, held at (x, y) = where the handle is held. flip 0..1 turns it inside out. tilt in degrees. */
export const Umbrella: React.FC<{ x: number; y: number; scale?: number; flip?: number; tilt?: number }> = ({ x, y, scale = 1, flip = 0, tilt = 0 }) => {
  const f = useCurrentFrame();
  const wob = flip > 0 && flip < 1 ? Math.sin(f) * 4 : 0;
  const k = 1 - 2 * flip; // canopy curvature: 1 normal dome, -1 inside out
  const rim = -300, top = rim - 110 * k;
  return (
    <svg width={480 * scale} height={520 * scale} viewBox="-240 -440 480 520" style={{ position: "absolute", left: x - 240 * scale, top: y - 440 * scale, overflow: "visible", transform: `rotate(${tilt + wob}deg)`, transformOrigin: "50% 85%" }}>
      <path d={`M0 ${rim + 20} V40 Q0 70 -26 70 Q-46 70 -46 48`} stroke="#78350f" strokeWidth={12} fill="none" strokeLinecap="round" />
      <path d={`M-220 ${rim} Q-110 ${top - 20 * k} 0 ${top} Q110 ${top - 20 * k} 220 ${rim} ${k > 0 ? "Q190 " + (rim + 26) + " 165 " + rim + " Q137 " + (rim + 26) + " 110 " + rim + " Q82 " + (rim + 26) + " 55 " + rim + " Q27 " + (rim + 26) + " 0 " + rim + " Q-27 " + (rim + 26) + " -55 " + rim + " Q-82 " + (rim + 26) + " -110 " + rim + " Q-137 " + (rim + 26) + " -165 " + rim + " Q-190 " + (rim + 26) + " -220 " + rim : "Z"}`}
        fill="#facc15" stroke="#a16207" strokeWidth={6} strokeLinejoin="round" />
      {[-110, 0, 110].map((sx) => <path key={sx} d={`M${sx} ${rim} Q${sx * 0.6} ${(rim + top) / 2} 0 ${top}`} stroke="#eab308" strokeWidth={5} fill="none" />)}
      <circle cx={0} cy={top - 8 * k} r={9} fill="#a16207" />
    </svg>
  );
};

/** A smiling paper sun (drawn with crayons). draw 0..1 draws it in. (x, y) = centre, r = radius of the face. */
export const PaperSun: React.FC<{ x: number; y: number; r?: number; draw?: number; tape?: boolean }> = ({ x, y, r = 100, draw = 1, tape = true }) => {
  const f = useCurrentFrame(); if (draw <= 0) return null;
  const rays = 12;
  return (
    <svg width={r * 3.4} height={r * 3.4} viewBox="-170 -170 340 340" style={{ position: "absolute", left: x - r * 1.7, top: y - r * 1.7, overflow: "visible", transform: `rotate(${Math.sin(f / 40) * 3}deg)` }}>
      <rect x={-150} y={-150} width={300} height={300} rx={14} fill="white" stroke="#e2e8f0" strokeWidth={4} transform="rotate(-4)" opacity={Math.min(1, draw * 3)} />
      {Array.from({ length: rays }, (_, i) => { const a = (i / rays) * Math.PI * 2; return <line key={i} x1={Math.cos(a) * 74} y1={Math.sin(a) * 74} x2={Math.cos(a) * 128} y2={Math.sin(a) * 128} stroke="#f97316" strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - Math.max(0, Math.min(1, draw * 2 - 1))} />; })}
      <circle cx={0} cy={0} r={64} fill="#fde047" fillOpacity={Math.max(0, Math.min(1, draw * 2 - 0.6))} stroke="#f59e0b" strokeWidth={9} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - Math.min(1, draw * 2)} />
      {draw > 0.7 && <g>
        <circle cx={-22} cy={-12} r={8} fill="#1e293b" /><circle cx={22} cy={-12} r={8} fill="#1e293b" />
        <path d="M-28 14 Q0 42 28 14" stroke="#1e293b" strokeWidth={7} fill="none" strokeLinecap="round" />
        <circle cx={-40} cy={10} r={9} fill="#fb7185" opacity={0.6} /><circle cx={40} cy={10} r={9} fill="#fb7185" opacity={0.6} />
      </g>}
      {tape && draw >= 1 && [[-130, -130], [130, -130]].map(([tx, ty], i) => <rect key={i} x={tx - 34} y={ty - 12} width={68} height={24} fill="#fef3c7" opacity={0.85} transform={`rotate(${i ? 35 : -35} ${tx} ${ty})`} />)}
    </svg>
  );
};

/** A folded paper flower on a green stem. (x, y) = bottom of the stem. */
export const PaperFlower: React.FC<{ x: number; y: number; color: string; s?: number; at?: number; stem?: number }> = ({ x, y, color, s = 1, at, stem = 120 }) => {
  const f = useCurrentFrame(); if (at !== undefined && f < at) return null;
  const p = at === undefined ? 1 : Math.min(1, (f - at) / 10);
  const sw = Math.sin(f / 25 + x) * 3;
  return (
    <svg width={140 * s} height={(stem + 70) * s} viewBox={`-70 ${-stem - 70} 140 ${stem + 70}`} style={{ position: "absolute", left: x - 70 * s, top: y - (stem + 70) * s, overflow: "visible", transform: `scale(${0.4 + 0.6 * p}) rotate(${sw}deg)`, transformOrigin: "50% 100%" }}>
      <path d={`M0 0 V${-stem}`} stroke="#16a34a" strokeWidth={8} strokeLinecap="round" />
      <path d={`M0 ${-stem * 0.45} Q26 ${-stem * 0.6} 34 ${-stem * 0.42} Q18 ${-stem * 0.36} 0 ${-stem * 0.45} Z`} fill="#22c55e" />
      {[0, 60, 120, 180, 240, 300].map((a) => <path key={a} d="M0 0 L-16 -40 L0 -50 L16 -40 Z" fill={color} stroke={shade(color, -0.3)} strokeWidth={3} strokeLinejoin="round" transform={`translate(0 ${-stem}) rotate(${a})`} />)}
      <circle cx={0} cy={-stem} r={12} fill="#fde047" stroke="#ca8a04" strokeWidth={3} />
    </svg>
  );
};

/** A rainbow arc centred at (cx, cy) with outer radius r. grow 0..1 draws it across the sky. */
export const Rainbow: React.FC<{ cx: number; cy: number; r?: number; grow?: number; band?: number }> = ({ cx, cy, r = 600, grow = 1, band = 26 }) => {
  if (grow <= 0) return null;
  const colors = ["#ef4444", "#f97316", "#facc15", "#22c55e", "#3b82f6", "#8b5cf6"];
  return (
    <svg width={4000} height={4000} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
      {colors.map((c, i) => { const rr = r - i * band; return <path key={c} d={`M${cx - rr} ${cy} A${rr} ${rr} 0 0 1 ${cx + rr} ${cy}`} fill="none" stroke={c} strokeWidth={band + 1} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - grow} opacity={0.88} />; })}
    </svg>
  );
};

/** A shiny puddle on the ground. ripple = frames since something jumped in (bigger splash). */
export const Puddle: React.FC<{ x: number; y: number; w?: number; shine?: boolean; splash?: number }> = ({ x, y, w = 260, shine = true, splash }) => {
  const f = useCurrentFrame();
  const sp = splash !== undefined && f >= splash && f < splash + 40 ? (f - splash) / 40 : -1;
  return (
    <svg width={w * 2} height={w} viewBox={`${-w} ${-w * 0.7} ${w * 2} ${w}`} style={{ position: "absolute", left: x - w, top: y - w * 0.7, overflow: "visible" }}>
      <ellipse cx={0} cy={0} rx={w / 2} ry={w * 0.14} fill="#60a5fa" stroke="#3b82f6" strokeWidth={4} />
      <ellipse cx={-w * 0.06} cy={-w * 0.02} rx={w * 0.36} ry={w * 0.08} fill="#93c5fd" />
      {shine && <><path d={`M${-w * 0.25} ${-w * 0.03} q${w * 0.1} ${-w * 0.03} ${w * 0.2} 0`} stroke="white" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.6 + 0.4 * Math.sin(f / 10 + x)} />
        <path d={`M${w * 0.12} ${w * 0.04} l${w * 0.08} 0`} stroke="white" strokeWidth={5} strokeLinecap="round" opacity={0.8} /></>}
      {[0, 1].map((i) => { const t = ((f / 70) + i / 2) % 1; return <ellipse key={i} cx={0} cy={0} rx={w * 0.1 + t * w * 0.36} ry={w * 0.03 + t * w * 0.1} fill="none" stroke="white" strokeWidth={2.5} opacity={(1 - t) * 0.7} />; })}
      {sp >= 0 && <g>
        {Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (0.1 + 0.8 * (i / 8)); const d = sp * w * 0.75; return <ellipse key={i} cx={-Math.cos(a) * d} cy={-Math.sin(a) * d * 1.1 + sp * sp * w * 0.6} rx={10} ry={14} fill="#93c5fd" stroke="#3b82f6" strokeWidth={2} opacity={1 - sp} />; })}
        <ellipse cx={0} cy={0} rx={w * (0.3 + sp * 0.4)} ry={w * (0.08 + sp * 0.1)} fill="none" stroke="white" strokeWidth={6} opacity={1 - sp} />
      </g>}
    </svg>
  );
};

/** A cooking pot (empty, used as a drum) with a wooden spoon tapping it. hit = frames to tap on. */
export const PotDrum: React.FC<{ x: number; y: number; s?: number; taps?: number[] }> = ({ x, y, s = 1, taps = [] }) => {
  const f = useCurrentFrame();
  const last = taps.filter((t) => t <= f).pop();
  const k = last !== undefined && f - last < 10 ? 1 - (f - last) / 10 : 0;
  return (
    <svg width={260 * s} height={260 * s} viewBox="-130 -170 260 260" style={{ position: "absolute", left: x - 130 * s, top: y - 170 * s, overflow: "visible" }}>
      <path d="M-90 -40 H90 L80 60 Q0 80 -80 60 Z" fill="#94a3b8" stroke="#475569" strokeWidth={6} strokeLinejoin="round" />
      <ellipse cx={0} cy={-40} rx={92} ry={20} fill="#cbd5e1" stroke="#475569" strokeWidth={6} />
      <rect x={-118} y={-34} width={30} height={14} rx={6} fill="#475569" /><rect x={88} y={-34} width={30} height={14} rx={6} fill="#475569" />
      <g transform={`rotate(${-30 + k * 28} 70 -130)`}><rect x={-6} y={-150} width={14} height={130} rx={7} fill="#d97706" stroke="#92400e" strokeWidth={3} transform="rotate(-40 0 -40)" /><ellipse cx={-30} cy={-56} rx={22} ry={14} fill="#d97706" stroke="#92400e" strokeWidth={3} transform="rotate(-40 -30 -56)" /></g>
      {k > 0 && [-1, 1].map((d) => <path key={d} d={`M${d * 60} -80 l${d * 30} -24 M${d * 70} -60 l${d * 36} -6`} stroke="#f59e0b" strokeWidth={6} strokeLinecap="round" opacity={k} />)}
    </svg>
  );
};

/** Little blue drops dripping off someone soaked (around x, from y-top to feet). */
export const Drips: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return <svg width={4000} height={4000} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
    {Array.from({ length: 9 }, (_, i) => {
      const per = 40 + (i % 3) * 10, t = ((f + i * 17) % per) / per;
      const sx = x + (rnd(i) - 0.5) * 300 * s, sy = y - (200 + rnd(i * 7) * 300) * s;
      return <path key={i} d={`M${sx} ${sy + t * 140 * s} q 7 13 0 19 q -7 -6 0 -19 Z`} fill="#3b82f6" opacity={1 - t} transform={`scale(1)`} />;
    })}
  </svg>;
};

/** A little grey rain cloud over someone's head (sad feeling). */
export const SadCloud: React.FC<{ x: number; y: number; at?: number; s?: number }> = ({ x, y, at = 0, s = 1 }) => {
  const f = useCurrentFrame(); if (f < at) return null;
  return <Float amp={6}><svg width={220 * s} height={170 * s} viewBox="0 0 260 200" style={{ position: "absolute", left: x - 110 * s, top: y - 85 * s }}><path d="M40 110 A40 40 0 0 1 50 40 A55 55 0 0 1 150 30 A45 45 0 0 1 225 65 A28 28 0 0 1 225 110 Z" fill="#94a3b8" />{[70, 120, 170].map((cx, i) => <path key={cx} d={`M${cx} ${130 + ((f / 2 + i * 10) % 50)} q 6 12 0 18 q -6 -6 0 -18 Z`} fill="#60a5fa" />)}</svg></Float>;
};

/* ============================== places ============================== */

export type Weather = "sun" | "grey" | "rain" | "clear" | "rainbow";

/** What you see through a window: sky by weather (drawn inside a w x h box). */
export const WindowView: React.FC<{ w: number; h: number; weather: Weather; rain?: number; sunPeek?: number; grow?: number }> = ({ w, h, weather, rain = 1, sunPeek = 0, grow = 1 }) => {
  const f = useCurrentFrame();
  const sky = weather === "sun" || weather === "clear" || weather === "rainbow" ? ["#7dd3fc", "#e0f2fe"] : ["#94a3b8", "#cbd5e1"];
  return (
    <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, ${sky[0]}, ${sky[1]})` }}>
      <svg width={w} height={h} style={{ position: "absolute", inset: 0 }}>
        {(weather === "sun" || sunPeek > 0) && <circle cx={w * 0.7} cy={h * (0.32 + (1 - (weather === "sun" ? 1 : sunPeek)) * 0.5)} r={w * 0.13} fill="#fde047" />}
        {weather === "rainbow" && <Rainbow cx={w * 0.5} cy={h * 0.95} r={w * 0.48} band={w * 0.035} grow={grow} />}
        <path d={`M0 ${h * 0.78} Q${w * 0.3} ${h * 0.62} ${w * 0.6} ${h * 0.74} Q${w * 0.8} ${h * 0.66} ${w} ${h * 0.72} V${h} H0 Z`} fill={weather === "rain" || weather === "grey" ? "#65a30d" : "#86efac"} />
        <path d={`M0 ${h * 0.9} Q${w * 0.5} ${h * 0.82} ${w} ${h * 0.9} V${h} H0 Z`} fill={weather === "rain" || weather === "grey" ? "#4d7c0f" : "#4ade80"} />
        {(weather === "grey" || weather === "rain") && [0, 1].map((i) => <ellipse key={i} cx={((i * w * 0.6 + f * 0.4) % (w * 1.4)) - w * 0.2} cy={h * (0.18 + i * 0.12)} rx={w * 0.28} ry={h * 0.1} fill="#64748b" opacity={0.85} />)}
        {weather === "rain" && rain > 0 && Array.from({ length: Math.round(26 * rain) }, (_, i) => {
          const x = rnd(i) * w, y = ((f * 14 + i * 97) % (h + 60)) - 30;
          return <line key={i} x1={x} y1={y} x2={x + 6} y2={y + 26} stroke="#e0f2fe" strokeWidth={4} strokeLinecap="round" opacity={0.9} />;
        })}
      </svg>
    </div>
  );
};

/** The inside meadow pieces, each 0..1: green blanket on the floor, paper flowers (count), the paper sun, the picnic blanket, food. */
type Decor = { green?: number; flowers?: number; sun?: number; blanket?: number; food?: boolean };
const FLOWER_SPOTS: [number, number, string, number][] = [
  [330, 790, "#f472b6", 1.1], [1200, 780, "#facc15", 1], [430, 760, "#a78bfa", 0.9], [1700, 800, "#fb7185", 1.15], [770, 770, "#facc15", 0.8],
  [1460, 770, "#f472b6", 0.9], [250, 720, "#facc15", 0.7], [1820, 760, "#a78bfa", 0.8], [600, 790, "#fb7185", 1], [1050, 760, "#a78bfa", 0.75],
];

/** Rocky's cosy room (wide). Door on the left, a round window on the right, a rug; plus the inside-meadow decor. */
const Room: React.FC<{ weather?: Weather; rain?: number; sunPeek?: number; grow?: number; decor?: Decor; bed?: boolean; beam?: number }> = ({ weather = "rain", rain = 1, sunPeek = 0, grow = 1, decor = {}, bed, beam = 0 }) => {
  const { green = 0, flowers = 0, sun = 0, blanket = 0, food } = decor;
  return (
    <AbsoluteFill>
      <div style={{ ...FULL, background: "linear-gradient(180deg, #fff7ed 0%, #fde7c3 100%)" }} />
      <svg width={W} height={1080} style={FULL}>
        {Array.from({ length: 20 }, (_, i) => <line key={i} x1={i * 100 + 40} y1={0} x2={i * 100 + 40} y2={GY - 40} stroke="#fbe3bd" strokeWidth={16} />)}
        {/* little shelf with a plant and a picture */}
        <rect x={760} y={200} width={300} height={16} rx={6} fill="#b45309" />
        <path d="M800 200 h60 l-8 -56 h-44 Z" fill="#f97316" stroke="#c2410c" strokeWidth={4} /><circle cx={830} cy={124} r={30} fill="#22c55e" /><circle cx={806} cy={138} r={20} fill="#16a34a" />
        <rect x={930} y={100} width={100} height={96} rx={8} fill="#fef3c7" stroke="#92400e" strokeWidth={6} /><path d="M950 178 q30 -50 60 0" fill="#93c5fd" /><circle cx={1000} cy={132} r={10} fill="#facc15" />
        {/* the round green door (left) */}
        <path d={`M40 ${GY - 30} V${GY - 330} A130 130 0 0 1 300 ${GY - 330} V${GY - 30} Z`} fill="#16a34a" stroke="#14532d" strokeWidth={8} />
        <path d={`M80 ${GY - 30} V${GY - 320} A90 90 0 0 1 260 ${GY - 320} V${GY - 30}`} fill="none" stroke="#15803d" strokeWidth={7} />
        <circle cx={268} cy={GY - 200} r={13} fill="#fde047" stroke="#a16207" strokeWidth={3} />
        {/* floor */}
        <rect x={0} y={GY - 40} width={W} height={400} fill="#d6a46c" />
        {Array.from({ length: 4 }, (_, i) => <line key={i} x1={0} y1={GY - 40 + i * 90} x2={W} y2={GY - 40 + i * 90} stroke="#c08457" strokeWidth={5} />)}
        {green <= 0 && <><ellipse cx={960} cy={GY + 40} rx={640} ry={84} fill="#f87171" opacity={0.85} /><ellipse cx={960} cy={GY + 40} rx={520} ry={60} fill="#fca5a5" opacity={0.85} /></>}
        {bed && <g><rect x={1080} y={GY - 230} width={420} height={180} rx={24} fill="#60a5fa" stroke="#1d4ed8" strokeWidth={6} /><rect x={1470} y={GY - 330} width={40} height={300} rx={12} fill="#92400e" /><rect x={1330} y={GY - 222} width={130} height={66} rx={30} fill="white" /></g>}
      </svg>
      {/* round window (right) */}
      <div style={{ position: "absolute", left: 1560 - 190, top: 330 - 190, width: 380, height: 380, borderRadius: "50%", overflow: "hidden", border: "20px solid #92400e", boxSizing: "border-box", boxShadow: "0 10px 0 rgba(0,0,0,0.12)" }}>
        <WindowView w={340} h={340} weather={weather} rain={rain} sunPeek={sunPeek} grow={grow} />
        <svg width={340} height={340} style={FULL}><path d="M170 0 V340 M0 170 H340" stroke="#92400e" strokeWidth={12} /></svg>
      </div>
      <svg width={W} height={1080} style={FULL}>
        <path d="M1330 120 Q1350 330 1300 560 L1350 560 Q1390 330 1380 120 Z" fill="#f472b6" opacity={0.9} /><path d="M1790 120 Q1770 330 1820 560 L1770 560 Q1730 330 1740 120 Z" fill="#f472b6" opacity={0.9} />
        <rect x={1300} y={104} width={520} height={20} rx={10} fill="#92400e" />
      </svg>
      {beam > 0 && <svg width={W} height={1080} style={{ ...FULL, opacity: beam }}><path d="M1420 260 L1700 260 L1300 820 L560 820 Z" fill="#fef9c3" opacity={0.45} /></svg>}
      <PaperSun x={520} y={250} r={92} draw={sun} />
      {green > 0 && <svg width={W} height={1080} style={{ ...FULL, transform: `scaleX(${green})`, transformOrigin: `960px ${GY}px` }}>
        <ellipse cx={960} cy={GY + 40} rx={760} ry={92} fill="#4ade80" stroke="#16a34a" strokeWidth={6} />
        {Array.from({ length: 26 }, (_, i) => { const a = (i / 26) * Math.PI * 2, gx = 960 + Math.cos(a) * 750, gy = GY + 40 + Math.sin(a) * 90; return <path key={i} d={`M${gx - 10} ${gy} l6 -22 l6 16 l6 -20 l6 26`} fill="#22c55e" stroke="#15803d" strokeWidth={3} />; })}
      </svg>}
      {FLOWER_SPOTS.slice(0, Math.floor(flowers)).map(([fx, fy, c, s], i) => <PaperFlower key={i} x={fx} y={fy} color={c} s={s} />)}
      <Blanket x={960} y={GY + 34} w={620} spread={blanket} />
      {food && <>
        <Icon name="basket" x={1150} y={GY - 10} size={120} color="#d97706" />
        <Icon name="strawberry" x={880} y={GY + 20} size={70} color="#ef4444" />
        <Icon name="apple" x={1010} y={GY + 24} size={70} color="#ef4444" />
        <Icon name="cookie" x={780} y={GY + 30} size={66} color="#d97706" />
      </>}
    </AbsoluteFill>
  );
};

/** Outside on Hoppleberry Hill: the meadow world, Rocky's round house, optional rain, puddles and a rainbow. */
const Outside: React.FC<{ storm?: number; rain?: number; house?: number; open?: number; knock?: number; puddles?: boolean; rainbow?: number; time?: "day" | "morning"; sun?: boolean }> = ({ storm = 0, rain = 0, house = 430, open = 0, knock, puddles, rainbow = 0, time = "morning", sun = true }) => (
  <>
    <World time={time} storm={storm} sun={sun && storm < 0.3} />
    <Rainbow cx={1260} cy={720} r={640} grow={rainbow} band={30} />
    <RoundHouse x={house} y={GY - 10} scale={0.95} open={open} knock={knock} />
    {puddles && <><Puddle x={1000} y={GY + 20} w={300} /><Puddle x={1560} y={GY + 30} w={380} /><Puddle x={1300} y={GY - 40} w={180} /></>}
    <Rainfall amount={rain} />
    {rain > 0.3 && <Splashes x0={0} x1={W} y={GY - 20} n={14} />}
  </>
);

/** Window close-up: the room pushed in on the round window. */
const Push: React.FC<{ to?: number; cx?: number; cy?: number; at?: number; dur?: number; children: React.ReactNode }> = ({ to = 1.5, cx = 1560, cy = 330, at = 0, dur = 1, children }) => {
  const f = useCurrentFrame(); const s = 1 + (to - 1) * ease(f, at, dur);
  return <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: `${cx}px ${cy}px` }}>{children}</AbsoluteFill>;
};

/** Thought cloud (top right) holding little pictures. */
const Dream: React.FC<{ x: number; y: number; at?: number; w?: number; children: React.ReactNode }> = ({ x, y, at = 0, w = 760, children }) => {
  const f = useCurrentFrame(); if (f < at) return null; const p = Math.min(1, (f - at) / 12);
  const h = w * 0.55;
  return (
    <div style={{ ...FULL, opacity: p, transform: `scale(${0.6 + 0.4 * p})`, transformOrigin: `${x - w / 2}px ${y + h / 2}px` }}>
      <svg width={W} height={1080} style={FULL}>
        <g fill="white" stroke="#cbd5e1" strokeWidth={6}>
          <ellipse cx={x} cy={y} rx={w / 2} ry={h / 2} />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i / 8) * Math.PI * 2; return <circle key={i} cx={x + Math.cos(a) * w * 0.43} cy={y + Math.sin(a) * h * 0.4} r={h * 0.2} />; })}
        </g>
        <ellipse cx={x} cy={y} rx={w / 2 - 10} ry={h / 2 - 10} fill="white" />
        <circle cx={x - w * 0.52} cy={y + h * 0.55} r={26} fill="white" stroke="#cbd5e1" strokeWidth={5} /><circle cx={x - w * 0.62} cy={y + h * 0.72} r={15} fill="white" stroke="#cbd5e1" strokeWidth={5} />
      </svg>
      {children}
    </div>
  );
};

/* ============================== scenes ============================== */

// 0  Bobo's greeting
const S0 = () => { const { at, sec, frame } = useLine(); return <>
  <Outside />
  <TitleSign x={1450} y={290} at={sec(0.05)} />
  <Bobo x={760} size={0.86} mood="excited" pose={frame >= at("ready") ? "cheer" : "wave"} look={[0.2, 0.3]} at={sec(0.05)} jump={at("begin")} />
  <T x={1450} y={640} size={66} bg="#2563eb" rotate={2} at={at("explorers")}>Hello, little explorers!</T>
  <Sparkles x={760} y={300} at={at("begin")} spread={300} count={10} />
</>; };

// 1  "It was a bright, sunny morning on Hoppleberry Hill."
const S1 = () => { const { at, sec } = useLine(); return <>
  <Outside />
  <Sparkles x={1640} y={290} at={at("sunny")} spread={170} />
  <T x={960} y={120} size={66} bg="#db2777" at={sec(0.05)}>Rocky and the Rainy Day Picnic</T>
  <T x={1250} y={420} size={90} bg="#f59e0b" rotate={-3} at={at("sunny")}>A sunny morning!</T>
  <Pop at={at("hoppleberry")}><T x={1250} y={580} size={70} color="#16a34a" stroke rotate={2}>Hoppleberry Hill</T></Pop>
</>; };

// 2  "In a little round house with a green door, Rocky the rabbit jumped out of bed."
const S2 = () => { const { at, frame } = useLine(); const j = at("jumped"); const up = frame >= j; return <>
  <Room weather="sun" bed />
  <Move at={j} dur={24} by={[-380, 0]}><Rocky x={1290} y={up ? GY : GY - 170} size={0.72} mood={up ? "excited" : "sleepy"} pose={up ? "cheer" : "idle"} jump={j} look={[-0.5, 0]} face="left" /></Move>
  {!up && <svg width={W} height={1080} style={FULL}><rect x={1100} y={GY - 200} width={320} height={110} rx={40} fill="#93c5fd" stroke="#1d4ed8" strokeWidth={5} /></svg>}
  <Pop at={at("green")}><T x={330} y={300} size={60} bg="#16a34a" rotate={-4}>Green door</T></Pop>
  <Pop at={at("rocky")}><T x={560} y={460} size={96} color="#64748b" stroke rotate={-3}>Rocky!</T></Pop>
  <Show at={j}><Shake at={j} dur={16} amount={8}><T x={1280} y={420} size={90} color="#f59e0b" stroke rotate={4}>Boing!</T></Shake></Show>
</>; };

// 3  Rocky: "Hooray! Today is picnic day!"
const S3 = () => { const { at } = useLine(); return <>
  <Room weather="sun" />
  <Rocky x={760} size={0.8} mood="excited" pose="cheer" jump={at("hooray")} look={[0.4, -0.2]} />
  <Sparkles x={760} y={330} at={at("hooray")} spread={280} count={10} />
  <T x={1150} y={250} size={110} color="#f59e0b" stroke rotate={-4} at={at("hooray")}>Hooray!</T>
  <Pop at={at("picnic")}><T x={1150} y={430} size={90} bg="#ef4444" rotate={3}>Picnic day!</T></Pop>
</>; };

// 4  "Rocky had planned this picnic for a whole week."  (a week of days ticked off)
const S4 = () => { const { at, frame } = useLine(); const a = at("planned"), b = at("week", 1, "e"); const days = ["M", "T", "W", "T", "F", "S", "S"]; return <>
  <Room weather="sun" />
  <Rocky x={400} size={0.74} mood="happy" pose="think" look={[1, -0.4]} />
  <svg width={W} height={1080} style={FULL}>
    <rect x={640} y={200} width={980} height={330} rx={30} fill="white" stroke="#334155" strokeWidth={8} />
    <rect x={640} y={200} width={980} height={70} rx={30} fill="#ef4444" /><rect x={640} y={240} width={980} height={30} fill="#ef4444" />
    {days.map((d, i) => { const x = 700 + i * 134, on = frame >= a + ((b - a) * i) / 6; return <g key={i}>
      <rect x={x} y={300} width={110} height={190} rx={16} fill={i === 6 ? "#fef3c7" : "#f1f5f9"} stroke="#94a3b8" strokeWidth={4} />
      <text x={x + 55} y={350} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={40} fill="#475569">{d}</text>
      {on && i < 6 && <path d={`M${x + 25} ${420} l25 25 l40 -55`} stroke="#16a34a" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
      {on && i === 6 && <g transform={`translate(${x + 55} 430) scale(0.5) translate(-50 -50)`}><path d="M50 88 C20 66 6 50 6 32 A22 22 0 0 1 50 22 A22 22 0 0 1 94 32 C94 50 80 66 50 88 Z" fill="#f43f5e" /></g>}
    </g>; })}
  </svg>
  <Pop at={at("week")}><T x={1130} y={640} size={84} bg="#7c3aed" rotate={-2}>A whole week!</T></Pop>
</>; };

// 5  "He packed his big picnic basket very carefully."
const S5 = () => { const { at, frame } = useLine(); return <>
  <Room weather="sun" />
  <Rocky x={700} size={0.78} mood={frame >= at("carefully") ? "thinking" : "happy"} pose="hold" look={[1, 0.6]} />
  <Pop at={at("basket")}><Icon name="basket" x={1100} y={640} size={300} color="#d97706" /></Pop>
  <Pop at={at("carefully")}><T x={1100} y={300} size={80} bg="#d97706" rotate={-3}>Very carefully...</T></Pop>
</>; };

// 6  Rocky: "Carrot sandwiches. Juicy berries. And honey cookies for Bobo!"
export const Sandwich: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <svg width={180 * s} height={120 * s} viewBox="-90 -60 180 120" style={{ position: "absolute", left: x - 90 * s, top: y - 60 * s, overflow: "visible" }}>
    <path d="M-80 30 L0 -50 L80 30 Z" fill="#fde68a" stroke="#b45309" strokeWidth={6} strokeLinejoin="round" />
    <path d="M-70 24 L70 24" stroke="#f97316" strokeWidth={12} strokeLinecap="round" /><path d="M-66 14 L66 14" stroke="#22c55e" strokeWidth={8} strokeLinecap="round" />
    <path d="M-80 38 L80 38 L76 50 H-76 Z" fill="#fcd34d" stroke="#b45309" strokeWidth={5} />
  </svg>
);
const S6 = () => { const { at } = useLine(); const c = at("carrot"), b = at("berries"), k = at("cookies"); return <>
  <Room weather="sun" />
  <Rocky x={420} size={0.76} mood="excited" pose="point" look={[1, 0.2]} />
  <Icon name="basket" x={1000} y={690} size={260} color="#d97706" />
  <Pop at={c}><Sandwich x={790} y={330} s={1.1} /></Pop>
  <Pop at={b}><Icon name="strawberry" x={1020} y={320} size={140} color="#ef4444" /></Pop>
  <Pop at={k}><Icon name="cookie" x={1220} y={330} size={130} color="#d97706" /></Pop>
  <Pop at={at("honey")}><Icon name="honey" x={1240} y={470} size={100} color="#f59e0b" /></Pop>
  <Show at={c} until={b}><Pop at={c}><T x={960} y={150} size={70} bg="#f97316" rotate={-2}>Carrot sandwiches</T></Pop></Show>
  <Show at={b} until={at("honey")}><Pop at={b}><T x={960} y={150} size={70} bg="#ef4444" rotate={2}>Juicy berries</T></Pop></Show>
  <Show at={at("honey")}><Pop at={at("honey")}><T x={960} y={150} size={70} bg="#b45309" rotate={-2}>Honey cookies for Bobo!</T></Pop></Show>
</>; };

// 7  "He folded up his red and white picnic blanket."
const S7 = () => { const { at, frame } = useLine(); const fold = ease(frame, at("folded"), 50); return <>
  <Room weather="sun" />
  <Rocky x={560} size={0.76} mood="happy" pose="open" look={[1, 0.5]} />
  <Blanket x={1200 - fold * 120} y={GY + 10} w={560 * (1 - fold * 0.7)} />
  <Pop at={at("red")}><T x={1200} y={330} size={84} bg="#ef4444" rotate={-3}>Red and white</T></Pop>
</>; };

// 8  Rocky: "The big meadow. The warm sun. My best friends. It will be perfect!"
const S8 = () => { const { at } = useLine(); return <>
  <Room weather="sun" />
  <Rocky x={360} size={0.76} mood="happy" pose="think" look={[1, -0.6]} />
  <Dream x={1180} y={360} at={at("big")} w={900}>
    <Pop at={at("meadow")}><svg width={W} height={1080} style={FULL}><path d="M780 470 Q1000 380 1200 450 Q1400 390 1580 460 L1560 520 Q1180 560 800 520 Z" fill="#4ade80" /></svg></Pop>
    <Pop at={at("meadow")}>{[880, 1000, 1400, 1500].map((fx, i) => <PaperFlower key={fx} x={fx} y={500} color={["#f472b6", "#facc15", "#a78bfa", "#fb7185"][i]} s={0.5} />)}</Pop>
    <Pop at={at("warm")}><Icon name="sun" x={1450} y={250} size={150} color="#facc15" /></Pop>
    <Pop at={at("friends")}><Character id="bobo" x={1060} y={500} size={0.32} mood="happy" /></Pop>
    <Pop at={at("friends")}><Character id="deer" x={1200} y={500} size={0.29} mood="happy" /></Pop>
    <Pop at={at("friends")}><Character id="tula" x={1330} y={500} size={0.28} mood="happy" hat="#fde68a" /></Pop>
  </Dream>
  <Pop at={at("perfect")}><T x={1180} y={720} size={96} color="#db2777" stroke rotate={-3}>Perfect!</T></Pop>
</>; };

// 9  "Knock, knock! His friends were at the door."  (outside: the friends at Rocky's round door)
const S9 = () => { const { at } = useLine(); return <>
  <Outside knock={at("knock")} />
  <Bobo x={760} size={0.74} mood="happy" pose="point" look={[-1, -0.1]} face="left" />
  <Deer x={1050} size={0.64} mood="happy" look={[-1, 0]} face="left" holding="apple" />
  <Tula x={1300} size={0.62} mood="happy" look={[-1, 0]} face="left" />
  <Show at={at("knock")}><Shake at={at("knock")} dur={24} amount={8}><T x={420} y={200} size={100} color="#7c3aed" stroke rotate={-5}>Knock, knock!</T></Shake></Show>
  <Pop at={at("friends")}><T x={1260} y={240} size={76} bg="#16a34a" rotate={3}>Friends!</T></Pop>
</>; };

// 10  Bobo: "Good morning, Rocky! Are we ready for the picnic?"
const S10 = () => { const { at } = useLine(); return <>
  <Outside open={1} />
  <Rocky x={430} size={0.7} mood="excited" pose="wave" look={[1, 0]} />
  <Bobo x={820} size={0.78} mood="excited" pose="wave" look={[-1, -0.1]} face="left" />
  <Deer x={1120} size={0.64} mood="happy" look={[-1, 0]} face="left" holding="apple" />
  <Tula x={1370} size={0.62} mood="happy" look={[-1, 0]} face="left" />
  <Pop at={at("morning")}><T x={1150} y={200} size={84} bg="#f59e0b" rotate={-3}>Good morning!</T></Pop>
  <Pop at={at("ready")}><Icon name="basket" x={1640} y={420} size={150} color="#d97706" /></Pop>
</>; };

// 11  Little Deer: "I brought apples to share!"
const S11 = () => { const { at } = useLine(); return <>
  <Outside open={1} />
  <Rocky x={430} size={0.7} mood="happy" look={[1, 0]} />
  <Deer x={980} size={0.82} mood="excited" pose="hold" holding="apple" look={[-0.6, 0]} face="left" />
  {[0, 1, 2].map((i) => <Pop key={i} at={at("apples") + i * 6}><Icon name="apple" x={1300 + i * 140} y={360 - (i % 2) * 60} size={120} color="#ef4444" /></Pop>)}
  <Pop at={at("share")}><T x={1440} y={560} size={84} bg="#db2777" rotate={3}>To share!</T></Pop>
  <Hearts x={1000} y={330} at={at("share")} count={3} />
</>; };

// 12  Tula: "And I brought my sun hat. Slowly, but I brought it!"
const S12 = () => { const { at, frame } = useLine(); return <>
  <Outside open={1} />
  <Rocky x={430} size={0.7} mood={frame >= at("slowly") ? "excited" : "happy"} look={[1, 0]} />
  <Bobo x={1500} size={0.72} mood="happy" look={[-1, 0]} face="left" />
  <Tula x={1000} size={0.8} mood="happy" look={[-0.4, 0]} face="left" />
  <Pop at={at("hat")}><T x={1000} y={200} size={80} bg="#ca8a04" rotate={-3}>Sun hat!</T></Pop>
  <Pop at={at("slowly")}><T x={1450} y={250} size={70} color="#16a34a" stroke rotate={4}>Slowly...</T></Pop>
  <Sparkles x={1000} y={300} at={at("hat")} spread={160} />
</>; };

// 13  "Rocky grabbed the basket and opened the door wide."
const S13 = () => { const { at, frame } = useLine(); const g = frame >= at("grabbed"); return <>
  <Outside open={1} />
  <Move at={at("opened")} dur={40} by={[220, 0]}><Rocky x={430} size={0.74} mood="excited" pose={g ? "hold" : "idle"} holding={g ? "basket" : undefined} look={[1, 0]} jump={at("wide")} /></Move>
  <Bobo x={1050} size={0.72} mood="excited" pose="cheer" look={[-1, 0]} face="left" />
  <Deer x={1330} size={0.62} mood="excited" look={[-1, 0]} face="left" holding="apple" />
  <Tula x={1580} size={0.6} mood="happy" look={[-1, 0]} face="left" />
  <Pop at={at("wide")}><T x={1000} y={200} size={84} bg="#16a34a" rotate={-2}>Let's go!</T></Pop>
</>; };

// 14  "But then... the sky turned grey."
const S14 = () => { const { at, frame } = useLine(); const st = 0.45 * ease(frame, at("grey") - 20, 50); return <>
  <Outside open={1} storm={st} sun={st < 0.1} />
  <Rocky x={650} size={0.74} mood={st > 0.2 ? "worried" : "happy"} pose="hold" holding="basket" look={[0.3, -1]} />
  <Bobo x={1050} size={0.72} mood={st > 0.2 ? "worried" : "happy"} look={[-0.2, -1]} face="left" />
  <Deer x={1330} size={0.62} mood={st > 0.2 ? "worried" : "happy"} look={[-0.2, -1]} face="left" />
  <Tula x={1580} size={0.6} mood={st > 0.2 ? "surprised" : "happy"} look={[-0.2, -1]} face="left" />
  <Pop at={at("grey")}><T x={960} y={160} size={90} color="#64748b" stroke rotate={-3}>Grey sky...</T></Pop>
</>; };

// 15  "A big dark cloud rolled over the hill."
const S15 = () => { const { at, frame } = useLine(); const p = ease(frame, at("cloud") - 10, 70); return <>
  <Outside open={1} storm={0.45} sun={false} />
  <div style={{ ...FULL, transform: `translateX(${-1100 + p * 1100}px)` }}>
    <Cloud x={600} y={20} scale={3.2} color="#475569" /><Cloud x={950} y={80} scale={2.4} color="#64748b" />
  </div>
  <Rocky x={650} size={0.74} mood="worried" pose="hold" holding="basket" look={[-0.3, -1]} />
  <Bobo x={1050} size={0.72} mood="worried" look={[-0.4, -1]} face="left" />
  <Pop at={at("cloud")}><T x={1450} y={460} size={80} bg="#475569" rotate={3}>A big dark cloud</T></Pop>
</>; };

// 16  "Pitter-patter. Pitter-patter."
const S16 = () => { const { at, frame } = useLine(); const r = 0.5 * ease(frame, 0, 30); return <>
  <Outside open={1} storm={0.45} sun={false} rain={r} />
  <Rocky x={650} size={0.74} mood="surprised" pose="hold" holding="basket" look={[0, -1]} />
  <Bobo x={1050} size={0.72} mood="surprised" look={[0, -1]} face="left" />
  <Deer x={1330} size={0.62} mood="surprised" look={[0, -1]} face="left" />
  <Show at={at("pitter-patter")}><Shake at={at("pitter-patter")} dur={14} amount={6}><T x={600} y={200} size={90} color="#2563eb" stroke rotate={-5}>Pitter-patter!</T></Shake></Show>
  <Show at={at("pitter-patter", 2)}><Shake at={at("pitter-patter", 2)} dur={14} amount={6}><T x={1350} y={260} size={90} color="#0ea5e9" stroke rotate={4}>Pitter-patter!</T></Shake></Show>
</>; };

// 17  Rocky: "Oh no! Is that... rain?"
const S17 = () => { const { at, frame } = useLine(); const d = ease(frame, at("rain") - 30, 30); return <>
  <Outside open={1} storm={0.45} sun={false} rain={0.55} />
  <Rocky x={820} size={0.92} mood="surprised" pose="open" look={[0, -1]} />
  <Icon name="drop" x={822} y={-60 + d * 330} size={70} color="#3b82f6" />
  <Show at={at("oh")}><Shake at={at("oh")} dur={16} amount={8}><T x={1350} y={260} size={110} color="#ef4444" stroke rotate={-4}>Oh no!</T></Shake></Show>
  <Pop at={at("rain")}><T x={1350} y={440} size={90} bg="#2563eb" rotate={3}>Rain?</T></Pop>
</>; };

// 18  "Yes, it was rain. And it was getting bigger."
const S18 = () => { const { at, frame } = useLine(); const r = 0.55 + 0.45 * ease(frame, at("bigger"), 40); return <>
  <Outside open={1} storm={0.45} sun={false} rain={r} />
  <Puddle x={1100} y={GY + 30} w={140 + 200 * ease(frame, at("bigger"), 60)} shine={false} />
  <Rocky x={430} size={0.7} mood="sad" pose="hold" holding="basket" look={[1, -0.3]} />
  <Pop at={at("yes")}><T x={1000} y={200} size={84} bg="#2563eb" rotate={-3}>Yes, rain!</T></Pop>
  <Pop at={at("bigger")}><T x={1400} y={380} size={110} color="#1d4ed8" stroke rotate={4}>BIGGER!</T></Pop>
</>; };

// 19  "Splish! Splash! Pitter-patter!"
const S19 = () => { const { at } = useLine(); return <>
  <Outside open={1} storm={0.45} sun={false} rain={1} puddles />
  <Splashes x0={300} x1={1800} y={GY - 30} n={22} size={1.4} />
  <Show at={at("splish")}><Shake at={at("splish")} dur={14}><T x={450} y={220} size={120} color="#0ea5e9" stroke rotate={-6}>Splish!</T></Shake></Show>
  <Show at={at("splash")}><Shake at={at("splash")} dur={14}><T x={1000} y={330} size={120} color="#2563eb" stroke rotate={4}>Splash!</T></Shake></Show>
  <Show at={at("pitter-patter")}><Shake at={at("pitter-patter")} dur={14}><T x={1450} y={200} size={100} color="#1d4ed8" stroke rotate={-3}>Pitter-patter!</T></Shake></Show>
</>; };

// 20  "Rocky's long ears drooped down."  (close-up)
const S20 = () => { const { at, frame } = useLine(); const d = ease(frame, at("drooped"), 30); return <>
  <Room weather="rain" />
  <Rocky x={960} y={1060} size={1.25} mood={d > 0.3 ? "sad" : "worried"} earTilt={d * 62} look={[0, 0.3]} />
  <Pop at={at("drooped")}><T x={1500} y={260} size={90} bg="#64748b" rotate={3}>Droopy ears...</T></Pop>
</>; };

// 21  Rocky: "No, no, no! Today was supposed to be perfect!"
const S21 = () => { const { at, frame } = useLine(); return <>
  <Room weather="rain" />
  <Icon name="basket" x={480} y={720} size={170} color="#d97706" />
  <Rocky x={900} size={0.84} mood={frame >= at("supposed") ? "sad" : "angry"} arms={[100, 100]} earTilt={40} look={[0.2, 0.2]} jump={at("no", 3)} />
  {[1, 2, 3].map((k) => <Show key={k} at={at("no", k)}><Pop at={at("no", k)}><T x={1180 + (k - 2) * 200} y={180 + (k % 2) * 60} size={86} color="#ef4444" stroke rotate={k * 4 - 8}>No!</T></Pop></Show>)}
  <Pop at={at("perfect")}><T x={1200} y={430} size={72} bg="#7c3aed" rotate={-2}>It was meant to be perfect!</T></Pop>
</>; };

// 22  "He pressed his nose against the window."  (push in to the window, Rocky right in front of it)
const S22 = () => { const { at, frame } = useLine(); const fog = ease(frame, at("nose"), 20); return <>
  <Push to={1.5} at={0} dur={40}>
    <Room weather="rain" />
    <Rocky x={1440} size={0.8} mood="sad" earTilt={40} look={[1, -0.2]} />
    <div style={{ position: "absolute", left: 1600 - 60, top: 300 - 40, width: 120, height: 80, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,255,255,0.8), rgba(255,255,255,0))", opacity: fog * (0.7 + 0.3 * Math.sin(frame / 12)) }} />
  </Push>
  <Pop at={at("window")}><T x={700} y={200} size={80} bg="#0ea5e9" rotate={-3}>Nose on the window</T></Pop>
</>; };

// 23  Rocky: "Rain, rain, go away! Come again another day!"
const S23 = () => { const { at } = useLine(); return <>
  <Push to={1.3} at={0} dur={1}>
    <Room weather="rain" />
    <Rocky x={1300} size={0.78} mood="worried" pose="open" earTilt={30} look={[1, -0.4]} />
  </Push>
  <Notes x={1050} y={320} at={at("rain")} />
  <T x={620} y={250} size={84} bg="#2563eb" rotate={-3} at={at("go")}>Rain, rain, go away!</T>
  <Pop at={at("come")}><T x={620} y={430} size={70} color="#7c3aed" stroke rotate={2}>Come again another day!</T></Pop>
</>; };

// 24  "But the rain did not go away."
const S24 = () => { const { at } = useLine(); return <>
  <Push to={1.3} at={0} dur={1}>
    <Room weather="rain" rain={1.4} />
    <Rocky x={1300} size={0.78} mood="sad" earTilt={50} look={[1, -0.2]} />
  </Push>
  <Pop at={at("not")}><T x={600} y={300} size={96} color="#64748b" stroke rotate={-4}>Still raining...</T></Pop>
</>; };

// 25  "It just kept coming down. Pitter-patter, pitter-patter."  (everyone waiting inside)
const S25 = () => { const { at } = useLine(); return <>
  <Room weather="rain" rain={1.4} />
  <Sit x={500}><Bobo x={500} size={0.68} mood="neutral" look={[1, -0.5]} /></Sit>
  <Sit x={780}><Deer x={780} size={0.6} mood="neutral" look={[1, -0.5]} /></Sit>
  <Sit x={1040}><Tula x={1040} size={0.58} mood="sleepy" look={[1, -0.5]} /></Sit>
  <Rocky x={1300} size={0.72} mood="sad" earTilt={50} look={[1, -0.4]} />
  <Show at={at("pitter-patter")}><Pop at={at("pitter-patter")}><T x={700} y={240} size={80} color="#2563eb" stroke rotate={-4}>Pitter-patter...</T></Pop></Show>
  <Show at={at("pitter-patter", 2)}><Pop at={at("pitter-patter", 2)}><T x={900} y={380} size={70} color="#0ea5e9" stroke rotate={3}>pitter-patter...</T></Pop></Show>
</>; };

// 26  "Then Rocky had an idea."
const S26 = () => { const { at, frame } = useLine(); const i = frame >= at("idea"); return <>
  <Room weather="rain" />
  <Rocky x={900} size={0.86} mood={i ? "excited" : "thinking"} pose={i ? "point" : "think"} earTilt={i ? 0 : 40} look={[0.3, -0.6]} jump={at("idea")} />
  <Pop at={at("idea")}><Icon name="bulb" x={1180} y={240} size={180} color="#facc15" /></Pop>
  <Sparkles x={1180} y={240} at={at("idea")} spread={160} />
  <Pop at={at("idea")}><T x={1480} y={430} size={86} bg="#f59e0b" rotate={3}>An idea!</T></Pop>
</>; };

// 27  Rocky: "I know! We can have our picnic outside anyway, under my big umbrella!"
const S27 = () => { const { at, frame } = useLine(); const u = frame >= at("umbrella"); return <>
  <Room weather="rain" />
  <Bobo x={1180} size={0.7} mood="worried" look={[-1, -0.1]} face="left" />
  <Deer x={1430} size={0.62} mood="worried" look={[-1, 0]} face="left" />
  <Rocky x={720} size={0.8} mood="excited" pose={u ? "hold" : "point"} look={[0.6, 0]} jump={at("know")} />
  {u && <Umbrella x={790} y={GY - 230} scale={0.7} />}
  <Pop at={at("outside")}><T x={1100} y={160} size={80} bg="#16a34a" rotate={-3}>Picnic outside?</T></Pop>
  <Pop at={at("umbrella")}><T x={1460} y={320} size={70} bg="#ca8a04" rotate={3}>Big umbrella!</T></Pop>
</>; };

// 28  "He opened his yellow umbrella and hopped out into the garden."
const S28 = () => { const { at, frame } = useLine(); const h = at("hopped"); const p = ease(frame, h, 50); const x = 430 + p * 420; return <>
  <Outside open={1} storm={0.45} sun={false} rain={0.9} />
  <Rocky x={x} size={0.72} mood="happy" pose="hold" look={[1, 0]} jump={frame >= h ? h + Math.floor((frame - h) / 26) * 26 : undefined} />
  <Umbrella x={x + 64} y={GY - 210 - (frame >= h ? Math.max(0, Math.sin(((frame - h) % 26) / 24 * Math.PI)) * 120 * 0.72 : 0)} scale={0.66 * Math.min(1, 0.4 + ease(frame, at("opened"), 16) * 0.6)} />
  <Pop at={at("yellow")}><T x={1400} y={200} size={80} bg="#ca8a04" rotate={-3}>Yellow umbrella</T></Pop>
  <Pop at={at("garden")}><T x={1450} y={360} size={70} color="#16a34a" stroke rotate={3}>Into the garden!</T></Pop>
</>; };

// 29  "He spread the blanket on the wet grass."
const S29 = () => { const { at, frame } = useLine(); return <>
  <Outside open={1} storm={0.45} sun={false} rain={0.9} />
  <Blanket x={1220} y={GY + 20} w={560} spread={ease(frame, at("spread"), 30)} />
  <Rocky x={850} size={0.72} mood="happy" pose="hold" look={[1, 0.5]} />
  <Umbrella x={914} y={GY - 210} scale={0.66} />
  <Pop at={at("wet")}><T x={1300} y={240} size={80} bg="#0ea5e9" rotate={3}>Wet grass...</T></Pop>
</>; };

// 30  "Squish! The blanket was soaking wet."
const S30 = () => { const { at, frame } = useLine(); return <>
  <Outside open={1} storm={0.45} sun={false} rain={0.9} />
  <Blanket x={1220} y={GY + 20} w={560} wet={ease(frame, at("soaking"), 20)} />
  <Rocky x={850} size={0.72} mood={frame >= at("soaking") ? "worried" : "surprised"} pose="hold" look={[1, 0.5]} />
  <Umbrella x={914} y={GY - 210} scale={0.66} />
  <Show at={at("squish")}><Shake at={at("squish")} dur={18}><T x={1250} y={300} size={120} color="#2563eb" stroke rotate={-5}>SQUISH!</T></Shake></Show>
  <Pop at={at("soaking")}><T x={1250} y={480} size={76} bg="#1d4ed8" rotate={3}>Soaking wet!</T></Pop>
</>; };

/** Wind streaks blowing across (wide). */
const Gust: React.FC<{ amount?: number }> = ({ amount = 1 }) => {
  const f = useCurrentFrame(); if (amount <= 0) return null;
  return <svg width={W} height={1080} style={{ ...FULL, opacity: amount }}>
    {Array.from({ length: 9 }, (_, i) => { const x = ((f * 30 + i * 331) % 2600) - 500, y = 140 + ((i * 97) % 560); return <path key={i} d={`M${x} ${y} q 90 -26 180 0 t 180 0`} stroke="white" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.8} />; })}
    {Array.from({ length: 6 }, (_, i) => { const x = ((f * 22 + i * 400) % 2300) - 200, y = 220 + ((i * 131) % 460) + Math.sin(f / 8 + i) * 40; return <ellipse key={`l${i}`} cx={x} cy={y} rx={18} ry={9} fill={i % 2 ? "#84cc16" : "#f59e0b"} transform={`rotate(${f * 6 + i * 40} ${x} ${y})`} />; })}
  </svg>;
};

// 31  "Then a big gust of wind came along. Whoosh!"
const S31 = () => { const { at, frame } = useLine(); const g = ease(frame, at("gust"), 20); return <>
  <Outside open={1} storm={0.45} sun={false} rain={0.9} />
  <Blanket x={1220} y={GY + 20} w={560} wet={1} />
  <Rocky x={850} size={0.72} mood="surprised" pose="hold" look={[-1, -0.3]} />
  <Umbrella x={914} y={GY - 210} scale={0.66} tilt={g * 20 + Math.sin(frame / 4) * 6 * g} />
  <Gust amount={g} />
  <Show at={at("whoosh")}><Shake at={at("whoosh")} dur={20} amount={10}><T x={1400} y={250} size={130} color="#0ea5e9" stroke rotate={-6}>WHOOSH!</T></Shake></Show>
</>; };

// 32  "The umbrella flipped inside out!"
const S32 = () => { const { at, frame } = useLine(); const fl = ease(frame, at("flipped"), 14); return <>
  <Outside open={1} storm={0.45} sun={false} rain={0.9} />
  <Blanket x={1220} y={GY + 20} w={560} wet={1} />
  <Gust amount={0.7} />
  <Rocky x={850} size={0.72} mood={fl > 0.5 ? "surprised" : "worried"} pose="hold" look={[0.3, -1]} />
  <Umbrella x={914} y={GY - 210} scale={0.66} flip={fl} tilt={14} />
  <Pop at={at("inside")}><T x={1400} y={260} size={100} color="#ca8a04" stroke rotate={4}>Inside out!</T></Pop>
</>; };

// 33  Rocky: "Whoa! My umbrella!"
const S33 = () => { const { at } = useLine(); return <>
  <Outside open={1} storm={0.45} sun={false} rain={1} />
  <Rocky x={900} size={0.9} mood="surprised" pose="hold" look={[0.4, -1]} earTilt={20} />
  <Umbrella x={980} y={GY - 260} scale={0.8} flip={1} tilt={10} />
  <Drips x={900} y={GY} s={0.9} />
  <Show at={at("whoa")}><Shake at={at("whoa")} dur={18}><T x={1450} y={260} size={120} color="#ef4444" stroke rotate={-4}>Whoa!</T></Shake></Show>
</>; };

// 34  "Rocky hopped back inside, dripping from his ears to his toes."
const S34 = () => { const { at, frame } = useLine(); return <>
  <Room weather="rain" />
  <Move at={0} dur={40} by={[500, 0]}><Rocky x={300} size={0.8} mood="sad" earTilt={55} look={[1, 0]} jump={frame < 40 ? 0 : undefined} /></Move>
  <Drips x={800} y={GY} s={0.9} />
  <Pop at={at("dripping")}><T x={1280} y={230} size={100} color="#2563eb" stroke rotate={-4}>Drip, drip!</T></Pop>
  <Pop at={at("toes")}><T x={1280} y={420} size={70} bg="#0ea5e9" rotate={3}>Ears to toes!</T></Pop>
</>; };

// 35  "Little Deer gave him a big fluffy towel."
const S35 = () => { const { at, frame } = useLine(); const t = frame >= at("towel"); return <>
  <Room weather="rain" />
  <Rocky x={800} size={0.8} mood={t ? "happy" : "sad"} earTilt={t ? 35 : 55} look={[1, 0]} towel={t ? "#38bdf8" : undefined} />
  {!t && <Drips x={800} y={GY} s={0.9} />}
  <Deer x={1180} size={0.72} mood="happy" pose="open" look={[-1, 0]} face="left" />
  <Pop at={at("fluffy")}><T x={1100} y={200} size={84} bg="#38bdf8" rotate={-3}>Fluffy towel!</T></Pop>
  <Hearts x={980} y={420} at={at("towel")} count={3} />
</>; };

// 36  "Rocky flopped down on the rug."
const S36 = () => { const { at, frame } = useLine(); const s = ease(frame, at("flopped"), 10); return <>
  <Room weather="rain" />
  <Sit x={960} s={s * 1.6}><Rocky x={960} size={0.8} mood="sad" earTilt={60} look={[0, 0.5]} towel="#38bdf8" /></Sit>
  <Show at={at("flopped")}><Shake at={at("flopped")} dur={14}><T x={1350} y={300} size={110} color="#64748b" stroke rotate={4}>Flop!</T></Shake></Show>
</>; };

// 37  Rocky: "The picnic is ruined. The whole day is ruined."
const S37 = () => { const { at } = useLine(); return <>
  <Room weather="rain" />
  <Icon name="basket" x={1260} y={740} size={150} color="#d97706" />
  <Sit x={960} s={1.6}><Rocky x={960} size={0.8} mood="sad" earTilt={60} look={[0, 0.5]} towel="#38bdf8" /></Sit>
  <SadCloud x={960} y={170} at={at("ruined")} />
  <Pop at={at("whole")}><T x={560} y={330} size={80} bg="#64748b" rotate={-3}>The whole day...</T></Pop>
</>; };

// 38  "His friends sat down beside him."
const S38 = () => { const { at, frame } = useLine(); const s = (w: string) => ease(frame, at(w), 10) * 1.6; return <>
  <Room weather="rain" />
  <Sit x={560} s={s("friends")}><Bobo x={560} size={0.7} mood="worried" look={[1, 0.2]} /></Sit>
  <Sit x={960} s={1.6}><Rocky x={960} size={0.8} mood="sad" earTilt={60} look={[0, 0.5]} towel="#38bdf8" /></Sit>
  <Sit x={1300} s={s("sat")}><Deer x={1300} size={0.62} mood="worried" look={[-1, 0.2]} face="left" /></Sit>
  <Sit x={1550} s={s("beside")}><Tula x={1550} size={0.58} mood="worried" look={[-1, 0.2]} face="left" /></Sit>
  <Hearts x={960} y={300} at={at("beside")} count={3} />
</>; };

/** The friends sitting together on the rug (reused). mood = everybody's mood, rocky = Rocky's. */
const Together: React.FC<{ mood?: Mood; rocky?: Mood; look?: P; bobo?: Partial<Who>; children?: React.ReactNode; weather?: Weather; rain?: number }> = ({ mood = "neutral", rocky = "sad", look = [0.6, -0.4], bobo = {}, children, weather = "rain", rain = 1 }) => (
  <>
    <Room weather={weather} rain={rain} />
    <Sit x={560} s={1.6}><Bobo x={560} size={0.7} mood={mood} look={look} {...bobo} /></Sit>
    <Sit x={960} s={1.6}><Rocky x={960} size={0.8} mood={rocky} earTilt={rocky === "sad" ? 60 : 20} look={look} towel="#38bdf8" /></Sit>
    <Sit x={1300} s={1.6}><Deer x={1300} size={0.62} mood={mood} look={look} face="left" /></Sit>
    <Sit x={1550} s={1.6}><Tula x={1550} size={0.58} mood={mood} look={look} face="left" /></Sit>
    {children}
  </>
);

// 39  "Nobody said anything for a little while."
const S39 = () => { const { at, frame } = useLine(); const dots = Math.min(3, Math.floor((frame - at("nobody")) / 20) + 1); return <>
  <Together mood="neutral" look={[0, 0.3]} />
  {frame >= at("nobody") && <T x={960} y={200} size={130} color="#94a3b8" stroke>{".".repeat(Math.max(1, dots))}</T>}
  <Pop at={at("while")}><Icon name="clock" x={1700} y={180} size={130} color="#64748b" /></Pop>
</>; };

// 40  "They just listened to the rain. Pitter-patter, pitter-patter."
const S40 = () => { const { at } = useLine(); return <>
  <Together mood="neutral" look={[1, -0.5]} />
  <Notes x={1560} y={330} at={at("listened")} />
  <Show at={at("pitter-patter")}><Pop at={at("pitter-patter")}><T x={700} y={220} size={76} color="#2563eb" stroke rotate={-4}>Pitter-patter...</T></Pop></Show>
  <Show at={at("pitter-patter", 2)}><Pop at={at("pitter-patter", 2)}><T x={1000} y={360} size={66} color="#0ea5e9" stroke rotate={3}>pitter-patter...</T></Pop></Show>
</>; };

// 41  "Then Bobo tapped his chin."
const S41 = () => { const { at, frame } = useLine(); const tap = frame >= at("tapped") ? Math.sin(frame / 4) * 10 : 0; return <>
  <Room weather="rain" />
  <Sit x={960} s={1.6}><Rocky x={1200} size={0.74} mood="sad" earTilt={50} look={[-1, 0]} towel="#38bdf8" face="left" /></Sit>
  <Bobo x={720} size={0.9} mood="thinking" arms={[16, 140 + tap]} look={[0.3, -0.6]} />
  <Pop at={at("chin")}><T x={400} y={260} size={100} color="#7c3aed" stroke rotate={-4}>Hmm...</T></Pop>
</>; };

// 42  Bobo: "Hmm. Do you know what explorers do when the path changes?"  (a path that bends)
const S42 = () => { const { at, frame } = useLine(); return <>
  <Room weather="rain" />
  <Sit x={1450} s={1.6}><Rocky x={1450} size={0.72} mood="neutral" earTilt={40} look={[-1, -0.2]} towel="#38bdf8" face="left" /></Sit>
  <Bobo x={500} size={0.84} mood="thinking" pose={frame >= at("path") ? "point" : "think"} look={[1, -0.2]} />
  <svg width={W} height={1080} style={FULL}>
    <path d="M760 620 Q900 560 1000 440" stroke="#a16207" strokeWidth={40} fill="none" strokeLinecap="round" opacity={frame >= at("explorers") ? 1 : 0} />
    {frame >= at("changes") && <path d="M1000 440 Q1060 340 1220 300" stroke="#a16207" strokeWidth={40} fill="none" strokeLinecap="round" strokeDasharray="30 22" />}
  </svg>
  <Pop at={at("changes")}><Icon name="question" x={1240} y={240} size={140} color="#facc15" /></Pop>
  <Pop at={at("explorers")}><T x={960} y={140} size={72} bg="#2563eb" rotate={-2}>What do explorers do?</T></Pop>
</>; };

// 43  Rocky: "What?"
const S43 = () => { const { at } = useLine(); return <>
  <Room weather="rain" />
  <Rocky x={960} y={1000} size={1.15} mood="surprised" earTilt={10} look={[0, -0.5]} towel="#38bdf8" />
  <Pop at={at("what")}><T x={1450} y={300} size={120} color="#7c3aed" stroke rotate={4}>What?</T></Pop>
</>; };

// 44  Bobo: "They find a new path! When plans change, we make a new plan!"
const S44 = () => { const { at } = useLine(); return <>
  <Room weather="rain" />
  <Bobo x={640} size={0.86} mood="excited" pose="cheer" look={[0.6, -0.2]} jump={at("new")} />
  <Rocky x={1500} size={0.72} mood="surprised" earTilt={10} look={[-1, -0.2]} towel="#38bdf8" face="left" />
  <Pop at={at("path")}><T x={1100} y={200} size={80} bg="#16a34a" rotate={-3}>A new path!</T></Pop>
  <Pop at={at("plan")}><T x={1100} y={380} size={96} color="#db2777" stroke rotate={3}>New plan!</T></Pop>
  <Sparkles x={1100} y={380} at={at("plan")} spread={260} />
</>; };

// 45  Rocky: "But a picnic needs a meadow. And sunshine."
const S45 = () => { const { at } = useLine(); return <>
  <Room weather="rain" />
  <Rocky x={700} size={0.82} mood="worried" pose="shrug" earTilt={30} look={[0.6, -0.3]} towel="#38bdf8" />
  <Pop at={at("meadow")}><Card x={1160} y={330} w={260} h={260} color="#22c55e" icon="flower" label="Meadow" /></Pop>
  <Pop at={at("sunshine")}><Card x={1480} y={330} w={260} h={260} color="#f59e0b" icon="sun" label="Sunshine" /></Pop>
</>; };

// 46  "Little Deer's eyes went wide."  (close-up)
const S46 = () => { const { at, frame } = useLine(); return <>
  <Room weather="rain" />
  <Deer x={960} y={1120} size={1.4} mood={frame >= at("wide") ? "surprised" : "thinking"} look={[0, -0.3]} face="left" />
  <Sparkles x={960} y={380} at={at("wide")} spread={300} count={10} />
  <Pop at={at("wide")}><T x={1530} y={300} size={90} color="#db2777" stroke rotate={4}>Oh!</T></Pop>
</>; };

// 47  Little Deer: "Then let's make a meadow, right here inside!"
const S47 = () => { const { at, frame } = useLine(); const g = frame >= at("meadow"); return <>
  <div style={{ ...FULL }}><Room weather="rain" decor={{ green: g ? 0.25 + 0.1 * Math.sin(frame / 10) : 0 }} /></div>
  <Rocky x={560} size={0.74} mood="surprised" earTilt={20} look={[1, 0]} towel="#38bdf8" />
  <Deer x={1080} size={0.74} mood="excited" pose="point" look={[-0.2, 0.6]} face="left" jump={at("inside")} />
  <Pop at={at("meadow")}><T x={1050} y={180} size={84} bg="#16a34a" rotate={-3}>A meadow...</T></Pop>
  <Pop at={at("inside")}><T x={1100} y={340} size={100} color="#db2777" stroke rotate={3}>INSIDE!</T></Pop>
</>; };

// 48  Tula: "Oh, what a lovely idea. I can fold paper flowers."
const S48 = () => { const { at } = useLine(); return <>
  <Room weather="rain" />
  <Tula x={900} size={0.82} mood="happy" pose="hold" look={[0.3, 0]} />
  <PaperFlower x={1240} y={720} color="#f472b6" s={1.4} at={at("flowers")} />
  <Pop at={at("lovely")}><T x={1300} y={200} size={84} bg="#db2777" rotate={-3}>Lovely idea!</T></Pop>
  <Hearts x={900} y={300} at={at("lovely")} count={3} />
</>; };

// 49  Bobo: "And I can make the sunshine!"
const S49 = () => { const { at, frame } = useLine(); return <>
  <Room weather="rain" />
  <Bobo x={1000} size={0.84} mood="excited" pose="hold" holding="crayon" look={[-0.6, -0.4]} />
  <PaperSun x={520} y={250} r={92} draw={ease(frame, at("sunshine"), 30) * 0.5} />
  <Pop at={at("sunshine")}><T x={1450} y={250} size={90} bg="#f59e0b" rotate={3}>Sunshine!</T></Pop>
</>; };

// 50  "Rocky was not so sure. But he gave a tiny nod."
const S50 = () => { const { at, frame } = useLine(); const n = frame >= at("nod") ? Math.max(0, Math.sin(((frame - at("nod")) / 14) * Math.PI)) * (frame - at("nod") < 28 ? 1 : 0) : 0; return <>
  <Room weather="rain" />
  <div style={{ ...FULL, transform: `translateY(${n * 14}px)` }}><Rocky x={960} size={0.9} mood={frame >= at("nod") ? "happy" : "thinking"} earTilt={20} look={[0, n * 0.6]} towel="#38bdf8" /></div>
  <Pop at={at("sure")}><Icon name="question" x={1300} y={250} size={130} color="#94a3b8" /></Pop>
  <Pop at={at("nod")}><T x={560} y={300} size={90} bg="#16a34a" rotate={-4}>Okay...</T></Pop>
</>; };

// 51  "So the friends got busy."
const S51 = () => { const { at, frame } = useLine(); return <>
  <Room weather="rain" decor={{ green: 0.3 }} />
  <Bobo x={460 + Math.sin(frame / 10) * 60} size={0.72} mood="excited" walk holding="crayon" look={[1, 0]} />
  <Deer x={960 - Math.sin(frame / 12) * 80} size={0.64} mood="excited" walk look={[1, 0]} face={Math.cos(frame / 12) > 0 ? "left" : "right"} />
  <Tula x={1350} size={0.62} mood="happy" pose="hold" look={[0, 0.4]} />
  <Sparkles x={960} y={400} at={at("busy")} spread={500} count={12} />
  <Pop at={at("busy")}><T x={960} y={200} size={100} color="#7c3aed" stroke rotate={-3}>Busy, busy!</T></Pop>
</>; };

// 52  "Tula folded paper flowers. Pink ones, yellow ones and purple ones."
const S52 = () => { const { at } = useLine(); return <>
  <Room weather="rain" />
  <Tula x={560} size={0.8} mood="happy" pose="hold" look={[1, 0.3]} />
  <PaperFlower x={950} y={760} color="#f472b6" s={1.2} at={at("pink")} />
  <PaperFlower x={1220} y={760} color="#facc15" s={1.2} at={at("yellow")} />
  <PaperFlower x={1490} y={760} color="#a78bfa" s={1.2} at={at("purple")} />
  <Pop at={at("pink")}><T x={950} y={260} size={66} bg="#ec4899">Pink</T></Pop>
  <Pop at={at("yellow")}><T x={1220} y={200} size={66} bg="#ca8a04">Yellow</T></Pop>
  <Pop at={at("purple")}><T x={1490} y={260} size={66} bg="#8b5cf6">Purple</T></Pop>
</>; };

// 53  "Little Deer spread a green blanket on the floor, soft like grass."
const S53 = () => { const { at, frame } = useLine(); return <>
  <Room weather="rain" decor={{ green: ease(frame, at("spread"), 40), flowers: 3 }} />
  <Deer x={800} size={0.74} mood="happy" pose="open" look={[0.5, 0.6]} />
  <Pop at={at("soft")}><T x={1300} y={240} size={86} bg="#16a34a" rotate={-3}>Soft like grass!</T></Pop>
</>; };

// 54  "Bobo drew a big, smiling sun and stuck it on the wall."
const S54 = () => { const { at, frame } = useLine(); return <>
  <Room weather="rain" decor={{ green: 1, flowers: 3, sun: ease(frame, at("drew"), Math.max(20, at("stuck") - at("drew"))) }} />
  <Bobo x={860} size={0.8} mood="happy" pose="point" holding="crayon" look={[-1, -0.6]} face="left" />
  <Pop at={at("smiling")}><T x={1250} y={240} size={86} bg="#f59e0b" rotate={3}>A smiling sun!</T></Pop>
</>; };

// 55  Bobo: "Ta-da! Sunshine, explorer style!"
const S55 = () => { const { at } = useLine(); return <>
  <Room weather="rain" decor={{ green: 1, flowers: 4, sun: 1 }} />
  <Bobo x={860} size={0.86} mood="excited" pose="cheer" look={[-0.6, -0.4]} jump={at("ta-da")} />
  <Sparkles x={520} y={250} at={at("ta-da")} spread={200} count={10} />
  <Show at={at("ta-da")}><Shake at={at("ta-da")} dur={16}><T x={1250} y={240} size={120} color="#f59e0b" stroke rotate={-4}>Ta-da!</T></Shake></Show>
  <Pop at={at("explorer")}><T x={1250} y={420} size={70} bg="#2563eb" rotate={2}>Explorer style!</T></Pop>
</>; };

// 56  "Rocky giggled. Just a tiny giggle."
const S56 = () => { const { at, frame } = useLine(); const g = frame >= at("giggled"); return <>
  <Room weather="rain" decor={{ green: 1, flowers: 5, sun: 1 }} />
  <Rocky x={960} y={980} size={1.05} mood={g ? "happy" : "neutral"} earTilt={g ? 0 : 20} look={[0, 0]} towel="#38bdf8" />
  <Pop at={at("giggled")}><T x={1420} y={300} size={80} color="#db2777" stroke rotate={4}>Hee-hee!</T></Pop>
  <Pop at={at("tiny")}><T x={1460} y={450} size={60} bg="#a78bfa" rotate={-2}>a tiny one</T></Pop>
</>; };

// 57  "Then he put a dry blanket right in the middle."
const S57 = () => { const { at, frame } = useLine(); return <>
  <Room weather="rain" decor={{ green: 1, flowers: 6, sun: 1, blanket: ease(frame, at("dry"), 30) }} />
  <Rocky x={540} size={0.76} mood="happy" pose="open" look={[1, 0.5]} />
  <Pop at={at("middle")}><T x={1200} y={300} size={86} bg="#ef4444" rotate={-3}>In the middle!</T></Pop>
</>; };

// 58  Rocky: "Welcome to the inside meadow! Picnic time!"
const S58 = () => { const { at } = useLine(); return <>
  <Room weather="rain" decor={{ green: 1, flowers: 10, sun: 1, blanket: 1, food: true }} />
  <Bobo x={420} size={0.72} mood="excited" pose="cheer" look={[1, -0.1]} />
  <Rocky x={760} size={0.8} mood="excited" pose="open" look={[0.2, 0]} jump={at("picnic")} />
  <Deer x={1260} size={0.64} mood="excited" pose="cheer" look={[-1, 0]} face="left" />
  <Tula x={1480} size={0.6} mood="happy" look={[-1, 0]} face="left" />
  <Pop at={at("welcome")}><T x={1000} y={160} size={76} bg="#16a34a" rotate={-2}>The inside meadow!</T></Pop>
  <Pop at={at("picnic")}><T x={1000} y={320} size={100} color="#ef4444" stroke rotate={3}>Picnic time!</T></Pop>
  <Sparkles x={960} y={500} at={at("picnic")} spread={600} count={12} />
</>; };

/** The inside-meadow picnic: everyone sitting around the blanket. */
const Picnic: React.FC<{ children?: React.ReactNode; hold?: Partial<Record<"bobo" | "rocky" | "deer" | "tula", string>>; mood?: Mood; rain?: number; weather?: Weather; sunPeek?: number; beam?: number; look?: P }> = ({ children, hold = {}, mood = "happy", rain = 1, weather = "rain", sunPeek = 0, beam = 0, look }) => (
  <>
    <Room weather={weather} rain={rain} sunPeek={sunPeek} beam={beam} decor={{ green: 1, flowers: 10, sun: 1, blanket: 1, food: true }} />
    <Sit x={440} s={1.6}><Bobo x={440} size={0.7} mood={mood} pose={hold.bobo ? "hold" : "idle"} holding={hold.bobo} look={look ?? [1, 0]} /></Sit>
    <Sit x={680} s={1.6}><Rocky x={680} size={0.74} mood={mood} pose={hold.rocky ? "hold" : "idle"} holding={hold.rocky} look={look ?? [1, 0]} /></Sit>
    <Sit x={1260} s={1.6}><Deer x={1260} size={0.62} mood={mood} pose={hold.deer ? "hold" : "idle"} holding={hold.deer} look={look ?? [-1, 0]} face="left" /></Sit>
    <Sit x={1480} s={1.6}><Tula x={1480} size={0.58} mood={mood} pose={hold.tula ? "hold" : "idle"} holding={hold.tula} look={look ?? [-1, 0]} face="left" /></Sit>
    {children}
  </>
);

// 59  "They ate carrot sandwiches, juicy berries and crunchy apples."
const S59 = () => { const { at, frame } = useLine(); return <Picnic hold={{ rocky: frame >= at("carrot") ? "carrot" : undefined, deer: frame >= at("apples") ? "apple" : undefined, tula: frame >= at("berries") ? "strawberry" : undefined, bobo: frame >= at("berries") ? "strawberry" : undefined }}>
  <Pop at={at("carrot")}><Sandwich x={960} y={250} s={1} /></Pop>
  <Pop at={at("berries")}><Icon name="strawberry" x={1180} y={230} size={110} color="#ef4444" /></Pop>
  <Pop at={at("apples")}><Icon name="apple" x={1380} y={230} size={110} color="#ef4444" /></Pop>
  <Pop at={at("crunchy")}><T x={1380} y={380} size={70} color="#16a34a" stroke rotate={4}>Crunch!</T></Pop>
  <Pop at={at("carrot")}><T x={700} y={180} size={64} bg="#f97316" rotate={-3}>Yum!</T></Pop>
</Picnic>; };

// 60  "Bobo munched his honey cookies."
const S60 = () => { const { at, frame } = useLine(); const m = frame >= at("munched"); return <>
  <Room weather="rain" decor={{ green: 1, flowers: 10, sun: 1, blanket: 1, food: true }} />
  <Bobo x={900} y={1020} size={1.1} mood={m ? "excited" : "happy"} pose="hold" holding="cookie" look={[0, 0.2]} talk={m && Math.floor(frame / 12) % 2 === 0} />
  {m && <svg width={W} height={1080} style={FULL}>{[0, 1, 2, 3, 4].map((i) => { const t = ((frame / 30) + i * 0.2) % 1; return <circle key={i} cx={1000 + i * 18} cy={540 + t * 200} r={7} fill="#d97706" opacity={1 - t} />; })}</svg>}
  <Show at={at("munched")}><Shake at={at("munched")} dur={14}><T x={1450} y={280} size={110} color="#b45309" stroke rotate={4}>Munch!</T></Shake></Show>
  <Pop at={at("honey")}><Icon name="honey" x={1450} y={500} size={140} color="#f59e0b" /></Pop>
</>; };

// 61  Bobo: "Mmm! Cookies taste even better in a cosy meadow!"
const S61 = () => { const { at } = useLine(); return <Picnic hold={{ bobo: "cookie", rocky: "carrot", deer: "apple" }}>
  <Hearts x={440} y={360} at={at("mmm")} count={4} />
  <Pop at={at("mmm")}><T x={960} y={190} size={110} color="#b45309" stroke rotate={-4}>Mmm!</T></Pop>
  <Pop at={at("cosy")}><T x={960} y={370} size={76} bg="#16a34a" rotate={2}>A cosy meadow!</T></Pop>
</Picnic>; };

// 62  "Outside, the rain kept going. Pitter-patter, pitter-patter."  (push in to the window)
const S62 = () => { const { at } = useLine(); return <>
  <Push to={1.6} at={0} dur={60}><Room weather="rain" rain={1.4} decor={{ green: 1, flowers: 10, sun: 1, blanket: 1, food: true }} /></Push>
  <Show at={at("pitter-patter")}><Pop at={at("pitter-patter")}><T x={600} y={200} size={84} color="#2563eb" stroke rotate={-4}>Pitter-patter</T></Pop></Show>
  <Show at={at("pitter-patter", 2)}><Pop at={at("pitter-patter", 2)}><T x={700} y={360} size={74} color="#0ea5e9" stroke rotate={3}>pitter-patter</T></Pop></Show>
</>; };

// 63  "Rocky listened. And then he smiled."
const S63 = () => { const { at, frame } = useLine(); const s = frame >= at("smiled"); return <>
  <Room weather="rain" decor={{ green: 1, flowers: 10, sun: 1, blanket: 1, food: true }} />
  <Rocky x={900} y={1000} size={1.1} mood={s ? "happy" : "thinking"} earTilt={frame >= at("listened") ? -8 + Math.sin(frame / 8) * 4 : 0} look={[1, -0.4]} />
  <Pop at={at("listened")}><Icon name="drop" x={1250} y={300} size={90} color="#3b82f6" /></Pop>
  <Notes x={1200} y={420} at={at("listened")} />
  <Sparkles x={900} y={360} at={at("smiled")} spread={200} />
</>; };

// 64  Rocky: "Hey! The rain sounds like a drum!"
const S64 = () => { const { at } = useLine(); return <>
  <Room weather="rain" decor={{ green: 1, flowers: 10, sun: 1, blanket: 1, food: true }} />
  <Rocky x={760} size={0.86} mood="excited" pose="point" look={[1, -0.3]} jump={at("hey")} />
  <Pop at={at("drum")}><Icon name="drum" x={1200} y={420} size={220} color="#ef4444" /></Pop>
  <Notes x={1200} y={300} at={at("drum")} />
  <Pop at={at("hey")}><T x={1200} y={170} size={100} color="#f59e0b" stroke rotate={-4}>Hey!</T></Pop>
  <Pop at={at("drum")}><T x={1200} y={640} size={70} bg="#ef4444" rotate={3}>Like a drum!</T></Pop>
</>; };

// 65  "He grabbed a pot and a wooden spoon. Tap, tap, tap!"
const S65 = () => { const { at } = useLine(); const taps = [at("tap"), at("tap", 2), at("tap", 3)]; return <>
  <Room weather="rain" decor={{ green: 1, flowers: 10, sun: 1, blanket: 1 }} />
  <Rocky x={700} size={0.84} mood="excited" pose="hold" look={[1, 0.4]} />
  <Pop at={at("pot")}><PotDrum x={1080} y={720} s={1.2} taps={taps} /></Pop>
  {taps.map((t, i) => <Show key={i} at={t}><Pop at={t}><T x={1300 + i * 170} y={260 + (i % 2) * 90} size={86} color={["#2563eb", "#db2777", "#16a34a"][i]} stroke rotate={i * 5 - 5}>Tap!</T></Pop></Show>)}
</>; };

// 66  "Soon everyone was playing along."
const Band: React.FC<{ bounce?: boolean; children?: React.ReactNode; laugh?: number }> = ({ bounce = true, children, laugh }) => {
  const f = useCurrentFrame(); const beat = Math.floor(f / 24) * 24;
  return <>
    <Room weather="rain" decor={{ green: 1, flowers: 10, sun: 1, blanket: 1 }} />
    <Bobo x={400} size={0.72} mood="excited" pose="hold" look={[0.5, 0.3]} jump={bounce ? beat : undefined} />
    <svg width={W} height={1080} style={FULL}><path d="M500 730 h110 q-10 50 -55 50 q-45 0 -55 -50 Z" fill="#60a5fa" stroke="#1d4ed8" strokeWidth={5} /></svg>
    <Rocky x={760} size={0.78} mood="excited" pose="hold" look={[1, 0.3]} jump={laugh ?? (bounce ? beat + 12 : undefined)} />
    <PotDrum x={960} y={760} s={0.9} taps={[beat, beat + 12]} />
    <Deer x={1260} size={0.64} mood="excited" pose="hold" holding="bell" look={[-1, 0]} face="left" jump={bounce ? beat + 6 : undefined} />
    <Tula x={1520} size={0.6} mood="happy" look={[-1, -0.2]} face="left" />
    <Notes x={1500} y={360} at={0} />
    {children}
  </>;
};
const S66 = () => { const { at } = useLine(); return <Band>
  <Pop at={at("everyone")}><T x={960} y={200} size={90} bg="#7c3aed" rotate={-3}>Everyone plays!</T></Pop>
</Band>; };

// 67  "Bobo tapped a bowl. Little Deer jingled a bell. Tula hummed a happy tune."
const S67 = () => { const { at } = useLine(); return <Band>
  <Pop at={at("bowl")}><T x={480} y={240} size={70} bg="#2563eb" rotate={-4}>Tap!</T></Pop>
  <Pop at={at("bell")}><T x={1200} y={200} size={70} bg="#ca8a04" rotate={3}>Jingle!</T></Pop>
  <Pop at={at("hummed")}><T x={1600} y={240} size={70} bg="#16a34a" rotate={-2}>Hmm-hmm!</T></Pop>
</Band>; };

// 68  "Pitter-patter, tap-tap, boom-boom! It was a rainy day band!"
const S68 = () => { const { at } = useLine(); return <Band>
  <Pop at={at("tap-tap")}><T x={560} y={160} size={70} color="#db2777" stroke rotate={-5}>tap-tap!</T></Pop>
  <Pop at={at("boom-boom")}><T x={1360} y={160} size={70} color="#ea580c" stroke rotate={5}>boom-boom!</T></Pop>
  <Pop at={at("band")}><T x={960} y={330} size={110} bg="#7c3aed" rotate={-2}>Rainy Day Band!</T></Pop>
  <Sparkles x={960} y={330} at={at("band")} spread={420} count={12} />
</Band>; };

// 69  "Rocky laughed the loudest of all."
const S69 = () => { const { at, frame } = useLine(); return <Band laugh={frame >= at("laughed") ? at("laughed") + Math.floor((frame - at("laughed")) / 26) * 26 : undefined}>
  <Show at={at("laughed")}><Shake at={at("laughed")} dur={20}><T x={760} y={170} size={110} color="#f59e0b" stroke rotate={-4}>Ha ha ha!</T></Shake></Show>
  <Pop at={at("loudest")}><T x={1200} y={330} size={70} bg="#db2777" rotate={3}>The loudest!</T></Pop>
</Band>; };

// 70  "After a while, the pitter-patter grew quiet."
const S70 = () => { const { at, frame } = useLine(); const r = 1 - 0.8 * ease(frame, at("quiet") - 30, 60); return <>
  <Picnic hold={{ deer: "bell" }} rain={r} look={[1, -0.5]} />
  <Pop at={at("quiet")}><T x={960} y={220} size={84} color="#64748b" stroke rotate={-3}>Shhh... quiet</T></Pop>
</>; };

// 71  "The rain stopped. The sun peeked out."
const S71 = () => { const { at, frame } = useLine(); const st = frame >= at("stopped"); const pk = ease(frame, at("peeked"), 40); return <>
  <Picnic weather={st ? "clear" : "rain"} rain={0.2} sunPeek={pk} beam={pk} look={[1, -0.5]} mood={pk > 0.5 ? "excited" : "happy"} />
  <Pop at={at("stopped")}><T x={900} y={200} size={84} bg="#0ea5e9" rotate={-3}>The rain stopped!</T></Pop>
  <Pop at={at("sun")}><T x={900} y={360} size={76} color="#f59e0b" stroke rotate={3}>Hello, sun!</T></Pop>
</>; };

// 72  Little Deer: "Look! Look out the window!"
const S72 = () => { const { at } = useLine(); return <>
  <Room weather="rainbow" grow={0.5} beam={1} decor={{ green: 1, flowers: 10, sun: 1, blanket: 1 }} />
  <Rocky x={560} size={0.74} mood="surprised" look={[1, -0.4]} />
  <Bobo x={800} size={0.72} mood="surprised" look={[1, -0.4]} />
  <Deer x={1130} size={0.74} mood="excited" pose="point" look={[1, -0.6]} jump={at("look")} />
  <Pop at={at("look")}><T x={700} y={190} size={100} color="#db2777" stroke rotate={-4}>Look!</T></Pop>
</>; };

// 73  "A beautiful rainbow stretched over Hoppleberry Hill."
const S73 = () => { const { at, frame } = useLine(); return <>
  <Outside time="day" open={1} rainbow={ease(frame, at("rainbow") - 10, 70)} puddles />
  <Sparkles x={1260} y={200} at={at("beautiful")} spread={500} count={12} />
  <Pop at={at("rainbow")}><T x={1260} y={460} size={100} bg="#8b5cf6" rotate={-3}>A rainbow!</T></Pop>
</>; };

// 74  "And the garden was full of shiny puddles."
const S74 = () => { const { at } = useLine(); return <>
  <Outside time="day" open={1} rainbow={1} puddles />
  <Show at={at("shiny")}><Sparkles x={1000} y={GY - 40} at={at("shiny")} spread={200} color="#e0f2fe" /><Sparkles x={1560} y={GY - 20} at={at("shiny")} spread={240} color="#e0f2fe" /></Show>
  <Pop at={at("puddles")}><T x={1260} y={380} size={96} bg="#2563eb" rotate={3}>Shiny puddles!</T></Pop>
</>; };

// 75  Rocky: "Rain boots on, everyone! Puddle time!"
const S75 = () => { const { at, frame } = useLine(); const b = frame >= at("boots"); return <>
  <Room weather="rainbow" beam={1} decor={{ green: 1, flowers: 10, sun: 1, blanket: 1 }} />
  <Rocky x={760} size={0.86} mood="excited" pose="cheer" look={[0.4, -0.2]} boots={b ? "#ef4444" : undefined} jump={at("puddle")} />
  <Bobo x={1180} size={0.72} mood="excited" look={[-1, 0]} face="left" boots={frame >= at("everyone") ? "#2563eb" : undefined} />
  <Pop at={at("boots")}><T x={400} y={260} size={80} bg="#ef4444" rotate={-4}>Rain boots!</T></Pop>
  <Pop at={at("puddle")}><T x={1250} y={220} size={100} color="#2563eb" stroke rotate={3}>Puddle time!</T></Pop>
</>; };

// 76  "They pulled on their boots and hopped outside."
const S76 = () => { const { at, frame } = useLine(); const h = at("hopped"); const p = ease(frame, h, 60); const hop = (o: number) => (frame >= h + o ? h + o + Math.floor((frame - h - o) / 26) * 26 : undefined); return <>
  <Outside time="day" open={1} rainbow={1} puddles />
  <Rocky x={430 + p * 420} size={0.66} mood="excited" boots="#ef4444" look={[1, 0]} jump={hop(0)} />
  <Bobo x={300 + p * 360} size={0.64} mood="excited" boots="#2563eb" look={[1, 0]} jump={hop(8)} at={h} />
  <Deer x={180 + p * 900} size={0.56} mood="excited" boots="#f472b6" look={[1, 0]} jump={hop(4)} at={h + 6} />
  <Tula x={120 + p * 300} size={0.52} mood="happy" boots="#22c55e" look={[1, 0]} at={h + 14} />
  <Pop at={at("boots")}><T x={1400} y={200} size={84} bg="#16a34a" rotate={-3}>Boots on!</T></Pop>
</>; };

// 77  "Splash! Splash! SPLASH!"
const S77 = () => { const { at } = useLine(); const a = at("splash"), b = at("splash", 2), c = at("splash", 3); return <>
  <Outside time="day" open={1} rainbow={1} />
  <Puddle x={600} y={GY + 20} w={340} splash={a} /><Puddle x={1060} y={GY + 30} w={340} splash={b} /><Puddle x={1500} y={GY + 20} w={420} splash={c} />
  <Bobo x={600} size={0.66} mood="excited" boots="#2563eb" pose="cheer" jump={a - 12} look={[0, 0.4]} />
  <Deer x={1060} size={0.6} mood="excited" boots="#f472b6" pose="cheer" jump={b - 12} look={[0, 0.4]} />
  <Rocky x={1500} size={0.72} mood="excited" boots="#ef4444" pose="cheer" jump={c - 12} look={[0, 0.4]} />
  <Show at={a}><Shake at={a} dur={14}><T x={520} y={260} size={90} color="#0ea5e9" stroke rotate={-5}>Splash!</T></Shake></Show>
  <Show at={b}><Shake at={b} dur={14}><T x={1000} y={190} size={100} color="#2563eb" stroke rotate={4}>Splash!</T></Shake></Show>
  <Show at={c}><Shake at={c} dur={18} amount={12}><T x={1540} y={110} size={120} color="#1d4ed8" stroke rotate={-3}>SPLASH!</T></Shake></Show>
</>; };

// 78  "Rocky jumped in the biggest puddle and laughed."
const S78 = () => { const { at, frame } = useLine(); const j = at("jumped"); return <>
  <Outside time="day" open={1} rainbow={1} />
  <Puddle x={1000} y={GY + 30} w={640} splash={j + 12} />
  <Tula x={1600} size={0.56} mood="excited" boots="#22c55e" look={[-1, -0.2]} face="left" />
  <Rocky x={1000} size={0.86} mood={frame >= at("laughed") ? "excited" : "happy"} boots="#ef4444" pose="cheer" jump={j - 12} look={[0, 0.2]} />
  <Pop at={at("biggest")}><T x={500} y={260} size={84} bg="#2563eb" rotate={-3}>The biggest puddle!</T></Pop>
  <Show at={at("laughed")}><Shake at={at("laughed")} dur={18}><T x={1500} y={240} size={100} color="#f59e0b" stroke rotate={4}>Ha ha!</T></Shake></Show>
</>; };

// 79  Rocky: "This was the best picnic day ever. And it wasn't my plan at all!"
const S79 = () => { const { at } = useLine(); return <>
  <Outside time="day" open={1} rainbow={1} puddles />
  <Bobo x={480} size={0.7} mood="excited" boots="#2563eb" look={[1, -0.1]} />
  <Rocky x={800} size={0.86} mood="excited" pose="cheer" boots="#ef4444" look={[0.2, 0]} jump={at("best")} />
  <Deer x={1240} size={0.62} mood="excited" boots="#f472b6" look={[-1, 0]} face="left" />
  <Tula x={1480} size={0.58} mood="happy" boots="#22c55e" look={[-1, 0]} face="left" />
  <Pop at={at("best")}><T x={1390} y={180} size={80} bg="#db2777" rotate={-3}>Best picnic day ever!</T></Pop>
  <Pop at={at("plan")}><T x={1390} y={330} size={66} color="#7c3aed" stroke rotate={2}>Not the plan at all!</T></Pop>
</>; };

// 80  Bobo: "When plans change, make a new plan. Fun can find you anywhere!"  (the lesson)
const S80 = () => { const { at } = useLine(); return <>
  <Outside time="day" open={1} rainbow={1} puddles />
  <Rocky x={330} size={0.6} mood="excited" pose="cheer" boots="#ef4444" look={[0.6, -0.2]} jump={at("fun")} />
  <Bobo x={600} size={0.64} mood="excited" pose="open" boots="#2563eb" look={[0.3, 0.2]} />
  <Deer x={1380} size={0.54} mood="excited" pose="cheer" boots="#f472b6" look={[-1, 0]} face="left" jump={at("anywhere")} />
  <Tula x={1600} size={0.52} mood="happy" boots="#22c55e" look={[-1, 0]} face="left" />
  <T x={980} y={110} size={72} bg="#db2777" rotate={-2} at={at("plans")}>When plans change,</T>
  <Pop at={at("make")}><T x={980} y={235} size={90} color="#7c3aed" stroke rotate={2}>make a new plan!</T></Pop>
  <Pop at={at("fun")}><T x={980} y={360} size={64} bg="#16a34a" rotate={-1}>Fun can find you anywhere!</T></Pop>
  <Sparkles x={980} y={235} at={at("make")} spread={420} count={12} />
</>; };

// 81  Bobo: "Little explorers, what fun thing would YOU do on a rainy day?"
const S81 = () => { const { at } = useLine(); return <>
  <Room weather="rainbow" beam={1} decor={{ green: 1, flowers: 10, sun: 1, blanket: 1 }} />
  <Bobo x={620} size={0.9} mood="excited" pose="point" look={[0, 0.4]} />
  <Pop at={at("you")}><T x={1180} y={180} size={100} bg="#7c3aed" rotate={-3}>And YOU?</T></Pop>
  <Pop at={at("rainy")}><T x={1180} y={350} size={74} color="#2563eb" stroke rotate={2}>On a rainy day?</T></Pop>
  <Pop at={at("rainy")}><Icon name="umbrella" x={1000} y={560} size={130} color="#6366f1" /></Pop>
  <Pop at={at("rainy") + 8}><Icon name="drum" x={1200} y={570} size={130} color="#ef4444" /></Pop>
  <Pop at={at("rainy") + 16}><Icon name="book" x={1400} y={560} size={130} color="#3b82f6" /></Pop>
</>; };

// 82  Bobo: "Bye-bye, little explorers! See you in the next story!"
const S82 = () => { const { at } = useLine(); return <>
  <Outside time="day" open={1} rainbow={1} puddles />
  <TitleSign x={1450} y={290} />
  <Bobo x={760} size={0.88} mood="excited" pose="wave" boots="#2563eb" look={[0.2, 0.3]} jump={at("next")} />
  <Rocky x={430} size={0.66} mood="excited" pose="wave" boots="#ef4444" look={[0.4, 0.3]} />
  <Pop at={at("bye-bye")}><T x={1450} y={620} size={90} bg="#db2777" rotate={-2}>Bye-bye!</T></Pop>
  <Sparkles x={1450} y={290} at={at("story")} spread={380} count={10} />
</>; };

/* ============================== thumbnail art (no text) ============================== */

const ThumbArt: React.FC = () => (
  <>
    <World time="day" storm={0.25} sun={false} />
    <Rainbow cx={1500} cy={760} r={560} band={34} />
    <RoundHouse x={1620} y={GY - 10} scale={0.8} open={1} />
    <Puddle x={1260} y={GY + 60} w={560} splash={-10} />
    <Rainfall amount={0.35} tint={false} />
    <Character id="rocky" x={1250} y={GY + 170} size={1.12} mood="excited" pose="cheer" boots="#ef4444" look={[-0.4, -0.2]} face="left" />
    <Umbrella x={1500} y={GY - 230} scale={0.8} flip={1} tilt={18} />
  </>
);

export default episode({
  id: "x03",
  timing,
  world: "story",
  wide: true,
  accent: "#facc15",
  flags: {},
  musicVolume: 0.1,
  thumb: { art: ThumbArt, title: "Rain on picnic day?!", sub: "Rocky's new plan", side: "left", color: "#facc15" },
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27, S28, S29,
    S30, S31, S32, S33, S34, S35, S36, S37, S38, S39, S40, S41, S42, S43, S44, S45, S46, S47, S48, S49, S50, S51, S52, S53, S54, S55, S56, S57, S58, S59,
    S60, S61, S62, S63, S64, S65, S66, S67, S68, S69, S70, S71, S72, S73, S74, S75, S76, S77, S78, S79, S80, S81, S82],
});
