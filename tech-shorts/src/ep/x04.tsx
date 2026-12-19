// x04: Bobo the Story Explorer, Episode 4: "Little Deer and the Butterfly Secret | Full Story"  (16:9 long video, daily run 2026-12-19)
// Butterfly Day in Butterfly Hollow. Rocky jumps high, Bobo climbs a low mossy log, Fizz zooms. Little Deer wishes she were
// good at something too: her jump goes flump into the clover, her hooves slip off the log, zooming makes her twirly.
// "I'm just not good at anything." She sits very still by the big stone at the pond. Rocky's bouncing, Bobo's crunchy leaf
// and Fizz's zooming all scare the butterflies away... but they land on still, gentle Little Deer: nose, ear, all over her back.
// "Soft steps, slow breaths, stay very still." Lesson: everyone has their own special something; your special is just right.
// Place (new): Butterfly Hollow, a flowery dip by the pond with a big round stone and a low mossy log, late MORNING sun.
// Frame 1920x1080, feet on GY = 800, captions y 846-1046. Props reused by the 9:16 Short (e20) are exported.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import timing from "../timing/x04.json";
import { episode, useLine, Character, Icon, Txt, Sparkles, Hearts, Cloud, Tree, Move, Shake, Show, Pop, Float, ease, shade } from "../kit";
import type { Mood, Pose } from "../kit";
import { TitleSign, Butterflies, Close } from "./x01";

const T: React.FC<React.ComponentProps<typeof Txt>> = (p) => <Txt maxWidth={1760} {...p} />;
const FULL: React.CSSProperties = { position: "absolute", inset: 0 };
const W = 1920, GY = 800;
const rnd = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export type P = [number, number];

type Who = Partial<{ x: number; y: number; size: number; mood: Mood; pose: Pose; look: P; face: "left" | "right"; holding: string; walk: boolean; jump: number; at: number; out: number; arms: [number, number]; earTilt: number; talk: boolean }>;
const Bobo: React.FC<Who> = (p) => <Character id="bobo" x={760} y={GY} size={0.74} {...p} />;
const Rocky: React.FC<Who> = (p) => <Character id="rocky" x={1000} y={GY} size={0.7} {...p} />;
const Fizz: React.FC<Who> = (p) => <Character id="fizz" x={1200} y={GY} size={0.7} {...p} />;
const Deer: React.FC<Who> = (p) => <Character id="deer" x={1380} y={GY} size={0.72} {...p} />;

/** Someone sitting down: squashed a little at the feet. */
export const Sit: React.FC<{ x: number; y?: number; s?: number; children: React.ReactNode }> = ({ x, y = GY, s = 1, children }) => (
  <div style={{ ...FULL, transformOrigin: `${x}px ${y}px`, transform: `translateY(${14 * s}px) scale(${1 + 0.05 * s}, ${1 - 0.1 * s})` }}>{children}</div>
);

/** Close-up that brings (x, y) toward (tx, ty) at scale `to`, never showing past the frame edges. Optional push-in (at, dur). */
const Focus: React.FC<{ x: number; y: number; to: number; tx?: number; ty?: number; at?: number; dur?: number; children: React.ReactNode }> = ({ x, y, to, tx = 960, ty = 470, at = 0, dur = 1, children }) => {
  const f = useCurrentFrame(); const e = ease(f, at, dur); const s = 1 + (to - 1) * e;
  const cl = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
  const dx = cl(x + (tx - x) * e, W - (W - x) * s, x * s), dy = cl(y + (ty - y) * e, 1080 - (1080 - y) * s, y * s);
  return <AbsoluteFill style={{ transform: `translate(${dx - x}px, ${dy - y}px) scale(${s})`, transformOrigin: `${x}px ${y}px` }}>{children}</AbsoluteFill>;
};

/** Screen point of a spot (vx, vy) in a character's 200x270 drawing space (feet at x, y). sit = inside <Sit s={sit}>. */
export const vp = (x: number, y: number, size: number, face: "left" | "right", vx: number, vy: number, sit = 0): P => {
  const k = 2.6 * size;
  let px = face === "left" ? x + (100 - vx) * k : x + (vx - 100) * k;
  let py = y - 270 * k + 10 * size + vy * k;
  if (sit) { px = x + (px - x) * (1 + 0.05 * sit); py = y + (py - y) * (1 - 0.1 * sit) + 14 * sit; }
  return [px, py];
};
/** Where butterflies rest on Little Deer (drawing space): nose, ear, other ear, head, shoulders, tummy... */
export const DEER_SPOTS: P[] = [[100, 110], [166, 76], [34, 76], [100, 44], [52, 176], [148, 178], [100, 214], [66, 230], [136, 232]];
export const BCOL = ["#60a5fa", "#facc15", "#fb923c", "#a78bfa", "#f472b6", "#34d399", "#60a5fa", "#fb7185", "#facc15"];

/* ============================== exported props (also used in e20) ============================== */

/** One butterfly at (x, y). rest = sitting (slow open/close), otherwise fluttering. */
export const Bfly: React.FC<{ x: number; y: number; c: string; s?: number; rest?: boolean; rot?: number; seed?: number }> = ({ x, y, c, s = 1, rest, rot = 0, seed = 0 }) => {
  const f = useCurrentFrame();
  const fl = rest ? 0.62 + 0.38 * Math.cos(f / 22 + seed) : 0.22 + 0.78 * Math.abs(Math.sin(f / 2.6 + seed));
  const d = shade(c, -0.38), l = shade(c, 0.45);
  return (
    <svg width={110 * s} height={100 * s} viewBox="-55 -50 110 100" style={{ position: "absolute", left: x - 55 * s, top: y - 50 * s, overflow: "visible", transform: `rotate(${rot}deg)` }}>
      <g transform={`scale(${fl} 1)`}>
        {[-1, 1].map((k) => <g key={k} transform={`scale(${k} 1)`}>
          <path d="M3 -4 C20 -46 56 -42 51 -14 C48 3 24 5 3 0 Z" fill={c} stroke={d} strokeWidth={3} strokeLinejoin="round" />
          <path d="M3 2 C30 4 42 30 24 37 C11 41 4 22 3 2 Z" fill={l} stroke={d} strokeWidth={3} strokeLinejoin="round" />
          <circle cx={31} cy={-20} r={7} fill="white" opacity={0.85} /><circle cx={20} cy={22} r={4} fill={d} opacity={0.6} />
        </g>)}
      </g>
      <rect x={-4} y={-18} width={8} height={44} rx={4} fill="#334155" />
      <path d="M-2 -18 Q-8 -34 -16 -40 M2 -18 Q8 -34 16 -40" stroke="#334155" strokeWidth={2.5} fill="none" strokeLinecap="round" />
      <circle cx={-16} cy={-40} r={3} fill="#334155" /><circle cx={16} cy={-40} r={3} fill="#334155" />
    </svg>
  );
};

/** A butterfly flying from `from` to `to` (p 0..1, then resting at `to`). */
export const Flier: React.FC<{ from: P; to: P; p: number; c: string; s?: number; seed?: number; restAfter?: boolean }> = ({ from, to, p, c, s = 1, seed = 0, restAfter = true }) => {
  const e = clamp01(p), arc = Math.sin(e * Math.PI);
  const x = from[0] + (to[0] - from[0]) * e + Math.sin(e * 9 + seed) * 46 * arc;
  const y = from[1] + (to[1] - from[1]) * e - arc * 90 + Math.cos(e * 13 + seed) * 22 * arc;
  return <Bfly x={x} y={y} c={c} s={s} seed={seed} rest={restAfter && e >= 1} rot={e < 1 ? (to[0] > from[0] ? 14 : -14) : 0} />;
};

/** Many butterflies flying from their spots up and away (p 0..1). dir = which way they leave. */
export const FlyOff: React.FC<{ spots: P[]; p: number; s?: number; dir?: number; top?: number }> = ({ spots, p, s = 0.8, dir = 1, top = -120 }) => (
  <>{spots.map((sp, i) => <Flier key={i} from={sp} to={[sp[0] + dir * (300 + rnd(i) * 500), top - rnd(i + 3) * 100]} p={clamp01(p * 1.25 - i * 0.04)} c={BCOL[i % BCOL.length]} s={s} seed={i} restAfter={false} />)}</>
);

/** Butterflies resting on `spots`, each popping in at at[i] (optional). */
export const Resting: React.FC<{ spots: P[]; s?: number; from?: number; colors?: string[] }> = ({ spots, s = 0.75, from = 0, colors = BCOL }) => (
  <>{spots.map((sp, i) => <Bfly key={i} x={sp[0]} y={sp[1]} c={colors[(i + from) % colors.length]} s={s} rest seed={i * 1.7} />)}</>
);

/** A clump of tall flowers: heads = [x, y] of each flower head, stems go down to `ground`. */
export const Bloom: React.FC<{ heads: P[]; color: string; ground: number; r?: number }> = ({ heads, color, ground, r = 22 }) => {
  const f = useCurrentFrame();
  return <svg width={4000} height={4000} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
    {heads.map(([hx, hy], i) => { const sw = Math.sin(f / 26 + i) * 4; return <g key={i} transform={`rotate(${sw} ${hx} ${ground})`}>
      <path d={`M${hx} ${ground} Q${hx + 10} ${(ground + hy) / 2} ${hx} ${hy}`} stroke="#15803d" strokeWidth={7} fill="none" />
      <path d={`M${hx + 4} ${(ground + hy) / 2 + 10} q24 -18 34 -2 q-18 10 -34 2 Z`} fill="#22c55e" />
      {[0, 60, 120, 180, 240, 300].map((a) => <ellipse key={a} cx={hx + Math.cos(a * Math.PI / 180) * r * 0.75} cy={hy + Math.sin(a * Math.PI / 180) * r * 0.75} rx={r * 0.55} ry={r * 0.42} transform={`rotate(${a} ${hx + Math.cos(a * Math.PI / 180) * r * 0.75} ${hy + Math.sin(a * Math.PI / 180) * r * 0.75})`} fill={color} stroke={shade(color, -0.3)} strokeWidth={2} />)}
      <circle cx={hx} cy={hy} r={r * 0.38} fill="#fde047" stroke="#ca8a04" strokeWidth={2} />
    </g>; })}
  </svg>;
};

/** The big round grey stone. (x, y) = bottom centre. */
export const Stone: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <svg width={300 * s} height={200 * s} viewBox="-150 -190 300 200" style={{ position: "absolute", left: x - 150 * s, top: y - 190 * s, overflow: "visible" }}>
    <path d="M-140 0 Q-150 -120 -40 -170 Q60 -200 120 -120 Q160 -60 140 0 Z" fill="#a8a29e" stroke="#57534e" strokeWidth={7} strokeLinejoin="round" />
    <path d="M-80 -120 Q-40 -155 20 -150" stroke="#e7e5e4" strokeWidth={14} fill="none" strokeLinecap="round" />
    <path d="M60 -60 Q90 -50 100 -20" stroke="#78716c" strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d="M-150 2 Q-80 -24 -40 0 Q20 -20 60 2 Q110 -18 150 2" fill="#22c55e" />
  </svg>
);

/** The low mossy log lying on the grass. (x, y) = bottom centre, len = length. */
export const MossLog: React.FC<{ x: number; y: number; len?: number; s?: number }> = ({ x, y, len = 360, s = 1 }) => {
  const h = 84 * s, L = len * s;
  return (
    <svg width={L + h} height={h + 30} viewBox={`${-L / 2 - h / 2} ${-h - 24} ${L + h} ${h + 30}`} style={{ position: "absolute", left: x - L / 2 - h / 2, top: y - h - 24, overflow: "visible" }}>
      <rect x={-L / 2} y={-h} width={L} height={h} fill="#a16207" stroke="#713f12" strokeWidth={6} />
      {[0.25, 0.55, 0.8].map((t) => <path key={t} d={`M${-L / 2 + L * t} ${-h + 14} q30 ${h * 0.3} 0 ${h * 0.6}`} stroke="#854d0e" strokeWidth={5} fill="none" />)}
      <ellipse cx={L / 2} cy={-h / 2} rx={h * 0.32} ry={h / 2} fill="#fde68a" stroke="#713f12" strokeWidth={6} />
      <ellipse cx={L / 2} cy={-h / 2} rx={h * 0.16} ry={h * 0.26} fill="none" stroke="#ca8a04" strokeWidth={4} />
      <path d={`M${-L / 2 - 4} ${-h + 6} Q${-L / 4} ${-h - 26} 0 ${-h + 2} Q${L / 4} ${-h - 22} ${L / 2 - 20} ${-h + 4} Q${L / 4} ${-h + 18} 0 ${-h + 14} Q${-L / 4} ${-h + 20} ${-L / 2 - 4} ${-h + 6} Z`} fill="#4ade80" stroke="#15803d" strokeWidth={4} />
      <path d={`M${-L / 2 - 6} 4 Q0 -14 ${L / 2 + 10} 4`} fill="#22c55e" />
    </svg>
  );
};

