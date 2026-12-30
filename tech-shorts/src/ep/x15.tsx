// x15: Bobo the Story Explorer, Episode 15: "Bandu and the Wooden Wedge"  (16:9 long video, daily run 2026-12-30)
// PANCHATANTRA SERIES #10: The Monkey and the Wedge (Panchatantra Book 1: a curious monkey pulls the wedge out of a half-split
// log and gets caught when it snaps shut). Kid-safe retelling: nobody is hurt ("it didn't hurt one bit"), the kids fetch a
// grown-up instead of forcing the log, the carpenter frees Bandu with a new wedge and thanks him for telling the truth.
// One bright morning Uncle Thoku the beaver (NEW character, carpenter) saws a big log halfway for a new playground seesaw and
// taps a wedge into the crack to keep it open. Bandu the monkey swings by: what's that? and this? At lunch time Uncle Thoku
// puts his saw up high and asks Bandu not to touch anything ("just ask me later!"). Alone, Bandu thinks "just one little
// touch, nobody will know": plop, blue paint on his nose; crash, a tower of blocks; then he sits on the log, his tail dangles
// into the crack, he wiggles the wedge... POP! CLACK! Stuck (but not hurt). Bobo and Pip can't open it: "We need a grown-up!"
// Uncle Thoku taps in a new wedge, the tail slips out; Bandu says sorry and asks how the wedge works. They paint the seesaw blue
// ("just like my nose!") and ride it on the playground in the afternoon.
// Lesson: when something isn't yours, ask before you touch. Line 0 = Bobo's hook question, then the greeting.
// Places (new vs. the last 2 days): Uncle Thoku's woodshop by the river on a bright MORNING, the riverside path to his lodge
// at sunny midday, the playground on a sunny afternoon.
// Frame 1920x1080, feet on GY = 800, captions y 846-1046. Props for the Short (e31) are exported.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import timing from "../timing/x15.json";
import { episode, useLine, Character, Icon, Txt, Sparkles, Hearts, Shake, Pop, Mark, ease } from "../kit";
import type { Mood, Pose } from "../kit";
import { TitleSign } from "./x01";
import { Focus, SVG } from "./x11";
import { Thought } from "./x05";
import { Puff, tw, wob } from "./x12";
import { Lean, Mini, mouthOf } from "./x13";

const FULL: React.CSSProperties = { position: "absolute", inset: 0 };
export const W = 1920, H = 1080, GY = 800;
const rnd = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export type P = [number, number];
export type Who = Partial<{ x: number; y: number; size: number; mood: Mood; pose: Pose; look: P; face: "left" | "right"; holding: string; walk: boolean; jump: number; at: number; out: number; arms: [number, number]; talk: boolean; earTilt: number; paint: string; noTail: boolean }>;
export { tw, wob, Lean, Mini, mouthOf };
export const BLUE = "#3b82f6";
/** Outlined text: pale fill with a thick navy outline (readable on the bright morning sky). */
export const OUTLINE = "drop-shadow(4px 0 0 #1e1b4b) drop-shadow(-4px 0 0 #1e1b4b) drop-shadow(0 4px 0 #1e1b4b) drop-shadow(0 -4px 0 #1e1b4b) drop-shadow(0 6px 0 rgba(30,27,75,0.6))";
export const T: React.FC<React.ComponentProps<typeof Txt>> = ({ stroke, ...p }) => stroke ? <div style={{ position: "absolute", inset: 0, filter: OUTLINE }}><Txt maxWidth={1760} weight={900} {...p} /></div> : <Txt maxWidth={1760} {...p} />;

/** Screen point of a character's right hand (feet x, y, size, arm angle in degrees, facing). */
export const handOf = (x: number, y: number, s: number, ang: number, face: "left" | "right" = "right"): P => {
  const r = (ang * Math.PI) / 180; const vx = 150 + 52 * Math.sin(r), vy = 172 + 52 * Math.cos(r);
  return [x + (face === "left" ? -1 : 1) * (vx - 100) * 2.6 * s, y + (vy - 266) * 2.6 * s];
};

/* ============================== cast ============================== */
export const Bandu: React.FC<Who> = (p) => <Character id="bandu" x={1100} y={GY} size={0.52} {...p} />;
export const Thoku: React.FC<Who> = (p) => <Character id="thoku" x={1720} y={GY} size={0.6} face="left" {...p} />;
const C: React.FC<Who & { id: string }> = ({ id, ...p }) => <Character id={id} x={960} y={GY} size={0.5} {...p} />;

/* ============================== skies ============================== */
export type Tm = "dawn" | "morning" | "noon" | "aft";
export const SKY: Record<Tm, string> = {
  dawn: "linear-gradient(180deg, #93c5fd 0%, #f9a8d4 50%, #fdba74 80%, #fde68a 100%)",
  morning: "linear-gradient(180deg, #5ec2f2 0%, #a5e3fb 50%, #f0fdf4 100%)",
  noon: "linear-gradient(180deg, #3fb2ef 0%, #8fd8fa 55%, #ecfeff 100%)",
  aft: "linear-gradient(180deg, #60a5fa 0%, #a5d8fb 45%, #fde68a 100%)",
};
const GRASS: Record<Tm, [string, string, string]> = { dawn: ["#9cc97a", "#7fb95e", "#68a24c"], morning: ["#9ad46e", "#7cc45a", "#5fae48"], noon: ["#9ad46e", "#7cc45a", "#5fae48"], aft: ["#b5cf6a", "#92bd55", "#76a645"] };
export const Sun: React.FC<{ x?: number; y?: number; r?: number; c?: string }> = ({ x = 1640, y = 150, r = 80, c = "#fde047" }) => { const f = useCurrentFrame(); return <>
  <div style={{ position: "absolute", left: x - r * 3, top: y - r * 3, width: r * 6, height: r * 6, borderRadius: "50%", background: `radial-gradient(circle, rgba(254,249,195,0.9) 0%, rgba(254,240,138,${0.35 + Math.sin(f / 25) * 0.05}) 35%, rgba(254,240,138,0) 70%)` }} />
  <div style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: "50%", background: c, border: "7px solid #facc15" }} />
</>; };
const Clouds: React.FC<{ speed?: number }> = ({ speed = 1 }) => { const f = useCurrentFrame(); return <>
  <Puff x={(300 + f * 0.8 * speed) % 2300 - 200} y={120} s={0.7} /><Puff x={(1200 + f * 0.6 * speed) % 2300 - 200} y={210} s={0.5} />
</>; };
/** The river behind everything (y0..y1), with moving sparkles. */
const River: React.FC<{ y0?: number; y1?: number; f: number }> = ({ y0 = 560, y1 = 640, f }) => <g>
  <path d={`M-50 ${y0} Q960 ${y0 - 14} 1970 ${y0} V${y1} Q960 ${y1 + 10} -50 ${y1} Z`} fill="#38bdf8" />
  <path d={`M-50 ${y0} Q960 ${y0 - 14} 1970 ${y0} V${y0 + 12} Q960 ${y0 - 2} -50 ${y0 + 12} Z`} fill="#7dd3fc" />
  {Array.from({ length: 14 }, (_, i) => { const xx = ((i * 157 + f * 2.2) % 2100) - 90, yy = y0 + 20 + (i % 3) * ((y1 - y0 - 30) / 3); return <path key={i} d={`M${xx} ${yy} q20 -8 40 0`} stroke="white" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} />; })}
</g>;

/* ============================== props (also used in e31) ============================== */
/** The log (3/4 view from a little above): a long round log lying on two low sawhorses. The right half is sawn down the middle
 *  from the top, so a crack runs along the top surface. cut 0..1 = how far the saw has gone; open 0..1 = crack held open;
 *  wedge = the wedge standing in the crack (1 = in, 0 = gone); wy = wedge lifted up (px, it pops out); tail = Bandu's tail tip
 *  in the crack (0 = none, 1 = in). (x, y) = left end on the ground line, s = scale. */
