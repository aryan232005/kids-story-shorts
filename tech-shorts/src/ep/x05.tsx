// x05: Bobo the Story Explorer, Episode 5: "Mimi and the Star Pond | Full Story"  (16:9 long video, daily run 2026-12-20)
// Shooting Star Night in Bobo's back garden: Granny lets the friends stay up late, but a giant oak tree hides the sky.
// Rocky jumps (leaves... and one sleepy bird), Pip stretches her ears on tiptoes, Bobo's binoculars show one giant leaf.
// Shy Mimi has an idea, but her small voice gets lost twice. Her ears droop; one star winks through a gap in the leaves;
// she remembers Tula: "A small voice can share a big idea. Just take a big breath first." "Friends! I have an idea!"
// Everyone stops and listens: the meadow pond has no trees, and calm water is a mirror for the sky. With Granny's lantern
// they go together to the pond, sit with Tula on the grass (not too close to the water): stars up high, stars down low,
// and a shooting star zips across the sky AND the pond. Lesson: your ideas matter, say them out loud; good friends listen.
// Places (new): Bobo's back garden at NIGHT (cottage with a lit round window, giant oak, fence + gate) and the meadow
// pond under a starry night sky. Frame 1920x1080, feet on GY = 800, captions y 846-1046. Props for the Short (e21) are exported.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import timing from "../timing/x05.json";
import { episode, useLine, Character, Icon, Txt, Sparkles, Hearts, Move, Shake, Show, Pop, ease } from "../kit";
import type { Mood, Pose } from "../kit";
import { TitleSign, Notes } from "./x01";
import { Sit, vp } from "./x04";

const T: React.FC<React.ComponentProps<typeof Txt>> = (p) => <Txt maxWidth={1760} {...p} />;
const FULL: React.CSSProperties = { position: "absolute", inset: 0 };
const W = 1920, GY = 800;
const rnd = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export type P = [number, number];

type Who = Partial<{ x: number; y: number; size: number; mood: Mood; pose: Pose; look: P; face: "left" | "right"; holding: string; walk: boolean; jump: number; at: number; out: number; arms: [number, number]; earTilt: number; talk: boolean }>;
const BX = 600, PX = 840, RX = 1080, MX = 1420;
const Bobo: React.FC<Who> = (p) => <Character id="bobo" x={BX} y={GY} size={0.72} {...p} />;
const Pip: React.FC<Who> = (p) => <Character id="pip" x={PX} y={GY} size={0.66} {...p} />;
const Rocky: React.FC<Who> = (p) => <Character id="rocky" x={RX} y={GY} size={0.68} {...p} />;
const Mimi: React.FC<Who> = (p) => <Character id="mimi" x={MX} y={GY} size={0.68} {...p} />;
const Tula: React.FC<Who> = (p) => <Character id="tula" x={300} y={GY} size={0.62} {...p} />;

/** Close-up that brings (x, y) toward (tx, ty) at scale `to`, never showing past the frame edges. */
const Focus: React.FC<{ x: number; y: number; to: number; tx?: number; ty?: number; at?: number; dur?: number; children: React.ReactNode }> = ({ x, y, to, tx = 960, ty = 470, at = 0, dur = 1, children }) => {
  const f = useCurrentFrame(); const e = ease(f, at, dur); const s = 1 + (to - 1) * e;
  const cl = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
  const dx = cl(x + (tx - x) * e, W - (W - x) * s, x * s), dy = cl(y + (ty - y) * e, 1080 - (1080 - y) * s, y * s);
  return <AbsoluteFill style={{ transform: `translate(${dx - x}px, ${dy - y}px) scale(${s})`, transformOrigin: `${x}px ${y}px` }}>{children}</AbsoluteFill>;
};

/* ============================== exported props (also used in e21) ============================== */

/** Twinkling night stars scattered in a box (seeded, so they stay put). */
export const StarField: React.FC<{ x0?: number; y0?: number; w?: number; h?: number; n?: number; seed?: number; size?: number; color?: string }> = ({ x0 = 0, y0 = 0, w = W, h = 600, n = 60, seed = 1, size = 1, color = "#fef9c3" }) => {
  const f = useCurrentFrame();
  return <svg width={4000} height={4000} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
    {Array.from({ length: n }, (_, i) => {
      const x = x0 + rnd(i * 3 + seed) * w, y = y0 + rnd(i * 7 + seed * 2 + 1) * h, tw = 0.45 + 0.55 * Math.abs(Math.sin(f / (14 + (i % 5) * 4) + i));
      const big = i % 6 === 0, r = (big ? 13 : 4 + (i % 3) * 2) * size;
      return big
        ? <path key={i} transform={`translate(${x} ${y}) scale(${(0.75 + tw * 0.35) * size})`} d="M0 -14 L3.5 -3.5 L14 0 L3.5 3.5 L0 14 L-3.5 3.5 L-14 0 L-3.5 -3.5 Z" fill={color} opacity={0.6 + tw * 0.4} />
        : <circle key={i} cx={x} cy={y} r={r * 0.6} fill={color} opacity={0.35 + tw * 0.65} />;
    })}
  </svg>;
};

/** A round, bright moon with a soft glow. */
export const Moon: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 70 }) => {
  const f = useCurrentFrame();
  return <>
    <div style={{ position: "absolute", left: x - r * 2.2, top: y - r * 2.2, width: r * 4.4, height: r * 4.4, borderRadius: "50%", background: "radial-gradient(circle, rgba(254,249,195,0.45) 0%, rgba(254,249,195,0) 60%)", opacity: 0.85 + Math.sin(f / 30) * 0.15 }} />
    <svg width={r * 2} height={r * 2} viewBox="-50 -50 100 100" style={{ position: "absolute", left: x - r, top: y - r }}>
      <circle r={48} fill="#fef9c3" stroke="#fde68a" strokeWidth={3} />
      <circle cx={-14} cy={-12} r={9} fill="#fde68a" /><circle cx={16} cy={8} r={12} fill="#fde68a" /><circle cx={-6} cy={22} r={6} fill="#fde68a" />
    </svg>
  </>;
};

/** A shooting star streaking from `from` to `to`, starting at local frame `at` (head + glowing tail, fades out). */
export const ShootingStar: React.FC<{ from: P; to: P; at: number; dur?: number; width?: number; map?: (p: P) => P; opacity?: number }> = ({ from, to, at, dur = 36, width = 10, map, opacity = 1 }) => {
  const f = useCurrentFrame(); if (f < at || f > at + dur + 24) return null;
  const p = clamp01((f - at) / dur), fade = f > at + dur ? 1 - (f - at - dur) / 24 : 1;
  const m = map ?? ((q: P) => q);
  const pt = (t: number): P => m([from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t]);
  const [hx, hy] = pt(p), [tx, ty] = pt(Math.max(0, p - 0.35));
  return <svg width={4000} height={4000} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none", opacity: fade * opacity }}>
    <defs><linearGradient id={`ss${at}${from[0]}${map ? "m" : ""}`} gradientUnits="userSpaceOnUse" x1={tx} y1={ty} x2={hx} y2={hy}><stop offset="0" stopColor="#fef9c3" stopOpacity={0} /><stop offset="1" stopColor="#fffbeb" stopOpacity={1} /></linearGradient></defs>
    <line x1={tx} y1={ty} x2={hx} y2={hy} stroke={`url(#ss${at}${from[0]}${map ? "m" : ""})`} strokeWidth={width} strokeLinecap="round" />
    <circle cx={hx} cy={hy} r={width * 1.6} fill="#fffbeb" />
    <circle cx={hx} cy={hy} r={width * 3.4} fill="#fef08a" opacity={0.35} />
  </svg>;
};

/** Bobo's binoculars. (x, y) = centre. */
export const Binocs: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <svg width={200 * s} height={140 * s} viewBox="-100 -70 200 140" style={{ position: "absolute", left: x - 100 * s, top: y - 70 * s, overflow: "visible", transform: `rotate(${rot}deg)` }}>
    {[-1, 1].map((k) => <g key={k}>
      <rect x={k * 46 - 34} y={-50} width={68} height={100} rx={22} fill="#334155" stroke="#0f172a" strokeWidth={6} />
      <circle cx={k * 46} cy={-40} r={30} fill="#38bdf8" stroke="#0f172a" strokeWidth={6} />
      <circle cx={k * 46 - 10} cy={-48} r={8} fill="white" opacity={0.8} />
    </g>)}
    <rect x={-14} y={-24} width={28} height={30} rx={6} fill="#facc15" stroke="#0f172a" strokeWidth={5} />
  </svg>
);

/** A glowing lantern ball of light (put it where the lantern is). */
export const Glow: React.FC<{ x: number; y: number; r?: number; o?: number }> = ({ x, y, r = 240, o = 1 }) => {
  const f = useCurrentFrame();
  return <div style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: "50%", background: "radial-gradient(circle, rgba(253,224,71,0.55) 0%, rgba(253,186,116,0.25) 35%, rgba(253,186,116,0) 70%)", opacity: o * (0.88 + Math.sin(f / 9) * 0.12), pointerEvents: "none" }} />;
};

/** A little round sleepy bird on a branch end. sleepy 0..1 (eyes shut), yawn = local frame of a big yawn. */
export const SleepyBird: React.FC<{ x: number; y: number; s?: number; yawn?: number; tuck?: number }> = ({ x, y, s = 1, yawn, tuck = 0 }) => {
  const f = useCurrentFrame();
  const y1 = yawn !== undefined && f >= yawn && f < yawn + 70 ? Math.sin(((f - yawn) / 70) * Math.PI) : 0;
  return <svg width={180 * s} height={150 * s} viewBox="-90 -100 180 150" style={{ position: "absolute", left: x - 90 * s, top: y - 100 * s, overflow: "visible" }}>
    <path d="M-90 30 Q0 18 90 34" stroke="#713f12" strokeWidth={12} fill="none" strokeLinecap="round" />
    <ellipse cx={0} cy={-10 + tuck * 6} rx={46} ry={38} fill="#93c5fd" stroke="#1e3a8a" strokeWidth={4} />
    <path d="M-14 -14 Q-40 -30 -52 -4 Q-34 8 -14 2 Z" fill="#60a5fa" stroke="#1e3a8a" strokeWidth={3} />
    {tuck < 0.5 && <>
      <path d={`M10 ${-24} q8 6 16 0`} stroke="#1e293b" strokeWidth={4} fill="none" strokeLinecap="round" />
      {y1 > 0.05 ? <ellipse cx={44} cy={-12} rx={8} ry={4 + y1 * 10} fill="#f97316" stroke="#9a3412" strokeWidth={2} /> : <path d="M38 -16 L54 -10 L38 -4 Z" fill="#f97316" />}
    </>}
    <path d="M-10 26 v10 M8 26 v10" stroke="#f97316" strokeWidth={4} />
    <text x={46} y={-56 - (f % 60) / 3} fontFamily="Rubik" fontWeight={900} fontSize={30} fill="#e0e7ff" opacity={0.9}>z</text>
    <text x={64} y={-76 - (f % 60) / 4} fontFamily="Rubik" fontWeight={900} fontSize={22} fill="#e0e7ff" opacity={0.7}>z</text>
  </svg>;
};

/** One big oak leaf (for the binocular view). (x, y) = centre. */
export const BigLeaf: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = -20 }) => (
  <svg width={600 * s} height={400 * s} viewBox="-300 -200 600 400" style={{ position: "absolute", left: x - 300 * s, top: y - 200 * s, overflow: "visible", transform: `rotate(${rot}deg)` }}>
    <path d="M-270 0 Q-240 -70 -180 -60 Q-170 -130 -100 -110 Q-60 -170 0 -120 Q60 -170 100 -110 Q170 -130 180 -60 Q240 -70 270 0 Q240 70 180 60 Q170 130 100 110 Q60 170 0 120 Q-60 170 -100 110 Q-170 130 -180 60 Q-240 70 -270 0 Z" fill="#22c55e" stroke="#14532d" strokeWidth={10} />
    <path d="M-280 0 H260 M-140 0 l-30 -70 M-40 0 l-20 -90 M60 0 l10 -90 M150 0 l20 -70 M-140 0 l-30 70 M-40 0 l-20 90 M60 0 l10 90 M150 0 l20 70" stroke="#15803d" strokeWidth={8} fill="none" strokeLinecap="round" />
  </svg>
);

/** Thought panel with a picture in it (rounded card + little circles down to the thinker). */
export const Thought: React.FC<{ x: number; y: number; w?: number; h?: number; at?: number; tail?: P; children: React.ReactNode }> = ({ x, y, w = 360, h = 300, at = 0, tail, children }) => {
  const f = useCurrentFrame(); if (f < at) return null; const p = clamp01((f - at) / 10);
  return <div style={{ ...FULL, opacity: p }}>
    {tail && [0, 1].map((k) => <div key={k} style={{ position: "absolute", left: tail[0] + (x - tail[0]) * (0.25 + k * 0.3) - (18 - k * 4), top: tail[1] + (y + h / 2 - tail[1]) * (0.25 + k * 0.3) - (18 - k * 4), width: 36 - k * 8, height: 36 - k * 8, borderRadius: "50%", background: "white", border: "5px solid #c7d2fe" }} />)}
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: 60, background: "#eef2ff", border: "7px solid #c7d2fe", overflow: "hidden", transform: `scale(${0.7 + 0.3 * p})` }}>
      <div style={{ position: "relative", width: w, height: h }}>{children}</div>
    </div>
  </div>;
};

/** Pink blush on a character's cheeks (grows with p). */
const Blush: React.FC<{ x: number; size: number; face: "left" | "right"; p: number; sit?: number }> = ({ x, size, face, p, sit = 0 }) => (
  <>{[[62, 126], [138, 126]].map(([vx, vy], i) => { const [bx, by] = vp(x, GY, size, face, vx, vy, sit); const r = 22 * size * 2.6 * 0.5 * (0.5 + p); return <div key={i} style={{ position: "absolute", left: bx - r, top: by - r * 0.6, width: r * 2, height: r * 1.2, borderRadius: "50%", background: "#f472b6", opacity: 0.55 * p }} />; })}</>
);