/** A pile of soft green clover. (x, y) = bottom centre. */
export const CloverPile: React.FC<{ x: number; y: number; s?: number; puff?: number }> = ({ x, y, s = 1, puff }) => {
  const f = useCurrentFrame();
  const k = puff !== undefined && f >= puff && f < puff + 30 ? (f - puff) / 30 : -1;
  return <svg width={400 * s} height={200 * s} viewBox="-200 -170 400 200" style={{ position: "absolute", left: x - 200 * s, top: y - 170 * s, overflow: "visible" }}>
    <path d="M-190 10 Q-170 -90 -80 -100 Q0 -150 80 -100 Q170 -90 190 10 Z" fill="#22c55e" stroke="#15803d" strokeWidth={6} />
    {Array.from({ length: 12 }, (_, i) => { const cx = -150 + i * 27, cy = -60 - Math.sin((i / 11) * Math.PI) * 60 + (i % 2) * 18; return <Clover key={i} x={cx} y={cy} s={0.9} />; })}
    {k >= 0 && Array.from({ length: 8 }, (_, i) => { const a = Math.PI * (0.1 + 0.8 * i / 7); return <g key={i} opacity={1 - k}><Clover x={-Math.cos(a) * 220 * k} y={-100 - Math.sin(a) * 160 * k + k * k * 120} s={0.8} /></g>; })}
    <circle cx={110} cy={-80} r={8} fill="white" /><circle cx={-90} cy={-70} r={8} fill="#f9a8d4" />
  </svg>;
};
/** A single three-leaf clover (inside an svg). */
export const Clover: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>{[0, 120, 240].map((a) => <circle key={a} cx={Math.cos((a - 90) * Math.PI / 180) * 10} cy={Math.sin((a - 90) * Math.PI / 180) * 10} r={10} fill="#4ade80" stroke="#15803d" strokeWidth={2.5} />)}</g>
);

/** Dizzy swirl circling above a head. */
export const Swirl: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return <svg width={240 * s} height={120 * s} viewBox="-120 -60 240 120" style={{ position: "absolute", left: x - 120 * s, top: y - 60 * s, overflow: "visible" }}>
    <ellipse cx={0} cy={0} rx={100} ry={30} fill="none" stroke="#a78bfa" strokeWidth={6} strokeDasharray="20 16" strokeDashoffset={-f * 3} />
    {[0, 1, 2].map((i) => { const a = f / 8 + (i * Math.PI * 2) / 3; return <path key={i} transform={`translate(${Math.cos(a) * 100} ${Math.sin(a) * 30})`} d="M0 -18 L5 -5 L18 0 L5 5 L0 18 L-5 5 L-18 0 L-5 -5 Z" fill="#facc15" stroke="#ca8a04" strokeWidth={2} />; })}
  </svg>;
};

/** A dry brown leaf on the ground. crunch = frame it gets stepped on (it cracks and pops). */
export const Leaf: React.FC<{ x: number; y: number; s?: number; crunch?: number; rot?: number }> = ({ x, y, s = 1, crunch, rot = -10 }) => {
  const f = useCurrentFrame(); const c = crunch !== undefined && f >= crunch;
  const k = crunch !== undefined && f >= crunch && f < crunch + 24 ? 1 - (f - crunch) / 24 : 0;
  return <svg width={160 * s} height={90 * s} viewBox="-80 -45 160 90" style={{ position: "absolute", left: x - 80 * s, top: y - 45 * s, overflow: "visible", transform: `rotate(${rot}deg)` }}>
    <path d="M-70 0 Q-20 -40 60 -6 L74 0 L60 6 Q-20 40 -70 0 Z" fill={c ? "#b45309" : "#d97706"} stroke="#78350f" strokeWidth={4} />
    <path d="M-70 0 H66 M-20 0 l-18 -16 M10 0 l-14 -18 M-20 0 l-18 16 M10 0 l-14 18" stroke="#78350f" strokeWidth={3} />
    {c && <path d="M-6 -24 L4 -4 L-8 6 L4 24" stroke="#fef3c7" strokeWidth={4} fill="none" />}
    {k > 0 && [0, 1, 2, 3, 4, 5].map((i) => { const a = (i / 6) * Math.PI * 2; return <rect key={i} x={Math.cos(a) * (40 + (1 - k) * 60) - 6} y={Math.sin(a) * (24 + (1 - k) * 40) - 4} width={12} height={8} fill="#b45309" opacity={k} transform={`rotate(${i * 40} ${Math.cos(a) * 60} ${Math.sin(a) * 40})`} />; })}
  </svg>;
};

/** Wooden arrow sign: "Butterfly Hollow". (x, y) = foot of the post. */
export const SignPost: React.FC<{ x: number; y: number; s?: number; at?: number }> = ({ x, y, s = 1, at }) => (
  <Pop at={at} from="up">
    <div style={{ position: "absolute", left: x - 8 * s, top: y - 300 * s, width: 16 * s, height: 300 * s, background: "#92400e", borderRadius: 6 }} />
    <div style={{ position: "absolute", left: x - 210 * s, top: y - 330 * s, width: 420 * s, height: 130 * s, transform: "rotate(-4deg)",
      background: "linear-gradient(180deg,#d6a46c,#b45309)", border: `${8 * s}px solid #78350f`, borderRadius: `${20 * s}px ${70 * s}px ${70 * s}px ${20 * s}px`,
      display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Rubik", fontWeight: 900, fontSize: 52 * s, lineHeight: 1, color: "white", textAlign: "center", WebkitTextStroke: `${7 * s}px #78350f`, paintOrder: "stroke fill" }}>Butterfly<br />Hollow</div>
  </Pop>
);

/** Big round magnifying-glass close-up window. */
export const Lens: React.FC<{ x: number; y: number; r?: number; at?: number; children: React.ReactNode }> = ({ x, y, r = 190, at, children }) => (
  <Pop at={at}>
    <div style={{ position: "absolute", left: x + r * 0.6, top: y + r * 0.6, width: 34, height: r * 0.9, background: "#92400e", borderRadius: 16, transform: "rotate(-45deg)", transformOrigin: "50% 0" }} />
    <div style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: "50%", background: "radial-gradient(circle,#f0fdf4 0%,#bbf7d0 100%)", border: "16px solid #facc15", boxShadow: "0 12px 0 rgba(0,0,0,0.15)", overflow: "hidden", boxSizing: "border-box" }}>
      <div style={{ position: "relative", width: r * 2, height: r * 2 }}>{children}</div>
    </div>
  </Pop>
);

/* ============================== the place ============================== */

export const PURPLE: P[] = [[150, 640], [215, 600], [285, 650], [345, 610], [405, 660], [190, 690], [320, 700]];
export const PINK: P[] = [[1010, 650], [1075, 610], [1140, 660], [1205, 615], [1265, 665], [1050, 700], [1180, 705]];
const onHeads = (heads: P[], n = 6): P[] => heads.slice(0, n).map(([hx, hy]) => [hx, hy - 16]);
export const B_PURPLE = onHeads(PURPLE), B_PINK = onHeads(PINK);
const SMALL: [number, number, string][] = Array.from({ length: 24 }, (_, i) => [((i * 389) % 1880) + 20, 800 + ((i * 53) % 200), ["#f472b6", "#facc15", "#a78bfa", "#ffffff", "#fb7185"][i % 5]]);
const STONE_X = 1600, DEER_SIT = 1380, LOG_X = 700;

/** Butterfly Hollow: sky, far hills, trees, the pond with the big stone (right), the mossy log (middle-left),
 *  purple flowers (left) and pink flowers (middle). sign = the Butterfly Hollow sign post. */
const Hollow: React.FC<{ sign?: boolean; log?: boolean; wobble?: number; glow?: number }> = ({ sign, log = true, wobble = 0, glow = 0 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ transform: wobble ? `rotate(${Math.sin(f / 6) * 3 * wobble}deg) scale(${1 + 0.06 * wobble})` : undefined, transformOrigin: "960px 600px" }}>
      <div style={{ ...FULL, background: "linear-gradient(180deg, #7dd3fc 0%, #e0f2fe 70%)" }} />
      <div style={{ position: "absolute", left: 1640, top: 70, width: 150, height: 150, borderRadius: "50%", background: "#fde047", boxShadow: `0 0 0 ${22 + Math.sin(f / 15) * 6}px #fef08a88` }} />
      {[0, 1, 2].map((i) => <Cloud key={i} x={((i * 700 + f * (0.4 + i * 0.12)) % 2300) - 260} y={50 + (i % 2) * 100} scale={0.9 + (i % 2) * 0.4} />)}
      <svg width={W} height={1080} style={FULL}>
        <path d="M-50 640 Q350 500 760 600 Q1150 500 1500 590 Q1760 530 1970 600 V1080 H-50 Z" fill="#86efac" />
      </svg>
      <Tree x={1120} y={640} scale={0.5} kind="blossom" />
      <Tree x={1860} y={650} scale={0.62} />
      <Tree x={60} y={700} scale={0.9} />
      <svg width={W} height={1080} style={FULL}>
        <path d="M-50 690 Q960 640 1970 690 V1080 H-50 Z" fill="#4ade80" />
        <path d="M-50 1080 Q600 840 960 820 Q1400 800 1970 830 V860 Q1400 840 980 860 Q620 880 160 1080 Z" fill="#bbf7d0" opacity={0.5} />
        {/* the pond behind the stone */}
        <ellipse cx={1660} cy={735} rx={300} ry={48} fill="#38bdf8" stroke="#0ea5e9" strokeWidth={5} />
        <ellipse cx={1650} cy={730} rx={250} ry={32} fill="#7dd3fc" />
        {[0, 1].map((i) => { const t = ((f / 80) + i / 2) % 1; return <ellipse key={i} cx={1720} cy={732} rx={30 + t * 120} ry={6 + t * 18} fill="none" stroke="white" strokeWidth={2.5} opacity={1 - t} />; })}
        <ellipse cx={1500} cy={742} rx={34} ry={10} fill="#22c55e" /><ellipse cx={1820} cy={726} rx={28} ry={9} fill="#22c55e" /><circle cx={1830} cy={720} r={7} fill="#f9a8d4" />
        {Array.from({ length: 30 }, (_, i) => { const gx = rnd(i) * W, gy = 700 + rnd(i + 9) * 120; return <path key={i} d={`M${gx - 9} ${gy} l5 -18 l5 13 l5 -16 l5 21`} fill="#22c55e" stroke="#16a34a" strokeWidth={2} />; })}
        {SMALL.map(([x, y, c], i) => <g key={i}>{[0, 72, 144, 216, 288].map((an) => <circle key={an} cx={x + Math.cos((an * Math.PI) / 180) * 9} cy={y + Math.sin((an * Math.PI) / 180) * 9} r={8} fill={c} />)}<circle cx={x} cy={y} r={6} fill="#f59e0b" /></g>)}
      </svg>
      {glow > 0 && <div style={{ ...FULL, background: "radial-gradient(ellipse at 72% 55%, rgba(254,249,195,0.7) 0%, rgba(254,249,195,0) 45%)", opacity: glow }} />}
      <Stone x={STONE_X} y={GY - 4} />
      {log && <MossLog x={LOG_X} y={GY - 6} len={340} />}
      <Bloom heads={PURPLE} color="#a78bfa" ground={GY - 10} />
      <Bloom heads={PINK} color="#f472b6" ground={GY - 10} />
      {sign && <SignPost x={1820} y={GY + 10} s={0.9} />}
    </AbsoluteFill>
  );
};

/** Little Deer sitting very still by the big stone, facing left (toward her friends). */
const DeerSits: React.FC<{ x?: number; size?: number; mood?: Mood; look?: P; face?: "left" | "right"; earTilt?: number }> = ({ x = DEER_SIT, size = 0.72, mood = "neutral", look = [-0.3, 0.1], face = "left", earTilt }) => (
  <Sit x={x}><Deer x={x} size={size} mood={mood} look={look} face={face} earTilt={earTilt} /></Sit>
);
/** Butterfly spots on the sitting Little Deer. */
const deerSpots = (n: number, x = DEER_SIT, size = 0.72, face: "left" | "right" = "left"): P[] => DEER_SPOTS.slice(0, n).map(([vx, vy]) => vp(x, GY, size, face, vx, vy, 1));

/** Orange speed streaks behind someone zooming. */
const Streaks: React.FC<{ x: number; y: number; dir?: number; color?: string }> = ({ x, y, dir = 1, color = "#fb923c" }) => {
  const f = useCurrentFrame();
  return <svg width={W} height={1080} style={FULL}>{[0, 1, 2, 3].map((i) => <line key={i} x1={x - dir * (90 + i * 10)} y1={y - 120 + i * 60} x2={x - dir * (330 + ((f * 13 + i * 40) % 90))} y2={y - 120 + i * 60} stroke={color} strokeWidth={14 - i * 2} strokeLinecap="round" opacity={0.75} />)}</svg>;
};

/** Little puffs of breath (a sigh) drifting from (x, y). */
const Puffs: React.FC<{ x: number; y: number; at?: number; dir?: number }> = ({ x, y, at = 0, dir = -1 }) => {
  const f = useCurrentFrame(); if (f < at) return null;
  return <>{[0, 1, 2].map((i) => { const t = clamp01((f - at - i * 8) / 50); if (t <= 0 || t >= 1) return null; return <div key={i} style={{ position: "absolute", left: x + dir * t * 200 - 30, top: y - t * 40 - 20, width: 60 + i * 16, height: 40 + i * 10, borderRadius: "50%", background: "white", opacity: (1 - t) * 0.9 }} />; })}</>;
};