export const LOG = { x0: 880, x1: 1600, top: 600, edge: 640, bot: 760, mid: 1240, wx: 1520 };
export const LogG: React.FC<{ cut?: number; open?: number; wedge?: number; wy?: number; wrot?: number; f: number; glow?: number; shake?: number }> = ({ cut = 1, open = 1, wedge = 1, wy = 0, wrot = 0, f, glow = 0, shake = 0 }) => {
  const { x0, x1, top, edge, bot, mid, wx } = LOG; const cy = (top + edge) / 2; const cx0 = mix(x1, mid, cut); const gap = 3 + open * 16; const jx = Math.sin(f * 2.4) * 5 * shake;
  return <g transform={`translate(${jx} 0)`}>
    {/* sawhorses */}
    {[x0 + 150, x1 - 170].map((sx) => <g key={sx}><path d={`M${sx - 70} 800 L${sx - 30} ${bot - 6} M${sx + 70} 800 L${sx + 30} ${bot - 6}`} stroke="#92400e" strokeWidth={16} strokeLinecap="round" /><rect x={sx - 90} y={bot - 14} width={180} height={22} rx={6} fill="#b45309" stroke="#78350f" strokeWidth={4} /></g>)}
    <ellipse cx={(x0 + x1) / 2} cy={804} rx={420} ry={16} fill="rgba(30,41,59,0.16)" />
    {/* front face */}
    <path d={`M${x0} ${cy} L${x1} ${cy} L${x1} ${bot - 30} Q${x1} ${bot} ${x1 - 30} ${bot} L${x0 + 30} ${bot} Q${x0} ${bot} ${x0} ${bot - 30} Z`} fill="#a0673c" stroke="#5b3a1e" strokeWidth={6} strokeLinejoin="round" />
    {[0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={`M${x0 + 60 + k * 110} ${edge + 20 + (k % 2) * 30} q50 ${k % 2 ? -10 : 10} 100 0`} stroke="#7c4a24" strokeWidth={5} fill="none" strokeLinecap="round" />)}
    {/* top surface */}
    <path d={`M${x0 + 20} ${top} L${x1 - 4} ${top} Q${x1 + 18} ${cy} ${x1 - 4} ${edge} L${x0 + 20} ${edge} Q${x0 - 4} ${cy} ${x0 + 20} ${top} Z`} fill="#d9a066" stroke="#5b3a1e" strokeWidth={5} />
    {/* the crack (sawn part): a dark tapered gap along the middle of the top */}
    {cut > 0 && <path d={`M${cx0} ${cy} L${x1 + 4} ${cy - gap / 2} L${x1 + 4} ${cy + gap / 2} Z`} fill="#3b2414" />}
    {cut > 0 && <path d={`M${cx0} ${cy} L${x1 + 4} ${cy}`} stroke="#3b2414" strokeWidth={3} />}
    {/* right end: tree rings, with the crack */}
    <ellipse cx={x1} cy={(top + bot) / 2 + 10} rx={38} ry={(bot - top) / 2 - 6} fill="#f2c98d" stroke="#5b3a1e" strokeWidth={5} />
    {[0.66, 0.4, 0.16].map((k) => <ellipse key={k} cx={x1} cy={(top + bot) / 2 + 10} rx={38 * k} ry={((bot - top) / 2 - 6) * k} fill="none" stroke="#c08a52" strokeWidth={3} />)}
    {cut > 0.95 && <path d={`M${x1 - gap / 2} ${top + 6} L${x1} ${(top + bot) / 2 + 10} L${x1 + gap / 2} ${top + 6} Z`} fill="#3b2414" />}
    {glow > 0 && <path d={`M${cx0} ${cy} L${x1} ${cy}`} stroke="#fde047" strokeWidth={14} opacity={glow * (0.6 + Math.sin(f / 5) * 0.3)} strokeLinecap="round" />}
    {wedge > 0 && <Wedge x={wx} y={cy + 4 - wy} rot={wrot} o={wedge} />}
  </g>;
};
/** The little wooden wedge: tip down at (x, y), thick end up. */
export const Wedge: React.FC<{ x: number; y: number; s?: number; rot?: number; o?: number }> = ({ x, y, s = 1, rot = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <path d="M-4 0 L-26 -74 Q0 -84 26 -74 L4 0 Z" fill="#fcd9a0" stroke="#78350f" strokeWidth={5} strokeLinejoin="round" />
    <path d="M-26 -74 Q0 -84 26 -74 Q0 -66 -26 -74 Z" fill="#f59e0b" stroke="#78350f" strokeWidth={3} />
    <path d="M-10 -56 L-4 -20 M8 -60 L4 -30" stroke="#d6a35c" strokeWidth={3} strokeLinecap="round" />
  </g>
);
/** The log with its sawhorses (as an svg layer). */
export const Log: React.FC<Omit<React.ComponentProps<typeof LogG>, "f">> = (p) => { const f = useCurrentFrame(); return <SVG><LogG {...p} f={f} /></SVG>; };
/** Just the front face of the log (drawn over a character who sits on it, hiding the legs). */
export const LogFront: React.FC<{ shake?: number }> = ({ shake = 0 }) => { const f = useCurrentFrame(); const { x0, x1, top, edge, bot } = LOG; const jx = Math.sin(f * 2.4) * 5 * shake; return <SVG><g transform={`translate(${jx} 0)`}>
  <path d={`M${x0 + 300} ${edge} L${x1 - 30} ${edge} L${x1 - 30} ${bot} L${x0 + 300} ${bot} Z`} fill="#a0673c" />
  <path d={`M${x0 + 300} ${edge} L${x1 - 30} ${edge}`} stroke="#5b3a1e" strokeWidth={5} />
  {[3, 4, 5].map((k) => <path key={k} d={`M${x0 + 60 + k * 110} ${edge + 20 + (k % 2) * 30} q50 ${k % 2 ? -10 : 10} 100 0`} stroke="#7c4a24" strokeWidth={5} fill="none" strokeLinecap="round" />)}
  <path d={`M${x1 - 30} ${edge} L${x1 - 30} ${bot}`} stroke="#a0673c" strokeWidth={4} />
</g></SVG>; };
/** Bandu sitting on top of the log (legs hidden behind its front face), facing the wedge. */
export const SIT: P = [1402, 652];
/** Bandu's own long tail, from his bottom curling down into the crack (tip at tip). k = 0..1 drawn; pull = stretched. */
export const TailIn: React.FC<{ from?: P; tip?: P; k?: number; pull?: number; color?: string }> = ({ from = [SIT[0] - 6, SIT[1] - 46], tip = [1252, 622], k = 1, pull = 0, color = "#b9773f" }) => {
  const [a, b] = from, [c, d] = tip; const mx = (a + c) / 2 - 10, my = d - 44 - pull * 26;
  const path = `M${a} ${b} C${a - 50} ${b + 6} ${mx + 40} ${my} ${mx} ${my} S${c + 4} ${d - 30} ${c} ${d}`;
  return <SVG><path d={path} fill="none" stroke="#7a4a22" strokeWidth={24} strokeLinecap="round" pathLength={1} strokeDasharray={`${k} 1`} /><path d={path} fill="none" stroke={color} strokeWidth={15} strokeLinecap="round" pathLength={1} strokeDasharray={`${k} 1`} /></SVG>;
};
/** A wooden mallet (handle end at (x, y), head up-left). */
export const Mallet: React.FC<{ x: number; y: number; rot?: number; s?: number }> = ({ x, y, rot = -30, s = 1 }) => <SVG><g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
  <rect x={-7} y={-120} width={14} height={130} rx={6} fill="#d6a35c" stroke="#78350f" strokeWidth={4} />
  <rect x={-42} y={-160} width={84} height={50} rx={12} fill="#b45309" stroke="#78350f" strokeWidth={5} />
  <path d="M-30 -146 H30" stroke="#d97706" strokeWidth={4} />
</g></SVG>;
/** A hand saw (handle at (x, y), blade pointing along rot). */
export const SawG: React.FC<{ x: number; y: number; rot?: number; s?: number }> = ({ x, y, rot = 0, s = 1 }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
  <path d="M0 -24 L230 -14 L230 14 L0 26 Z" fill="#e2e8f0" stroke="#475569" strokeWidth={4} strokeLinejoin="round" />
  <path d={Array.from({ length: 14 }, (_, i) => `${i ? "L" : "M"}${10 + i * 16} ${26 - i * 0.8} l8 8`).join(" ")} stroke="#475569" strokeWidth={3} fill="none" />
  <path d="M-60 -36 Q-70 0 -60 36 L6 32 L6 -32 Z" fill="#dc2626" stroke="#7f1d1d" strokeWidth={4} strokeLinejoin="round" />
  <ellipse cx={-30} cy={0} rx={14} ry={18} fill="#fca5a5" stroke="#7f1d1d" strokeWidth={3} />
</g>;
/** Sawdust puffs. */
const Dust: React.FC<{ x: number; y: number; on?: boolean }> = ({ x, y, on = true }) => { const f = useCurrentFrame(); if (!on) return null; return <SVG>{Array.from({ length: 8 }, (_, i) => { const t = ((f / 22) + i / 8) % 1, dir = i % 2 ? 1 : -1; return <circle key={i} cx={x + dir * (20 + rnd(i) * 70) * t} cy={y - Math.sin(t * Math.PI) * (60 + rnd(i + 2) * 50) + t * 30} r={6 + rnd(i + 5) * 6} fill={i % 3 ? "#fde7b0" : "#f2c98d"} opacity={1 - t} />; })}</SVG>; };

/** The paint pots on the workbench; blob 0..1 = the blue pot wobbles and a blob flies (to bx, by). */
export const PotsG: React.FC<{ x?: number; y?: number; wobble?: number; f: number; s?: number }> = ({ x = 300, y = 620, wobble = 0, f, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[["#ef4444", -110], ["#facc15", 0], [BLUE, 110]].map(([c, dx], i) => { const rot = i === 2 ? Math.sin(f / 2.5) * 8 * wobble : 0; return <g key={i} transform={`translate(${dx} 0) rotate(${rot} 0 0)`}>
      <path d="M-40 -70 L-36 0 Q0 8 36 0 L40 -70 Z" fill="#e2e8f0" stroke="#475569" strokeWidth={4} strokeLinejoin="round" />
      <rect x={-36} y={-50} width={72} height={30} fill={c as string} />
      <ellipse cx={0} cy={-70} rx={40} ry={11} fill={c as string} stroke="#475569" strokeWidth={4} />
      <ellipse cx={-12} cy={-73} rx={12} ry={3} fill="white" opacity={0.6} />
      <path d="M-40 -66 Q0 -110 40 -66" stroke="#475569" strokeWidth={4} fill="none" />
    </g>; })}
  </g>
);
/** The tower of wooden blocks. fall 0..1 = tumbling down (to the scattered heap); stack = rebuilt count (when fall = 1). */
export const BLOCKS_X = 740;
const BC = ["#ef4444", "#3b82f6", "#facc15", "#22c55e", "#a855f7", "#f97316", "#ec4899"];
export const BlocksG: React.FC<{ x?: number; fall?: number; f: number; pulled?: number }> = ({ x = BLOCKS_X, fall = 0, f, pulled = 0 }) => {
  const n = 7, sz = 62;
  return <g>{Array.from({ length: n }, (_, i) => {
    const sx = x, sy = GY - sz / 2 - i * sz; const k = clamp01(fall * 1.3 - i * 0.04);
    const ex = x - 200 + rnd(i + 2) * 420, ey = GY - sz / 2 + (i % 3 === 2 ? -sz * 0.9 : 0), er = (rnd(i + 9) - 0.5) * 120;
    const arc = Math.sin(k * Math.PI) * -60;
    const bx = i === 0 ? mix(sx, sx + 90, pulled) : mix(sx, ex, k), by = mix(sy, ey, k * k) + (i === 0 ? 0 : arc) + (i > 0 && fall === 0 ? 0 : 0), r = mix(0, er, k);
    return <g key={i} transform={`translate(${i === 0 && fall > 0 ? mix(sx + 90 * pulled, ex, k) : bx} ${by}) rotate(${r + (fall === 0 ? Math.sin(f / 10 + i) * 0.6 : 0)})`}>
      <rect x={-sz / 2} y={-sz / 2} width={sz} height={sz} rx={8} fill={BC[i % 7]} stroke="#1e293b" strokeWidth={4} />
      <rect x={-sz / 2 + 8} y={-sz / 2 + 8} width={sz - 16} height={sz - 16} rx={5} fill="none" stroke="white" strokeWidth={3} opacity={0.6} />
    </g>; })}</g>;
};

/** The seesaw (plank colour col). ang = tilt in degrees (+ = right end down). (x, y) = pivot base on the ground. */
export const SeesawG: React.FC<{ x?: number; y?: number; ang?: number; col?: string; len?: number }> = ({ x = 960, y = GY, ang = 0, col = BLUE, len = 1000 }) => (
  <g>
    <path d={`M${x - 70} ${y} L${x} ${y - 120} L${x + 70} ${y} Z`} fill="#facc15" stroke="#a16207" strokeWidth={6} strokeLinejoin="round" />
    <g transform={`translate(${x} ${y - 120}) rotate(${ang})`}>
      <rect x={-len / 2} y={-14} width={len} height={30} rx={14} fill={col} stroke="#1e3a8a" strokeWidth={6} />
      {[-1, 1].map((sd) => <g key={sd}><rect x={sd * (len / 2 - 70) - 44} y={-54} width={88} height={44} rx={12} fill="#f97316" stroke="#9a3412" strokeWidth={5} /><path d={`M${sd * (len / 2 - 140)} -14 V-110 H${sd * (len / 2 - 120)}`} stroke="#64748b" strokeWidth={10} fill="none" strokeLinecap="round" /></g>)}
    </g>
    <circle cx={x} cy={y - 120} r={16} fill="#a16207" stroke="#713f12" strokeWidth={4} />
  </g>
);
/** Where a rider sits on the seesaw (sd = -1 left end, 1 right end). */
export const seatOf = (sd: number, ang: number, x = 960, y = GY, len = 1000): P => { const r = (ang * Math.PI) / 180, d = sd * (len / 2 - 70); return [x + d * Math.cos(r), y - 120 + d * Math.sin(r) - 30]; };
/** The seat fronts (drawn over the riders' legs). */
const SeatFronts: React.FC<{ ang: number; x?: number; y?: number; len?: number }> = ({ ang, x = 960, y = GY, len = 1000 }) => <SVG><g transform={`translate(${x} ${y - 120}) rotate(${ang})`}>{[-1, 1].map((sd) => <rect key={sd} x={sd * (len / 2 - 70) - 50} y={-40} width={100} height={46} rx={12} fill="#f97316" stroke="#9a3412" strokeWidth={5} />)}</g></SVG>;
/** Two friends riding the seesaw. */
export const Ride: React.FC<{ ang: number; l?: Who & { id?: string }; r?: Who & { id?: string }; x?: number; y?: number; len?: number }> = ({ ang, l = {}, r = {}, x = 960, y = GY, len = 1000 }) => {
  const [lx, ly] = seatOf(-1, ang, x, y, len), [rx, ry] = seatOf(1, ang, x, y, len);
  return <><SVG><SeesawG x={x} y={y} ang={ang} len={len} /></SVG>
    <Character id={l.id ?? "pip"} size={0.42} mood="excited" pose="hold" look={[1, -0.1]} {...l} x={lx} y={ly + 40} />
    <Character id={r.id ?? "bandu"} size={0.44} mood="excited" pose="hold" face="left" look={[-1, -0.1]} paint={BLUE} {...r} x={rx} y={ry + 40} />
    <SeatFronts ang={ang} x={x} y={y} len={len} /></>;
};

/* ============================== places ============================== */
/** Uncle Thoku's woodshop by the river: the shed (left) with its shelf, tools and workbench with paint pots, the tower of
 *  blocks, the log on sawhorses (right), the river behind, a big tree on the far right. */
export type ShopP = { t?: Tm; cut?: number; open?: number; wedge?: number; wy?: number; wrot?: number; logGlow?: number; logShake?: number; sawUp?: boolean; wobble?: number; fall?: number; pulled?: number; blocks?: boolean; potGlow?: number; children?: React.ReactNode; front?: React.ReactNode; vine?: number };
export const Shop: React.FC<ShopP> = ({ t = "morning", cut = 1, open = 1, wedge = 1, wy = 0, wrot = 0, logGlow = 0, logShake = 0, sawUp = false, wobble = 0, fall = 0, pulled = 0, blocks = true, potGlow = 0, children, front, vine = 0 }) => {
  const f = useCurrentFrame(); const g = GRASS[t];
  return <AbsoluteFill>
    <div style={{ ...FULL, background: SKY[t] }} />
    <Sun x={1180} y={140} r={64} /><Clouds />
    <svg width={W} height={H} style={FULL}>
      <path d="M-50 540 Q400 450 900 520 Q1400 450 1970 530 V600 H-50 Z" fill={g[0]} />
      {Array.from({ length: 9 }, (_, i) => { const tx = 700 + i * 150, ty = 548; return <g key={i}><rect x={tx - 6} y={ty - 40} width={12} height={40} fill="#7c4a24" /><circle cx={tx} cy={ty - 62} r={36 + (i % 3) * 8} fill={["#4d9a4a", "#3f8a42", "#5aa555"][i % 3]} stroke="#2f6b33" strokeWidth={3} /></g>; })}
      <River f={f} />
      <path d="M-50 640 Q960 610 1970 640 V1080 H-50 Z" fill={g[1]} />
      <ellipse cx={1240} cy={800} rx={620} ry={60} fill="#e9cf9e" opacity={0.8} />
      {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={900 + rnd(i) * 700} cy={780 + rnd(i + 4) * 40} r={4 + rnd(i + 7) * 5} fill="#fde7b0" />)}
      {/* the big tree (far right) */}
      <path d="M1840 800 Q1830 500 1860 250 L1930 250 Q1960 500 1950 800 Z" fill="#7c4a24" stroke="#4a2c14" strokeWidth={6} />
      <path d="M1860 330 Q1760 300 1680 320" stroke="#7c4a24" strokeWidth={26} fill="none" strokeLinecap="round" />
      {[[1880, 150, 170], [1720, 230, 120], [1960, 280, 130]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy + Math.sin(f / 18 + i) * 3} r={r} fill={["#4ade80", "#22c55e", "#16a34a"][i]} stroke="#15803d" strokeWidth={5} />)}
      {vine > 0 && <path d={`M1700 320 Q${1700 - 10} ${320 + vine * 200} 1700 ${320 + vine * 320}`} stroke="#15803d" strokeWidth={8} fill="none" />}
      {/* the shed */}
      <rect x={60} y={300} width={560} height={500} fill="#d6a46b" stroke="#78350f" strokeWidth={6} />
      <rect x={110} y={350} width={460} height={450} fill="#8a5a32" />
      {[180, 260, 340, 420, 500].map((px) => <path key={px} d={`M${px} 350 V800`} stroke="#7a4e2a" strokeWidth={4} />)}
      <path d="M20 316 L340 160 L660 316 Z" fill="#b45309" stroke="#78350f" strokeWidth={7} strokeLinejoin="round" />
      <path d="M90 282 L590 282 M160 246 L520 246 M230 212 L450 212" stroke="#92400e" strokeWidth={5} />
      <rect x={210} y={170} width={260} height={64} rx={12} fill="#fde68a" stroke="#78350f" strokeWidth={5} transform="rotate(-2 340 202)" />
      <text x={340} y={216} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={42} fill="#78350f" transform="rotate(-2 340 202)">WOODSHOP</text>
      {/* the high shelf with jars (and the saw when it's put away) */}
      <rect x={130} y={420} width={420} height={18} rx={4} fill="#b45309" stroke="#78350f" strokeWidth={4} />
      {[170, 225, 470, 520].map((jx, i) => <g key={jx}><rect x={jx - 18} y={378} width={36} height={42} rx={6} fill={["#bae6fd", "#fde68a", "#fecaca", "#bbf7d0"][i]} stroke="#475569" strokeWidth={3} /><rect x={jx - 20} y={372} width={40} height={10} rx={3} fill="#64748b" /></g>)}
      {sawUp && <SawG x={300} y={402} rot={0} s={0.62} />}
      {/* pegboard tools */}
      <path d="M380 470 V560" stroke="#d6a35c" strokeWidth={12} strokeLinecap="round" /><rect x={352} y={460} width={56} height={34} rx={8} fill="#b45309" stroke="#78350f" strokeWidth={4} />
      <rect x={430} y={470} width={22} height={110} rx={4} fill="#fde047" stroke="#a16207" strokeWidth={3} />{[490, 510, 530, 550, 570].map((ry) => <path key={ry} d={`M430 ${ry - 10} h8`} stroke="#a16207" strokeWidth={3} />)}
      {/* workbench */}
      <rect x={120} y={620} width={450} height={30} rx={6} fill="#c2783a" stroke="#78350f" strokeWidth={5} />
      <path d="M150 650 V800 M540 650 V800" stroke="#92400e" strokeWidth={18} />
      <path d="M150 740 H540" stroke="#92400e" strokeWidth={10} />
      {potGlow > 0 && <ellipse cx={300} cy={580} rx={220} ry={80} fill="#fef08a" opacity={potGlow * (0.4 + Math.sin(f / 6) * 0.15)} />}
      <PotsG x={300} y={620} wobble={wobble} f={f} />
      {blocks && <BlocksG fall={fall} pulled={pulled} f={f} />}
      <LogG cut={cut} open={open} wedge={wedge} wy={wy} wrot={wrot} glow={logGlow} shake={logShake} f={f} />
    </svg>
    {children}
    {front}
  </AbsoluteFill>;
};