/* ============================== the places ============================== */

const NIGHT_SKY = "linear-gradient(180deg, #0b1340 0%, #1e1b6b 55%, #3730a3 100%)";
const OAK_X = 1000, GATE_X = 1760, HOUSE_X = 230;
/** Blobs of the oak's crown: [cx, cy, r]. */
const CROWN: [number, number, number][] = [[520, 150, 190], [700, 60, 210], [900, 130, 230], [1110, 40, 220], [1300, 150, 220], [1480, 70, 200], [1600, 220, 160], [420, 300, 150], [640, 300, 190], [880, 330, 190], [1120, 320, 200], [1360, 330, 190], [1560, 360, 140], [760, 200, 200], [1220, 210, 210]];
export const GAP: P = [1180, 150];

/** The giant oak: trunk + leafy crown covering nearly the whole sky. gap = a tiny hole with one star (glint 0..1). */
const Oak: React.FC<{ gap?: number }> = ({ gap = 0 }) => {
  const f = useCurrentFrame(); const sw = Math.sin(f / 50) * 4;
  return <svg width={W} height={1080} style={{ ...FULL, overflow: "visible" }}>
    <path d={`M${OAK_X - 90} ${GY + 6} Q${OAK_X - 60} 600 ${OAK_X - 70} 420 L${OAK_X + 70} 420 Q${OAK_X + 60} 600 ${OAK_X + 100} ${GY + 6} Z`} fill="#5b3a1e" stroke="#2e1a0b" strokeWidth={8} />
    <path d={`M${OAK_X - 20} 700 q10 -60 -6 -120 M${OAK_X + 30} 640 q-8 -50 8 -100`} stroke="#3f2612" strokeWidth={7} fill="none" strokeLinecap="round" />
    <g transform={`translate(${sw} 0)`}>
      {CROWN.map(([cx, cy, r], i) => <circle key={`d${i}`} cx={cx} cy={cy + 14} r={r} fill="#0f3d22" />)}
      {CROWN.map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r - 6} fill={i % 3 === 0 ? "#166534" : i % 3 === 1 ? "#15803d" : "#14532d"} />)}
      {Array.from({ length: 46 }, (_, i) => { const [cx, cy, r] = CROWN[i % CROWN.length]; const a = rnd(i) * Math.PI * 2, d = rnd(i + 5) * r * 0.75; return <ellipse key={`l${i}`} cx={cx + Math.cos(a) * d} cy={cy + Math.sin(a) * d} rx={22} ry={12} transform={`rotate(${rnd(i + 2) * 180} ${cx + Math.cos(a) * d} ${cy + Math.sin(a) * d})`} fill="#22c55e" opacity={0.55} />; })}
      {gap > 0 && <><circle cx={GAP[0]} cy={GAP[1]} r={46} fill="#1e1b6b" stroke="#14532d" strokeWidth={8} />
        <path transform={`translate(${GAP[0]} ${GAP[1]}) scale(${0.9 + 0.5 * gap * Math.abs(Math.sin(f / 10))})`} d="M0 -26 L6 -6 L26 0 L6 6 L0 26 L-6 6 L-26 0 L-6 -6 Z" fill="#fef9c3" /></>}
    </g>
  </svg>;
};