/** Pink blush on a character's cheeks (grows with p). */
const Blush: React.FC<{ x: number; size: number; face: "left" | "right"; p: number; sit?: number }> = ({ x, size, face, p, sit = 0 }) => (
  <>{[[62, 126], [138, 126]].map(([vx, vy], i) => { const [bx, by] = vp(x, GY, size, face, vx, vy, sit); const r = 22 * size * 2.6 * 0.5 * (0.5 + p); return <div key={i} style={{ position: "absolute", left: bx - r, top: by - r * 0.6, width: r * 2, height: r * 1.2, borderRadius: "50%", background: "#f472b6", opacity: 0.55 * p }} />; })}</>
);

/** Thought panel with a picture in it (rounded card + little circles down to the thinker). */
const Thought: React.FC<{ x: number; y: number; w?: number; h?: number; at?: number; tail?: P; children: React.ReactNode }> = ({ x, y, w = 360, h = 300, at = 0, tail, children }) => {
  const f = useCurrentFrame(); if (f < at) return null; const p = clamp01((f - at) / 10);
  return <div style={{ ...FULL, opacity: p }}>
    {tail && [0, 1].map((k) => <div key={k} style={{ position: "absolute", left: tail[0] + (x - tail[0]) * (0.25 + k * 0.3) - (18 - k * 4), top: tail[1] + (y + h / 2 - tail[1]) * (0.25 + k * 0.3) - (18 - k * 4), width: 36 - k * 8, height: 36 - k * 8, borderRadius: "50%", background: "white", border: "5px solid #cbd5e1" }} />)}
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: 60, background: "white", border: "7px solid #cbd5e1", overflow: "hidden", transform: `scale(${0.7 + 0.3 * p})` }}>
      <div style={{ position: "relative", width: w, height: h }}>{children}</div>
    </div>
  </div>;
};

/* ============================== scenes ============================== */

// 0  Bobo's greeting
const S0 = () => { const { at, sec, frame } = useLine(); return <>
  <Hollow />
  <TitleSign x={1380} y={290} at={sec(0.05)} />
  <Bobo x={640} size={0.86} mood="excited" pose={frame >= at("ready") ? "cheer" : "wave"} look={[0.3, 0.2]} at={sec(0.05)} jump={at("begin")} />
  <Butterflies cx={1050} cy={560} n={6} spread={300} at={sec(0.3)} />
  <T x={1380} y={630} size={66} bg="#2563eb" rotate={2} at={at("explorers")}>Hello, little explorers!</T>
  <Sparkles x={640} y={300} at={at("begin")} spread={300} count={10} />
</>; };

// 1  "It was a warm, sunny morning on Hoppleberry Hill."
const S1 = () => { const { at, sec } = useLine(); return <>
  <Hollow />
  <Sparkles x={1715} y={145} at={at("sunny")} spread={170} />
  <T x={900} y={130} size={64} bg="#db2777" at={sec(0.05)}>Little Deer and the Butterfly Secret</T>
  <T x={900} y={330} size={92} bg="#f59e0b" rotate={-3} at={at("warm")}>A warm, sunny morning!</T>
  <Pop at={at("hoppleberry")}><T x={900} y={490} size={74} color="#16a34a" stroke rotate={2}>Hoppleberry Hill</T></Pop>
  <Bfly x={600} y={560} c="#60a5fa" s={0.8} seed={1} />
</>; };

// 2  "The friends were going to Butterfly Hollow, a flowery place by the pond."
const S2 = () => { const { at, frame } = useLine(); return <>
  <Hollow sign />
  <Move at={0} dur={200} by={[420, 0]}>
    <Bobo x={300} size={0.68} walk mood="happy" look={[1, 0]} />
    <Rocky x={520} size={0.64} walk mood="excited" look={[1, 0]} />
    <Fizz x={120} size={0.64} walk mood="happy" look={[1, 0]} />
  </Move>
  <SignPost x={1820} y={GY + 10} s={0.9} at={at("butterfly")} />
  <Pop at={at("butterfly")}><T x={1180} y={200} size={90} bg="#7c3aed" rotate={-3}>Butterfly Hollow</T></Pop>
  <Pop at={at("pond")}><T x={1660} y={600} size={62} bg="#0ea5e9" rotate={3}>By the pond</T></Pop>
  {frame >= at("flowery") && <Sparkles x={1120} y={640} spread={200} />}
</>; };

// 3  "Rocky hopped in front. Fizz zoomed around. Bobo marched along with his backpack."
const S3 = () => { const { at, frame } = useLine(); const z = at("zoomed"), m = at("marched"); return <>
  <Hollow />
  <Rocky x={1200} size={0.68} mood="excited" pose="cheer" look={[1, -0.2]} jump={at("hopped")} />
  <Move at={z} dur={40} by={[-260, 0]}><Fizz x={900} size={0.68} mood="excited" look={[-1, 0]} face="left" /></Move>
  {frame >= z && frame < z + 50 && <Streaks x={640} y={560} dir={-1} />}
  <Move at={m} dur={70} by={[180, 0]}><Bobo x={330} size={0.7} walk={frame >= m} mood="happy" look={[1, 0]} /></Move>
  <Show at={at("hopped")}><Pop at={at("hopped")}><T x={1200} y={170} size={84} color="#64748b" stroke rotate={-4}>Hop!</T></Pop></Show>
  <Show at={z}><Pop at={z}><T x={720} y={210} size={84} color="#f97316" stroke rotate={4}>Zoom!</T></Pop></Show>
  <Show at={m}><Pop at={m}><T x={380} y={170} size={74} bg="#2563eb" rotate={-3}>March, march!</T></Pop></Show>
</>; };

// 4  "And at the back walked Little Deer, gentle and quiet."
const S4 = () => { const { at } = useLine(); return <>
  <Hollow />
  <Bobo x={1300} size={0.62} mood="happy" look={[1, 0]} />
  <Rocky x={1520} size={0.6} mood="happy" look={[1, 0]} />
  <Fizz x={1720} size={0.6} mood="happy" look={[1, 0]} />
  <Move at={0} dur={240} by={[300, 0]}><Deer x={360} size={0.84} walk mood="happy" look={[1, 0.1]} /></Move>
  <Pop at={at("deer")}><T x={1000} y={170} size={90} color="#b45309" stroke rotate={-3}>Little Deer</T></Pop>
  <Pop at={at("gentle")}><T x={1000} y={320} size={72} bg="#f472b6" rotate={2}>Gentle and quiet</T></Pop>
</>; };

// 5  Bobo: "Today is Butterfly Day! The butterflies love the flowers here."
const S5 = () => { const { at } = useLine(); return <>
  <Hollow />
  <Bobo x={760} size={0.84} mood="excited" pose="cheer" look={[0.4, -0.2]} jump={at("day")} />
  <Deer x={1420} size={0.66} mood="happy" look={[-1, 0]} face="left" />
  <Pop at={at("butterfly")}><T x={760} y={160} size={100} bg="#7c3aed" rotate={-3}>Butterfly Day!</T></Pop>
  <Butterflies cx={1120} cy={520} n={5} spread={240} at={at("butterflies")} />
  <Pop at={at("flowers")}><T x={1150} y={330} size={66} color="#db2777" stroke rotate={3}>They love flowers!</T></Pop>
</>; };

// 6  Rocky: "Race you to the big stone! Boing! Boing!"
/** Hop offset (px, negative = up) for hops starting at the given local frames. */
const hopY = (f: number, starts: number[], h = 120) => starts.reduce((acc, s) => acc + (f >= s && f < s + 24 ? -Math.sin(((f - s) / 24) * Math.PI) * h : 0), 0);
const S6 = () => { const { at, frame } = useLine(); return <>
  <Hollow />
  <Move at={at("boing")} dur={80} by={[420, 0]}><div style={{ ...FULL, transform: `translateY(${hopY(frame, [at("boing"), at("boing", 2)])}px)` }}><Rocky x={760} size={0.76} mood="excited" pose="point" look={[1, 0]} /></div></Move>
  <Pop at={at("stone")}><T x={1600} y={380} size={74} bg="#64748b" rotate={3}>The big stone!</T></Pop>
  <Show at={at("boing")}><Shake at={at("boing")} dur={14}><T x={800} y={200} size={100} color="#64748b" stroke rotate={-5}>Boing!</T></Shake></Show>
  <Show at={at("boing", 2)}><Shake at={at("boing", 2)} dur={14}><T x={1180} y={240} size={100} color="#94a3b8" stroke rotate={4}>Boing!</T></Shake></Show>
</>; };

// 7  "Rocky jumped so high, his long ears flapped like wings."  (a big jump, ears flapping)
const S7 = () => { const { at, frame } = useLine(); const j = at("jumped"), up = Math.sin(clamp01((frame - j) / 120) * Math.PI); return <>
  <Hollow />
  <div style={{ ...FULL, transform: `translateY(${-up * 330}px)` }}>
    <Rocky x={960} size={0.8} mood="excited" pose="cheer" look={[0, -0.4]} earTilt={frame >= at("flapped") ? 30 + Math.sin(frame / 3) * 30 : 0} />
  </div>
  <Pop at={at("high")}><T x={1450} y={220} size={100} color="#2563eb" stroke rotate={-4}>So high!</T></Pop>
  <Pop at={at("wings")}><T x={480} y={300} size={74} bg="#64748b" rotate={3}>Flap, flap!</T></Pop>
</>; };

// 8  Fizz: "Wow, Rocky! You are the best jumper!"
const S8 = () => { const { at } = useLine(); return <>
  <Hollow />
  <Rocky x={760} size={0.76} mood="happy" pose="cheer" look={[1, 0]} />
  <Fizz x={1200} size={0.76} mood="excited" pose="cheer" look={[-1, 0]} face="left" jump={at("wow")} />
  <Pop at={at("wow")}><T x={1200} y={200} size={100} color="#f97316" stroke rotate={4}>Wow!</T></Pop>
  <Pop at={at("best")}><T x={1600} y={380} size={84} bg="#7c3aed" rotate={-3}>Best jumper!</T></Pop>
  <Sparkles x={760} y={380} at={at("best")} />
</>; };

// 9  "Then Bobo climbed up onto a low, mossy log."
const S9 = () => { const { at, frame } = useLine(); const c = ease(frame, at("climbed"), 40); return <>
  <Hollow />
  <Bobo x={LOG_X - 240 + c * 240} y={GY - c * 84} size={0.72} mood={c > 0.5 ? "excited" : "thinking"} pose={c > 0 && c < 1 ? "cheer" : "idle"} look={[1, -0.2]} />
  <Pop at={at("low")}><T x={1250} y={250} size={80} bg="#16a34a" rotate={-3}>A low, mossy log</T></Pop>
</>; };

// 10  Bobo: "Ta-da! The explorer is on top!"
const S10 = () => { const { at } = useLine(); return <>
  <Hollow />
  <Bobo x={LOG_X} y={GY - 84} size={0.78} mood="excited" pose="cheer" look={[0.3, 0.2]} jump={at("ta-da")} />
  <Rocky x={1150} size={0.66} mood="excited" look={[-1, -0.3]} face="left" />
  <Show at={at("ta-da")}><Shake at={at("ta-da")} dur={14}><T x={1150} y={220} size={110} color="#2563eb" stroke rotate={-4}>Ta-da!</T></Shake></Show>
  <Pop at={at("top")}><T x={1200} y={400} size={72} bg="#f59e0b" rotate={3}>On top!</T></Pop>
  <Sparkles x={LOG_X} y={300} at={at("ta-da")} spread={240} />
</>; };

// 11  Fizz: "Now watch me! Zoom, zoom, zoom!"
const S11 = () => { const { at } = useLine(); return <>
  <Hollow />
  <Fizz x={800} size={0.84} mood="excited" pose="point" look={[0.4, 0.2]} />
  {[1, 2, 3].map((k) => <Show key={k} at={at("zoom", k)}><Pop at={at("zoom", k)}><T x={1060 + k * 200} y={160 + k * 90} size={90} color="#f97316" stroke rotate={k * 4 - 8}>Zoom!</T></Pop></Show>)}
  <Pop at={at("watch")}><T x={800} y={170} size={72} bg="#ea580c" rotate={-3}>Watch me!</T></Pop>
</>; };

// 12  "Fizz raced around the flowers like a bright orange blur."
const S12 = () => { const { at, frame } = useLine(); const t = Math.max(0, frame - at("raced")) / 18; const fx = 1140 + Math.cos(t) * 330, dir = -Math.sin(t) >= 0 ? 1 : -1; return <>
  <Hollow />
  {frame >= at("raced") && <Streaks x={fx} y={GY - 200} dir={dir} />}
  <Fizz x={fx} y={GY + Math.sin(t) * 26} size={0.66} mood="excited" look={[dir, 0]} face={dir > 0 ? "right" : "left"} />
  <Pop at={at("orange")}><T x={600} y={220} size={90} bg="#f97316" rotate={-3}>An orange blur!</T></Pop>
</>; };

// 13  "Everyone clapped and cheered."
const S13 = () => { const { at } = useLine(); return <>
  <Hollow />
  <Bobo x={460} size={0.7} mood="excited" pose="cheer" look={[1, 0]} jump={at("cheered")} />
  <Rocky x={760} size={0.68} mood="excited" pose="cheer" look={[1, 0]} />
  <Fizz x={1060} size={0.68} mood="excited" pose="wave" look={[1, 0]} />
  <Deer x={1360} size={0.68} mood="happy" pose="open" look={[-1, 0]} face="left" />
  <Pop at={at("clapped")}><T x={960} y={200} size={100} color="#db2777" stroke rotate={-3}>Clap, clap! Hooray!</T></Pop>
</>; };