/** The riverside path from the woodshop (far left) to Uncle Thoku's lodge (right): a round house of sticks by the water. */
export const LODGE_X = 1560;
export const PathWay: React.FC<{ t?: Tm; scroll?: number; sunX?: number; sunY?: number; lodge?: boolean; children?: React.ReactNode }> = ({ t = "noon", scroll = 0, sunX = 400, sunY = 150, lodge = true, children }) => {
  const f = useCurrentFrame(); const g = GRASS[t]; const off = -scroll;
  return <AbsoluteFill>
    <div style={{ ...FULL, background: SKY[t] }} />
    <Sun x={sunX} y={sunY} r={t === "dawn" ? 90 : 70} c={t === "dawn" ? "#fdba74" : "#fde047"} /><Clouds speed={0.6} />
    <svg width={W} height={H} style={FULL}>
      <path d="M-50 560 Q500 380 960 470 Q1400 400 1970 540 V640 H-50 Z" fill={g[0]} />
      {[[300, 470, "#f9a8d4"], [520, 430, "#fde68a"], [760, 450, "#93c5fd"]].map(([hx, hy, hc], i) => <g key={i} transform={`translate(${(hx as number) + off * 0.1} ${hy})`}><rect x={-22} y={-24} width={44} height={24} fill="#fef3c7" stroke="#a16207" strokeWidth={2} /><path d="M-28 -22 L0 -42 L28 -22 Z" fill={hc as string} stroke="#a16207" strokeWidth={2} /></g>)}
      <River y0={580} y1={660} f={f} />
      <path d="M-50 660 Q960 630 1970 665 V1080 H-50 Z" fill={g[1]} />
      <path d="M-50 830 Q600 780 1300 805 Q1700 815 1970 790 L1970 860 Q1700 875 1300 865 Q600 850 -50 905 Z" fill="#e9cf9e" />
      {Array.from({ length: 10 }, (_, i) => { const gx = ((i * 230 + off) % 2300 + 2300) % 2300 - 150; return <g key={i}><path d={`M${gx} 950 V915`} stroke="#15803d" strokeWidth={4} /><circle cx={gx} cy={910} r={10} fill={["#f9a8d4", "#fde047", "#c4b5fd", "#ffffff"][i % 4]} stroke="#9d174d" strokeWidth={2} /></g>; })}
      {lodge && <g transform={`translate(${LODGE_X + off * 0.5} 790)`}>
        <path d="M-230 0 Q-220 -300 0 -320 Q220 -300 230 0 Z" fill="#a0673c" stroke="#5b3a1e" strokeWidth={7} />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-200 + i * 36} ${-30 - (i % 3) * 70} l${60 + (i % 2) * 20} ${-30 + (i % 3) * 14}`} stroke="#5b3a1e" strokeWidth={8} strokeLinecap="round" />)}
        <path d="M-60 0 V-110 Q0 -170 60 -110 V0 Z" fill="#4a2c14" stroke="#3b2414" strokeWidth={5} />
        <circle cx={130} cy={-170} r={30} fill="#fef08a" stroke="#5b3a1e" strokeWidth={5} />
        <path d="M80 -260 l20 -60 h30 l10 50" fill="#78716c" stroke="#44403c" strokeWidth={4} />
      </g>}
    </svg>
    {children}
  </AbsoluteFill>;
};

/** The playground on a sunny afternoon: slide (left), swings (right), the new blue seesaw in the middle (riders in children). */
export const Playground: React.FC<{ children?: React.ReactNode; sparkle?: number }> = ({ children, sparkle = 0 }) => {
  const f = useCurrentFrame(); const g = GRASS.aft;
  return <AbsoluteFill>
    <div style={{ ...FULL, background: SKY.aft }} />
    <Sun x={1500} y={190} r={70} /><Clouds speed={0.5} />
    <svg width={W} height={H} style={FULL}>
      <path d="M-50 560 Q500 470 1000 520 Q1450 470 1970 560 V700 H-50 Z" fill={g[0]} />
      <path d="M-50 650 Q960 600 1970 650 V1080 H-50 Z" fill={g[1]} />
      {/* slide */}
      <g transform="translate(170 800)"><path d="M0 0 V-330 M80 0 V-330" stroke="#ef4444" strokeWidth={14} />{[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M0 ${-60 - k * 60} H80`} stroke="#ef4444" strokeWidth={10} />)}<path d="M80 -330 Q200 -300 260 -80 Q280 0 340 0" stroke="#facc15" strokeWidth={34} fill="none" strokeLinecap="round" /><path d="M80 -330 Q200 -300 260 -80 Q280 0 340 0" stroke="#fde68a" strokeWidth={14} fill="none" strokeLinecap="round" /></g>
      {/* swings */}
      <g transform="translate(1680 800)"><path d="M-150 0 L-110 -380 L110 -380 L150 0" stroke="#22c55e" strokeWidth={16} fill="none" strokeLinejoin="round" />{[-50, 50].map((sx, i) => { const a = Math.sin(f / 22 + i * 2) * 10; return <g key={sx} transform={`rotate(${a} ${sx} -380)`}><path d={`M${sx - 22} -380 V-120 M${sx + 22} -380 V-120`} stroke="#475569" strokeWidth={4} /><rect x={sx - 32} y={-124} width={64} height={14} rx={5} fill="#a855f7" stroke="#6b21a8" strokeWidth={3} /></g>; })}</g>
      {Array.from({ length: 12 }, (_, i) => { const fx = 120 + rnd(i + 3) * 1700, fy = 870 + rnd(i + 8) * 60; return <g key={i}><path d={`M${fx} ${fy} V${fy - 26}`} stroke="#15803d" strokeWidth={4} /><circle cx={fx} cy={fy - 30} r={9} fill={["#f9a8d4", "#fde047", "#c4b5fd", "#ffffff"][i % 4]} stroke="#9d174d" strokeWidth={2} /></g>; })}
    </svg>
    {children}
    {sparkle > 0 && <Sparkles x={960} y={560} at={0} spread={420} count={12} color="#fde047" />}
  </AbsoluteFill>;
};

/* ============================== shot helpers ============================== */
/** Sound word that bursts with a shake. */
export const Bang: React.FC<{ at: number; x: number; y: number; size?: number; rot?: number; color?: string; children: React.ReactNode }> = ({ at, x, y, size = 140, rot = -4, color = "#fde047", children }) => (
  <Pop at={at}><Shake at={at} amount={14}><T x={x} y={y} size={size} color={color} stroke rotate={rot}>{children}</T></Shake></Pop>
);
/** Woodshop two-shot: Bandu (left, x 1080) and Uncle Thoku (right, x 1730) in front of the log. */
export const Two: React.FC<{ b?: Who | false; t?: Who | false; shop?: ShopP; children?: React.ReactNode }> = ({ b = {}, t = {}, shop = {}, children }) => (
  <Shop {...shop}>
    {b && <Bandu x={1080} look={[1, -0.1]} {...b} />}
    {t && <Thoku look={[-1, 0]} {...t} />}
    {children}
  </Shop>
);
/** Bandu sitting on the log (legs hidden), his tail in the crack. */
export const OnLog: React.FC<{ b?: Who; shop?: ShopP; tail?: boolean; tip?: P; pull?: number; extra?: React.ReactNode; children?: React.ReactNode }> = ({ b = {}, shop = {}, tail = true, tip, pull = 0, extra, children }) => (
  <Shop {...shop} front={<>{extra}</>}>
    {tail && <TailIn tip={tip} pull={pull} />}
    <Bandu x={SIT[0]} y={SIT[1]} size={0.5} noTail={tail} paint={BLUE} look={[1, 0.3]} {...b} />
    <LogFront shake={shop.logShake} />
    {children}
  </Shop>
);
/** Uncle Thoku holding the mallet in his right hand (facing left, at the log's right end). */
export const ThokuMallet: React.FC<Who & { tap?: number[] }> = ({ tap = [], ...p }) => { const f = useCurrentFrame(); const x = p.x ?? 1720, s = p.size ?? 0.6; const hit = tap.reduce((a, t) => a + (f >= t - 8 && f < t + 4 ? (f < t ? (f - t + 8) / 8 : 1 - (f - t) / 4) : 0), 0);
  const ang = 150 - hit * 40; const [hx, hy] = handOf(x, GY, s, ang, "left");
  return <><Thoku {...p} arms={[16, ang]} /><Mallet x={hx} y={hy} rot={-60 + hit * 50} s={0.8} /></>; };

/* ============================== scenes ============================== */
// 0  Bobo: "Little explorers, would YOU touch something that isn't yours, if nobody was looking?"  (the big moment at once: Bandu on the log, hand on the wedge; at "looking" he peeks left and right... POP!)
const S0 = () => { const { at, sec, frame, dur } = useLine(); const pop = at("looking", 1, "e") + 4; const wig = frame >= at("touch") && frame < pop ? Math.sin(frame / 2.5) * 10 : 0; const popped = frame >= pop; const wy = popped ? tw(frame, 0, 260, pop, 16) : 0; return <>
  <OnLog shop={{ open: popped ? 1 - ease(frame, pop, 5) : 1, wedge: popped ? 1 - ease(frame, pop + 10, 8) : 1, wy, wrot: popped ? (frame - pop) * 14 : wig, logShake: frame >= pop && frame < pop + 18 ? 0.8 : 0 }}
    b={{ arms: [16, popped ? 150 : 51], mood: popped ? "surprised" : frame >= at("nobody") ? "thinking" : "excited", look: frame >= at("nobody") && !popped ? [Math.sin(frame / 9) > 0 ? -1 : 1, 0] : [1, 0.3], at: sec(0.05), jump: popped ? pop : undefined }} />
  <Character id="bobo" x={300} y={GY} size={0.5} mood="thinking" pose="point" look={[1, -0.2]} at={sec(0.05)} />
  <Pop at={sec(0.05)}><T x={1000} y={130} size={84} bg="#7c3aed" rotate={-2}>Would YOU touch it?</T></Pop>
  <Pop at={at("nobody")}><Icon name="eye" x={960} y={330} size={130} color="#64748b" /></Pop>
  <Pop at={at("nobody")}><T x={960} y={450} size={64} bg="#475569" rotate={2}>Nobody looking...</T></Pop>
  <Bang at={pop} x={1500} y={250} size={150}>POP!</Bang>
  {frame > dur - 2 && null}
</>; };

// 1  greeting
const S1 = () => { const { at, sec, frame } = useLine(); return <>
  <Shop />
  <TitleSign x={1250} y={300} at={sec(0.05)} />
  <Character id="bobo" x={620} y={GY} size={0.8} mood="excited" pose={frame >= at("ready") ? "cheer" : "wave"} look={[0.3, 0.2]} at={sec(0.05)} jump={at("begin")} />
  <T x={1250} y={640} size={66} bg="#2563eb" rotate={2} at={at("explorers")}>Hello, little explorers!</T>
  <Sparkles x={620} y={300} at={at("begin")} spread={300} count={10} color="#fef08a" />
</>; };

// 2  Bobo: "Today's story is a Panchatantra tale, about a curious monkey and a little wooden wedge!"
const S2 = () => { const { at, frame } = useLine(); return <>
  <Shop />
  <Character id="bobo" x={380} y={GY} size={0.78} mood="excited" pose="point" look={[1, -0.2]} />
  <Pop at={at("panchatantra")}><T x={1100} y={120} size={88} bg="#b45309" rotate={-3}>A Panchatantra tale</T></Pop>
  <Bandu x={900} size={0.6} at={at("monkey")} mood="happy" pose="wave" look={[1, 0]} />
  <Pop at={at("monkey")}><T x={900} y={290} size={70} bg="#c2410c" rotate={-2}>a curious monkey</T></Pop>
  {frame >= at("wedge") && <SVG><g transform={`rotate(${Math.sin(frame / 8) * 8} 1500 420)`}><Wedge x={1500} y={560} s={2.2} /></g></SVG>}
  <Pop at={at("wedge")}><T x={1500} y={250} size={70} color="#fde68a" stroke rotate={2}>a wooden wedge!</T></Pop>
</>; };