/** Bobo's cottage with a round lit window. granny = Granny Bear waving in the window. */
const Cottage: React.FC<{ granny?: boolean; grannyPose?: Pose; grannyMood?: Mood }> = ({ granny, grannyPose = "wave", grannyMood = "happy" }) => (
  <>
    <svg width={W} height={1080} style={FULL}>
      <rect x={HOUSE_X - 200} y={400} width={400} height={400} rx={14} fill="#c08457" stroke="#6b3e1d" strokeWidth={8} />
      {Array.from({ length: 6 }, (_, i) => <line key={i} x1={HOUSE_X - 196} y1={460 + i * 60} x2={HOUSE_X + 196} y2={460 + i * 60} stroke="#a16a3f" strokeWidth={4} />)}
      <path d={`M${HOUSE_X - 250} 420 L${HOUSE_X} 200 L${HOUSE_X + 250} 420 Z`} fill="#b91c1c" stroke="#7f1d1d" strokeWidth={9} strokeLinejoin="round" />
      <rect x={HOUSE_X + 90} y={230} width={50} height={90} fill="#78350f" stroke="#451a03" strokeWidth={5} />
      <circle cx={HOUSE_X - 60} cy={540} r={86} fill="#fde047" stroke="#6b3e1d" strokeWidth={10} />
      <rect x={HOUSE_X + 60} y={620} width={110} height={180} rx={50} fill="#7c2d12" stroke="#451a03" strokeWidth={6} />
      <circle cx={HOUSE_X + 148} cy={715} r={8} fill="#facc15" />
    </svg>
    <div style={{ position: "absolute", left: HOUSE_X - 60 - 80, top: 540 - 80, width: 160, height: 160, borderRadius: "50%", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle, #fef9c3 0%, #fde047 80%)" }} />
      {granny && <Character id="granny" x={80} y={300} size={0.4} mood={grannyMood} pose={grannyPose} specs="eyes" look={[0.6, 0.2]} />}
    </div>
    <svg width={W} height={1080} style={FULL}><path d={`M${HOUSE_X - 60} 454 V626 M${HOUSE_X - 146} 540 H${HOUSE_X + 26}`} stroke="#6b3e1d" strokeWidth={8} /></svg>
  </>
);

/** Bobo's back garden at night: sky strips with stars + moon, cottage (left), giant oak (middle), fence + gate (right). */
const Garden: React.FC<{ gap?: number; granny?: boolean; grannyPose?: Pose; gate?: number; glow?: number; moon?: boolean }> = ({ gap = 0, granny, grannyPose, gate = 0, glow = 0, moon = true }) => (
  <AbsoluteFill>
    <div style={{ ...FULL, background: NIGHT_SKY }} />
    <StarField x0={0} y0={20} w={W} h={560} n={80} seed={3} />
    {moon && <Moon x={1810} y={120} r={62} />}
    <svg width={W} height={1080} style={FULL}>
      <path d="M-50 640 Q500 560 1000 620 Q1500 560 1970 630 V1080 H-50 Z" fill="#1f5135" />
      <path d="M-50 700 Q960 670 1970 700 V1080 H-50 Z" fill="#166534" />
      <path d="M1100 1080 Q1300 860 1700 780 L1830 780 Q1500 880 1380 1080 Z" fill="#a3a07a" opacity={0.35} />
      {Array.from({ length: 34 }, (_, i) => { const gx = rnd(i + 40) * W, gy = 720 + rnd(i + 70) * 110; return <path key={i} d={`M${gx - 9} ${gy} l5 -18 l5 13 l5 -16 l5 21`} fill="#15803d" stroke="#14532d" strokeWidth={2} />; })}
      {Array.from({ length: 14 }, (_, i) => { const x = 500 + rnd(i + 90) * 1300, y = 760 + rnd(i + 99) * 60; return <g key={`f${i}`}>{[0, 72, 144, 216, 288].map((an) => <circle key={an} cx={x + Math.cos(an * Math.PI / 180) * 8} cy={y + Math.sin(an * Math.PI / 180) * 8} r={7} fill={["#c4b5fd", "#f9a8d4", "#e0e7ff"][i % 3]} />)}<circle cx={x} cy={y} r={5} fill="#fde68a" /></g>; })}
    </svg>
    <Cottage granny={granny} grannyPose={grannyPose} />
    {/* fence + gate */}
    <svg width={W} height={1080} style={FULL}>
      {[1480, 1560, 1640, 1890].map((fx) => <rect key={fx} x={fx - 14} y={650} width={28} height={150} rx={6} fill="#d6a46c" stroke="#78350f" strokeWidth={4} />)}
      <rect x={1460} y={690} width={240} height={18} fill="#d6a46c" stroke="#78350f" strokeWidth={4} />
      <rect x={1460} y={750} width={240} height={18} fill="#d6a46c" stroke="#78350f" strokeWidth={4} />
      <rect x={1866} y={690} width={60} height={18} fill="#d6a46c" stroke="#78350f" strokeWidth={4} />
      <rect x={1866} y={750} width={60} height={18} fill="#d6a46c" stroke="#78350f" strokeWidth={4} />
      <g transform={`translate(${GATE_X - 60} 0) scale(${1 - gate * 0.75} 1) translate(${-(GATE_X - 60)} 0)`}>
        <rect x={GATE_X - 60} y={660} width={170} height={130} rx={10} fill="none" stroke="#d6a46c" strokeWidth={14} />
        <path d={`M${GATE_X - 60} 790 L${GATE_X + 110} 660`} stroke="#d6a46c" strokeWidth={12} />
        <rect x={GATE_X - 60} y={660} width={170} height={130} rx={10} fill="none" stroke="#78350f" strokeWidth={3} />
      </g>
    </svg>
    <Oak gap={gap} />
    {glow > 0 && <div style={{ ...FULL, background: "radial-gradient(ellipse at 50% 70%, rgba(253,224,71,0.18) 0%, rgba(253,224,71,0) 60%)", opacity: glow }} />}
  </AbsoluteFill>
);

/* the meadow pond under the open night sky */
export const PC: P = [1240, 700];
const PRX = 640, PRY = 82;
/** Where a sky point shows up in the pond (higher stars land nearer the bank). */
export const refl = ([x, y]: P): P => [x + (x - PC[0]) * 0.04, PC[1] + PRY * 0.9 - (clamp01((y - 20) / 560)) * PRY * 1.75];

/** Meadow pond at night: big starry sky, moon, far hills; pond (right) mirrors the stars. shoot = [at, ...] shooting stars. */
const Meadow: React.FC<{ pond?: boolean; houses?: boolean; shoot?: number[]; glow?: number; stars?: number }> = ({ pond = true, houses, shoot = [], glow = 0, stars = 1 }) => {
  const f = useCurrentFrame();
  const SS: [P, P][] = [[[1780, 90], [1060, 330]], [[700, 60], [220, 260]], [[1500, 40], [900, 200]], [[1880, 260], [1380, 470]]];
  return <AbsoluteFill>
    <div style={{ ...FULL, background: NIGHT_SKY }} />
    <div style={{ ...FULL, opacity: stars }}>
      <StarField x0={0} y0={10} w={W} h={580} n={130} seed={11} size={1.1} />
      <StarField x0={0} y0={10} w={W} h={420} n={40} seed={29} size={0.7} color="#c7d2fe" />
    </div>
    <Moon x={330} y={140} r={72} />
    {shoot.map((a, i) => <ShootingStar key={i} from={SS[i % SS.length][0]} to={SS[i % SS.length][1]} at={a} />)}
    <svg width={W} height={1080} style={FULL}>
      <path d="M-50 640 Q300 520 700 600 Q1100 500 1500 590 Q1760 540 1970 600 V1080 H-50 Z" fill="#1f4d3a" />
      {houses && [[420, 590], [760, 575], [1420, 575]].map(([hx, hy], i) => <g key={i}><rect x={hx - 40} y={hy - 50} width={80} height={60} fill="#7c5a3a" /><path d={`M${hx - 52} ${hy - 48} L${hx} ${hy - 92} L${hx + 52} ${hy - 48} Z`} fill="#7f1d1d" /><rect x={hx - 14} y={hy - 34} width={28} height={24} fill="#fde047" opacity={0.6 + 0.4 * Math.abs(Math.sin(f / 40 + i))} /></g>)}
      <path d="M-50 660 Q960 620 1970 660 V1080 H-50 Z" fill="#166534" />
      {pond && <>
        <defs><clipPath id="pondclip"><ellipse cx={PC[0]} cy={PC[1]} rx={PRX - 10} ry={PRY - 8} /></clipPath></defs>
        <ellipse cx={PC[0]} cy={PC[1] + 4} rx={PRX + 14} ry={PRY + 12} fill="#14532d" />
        <ellipse cx={PC[0]} cy={PC[1]} rx={PRX} ry={PRY} fill="#1e1b6b" stroke="#312e81" strokeWidth={6} />
        <g clipPath="url(#pondclip)">
          <rect x={PC[0] - PRX} y={PC[1] - PRY} width={PRX * 2} height={PRY * 2} fill="#252080" />
          {Array.from({ length: 70 }, (_, i) => { const sx = rnd(i * 3 + 11) * W, sy = 10 + rnd(i * 7 + 23) * 580; const [rx, ry] = refl([sx, sy]); const tw = 0.4 + 0.6 * Math.abs(Math.sin(f / 16 + i)); return <ellipse key={i} cx={rx + Math.sin(f / 20 + i) * 2} cy={ry} rx={i % 6 === 0 ? 7 : 3.5} ry={i % 6 === 0 ? 3.5 : 2} fill="#fef9c3" opacity={tw * 0.9} />; })}
          {[0, 1, 2].map((i) => { const t = ((f / 120) + i / 3) % 1; return <ellipse key={`w${i}`} cx={PC[0] + 120} cy={PC[1]} rx={60 + t * 260} ry={8 + t * 30} fill="none" stroke="#a5b4fc" strokeWidth={2} opacity={(1 - t) * 0.35} />; })}
        </g>
        <ellipse cx={PC[0] - 360} cy={PC[1] + 40} rx={44} ry={12} fill="#15803d" /><ellipse cx={PC[0] + 420} cy={PC[1] - 30} rx={36} ry={10} fill="#15803d" /><circle cx={PC[0] + 430} cy={PC[1] - 36} r={7} fill="#f9a8d4" />
        {[PC[0] - PRX + 30, PC[0] + PRX - 40].map((rx, k) => <g key={k}>{[0, 1, 2, 3].map((j) => <path key={j} d={`M${rx + j * 14} ${PC[1] + 30} q${-6 + j * 4} -60 ${4 + j * 3} -110`} stroke="#15803d" strokeWidth={6} fill="none" strokeLinecap="round" />)}<ellipse cx={rx + 18} cy={PC[1] - 70} rx={8} ry={22} fill="#92400e" /></g>)}
      </>}
      {Array.from({ length: 30 }, (_, i) => { const gx = rnd(i + 140) * W, gy = 790 + rnd(i + 170) * 60; return <path key={i} d={`M${gx - 9} ${gy} l5 -18 l5 13 l5 -16 l5 21`} fill="#15803d" stroke="#14532d" strokeWidth={2} />; })}
    </svg>
    {pond && <div style={{ ...FULL, clipPath: `ellipse(${PRX - 10}px ${PRY - 8}px at ${PC[0]}px ${PC[1]}px)` }}>
      {shoot.map((a, i) => <ShootingStar key={i} from={SS[i % SS.length][0]} to={SS[i % SS.length][1]} at={a} width={6} map={refl} opacity={0.85} />)}
      <div style={{ position: "absolute", left: refl([330, 140])[0] - 50, top: refl([330, 140])[1] - 10, width: 100, height: 20, borderRadius: "50%", background: "#fef9c3", opacity: 0.6 }} />
    </div>}
    {glow > 0 && <Glow x={500} y={560} r={420} o={glow * 0.7} />}
  </AbsoluteFill>;
};

/* the friends sitting on the bank, facing the pond (right) */
const SITS = { tula: 230, bobo: 430, mimi: 640, pip: 840, rocky: 1030 };
const Bank: React.FC<{ bobo?: Who; mimi?: Who; pip?: Who; rocky?: Who; tula?: Who; lantern?: boolean }> = ({ bobo = {}, mimi = {}, pip = {}, rocky = {}, tula = {}, lantern = true }) => <>
  {lantern && <><Glow x={SITS.bobo - 90} y={GY - 60} r={260} /><Icon name="lantern" x={SITS.bobo - 110} y={GY - 40} size={110} color="#fbbf24" /></>}
  <Tula x={SITS.tula} size={0.56} mood="happy" look={[1, -0.3]} {...tula} />
  <Sit x={SITS.bobo}><Bobo x={SITS.bobo} size={0.62} mood="happy" look={[1, -0.4]} {...bobo} /></Sit>
  <Sit x={SITS.mimi}><Mimi x={SITS.mimi} size={0.6} mood="happy" look={[1, -0.4]} {...mimi} /></Sit>
  <Sit x={SITS.pip}><Pip x={SITS.pip} size={0.58} mood="happy" look={[1, -0.4]} {...pip} /></Sit>
  <Sit x={SITS.rocky}><Rocky x={SITS.rocky} size={0.6} mood="happy" look={[1, -0.4]} {...rocky} /></Sit>
</>;

/** The four friends standing in the garden (override any of them). */
const Gang: React.FC<{ bobo?: Who | false; pip?: Who | false; rocky?: Who | false; mimi?: Who | false }> = ({ bobo = {}, pip = {}, rocky = {}, mimi = {} }) => <>
  {bobo && <Bobo mood="happy" look={[1, -0.2]} {...bobo} />}
  {pip && <Pip mood="happy" look={[1, -0.2]} {...pip} />}
  {rocky && <Rocky mood="happy" look={[-1, -0.2]} face="left" {...rocky} />}
  {mimi && <Mimi mood="happy" look={[-1, -0.1]} face="left" {...mimi} />}
</>;

/** Hop offset (px, negative = up) for hops starting at the given local frames. */
const hopY = (f: number, starts: number[], h = 120, d = 26) => starts.reduce((acc, s) => acc + (f >= s && f < s + d ? -Math.sin(((f - s) / d) * Math.PI) * h : 0), 0);

/* ============================== scenes ============================== */

// 0  Bobo's greeting
const S0 = () => { const { at, sec, frame } = useLine(); return <>
  <Meadow pond={false} houses />
  <TitleSign x={1380} y={300} at={sec(0.05)} />
  <Bobo x={620} size={0.86} mood="excited" pose={frame >= at("ready") ? "cheer" : "wave"} look={[0.3, 0.2]} at={sec(0.05)} jump={at("begin")} />
  <T x={1380} y={640} size={66} bg="#2563eb" rotate={2} at={at("explorers")}>Hello, little explorers!</T>
  <Sparkles x={620} y={300} at={at("begin")} spread={300} count={10} color="#fef08a" />
</>; };

// 1  "It was a cool, clear night on Hoppleberry Hill."
const S1 = () => { const { at, sec } = useLine(); return <>
  <Meadow pond={false} houses />
  <T x={960} y={130} size={64} bg="#7c3aed" at={sec(0.05)}>Mimi and the Star Pond</T>
  <Pop at={at("night")}><T x={960} y={320} size={96} bg="#1e3a8a" rotate={-3}>A cool, clear night</T></Pop>
  <Pop at={at("hoppleberry")}><T x={960} y={480} size={74} color="#4ade80" stroke rotate={2}>Hoppleberry Hill</T></Pop>
</>; };

// 2  "The moon was round and bright. The sky was full of twinkly stars."
const S2 = () => { const { at } = useLine(); return <>
  <Focus x={330} y={140} to={1.3} tx={420} ty={260} dur={200}><Meadow pond={false} houses /></Focus>
  <Pop at={at("moon")}><T x={760} y={160} size={84} bg="#ca8a04" rotate={-3}>Round and bright!</T></Pop>
  <Sparkles x={1300} y={300} at={at("twinkly")} spread={420} count={12} color="#fef9c3" />
  <Pop at={at("twinkly")}><T x={1350} y={460} size={90} color="#fde047" stroke rotate={3}>Twinkle, twinkle!</T></Pop>
</>; };

// 3  "Bobo, Pip, Rocky and Mimi were in Bobo's back garden."
const S3 = () => { const { at } = useLine(); return <>
  <Garden />
  <Bobo at={at("bobo")} mood="happy" look={[1, 0]} />
  <Pip at={at("pip")} mood="happy" look={[1, 0]} />
  <Rocky at={at("rocky")} mood="excited" look={[-1, 0]} face="left" />
  <Mimi at={at("mimi")} mood="happy" look={[-1, 0]} face="left" />
  <Pop at={at("garden")}><T x={960} y={160} size={80} bg="#b45309" rotate={-2}>Bobo's back garden</T></Pop>
</>; };

// 4  Granny: "You may stay up late tonight, little ones. Just this once!"  (Granny at the lit window)
const S4 = () => { const { at } = useLine(); return <>
  <Focus x={HOUSE_X - 60} y={560} to={1.5} tx={560} ty={520}>
    <Garden granny />
    <Gang bobo={{ look: [-1, -0.4], face: "left", mood: "excited" }} pip={{ look: [-1, -0.4], face: "left" }} rocky={{ look: [-1, -0.4] }} mimi={{ look: [-1, -0.4] }} />
  </Focus>
  <Pop at={at("late")}><T x={1350} y={220} size={88} bg="#7c3aed" rotate={3}>Stay up late!</T></Pop>
  <Pop at={at("once")}><T x={1350} y={380} size={74} color="#f9a8d4" stroke rotate={-2}>Just this once!</T></Pop>
</>; };

// 5  Bobo: "Thank you, Granny! Tonight is Shooting Star Night!"
const S5 = () => { const { at, frame } = useLine(); return <>
  <Garden granny grannyPose="idle" />
  <Gang bobo={{ mood: "excited", pose: frame >= at("tonight") ? "cheer" : "wave", look: frame >= at("tonight") ? [1, -0.2] : [-1, -0.3], face: frame >= at("tonight") ? "right" : "left", jump: at("shooting") }} />
  <Pop at={at("thank")}><T x={560} y={170} size={72} bg="#db2777" rotate={-3}>Thank you, Granny!</T></Pop>
  <Pop at={at("shooting")}><T x={1160} y={260} size={96} bg="#1d4ed8" rotate={3}>Shooting Star Night!</T></Pop>
  <Sparkles x={1160} y={260} at={at("star")} spread={380} count={10} color="#fef08a" />
</>; };

// 6  Pip: "A shooting star zips across the sky like a sparkly streak!"  (Pip's picture of it)
const S6 = () => { const { at } = useLine(); return <>
  <Garden />
  <Pip x={560} size={0.76} mood="excited" pose="point" look={[1, -0.5]} />
  <Thought x={1240} y={330} w={760} h={420} at={at("shooting")} tail={[700, 430]}>
    <div style={{ ...FULL, background: NIGHT_SKY }} />
    <StarField x0={0} y0={0} w={760} h={420} n={30} seed={5} />
    <ShootingStar from={[700, 60]} to={[80, 340]} at={at("zips")} dur={50} width={12} />
  </Thought>
  <Pop at={at("zips")}><T x={1240} y={640} size={74} color="#fde047" stroke rotate={-2}>Zip! A sparkly streak!</T></Pop>
</>; };

// 7  Rocky: "And when you see one, you make a wish!"
const S7 = () => { const { at } = useLine(); return <>
  <Garden />
  <Rocky x={860} size={0.8} mood="excited" pose="cheer" look={[0.3, -0.5]} jump={at("wish")} />
  <Pip x={520} size={0.66} mood="excited" look={[1, -0.2]} />
  <Pop at={at("wish")}><T x={1400} y={220} size={100} bg="#7c3aed" rotate={3}>Make a wish!</T></Pop>
  <Pop at={at("wish")}><Icon name="star" x={1400} y={430} size={170} color="#facc15" /></Pop>
  <Sparkles x={1400} y={430} at={at("wish")} spread={160} />
</>; };

// 8  "Mimi clapped her soft little paws. She loved stars."
const S8 = () => { const { at, frame } = useLine(); const clap = frame >= at("clapped") && frame < at("clapped") + 80; return <>
  <Focus x={MX} y={560} to={1.4} tx={1100} ty={520}>
    <Garden />
    <Mimi mood="excited" arms={clap ? (Math.floor(frame / 7) % 2 ? [70, 70] : [118, 118]) : [16, 16]} look={[0, -0.6]} face="left" />
  </Focus>
  <Show at={at("clapped")}><Pop at={at("clapped")}><T x={420} y={220} size={92} color="#fde047" stroke rotate={-4}>Clap, clap!</T></Pop></Show>
  <Pop at={at("loved")}><T x={420} y={390} size={84} bg="#db2777" rotate={3}>She loved stars!</T></Pop>
  <Hearts x={1100} y={300} at={at("loved")} count={4} />
</>; };

// 9  "But there was one big problem."
const S9 = () => { const { at } = useLine(); return <>
  <Garden />
  <Gang bobo={{ mood: "worried", look: [0.6, -0.9] }} pip={{ mood: "worried", look: [0.4, -1] }} rocky={{ mood: "worried", look: [-0.4, -1] }} mimi={{ mood: "worried", look: [-0.6, -1] }} />
  <Pop at={at("problem")}><Shake at={at("problem")} dur={14}><T x={960} y={170} size={100} bg="#dc2626" rotate={-3}>Uh-oh! A big problem!</T></Shake></Pop>
</>; };

// 10  "In the middle of Bobo's garden stood a giant oak tree."
const S10 = () => { const { at } = useLine(); return <>
  <Focus x={OAK_X} y={500} to={1.25} tx={960} ty={540} dur={1}><Garden /></Focus>
  <Pop at={at("giant")}><T x={960} y={560} size={110} color="#4ade80" stroke rotate={-3}>A GIANT oak tree!</T></Pop>
  <Pop at={at("oak")}><Icon name="acorn" x={1560} y={600} size={140} color="#a16207" rotate={12} /></Pop>
</>; };

// 11  "Its big, leafy branches covered almost the whole sky."
const S11 = () => { const { at, frame } = useLine(); const p = ease(frame, at("covered"), 60); return <>
  <Garden />
  <svg width={W} height={1080} style={FULL}>{[[300, 120], [1720, 300]].map(([x, y], i) => <path key={i} d={`M${x} ${y} l${i ? -90 : 90} 0`} stroke="#fde047" strokeWidth={10} strokeLinecap="round" opacity={p} />)}</svg>
  <Gang bobo={{ mood: "worried", look: [0.4, -1] }} pip={{ mood: "worried", look: [0.4, -1] }} rocky={{ mood: "worried", look: [-0.4, -1] }} mimi={{ mood: "worried", look: [-0.4, -1] }} />
  <Pop at={at("leafy")}><T x={960} y={130} size={84} bg="#15803d" rotate={-2}>Leaves everywhere!</T></Pop>
  <Pop at={at("sky")}><T x={960} y={240} size={70} color="#c7d2fe" stroke rotate={2}>Where's the sky?</T></Pop>
</>; };

// 12  Pip: "I can only see leaves! Where did the stars go?"
const S12 = () => { const { at, frame } = useLine(); return <>
  <Garden />
  <Pip x={860} size={0.8} mood={frame >= at("where") ? "sad" : "worried"} pose="shrug" look={[Math.sin(frame / 14) * 0.7, -1]} />
  <Pop at={at("leaves")}><T x={1400} y={500} size={84} bg="#15803d" rotate={3}>Only leaves!</T></Pop>
  <Pop at={at("where")}><Icon name="question" x={500} y={500} size={170} color="#facc15" rotate={-10} /></Pop>
  <Pop at={at("stars")}><Icon name="star" x={620} y={600} size={90} color="#94a3b8" rotate={14} /></Pop>
</>; };

// 13  Rocky: "Don't worry! I'll jump higher than the tree!"
const S13 = () => { const { at } = useLine(); return <>
  <Garden />
  <Rocky x={960} size={0.84} mood="excited" pose="cheer" look={[0, -0.8]} jump={at("jump")} />
  <Pip x={600} size={0.64} mood="surprised" look={[1, -0.2]} />
  <Mimi x={1360} size={0.64} mood="surprised" look={[-1, -0.2]} face="left" />
  <Pop at={at("jump")}><T x={960} y={120} size={90} bg="#475569" rotate={-3}>Higher than the tree!</T></Pop>
</>; };

// 14  "Rocky bent his knees. Boing! Boing! Boing!"  (each boing higher)
const S14 = () => { const { at, frame } = useLine(); const b = [at("boing"), at("boing", 2), at("boing", 3)]; const squash = frame >= at("bent") && frame < b[0] ? 0.12 : 0;
  const y = b.reduce((acc, s, i) => acc + (frame >= s && frame < s + 30 ? -Math.sin(((frame - s) / 30) * Math.PI) * (140 + i * 90) : 0), 0); return <>
  <Garden />
  <Pip x={560} size={0.64} mood="excited" look={[1, -0.6]} />
  <Mimi x={1400} size={0.64} mood="excited" look={[-1, -0.6]} face="left" />
  <div style={{ ...FULL, transform: `translateY(${y}px)` }}>
    <div style={{ ...FULL, transformOrigin: `960px ${GY}px`, transform: `scale(${1 + squash * 0.5}, ${1 - squash})` }}>
      <Rocky x={960} size={0.78} mood="excited" pose={frame >= b[0] ? "cheer" : "idle"} look={[0, -0.8]} earTilt={frame >= b[0] ? 20 : 0} />
    </div>
  </div>
  {b.map((s, i) => <Show key={i} at={s}><Shake at={s} dur={14}><T x={[560, 1360, 960][i]} y={[260, 300, 560][i]} size={100} color="#cbd5e1" stroke rotate={i * 4 - 4}>Boing!</T></Shake></Show>)}
</>; };

// 15  Rocky: "I see leaves! More leaves! And one very sleepy bird!"  (Rocky up in the leaves, a sleepy bird on a branch)
const BIRD: P = [1280, 390];
const S15 = () => { const { at, frame } = useLine(); const up = -Math.abs(Math.sin(frame / 24)) * 60; return <>
  <Focus x={1100} y={330} to={1.5} tx={960} ty={420}>
    <Garden />
    <SleepyBird x={BIRD[0]} y={BIRD[1]} s={1.1} />
    <div style={{ ...FULL, transform: `translateY(${up - 200}px)` }}><Rocky x={1000} size={0.66} mood={frame >= at("bird") ? "surprised" : "excited"} pose="cheer" look={frame >= at("bird") ? [1, 0] : [0, -0.6]} /></div>
  </Focus>
  <Pop at={at("leaves")}><T x={380} y={200} size={80} bg="#15803d" rotate={-3}>Leaves!</T></Pop>
  <Pop at={at("more")}><T x={420} y={340} size={80} bg="#166534" rotate={3}>More leaves!</T></Pop>
  <Pop at={at("sleepy")}><T x={1560} y={160} size={76} bg="#4338ca" rotate={3}>A sleepy bird!</T></Pop>
</>; };

// 16  "The little bird yawned a sleepy yawn."  (close-up)
const S16 = () => { const { at } = useLine(); return <>
  <Focus x={BIRD[0]} y={BIRD[1] - 30} to={2.6} tx={960} ty={430}>
    <Garden />
    <SleepyBird x={BIRD[0]} y={BIRD[1]} s={1.1} yawn={at("yawned")} />
  </Focus>
  <Pop at={at("yawned")}><T x={420} y={220} size={100} color="#c7d2fe" stroke rotate={-4}>Yaaawn!</T></Pop>
</>; };

// 17  Rocky: "Oops! Sorry, little bird."
const S17 = () => { const { at, frame } = useLine(); return <>
  <Garden />
  <SleepyBird x={BIRD[0]} y={BIRD[1]} s={1.1} tuck={frame >= at("sorry") ? 1 : 0} />
  <Gang bobo={{ look: [1, -0.4] }} pip={{ look: [1, -0.4] }} rocky={{ x: 1100, mood: frame >= at("sorry") ? "worried" : "surprised", pose: frame >= at("sorry") ? "cover" : "open", look: [0.6, -1], face: "right" }} mimi={{ look: [-1, -0.4] }} />
  <Pop at={at("oops")}><T x={300} y={140} size={100} color="#f87171" stroke rotate={-4}>Oops!</T></Pop>
  <Pop at={at("sorry")}><T x={340} y={262} size={66} bg="#4338ca" rotate={3}>Sorry, little bird!</T></Pop>
</>; };

// 18  "Mimi looked past the garden gate, toward the meadow. She had an idea!"
const S18 = () => { const { at, frame } = useLine(); const idea = frame >= at("idea"); return <>
  <Garden />
  <Mimi x={1420} size={0.8} mood={idea ? "excited" : "thinking"} pose={idea ? "point" : "think"} look={frame >= at("gate") && !idea ? [1, 0] : [-0.2, -0.8]} face={frame >= at("gate") && !idea ? "right" : "left"} jump={at("idea")} />
  <Pop at={at("gate")}><T x={1760} y={560} size={58} bg="#b45309" rotate={3}>The gate</T></Pop>
  <Pop at={at("meadow")}><Icon name="moon" x={1780} y={330} size={100} color="#fde68a" /></Pop>
  <Pop at={at("idea")}><Icon name="bulb" x={1420} y={180} size={160} color="#facc15" /></Pop>
  <Pop at={at("idea")}><T x={800} y={300} size={100} color="#fde047" stroke rotate={-4}>An idea!</T></Pop>
  <Sparkles x={1420} y={180} at={at("idea")} spread={140} />
</>; };

// 19  Mimi: "Um... I think I know a place where..."  (tiny voice, tiny letters)
const S19 = () => { const { at } = useLine(); return <>
  <Garden />
  <Gang bobo={{ look: [1, -0.5] }} pip={{ look: [1, -0.5] }} rocky={{ look: [-0.3, -0.7] }} mimi={{ x: 1400, mood: "thinking", pose: "open", look: [-1, 0] }} />
  <Pop at={at("um")}><T x={1450} y={170} size={56} color="#e0e7ff" stroke rotate={3}>um...</T></Pop>
  <Pop at={at("place")}><T x={1380} y={258} size={56} bg="#a78bfa" rotate={-2}>I know a place...</T></Pop>
</>; };

// 20  Pip: "My turn! Maybe my long ears can reach the stars!"
const S20 = () => { const { at } = useLine(); return <>
  <Garden />
  <Pip x={900} size={0.84} mood="excited" pose="cheer" look={[0, -0.8]} jump={at("turn")} earTilt={-8} />
  <Mimi x={1420} size={0.64} mood="worried" look={[-1, -0.3]} face="left" />
  <Pop at={at("turn")}><T x={500} y={250} size={96} bg="#db2777" rotate={-3}>My turn!</T></Pop>
  <Pop at={at("ears")}><T x={500} y={420} size={74} color="#f9a8d4" stroke rotate={2}>Long ears!</T></Pop>
</>; };

// 21  "Pip stood on her tiptoes. She stretched her ears up, up, up!"  (she grows taller and taller)
const S21 = () => { const { at, frame } = useLine(); const t = ease(frame, at("tiptoes"), 20) * 0.06 + [1, 2, 3].reduce((a, k) => a + ease(frame, at("up", k), 16) * 0.07, 0); return <>
  <Garden />
  <div style={{ ...FULL, transformOrigin: `960px ${GY}px`, transform: `scale(${1 - t * 0.25}, ${1 + t})` }}>
    <Pip x={960} size={0.82} mood="thinking" pose="cheer" look={[0, -1]} earTilt={-12} />
  </div>
  <Pop at={at("tiptoes")}><T x={520} y={300} size={84} bg="#db2777" rotate={-3}>Tiptoes!</T></Pop>
  {[1, 2, 3].map((k) => <Show key={k} at={at("up", k)}><Pop at={at("up", k)}><T x={1400} y={560 - k * 140} size={90} color="#f9a8d4" stroke rotate={k * 3 - 6}>Up!</T></Pop></Show>)}
</>; };

// 22  Pip: "Stretch... stretch... Nope! Still just leaves."
const S22 = () => { const { at, frame } = useLine(); const nope = frame >= at("nope"); const w = nope ? 0 : Math.sin(frame / 5) * 0.04; return <>
  <Garden />
  <div style={{ ...FULL, transformOrigin: `960px ${GY}px`, transform: `scale(${nope ? 1 : 0.95}, ${nope ? 1 : 1.18 + w})` }}>
    <Pip x={960} size={0.82} mood={nope ? "sad" : "thinking"} pose={nope ? "shrug" : "cheer"} look={[0, -1]} earTilt={nope ? 30 : -12} />
  </div>
  {[1, 2].map((k) => <Show key={k} at={at("stretch", k)} until={at("nope")}><Pop at={at("stretch", k)}><T x={k === 1 ? 480 : 1440} y={260} size={80} color="#f9a8d4" stroke rotate={k * 6 - 9}>Stretch...</T></Pop></Show>)}
  <Show at={at("nope")}><Shake at={at("nope")} dur={14}><T x={500} y={300} size={110} color="#f87171" stroke rotate={-4}>Nope!</T></Shake></Show>
  <Pop at={at("leaves")}><T x={1420} y={420} size={74} bg="#15803d" rotate={3}>Still just leaves</T></Pop>
</>; };

// 23  "Everyone giggled, even Pip."
const S23 = () => { const { at } = useLine(); return <>
  <Garden />
  <Gang bobo={{ mood: "excited", look: [1, 0] }} pip={{ mood: "excited", pose: "cheer", jump: at("pip") }} rocky={{ mood: "excited" }} mimi={{ mood: "happy", look: [-1, 0] }} />
  <Pop at={at("giggled")}><T x={760} y={150} size={100} color="#fde047" stroke rotate={-3}>Hee hee hee!</T></Pop>
  <Pop at={at("pip")}><T x={1350} y={150} size={70} bg="#db2777" rotate={3}>Even Pip!</T></Pop>
</>; };

// 24  "Mimi tried again, in her small, soft voice."
const S24 = () => { const { at } = useLine(); return <>
  <Focus x={MX} y={560} to={1.4} tx={1100} ty={520}>
    <Garden />
    <Mimi mood="thinking" pose="open" look={[-1, -0.1]} face="left" />
  </Focus>
  <Pop at={at("again")}><T x={440} y={220} size={84} bg="#7c3aed" rotate={-3}>Again...</T></Pop>
  <Pop at={at("small")}><T x={440} y={380} size={58} color="#e0e7ff" stroke rotate={2}>a small, soft voice</T></Pop>
</>; };

// 25  Mimi: "Excuse me... maybe we could go to..."
const S25 = () => { const { at, frame } = useLine(); return <>
  <Garden />
  <Gang bobo={{ mood: "excited", look: [1, -0.6] }} pip={{ look: [-1, -0.2], face: "left", mood: "happy" }} rocky={{ mood: "excited", jump: at("go") }} mimi={{ mood: "thinking", pose: "open", look: [-1, 0], arms: [60 + Math.sin(frame / 10) * 6, 60] }} />
  <Pop at={at("excuse")}><T x={1440} y={170} size={56} color="#e0e7ff" stroke rotate={3}>excuse me...</T></Pop>
  <Pop at={at("maybe")}><T x={1380} y={258} size={56} bg="#a78bfa" rotate={-2}>maybe we could...</T></Pop>
</>; };

// 26  Bobo: "Explorers, wait! I have my binoculars!"
const S26 = () => { const { at } = useLine(); return <>
  <Garden />
  <Bobo x={760} size={0.86} mood="excited" pose="cheer" look={[0.4, -0.2]} jump={at("wait")} />
  <Mimi x={1420} size={0.64} mood="sad" look={[-1, -0.1]} face="left" />
  <Pop at={at("wait")}><T x={760} y={180} size={100} bg="#2563eb" rotate={-3}>Wait!</T></Pop>
  <Pop at={at("binoculars")}><T x={1280} y={190} size={80} bg="#ca8a04" rotate={3}>Binoculars!</T></Pop>
</>; };

// 27  "Bobo pulled his binoculars out of his yellow backpack."
const S27 = () => { const { at, frame } = useLine(); const p = ease(frame, at("pulled"), 40); return <>
  <Focus x={960} y={520} to={1.4} tx={960} ty={540}>
    <Garden />
    <Bobo x={900} size={0.78} mood="excited" pose={p > 0.5 ? "hold" : "idle"} look={[1, -0.2]} face="left" />
    {p > 0 && <Binocs x={1010 + p * 120} y={560 - p * 170} s={0.8} rot={-10 + p * 10} />}
  </Focus>
  <Pop at={at("yellow")}><T x={1500} y={240} size={76} bg="#ca8a04" rotate={3}>From his backpack!</T></Pop>
</>; };

// 28  "He looked through them, up at the sky."
const S28 = () => { const { at, frame } = useLine(); const p = ease(frame, at("looked"), 30); return <>
  <Garden />
  <Bobo x={760} size={0.84} mood="thinking" pose="cheer" arms={[150, 150]} look={[0.3, -1]} />
  <Binocs x={vp(760, GY, 0.84, "right", 100, 96)[0] + 20} y={vp(760, GY, 0.84, "right", 100, 96)[1] - p * 10} s={0.7} rot={-24} />
  <Pop at={at("sky")}><T x={1350} y={500} size={84} bg="#1e3a8a" rotate={3}>Up at the sky...</T></Pop>
</>; };

// 29  Bobo: "I see... a giant leaf, as big as a bed!"  (binocular view)
const S29 = () => { const { at, frame } = useLine(); const p = ease(frame, at("giant"), 20); return <>
  <AbsoluteFill style={{ background: "#14532d" }}>
    <div style={{ ...FULL, background: "radial-gradient(circle at 50% 50%, #166534 0%, #0f3d22 70%)" }} />
    <BigLeaf x={960} y={460} s={1.4 + p * 0.5} rot={-18 + Math.sin(frame / 30) * 4} />
  </AbsoluteFill>
  {/* binocular mask: two round windows */}
  <svg width={W} height={1080} style={FULL}><defs><mask id="bino"><rect width={W} height={1080} fill="white" /><circle cx={700} cy={460} r={380} fill="black" /><circle cx={1220} cy={460} r={380} fill="black" /></mask></defs><rect width={W} height={1080} fill="#0f172a" mask="url(#bino)" /></svg>
  <Pop at={at("giant")}><T x={960} y={160} size={90} bg="#15803d" rotate={-3}>A GIANT leaf!</T></Pop>
  <Pop at={at("bed")}><T x={960} y={760} size={80} color="#fde047" stroke rotate={2}>As big as a bed!</T></Pop>
  <Pop at={at("bed")}><Icon name="pillow" x={1620} y={640} size={150} color="#e0e7ff" rotate={8} /></Pop>
</>; };

// 30  "Rocky laughed so hard, he rolled on the grass."
const S30 = () => { const { at, frame } = useLine(); const r = at("rolled"); const roll = frame >= r ? (frame - r) * 7 : 0; const rx = frame >= r ? Math.min(380, (frame - r) * 4) : 0; return <>
  <Garden />
  <Gang bobo={{ mood: "excited" }} pip={{ mood: "excited" }} rocky={false} mimi={{ mood: "sad", look: [-1, 0] }} />
  <div style={{ ...FULL, transformOrigin: `${1080 + rx}px ${GY - 180}px`, transform: `translateX(${rx}px) rotate(${roll}deg)` }}>
    <Rocky x={1080} size={0.66} mood="excited" pose="cheer" look={[0, -0.3]} />
  </div>
  <Pop at={at("laughed")}><T x={960} y={220} size={100} color="#fde047" stroke rotate={-3}>Ha ha ha!</T></Pop>
  <Pop at={at("rolled")}><T x={1560} y={200} size={70} bg="#475569" rotate={3}>Roll, roll!</T></Pop>
</>; };

// 31  "Nobody heard Mimi's little voice. Her ears drooped down."
const S31 = () => { const { at, frame } = useLine(); const d = ease(frame, at("drooped"), 30); return <>
  <Focus x={MX} y={560} to={1.45} tx={1100} ty={520}>
    <Garden />
    <Mimi mood="sad" look={[-0.3, 0.5]} face="left" earTilt={d * 45} />
  </Focus>
  <Pop at={at("nobody")}><T x={440} y={220} size={84} bg="#475569" rotate={-3}>Nobody heard...</T></Pop>
  <Pop at={at("drooped")}><T x={440} y={380} size={74} color="#c7d2fe" stroke rotate={2}>Droopy ears</T></Pop>
</>; };

// 32  "She sat by the fence and hugged her tail."
const S32 = () => { const { at, frame } = useLine(); const sat = frame >= at("sat"); return <>
  <Garden />
  {sat ? <Sit x={1560}><Mimi x={1560} size={0.66} mood="sad" arms={frame >= at("hugged") ? [40, 40] : [16, 16]} look={[-0.4, 0.5]} face="left" earTilt={45} /></Sit>
    : <Mimi x={MX} size={0.66} mood="sad" walk look={[1, 0.3]} earTilt={45} />}
  <Pop at={at("fence")}><T x={900} y={300} size={76} bg="#475569" rotate={-3}>By the fence</T></Pop>
  <Pop at={at("hugged")}><T x={900} y={450} size={70} color="#c7d2fe" stroke rotate={2}>A tail hug...</T></Pop>
</>; };

// 33  Mimi: "Maybe my idea is too small. Maybe nobody wants to hear it."  (her idea bulb shrinks)
const S33 = () => { const { at, frame } = useLine(); const s = 1 - ease(frame, at("small"), 30) * 0.6; return <>
  <Focus x={1560} y={600} to={1.35} tx={1200} ty={560}>
    <Garden />
    <Sit x={1560}><Mimi x={1560} size={0.66} mood="sad" arms={[40, 40]} look={[-0.4, 0.3]} face="left" earTilt={45} /></Sit>
  </Focus>
  <Thought x={560} y={300} w={360} h={300} at={at("idea")} tail={[960, 400]}>
    <Icon name="bulb" x={180} y={150} size={200 * s} color="#facc15" />
  </Thought>
  <Pop at={at("small")}><T x={560} y={540} size={72} bg="#475569" rotate={-2}>Too small?</T></Pop>
</>; };

// 34  "High above, one star twinkled through a tiny gap in the leaves."
const S34 = () => { const { at, frame } = useLine(); return <>
  <Focus x={GAP[0]} y={GAP[1] + 60} to={2.2} tx={960} ty={380}>
    <Garden gap={ease(frame, at("star"), 20)} />
  </Focus>
  <Sparkles x={960} y={300} at={at("twinkled")} spread={180} color="#fef9c3" />
  <Pop at={at("gap")}><T x={960} y={700} size={80} bg="#4338ca" rotate={-2}>A tiny gap!</T></Pop>
</>; };

// 35  "It almost looked like it was winking at Mimi."  (the star gets a winking face)
const Winker: React.FC<{ x: number; y: number; s?: number; wink?: boolean }> = ({ x, y, s = 1, wink }) => {
  const f = useCurrentFrame();
  return <svg width={300 * s} height={300 * s} viewBox="-150 -150 300 300" style={{ position: "absolute", left: x - 150 * s, top: y - 150 * s, overflow: "visible", transform: `rotate(${Math.sin(f / 20) * 6}deg)` }}>
    <circle r={140} fill="#fef08a" opacity={0.3} />
    <path d="M0 -120 L30 -36 L118 -36 L46 16 L74 100 L0 50 L-74 100 L-46 16 L-118 -36 L-30 -36 Z" fill="#fde047" stroke="#ca8a04" strokeWidth={8} strokeLinejoin="round" />
    <circle cx={-26} cy={-6} r={10} fill="#1e293b" />
    {wink ? <path d="M14 -6 q12 -10 24 0" stroke="#1e293b" strokeWidth={7} fill="none" strokeLinecap="round" /> : <circle cx={26} cy={-6} r={10} fill="#1e293b" />}
    <path d="M-16 22 q16 16 32 0" stroke="#1e293b" strokeWidth={6} fill="none" strokeLinecap="round" />
    <circle cx={-46} cy={16} r={9} fill="#fb923c" opacity={0.6} /><circle cx={46} cy={16} r={9} fill="#fb923c" opacity={0.6} />
  </svg>;
};
const S35 = () => { const { at, frame } = useLine(); return <>
  <Garden gap={1} />
  <Pop at={0}><Winker x={GAP[0]} y={GAP[1] + 40} s={0.9} wink={frame >= at("winking") && frame < at("winking") + 40} /></Pop>
  <Sit x={1560}><Mimi x={1560} size={0.66} mood={frame >= at("winking") ? "surprised" : "sad"} arms={[40, 40]} look={[-0.6, -1]} face="left" earTilt={frame >= at("winking") ? 0 : 45} /></Sit>
  <Pop at={at("winking")}><T x={600} y={300} size={100} color="#fde047" stroke rotate={-4}>Wink!</T></Pop>
</>; };

// 36  "Mimi remembered what wise old Tula once said."
const S36 = () => { const { at } = useLine(); return <>
  <Garden gap={1} />
  <Sit x={1560}><Mimi x={1560} size={0.66} mood="thinking" arms={[40, 40]} look={[-0.6, -0.8]} face="left" /></Sit>
  <Thought x={900} y={340} w={620} h={440} at={at("remembered")} tail={[1440, 420]}>
    <div style={{ ...FULL, background: "linear-gradient(180deg,#bae6fd,#dcfce7)" }} />
    <Character id="tula" x={310} y={420} size={0.48} mood="happy" look={[0, 0.2]} />
  </Thought>
  <Pop at={at("tula")}><T x={900} y={630} size={72} bg="#16a34a" rotate={-2}>Wise old Tula</T></Pop>
</>; };

// 37  Tula: "A small voice can share a big idea. Just take a big breath first."  (the memory, big)
const S37 = () => { const { at, frame } = useLine(); const br = frame >= at("breath") ? 1 + Math.sin(clamp01((frame - at("breath")) / 50) * Math.PI) * 0.08 : 1; return <>
  <AbsoluteFill style={{ background: "linear-gradient(180deg,#bae6fd 0%,#e0f2fe 60%,#bbf7d0 100%)" }} />
  <svg width={W} height={1080} style={FULL}><path d="M-50 700 Q960 640 1970 700 V1080 H-50 Z" fill="#86efac" /></svg>
  <AbsoluteFill style={{ boxShadow: "inset 0 0 140px 60px rgba(255,255,255,0.9)" }} />
  <div style={{ ...FULL, transformOrigin: `760px ${GY}px`, transform: `scale(${br})` }}><Tula x={760} size={0.86} mood="happy" pose="open" look={[0.3, 0.2]} /></div>
  <Pop at={at("small")}><T x={1380} y={200} size={66} bg="#a78bfa" rotate={-2}>A small voice...</T></Pop>
  <Pop at={at("big")}><T x={1380} y={340} size={92} color="#7c3aed" stroke rotate={2}>...a BIG idea!</T></Pop>
  <Pop at={at("breath")}><T x={1380} y={520} size={74} bg="#0ea5e9" rotate={-2}>Take a big breath</T></Pop>
</>; };

// 38  "So Mimi stood up tall. She took a big, deep breath."
const S38 = () => { const { at, frame } = useLine(); const tall = frame >= at("stood"); const br = frame >= at("breath") - 20 ? Math.sin(clamp01((frame - at("breath") + 20) / 70) * Math.PI) : 0; return <>
  <Garden gap={1} />
  {tall ? <div style={{ ...FULL, transformOrigin: `1420px ${GY}px`, transform: `scale(${1 + br * 0.06}, ${1 + br * 0.1})` }}><Mimi x={1420} size={0.78} mood="thinking" arms={[40 + br * 40, 40 + br * 40]} look={[-0.2, -0.3]} face="left" /></div>
    : <Sit x={1560}><Mimi x={1560} size={0.66} mood="thinking" arms={[40, 40]} look={[-0.6, -0.8]} face="left" /></Sit>}
  <Pop at={at("tall")}><T x={760} y={250} size={92} bg="#7c3aed" rotate={-3}>Stand up tall!</T></Pop>
  <Pop at={at("breath")}><T x={760} y={420} size={84} color="#7dd3fc" stroke rotate={2}>Breathe in...</T></Pop>
</>; };

// 39  Mimi: "Friends! I have an idea!"  (LOUD, big letters, rings)
const S39 = () => { const { at } = useLine(); return <>
  <Garden gap={1} />
  <Gang bobo={{ look: [1, -0.1], mood: "surprised" }} pip={{ look: [1, -0.1], mood: "surprised" }} rocky={{ look: [1, -0.1], face: "right", mood: "surprised" }} mimi={{ x: 1460, size: 0.8, mood: "excited", pose: "cheer", look: [-1, -0.2], jump: at("idea") }} />
  <Show at={at("friends")}><Shake at={at("friends")} dur={14}><T x={900} y={120} size={110} color="#fde047" stroke rotate={-3}>FRIENDS!</T></Shake></Show>
  <Pop at={at("idea")}><T x={900} y={242} size={88} bg="#7c3aed" rotate={2}>I have an idea!</T></Pop>
  <Sparkles x={1460} y={300} at={at("idea")} spread={200} />
</>; };

// 40  "Her voice was loud and clear. Everyone stopped."
const S40 = () => { const { at, frame } = useLine(); const stop = frame >= at("stopped"); return <>
  <Garden gap={1} />
  <Gang bobo={{ mood: stop ? "surprised" : "happy", look: [1, 0], pose: stop ? "idle" : "cheer" }} pip={{ mood: stop ? "surprised" : "happy", look: [1, 0] }} rocky={{ mood: stop ? "surprised" : "excited", look: [1, 0], face: "right" }} mimi={{ x: 1460, size: 0.78, mood: "happy", look: [-1, 0] }} />
  <Pop at={at("loud")}><T x={600} y={160} size={84} bg="#7c3aed" rotate={-3}>Loud and clear!</T></Pop>
  <Show at={at("stopped")}><Shake at={at("stopped")} dur={12}><T x={1220} y={150} size={110} color="#f87171" stroke rotate={3}>STOP!</T></Shake></Show>
</>; };

// 41  "Rocky stopped rolling. Pip stopped stretching. Bobo put down his binoculars."
const S41 = () => { const { at, frame } = useLine(); const bd = frame >= at("binoculars"); return <>
  <Garden gap={1} />
  <Bobo mood="happy" pose={bd ? "idle" : "cheer"} arms={bd ? undefined : [150, 150]} look={[1, -0.1]} />
  {!bd && <Binocs x={vp(BX, GY, 0.72, "right", 100, 96)[0] + 20} y={vp(BX, GY, 0.72, "right", 100, 96)[1]} s={0.6} rot={-24} />}
  {bd && <Binocs x={BX - 170} y={GY - 20} s={0.5} rot={80} />}
  <div style={{ ...FULL, transformOrigin: `${PX}px ${GY}px`, transform: frame < at("pip") ? `scale(0.95, 1.18)` : "none" }}><Pip mood="happy" pose={frame < at("pip") ? "cheer" : "idle"} look={[1, -0.1]} /></div>
  <div style={{ ...FULL, transformOrigin: `${RX}px ${GY - 180}px`, transform: frame < at("stopped") ? `rotate(${frame * 7}deg)` : "none" }}><Rocky mood="happy" look={[1, -0.1]} /></div>
  <Mimi x={1460} size={0.78} mood="happy" look={[-1, 0]} face="left" />
  <Pop at={at("rocky")}><T x={1560} y={110} size={60} bg="#475569" rotate={-3}>No rolling</T></Pop>
  <Pop at={at("pip")}><T x={960} y={110} size={60} bg="#db2777" rotate={3}>No stretching</T></Pop>
  <Pop at={at("binoculars")}><T x={330} y={110} size={60} bg="#2563eb" rotate={-2}>Binoculars down</T></Pop>
</>; };

// 42  Pip: "Mimi, I'm sorry! We were so busy, we didn't listen."
const S42 = () => { const { at } = useLine(); return <>
  <Garden gap={1} />
  <Pip x={1080} size={0.78} mood="worried" pose="open" look={[1, 0]} />
  <Mimi x={1460} size={0.78} mood="happy" look={[-1, 0]} face="left" />
  <Bobo x={700} size={0.7} mood="worried" look={[1, 0]} />
  <Pop at={at("sorry")}><T x={760} y={140} size={96} bg="#db2777" rotate={-3}>I'm sorry!</T></Pop>
  <Pop at={at("listen")}><T x={760} y={262} size={66} color="#f9a8d4" stroke rotate={2}>We didn't listen</T></Pop>
</>; };

// 43  Bobo: "We're listening now. Tell us your idea!"  (everyone leans in, cupping ears)
const S43 = () => { const { at } = useLine(); return <>
  <Garden gap={1} />
  <Gang bobo={{ x: 640, mood: "happy", pose: "think", look: [1, 0] }} pip={{ x: 880, pose: "think", look: [1, 0] }} rocky={{ x: 1110, pose: "think", look: [1, 0], face: "right" }} mimi={{ x: 1460, size: 0.78, mood: "excited", look: [-1, 0] }} />
  <Pop at={at("listening")}><T x={620} y={140} size={90} bg="#2563eb" rotate={-3}>We're listening!</T></Pop>
  <Pop at={at("tell")}><T x={1240} y={150} size={84} color="#fde047" stroke rotate={2}>Tell us!</T></Pop>
  <Hearts x={1460} y={360} at={at("idea")} count={3} />
</>; };

// 44  Mimi: "The pond in the meadow! There are no trees around it."  (Mimi's picture of the pond)
const MiniPond: React.FC<{ w: number; h: number; shoot?: number }> = ({ w, h, shoot }) => <>
  <div style={{ ...FULL, background: NIGHT_SKY }} />
  <StarField x0={0} y0={0} w={w} h={h * 0.55} n={30} seed={7} />
  <svg width={w} height={h} style={FULL}><path d={`M0 ${h * 0.6} Q${w / 2} ${h * 0.5} ${w} ${h * 0.6} V${h} H0 Z`} fill="#166534" />
    <ellipse cx={w / 2} cy={h * 0.76} rx={w * 0.38} ry={h * 0.1} fill="#252080" stroke="#312e81" strokeWidth={4} />
    {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={w * 0.16 + rnd(i + 3) * w * 0.68} cy={h * 0.71 + rnd(i + 8) * h * 0.1} r={3} fill="#fef9c3" />)}
  </svg>
  {shoot !== undefined && <ShootingStar from={[w * 0.85, h * 0.1]} to={[w * 0.3, h * 0.4]} at={shoot} dur={40} width={8} />}
</>;
const S44 = () => { const { at } = useLine(); return <>
  <Garden gap={1} />
  <Mimi x={1460} size={0.8} mood="excited" pose="point" look={[-1, -0.4]} face="left" />
  <Gang bobo={{ x: 380, look: [1, -0.2] }} pip={{ x: 560, look: [1, -0.2] }} rocky={false} mimi={false} />
  <Thought x={1000} y={340} w={640} h={440} at={at("pond")} tail={[1340, 420]}><MiniPond w={640} h={440} /></Thought>
  <Pop at={at("pond")}><T x={1000} y={640} size={72} bg="#1d4ed8" rotate={-2}>The meadow pond!</T></Pop>
  <Pop at={at("trees")}><T x={1000} y={100} size={64} bg="#15803d" rotate={2}>No trees!</T></Pop>
</>; };

// 45  Mimi: "And on calm nights, the water is like a big mirror for the sky!"
const S45 = () => { const { at, frame } = useLine(); const m = ease(frame, at("mirror"), 40); return <>
  <Garden gap={1} />
  <Mimi x={1520} size={0.8} mood="excited" pose="open" look={[-1, -0.2]} face="left" />
  <div style={{ position: "absolute", left: 300, top: 110, width: 900, height: 600, borderRadius: 60, overflow: "hidden", border: "10px solid #c7d2fe", background: "#0b1340" }}>
    <div style={{ position: "relative", width: 900, height: 600 }}>
      <div style={{ ...FULL, height: 300, background: NIGHT_SKY }} />
      <StarField x0={20} y0={10} w={860} h={270} n={28} seed={17} />
      <div style={{ position: "absolute", left: 0, top: 300, width: 900, height: 300, background: "#252080", transform: `scaleY(${-1})`, opacity: m }}>
        <div style={{ position: "relative", width: 900, height: 300 }}><StarField x0={20} y0={10} w={860} h={270} n={28} seed={17} color="#fde68a" /></div>
      </div>
      <div style={{ position: "absolute", left: 0, top: 296, width: 900, height: 8, background: "#a5b4fc", opacity: 0.7 }} />
    </div>
  </div>
  <Pop at={at("calm")}><T x={750} y={70} size={64} bg="#0ea5e9" rotate={-2}>Calm water...</T></Pop>
  <Pop at={at("mirror")}><T x={750} y={770} size={80} color="#fde047" stroke rotate={2}>A mirror for the sky!</T></Pop>
</>; };

// 46  Rocky: "Stars up high, and stars down low? Let's go!"
const S46 = () => { const { at } = useLine(); return <>
  <Garden gap={1} />
  <Rocky x={960} size={0.82} mood="excited" pose="cheer" look={[0.6, -0.3]} jump={at("go")} />
  <Mimi x={1460} size={0.74} mood="excited" look={[-1, 0]} face="left" />
  <Pip x={560} size={0.68} mood="excited" look={[1, -0.2]} />
  <Pop at={at("high")}><Icon name="star" x={1760} y={120} size={110} color="#facc15" /></Pop>
  <Pop at={at("high")}><T x={1760} y={240} size={64} bg="#1d4ed8" rotate={-2}>Up high</T></Pop>
  <Pop at={at("low")}><T x={260} y={260} size={64} bg="#4338ca" rotate={2}>Down low</T></Pop>
  <Pop at={at("low")}><Icon name="star" x={260} y={140} size={110} color="#fde68a" rotate={180} /></Pop>
  <Show at={at("go")}><Shake at={at("go")} dur={14}><T x={960} y={160} size={110} color="#4ade80" stroke rotate={-3}>Let's go!</T></Shake></Show>
</>; };

// 47  Granny: "Stay together, and take the lantern, little ones!"  (Granny at the window hands over the lantern)
const S47 = () => { const { at, frame } = useLine(); const p = ease(frame, at("lantern"), 40); return <>
  <Garden granny grannyPose="point" />
  <Gang bobo={{ x: 520, mood: "excited", look: [-1, -0.4], face: "left", pose: p > 0.9 ? "hold" : "idle", holding: p > 0.9 ? "lantern" : undefined }} pip={{ look: [-1, -0.4], face: "left" }} rocky={{ look: [-1, -0.4] }} mimi={{ look: [-1, -0.4] }} />
  {p > 0 && p < 1 && <Icon name="lantern" x={HOUSE_X + 40 + p * 200} y={560 + p * 100} size={110} color="#fbbf24" />}
  {p >= 1 && <Glow x={vp(520, GY, 0.72, "left", 170, 214)[0]} y={vp(520, GY, 0.72, "left", 170, 214)[1]} r={200} />}
  <Pop at={at("together")}><T x={1250} y={110} size={84} bg="#db2777" rotate={3}>Stay together!</T></Pop>
  <Pop at={at("lantern")}><T x={1250} y={240} size={68} color="#fde047" stroke rotate={-2}>Take the lantern!</T></Pop>
</>; };

// 48  "So the friends walked together through the little garden gate."
const S48 = () => { const { at, frame } = useLine(); const g = ease(frame, at("gate") - 40, 30); return <>
  <Garden gap={1} gate={g} glow={0.6} />
  <Move at={0} dur={300} by={[700, 0]}>
    <Glow x={900 + 40} y={GY - 200} r={220} />
    <Bobo x={900} size={0.66} walk mood="happy" look={[1, 0]} holding="lantern" pose="hold" />
    <Mimi x={720} size={0.62} walk mood="happy" look={[1, 0]} />
    <Pip x={540} size={0.6} walk mood="happy" look={[1, 0]} />
    <Rocky x={360} size={0.62} walk mood="excited" look={[1, 0]} />
  </Move>
  <Pop at={at("together")}><T x={760} y={200} size={84} bg="#7c3aed" rotate={-3}>All together!</T></Pop>
  <Pop at={at("gate")}><T x={1700} y={540} size={60} bg="#b45309" rotate={3}>Through the gate</T></Pop>
</>; };

// 49  "Bobo held the lantern. It made a warm, golden glow."
const S49 = () => { const { at, frame } = useLine(); const g = ease(frame, at("glow") - 20, 40); const [lx, ly] = vp(960, GY, 0.84, "right", 170, 214); return <>
  <Meadow pond={false} glow={0} />
  <div style={{ ...FULL, background: "rgba(11,19,64,0.25)" }} />
  <Glow x={lx} y={ly} r={300 + g * 200} o={0.7 + g * 0.3} />
  <Bobo x={960} size={0.84} mood="happy" pose="hold" holding="lantern" look={[0.5, 0.3]} />
  <Pop at={at("lantern")}><T x={480} y={230} size={84} bg="#b45309" rotate={-3}>The lantern</T></Pop>
  <Pop at={at("golden")}><T x={1450} y={300} size={84} color="#fde047" stroke rotate={3}>Warm and golden!</T></Pop>
  <Sparkles x={lx} y={ly} at={at("glow")} spread={200} color="#fde68a" />
</>; };

// 50  "Crickets sang. Chirp, chirp!"
const Cricket: React.FC<{ x: number; y: number; s?: number; face?: number }> = ({ x, y, s = 1, face = 1 }) => {
  const f = useCurrentFrame(); const leg = Math.sin(f / 3) * 8;
  return <svg width={140 * s} height={90 * s} viewBox="-70 -60 140 90" style={{ position: "absolute", left: x - 70 * s, top: y - 60 * s, overflow: "visible", transform: `scaleX(${face})` }}>
    <path d={`M-20 0 L-50 ${-30 + leg} L-62 10`} stroke="#14532d" strokeWidth={5} fill="none" />
    <ellipse cx={0} cy={-6} rx={42} ry={18} fill="#4ade80" stroke="#14532d" strokeWidth={4} />
    <circle cx={42} cy={-14} r={15} fill="#4ade80" stroke="#14532d" strokeWidth={4} /><circle cx={48} cy={-18} r={4} fill="#14532d" />
    <path d="M50 -26 Q70 -56 60 -60 M44 -28 Q50 -58 40 -62" stroke="#14532d" strokeWidth={3} fill="none" />
    <path d="M10 6 l-6 18 M24 6 l6 18" stroke="#14532d" strokeWidth={4} />
  </svg>;
};
const S50 = () => { const { at } = useLine(); return <>
  <Meadow pond={false} />
  <Cricket x={420} y={790} s={1.3} />
  <Cricket x={1500} y={800} s={1.1} face={-1} />
  <Notes x={420} y={620} at={at("sang")} />
  <Notes x={1500} y={640} at={at("chirp")} />
  <Move at={0} dur={300} by={[260, 0]}>
    <Glow x={820} y={GY - 200} r={200} />
    <Bobo x={780} size={0.56} walk holding="lantern" pose="hold" look={[1, 0]} />
    <Mimi x={640} size={0.52} walk look={[1, 0]} />
    <Pip x={510} size={0.5} walk look={[1, 0]} />
    <Rocky x={380} size={0.52} walk look={[1, 0]} />
  </Move>
  <Show at={at("chirp")}><Pop at={at("chirp")}><T x={600} y={250} size={96} color="#86efac" stroke rotate={-4}>Chirp!</T></Pop></Show>
  <Show at={at("chirp", 2)}><Pop at={at("chirp", 2)}><T x={1350} y={300} size={96} color="#86efac" stroke rotate={4}>Chirp!</T></Pop></Show>
</>; };

// 51  "And there was the pond, quiet and still."
const S51 = () => { const { at } = useLine(); return <>
  <Focus x={PC[0]} y={PC[1]} to={1.25} tx={1100} ty={600} dur={200}><Meadow /></Focus>
  <Pop at={at("pond")}><T x={700} y={250} size={100} bg="#1d4ed8" rotate={-3}>The pond!</T></Pop>
  <Pop at={at("quiet")}><T x={700} y={420} size={76} color="#c7d2fe" stroke rotate={2}>Quiet and still...</T></Pop>
</>; };

// 52  "Tula the turtle was resting on the grass by the water."
const S52 = () => { const { at } = useLine(); return <>
  <Meadow />
  <Tula x={560} size={0.72} mood="happy" look={[-0.5, 0.2]} face="right" />
  <Move at={0} dur={200} by={[300, 0]}><Glow x={-100} y={GY - 180} r={200} /><Bobo x={-140} size={0.6} walk holding="lantern" pose="hold" look={[1, 0]} /></Move>
  <Pop at={at("tula")}><T x={560} y={250} size={92} color="#4ade80" stroke rotate={-3}>Tula!</T></Pop>
  <Pop at={at("grass")}><T x={1240} y={480} size={66} bg="#15803d" rotate={2}>Resting on the grass</T></Pop>
</>; };

// 53  Tula: "Good evening, friends! Come and sit on the soft grass with me."
const S53 = () => { const { at } = useLine(); return <>
  <Meadow glow={0.5} />
  <Tula x={300} size={0.7} mood="happy" pose="wave" look={[1, 0]} />
  <Glow x={720} y={GY - 200} r={200} />
  <Bobo x={680} size={0.6} mood="happy" holding="lantern" pose="hold" look={[-1, 0]} face="left" />
  <Mimi x={880} size={0.56} mood="happy" look={[-1, 0]} face="left" />
  <Pip x={1060} size={0.54} mood="happy" look={[-1, 0]} face="left" />
  <Rocky x={1240} size={0.56} mood="excited" look={[-1, 0]} face="left" />
  <Pop at={at("evening")}><T x={640} y={200} size={84} bg="#16a34a" rotate={-3}>Good evening!</T></Pop>
  <Pop at={at("sit")}><T x={1300} y={240} size={70} color="#86efac" stroke rotate={2}>Sit on the soft grass</T></Pop>
</>; };

// 54  "They all sat down on the grass, not too close to the water."
const S54 = () => { const { at, frame } = useLine(); const sat = frame >= at("sat"); return <>
  <Meadow />
  {sat ? <Bank /> : <>
    <Tula x={SITS.tula} size={0.56} mood="happy" look={[1, -0.3]} />
    <Glow x={SITS.bobo - 90} y={GY - 60} r={260} /><Icon name="lantern" x={SITS.bobo - 110} y={GY - 40} size={110} color="#fbbf24" />
    <Bobo x={SITS.bobo} size={0.62} look={[1, 0]} /><Mimi x={SITS.mimi} size={0.6} look={[1, 0]} /><Pip x={SITS.pip} size={0.58} look={[1, 0]} /><Rocky x={SITS.rocky} size={0.6} look={[1, 0]} />
  </>}
  <Pop at={at("sat")}><T x={700} y={200} size={80} bg="#15803d" rotate={-3}>Sit down on the grass</T></Pop>
  <Pop at={at("close")}><T x={1460} y={440} size={70} bg="#0ea5e9" rotate={3}>Not too close!</T></Pop>
  <Pop at={at("close")}><svg width={W} height={1080} style={FULL}><path d="M1180 790 L1330 790" stroke="#fde047" strokeWidth={8} strokeDasharray="20 14" strokeLinecap="round" /></svg></Pop>
</>; };

// 55  "Then they looked up. Wow!"
const S55 = () => { const { at, frame } = useLine(); const up = frame >= at("up"); const lk: P = up ? [0.3, -1] : [1, -0.2]; return <>
  <Meadow />
  <Bank bobo={{ look: lk, mood: frame >= at("wow") ? "excited" : "happy" }} mimi={{ look: lk, mood: frame >= at("wow") ? "excited" : "happy" }} pip={{ look: lk, mood: frame >= at("wow") ? "excited" : "happy" }} rocky={{ look: lk, mood: frame >= at("wow") ? "excited" : "happy" }} tula={{ look: lk }} />
  <Show at={at("wow")}><Shake at={at("wow")} dur={14}><T x={1000} y={330} size={130} color="#fde047" stroke rotate={-3}>WOW!</T></Shake></Show>
</>; };

// 56  "With no tree in the way, the whole sky was full of stars!"  (tilt up into the sky)
const S56 = () => { const { at, frame } = useLine(); const p = ease(frame, 0, 120); return <>
  <AbsoluteFill style={{ transform: `translateY(${p * 280}px)` }}>
    <Meadow />
    <div style={{ position: "absolute", left: 0, top: -280, width: W, height: 300, background: "#0b1340" }} />
    <StarField x0={0} y0={-280} w={W} h={300} n={50} seed={41} size={1.1} />
  </AbsoluteFill>
  <Sparkles x={700} y={300} at={at("stars")} spread={400} count={12} color="#fef9c3" />
  <Pop at={at("tree")}><T x={960} y={120} size={70} bg="#15803d" rotate={-2}>No tree in the way!</T></Pop>
  <Pop at={at("stars")}><T x={1300} y={420} size={100} color="#fde047" stroke rotate={3}>So many stars!</T></Pop>
</>; };

// 57  "Then they looked down at the pond."
const S57 = () => { const { at, frame } = useLine(); const down = frame >= at("down"); const lk: P = down ? [1, 0.4] : [0.3, -1]; return <>
  <Meadow />
  <Bank bobo={{ look: lk }} mimi={{ look: lk }} pip={{ look: lk }} rocky={{ look: lk }} tula={{ look: lk }} />
  <Pop at={at("down")}><svg width={W} height={1080} style={FULL}><path d="M1240 420 V560" stroke="#fde047" strokeWidth={14} strokeLinecap="round" /><path d="M1200 520 L1240 570 L1280 520" stroke="#fde047" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg></Pop>
  <Pop at={at("pond")}><T x={1300} y={330} size={84} bg="#1d4ed8" rotate={3}>Down at the pond...</T></Pop>
</>; };

// 58  "The still water was full of stars too!"  (close on the pond)
const S58 = () => { const { at } = useLine(); return <>
  <Focus x={PC[0] + 100} y={PC[1]} to={2.3} tx={960} ty={560}><Meadow /></Focus>
  <Sparkles x={960} y={560} at={at("stars")} spread={360} count={10} color="#fef9c3" />
  <Pop at={at("stars")}><T x={960} y={200} size={100} color="#fde047" stroke rotate={-3}>Stars in the water!</T></Pop>
</>; };

// 59  Pip: "Stars up high, and stars down low! Mimi, it's magic!"
const S59 = () => { const { at } = useLine(); return <>
  <Meadow />
  <Bank pip={{ mood: "excited", pose: "cheer", look: [-1, -0.2], face: "left" }} mimi={{ mood: "excited", look: [1, -0.2] }} />
  <Pop at={at("high")}><T x={1500} y={150} size={74} bg="#1d4ed8" rotate={-2}>Stars up high...</T></Pop>
  <Pop at={at("low")}><T x={1500} y={560} size={74} bg="#4338ca" rotate={2}>...stars down low!</T></Pop>
  <Pop at={at("magic")}><T x={840} y={250} size={96} color="#f9a8d4" stroke rotate={-3}>It's magic!</T></Pop>
  <Sparkles x={SITS.mimi} y={420} at={at("magic")} spread={200} />
</>; };

// 60  Bobo: "Did you know? A shooting star is not really a star."
const S60 = () => { const { at } = useLine(); return <>
  <Meadow />
  <Bank lantern={false} bobo={{ mood: "excited", pose: "point", look: [1, -0.6] }} />
  <Pop at={at("know")}><T x={760} y={160} size={84} bg="#2563eb" rotate={-3}>Did you know?</T></Pop>
  <Pop at={at("really")}><T x={1400} y={300} size={72} color="#fde047" stroke rotate={3}>Not really a star!</T></Pop>
  <Pop at={at("really")}><Icon name="star" x={1400} y={460} size={130} color="#facc15" /></Pop>
  <Show at={at("really") + 12}><svg width={W} height={1080} style={FULL}><path d="M1320 540 L1480 380" stroke="#ef4444" strokeWidth={16} strokeLinecap="round" /></svg></Show>
</>; };

// 61  Bobo: "It's a tiny bit of space dust, glowing as it zooms by!"  (a dust speck glowing, close-up circle)
const S61 = () => { const { at, frame } = useLine(); const g = ease(frame, at("glowing") - 10, 30); return <>
  <Meadow />
  <Bank lantern={false} bobo={{ mood: "excited", pose: "open", look: [1, -0.6] }} />
  <Pop at={at("tiny")}><div style={{ position: "absolute", left: 1060, top: 90, width: 620, height: 620, borderRadius: "50%", background: "radial-gradient(circle,#1e1b6b 0%,#0b1340 100%)", border: "14px solid #c7d2fe", overflow: "hidden" }}>
    <div style={{ position: "relative", width: 620, height: 620 }}>
      <StarField x0={0} y0={0} w={620} h={620} n={20} seed={51} />
      <svg width={620} height={620} style={FULL}>
        <line x1={310 + 160 * g} y1={310 - 100 * g} x2={310} y2={310} stroke="#fde68a" strokeWidth={30 * g} strokeLinecap="round" opacity={0.7} />
        <circle cx={310} cy={310} r={26 + g * 30} fill="#fef08a" opacity={g * 0.5} />
        <path d="M296 296 L318 292 L328 312 L314 330 L294 322 Z" fill={g > 0.3 ? "#fffbeb" : "#a8a29e"} stroke="#57534e" strokeWidth={4} />
      </svg>
    </div>
  </div></Pop>
  <Pop at={at("space")}><T x={1370} y={770} size={66} bg="#4338ca" rotate={-2}>Space dust!</T></Pop>
  <Pop at={at("glowing")}><T x={760} y={160} size={84} color="#fde047" stroke rotate={-3}>Glow!</T></Pop>
</>; };

// 62  "Everyone watched and waited, very quietly."
const S62 = () => { const { at } = useLine(); return <>
  <Meadow />
  <Bank bobo={{ look: [0.4, -1], mood: "thinking" }} mimi={{ look: [0.4, -1], mood: "thinking" }} pip={{ look: [0.4, -1], mood: "thinking" }} rocky={{ look: [0.4, -1], mood: "thinking" }} tula={{ look: [0.4, -1] }} />
  <Pop at={at("waited")}><T x={1300} y={250} size={84} bg="#4338ca" rotate={-3}>Wait... wait...</T></Pop>
  <Pop at={at("quietly")}><T x={1300} y={420} size={90} color="#c7d2fe" stroke rotate={2}>Shh...</T></Pop>
</>; };

// 63  "Then... zip! A bright streak of light shot across the sky."
const S63 = () => { const { at, frame } = useLine(); const z = at("zip"); return <>
  <Meadow shoot={[z]} />
  <Bank bobo={{ look: [0.6, -1], mood: frame >= z ? "surprised" : "thinking" }} mimi={{ look: [0.6, -1], mood: frame >= z ? "surprised" : "thinking" }} pip={{ look: [0.6, -1], mood: frame >= z ? "surprised" : "thinking" }} rocky={{ look: [0.6, -1], mood: frame >= z ? "surprised" : "thinking" }} tula={{ look: [0.6, -1] }} />
  <Show at={z}><Shake at={z} dur={14}><T x={700} y={240} size={130} color="#fde047" stroke rotate={-4}>ZIP!</T></Shake></Show>
</>; };

// 64  "And at the same time, it zipped across the pond too!"  (the same streak again, in the sky and in the water)
const S64 = () => { const { at } = useLine(); const z = at("zipped") - 10; return <>
  <Focus x={PC[0] + 60} y={460} to={1.25} tx={1100} ty={470}><Meadow shoot={[z]} /></Focus>
  <Pop at={at("same")}><T x={560} y={200} size={84} bg="#7c3aed" rotate={-3}>At the same time!</T></Pop>
  <Pop at={at("pond")}><T x={560} y={640} size={80} color="#7dd3fc" stroke rotate={2}>In the pond too!</T></Pop>
</>; };

// 65  Rocky: "A shooting star! Two shooting stars! One up, one down!"
const S65 = () => { const { at } = useLine(); return <>
  <Meadow shoot={[at("two")]} />
  <Bank rocky={{ mood: "excited", pose: "cheer", look: [0.5, -0.6] }} pip={{ mood: "excited" }} mimi={{ mood: "excited" }} />
  <Pop at={at("two")}><T x={760} y={180} size={96} bg="#1d4ed8" rotate={-3}>TWO shooting stars!</T></Pop>
  <Pop at={at("up")}><T x={1640} y={200} size={70} bg="#4338ca" rotate={3}>One up!</T></Pop>
  <Pop at={at("down")}><T x={1700} y={560} size={66} bg="#4338ca" rotate={-3}>One down!</T></Pop>
</>; };

// 66  Pip: "Mimi, it was your idea. You make the first wish!"
const S66 = () => { const { at } = useLine(); return <>
  <Meadow />
  <Bank pip={{ mood: "excited", pose: "point", look: [-1, 0], face: "left" }} mimi={{ mood: "surprised", look: [1, 0] }} rocky={{ look: [-1, 0], face: "left" }} bobo={{ look: [1, 0] }} />
  <Pop at={at("idea")}><T x={1300} y={200} size={80} bg="#db2777" rotate={3}>Your idea!</T></Pop>
  <Pop at={at("first")}><T x={1300} y={360} size={84} color="#fde047" stroke rotate={-2}>Make the first wish!</T></Pop>
</>; };

// 67  "Mimi closed her eyes and smiled."  (close-up)
const MIMI_FACE = vp(SITS.mimi, GY, 0.6, "right", 100, 110, 1);
const S67 = () => { const { at, frame } = useLine(); return <>
  <Focus x={MIMI_FACE[0]} y={MIMI_FACE[1] + 40} to={2.1} tx={960} ty={460}>
    <Meadow />
    <Bank mimi={{ mood: frame >= at("closed") ? (frame >= at("smiled") ? "sleepy" : "sleepy") : "happy", look: [0, -0.2] }} />
  </Focus>
  <Pop at={at("closed")}><T x={420} y={220} size={80} bg="#7c3aed" rotate={-3}>Eyes closed...</T></Pop>
  <Pop at={at("smiled")}><T x={1500} y={240} size={80} color="#f9a8d4" stroke rotate={3}>A smile!</T></Pop>
  <Sparkles x={960} y={300} at={at("smiled")} spread={240} />
</>; };

// 68  Mimi: "I wish that we always listen to each other."  (her wish: friends with big ears, hearts)
const S68 = () => { const { at } = useLine(); return <>
  <Meadow />
  <Bank mimi={{ mood: "happy", look: [0.3, -0.6] }} />
  <Thought x={1300} y={300} w={720} h={420} at={at("wish")} tail={[SITS.mimi + 60, 380]}>
    <div style={{ ...FULL, background: "linear-gradient(180deg,#e0e7ff,#fce7f3)" }} />
    {["bobo", "pip", "rocky", "mimi"].map((id, i) => <Character key={id} id={id} x={120 + i * 160} y={400} size={0.3} mood="happy" pose={i === 3 ? "open" : "think"} look={[i === 3 ? -1 : 1, 0]} face={i === 3 ? "left" : "right"} />)}
  </Thought>
  <Hearts x={1300} y={400} at={at("listen")} count={5} />
  <Pop at={at("listen")}><T x={1300} y={640} size={74} bg="#db2777" rotate={-2}>Always listen!</T></Pop>
</>; };

// 69  "Zip! Zip! More shooting stars! Everyone made a wish."
const S69 = () => { const { at, frame } = useLine(); const z1 = at("zip"), z2 = at("zip", 2); return <>
  <Meadow shoot={[z1, z2, at("more"), at("wish")]} />
  <Bank bobo={{ mood: frame >= at("wish") ? "sleepy" : "excited", look: [0.5, -1] }} mimi={{ mood: frame >= at("wish") ? "sleepy" : "excited", look: [0.5, -1] }} pip={{ mood: frame >= at("wish") ? "sleepy" : "excited", look: [0.5, -1] }} rocky={{ mood: frame >= at("wish") ? "sleepy" : "excited", look: [0.5, -1] }} tula={{ mood: frame >= at("wish") ? "sleepy" : "happy" }} />
  <Show at={z1}><Pop at={z1}><T x={1500} y={180} size={96} color="#fde047" stroke rotate={4}>Zip!</T></Pop></Show>
  <Show at={z2}><Pop at={z2}><T x={500} y={200} size={96} color="#fde047" stroke rotate={-4}>Zip!</T></Pop></Show>
  <Pop at={at("wish")}><T x={1000} y={360} size={80} bg="#7c3aed" rotate={2}>Make a wish!</T></Pop>
</>; };

// 70  Rocky: "Mimi, next time, I'll stop bouncing and listen."
const S70 = () => { const { at } = useLine(); return <>
  <Meadow />
  <Bank rocky={{ mood: "happy", pose: "think", look: [-1, 0], face: "left" }} mimi={{ look: [1, 0] }} pip={{ look: [1, 0] }} />
  <Pop at={at("bouncing")}><T x={1400} y={200} size={80} bg="#475569" rotate={3}>No more bouncing...</T></Pop>
  <Pop at={at("listen")}><T x={1400} y={360} size={84} color="#fde047" stroke rotate={-2}>I'll listen!</T></Pop>
</>; };

// 71  Pip: "And I'll stop stretching and listen too!"
const S71 = () => { const { at } = useLine(); return <>
  <Meadow />
  <Bank pip={{ mood: "happy", pose: "think", look: [-1, 0], face: "left" }} mimi={{ look: [1, 0], mood: "excited" }} />
  <Pop at={at("stretching")}><T x={1400} y={200} size={80} bg="#db2777" rotate={-3}>No more stretching...</T></Pop>
  <Pop at={at("listen")}><T x={1400} y={360} size={84} color="#fde047" stroke rotate={2}>I'll listen too!</T></Pop>
</>; };

// 72  Bobo: "And Mimi, never be shy to share your ideas. They're wonderful!"
const S72 = () => { const { at } = useLine(); return <>
  <Meadow />
  <Bank bobo={{ mood: "excited", pose: "open", look: [1, 0] }} mimi={{ look: [-1, 0], face: "left", mood: "happy" }} />
  <Pop at={at("shy")}><T x={1400} y={200} size={80} bg="#2563eb" rotate={3}>Never be shy!</T></Pop>
  <Pop at={at("wonderful")}><T x={1400} y={370} size={92} color="#fde047" stroke rotate={-2}>Your ideas are wonderful!</T></Pop>
  <Sparkles x={SITS.mimi} y={420} at={at("wonderful")} spread={220} />
</>; };

// 73  "Mimi's whiskers wiggled. Her cheeks turned rosy pink."  (close-up)
const S73 = () => { const { at, frame } = useLine(); const p = ease(frame, at("pink"), 30); const wig = frame >= at("wiggled") && frame < at("wiggled") + 50 ? Math.sin(frame / 2) * 2 : 0; return <>
  <Focus x={MIMI_FACE[0]} y={MIMI_FACE[1] + 40} to={2.1} tx={960} ty={460}>
    <Meadow />
    <div style={{ ...FULL, transform: `rotate(${wig}deg)`, transformOrigin: `${MIMI_FACE[0]}px ${MIMI_FACE[1]}px` }}><Bank mimi={{ mood: frame >= at("cheeks") ? "excited" : "happy", look: [0, 0] }} /></div>
    <Blush x={SITS.mimi} size={0.6} face="right" p={p} sit={1} />
  </Focus>
  <Pop at={at("wiggled")}><T x={400} y={220} size={80} color="#fde047" stroke rotate={-4}>Wiggle!</T></Pop>
  <Pop at={at("pink")}><T x={1520} y={240} size={80} bg="#db2777" rotate={3}>Rosy pink!</T></Pop>
  <Hearts x={960} y={480} at={at("pink")} count={4} />
</>; };

// 74  Tula: "Your small voice shared a big idea tonight, Mimi."
const S74 = () => { const { at } = useLine(); return <>
  <Meadow />
  <Bank tula={{ mood: "happy", pose: "open", look: [1, -0.4] }} mimi={{ look: [-1, 0], face: "left", mood: "excited" }} />
  <Pop at={at("small")}><T x={1300} y={200} size={70} bg="#a78bfa" rotate={-2}>A small voice...</T></Pop>
  <Pop at={at("big")}><T x={1300} y={360} size={96} color="#7c3aed" stroke rotate={2}>...a BIG idea!</T></Pop>
</>; };

// 75  Mimi: "I just took a big breath first!"
const S75 = () => { const { at, frame } = useLine(); const br = frame >= at("breath") - 10 ? Math.sin(clamp01((frame - at("breath") + 10) / 50) * Math.PI) : 0; return <>
  <Meadow />
  <Bank mimi={{ mood: "excited", look: [0, -0.3], arms: [40 + br * 60, 40 + br * 60] }} />
  <div style={{ position: "absolute", left: SITS.mimi - 60, top: 230, width: 120, height: 80, borderRadius: "50%", background: "#bae6fd", opacity: br * 0.8, transform: `scale(${0.6 + br})` }} />
  <Pop at={at("breath")}><T x={1300} y={240} size={92} bg="#0ea5e9" rotate={-3}>A big breath!</T></Pop>
  <Sparkles x={SITS.mimi} y={380} at={at("first")} spread={200} />
</>; };

// 76  "They stayed by the pond, counting stars."  (numbers pop over the stars)
const COUNT_AT: P[] = [[1500, 120], [1250, 230], [1700, 300], [980, 120], [1420, 420]];
const S76 = () => { const { at, frame } = useLine(); const c = at("counting"); return <>
  <Meadow />
  <Bank bobo={{ look: [0.5, -1], pose: "point" }} pip={{ look: [0.5, -1] }} mimi={{ look: [0.5, -1], pose: "point" }} rocky={{ look: [0.5, -1] }} />
  {COUNT_AT.map(([x, y], i) => <Show key={i} at={c + i * 14}><Pop at={c + i * 14}><T x={x} y={y + 50} size={70} color="#fde047" stroke>{String(i + 1)}</T></Pop></Show>)}
  <Pop at={at("pond")}><T x={600} y={180} size={76} bg="#4338ca" rotate={-3}>Counting stars...</T></Pop>
  {frame > c + 80 && <Sparkles x={1350} y={260} spread={300} color="#fef9c3" />}
</>; };

// 77  "Until Pip gave a big, sleepy yawn."
const S77 = () => { const { at, frame } = useLine(); const y = frame >= at("yawn"); return <>
  <Meadow />
  <Bank pip={{ mood: y ? "sleepy" : "happy", pose: y ? "cheer" : "idle", look: [0, -0.4] }} mimi={{ look: [1, 0], mood: y ? "sleepy" : "happy" }} rocky={{ look: [-1, 0], face: "left" }} />
  <Pop at={at("yawn")}><T x={1400} y={250} size={110} color="#c7d2fe" stroke rotate={-3}>Yaaawn!</T></Pop>
  <Pop at={at("sleepy")}><Icon name="moon" x={1400} y={460} size={140} color="#fde68a" /></Pop>
</>; };

// 78  "Then they walked home together, under the stars."
const S78 = () => { const { at } = useLine(); return <>
  <Meadow pond={false} houses />
  <Move at={0} dur={340} by={[-760, 0]}>
    <Glow x={1240} y={GY - 200} r={220} />
    <Bobo x={1280} size={0.6} walk holding="lantern" pose="hold" look={[-1, 0]} face="left" />
    <Mimi x={1460} size={0.56} walk look={[-1, -0.3]} face="left" />
    <Pip x={1620} size={0.54} walk mood="sleepy" look={[-1, 0]} face="left" />
    <Rocky x={1780} size={0.56} walk look={[-1, -0.3]} face="left" />
  </Move>
  <Pop at={at("home")}><T x={1100} y={200} size={84} bg="#7c3aed" rotate={-3}>Home together</T></Pop>
  <Pop at={at("stars")}><T x={1100} y={360} size={74} color="#fde047" stroke rotate={2}>Under the stars</T></Pop>
</>; };

// 79  Bobo: "Your ideas matter, so say them out loud! And good friends always listen."  (the lesson)
const S79 = () => { const { at } = useLine(); return <>
  <Meadow />
  <Bobo x={280} size={0.74} mood="excited" pose="cheer" look={[0.4, -0.2]} jump={at("loud")} />
  <Mimi x={1700} size={0.62} mood="excited" pose="cheer" look={[-1, -0.2]} face="left" />
  <T x={1000} y={150} size={74} bg="#db2777" rotate={-2} at={at("ideas")}>Your ideas matter!</T>
  <Pop at={at("loud")}><T x={1000} y={300} size={96} color="#fde047" stroke rotate={2}>Say them out loud!</T></Pop>
  <Pop at={at("listen")}><T x={1000} y={470} size={70} bg="#2563eb" rotate={-2}>Good friends always listen</T></Pop>
  <Sparkles x={1000} y={300} at={at("loud")} spread={420} count={10} />
</>; };

// 80  Bobo: "Little explorers, what big idea would YOU like to share?"
const S80 = () => { const { at } = useLine(); return <>
  <Meadow />
  <Bobo x={620} size={0.9} mood="excited" pose="point" look={[0, 0.4]} />
  <Pop at={at("you")}><T x={1300} y={190} size={100} bg="#7c3aed" rotate={-3}>And YOU?</T></Pop>
  <Pop at={at("share")}><T x={1300} y={360} size={76} color="#fde047" stroke rotate={2}>What's your big idea?</T></Pop>
  <Pop at={at("idea")}><Icon name="bulb" x={1300} y={560} size={160} color="#facc15" /></Pop>
  <Sparkles x={1300} y={560} at={at("idea")} spread={160} />
</>; };

// 81  Bobo: "Bye-bye, little explorers! See you in the next story!"
const S81 = () => { const { at } = useLine(); return <>
  <Meadow pond={false} houses />
  <TitleSign x={1380} y={300} />
  <Bobo x={640} size={0.86} mood="excited" pose="wave" look={[0.3, 0.2]} jump={at("next")} />
  <Mimi x={330} size={0.66} mood="excited" pose="wave" look={[0.4, 0.2]} />
  <Pop at={at("bye-bye")}><T x={1380} y={640} size={90} bg="#db2777" rotate={-2}>Bye-bye!</T></Pop>
  <Sparkles x={1380} y={300} at={at("story")} spread={380} count={10} color="#fef08a" />
</>; };

/* ============================== thumbnail art (no text) ============================== */

const ThumbArt: React.FC = () => {
  const SSF: P = [1910, 10], SST: P = [1520, 170];
  const hx = 1520, hy = 170;
  return <>
    <Meadow />
    {/* a frozen shooting star in the sky and its twin in the pond */}
    <svg width={W} height={1080} style={FULL}>
      <defs><linearGradient id="thss" x1={SSF[0]} y1={SSF[1]} x2={SST[0]} y2={SST[1]} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#fef9c3" stopOpacity={0} /><stop offset="1" stopColor="#fffbeb" /></linearGradient></defs>
      <line x1={SSF[0]} y1={SSF[1]} x2={hx} y2={hy} stroke="url(#thss)" strokeWidth={18} strokeLinecap="round" />
      <circle cx={hx} cy={hy} r={70} fill="#fffbeb" opacity={0.25} /><circle cx={hx} cy={hy} r={26} fill="#fffbeb" />
    </svg>
    <Glow x={330} y={760} r={300} />
    <Icon name="lantern" x={300} y={800} size={130} color="#fbbf24" />
    <Character id="mimi" x={1240} y={GY + 250} size={1.25} mood="excited" pose="point" look={[0.5, -0.9]} />
    <Sparkles x={1520} y={170} spread={160} color="#fef9c3" />
  </>;
};

export default episode({
  id: "x05",
  timing,
  world: "story",
  wide: true,
  accent: "#facc15",
  flags: {},
  musicVolume: 0.1,
  thumb: { art: ThumbArt, title: "Stars in the Pond?!", sub: "A shooting star wish", side: "left", color: "#facc15" },
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27, S28, S29,
    S30, S31, S32, S33, S34, S35, S36, S37, S38, S39, S40, S41, S42, S43, S44, S45, S46, S47, S48, S49, S50, S51, S52, S53, S54, S55, S56, S57, S58, S59,
    S60, S61, S62, S63, S64, S65, S66, S67, S68, S69, S70, S71, S72, S73, S74, S75, S76, S77, S78, S79, S80, S81],
});