// 14  "Little Deer clapped too. But inside, she felt very small."
const S14 = () => { const { at, frame } = useLine(); const s = ease(frame, at("small"), 40); return <>
  <Close to={1.5} cx={960} cy={500} at={0} dur={40}>
    <Hollow />
    <Deer x={960} size={0.86 - s * 0.16} mood={frame >= at("inside") ? "sad" : "happy"} pose={frame < at("inside") ? "open" : "idle"} look={[0, 0.4]} />
  </Close>
  <Pop at={at("small")}><T x={1450} y={250} size={80} bg="#64748b" rotate={3}>She felt small...</T></Pop>
</>; };

// 15  Little Deer: "Rocky is a great jumper. Bobo is a great climber. Fizz is super fast."
const S15 = () => { const { at } = useLine(); return <>
  <Hollow />
  <Deer x={300} size={0.8} mood="thinking" pose="think" look={[1, -0.6]} />
  <Thought x={720} y={330} at={at("jumper")} tail={[420, 420]} w={340} h={320}>
    <Character id="rocky" x={170} y={250} size={0.32} mood="excited" pose="cheer" jump={0} />
    <div style={{ position: "absolute", left: 0, top: 254, width: 340, textAlign: "center", fontFamily: "Rubik", fontWeight: 900, fontSize: 56, color: "#64748b" }}>Jumper</div>
  </Thought>
  <Thought x={1120} y={330} at={at("climber")} w={340} h={320}>
    <MossLogMini /><Character id="bobo" x={170} y={210} size={0.3} mood="excited" pose="cheer" />
    <div style={{ position: "absolute", left: 0, top: 254, width: 340, textAlign: "center", fontFamily: "Rubik", fontWeight: 900, fontSize: 56, color: "#2563eb" }}>Climber</div>
  </Thought>
  <Thought x={1520} y={330} at={at("fast")} w={340} h={320}>
    <svg width={340} height={320} style={FULL}>{[0, 1, 2].map((i) => <line key={i} x1={40} y1={130 + i * 40} x2={130} y2={130 + i * 40} stroke="#fb923c" strokeWidth={10} strokeLinecap="round" />)}</svg>
    <Character id="fizz" x={200} y={250} size={0.32} mood="excited" />
    <div style={{ position: "absolute", left: 0, top: 254, width: 340, textAlign: "center", fontFamily: "Rubik", fontWeight: 900, fontSize: 56, color: "#ea580c" }}>Super fast</div>
  </Thought>
</>; };
const MossLogMini = () => <MossLog x={170} y={214} len={160} s={0.5} />;

// 16  Little Deer: "I wish I was good at something too."
const S16 = () => { const { at } = useLine(); return <>
  <Close to={1.35} cx={600} cy={560} at={0} dur={1}>
    <Hollow />
    <Deer x={600} size={0.84} mood="sad" look={[0.6, -0.6]} />
  </Close>
  <Pop at={at("wish")}><T x={1300} y={230} size={100} bg="#7c3aed" rotate={-3}>I wish...</T></Pop>
  <Pop at={at("something")}><Icon name="star" x={1300} y={480} size={190} color="#facc15" /></Pop>
  <Sparkles x={1300} y={480} at={at("something")} spread={170} />
</>; };

// 17  "Then Little Deer had an idea."
const S17 = () => { const { at, frame } = useLine(); return <>
  <Hollow />
  <Deer x={760} size={0.86} mood={frame >= at("idea") ? "excited" : "thinking"} pose={frame >= at("idea") ? "point" : "think"} look={[0.3, -0.8]} jump={at("idea")} />
  <Pop at={at("idea")}><Icon name="bulb" x={760} y={150} size={170} color="#facc15" /></Pop>
  <Pop at={at("idea")}><T x={1300} y={300} size={100} color="#f59e0b" stroke rotate={4}>An idea!</T></Pop>
  <Sparkles x={760} y={150} at={at("idea")} spread={140} />
</>; };

// 18  Little Deer: "Maybe I can jump like Rocky!"
const S18 = () => { const { at } = useLine(); return <>
  <Hollow />
  <Deer x={760} size={0.8} mood="excited" pose="cheer" look={[1, 0]} />
  <Rocky x={1250} size={0.68} mood="happy" look={[-1, 0]} face="left" />
  <Pop at={at("jump")}><T x={1000} y={200} size={90} bg="#64748b" rotate={-3}>Jump like Rocky!</T></Pop>
</>; };

// 19  "She bent her long legs. One, two, three... boing!"
const S19 = () => { const { at, frame } = useLine(); const b = at("boing"); const squash = frame >= at("bent") && frame < b ? 0.12 : 0; return <>
  <Hollow />
  <div style={{ ...FULL, transformOrigin: `960px ${GY}px`, transform: `scale(${1 + squash * 0.5}, ${1 - squash})` }}>
    <Deer x={960} size={0.84} mood={frame >= b ? "excited" : "thinking"} pose={frame >= b ? "cheer" : "idle"} look={[0, -0.3]} jump={b} />
  </div>
  {(["one", "two", "three"] as const).map((w, i) => <Show key={w} at={at(w)} until={b}><Pop at={at(w)}><T x={1400 + i * 120} y={260} size={110} color="#7c3aed" stroke>{String(i + 1)}</T></Pop></Show>)}
  <Show at={b}><Shake at={b} dur={14}><T x={1400} y={260} size={110} color="#f59e0b" stroke rotate={-4}>Boing!</T></Shake></Show>
</>; };

// 20  "Wobble, wobble... flump! She landed in a soft pile of clover."
const S20 = () => { const { at, frame } = useLine(); const fl = at("flump"); const fall = ease(frame, fl - 10, 14); const wob = frame < fl ? Math.sin(frame / 3) * 14 : 0; return <>
  <Hollow />
  <CloverPile x={1100} y={GY + 30} s={1.1} puff={fl} />
  <div style={{ ...FULL, transformOrigin: `960px ${GY}px`, transform: `translate(${fall * 140}px, ${fall * 10}px) rotate(${wob + fall * 18}deg)` }}>
    <Deer x={960} size={0.8} mood={frame >= fl ? "surprised" : "worried"} arms={[110 + wob * 3, 110 - wob * 3]} look={[0, 0]} />
  </div>
  <Show at={at("wobble")} until={fl}><T x={600} y={220} size={80} color="#a855f7" stroke rotate={-5}>Wobble, wobble...</T></Show>
  <Show at={fl}><Shake at={fl} dur={16}><T x={1450} y={240} size={110} color="#16a34a" stroke rotate={4}>Flump!</T></Shake></Show>
  <Pop at={at("clover")}><T x={600} y={330} size={66} bg="#16a34a" rotate={-2}>Soft clover</T></Pop>
</>; };

// 21  Rocky: "Good try! Bend your knees a little more!"
const S21 = () => { const { at } = useLine(); return <>
  <Hollow />
  <CloverPile x={1180} y={GY + 30} s={1.1} />
  <Sit x={1180} y={GY + 20}><Deer x={1180} y={GY + 20} size={0.74} mood="happy" look={[-1, -0.2]} face="left" /></Sit>
  <Rocky x={680} size={0.8} mood="excited" pose="open" look={[1, 0]} />
  <Pop at={at("good")}><T x={680} y={180} size={100} bg="#16a34a" rotate={-3}>Good try!</T></Pop>
  <Pop at={at("knees")}><T x={1500} y={380} size={66} color="#64748b" stroke rotate={3}>Bend your knees!</T></Pop>
</>; };

// 22  "She tried again. Flump! This time she got clover in her ears."
const S22 = () => { const { at, frame } = useLine(); const fl = at("flump"); const fall = ease(frame, fl - 8, 12); const [ex1, ey1] = vp(1180, GY + 20, 0.74, "left", 166, 76, 1), [ex2, ey2] = vp(1180, GY + 20, 0.74, "left", 34, 76, 1); return <>
  <Hollow />
  <CloverPile x={1180} y={GY + 30} s={1.1} puff={fl} />
  {frame < fl ? <Deer x={900} size={0.78} mood="excited" pose="cheer" look={[1, -0.2]} jump={at("tried")} />
    : <><Sit x={1180} y={GY + 20}><Deer x={1180} y={GY + 20} size={0.74} mood="surprised" look={[0, -0.6]} face="left" /></Sit>
        <svg width={W} height={1080} style={FULL}>{[[ex1, ey1], [ex2, ey2]].map(([cx, cy], i) => <g key={i}><Clover x={cx} y={cy - 6} s={1.3} /><Clover x={cx + 18} y={cy + 14} s={1} /></g>)}</svg></>}
  <Show at={fl}><Shake at={fl} dur={16}><T x={1550} y={230} size={110} color="#16a34a" stroke rotate={4}>Flump!</T></Shake></Show>
  <Pop at={at("ears")}><T x={600} y={250} size={72} bg="#16a34a" rotate={-3}>Clover in her ears!</T></Pop>
</>; };

// 23  "Little Deer giggled a tiny giggle. But she still felt sad."
const S23 = () => { const { at, frame } = useLine(); const sad = frame >= at("sad"); return <>
  <Close to={1.6} cx={1180} cy={540} at={0} dur={1}>
    <Hollow />
    <CloverPile x={1180} y={GY + 30} s={1.1} />
    <Sit x={1180} y={GY + 20}><Deer x={1180} y={GY + 20} size={0.74} mood={sad ? "sad" : "happy"} look={[0, 0.3]} face="left" /></Sit>
  </Close>
  <Show at={at("giggled")} until={at("sad")}><Pop at={at("giggled")}><T x={560} y={260} size={80} color="#db2777" stroke rotate={-4}>Hee hee!</T></Pop></Show>
  <Pop at={at("sad")}><T x={560} y={300} size={84} bg="#64748b" rotate={3}>Still sad...</T></Pop>
</>; };

// 24  Little Deer: "Maybe I can climb like Bobo!"
const S24 = () => { const { at } = useLine(); return <>
  <Hollow />
  <Bobo x={LOG_X} y={GY - 84} size={0.7} mood="happy" look={[1, 0.3]} />
  <Deer x={1080} size={0.8} mood="excited" pose="point" look={[-1, -0.3]} face="left" />
  <Pop at={at("climb")}><T x={1300} y={220} size={90} bg="#2563eb" rotate={3}>Climb like Bobo!</T></Pop>
</>; };

// 25  "She put one hoof on the mossy log. Then the other."  (close on the log)
const S25 = () => { const { at, frame } = useLine(); const a = ease(frame, at("one"), 20), b = ease(frame, at("other"), 20); return <>
  <Close to={1.6} cx={LOG_X + 120} cy={GY - 120} at={0} dur={1}>
    <Hollow />
    <div style={{ ...FULL, transform: `translate(${-a * 40 - b * 40}px, ${-a * 30 - b * 40}px) rotate(${-a * 8}deg)`, transformOrigin: `${LOG_X + 300}px ${GY}px` }}>
      <Deer x={LOG_X + 300} size={0.72} mood="thinking" pose="open" look={[-1, 0.5]} face="left" />
    </div>
  </Close>
  <Pop at={at("one")}><T x={1400} y={200} size={84} bg="#a16207" rotate={3}>One hoof...</T></Pop>
  <Pop at={at("other")}><T x={1400} y={360} size={84} bg="#a16207" rotate={-3}>...then the other!</T></Pop>
</>; };

// 26  "Slip! Her hooves slid right back down."
const S26 = () => { const { at, frame } = useLine(); const s = ease(frame, at("slip"), 16); return <>
  <Close to={1.6} cx={LOG_X + 120} cy={GY - 120} at={0} dur={1}>
    <Hollow />
    <div style={{ ...FULL, transform: `translate(${-80 + s * 110}px, ${-70 + s * 70}px) rotate(${-8 + s * 8}deg)`, transformOrigin: `${LOG_X + 300}px ${GY}px` }}>
      <Deer x={LOG_X + 300} size={0.72} mood={s > 0.3 ? "surprised" : "thinking"} arms={s > 0.3 ? [130, 130] : undefined} look={[-0.5, -0.5]} face="left" />
    </div>
  </Close>
  <Show at={at("slip")}><Shake at={at("slip")} dur={16}><T x={1350} y={220} size={120} color="#ef4444" stroke rotate={-5}>Slip!</T></Shake></Show>
  <Pop at={at("down")}><T x={1350} y={420} size={70} bg="#64748b" rotate={3}>Slid back down</T></Pop>
</>; };

// 27  Bobo: "Hooves are great for walking. But logs are tricky!"
const S27 = () => { const { at } = useLine(); return <>
  <Hollow />
  <Bobo x={LOG_X - 100} size={0.78} mood="happy" pose="open" look={[1, 0]} />
  <Deer x={1180} size={0.74} mood="worried" look={[-1, -0.1]} face="left" />
  <Pop at={at("walking")}><T x={1100} y={190} size={78} bg="#16a34a" rotate={-3}>Great for walking!</T></Pop>
  <Pop at={at("tricky")}><T x={1100} y={350} size={84} color="#a16207" stroke rotate={3}>Logs are tricky!</T></Pop>
</>; };