// 3  "One bright morning, the sun peeked over Hoppleberry Hill."
const S3 = () => { const { at, frame, dur } = useLine(); const p = ease(frame, 0, dur); return <>
  <PathWay t="dawn" sunX={960} sunY={mix(560, 380, p)} lodge={false} />
  <Pop at={at("bright")}><T x={560} y={140} size={84} bg="#ea580c" rotate={-2}>One bright morning...</T></Pop>
  <Pop at={at("peeked")}><T x={1400} y={300} size={84} color="#fde047" stroke rotate={2}>Peek-a-boo, sun!</T></Pop>
  <Sparkles x={960} y={400} at={at("sun")} spread={260} count={8} color="#fef08a" />
</>; };

// 4  "Down by the river, there was a busy little woodshop."
const S4 = () => { const { at, frame, dur } = useLine(); return <>
  <Focus x={340} y={500} to={1.25} tx={760} ty={540} dur={dur}><Shop /></Focus>
  <Pop at={at("river")}><T x={1300} y={130} size={80} bg="#0284c7" rotate={2}>Down by the river...</T></Pop>
  <Pop at={at("woodshop")}><T x={1300} y={280} size={96} color="#fde68a" stroke rotate={-2}>A busy woodshop!</T></Pop>
</>; };

// 5  "Tap, tap, tap! Out came Uncle Thoku the beaver, with his tool belt."
const S5 = () => { const { at, frame } = useLine(); const c0 = at("came"); const p = ease(frame, c0, 50); return <>
  <Shop>{frame >= c0 && <Thoku x={mix(380, 760, p)} face="right" walk={p < 1} mood="happy" look={[1, -0.2]} pose={frame >= at("belt") ? "point" : "idle"} />}</Shop>
  <Bang at={at("tap")} x={300} y={160} size={90} rot={-6}>Tap!</Bang>
  <Bang at={at("tap", 2)} x={470} y={110} size={90} rot={4}>Tap!</Bang>
  <Bang at={at("tap", 3)} x={640} y={160} size={90} rot={-3}>Tap!</Bang>
  <Pop at={at("thoku")}><T x={1300} y={170} size={96} color="#fdba74" stroke rotate={-2}>Uncle Thoku</T></Pop>
  <Pop at={at("beaver")}><T x={1300} y={320} size={70} bg="#92400e" rotate={2}>the beaver</T></Pop>
  <Pop at={at("belt")}><T x={1300} y={450} size={70} bg="#ca8a04" rotate={-2}>Tool belt!</T></Pop>
</>; };

// 6  Thoku: "Good morning, trees! Good morning, river! Time to build!"
const S6 = () => { const { at, frame } = useLine(); return <>
  <Shop><Thoku x={760} face="right" mood="excited" pose={frame >= at("build") ? "cheer" : "wave"} look={frame >= at("river") ? [0.4, -0.1] : [1, -0.6]} jump={at("build")} /></Shop>
  <Pop at={at("trees")}><T x={1600} y={500} size={76} bg="#16a34a" rotate={3}>Hello, trees!</T></Pop>
  <Pop at={at("river")}><T x={1150} y={460} size={76} bg="#0284c7" rotate={-2}>Hello, river!</T></Pop>
  <Pop at={at("build")}><T x={1100} y={160} size={110} color="#fde047" stroke rotate={-3}>Time to build!</T></Pop>
</>; };

// 7  "Uncle Thoku was making something special for the playground."
export const PlayThumb: React.FC<{ ang?: number; riders?: boolean }> = ({ ang = 0, riders = false }) => <Playground>{riders ? <Ride ang={ang} /> : <SVG><SeesawG ang={ang} col="#94a3b8" /></SVG>}</Playground>;
const S7 = () => { const { at, frame } = useLine(); return <>
  <Shop><Thoku x={760} face="right" mood="thinking" pose="think" look={[1, -0.6]} /></Shop>
  <Thought x={1300} y={330} w={560} h={360} at={at("special") - 4} tail={[900, 400]}><Mini w={560} cy={560}><Playground>{frame >= at("playground") && <Icon name="question" x={960} y={560} size={260} color="#a855f7" rotate={Math.sin(frame / 8) * 10} />}</Playground></Mini></Thought>
  <Pop at={at("special")}><T x={560} y={130} size={84} bg="#db2777" rotate={-2}>Something special...</T></Pop>
  <Pop at={at("playground")}><T x={1300} y={590} size={70} bg="#ea580c" rotate={2}>for the playground!</T></Pop>
</>; };

// 8  Thoku: "A brand-new seesaw! The little ones will love it!"
const S8 = () => { const { at, frame } = useLine(); return <>
  <Shop><Thoku x={760} face="right" mood="excited" pose="open" look={[1, -0.5]} /></Shop>
  <Thought x={1300} y={330} w={560} h={360} at={0} tail={[900, 400]}><Mini w={560} cy={560}><PlayThumb riders={frame >= at("love")} ang={Math.sin(frame / 14) * 10} /></Mini></Thought>
  <Pop at={at("seesaw")}><T x={1300} y={600} size={84} color="#93c5fd" stroke rotate={-2}>A new seesaw!</T></Pop>
  {frame >= at("love") && <Hearts x={1300} y={300} at={at("love")} />}
</>; };

// 9  "First, he needed a long, flat board, from a big round log."
const S9 = () => { const { at, frame } = useLine(); return <>
  <Shop cut={0} wedge={0} logGlow={frame >= at("log") ? 1 : 0}><Thoku x={760} face="right" mood="thinking" pose="point" look={[1, 0]} /></Shop>
  {frame >= at("board") && <Pop at={at("board")}><div style={{ position: "absolute", left: 1000, top: 250, width: 560, height: 46, borderRadius: 14, background: "#fcd9a0", border: "6px solid #78350f", transform: `rotate(${Math.sin(frame / 10) * 2}deg)` }} /></Pop>}
  <Pop at={at("board")}><T x={1280} y={170} size={80} bg="#a16207" rotate={-2}>A long, flat board</T></Pop>
  <Pop at={at("log")}><T x={1240} y={430} size={80} color="#fdba74" stroke rotate={2}>from a big log!</T></Pop>
</>; };

// 10  "He sawed the log slowly, halfway down the middle. Zzzt, zzzt!"
const S10 = () => { const { at, frame, dur } = useLine(); const p = ease(frame, at("sawed"), dur - at("sawed") - 10); const saw = Math.sin(frame / 5) * 40; const [hx, hy] = handOf(1720, GY, 0.6, 128, "left"); const cx = mix(LOG.x1 - 10, LOG.mid + 60, p); return <>
  <Shop cut={p} open={0} wedge={0}><Thoku arms={[16, 128]} mood="thinking" look={[-1, 0.4]} /></Shop>
  <SVG><SawG x={mix(hx, cx + 280, 0) + saw * 0.4} y={hy - 4} rot={192} s={0.9} /></SVG>
  <Dust x={LOG.x1 - 20} y={LOG.top + 10} on={frame >= at("sawed")} />
  <Pop at={at("halfway")}><T x={1100} y={340} size={76} bg="#a16207" rotate={-2}>Halfway!</T></Pop>
  <Bang at={at("zzzt")} x={560} y={170} size={110} color="#e2e8f0">Zzzt!</Bang>
  <Bang at={at("zzzt", 2)} x={900} y={130} size={110} color="#e2e8f0" rot={4}>Zzzt!</Bang>
</>; };

// 11  Thoku: "Phew! Now I need to keep this crack open."
const S11 = () => { const { at, frame } = useLine(); return <>
  <Focus x={1500} y={620} to={1.35} tx={1300} ty={560} dur={30}><Shop open={0} wedge={0} logGlow={frame >= at("crack") ? 1 : 0}><Thoku mood="happy" pose={frame < at("now") ? "think" : "point"} look={[-1, 0.4]} /></Shop></Focus>
  <Pop at={at("phew")}><T x={600} y={170} size={110} color="#bae6fd" stroke rotate={-3}>Phew!</T></Pop>
  <Pop at={at("crack")}><T x={640} y={360} size={84} bg="#7c2d12" rotate={2}>Keep it open!</T></Pop>
</>; };

// 12  "He took a little wooden wedge, and tapped it into the crack. Tok!"
const S12 = () => { const { at, frame } = useLine(); const tk = at("tok"); const placed = frame >= at("tapped"); const wy = placed ? tw(frame, 60, 0, tk - 10, 12) : 60; return <>
  <Focus x={1500} y={620} to={1.35} tx={1300} ty={560} dur={1}><Shop open={frame >= tk ? 1 : 0.1} wedge={frame >= at("wedge") ? 1 : 0} wy={placed ? wy : 140} wrot={placed ? 0 : -20}>
    <ThokuMallet tap={[tk]} mood="thinking" look={[-1, 0.4]} /></Shop></Focus>
  <Pop at={at("wedge")}><T x={600} y={170} size={84} bg="#ca8a04" rotate={-2}>A little wedge</T></Pop>
  <Bang at={tk} x={600} y={360} size={140}>TOK!</Bang>
</>; };

// 13  Thoku: "There! The wedge holds the crack open, so the log can't snap shut."
const S13 = () => { const { at, frame } = useLine(); return <>
  <Focus x={1520} y={600} to={1.7} tx={1180} ty={520} dur={30}><Shop><Thoku mood="happy" pose="point" look={[-1, 0.3]} /></Shop></Focus>
  <Pop at={at("wedge")}><T x={540} y={160} size={84} bg="#ca8a04" rotate={-2}>The wedge...</T></Pop>
  <Pop at={at("open")}><T x={540} y={320} size={84} color="#86efac" stroke rotate={2}>holds it OPEN!</T></Pop>
  {frame >= at("shut") && <><Pop at={at("shut")}><T x={560} y={480} size={72} bg="#475569" rotate={-2}>No snapping shut!</T></Pop><Mark kind="check" x={920} y={480} size={120} at={at("shut") + 6} /></>}
</>; };

// 14  "Just then, someone swung down from a tree. Wheee!"
const S14 = () => { const { at, frame } = useLine(); const s0 = at("swung"); const p = ease(frame, s0, 40); const a = mix(-60, 0, p) + (p >= 1 ? Math.sin((frame - s0 - 40) / 8) * 6 : 0); const r = (a * Math.PI) / 180; const bx = 1700 + Math.sin(r) * 360, by = 320 + Math.cos(r) * 360; return <>
  <Two b={false} t={{ mood: frame >= s0 ? "surprised" : "happy", look: frame >= s0 ? [1, -0.6] : [-1, 0.3], x: 1300, face: "right" }} shop={{ vine: 0 }}>
    {frame >= s0 - 10 && <SVG><path d={`M1700 320 L${bx} ${by - 200}`} stroke="#15803d" strokeWidth={8} /></SVG>}
    {frame >= s0 - 10 && <Bandu x={bx} y={by + 120} size={0.48} mood="excited" pose="cheer" look={[-1, 0]} face="left" />}
  </Two>
  <Pop at={at("someone")}><T x={600} y={160} size={84} bg="#475569" rotate={-2}>Someone...</T></Pop>
  <Bang at={at("wheee")} x={700} y={340} size={140} color="#fde047">Wheee!</Bang>
</>; };

// 15  Bandu: "Hi, Uncle Thoku! What's that? Ooh, and what's this?"
const S15 = () => { const { at, frame } = useLine(); const lookAt: P = frame >= at("this") ? [-1, 0.2] : frame >= at("that") ? [1, 0.4] : [1, -0.1]; return <>
  <Two b={{ mood: "excited", pose: frame >= at("that") ? "point" : "wave", look: lookAt, face: frame >= at("this") ? "left" : "right", jump: at("ooh") }} t={{ mood: "happy", look: [-1, 0] }} />
  <Pop at={at("hi")}><T x={1080} y={160} size={84} color="#fdba74" stroke rotate={-3}>"Hi, Uncle Thoku!"</T></Pop>
  {frame >= at("that") && <Icon name="question" x={1400} y={420} size={120} color="#a855f7" at={at("that")} rotate={Math.sin(frame / 7) * 12} />}
  {frame >= at("this") && <Icon name="question" x={420} y={440} size={120} color="#ec4899" at={at("this")} rotate={Math.sin(frame / 7 + 1) * 12} />}
  <Pop at={at("ooh")}><T x={700} y={300} size={80} bg="#c026d3" rotate={2}>Ooh!</T></Pop>
</>; };

// 16  "It was Bandu, the little monkey with the long curly tail."
const S16 = () => { const { at } = useLine(); return <>
  <Focus x={1080} y={560} to={1.5} tx={800} ty={560} dur={30}><Two b={{ mood: "happy", pose: "wave", look: [-0.4, -0.1] }} t={{ mood: "happy", look: [-1, 0] }} /></Focus>
  <Pop at={at("bandu")}><T x={1450} y={170} size={110} color="#fdba74" stroke rotate={-3}>Bandu!</T></Pop>
  <Pop at={at("monkey")}><T x={1450} y={330} size={76} bg="#92400e" rotate={2}>the little monkey</T></Pop>
  <Pop at={at("curly")}><T x={1450} y={470} size={76} bg="#c2410c" rotate={-2}>Curly tail!</T></Pop>
  <Sparkles x={1000} y={620} at={at("curly")} spread={120} count={6} color="#fde047" />
</>; };

// 17  "Bandu loved to look at everything. And touch everything too!"
const S17 = () => { const { at, frame } = useLine(); const t0 = at("touch"); const p = ease(frame, t0 - 20, 30); return <>
  <Shop potGlow={frame >= t0 ? 1 : 0}><Bandu x={mix(900, 640, p)} walk={frame >= t0 - 20 && p < 1} face={frame >= t0 - 20 ? "left" : "right"} mood="excited" pose={frame >= t0 ? "point" : "idle"} look={frame >= t0 - 20 ? [1, 0.2] : [Math.sin(frame / 10), -0.3]} /></Shop>
  <Pop at={at("look")}><Icon name="eye" x={1200} y={300} size={150} color="#3b82f6" /></Pop>
  <Pop at={at("look")}><T x={1200} y={460} size={80} bg="#2563eb" rotate={2}>Look!</T></Pop>
  <Pop at={t0}><T x={1550} y={300} size={110} color="#fde047" stroke rotate={-3}>TOUCH!</T></Pop>
</>; };

// 18  Thoku: "Ha ha! Hello, Bandu! I'm making a seesaw."
const S18 = () => { const { at, frame } = useLine(); return <>
  <Two b={{ mood: "happy", look: [1, -0.1] }} t={{ mood: "excited", pose: frame >= at("seesaw") ? "point" : "open", look: [-1, 0.1], jump: at("ha") }} />
  <Pop at={at("ha")}><T x={1600} y={170} size={100} color="#fde68a" stroke rotate={3}>Ha ha!</T></Pop>
  <Pop at={at("seesaw")}><div style={{ position: "absolute", left: 0, top: 0 }}><Thought x={560} y={280} w={460} h={300} at={0}><Mini w={460} cy={560}><PlayThumb ang={Math.sin(frame / 14) * 10} /></Mini></Thought></div></Pop>
</>; };

// 19  "Then Uncle Thoku's tummy rumbled. Grumble, grumble!"
const S19 = () => { const { at } = useLine(); return <>
  <Focus x={1720} y={560} to={1.5} tx={1300} ty={560} dur={20}><Shake at={at("rumbled")} amount={6} dur={40}><Two b={{ mood: "surprised", look: [1, 0] }} t={{ mood: "surprised", pose: "hold", look: [0, 0.8] }} /></Shake></Focus>
  <Bang at={at("grumble")} x={560} y={200} size={120} color="#fdba74">Grumble!</Bang>
  <Bang at={at("grumble", 2)} x={600} y={380} size={110} color="#fdba74" rot={4}>Grumble!</Bang>
</>; };

// 20  Thoku: "Oh! Lunch time. I'll go home for a bit."
const S20 = () => { const { at, frame } = useLine(); return <>
  <Two b={{ mood: "happy", look: [1, 0] }} t={{ mood: "happy", pose: "think", look: [-0.4, -0.6] }} />
  <Thought x={1300} y={250} w={400} h={260} at={at("lunch") - 4} tail={[1640, 360]}><div style={{ ...FULL, background: "#fff7ed" }} /><Icon name="apple" x={110} y={130} size={140} /><Icon name="carrot" x={230} y={130} size={140} rotate={20} /><Icon name="strawberry" x={320} y={140} size={110} /></Thought>
  <Pop at={at("lunch")}><T x={600} y={170} size={100} color="#fde047" stroke rotate={-3}>Lunch time!</T></Pop>
  <Pop at={at("home")}><T x={600} y={330} size={76} bg="#92400e" rotate={2}>Home for a bit</T></Pop>
</>; };

// 21  "He put his saw up high on the shelf, where it was safe."
const S21 = () => { const { at, frame } = useLine(); const p = ease(frame, at("put"), 40); const up = p >= 1; return <>
  <Shop sawUp={up}><Thoku x={mix(900, 420, Math.min(1, p * 1.2))} face="left" walk={p > 0 && p < 1} pose={p > 0.6 ? "cheer" : "hold"} mood="happy" look={[-0.4, -1]} /></Shop>
  {!up && <SVG><SawG x={mix(1060, 300, p)} y={mix(620, 402, p)} rot={0} s={0.62} /></SVG>}
  <Pop at={at("high")}><T x={1300} y={170} size={100} color="#fde68a" stroke rotate={-2}>Up high!</T></Pop>
  <Pop at={at("safe")}><T x={1300} y={340} size={84} bg="#16a34a" rotate={2}>Safe!</T></Pop>
  <Mark kind="check" x={1580} y={340} size={110} at={at("safe") + 6} />
</>; };

// 22  Thoku: "Bandu, please don't touch anything. If you want to see something, just ask me later!"
const S22 = () => { const { at, frame } = useLine(); return <>
  <Two shop={{ sawUp: true }} b={{ mood: "neutral", look: [1, -0.2] }} t={{ x: 1500, mood: frame >= at("ask") ? "happy" : "neutral", pose: frame >= at("ask") ? "open" : "point", look: [-1, 0] }} />
  <Pop at={at("touch")}><T x={600} y={160} size={92} bg="#dc2626" rotate={-2}>Please don't touch!</T></Pop>
  <Pop at={at("ask")}><T x={640} y={330} size={100} color="#86efac" stroke rotate={2}>Just ASK!</T></Pop>
  {frame >= at("ask") && <Icon name="chat" x={1000} y={340} size={110} color="#22c55e" at={at("ask")} />}
</>; };

// 23  Bandu: "Okay, Uncle Thoku!"
const S23 = () => { const { at } = useLine(); return <>
  <Focus x={1080} y={560} to={1.4} tx={820} ty={560} dur={20}><Two shop={{ sawUp: true }} b={{ mood: "excited", pose: "cheer", look: [1, -0.2], jump: at("okay") }} t={{ x: 1500, mood: "happy", look: [-1, 0] }} /></Focus>
  <Pop at={at("okay")}><T x={1450} y={200} size={120} color="#fde047" stroke rotate={-3}>"Okay!"</T></Pop>
</>; };

// 24  "And off went Uncle Thoku, waddle, waddle, down the path."
const S24 = () => { const { at, frame, dur } = useLine(); const p = ease(frame, 0, dur); return <>
  <PathWay scroll={p * 200}><Thoku x={mix(300, 1250, p)} face="right" walk mood="happy" look={[1, 0]} /></PathWay>
  <Pop at={at("waddle")}><T x={700} y={170} size={100} color="#fdba74" stroke rotate={-3}>Waddle...</T></Pop>
  <Pop at={at("waddle", 2)}><T x={1200} y={300} size={100} color="#fdba74" stroke rotate={3}>...waddle!</T></Pop>
</>; };

// 25  "Now Bandu was all alone in the woodshop."
const S25 = () => { const { at, frame } = useLine(); return <>
  <Shop sawUp><Bandu x={1000} size={0.46} mood="neutral" look={[Math.sin(frame / 14), -0.2]} /></Shop>
  <Pop at={at("alone")}><T x={1000} y={170} size={100} color="#e9d5ff" stroke rotate={-2}>All alone...</T></Pop>
</>; };

// 26  "It was so quiet. Just the river, going swish, swish."
const S26 = () => { const { at } = useLine(); return <>
  <Focus x={1000} y={600} to={1.35} tx={960} ty={560} dur={40}><Shop sawUp><Bandu x={1000} size={0.46} mood="thinking" look={[0, -0.6]} /></Shop></Focus>
  <Pop at={at("quiet")}><T x={560} y={170} size={100} color="#e9d5ff" stroke rotate={-2}>Shhh...</T></Pop>
  <Pop at={at("swish")}><T x={1400} y={330} size={84} color="#bae6fd" stroke rotate={3}>Swish...</T></Pop>
  <Pop at={at("swish", 2)}><T x={1500} y={470} size={84} color="#bae6fd" stroke rotate={-3}>...swish.</T></Pop>
</>; };

// 27  "Bandu looked at the shiny paint pots."
const S27 = () => { const { at } = useLine(); return <>
  <Focus x={340} y={560} to={1.6} tx={700} ty={560} dur={30}><Shop sawUp potGlow={1}><Bandu x={640} size={0.46} face="left" mood="excited" look={[1, 0.4]} /></Shop></Focus>
  <Sparkles x={560} y={430} at={at("shiny")} spread={200} count={8} color="#fef08a" />
  <Pop at={at("paint")}><T x={1400} y={170} size={92} color="#fde68a" stroke rotate={-2}>Shiny paint!</T></Pop>
</>; };

// 28  Bandu: "Just one little touch. Nobody will know."
const S28 = () => { const { at, frame } = useLine(); const nb = at("nobody"); return <>
  <Focus x={340} y={560} to={1.6} tx={700} ty={560} dur={1}><Shop sawUp potGlow={0.6}><Bandu x={640} size={0.46} face="left" mood={frame >= nb ? "thinking" : "excited"} pose={frame >= nb ? "idle" : "point"} look={frame >= nb ? [Math.sin(frame / 8) > 0 ? -1 : 1, 0] : [1, 0.4]} /></Shop></Focus>
  <Pop at={at("one")}><T x={1400} y={170} size={92} bg="#c026d3" rotate={-2}>Just one touch...</T></Pop>
  <Pop at={nb}><T x={1400} y={350} size={80} color="#e2e8f0" stroke rotate={2}>Nobody will know!</T></Pop>
</>; };

// 29  "He poked a pot of blue paint. Wobble, wobble... plop!"
const S29 = () => { const { at, frame } = useLine(); const pl = at("plop"); const flying = frame >= pl; const t = clamp01((frame - pl) / 14); return <>
  <Focus x={340} y={560} to={1.6} tx={700} ty={560} dur={1}><Shop sawUp wobble={frame >= at("poked") && frame < pl ? 1 : 0}><Bandu x={640} size={0.46} face="left" mood={flying ? "surprised" : "excited"} pose={frame >= at("poked") && !flying ? "point" : "idle"} look={flying ? [0, 0.6] : [1, 0.4]} paint={t >= 1 ? BLUE : undefined} /></Shop>
    {flying && t < 1 && <SVG><ellipse cx={mix(410, 640, t)} cy={mix(540, 470, t) - Math.sin(t * Math.PI) * 120} rx={22} ry={18} fill={BLUE} stroke="#1e3a8a" strokeWidth={3} /></SVG>}</Focus>
  <Pop at={at("wobble")}><T x={1400} y={170} size={92} color="#93c5fd" stroke rotate={-3}>Wobble, wobble...</T></Pop>
  <Bang at={pl} x={1400} y={360} size={140} color="#60a5fa">PLOP!</Bang>
</>; };

// 30  "A big blue blob landed right on his nose!"
const S30 = () => { const { at } = useLine(); return <>
  <Focus x={640} y={470} to={2.2} tx={760} ty={560} dur={20}><Shop sawUp><Bandu x={640} size={0.46} face="left" mood="surprised" look={[0, 0.7]} paint={BLUE} /></Shop></Focus>
  <Pop at={at("blob")}><T x={1450} y={200} size={100} color="#93c5fd" stroke rotate={-3}>A blue blob!</T></Pop>
  <Pop at={at("nose")}><T x={1450} y={380} size={84} bg="#2563eb" rotate={2}>On his nose!</T></Pop>
</>; };

// 31  Bandu: "Oops! Hee hee. A blue nose!"
const S31 = () => { const { at, frame } = useLine(); return <>
  <Focus x={640} y={470} to={2.2} tx={760} ty={560} dur={1}><Shop sawUp><Bandu x={640} size={0.46} face="left" mood={frame >= at("hee") ? "excited" : "surprised"} pose={frame >= at("hee") ? "cover" : "idle"} look={[0, 0.7]} paint={BLUE} /></Shop></Focus>
  <Pop at={at("oops")}><T x={1450} y={180} size={100} color="#fde68a" stroke rotate={-3}>"Oops!"</T></Pop>
  <Pop at={at("hee")}><T x={1450} y={340} size={92} bg="#db2777" rotate={2}>Hee hee!</T></Pop>
  <Sparkles x={760} y={500} at={at("nose")} spread={160} count={6} color="#93c5fd" />
</>; };

// 32  "Then he spotted a tall tower of wooden blocks."
const S32 = () => { const { at } = useLine(); return <>
  <Focus x={740} y={500} to={1.3} tx={760} ty={540} dur={30}><Shop sawUp><Bandu x={520} size={0.46} face="right" mood="excited" look={[1, -0.8]} paint={BLUE} /></Shop></Focus>
  <Sparkles x={760} y={330} at={at("tower")} spread={160} count={8} color="#fef08a" />
  <Pop at={at("tall")}><T x={1400} y={170} size={100} color="#fde68a" stroke rotate={-2}>A tall tower!</T></Pop>
</>; };

// 33  Bandu: "Just one more little touch."
const S33 = () => { const { at } = useLine(); return <>
  <Focus x={740} y={500} to={1.3} tx={760} ty={540} dur={1}><Shop sawUp><Bandu x={600} size={0.46} face="right" mood="thinking" pose="point" look={[1, 0.6]} paint={BLUE} /></Shop></Focus>
  <Pop at={at("one")}><T x={1400} y={170} size={92} bg="#c026d3" rotate={-2}>One more touch...</T></Pop>
</>; };

// 34  "He pulled one block from the bottom. Clatter, clatter, CRASH!"
const S34 = () => { const { at, frame } = useLine(); const pu = ease(frame, at("pulled"), 20); const fl = ease(frame, at("clatter"), 40); const cr = at("crash"); return <>
  <Shake at={cr} amount={frame >= cr ? 10 : 0} dur={24}><Focus x={740} y={500} to={1.3} tx={760} ty={540} dur={1}><Shop sawUp pulled={pu} fall={fl}><Bandu x={600} size={0.46} face="right" mood={frame >= at("clatter") ? "surprised" : "thinking"} pose={frame >= at("clatter") ? "cover" : "point"} look={[1, 0.6]} paint={BLUE} jump={at("clatter")} /></Shop></Focus></Shake>
  <Pop at={at("bottom")}><T x={1400} y={150} size={76} bg="#475569" rotate={-2}>From the bottom...</T></Pop>
  <Bang at={at("clatter")} x={1300} y={310} size={96} color="#fdba74">Clatter!</Bang>
  <Bang at={at("clatter", 2)} x={1550} y={440} size={96} color="#fdba74" rot={4}>Clatter!</Bang>
  <Bang at={cr} x={1000} y={170} size={160} color="#fca5a5">CRASH!</Bang>
</>; };