// 28  "Little Deer sighed a big, long sigh."
const S28 = () => { const { at } = useLine(); const [mx, my] = vp(960, GY, 0.9, "left", 100, 132); return <>
  <Close to={1.4} cx={960} cy={480} at={0} dur={60}>
    <Hollow />
    <Deer x={960} size={0.9} mood="sad" look={[-0.2, 0.5]} face="left" earTilt={30} />
    <Puffs x={mx} y={my} at={at("sighed")} dir={-1} />
  </Close>
  <Pop at={at("sigh")}><T x={1450} y={260} size={100} color="#64748b" stroke rotate={4}>Sigh...</T></Pop>
</>; };

// 29  Little Deer: "Then maybe I can be fast, like Fizz!"
const S29 = () => { const { at } = useLine(); return <>
  <Hollow />
  <Deer x={760} size={0.8} mood="excited" pose="cheer" look={[1, 0]} jump={at("fast")} />
  <Fizz x={1250} size={0.7} mood="happy" look={[-1, 0]} face="left" />
  <Pop at={at("fast")}><T x={1000} y={200} size={90} bg="#ea580c" rotate={-3}>Fast like Fizz!</T></Pop>
</>; };

// 30  "She ran around and around the flowers."
const S30 = () => { const { at, frame } = useLine(); const t = Math.max(0, frame - at("ran")) / 22; const dx = 1140 + Math.cos(t) * 300, dir = -Math.sin(t) >= 0 ? 1 : -1; return <>
  <Hollow />
  <Deer x={dx} y={GY + Math.sin(t) * 24} size={0.66} walk mood="excited" look={[dir, 0]} face={dir > 0 ? "right" : "left"} />
  <Pop at={at("around")}><T x={560} y={220} size={90} color="#a855f7" stroke rotate={-4}>Around and around!</T></Pop>
</>; };

// 31  "Around and around and around... until the whole hollow was spinning!"
const S31 = () => { const { at, frame } = useLine(); const t = frame / 14; const sp = ease(frame, at("spinning") - 20, 30); const dx = 1140 + Math.cos(t) * 300, dir = -Math.sin(t) >= 0 ? 1 : -1; return <>
  <Hollow wobble={sp} />
  <Deer x={dx} y={GY + Math.sin(t) * 24} size={0.66} walk mood="excited" look={[dir, 0]} face={dir > 0 ? "right" : "left"} />
  {sp > 0 && <Swirl x={dx} y={GY - 520} s={1} />}
  <Pop at={at("spinning")}><T x={560} y={230} size={100} color="#7c3aed" stroke rotate={-5}>Spinning!</T></Pop>
</>; };

// 32  Little Deer: "Whoa! Everything is twirly!"
const S32 = () => { const { at, frame } = useLine(); return <>
  <Hollow wobble={0.7} />
  <div style={{ ...FULL, transformOrigin: `960px ${GY}px`, transform: `rotate(${Math.sin(frame / 5) * 10}deg)` }}>
    <Deer x={960} size={0.84} mood="surprised" arms={[120, 120]} look={[Math.sin(frame / 4) * 0.8, -0.4]} />
  </div>
  <Swirl x={960} y={GY - 640} s={1.2} />
  <Show at={at("whoa")}><Shake at={at("whoa")} dur={16}><T x={500} y={250} size={110} color="#ef4444" stroke rotate={-4}>Whoa!</T></Shake></Show>
  <Pop at={at("twirly")}><T x={1450} y={280} size={100} color="#a855f7" stroke rotate={5}>Twirly!</T></Pop>
</>; };

// 33  "She sat down on the soft grass. Plop."
const S33 = () => { const { at, frame } = useLine(); const p = frame >= at("plop"); const sat = frame >= at("sat"); return <>
  <Hollow />
  {sat ? <Sit x={960}><Deer x={960} size={0.8} mood="surprised" look={[0, -0.4]} /></Sit> : <Deer x={960} size={0.8} mood="worried" arms={[110, 110]} />}
  {sat && <Swirl x={960} y={GY - 600} s={0.8} />}
  <Show at={at("plop")}><Shake at={at("plop")} dur={14}><T x={1400} y={300} size={110} color="#16a34a" stroke rotate={4}>Plop!</T></Shake></Show>
  <Pop at={at("soft")}><T x={520} y={260} size={70} bg="#16a34a" rotate={-3}>Soft grass</T></Pop>
</>; };

// 34  Fizz: "Are you okay, Little Deer?"
const S34 = () => { const { at } = useLine(); return <>
  <Hollow />
  <Sit x={1100}><Deer x={1100} size={0.74} mood="worried" look={[-1, -0.3]} face="left" /></Sit>
  <Fizz x={720} size={0.78} mood="worried" pose="open" look={[1, 0.2]} />
  <Pop at={at("okay")}><T x={900} y={190} size={90} bg="#ea580c" rotate={-3}>Are you okay?</T></Pop>
</>; };

// 35  Little Deer: "I'm okay. I'm just not good at anything."
const S35 = () => { const { at, frame } = useLine(); return <>
  <Close to={1.45} cx={1100} cy={560} at={0} dur={1}>
    <Hollow />
    <Sit x={1100}><Deer x={1100} size={0.74} mood={frame >= at("just") ? "sad" : "worried"} look={[-0.4, 0.4]} face="left" earTilt={frame >= at("just") ? 35 : 0} /></Sit>
    <Fizz x={720} size={0.78} mood="worried" look={[1, 0.3]} />
  </Close>
  <Pop at={at("anything")}><T x={1500} y={230} size={74} bg="#64748b" rotate={3}>Not good at anything...</T></Pop>
</>; };

// 36  "She walked to the big stone by the pond and sat down, very still."
const S36 = () => { const { at, frame } = useLine(); const s = at("sat"); const p = ease(frame, at("walked"), Math.max(10, s - at("walked"))); return <>
  <Hollow />
  {frame < s ? <Deer x={900 + p * (DEER_SIT - 900)} size={0.72} walk mood="sad" look={[1, 0.3]} />
    : <DeerSits mood="sad" look={[-0.3, 0.4]} />}
  <Pop at={at("stone")}><T x={1700} y={560} size={56} bg="#64748b" rotate={3}>The big stone</T></Pop>
  <Pop at={at("still")}><T x={760} y={250} size={90} color="#0ea5e9" stroke rotate={-3}>Very still...</T></Pop>
</>; };

// 37  "Her friends looked at each other. They wanted to help her."
const S37 = () => { const { at, frame } = useLine(); return <>
  <Hollow />
  <DeerSits mood="sad" />
  <Bobo x={380} size={0.72} mood="worried" look={[1, 0]} />
  <Rocky x={640} size={0.68} mood="worried" look={[frame < at("help") ? -1 : 1, 0]} face={frame < at("help") ? "left" : "right"} />
  <Fizz x={880} size={0.68} mood="worried" look={[-1, 0]} face="left" />
  <Pop at={at("help")}><T x={640} y={200} size={84} bg="#db2777" rotate={-3}>We want to help!</T></Pop>
  <Hearts x={640} y={380} at={at("help")} count={4} />
</>; };

// 38  "But first, it was time to find the butterflies."
const S38 = () => { const { at } = useLine(); return <>
  <Hollow />
  <DeerSits mood="neutral" />
  <Bobo x={560} size={0.76} mood="excited" pose="point" look={[-1, -0.2]} face="left" />
  <Rocky x={820} size={0.68} mood="happy" look={[-1, -0.2]} face="left" />
  <Fizz x={1040} size={0.68} mood="happy" look={[-1, -0.2]} face="left" />
  <Pop at={at("find")}><T x={760} y={190} size={84} bg="#7c3aed" rotate={-3}>Find the butterflies!</T></Pop>
  <Resting spots={B_PURPLE} s={0.85} />
</>; };

// 39  "Bobo took out his big magnifying glass."
const S39 = () => { const { at } = useLine(); return <>
  <Hollow />
  <Bobo x={760} size={0.86} mood="excited" pose="hold" holding="search" look={[1, -0.3]} />
  <Pop at={at("magnifying")}><Icon name="search" x={1250} y={380} size={300} color="#facc15" rotate={-12} /></Pop>
  <Pop at={at("magnifying")}><T x={1300} y={150} size={84} bg="#ca8a04" rotate={3}>Magnifying glass!</T></Pop>
</>; };

// 40  Bobo: "Explorers, look! Over there, on the purple flowers!"
const S40 = () => { const { at } = useLine(); return <>
  <Hollow />
  <Bobo x={900} size={0.8} mood="excited" pose="point" holding="search" look={[-1, -0.1]} face="left" />
  <Resting spots={B_PURPLE} s={0.85} />
  <Lens x={1450} y={360} r={200} at={at("purple")}>
    <Bloom heads={[[120, 180], [200, 140], [280, 190]]} color="#a78bfa" ground={420} r={36} />
    <Bfly x={120} y={150} c="#60a5fa" s={1.1} rest /><Bfly x={205} y={110} c="#facc15" s={1.1} rest seed={2} /><Bfly x={285} y={160} c="#fb923c" s={1.1} rest seed={4} />
  </Lens>
  <Pop at={at("look")}><T x={700} y={180} size={84} bg="#2563eb" rotate={-3}>Look!</T></Pop>
  <Pop at={at("purple")}><T x={1450} y={660} size={64} color="#7c3aed" stroke rotate={2}>Purple flowers</T></Pop>
</>; };

// 41  "A whole group of butterflies! Blue ones, yellow ones and orange ones!"  (close-up: big purple flowers, butterflies on them)
const BIG_HEADS: P[] = [[620, 470], [800, 400], [980, 480], [1160, 410], [1330, 490]];
const S41 = () => { const { at } = useLine(); return <>
  <Close to={1.25} cx={300} cy={700} at={0} dur={1}><Hollow /></Close>
  <div style={{ ...FULL, background: "rgba(255,255,255,0.25)" }} />
  <Bloom heads={BIG_HEADS} color="#a78bfa" ground={860} r={56} />
  <Bfly x={620} y={430} c="#60a5fa" s={1.5} rest seed={1} />
  <Bfly x={800} y={360} c="#facc15" s={1.5} rest seed={2} />
  <Bfly x={980} y={440} c="#fb923c" s={1.5} rest seed={3} />
  <Bfly x={1160} y={370} c="#60a5fa" s={1.3} rest seed={4} />
  <Bfly x={1330} y={450} c="#facc15" s={1.3} rest seed={5} />
  <Pop at={at("blue")}><T x={420} y={200} size={84} bg="#3b82f6" rotate={-3}>Blue!</T></Pop>
  <Pop at={at("yellow")}><T x={960} y={160} size={84} bg="#ca8a04" rotate={3}>Yellow!</T></Pop>
  <Pop at={at("orange")}><T x={1520} y={220} size={84} bg="#ea580c" rotate={-2}>Orange!</T></Pop>
</>; };

// 42  Rocky: "Butterflies! Let's go see! Boing! Boing!"  (bouncing toward the purple flowers)
const S42 = () => { const { at, frame } = useLine(); return <>
  <Hollow />
  <Resting spots={B_PURPLE} s={0.85} />
  <Move at={at("boing")} dur={80} by={[-420, 0]}><div style={{ ...FULL, transform: `translateY(${hopY(frame, [at("boing"), at("boing", 2)])}px)` }}><Rocky x={1100} size={0.74} mood="excited" pose="cheer" look={[-1, -0.2]} face="left" /></div></Move>
  <Show at={at("boing")}><Shake at={at("boing")} dur={14}><T x={1100} y={210} size={100} color="#64748b" stroke rotate={-4}>Boing!</T></Shake></Show>
  <Show at={at("boing", 2)}><Shake at={at("boing", 2)} dur={14}><T x={1450} y={300} size={100} color="#94a3b8" stroke rotate={4}>Boing!</T></Shake></Show>
  <Pop at={at("see")}><T x={1450} y={150} size={70} bg="#64748b" rotate={3}>Let's go see!</T></Pop>
</>; };

// 43  "Whoosh! The butterflies flew up and away."
const S43 = () => { const { at, frame } = useLine(); const p = ease(frame, at("whoosh"), 70); return <>
  <Hollow />
  <Rocky x={620} size={0.74} mood={p > 0.1 ? "surprised" : "excited"} look={[-0.4, -1]} face="left" />
  <FlyOff spots={B_PURPLE} p={p} s={0.85} dir={1} />
  <Show at={at("whoosh")}><Shake at={at("whoosh")} dur={14}><T x={1250} y={230} size={120} color="#0ea5e9" stroke rotate={-5}>Whoosh!</T></Shake></Show>
  <Pop at={at("away")}><T x={1250} y={420} size={70} bg="#64748b" rotate={3}>Up and away!</T></Pop>
</>; };

// 44  Rocky: "Oh! Where did they go?"
const S44 = () => { const { at, frame } = useLine(); return <>
  <Hollow />
  <Rocky x={760} size={0.8} mood="surprised" pose="shrug" look={[Math.sin(frame / 12), -0.4]} face={Math.sin(frame / 12) > 0 ? "right" : "left"} />
  <Pop at={at("where")}><Icon name="question" x={1150} y={300} size={180} color="#7c3aed" /></Pop>
  <Pop at={at("go")}><Icon name="question" x={420} y={260} size={140} color="#db2777" rotate={-12} /></Pop>
  <Pop at={at("oh")}><T x={1400} y={500} size={90} color="#ef4444" stroke rotate={4}>Oh!</T></Pop>
</>; };

// 45  "The butterflies landed on the pink flowers."
const S45 = () => { const { at, frame } = useLine(); const p = ease(frame, 0, 70); return <>
  <Hollow />
  {B_PINK.map((sp, i) => <Flier key={i} from={[sp[0] - 600 - i * 60, -80 - i * 30]} to={sp} p={clamp01(p * 1.2 - i * 0.04)} c={BCOL[i]} s={0.85} seed={i} />)}
  <Pop at={at("pink")}><T x={1150} y={220} size={84} bg="#db2777" rotate={-3}>Pink flowers</T></Pop>
  <Rocky x={420} size={0.68} mood="happy" look={[1, -0.2]} />
</>; };

// 46  "Bobo crept closer and closer... Crunch! He stepped on a dry leaf."
const S46 = () => { const { at, frame } = useLine(); const c = at("crunch"); const p = ease(frame, at("crept"), Math.max(10, c - at("crept"))); return <>
  <Hollow />
  <Resting spots={B_PINK} s={0.85} />
  <Leaf x={820} y={GY + 6} s={1} crunch={c} />
  <Bobo x={560 + p * 260} size={0.74} walk={frame < c} mood={frame >= c ? "surprised" : "thinking"} pose={frame < c ? "think" : "open"} look={[1, 0.2]} />
  <Show at={c}><Shake at={c} dur={16}><T x={820} y={260} size={120} color="#b45309" stroke rotate={-5}>Crunch!</T></Shake></Show>
  <Pop at={at("closer")}><T x={1400} y={260} size={66} bg="#2563eb" rotate={3}>Closer... closer...</T></Pop>
</>; };

// 47  "Whoosh! Up and away they went again."
const S47 = () => { const { at, frame } = useLine(); const p = ease(frame, at("whoosh"), 70); return <>
  <Hollow />
  <Leaf x={820} y={GY + 6} s={1} crunch={-100} />
  <Bobo x={820} size={0.74} mood="worried" pose="shrug" look={[1, -1]} />
  <FlyOff spots={B_PINK} p={p} s={0.85} dir={1} />
  <Show at={at("whoosh")}><Shake at={at("whoosh")} dur={14}><T x={1450} y={240} size={110} color="#0ea5e9" stroke rotate={4}>Whoosh!</T></Shake></Show>
  <Pop at={at("again")}><T x={500} y={220} size={70} bg="#64748b" rotate={-3}>Again!</T></Pop>
</>; };

// 48  Fizz: "My turn! I'm super fast. I'll zoom right up to them!"
const S48 = () => { const { at } = useLine(); return <>
  <Hollow />
  <Butterflies cx={1400} cy={440} n={5} spread={200} />
  <Fizz x={720} size={0.82} mood="excited" pose="point" look={[1, -0.3]} />
  <Pop at={at("turn")}><T x={720} y={170} size={90} bg="#ea580c" rotate={-3}>My turn!</T></Pop>
  <Pop at={at("zoom")}><T x={1400} y={190} size={80} color="#f97316" stroke rotate={4}>Zoom!</T></Pop>
</>; };

// 49  "Zoom! Whoosh! The butterflies flew higher than ever."
const S49 = () => { const { at, frame } = useLine(); const z = at("zoom"), wh = at("whoosh"); const run = ease(frame, z, 30); const p = ease(frame, wh, 70);
  const spots: P[] = Array.from({ length: 5 }, (_, i) => [1300 + Math.cos(i * 1.3) * 180, 440 + Math.sin(i * 1.3) * 80]); return <>
  <Hollow />
  {frame >= z && frame < z + 40 && <Streaks x={720 + run * 560} y={GY - 200} />}
  <Fizz x={720 + run * 560} size={0.78} mood={p > 0.2 ? "surprised" : "excited"} look={[1, -1]} />
  {spots.map((sp, i) => <Flier key={i} from={sp} to={[sp[0] + 200 + i * 80, -200 - i * 40]} p={p} c={BCOL[i]} s={0.85} seed={i} restAfter={false} />)}
  <Show at={z}><Pop at={z}><T x={500} y={220} size={100} color="#f97316" stroke rotate={-4}>Zoom!</T></Pop></Show>
  <Pop at={at("higher")}><T x={1000} y={160} size={84} bg="#0ea5e9" rotate={3}>Higher than ever!</T></Pop>
</>; };

// 50  Fizz: "Hmm. Fast doesn't work with butterflies."
const S50 = () => { const { at } = useLine(); return <>
  <Hollow />
  <Fizz x={960} size={0.84} mood="thinking" pose="think" look={[0.3, -0.6]} />
  <Rocky x={560} size={0.66} mood="worried" pose="shrug" look={[1, 0]} />
  <Bobo x={1380} size={0.68} mood="worried" look={[-1, 0]} face="left" />
  <Pop at={at("hmm")}><T x={960} y={160} size={100} color="#ea580c" stroke rotate={-3}>Hmm...</T></Pop>
  <Pop at={at("work")}><T x={1450} y={280} size={66} bg="#64748b" rotate={3}>Fast doesn't work</T></Pop>
</>; };

// 51  Bobo: "Butterflies fly away from fast moves and stompy steps."
const S51 = () => { const { at } = useLine(); return <>
  <Hollow />
  <Bobo x={520} size={0.84} mood="thinking" pose="point" look={[1, -0.2]} />
  <Pop at={at("fast")}><div style={{ position: "absolute", left: 900, top: 180, width: 380, height: 300, borderRadius: 40, background: "white", border: "8px solid #fb923c" }}>
    <svg width={380} height={300} style={FULL}>{[0, 1, 2].map((i) => <line key={i} x1={60} y1={100 + i * 40} x2={200} y2={100 + i * 40} stroke="#fb923c" strokeWidth={12} strokeLinecap="round" />)}<path d="M230 90 l70 50 l-70 50" stroke="#ea580c" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
    <div style={{ position: "absolute", left: 0, bottom: 16, width: 380, textAlign: "center", fontFamily: "Rubik", fontWeight: 900, fontSize: 56, color: "#ea580c" }}>Fast moves</div>
  </div></Pop>
  <Pop at={at("stompy")}><div style={{ position: "absolute", left: 1360, top: 180, width: 380, height: 300, borderRadius: 40, background: "white", border: "8px solid #a16207" }}>
    <svg width={380} height={300} style={FULL}>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${80 + i * 100} ${170 - (i % 2) * 40})`}><ellipse cx={0} cy={0} rx={24} ry={32} fill="#a16207" />{[-16, 0, 16].map((tx) => <circle key={tx} cx={tx} cy={-44} r={9} fill="#a16207" />)}</g>)}</svg>
    <div style={{ position: "absolute", left: 0, bottom: 16, width: 380, textAlign: "center", fontFamily: "Rubik", fontWeight: 900, fontSize: 56, color: "#a16207" }}>Stompy steps</div>
  </div></Pop>
  <Pop at={at("away")}><T x={1320} y={600} size={70} bg="#0ea5e9" rotate={-2}>Butterflies fly away!</T></Pop>
</>; };

// 52  "But by the pond, Little Deer was still sitting quietly."
const S52 = () => { const { at } = useLine(); return <>
  <Focus x={DEER_SIT + 100} y={560} to={1.35} dur={80}>
    <Hollow glow={0.8} />
    <DeerSits mood="neutral" look={[-0.2, 0.3]} />
  </Focus>
  <Pop at={at("pond")}><T x={600} y={230} size={84} bg="#0ea5e9" rotate={-3}>By the pond...</T></Pop>
  <Pop at={at("quietly")}><T x={600} y={400} size={74} color="#64748b" stroke rotate={2}>Quiet...</T></Pop>
</>; };

// 53  "She was so calm and so still, just like the big stone."
const S53 = () => { const { at } = useLine(); return <>
  <Focus x={DEER_SIT + 120} y={600} to={1.5} dur={1}>
    <Hollow glow={0.8} />
    <DeerSits mood="happy" look={[0, 0.3]} />
  </Focus>
  <Pop at={at("calm")}><T x={520} y={220} size={84} bg="#16a34a" rotate={-3}>So calm</T></Pop>
  <Pop at={at("still")}><T x={520} y={380} size={84} bg="#0ea5e9" rotate={3}>So still</T></Pop>
  <Pop at={at("stone")}><T x={1600} y={180} size={66} color="#57534e" stroke rotate={4}>Like the stone!</T></Pop>
</>; };

// 54  "A blue butterfly fluttered down... and landed right on her nose!"  (close-up on her face)
const NOSE = vp(DEER_SIT, GY, 0.72, "left", 100, 124, 1);
const S54 = () => { const { at, frame } = useLine(); const p = ease(frame, at("fluttered"), Math.max(20, at("nose") - at("fluttered"))); return <>
  <Focus x={NOSE[0]} y={NOSE[1] + 40} to={2.2} dur={1}>
    <Hollow glow={0.8} />
    <DeerSits mood="neutral" look={[0, -0.4 - p * 0.4]} />
    <Flier from={[NOSE[0] - 260, NOSE[1] - 320]} to={[NOSE[0], NOSE[1] - 16]} p={p} c="#60a5fa" s={0.62} seed={2} />
  </Focus>
  <Pop at={at("nose")}><T x={400} y={190} size={68} bg="#3b82f6" rotate={-3}>On her nose!</T></Pop>
  <Sparkles x={960} y={420} at={at("nose")} spread={160} color="#93c5fd" />
</>; };

// 55  "Little Deer's eyes went wide. But she didn't move one bit."
const S55 = () => { const { at, frame } = useLine(); return <>
  <Focus x={NOSE[0]} y={NOSE[1] + 40} to={2.2} dur={1}>
    <Hollow glow={0.8} />
    <DeerSits mood={frame >= at("wide") ? "surprised" : "neutral"} look={[0, -0.8]} />
    <Bfly x={NOSE[0]} y={NOSE[1] - 16} c="#60a5fa" s={0.62} rest />
  </Focus>
  <Pop at={at("wide")}><T x={320} y={220} size={84} color="#2563eb" stroke rotate={-4}>Eyes wide!</T></Pop>
  <Pop at={at("bit")}><T x={1640} y={560} size={72} bg="#16a34a" rotate={3}>Not one bit!</T></Pop>
</>; };

// 56  "Then a yellow butterfly landed on her ear."
const SP = deerSpots(9);
const S56 = () => { const { at, frame } = useLine(); const p = ease(frame, 0, Math.max(20, at("ear"))); return <>
  <Focus x={NOSE[0]} y={NOSE[1] + 60} to={1.8} dur={1}>
    <Hollow glow={0.8} />
    <DeerSits mood="happy" look={[0.5, -0.6]} />
    <Bfly x={NOSE[0]} y={NOSE[1] - 16} c="#60a5fa" s={0.62} rest />
    <Flier from={[SP[1][0] + 380, SP[1][1] - 260]} to={SP[1]} p={p} c="#facc15" s={0.62} seed={3} />
  </Focus>
  <Pop at={at("yellow")}><T x={340} y={230} size={74} bg="#ca8a04" rotate={-3}>A yellow one!</T></Pop>
  <Pop at={at("ear")}><T x={1650} y={560} size={76} color="#ca8a04" stroke rotate={4}>On her ear!</T></Pop>
</>; };

// 57  "Then an orange one. And a purple one!"
const S57 = () => { const { at, frame } = useLine(); const a = ease(frame, at("orange") - 30, 40), b = ease(frame, at("purple") - 30, 40); return <>
  <Focus x={NOSE[0]} y={NOSE[1] + 120} to={1.6} dur={1}>
    <Hollow glow={0.8} />
    <DeerSits mood="happy" look={[0, -0.3]} />
    <Resting spots={SP.slice(0, 2)} s={0.62} />
    <Flier from={[SP[4][0] - 420, SP[4][1] - 300]} to={SP[4]} p={a} c="#fb923c" s={0.62} seed={4} />
    <Flier from={[SP[3][0] + 300, SP[3][1] - 360]} to={SP[3]} p={b} c="#a78bfa" s={0.62} seed={5} />
  </Focus>
  <Pop at={at("orange")}><T x={480} y={240} size={90} bg="#ea580c" rotate={-3}>Orange!</T></Pop>
  <Pop at={at("purple")}><T x={1500} y={240} size={90} bg="#7c3aed" rotate={3}>Purple!</T></Pop>
</>; };

// 58  "Soon, butterflies were resting all over Little Deer's back!"
const S58 = () => { const { at, frame } = useLine(); const p = ease(frame, 0, Math.max(30, at("back"))); return <>
  <Focus x={DEER_SIT} y={560} to={1.3} dur={1}>
    <Hollow glow={1} />
    <DeerSits mood="excited" look={[0, -0.3]} />
    <Resting spots={[SP[0], SP[1], SP[3], SP[4]]} s={0.62} colors={["#60a5fa", "#facc15", "#a78bfa", "#fb923c"]} />
    {[2, 5, 6, 7, 8].map((k, i) => <Flier key={k} from={[SP[k][0] + (i % 2 ? 500 : -500), SP[k][1] - 400 - i * 30]} to={SP[k]} p={clamp01(p * 1.3 - i * 0.07)} c={BCOL[(k + 2) % BCOL.length]} s={0.62} seed={k} />)}
  </Focus>
  <Pop at={at("soon")}><T x={520} y={230} size={90} bg="#db2777" rotate={-3}>So many!</T></Pop>
  <Sparkles x={DEER_SIT} y={400} at={at("back")} spread={260} />
</>; };

// The sitting deer covered in butterflies (used from line 59 on).
const COVER_COLS = ["#60a5fa", "#facc15", "#fb7185", "#a78bfa", "#fb923c", "#34d399", "#f472b6", "#60a5fa", "#facc15"];
const Covered: React.FC<{ mood?: Mood; look?: P; glow?: number; talk?: boolean }> = ({ mood = "happy", look = [-0.4, 0], glow = 1 }) => <>
  <DeerSits mood={mood} look={look} />
  <Resting spots={SP} s={0.66} colors={COVER_COLS} />
</>;

// 59  Rocky: "Look! Little Deer is covered in butterflies!"
const S59 = () => { const { at } = useLine(); return <>
  <Hollow glow={1} />
  <Covered />
  <Rocky x={560} size={0.76} mood="surprised" pose="point" look={[1, -0.1]} />
  <Bobo x={300} size={0.7} mood="surprised" look={[1, 0]} />
  <Fizz x={820} size={0.7} mood="surprised" look={[1, 0]} />
  <Pop at={at("look")}><T x={560} y={170} size={100} color="#64748b" stroke rotate={-4}>Look!</T></Pop>
  <Pop at={at("covered")}><T x={960} y={330} size={66} bg="#db2777" rotate={3}>Covered in butterflies!</T></Pop>
</>; };

// 60  Little Deer: "Shh. Come closer. But very, very slowly."
const S60 = () => { const { at } = useLine(); return <>
  <Hollow glow={1} />
  <Covered look={[-1, 0]} />
  <Rocky x={560} size={0.7} mood="surprised" look={[1, 0]} />
  <Bobo x={300} size={0.7} mood="happy" look={[1, 0]} />
  <Fizz x={820} size={0.7} mood="happy" look={[1, 0]} />
  <Pop at={at("shh")}><T x={1100} y={190} size={110} color="#0ea5e9" stroke rotate={-3}>Shh...</T></Pop>
  <Pop at={at("slowly")}><T x={600} y={260} size={70} bg="#16a34a" rotate={2}>Very, very slowly</T></Pop>
</>; };

// 61  Little Deer: "Soft steps. Slow breaths. And stay very still."  (the butterfly secret, three rules)
const Rule: React.FC<{ x: number; y: number; at: number; icon: React.ReactNode; label: string; color: string; sc?: number }> = ({ x, y, at, icon, label, color, sc = 1 }) => (
  <Pop at={at}><div style={{ position: "absolute", left: x - 190, top: y - 150, width: 380, height: 300, borderRadius: 44, transform: `scale(${sc})`, background: "white", border: `8px solid ${color}`, boxShadow: "0 12px 0 rgba(0,0,0,0.12)" }}>
    <div style={{ position: "absolute", left: 0, top: 20, width: 380, height: 180 }}>{icon}</div>
    <div style={{ position: "absolute", left: 0, bottom: 18, width: 380, textAlign: "center", fontFamily: "Rubik", fontWeight: 900, fontSize: 56, color }}>{label}</div>
  </div></Pop>
);
const StepsIcon = () => <svg width={380} height={180}>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${110 + i * 80} ${130 - (i % 2) * 40}) scale(0.7)`}><ellipse cx={0} cy={0} rx={22} ry={30} fill="#86efac" stroke="#16a34a" strokeWidth={4} />{[-14, 0, 14].map((tx) => <circle key={tx} cx={tx} cy={-42} r={8} fill="#86efac" stroke="#16a34a" strokeWidth={3} />)}</g>)}</svg>;
const BreathIcon = () => { const f = useCurrentFrame(); const s = 1 + Math.sin(f / 20) * 0.15; return <svg width={380} height={180}><g transform={`translate(190 90) scale(${s})`}><path d="M-80 10 Q-60 -40 -10 -30 Q20 -60 60 -30 Q100 -20 90 20 Q80 50 30 40 Q0 60 -40 40 Q-90 40 -80 10 Z" fill="#e0f2fe" stroke="#38bdf8" strokeWidth={6} /></g></svg>; };
const StillIcon = () => <svg width={380} height={180}><g transform="translate(190 100)"><path d="M-90 40 Q-100 -40 -20 -60 Q60 -70 90 -10 Q110 30 90 40 Z" fill="#a8a29e" stroke="#57534e" strokeWidth={6} /><path d="M-40 -30 Q-10 -48 30 -44" stroke="#e7e5e4" strokeWidth={10} fill="none" strokeLinecap="round" /></g></svg>;
const S61 = () => { const { at } = useLine(); return <>
  <Hollow glow={1} />
  <Close to={1} at={0} dur={1}><Covered look={[-0.8, -0.3]} /></Close>
  <Rule sc={0.9} x={260} y={330} at={at("soft")} icon={<StepsIcon />} label="Soft steps" color="#16a34a" />
  <Rule sc={0.9} x={640} y={330} at={at("slow")} icon={<BreathIcon />} label="Slow breaths" color="#0ea5e9" />
  <Rule sc={0.9} x={1020} y={330} at={at("still")} icon={<StillIcon />} label="Stay still" color="#7c3aed" />
</>; };