// 35  "Blocks tumbled everywhere. Bandu covered his eyes."
const S35 = () => { const { at, frame } = useLine(); return <>
  <Shop sawUp fall={1}><Bandu x={600} size={0.46} face="right" mood="worried" pose={frame >= at("covered") ? "cover" : "idle"} paint={BLUE} /></Shop>
  <Pop at={at("everywhere")}><T x={1200} y={170} size={92} color="#fdba74" stroke rotate={-2}>Blocks everywhere!</T></Pop>
  <Pop at={at("covered")}><T x={1200} y={330} size={76} bg="#7c3aed" rotate={2}>Eyes covered!</T></Pop>
</>; };

// 36  Bandu: "Uh-oh. That was a big mess."
const S36 = () => { const { at } = useLine(); return <>
  <Focus x={640} y={560} to={1.4} tx={760} ty={560} dur={20}><Shop sawUp fall={1}><Bandu x={600} size={0.46} face="right" mood="worried" look={[0.4, 0.8]} paint={BLUE} /></Shop></Focus>
  <Pop at={at("uh-oh")}><T x={1400} y={180} size={110} color="#fde68a" stroke rotate={-3}>"Uh-oh!"</T></Pop>
  <Pop at={at("mess")}><T x={1400} y={350} size={84} bg="#b45309" rotate={2}>A big mess!</T></Pop>
</>; };

// 37  "He should have stopped. But then he saw the log."
const S37 = () => { const { at, frame } = useLine(); const sw = frame >= at("saw"); return <>
  <Shop sawUp fall={1} logGlow={sw ? 1 : 0}><Bandu x={760} size={0.46} face={sw ? "right" : "left"} mood={sw ? "excited" : "worried"} look={sw ? [1, 0] : [-1, 0.5]} paint={BLUE} /></Shop>
  <Pop at={at("stopped")}><T x={560} y={170} size={84} bg="#dc2626" rotate={-2}>Time to stop?</T></Pop>
  <Pop at={at("but")}><T x={1250} y={200} size={84} color="#fde68a" stroke rotate={2}>But then...</T></Pop>
  <Pop at={at("log")}><T x={1250} y={360} size={92} color="#fdba74" stroke rotate={-2}>THE LOG!</T></Pop>
</>; };

// 38  "The big log, with the little wedge in the middle."
const S38 = () => { const { at, frame } = useLine(); return <>
  <Focus x={LOG.wx} y={600} to={1.9} tx={1100} ty={560} dur={40}><Shop sawUp fall={1} wrot={frame >= at("wedge") ? Math.sin(frame / 6) * 3 : 0} /></Focus>
  <Pop at={at("log")}><T x={520} y={170} size={92} color="#fdba74" stroke rotate={-2}>The big log...</T></Pop>
  <Pop at={at("wedge")}><T x={540} y={340} size={92} bg="#ca8a04" rotate={2}>...and the wedge!</T></Pop>
  {frame >= at("wedge") && <Sparkles x={1100} y={380} at={at("wedge")} spread={130} count={7} color="#fef08a" />}
</>; };

// 39  Bandu: "Ooh! What does this little thing do?"
const S39 = () => { const { at, frame } = useLine(); return <>
  <Shop sawUp fall={1}><Bandu x={1180} size={0.48} face="right" mood="excited" pose="point" look={[1, -0.2]} paint={BLUE} jump={at("ooh")} /></Shop>
  {frame >= at("what") && <Icon name="question" x={LOG.wx} y={360} size={140} color="#a855f7" at={at("what")} rotate={Math.sin(frame / 7) * 12} />}
  <Pop at={at("ooh")}><T x={600} y={170} size={110} color="#fde68a" stroke rotate={-3}>"Ooh!"</T></Pop>
  <Pop at={at("thing")}><T x={620} y={330} size={84} bg="#7c3aed" rotate={2}>What does it do?</T></Pop>
</>; };

// 40  "He climbed up and sat right on top of the log."
const S40 = () => { const { at, frame } = useLine(); const c0 = at("climbed"); const p = ease(frame, c0, 34); const sat = frame >= at("sat"); return <>
  {sat ? <OnLog tail={false} shop={{ sawUp: true, fall: 1 }} b={{ mood: "happy", noTail: false, look: [1, 0.3] }} />
    : <Shop sawUp fall={1}><Bandu x={mix(1180, SIT[0], p)} y={mix(GY, SIT[1] - 40, p) - Math.sin(p * Math.PI) * 80} size={mix(0.48, 0.5, p)} face="right" mood="excited" pose="cheer" paint={BLUE} /></Shop>}
  <Pop at={at("climbed")}><T x={600} y={170} size={92} color="#fde68a" stroke rotate={-2}>Climb, climb!</T></Pop>
  <Pop at={at("top")}><T x={640} y={330} size={84} bg="#92400e" rotate={2}>On top of the log!</T></Pop>
</>; };

// 41  "His long curly tail dangled down, into the crack."
const S41 = () => { const { at, frame } = useLine(); const k = ease(frame, at("dangled"), 40); return <>
  <Focus x={1340} y={600} to={1.6} tx={1100} ty={560} dur={30}><Shop sawUp fall={1}>
    <TailIn k={k} /><Bandu x={SIT[0]} y={SIT[1]} size={0.5} noTail paint={BLUE} mood="happy" look={[1, 0.3]} /><LogFront /></Shop></Focus>
  <Pop at={at("tail")}><T x={520} y={170} size={92} color="#fdba74" stroke rotate={-2}>His curly tail...</T></Pop>
  <Pop at={at("crack")}><T x={540} y={340} size={84} bg="#7c2d12" rotate={2}>...into the crack!</T></Pop>
</>; };

// 42  Bandu: "Uncle Thoku said to ask first. But he isn't here."
const S42 = () => { const { at, frame } = useLine(); return <>
  <OnLog shop={{ sawUp: true, fall: 1 }} b={{ mood: frame >= at("but") ? "thinking" : "neutral", look: frame >= at("isn't") ? [Math.sin(frame / 9) > 0 ? -1 : 1, 0] : [-0.6, -0.6] }} />
  <Thought x={560} y={300} w={460} h={330} at={at("thoku") - 4} tail={[1250, 380]}><Mini w={460} cx={1500} cy={560} s={1.4}><Shop><Thoku x={1500} mood="happy" pose="open" look={[-1, 0]} /></Shop></Mini></Thought>
  <Pop at={at("ask")}><T x={560} y={540} size={76} bg="#16a34a" rotate={-2}>"Ask first."</T></Pop>
  <Pop at={at("here")}><T x={1500} y={170} size={84} color="#e2e8f0" stroke rotate={2}>But he isn't here...</T></Pop>
</>; };

// 43  "Bandu wiggled the wedge. Wiggle, wiggle, wiggle..."
const S43 = () => { const { at, frame } = useLine(); const on = frame >= at("wiggled"); const wig = on ? Math.sin(frame / 2.5) * 10 : 0; return <>
  <Focus x={1460} y={560} to={1.4} tx={1160} ty={560} dur={30}><OnLog shop={{ sawUp: true, fall: 1, wrot: wig }} b={{ mood: "excited", arms: [16, 51], look: [1, 0.4] }} /></Focus>
  <Bang at={at("wiggle")} x={400} y={180} size={96} color="#fde68a">Wiggle,</Bang>
  <Bang at={at("wiggle", 2)} x={560} y={330} size={96} color="#fde68a" rot={3}>wiggle,</Bang>
  <Bang at={at("wiggle", 3)} x={720} y={480} size={96} color="#fde68a" rot={-3}>wiggle...</Bang>
</>; };

// 44  "POP! Out came the wedge! And the log went CLACK!"
const S44 = () => { const { at, frame } = useLine(); const pop = at("pop"); const cl = at("clack"); const wy = tw(frame, 0, 320, pop, 18); return <>
  <Shake at={cl} amount={frame >= cl ? 12 : 0} dur={24}><OnLog shop={{ sawUp: true, fall: 1, wy, wrot: (frame - pop) * 12, open: frame >= cl - 4 ? 0 : 1, wedge: frame < pop + 30 ? 1 : 0, logShake: frame >= cl && frame < cl + 16 ? 1 : 0 }} b={{ mood: "surprised", arms: frame >= pop ? [150, 150] : [16, 51], look: [0.4, -1], jump: cl }} /></Shake>
  <Bang at={pop} x={1500} y={170} size={150} color="#fde047">POP!</Bang>
  <Bang at={cl} x={700} y={260} size={170} color="#fca5a5" rot={3}>CLACK!</Bang>
</>; };

// 45  "The crack snapped shut, right on the tip of Bandu's tail!"
const S45 = () => { const { at, frame } = useLine(); return <>
  <Focus x={1252} y={620} to={2.3} tx={1000} ty={520} dur={30}><OnLog shop={{ sawUp: true, fall: 1, open: 0, wedge: 0 }} b={{ mood: "surprised", look: [-0.6, 0.6] }} /></Focus>
  <Pop at={at("snapped")}><T x={1450} y={170} size={92} color="#fca5a5" stroke rotate={-2}>Snap!</T></Pop>
  <Pop at={at("tail")}><T x={1450} y={330} size={84} bg="#7c2d12" rotate={2}>His tail!</T></Pop>
  {frame >= at("tip") && <SVG><circle cx={1000} cy={540} r={60 + Math.sin(frame / 5) * 6} fill="none" stroke="#fde047" strokeWidth={8} /></SVG>}
</>; };

// 46  "It didn't hurt one bit. But his tail was stuck tight!"
const S46 = () => { const { at, frame } = useLine(); return <>
  <OnLog shop={{ sawUp: true, fall: 1, open: 0, wedge: 0 }} b={{ mood: frame >= at("stuck") ? "worried" : "surprised", look: [-0.6, 0.5] }} />
  <Pop at={at("hurt")}><T x={560} y={170} size={84} bg="#16a34a" rotate={-2}>No ouch!</T></Pop>
  <Mark kind="check" x={860} y={170} size={100} at={at("bit")} />
  <Pop at={at("stuck")}><T x={600} y={340} size={110} color="#fde68a" stroke rotate={2}>STUCK!</T></Pop>
</>; };

// 47  Bandu: "Oh no! My tail! I can't move!"
const S47 = () => { const { at } = useLine(); return <>
  <Focus x={1400} y={500} to={1.5} tx={1100} ty={560} dur={20}><OnLog shop={{ sawUp: true, fall: 1, open: 0, wedge: 0 }} b={{ mood: "worried", pose: "shrug", look: [-0.6, 0.4] }} /></Focus>
  <Pop at={at("oh")}><T x={520} y={170} size={110} color="#fde68a" stroke rotate={-3}>"Oh no!"</T></Pop>
  <Pop at={at("move")}><T x={540} y={340} size={84} bg="#7c3aed" rotate={2}>Can't move!</T></Pop>
</>; };

// 48  "He pulled and pulled. Heave, ho! The log didn't budge."
const S48 = () => { const { at, frame } = useLine(); const pull = frame >= at("pulled") ? 0.5 + Math.sin(frame / 7) * 0.5 : 0; return <>
  <Lean x={SIT[0]} y={SIT[1]} deg={pull * 8}><OnLog pull={pull} shop={{ sawUp: true, fall: 1, open: 0, wedge: 0 }} b={{ mood: "worried", pose: "cheer", look: [1, -0.4] }} /></Lean>
  <Bang at={at("heave")} x={560} y={170} size={110} color="#fde68a">Heave...</Bang>
  <Bang at={at("ho")} x={800} y={320} size={110} color="#fde68a" rot={4}>...HO!</Bang>
  <Pop at={at("budge")}><T x={600} y={480} size={76} bg="#475569" rotate={-2}>Didn't budge!</T></Pop>
</>; };

// 49  Bandu: "Help! Somebody, please help!"
const S49 = () => { const { at, frame } = useLine(); const [mx, my] = mouthOf(SIT[0], SIT[1], 0.5); return <>
  <OnLog shop={{ sawUp: true, fall: 1, open: 0, wedge: 0 }} b={{ mood: "worried", pose: "wave", look: [-1, -0.4] }} />
  {frame >= at("help") && <SVG>{[0, 1, 2].map((k) => { const t = ((frame / 20) + k / 3) % 1; return <path key={k} d={`M${mx - 60 - t * 120} ${my - 60 - t * 50} q-30 60 0 120`} stroke="#fde047" strokeWidth={10 - t * 6} fill="none" opacity={1 - t} strokeLinecap="round" />; })}</SVG>}
  <Pop at={at("help")}><T x={560} y={170} size={120} color="#fde047" stroke rotate={-3}>"HELP!"</T></Pop>
  <Pop at={at("please")}><T x={600} y={340} size={84} bg="#db2777" rotate={2}>Please help!</T></Pop>
</>; };

// 50  "Down the path came Bobo and Pip."
const S50 = () => { const { at, frame, dur } = useLine(); const p = ease(frame, 0, dur); return <>
  <PathWay scroll={-p * 200} lodge={false}><C id="pip" x={mix(1500, 1000, p)} size={0.5} face="left" walk mood="happy" look={[-1, 0]} /><C id="bobo" x={mix(1750, 1250, p)} size={0.56} face="left" walk mood="happy" look={[-1, 0]} /></PathWay>
  <Pop at={at("bobo")}><T x={560} y={170} size={100} color="#93c5fd" stroke rotate={-2}>Bobo...</T></Pop>
  <Pop at={at("pip")}><T x={560} y={330} size={100} color="#f9a8d4" stroke rotate={2}>...and Pip!</T></Pop>
</>; };

// 51  Bobo: "Bandu? What happened?"
const Help: React.FC<{ bo?: Who; pi?: Who; b?: Who; shop?: ShopP; children?: React.ReactNode }> = ({ bo = {}, pi = {}, b = {}, shop = {}, children }) => (
  <OnLog shop={{ sawUp: true, fall: 1, open: 0, wedge: 0, ...shop }} b={{ mood: "worried", look: [-1, 0.2], ...b }}>
    <C id="pip" x={760} size={0.46} look={[1, -0.2]} {...pi} />
    <C id="bobo" x={1010} size={0.5} look={[1, -0.3]} {...bo} />
    {children}
  </OnLog>
);
const S51 = () => { const { at } = useLine(); return <>
  <Help bo={{ mood: "surprised", pose: "open" }} pi={{ mood: "surprised" }} />
  <Pop at={at("bandu")}><T x={900} y={170} size={100} color="#fdba74" stroke rotate={-2}>"Bandu?"</T></Pop>
  <Pop at={at("happened")}><T x={900} y={330} size={84} bg="#2563eb" rotate={2}>What happened?</T></Pop>
</>; };

// 52  Bandu: "I touched the wedge. And now my tail is stuck!"
const S52 = () => { const { at, frame } = useLine(); return <>
  <Help b={{ mood: "sad", pose: frame >= at("tail") ? "point" : "shrug", face: frame >= at("tail") ? "left" : "right", look: [-1, 0.4] }} bo={{ mood: "worried" }} pi={{ mood: "worried" }} />
  <SVG><Wedge x={480} y={420} s={1.3} rot={-20} /></SVG>
  <Pop at={at("touched")}><T x={480} y={180} size={84} bg="#ca8a04" rotate={-2}>Touched the wedge...</T></Pop>
  <Pop at={at("stuck")}><T x={1600} y={200} size={100} color="#fde68a" stroke rotate={3}>Stuck!</T></Pop>
</>; };

// 53  Pip: "Don't worry! We'll pull the log open!"
const S53 = () => { const { at } = useLine(); return <>
  <Help pi={{ mood: "excited", pose: "cheer", jump: at("pull") }} bo={{ mood: "happy" }} b={{ mood: "neutral" }} />
  <Pop at={at("worry")}><T x={760} y={150} size={92} color="#f9a8d4" stroke rotate={-2}>"Don't worry!"</T></Pop>
  <Pop at={at("pull")}><T x={800} y={300} size={84} bg="#db2777" rotate={2}>We'll pull it open!</T></Pop>
</>; };

// 54  "Bobo and Pip pulled, and pushed, and huffed, and puffed."
const S54 = () => { const { at, frame } = useLine(); const sw = Math.sin(frame / 6); return <>
  <Help bo={{ x: 1180, mood: "worried", pose: "cheer", look: [1, 0.4] }} pi={{ x: 1000, mood: "worried", pose: "cheer", look: [1, 0.4] }} shop={{ logShake: 0.15 }}>
    <Lean x={1180} y={GY} deg={sw * 4}><div /></Lean>
  </Help>
  <Pop at={at("pulled")}><T x={460} y={150} size={84} bg="#2563eb" rotate={-2}>Pull!</T></Pop>
  <Pop at={at("pushed")}><T x={700} y={280} size={84} bg="#16a34a" rotate={2}>Push!</T></Pop>
  <Bang at={at("huffed")} x={460} y={430} size={92} color="#bae6fd">Huff!</Bang>
  <Bang at={at("puffed")} x={760} y={520} size={92} color="#bae6fd" rot={4}>Puff!</Bang>
</>; };

// 55  "But the log was much too heavy for little paws."
const S55 = () => { const { at } = useLine(); return <>
  <Help bo={{ x: 1050, mood: "sad", look: [0, 0.6] }} pi={{ x: 820, mood: "sad", look: [0, 0.6] }} />
  <Pop at={at("heavy")}><T x={560} y={170} size={100} color="#e2e8f0" stroke rotate={-2}>Too heavy!</T></Pop>
  <Pop at={at("paws")}><T x={560} y={330} size={76} bg="#64748b" rotate={2}>for little paws</T></Pop>
</>; };

// 56  Bobo: "Let's stop pulling. We need a grown-up!"
const S56 = () => { const { at, frame } = useLine(); return <>
  <Focus x={1010} y={560} to={1.4} tx={900} ty={560} dur={20}><Help bo={{ mood: frame >= at("grown-up") ? "excited" : "thinking", pose: frame >= at("grown-up") ? "point" : "think", look: [-0.4, -0.6] }} pi={{ mood: "neutral", look: [1, -0.3] }} /></Focus>
  {frame >= at("need") && <Icon name="bulb" x={1010} y={150} size={130} color="#facc15" at={at("need")} />}
  <Pop at={at("stop")}><T x={460} y={170} size={84} bg="#dc2626" rotate={-2}>Stop pulling!</T></Pop>
  <Pop at={at("grown-up")}><T x={1500} y={170} size={92} color="#86efac" stroke rotate={2}>Get a grown-up!</T></Pop>
</>; };

// 57  Pip: "I'll stay with you, Bandu. You're not alone."
const S57 = () => { const { at } = useLine(); return <>
  <OnLog shop={{ sawUp: true, fall: 1, open: 0, wedge: 0 }} b={{ mood: "sad", look: [-1, 0.2] }}><C id="pip" x={1180} size={0.46} mood="happy" pose="hold" look={[1, -0.4]} /></OnLog>
  <Hearts x={1300} y={300} at={at("stay")} />
  <Pop at={at("stay")}><T x={560} y={170} size={92} color="#f9a8d4" stroke rotate={-2}>"I'll stay with you."</T></Pop>
  <Pop at={at("alone")}><T x={560} y={330} size={84} bg="#db2777" rotate={2}>Not alone!</T></Pop>
</>; };

// 58  "Bobo ran all the way to Uncle Thoku's house. Run, run, run!"
const S58 = () => { const { at, frame, dur } = useLine(); const p = ease(frame, 0, dur); return <>
  <PathWay scroll={p * 160}><C id="bobo" x={mix(200, 1250, p)} size={0.5} walk mood="excited" look={[1, 0]} /></PathWay>
  <Pop at={at("house")}><T x={1560} y={250} size={76} bg="#92400e" rotate={2}>Uncle Thoku's house</T></Pop>
  <Bang at={at("run")} x={400} y={170} size={96} color="#93c5fd">Run,</Bang>
  <Bang at={at("run", 2)} x={640} y={250} size={96} color="#93c5fd" rot={3}>run,</Bang>
  <Bang at={at("run", 3)} x={880} y={170} size={96} color="#93c5fd" rot={-3}>run!</Bang>
</>; };

// 59  "Bandu felt very, very sorry."
const S59 = () => { const { at } = useLine(); return <>
  <Focus x={1400} y={480} to={1.8} tx={1000} ty={560} dur={30}><OnLog shop={{ sawUp: true, fall: 1, open: 0, wedge: 0 }} b={{ mood: "sad", look: [0, 0.8] }} /></Focus>
  <Pop at={at("sorry")}><T x={1500} y={220} size={110} color="#c7d2fe" stroke rotate={-3}>So sorry...</T></Pop>
</>; };

// 60  "Soon, Uncle Thoku came hurrying back. Waddle, waddle, waddle!"
const S60 = () => { const { at, frame, dur } = useLine(); const p = ease(frame, 0, dur); return <>
  <PathWay scroll={160 - p * 300}><Thoku x={mix(1400, 400, p)} walk mood="worried" look={[-1, 0]} /><C id="bobo" x={mix(1620, 620, p)} size={0.48} face="left" walk mood="worried" look={[-1, 0]} /></PathWay>
  <Pop at={at("hurrying")}><T x={960} y={170} size={92} color="#fdba74" stroke rotate={-2}>Hurry, hurry!</T></Pop>
  <Bang at={at("waddle")} x={500} y={330} size={84} color="#fde68a">Waddle,</Bang>
  <Bang at={at("waddle", 2)} x={900} y={330} size={84} color="#fde68a" rot={3}>waddle,</Bang>
  <Bang at={at("waddle", 3)} x={1300} y={330} size={84} color="#fde68a" rot={-3}>waddle!</Bang>
</>; };

// 61  Thoku: "Stay nice and still, Bandu. I'll fix this."
export const Fix: React.FC<{ t?: Who & { tap?: number[] }; b?: Who; shop?: ShopP; tip?: P; tail?: boolean; children?: React.ReactNode }> = ({ t = {}, b = {}, shop = {}, tip, tail = true, children }) => (
  <OnLog tail={tail} tip={tip} shop={{ sawUp: true, fall: 1, open: 0, wedge: 0, ...shop }} b={{ mood: "worried", look: [1, 0.2], ...b }}
    extra={<ThokuMallet look={[-1, 0.3]} mood="happy" {...t} />}>
    <C id="pip" x={760} size={0.44} look={[1, -0.2]} mood="neutral" />
    <C id="bobo" x={980} size={0.48} look={[1, -0.3]} mood="neutral" />
    {children}
  </OnLog>
);
const S61 = () => { const { at } = useLine(); return <>
  <Fix t={{ mood: "happy", pose: "open" }} />
  <Pop at={at("still")}><T x={600} y={170} size={92} bg="#0284c7" rotate={-2}>Nice and still...</T></Pop>
  <Pop at={at("fix")}><T x={600} y={330} size={92} color="#86efac" stroke rotate={2}>"I'll fix this."</T></Pop>
</>; };

// 62  "He tapped a new wedge gently into the crack. Tok, tok!"
const S62 = () => { const { at, frame } = useLine(); const t1 = at("tok"), t2 = at("tok", 2); const wy = frame < t1 ? 70 : frame < t2 ? 30 : tw(frame, 30, 0, t2, 6); return <>
  <Focus x={1520} y={600} to={1.35} tx={1300} ty={560} dur={30}><Fix t={{ tap: [t1, t2] }} shop={{ wedge: frame >= at("new") ? 1 : 0, wy, open: frame >= t2 ? 0.3 : 0 }} b={{ mood: "neutral" }} /></Focus>
  <Pop at={at("gently")}><T x={560} y={170} size={92} bg="#16a34a" rotate={-2}>Gently...</T></Pop>
  <Bang at={t1} x={500} y={340} size={110}>Tok!</Bang>
  <Bang at={t2} x={760} y={340} size={110} rot={4}>Tok!</Bang>
</>; };

// 63  "Slowly, the crack opened wide. Out slipped Bandu's tail!"
const S63 = () => { const { at, frame } = useLine(); const op = ease(frame, at("opened"), 30); const out = frame >= at("slipped"); const k = out ? 1 - ease(frame, at("slipped"), 20) : 1; return <>
  <Fix t={{ mood: "happy" }} shop={{ wedge: 1, open: op }} tip={[mix(1252, 1330, 1 - k), mix(621, 560, 1 - k)]} b={{ mood: out ? "excited" : "surprised", look: [-0.6, 0.4] }} />
  <Pop at={at("opened")}><T x={760} y={140} size={92} color="#86efac" stroke rotate={-2}>Open wide!</T></Pop>
  <Pop at={at("tail")}><T x={600} y={330} size={84} bg="#c2410c" rotate={2}>Out slipped his tail!</T></Pop>
  {out && <Sparkles x={1300} y={560} at={at("slipped")} spread={150} count={10} color="#fef08a" />}
</>; };

// 64  Bandu: "My tail! It's free! Thank you, Uncle Thoku!"
const S64 = () => { const { at, frame } = useLine(); const j = at("free"); const p = ease(frame, j, 30); return <>
  <Shop sawUp fall={1} front={<ThokuMallet mood="happy" look={[-1, 0]} />}>
    <C id="pip" x={760} size={0.44} look={[1, -0.2]} mood="excited" pose="cheer" />
    <C id="bobo" x={980} size={0.48} look={[1, -0.3]} mood="excited" pose="cheer" />
    {frame < j ? <><TailIn tip={[1330, 560]} /><Bandu x={SIT[0]} y={SIT[1]} size={0.5} noTail paint={BLUE} mood="excited" look={[-0.4, 0.4]} /><LogFront /></>
      : <Bandu x={mix(SIT[0], 1250, p)} y={mix(SIT[1] - 30, GY, p) - Math.sin(p * Math.PI) * 120} size={0.5} paint={BLUE} mood="excited" pose="cheer" face="right" look={[1, -0.2]} />}
  </Shop>
  <Pop at={at("free")}><T x={560} y={170} size={110} color="#fde047" stroke rotate={-3}>FREE!</T></Pop>
  <Pop at={at("thank")}><T x={1300} y={150} size={80} bg="#db2777" rotate={2}>Thank you!</T></Pop>
</>; };

// 65  "Then Bandu looked down at his toes."
export const Talk: React.FC<{ b?: Who; t?: Who; kids?: boolean; children?: React.ReactNode }> = ({ b = {}, t = {}, kids = true, children }) => (
  <Shop sawUp fall={1}>
    {kids && <><C id="pip" x={480} size={0.44} look={[1, -0.1]} mood="happy" /><C id="bobo" x={700} size={0.48} look={[1, -0.2]} mood="happy" /></>}
    <Bandu x={1150} size={0.5} paint={BLUE} look={[1, -0.1]} {...b} />
    <Thoku x={1720} look={[-1, 0]} mood="happy" {...t} />
    {children}
  </Shop>
);
const S65 = () => { const { at } = useLine(); return <>
  <Focus x={1150} y={560} to={1.5} tx={960} ty={560} dur={30}><Talk b={{ mood: "sad", look: [0, 1] }} t={{ mood: "neutral" }} /></Focus>
  <Pop at={at("toes")}><T x={1500} y={200} size={92} color="#c7d2fe" stroke rotate={-2}>Looking down...</T></Pop>
</>; };

// 66  Bandu: "I'm sorry, Uncle Thoku. You said don't touch, but I did."
const S66 = () => { const { at } = useLine(); return <>
  <Talk b={{ mood: "sad", look: [1, 0.3] }} t={{ mood: "neutral" }} />
  <Pop at={at("sorry")}><T x={1150} y={170} size={100} color="#c7d2fe" stroke rotate={-2}>"I'm sorry."</T></Pop>
  <Pop at={at("did")}><T x={1150} y={320} size={76} bg="#7c3aed" rotate={2}>I touched...</T></Pop>
</>; };