// 62  "So her friends tiptoed. Step... step... step."
const S62 = () => { const { at, frame } = useLine(); const k = [1, 2, 3].reduce((acc, n) => acc + ease(frame, at("step", n), 16), 0) + ease(frame, at("tiptoed"), 16); return <>
  <Hollow glow={1} />
  <Covered look={[-1, 0]} />
  <div style={{ ...FULL, transform: `translateX(${k * 70}px)` }}>
    <Bobo x={300} size={0.7} mood="thinking" pose="think" look={[1, 0.3]} />
    <Rocky x={520} size={0.68} mood="thinking" look={[1, 0.3]} />
    <Fizz x={720} size={0.68} mood="thinking" look={[1, 0.3]} />
  </div>
  {[1, 2, 3].map((n) => <Show key={n} at={at("step", n)}><Pop at={at("step", n)}><T x={460 + n * 230} y={180 + (n % 2) * 70} size={74} color="#16a34a" stroke rotate={n * 3 - 6}>Step...</T></Pop></Show>)}
  <Pop at={at("tiptoed")}><T x={420} y={200} size={70} bg="#16a34a" rotate={-3}>Tiptoe!</T></Pop>
</>; };

// 63  "Rocky tried not to bounce. Fizz tried not to zoom."
const S63 = () => { const { at, frame } = useLine(); const wig = frame >= at("bounce") && frame < at("fizz") ? Math.sin(frame / 2) * 4 : 0; return <>
  <Hollow glow={1} />
  <Covered look={[-1, 0]} />
  <div style={{ ...FULL, transform: `translateY(${wig}px)` }}><Rocky x={620} size={0.76} mood="thinking" arms={[30, 30]} look={[1, 0.2]} /></div>
  <Fizz x={960} size={0.76} mood="thinking" arms={[20, 20]} look={[1, 0.2]} />
  <Pop at={at("bounce")}><T x={560} y={190} size={80} bg="#64748b" rotate={-3}>No bouncing!</T></Pop>
  <Pop at={at("zoom")}><T x={1000} y={300} size={80} bg="#ea580c" rotate={3}>No zooming!</T></Pop>
</>; };

// 64  "And Bobo did not step on a single leaf."
const S64 = () => { const { at, frame } = useLine(); const p = ease(frame, 0, 120); return <>
  <Hollow glow={1} />
  <Covered look={[-1, 0]} />
  <Leaf x={640} y={GY + 4} s={0.9} /><Leaf x={820} y={GY + 10} s={0.8} rot={20} /><Leaf x={980} y={GY + 2} s={0.9} rot={-30} />
  <Bobo x={560 + p * 340} y={GY - Math.abs(Math.sin(frame / 10)) * 30} size={0.76} mood="thinking" pose="think" look={[0.3, 0.8]} />
  <Pop at={at("single")}><T x={760} y={200} size={80} bg="#a16207" rotate={-3}>Not one crunch!</T></Pop>
</>; };

// 65  "They sat down beside Little Deer, as quiet as can be."
const Row: React.FC<{ bobo?: Who; rocky?: Who; fizz?: Who }> = ({ bobo = {}, rocky = {}, fizz = {} }) => <>
  <Sit x={700}><Bobo x={700} size={0.68} mood="happy" look={[1, -0.1]} {...bobo} /></Sit>
  <Sit x={920}><Rocky x={920} size={0.64} mood="happy" look={[1, -0.1]} {...rocky} /></Sit>
  <Sit x={1140}><Fizz x={1140} size={0.64} mood="happy" look={[1, -0.1]} {...fizz} /></Sit>
</>;
const S65 = () => { const { at } = useLine(); return <>
  <Hollow glow={1} />
  <Covered look={[-1, 0]} />
  <Row />
  <Pop at={at("quiet")}><T x={900} y={200} size={84} bg="#0ea5e9" rotate={-3}>Quiet as can be</T></Pop>
</>; };

// 66  "A butterfly landed on Bobo's paw. Another landed on Fizz's tail."
const BOBO_PAW = vp(700, GY, 0.68, "right", 150, 226, 1);
const FIZZ_TAIL = vp(1140, GY, 0.64, "right", 186, 150, 1);
const ROCKY_EAR = vp(920, GY, 0.64, "right", 130, 0, 1);
const S66 = () => { const { at, frame } = useLine(); const a = ease(frame, at("butterfly") - 10, Math.max(20, at("paw") - at("butterfly") + 10)), b = ease(frame, at("another"), Math.max(20, at("tail") - at("another"))); return <>
  <Hollow glow={1} />
  <Covered look={[-1, 0]} />
  <Row bobo={{ mood: a >= 1 ? "excited" : "happy", look: [0.6, 0.8] }} fizz={{ mood: b >= 1 ? "excited" : "happy", look: [1, 0] }} />
  <Flier from={[BOBO_PAW[0] - 300, BOBO_PAW[1] - 400]} to={[BOBO_PAW[0], BOBO_PAW[1] - 20]} p={a} c="#34d399" s={0.7} seed={1} />
  <Flier from={[FIZZ_TAIL[0] - 200, FIZZ_TAIL[1] - 420]} to={[FIZZ_TAIL[0], FIZZ_TAIL[1] - 20]} p={b} c="#f472b6" s={0.7} seed={2} />
  <Pop at={at("paw")}><T x={560} y={210} size={78} bg="#2563eb" rotate={-3}>On Bobo's paw!</T></Pop>
  <Pop at={at("tail")}><T x={1200} y={170} size={78} bg="#ea580c" rotate={3}>On Fizz's tail!</T></Pop>
</>; };

// 67  Rocky: "One is on my ear! It tickles!"
const S67 = () => { const { at, frame } = useLine(); const p = ease(frame, 0, Math.max(20, at("ear"))); return <>
  <Close to={1.5} cx={920} cy={500} at={0} dur={1}>
    <Hollow glow={1} />
    <Covered look={[-1, 0]} />
    <Row rocky={{ mood: frame >= at("tickles") ? "excited" : "surprised", look: [0.4, -0.8] }} />
    <Resting spots={[[BOBO_PAW[0], BOBO_PAW[1] - 20], [FIZZ_TAIL[0], FIZZ_TAIL[1] - 20]]} s={0.7} colors={["#34d399", "#f472b6"]} />
    <Flier from={[ROCKY_EAR[0] + 300, ROCKY_EAR[1] - 300]} to={ROCKY_EAR} p={p} c="#fb923c" s={0.7} seed={3} />
  </Close>
  <Pop at={at("ear")}><T x={500} y={220} size={84} bg="#64748b" rotate={-3}>On my ear!</T></Pop>
  <Pop at={at("tickles")}><T x={1450} y={230} size={96} color="#db2777" stroke rotate={4}>It tickles!</T></Pop>
</>; };

// The whole quiet group, butterflies on everyone (used from 68 on).
const Group: React.FC<{ deer?: Mood; bobo?: Who; rocky?: Who; fizz?: Who; deerLook?: P }> = ({ deer = "happy", bobo, rocky, fizz, deerLook = [-1, 0] }) => <>
  <Covered mood={deer} look={deerLook} />
  <Row bobo={bobo} rocky={rocky} fizz={fizz} />
  <Resting spots={[[BOBO_PAW[0], BOBO_PAW[1] - 20], [FIZZ_TAIL[0], FIZZ_TAIL[1] - 20], ROCKY_EAR]} s={0.7} colors={["#34d399", "#f472b6", "#fb923c"]} />
</>;

// 68  "Nobody touched the butterflies. They just watched and smiled."
const S68 = () => { const { at } = useLine(); return <>
  <Hollow glow={1} />
  <Group />
  <Pop at={at("touched")}><T x={900} y={180} size={80} bg="#16a34a" rotate={-3}>No touching</T></Pop>
  <Pop at={at("watched")}><T x={900} y={330} size={84} color="#db2777" stroke rotate={2}>Just watch and smile!</T></Pop>
  <Hearts x={900} y={480} at={at("smiled")} count={4} />
</>; };

// 69  Bobo: "Did you know? Butterflies can taste with their feet!"
const S69 = () => { const { at } = useLine(); return <>
  <Hollow glow={1} />
  <Group bobo={{ mood: "excited", pose: "point", look: [1, -0.4] }} />
  <Lens x={360} y={360} r={210} at={at("taste")}>
    <Bloom heads={[[210, 290]]} color="#f472b6" ground={460} r={70} />
    <Bfly x={210} y={200} c="#60a5fa" s={2.4} rest />
    <svg width={420} height={420} style={FULL}>{[-1, 1].map((k) => <g key={k}><path d={`M${210 + k * 8} 240 l${k * 26} 34`} stroke="#334155" strokeWidth={5} strokeLinecap="round" /></g>)}</svg>
  </Lens>
  <Pop at={at("know")}><T x={900} y={160} size={80} bg="#2563eb" rotate={-3}>Did you know?</T></Pop>
  <Pop at={at("feet")}><T x={1300} y={330} size={74} color="#7c3aed" stroke rotate={3}>They taste with their feet!</T></Pop>
</>; };