// 67  Thoku: "Thank you for telling me the truth, Bandu."
const S67 = () => { const { at } = useLine(); return <>
  <Talk b={{ mood: "neutral", look: [1, -0.1] }} t={{ mood: "happy", pose: "open" }} />
  <Hearts x={1450} y={330} at={at("truth")} />
  <Pop at={at("thank")}><T x={1150} y={170} size={92} bg="#db2777" rotate={-2}>Thank you...</T></Pop>
  <Pop at={at("truth")}><T x={1150} y={320} size={92} color="#86efac" stroke rotate={2}>for the truth!</T></Pop>
</>; };

// 68  Thoku: "Being curious is wonderful. But next time, just ask! Then I can show you, safely."
const S68 = () => { const { at, frame } = useLine(); return <>
  <Talk b={{ mood: "happy", look: [1, -0.1] }} t={{ mood: "happy", pose: frame >= at("ask") ? "point" : "cheer" }} />
  <Pop at={at("curious")}><T x={760} y={150} size={84} bg="#c026d3" rotate={-2}>Curious is wonderful!</T></Pop>
  <Pop at={at("ask")}><T x={760} y={300} size={100} color="#fde047" stroke rotate={2}>Just ASK!</T></Pop>
  <Pop at={at("safely")}><T x={760} y={450} size={76} bg="#16a34a" rotate={-2}>Then it's safe!</T></Pop>
  {frame >= at("safely") && <Mark kind="check" x={1080} y={450} size={100} at={at("safely") + 4} />}
</>; };

// 69  Bandu: "Uncle Thoku... can you show me how the wedge works?"
const S69 = () => { const { at, frame } = useLine(); return <>
  <Talk b={{ mood: "excited", pose: "wave", look: [1, -0.2] }} t={{ mood: "surprised" }} />
  {frame >= at("wedge") && <SVG><g transform={`rotate(${Math.sin(frame / 8) * 8} 1150 260)`}><Wedge x={1150} y={330} s={1.4} /></g></SVG>}
  <Pop at={at("show")}><T x={640} y={170} size={84} bg="#2563eb" rotate={-2}>Can you show me?</T></Pop>
  {frame >= at("works") && <Icon name="question" x={1400} y={260} size={120} color="#a855f7" at={at("works")} rotate={Math.sin(frame / 7) * 12} />}
</>; };

// 70  "Uncle Thoku smiled a big, toothy smile."
const S70 = () => { const { at } = useLine(); return <>
  <Focus x={1720} y={470} to={1.8} tx={1420} ty={500} dur={24}><Talk b={{ mood: "happy" }} t={{ mood: "excited" }} kids={false} /></Focus>
  <Pop at={at("toothy")}><T x={500} y={220} size={100} color="#fde68a" stroke rotate={-3}>A toothy smile!</T></Pop>
  <Sparkles x={1200} y={500} at={at("smile")} spread={200} count={8} color="#ffffff" />
</>; };

// 71  Thoku: "Now THAT is a great question! Come and see."
const S71 = () => { const { at } = useLine(); return <>
  <Talk b={{ mood: "excited", look: [1, -0.1], jump: at("great") }} t={{ mood: "excited", pose: "cheer" }} />
  <Pop at={at("great")}><T x={900} y={160} size={100} color="#fde047" stroke rotate={-2}>A GREAT question!</T></Pop>
  <Pop at={at("come")}><T x={900} y={320} size={80} bg="#ea580c" rotate={2}>Come and see!</T></Pop>
  <Sparkles x={1200} y={300} at={at("great")} spread={260} count={10} color="#fde047" />
</>; };

// 72  "He showed Bandu how the wedge works, step by step."
/** A small diagram card: the log end with the wedge in (open) or out (shut). */
const Step: React.FC<{ x: number; y: number; n: number; inn: boolean; at: number; label: string }> = ({ x, y, n, inn, at, label }) => (
  <Pop at={at}><div style={{ position: "absolute", left: x - 240, top: y - 230, width: 480, height: 460, borderRadius: 40, background: "#fffbeb", border: "8px solid #b45309" }}>
    <svg width={480} height={340} style={{ position: "absolute", left: 0, top: 0 }}>
      <circle cx={50} cy={50} r={32} fill="#b45309" /><text x={50} y={64} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={40} fill="white">{n}</text>
      <g transform="translate(240 200)">
        <g transform={`rotate(${inn ? -9 : 0} 0 0)`}><path d="M-170 -60 H0 V0 H-170 Z" fill="#d9a066" stroke="#5b3a1e" strokeWidth={5} /></g>
        <path d="M-170 0 H0 V60 H-170 Z" fill="#a0673c" stroke="#5b3a1e" strokeWidth={5} />
        <g transform={`rotate(${inn ? 9 : 0} 0 0)`}><path d="M0 -60 H170 V0 H0 Z" fill="#d9a066" stroke="#5b3a1e" strokeWidth={5} transform={inn ? "translate(0 0)" : undefined} /></g>
        <path d="M0 0 H170 V60 H0 Z" fill="#a0673c" stroke="#5b3a1e" strokeWidth={5} />
        {inn && <path d="M120 -2 L104 -60 Q120 -68 140 -60 L128 -2 Z" fill="#fcd9a0" stroke="#78350f" strokeWidth={4} transform="translate(0 -10)" />}
      </g>
    </svg>
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 18, textAlign: "center", fontFamily: "Rubik", fontWeight: 900, fontSize: 54, lineHeight: 1.05, whiteSpace: "pre-line", color: inn ? "#15803d" : "#b91c1c" }}>{label}</div>
  </div></Pop>
);
const S72 = () => { const { at } = useLine(); return <>
  <Talk b={{ mood: "thinking", look: [-1, -0.4], x: 1380 }} t={{ mood: "happy", pose: "point" }} kids={false} />
  <Step x={420} y={330} n={1} inn at={at("wedge")} label={"Wedge in:\nOPEN"} />
  <Step x={960} y={330} n={2} inn={false} at={at("step", 2)} label={"Wedge out:\nSHUT"} />
</>; };

// 73  "Then Bandu helped stack the blocks, and paint the seesaw bright blue."
const S73 = () => { const { at, frame } = useLine(); const st = ease(frame, at("stack"), 30); const pt = ease(frame, at("paint"), 50); return <>
  <Shop sawUp fall={1 - st} cut={1} wedge={0} open={0}>
    <Bandu x={frame < at("paint") ? 600 : 1120} size={0.48} paint={BLUE} mood="excited" pose={frame < at("paint") ? "hold" : "point"} face={frame < at("paint") ? "right" : "right"} look={[1, 0.3]} />
    <Thoku x={1760} mood="happy" look={[-1, 0.2]} />
  </Shop>
  {frame >= at("seesaw") && <div style={{ position: "absolute", left: 1220, top: 520, width: 460, height: 46, borderRadius: 14, background: `linear-gradient(90deg, ${BLUE} ${pt * 100}%, #fcd9a0 ${pt * 100}%)`, border: "6px solid #1e3a8a" }} />}
  <Pop at={at("stack")}><T x={600} y={150} size={84} bg="#16a34a" rotate={-2}>Stack, stack!</T></Pop>
  <Pop at={at("blue")}><T x={1450} y={300} size={92} color="#93c5fd" stroke rotate={2}>Bright blue!</T></Pop>
</>; };

// 74  Bandu: "Blue! Just like my nose!"
const S74 = () => { const { at, frame } = useLine(); return <>
  <Focus x={1150} y={500} to={1.5} tx={960} ty={560} dur={20}><Talk b={{ mood: "excited", pose: "point", face: "left", look: [0, 0.6] }} t={{ mood: "excited", pose: "open" }} kids={false} /></Focus>
  <Pop at={at("blue")}><T x={500} y={170} size={110} color="#93c5fd" stroke rotate={-3}>"Blue!"</T></Pop>
  <Pop at={at("nose")}><T x={560} y={340} size={84} bg="#2563eb" rotate={2}>Like my nose!</T></Pop>
  {frame >= at("nose") && <Sparkles x={960} y={420} at={at("nose")} spread={160} count={8} color="#93c5fd" />}
</>; };

// 75  "That afternoon, the new seesaw stood on the playground."
const S75 = () => { const { at } = useLine(); return <>
  <Playground sparkle={1}><SVG><SeesawG ang={0} /></SVG><C id="bobo" x={300} size={0.46} mood="excited" look={[1, -0.2]} /><Thoku x={1560} size={0.5} mood="happy" look={[-1, 0]} /></Playground>
  <Pop at={at("afternoon")}><T x={960} y={140} size={92} bg="#ea580c" rotate={-2}>That afternoon...</T></Pop>
  <Pop at={at("seesaw")}><T x={960} y={290} size={92} color="#93c5fd" stroke rotate={2}>The new seesaw!</T></Pop>
</>; };

// 76  "Bandu and Pip went up and down. Bobo and Rocky cheered! Wheee!"
const S76 = () => { const { at, frame } = useLine(); const ang = Math.sin(frame / 16) * 12; return <>
  <Playground><Ride ang={ang} /><C id="bobo" x={1600} size={0.44} face="left" mood="excited" pose={frame >= at("cheered") ? "cheer" : "idle"} look={[-1, 0]} jump={at("cheered")} /><C id="rocky" x={1780} size={0.42} face="left" mood="excited" pose={frame >= at("cheered") ? "cheer" : "idle"} look={[-1, 0]} jump={at("cheered") + 6} /></Playground>
  <Pop at={at("up")}><T x={480} y={140} size={84} bg="#2563eb" rotate={-2}>Up...</T></Pop>
  <Pop at={at("down")}><T x={900} y={140} size={84} bg="#db2777" rotate={2}>...and down!</T></Pop>
  <Bang at={at("wheee")} x={1400} y={330} size={120}>Wheee!</Bang>
</>; };

// 77  Bobo: "When something isn't yours, ask before you touch. Asking keeps everyone safe and happy!"
const S77 = () => { const { at, frame } = useLine(); const ang = Math.sin(frame / 16) * 10; return <>
  <Playground><Ride ang={ang} x={1250} len={760} l={{ size: 0.36 }} r={{ size: 0.38 }} /><Character id="bobo" x={380} y={GY} size={0.62} mood="excited" pose={frame >= at("asking") ? "cheer" : "open"} look={[0.4, -0.2]} /></Playground>
  <Pop at={at("yours")}><T x={960} y={120} size={76} bg="#475569" rotate={-2}>Not yours?</T></Pop>
  <Pop at={at("ask")}><T x={1000} y={250} size={100} bg="#db2777" rotate={2}>Ask before you touch!</T></Pop>
  <Pop at={at("safe")}><T x={1000} y={400} size={84} color="#fde047" stroke rotate={-2}>Safe and happy!</T></Pop>
  {frame >= at("ask") && <Sparkles x={960} y={260} at={at("ask")} spread={360} color="#fde047" count={10} />}
</>; };

// 78  Bobo: "So, little explorers... next time you see something that isn't yours, will you ask first?"
const S78 = () => { const { at, frame } = useLine(); return <>
  <Shop sawUp><Character id="bobo" x={1100} y={GY} size={0.56} mood={frame >= at("ask") ? "excited" : "thinking"} pose={frame >= at("ask") ? "cheer" : "point"} face="right" look={[1, -0.1]} /></Shop>
  {frame >= at("isn't") && <SVG><circle cx={LOG.wx} cy={560} r={70 + Math.sin(frame / 5) * 6} fill="none" stroke="#fde047" strokeWidth={8} /></SVG>}
  <Pop at={at("isn't")}><T x={700} y={140} size={80} bg="#7c3aed" rotate={-2}>Not yours?</T></Pop>
  <Pop at={at("ask")}><T x={760} y={300} size={110} color="#86efac" stroke rotate={2}>Will you ASK first?</T></Pop>
</>; };

// 79  Bobo: "Bye-bye, little explorers! See you in the next story!"
const S79 = () => { const { at, sec, frame } = useLine(); return <>
  <Playground><Ride ang={Math.sin(frame / 16) * 10} x={1350} len={760} l={{ size: 0.36, pose: "wave" }} r={{ size: 0.38, pose: "wave" }} /><Character id="bobo" x={420} y={GY} size={0.62} mood="excited" pose="wave" look={[0.3, -0.1]} /></Playground>
  <TitleSign x={1000} y={260} scale={0.8} at={sec(0.05)} />
  <Pop at={at("bye-bye")}><T x={1000} y={520} size={96} bg="#db2777" rotate={-2}>Bye-bye!</T></Pop>
</>; };

/* ---------- YouTube thumbnail art (no text; fallback if the poster picture fails) ---------- */
const ThumbArt: React.FC = () => <>
  <AbsoluteFill style={{ transform: "scale(1.25)", transformOrigin: "1400px 640px" }}><Shop sawUp fall={1} open={1}>
    <TailIn /><Bandu x={SIT[0]} y={SIT[1]} size={0.5} noTail paint={BLUE} mood="excited" arms={[16, 51]} look={[1, 0.3]} /><LogFront /></Shop></AbsoluteFill>
</>;

export default episode({
  id: "x15",
  timing,
  world: "story",
  wide: true,
  accent: "#3b82f6",
  flags: {},
  thumb: { art: ThumbArt, title: "Would YOU pull it?", sub: "What happens next?", side: "left", color: "#fde047",
    poster: { img: "thumbart/x15.png", sign: "Bandu & the|Wooden *WEDGE*", hook: "Should he|*TOUCH IT?*", tag: "A Panchatantra|Tale", signY: 172 } },
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27, S28, S29,
    S30, S31, S32, S33, S34, S35, S36, S37, S38, S39, S40, S41, S42, S43, S44, S45, S46, S47, S48, S49, S50, S51, S52, S53, S54, S55, S56, S57, S58, S59,
    S60, S61, S62, S63, S64, S65, S66, S67, S68, S69, S70, S71, S72, S73, S74, S75, S76, S77, S78, S79],
});