// 70  Fizz: "Then this one is tasting my tail!"
const S70 = () => { const { at } = useLine(); return <>
  <Close to={2} cx={FIZZ_TAIL[0] - 60} cy={FIZZ_TAIL[1] + 20} at={0} dur={1}>
    <Hollow glow={1} />
    <Group fizz={{ mood: "excited", look: [1, -0.2] }} />
  </Close>
  <Pop at={at("tasting")}><T x={500} y={220} size={90} bg="#ea580c" rotate={-3}>Tasting my tail!</T></Pop>
  <Pop at={at("tail")}><T x={500} y={400} size={80} color="#f97316" stroke rotate={3}>Hee hee!</T></Pop>
</>; };

// 71  "Everyone giggled, very, very softly."
const S71 = () => { const { at } = useLine(); return <>
  <Hollow glow={1} />
  <Group deer="excited" bobo={{ mood: "excited" }} rocky={{ mood: "excited" }} fizz={{ mood: "excited" }} />
  <Pop at={at("giggled")}><T x={760} y={200} size={84} color="#db2777" stroke rotate={-3}>Hee hee hee!</T></Pop>
  <Pop at={at("softly")}><T x={1100} y={330} size={66} bg="#a78bfa" rotate={3}>Very softly</T></Pop>
</>; };

// 72  Bobo: "Little Deer, you are good at something!"
const S72 = () => { const { at } = useLine(); return <>
  <Hollow glow={1} />
  <Group bobo={{ mood: "excited", pose: "point", look: [1, -0.3] }} deerLook={[-1, -0.1]} />
  <Pop at={at("good")}><T x={900} y={190} size={90} bg="#2563eb" rotate={-3}>You ARE good at something!</T></Pop>
  <Sparkles x={DEER_SIT} y={460} at={at("good")} spread={240} />
</>; };

// 73  Fizz: "You're the best at being gentle!"
const S73 = () => { const { at } = useLine(); return <>
  <Hollow glow={1} />
  <Group fizz={{ mood: "excited", pose: "point", look: [1, -0.2] }} deer="excited" />
  <Pop at={at("best")}><T x={900} y={190} size={90} bg="#ea580c" rotate={3}>The best at being gentle!</T></Pop>
  <Hearts x={DEER_SIT} y={430} at={at("gentle")} count={4} />
</>; };

// 74  Rocky: "And calm, and still! The butterflies feel safe with you."
const S74 = () => { const { at } = useLine(); return <>
  <Hollow glow={1} />
  <Group rocky={{ mood: "excited", look: [1, -0.2] }} deer="excited" />
  <Pop at={at("calm")}><T x={520} y={200} size={84} bg="#16a34a" rotate={-3}>Calm!</T></Pop>
  <Pop at={at("still")}><T x={860} y={200} size={84} bg="#0ea5e9" rotate={3}>Still!</T></Pop>
  <Pop at={at("safe")}><T x={760} y={360} size={74} color="#db2777" stroke rotate={-2}>They feel safe with you</T></Pop>
  <Hearts x={DEER_SIT} y={420} at={at("safe")} count={5} />
</>; };

// 75  "Little Deer's cheeks turned pink. She smiled her biggest smile."  (close-up)
const S75 = () => { const { at, frame } = useLine(); const p = ease(frame, at("pink"), 30); return <>
  <Focus x={NOSE[0]} y={NOSE[1] + 60} to={2} dur={1}>
    <Hollow glow={1} />
    <Covered mood={frame >= at("smiled") ? "excited" : "happy"} look={[0, 0]} />
    <Blush x={DEER_SIT} size={0.72} face="left" p={p} sit={1} />
  </Focus>
  <Pop at={at("pink")}><T x={340} y={240} size={76} bg="#db2777" rotate={-3}>Pink cheeks!</T></Pop>
  <Pop at={at("biggest")}><T x={1640} y={560} size={72} color="#db2777" stroke rotate={4}>Biggest smile!</T></Pop>
  <Hearts x={960} y={500} at={at("smiled")} count={4} />
</>; };

// 76  Little Deer: "I don't have to be like anyone else. I can just be me!"  (she stands, the butterflies flutter up around her)
const S76 = () => { const { at, frame } = useLine(); const up = frame >= at("can"); return <>
  <Hollow glow={1} />
  <Row bobo={{ mood: "excited", pose: up ? "cheer" : "idle" }} rocky={{ mood: "excited", pose: up ? "cheer" : "idle" }} fizz={{ mood: "excited", pose: up ? "cheer" : "idle" }} />
  {up ? <><Deer x={DEER_SIT} size={0.8} mood="excited" pose="cheer" look={[-0.3, -0.3]} face="left" jump={at("me")} /><Butterflies cx={DEER_SIT} cy={380} n={8} spread={260} at={at("can")} /></>
    : <Covered look={[-0.6, -0.2]} />}
  <Pop at={at("anyone")}><T x={760} y={180} size={70} bg="#7c3aed" rotate={-3}>I don't have to be like anyone else</T></Pop>
  <Pop at={at("me")}><T x={760} y={340} size={110} color="#db2777" stroke rotate={3}>I can be ME!</T></Pop>
  <Sparkles x={DEER_SIT} y={380} at={at("me")} spread={300} count={10} />
</>; };

// 77  "All morning long, Rocky jumped, Bobo climbed and Fizz zoomed."
const S77 = () => { const { at, frame } = useLine(); const z = at("zoomed"); const t = Math.max(0, frame - z) / 18; const fx = 1140 + Math.cos(t) * 260, dir = -Math.sin(t) >= 0 ? 1 : -1; return <>
  <Hollow />
  <Bobo x={LOG_X} y={frame >= at("climbed") ? GY - 84 : GY} size={0.7} mood="excited" pose={frame >= at("climbed") ? "cheer" : "idle"} look={[0.5, 0]} />
  <Rocky x={330} size={0.66} mood="excited" pose="cheer" look={[1, -0.3]} jump={at("jumped")} />
  {frame >= z && <Streaks x={fx} y={GY - 200} dir={dir} />}
  <Fizz x={frame >= z ? fx : 1140} y={GY} size={0.62} mood="excited" look={[dir, 0]} face={dir > 0 ? "right" : "left"} />
  <Butterflies cx={1400} cy={300} n={5} spread={300} />
  <Pop at={at("jumped")}><T x={330} y={170} size={74} bg="#64748b" rotate={-3}>Jump!</T></Pop>
  <Pop at={at("climbed")}><T x={760} y={170} size={74} bg="#2563eb" rotate={3}>Climb!</T></Pop>
  <Pop at={z}><T x={1200} y={170} size={74} bg="#ea580c" rotate={-3}>Zoom!</T></Pop>
</>; };

// 78  "And Little Deer taught everyone the butterfly secret."
const S78 = () => { const { at } = useLine(); return <>
  <Hollow glow={0.6} />
  <Deer x={1240} size={0.8} mood="happy" pose="open" look={[-1, 0]} face="left" />
  <Bfly x={vp(1240, GY, 0.8, "left", 100, 110)[0]} y={vp(1240, GY, 0.8, "left", 100, 110)[1] - 16} c="#60a5fa" s={0.66} rest />
  <Bobo x={440} size={0.68} mood="happy" look={[1, 0]} />
  <Rocky x={660} size={0.64} mood="happy" look={[1, 0]} />
  <Fizz x={880} size={0.64} mood="happy" look={[1, 0]} />
  <Pop at={at("butterfly")}><T x={760} y={140} size={84} bg="#7c3aed" rotate={-3}>The butterfly secret</T></Pop>
  <Sparkles x={760} y={200} at={at("secret")} spread={360} />
</>; };

// 79  Little Deer: "Soft steps, slow breaths, and stay very still!"  (everyone still, butterflies on everyone)
const S79 = () => { const { at } = useLine(); const all: P[] = [vp(440, GY, 0.68, "right", 100, 44), vp(660, GY, 0.64, "right", 74, 10), vp(880, GY, 0.64, "right", 150, 220), vp(1240, GY, 0.8, "left", 100, 110), vp(1240, GY, 0.8, "left", 160, 76), vp(1240, GY, 0.8, "left", 60, 200)]; return <>
  <Hollow glow={0.6} />
  <Deer x={1240} size={0.8} mood="happy" look={[-1, 0]} face="left" />
  <Bobo x={440} size={0.68} mood="happy" look={[1, -0.2]} />
  <Rocky x={660} size={0.64} mood="happy" look={[1, -0.2]} />
  <Fizz x={880} size={0.64} mood="happy" look={[1, -0.2]} />
  <Resting spots={all.map(([x, y]) => [x, y - 14] as P)} s={0.66} />
  <Rule sc={0.72} x={340} y={160} at={at("soft")} icon={<StepsIcon />} label="Soft steps" color="#16a34a" />
  <Rule sc={0.72} x={960} y={160} at={at("slow")} icon={<BreathIcon />} label="Slow breaths" color="#0ea5e9" />
  <Rule sc={0.72} x={1580} y={160} at={at("still")} icon={<StillIcon />} label="Stay still" color="#7c3aed" />
</>; };

// 80  Bobo: "Everyone has their own special something. And your special is just right!"  (the lesson)
const S80 = () => { const { at } = useLine(); return <>
  <Hollow glow={0.6} />
  <Bobo x={250} size={0.72} mood="excited" pose="cheer" look={[0.4, -0.2]} jump={at("right")} />
  <Deer x={1690} size={0.6} mood="excited" pose="cheer" look={[-1, -0.2]} face="left" />
  <Butterflies cx={1690} cy={420} n={5} spread={150} />
  <T x={1020} y={150} size={64} bg="#db2777" rotate={-2} at={at("everyone")}>Everyone has their own special something.</T>
  <Pop at={at("your")}><T x={1020} y={330} size={100} color="#7c3aed" stroke rotate={2}>Your special is just right!</T></Pop>
  <Sparkles x={1020} y={330} at={at("right")} spread={420} count={10} />
</>; };

// 81  Bobo: "Little explorers, what is YOUR special something?"
const S81 = () => { const { at } = useLine(); return <>
  <Hollow />
  <Bobo x={620} size={0.9} mood="excited" pose="point" look={[0, 0.4]} />
  <Pop at={at("your")}><T x={1300} y={190} size={100} bg="#7c3aed" rotate={-3}>And YOU?</T></Pop>
  <Pop at={at("special")}><T x={1300} y={360} size={76} color="#db2777" stroke rotate={2}>Your special something?</T></Pop>
  <Pop at={at("special")}><Icon name="star" x={1100} y={560} size={130} color="#facc15" /></Pop>
  <Pop at={at("special") + 8}><Icon name="heart" x={1300} y={570} size={130} color="#f43f5e" /></Pop>
  <Pop at={at("special") + 16}><Icon name="flower" x={1500} y={560} size={130} color="#f472b6" /></Pop>
</>; };

// 82  Bobo: "Bye-bye, little explorers! See you in the next story!"
const S82 = () => { const { at } = useLine(); return <>
  <Hollow />
  <TitleSign x={1380} y={290} />
  <Bobo x={640} size={0.86} mood="excited" pose="wave" look={[0.3, 0.2]} jump={at("next")} />
  <Deer x={330} size={0.66} mood="excited" pose="wave" look={[0.4, 0.2]} />
  <Butterflies cx={1050} cy={560} n={6} spread={300} />
  <Pop at={at("bye-bye")}><T x={1380} y={630} size={90} bg="#db2777" rotate={-2}>Bye-bye!</T></Pop>
  <Sparkles x={1380} y={290} at={at("story")} spread={380} count={10} />
</>; };

/* ============================== thumbnail art (no text) ============================== */

const ThumbArt: React.FC = () => {
  const x = 1380, y = GY + 230, size = 1.2;
  const spots = DEER_SPOTS.map(([vx, vy]) => vp(x, y, size, "left", vx, vy));
  return <>
    <Hollow glow={1} log={false} />
    <Butterflies cx={1300} cy={260} n={4} spread={360} />
    <Character id="deer" x={x} y={y} size={size} mood="excited" pose="open" look={[-0.4, -0.3]} face="left" />
    {spots.map(([bx, by], i) => <Bfly key={i} x={bx} y={by - 14} c={COVER_COLS[i]} s={0.8} rest seed={i} />)}
  </>;
};

export default episode({
  id: "x04",
  timing,
  world: "story",
  wide: true,
  accent: "#f472b6",
  flags: {},
  musicVolume: 0.1,
  thumb: { art: ThumbArt, title: "The Butterfly Secret", sub: "Little Deer's gift", side: "left", color: "#facc15" },
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27, S28, S29,
    S30, S31, S32, S33, S34, S35, S36, S37, S38, S39, S40, S41, S42, S43, S44, S45, S46, S47, S48, S49, S50, S51, S52, S53, S54, S55, S56, S57, S58, S59,
    S60, S61, S62, S63, S64, S65, S66, S67, S68, S69, S70, S71, S72, S73, S74, S75, S76, S77, S78, S79, S80, S81, S82],
});
