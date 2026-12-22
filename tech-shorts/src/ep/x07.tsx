// x07: Bobo the Story Explorer, Episode 7: "Fizz's Big Honey Dream | Panchatantra Full Story"  (16:9 long video, daily run 2026-12-22)
// PANCHATANTRA SERIES #2, retelling "The Brahmin's Dream" (castles in the air / the pot of flour), kid-safe.
// On a golden evening Bobo brings Fizz a pot of Granny's honey (thank you for fixing the fence). Fizz puts it on the shelf
// above his bed, puts on his nightcap and dreams: trade the honey for berry seeds, a hundred berry bushes, a mountain of
// berry pies, a shiny red cart, the biggest bakery on Hoppleberry Hill with a golden bell ("Fizz's Famous Pies"), everyone
// cheering ... and his famous happy dance, with one big happy KICK. In his real bed the kick bumps the wall, the pot tips,
// and sticky honey drips on his nose, ears and tail. No bakery, no pies: one sticky fox in one sticky bed. He feels sad,
// licks the honey, giggles at himself. Next morning Bobo, Pip and Mimi help (nobody laughs at him), there's a little honey
// left, and they bake ONE small honey cake together right now (Granny helps with the oven) and share it.
// Original ending softened: nobody is hurt (no breaking pot, no kicking anyone), just a sticky mess and a laugh.
// Places (new): Fizz's round den in the meadow at golden SUNSET, inside the den by lamplight at night, the pastel dream world,
// the den and garden on a bright morning. Frame 1920x1080, feet on GY = 800, captions y 846-1046. Props for the Short (e23) are exported.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import timing from "../timing/x07.json";
import { episode, useLine, Character, Icon, Txt, Sparkles, Hearts, Shake, Show, Pop, Mark, Bush, Counter, ease } from "../kit";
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
export type Who = Partial<{ x: number; y: number; size: number; mood: Mood; pose: Pose; look: P; face: "left" | "right"; holding: string; walk: boolean; jump: number; at: number; out: number; arms: [number, number]; talk: boolean; towel: string }>;

/* ============================== exported props (also used in e23) ============================== */

/** Draw in a character's own 200x270 drawing space (things stick to its head, nose, tail). */
export const Over: React.FC<{ x: number; y: number; size: number; face?: "left" | "right"; children: React.ReactNode }> = ({ x, y, size, face = "right", children }) => {
  const k = 2.6 * size, ty = y - 270 * k + 10 * size;
  const tf = face === "left" ? `translate(${x + 100 * k} ${ty}) scale(${-k} ${k})` : `translate(${x - 100 * k} ${ty}) scale(${k})`;
  return <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}><g transform={tf}>{children}</g></svg>;
};

/** Fizz's blue-and-white striped nightcap with a pompom (drawing space of the character). */
export const CapArt: React.FC = () => <g>
  <path d="M50 74 Q54 22 112 6 Q160 -4 194 38 Q172 30 150 40 Q148 58 150 74 Z" fill="#6366f1" stroke="#3730a3" strokeWidth={4} strokeLinejoin="round" />
  <path d="M70 52 Q100 30 140 26 M84 32 Q120 14 160 14" stroke="#c7d2fe" strokeWidth={7} fill="none" strokeLinecap="round" />
  <rect x={44} y={62} width={112} height={20} rx={10} fill="white" stroke="#a5b4fc" strokeWidth={3} />
  <circle cx={196} cy={42} r={15} fill="white" stroke="#a5b4fc" strokeWidth={3} />
</g>;

/** Honey blobs on Fizz (drawing space). parts: 1 = nose, 2 = + ears, 3 = + tail. */
export const HoneyArt: React.FC<{ parts?: number; drop?: number }> = ({ parts = 3, drop = 0 }) => {
  const blob = (cx: number, cy: number, r: number, k: number) => <g key={k}>
    <path d={`M${cx - r} ${cy} Q${cx - r} ${cy - r} ${cx} ${cy - r} Q${cx + r} ${cy - r} ${cx + r} ${cy} Q${cx + r * 0.8} ${cy + r * 0.5} ${cx + r * 0.5} ${cy + r * 0.4} L${cx + r * 0.4} ${cy + r * 1.3} Q${cx + r * 0.2} ${cy + r * 1.6} ${cx} ${cy + r * 1.3} L${cx - r * 0.1} ${cy + r * 0.5} Q${cx - r * 0.7} ${cy + r * 0.8} ${cx - r} ${cy} Z`} fill="#f59e0b" stroke="#b45309" strokeWidth={2.5} opacity={0.95} />
    <ellipse cx={cx - r * 0.35} cy={cy - r * 0.45} rx={r * 0.3} ry={r * 0.16} fill="#fde68a" />
  </g>;
  return <g>
    {parts >= 1 && blob(100, 112, 14, 1)}
    {parts >= 1 && drop > 0 && <g><ellipse cx={104} cy={128 + drop * 40} rx={5} ry={7} fill="#f59e0b" stroke="#b45309" strokeWidth={2} /></g>}
    {parts >= 2 && <>{blob(66, 46, 16, 2)}{blob(136, 40, 15, 3)}</>}
    {parts >= 3 && blob(178, 160, 18, 4)}
  </g>;
};

/** A little pink tongue licking the nose (drawing space). */
const TongueArt: React.FC<{ p: number }> = ({ p }) => p <= 0 ? null : <path d={`M92 132 Q100 ${132 - 22 * p} 108 132 Z`} fill="#fb7185" stroke="#9f1239" strokeWidth={2.5} />;

/** Granny's honey: a round blue clay pot with a cream cloth tied on top. (x, y) = bottom centre.
 *  tip = degrees (tips to the right around its bottom-right corner), cloth 1 = on, open 0..1 = cloth lifted, glow 0..1. */
export const HoneyPot: React.FC<{ x: number; y: number; s?: number; tip?: number; cloth?: number; open?: number; glow?: number; drip?: boolean; level?: number }> = ({ x, y, s = 1, tip = 0, cloth = 1, open = 0, glow = 0, drip, level = 1 }) => {
  const f = useCurrentFrame();
  return <svg width={240 * s} height={230 * s} viewBox="-120 -200 240 230" style={{ position: "absolute", left: x - 120 * s, top: y - 200 * s, overflow: "visible" }}>
    {glow > 0 && <circle cx={0} cy={-80} r={130} fill="#fde68a" opacity={glow * (0.45 + 0.1 * Math.sin(f / 9))} />}
    <g transform={`rotate(${tip} 46 0)`}>
      <path d="M-50 -130 Q-80 -118 -78 -70 Q-76 -12 -42 0 H42 Q76 -12 78 -70 Q80 -118 50 -130 Z" fill="#3b82f6" stroke="#1e3a8a" strokeWidth={6} strokeLinejoin="round" />
      <path d="M-74 -78 Q-55 -64 -37 -78 Q-18 -92 0 -78 Q18 -64 37 -78 Q55 -92 74 -78" stroke="white" strokeWidth={7} fill="none" strokeLinecap="round" />
      {[-44, -14, 16, 46].map((dx) => <circle key={dx} cx={dx} cy={-44} r={6} fill="#bfdbfe" />)}
      <ellipse cx={-46} cy={-100} rx={10} ry={20} fill="#93c5fd" opacity={0.8} />
      <rect x={-56} y={-148} width={112} height={22} rx={10} fill="#2563eb" stroke="#1e3a8a" strokeWidth={6} />
      {cloth < 1 && level > 0 && <ellipse cx={0} cy={-140} rx={44 * Math.min(1, level + 0.3)} ry={8} fill="#f59e0b" />}
      {drip && <path d="M30 -146 Q36 -120 30 -112 Q24 -120 30 -146 Z M-20 -146 Q-15 -128 -20 -122 Q-25 -128 -20 -146 Z" fill="#f59e0b" stroke="#b45309" strokeWidth={2} />}
      {cloth > 0 && <g transform={`translate(${open * 40} ${-open * 70}) rotate(${open * 24})`} opacity={cloth}>
        <path d="M-66 -142 Q0 -184 66 -142 L60 -116 Q30 -106 0 -112 Q-30 -106 -60 -116 Z" fill="#fef3c7" stroke="#d97706" strokeWidth={5} strokeLinejoin="round" />
        {open < 0.2 && <path d="M-58 -128 Q0 -120 58 -128" stroke="#dc2626" strokeWidth={6} fill="none" strokeLinecap="round" />}
      </g>}
    </g>
  </svg>;
};

/** A berry pie (x, y = bottom centre). */
export const Pie: React.FC<{ x: number; y: number; s?: number; sugar?: boolean; steam?: boolean }> = ({ x, y, s = 1, sugar, steam }) => {
  const f = useCurrentFrame();
  return <svg width={220 * s} height={150 * s} viewBox="-110 -120 220 150" style={{ position: "absolute", left: x - 110 * s, top: y - 120 * s, overflow: "visible" }}>
    <ellipse cx={0} cy={-6} rx={104} ry={22} fill="#e2e8f0" stroke="#94a3b8" strokeWidth={4} />
    <path d="M-92 -14 Q-96 -66 0 -72 Q96 -66 92 -14 Q0 6 -92 -14 Z" fill="#f5b95f" stroke="#b7791f" strokeWidth={5} />
    {[-50, -16, 18, 52].map((dx) => <path key={dx} d={`M${dx - 14} -64 L${dx + 14} -14`} stroke="#d6922e" strokeWidth={8} strokeLinecap="round" />)}
    {[-60, -28, 6, 40, 70, -40, 24].map((dx, i) => <circle key={i} cx={dx} cy={i > 4 ? -54 : -32} r={7} fill="#dc2626" stroke="#7f1d1d" strokeWidth={2} />)}
    {sugar && [[-60, -46], [-10, -60], [40, -40], [70, -26], [-30, -22]].map(([sx, sy], i) => <path key={i} d={`M${sx} ${sy - 9} L${sx + 3} ${sy - 2} L${sx + 9} ${sy} L${sx + 3} ${sy + 2} L${sx} ${sy + 9} L${sx - 3} ${sy + 2} L${sx - 9} ${sy} L${sx - 3} ${sy - 2} Z`} fill="white" opacity={0.6 + 0.4 * Math.sin(f / 6 + i)} />)}
    {steam && [-30, 0, 30].map((dx, i) => <path key={i} d={`M${dx} -80 q-12 -18 0 -36 q12 -18 0 -36`} stroke="white" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.5 + 0.3 * Math.sin(f / 10 + i)} transform={`translate(0 ${-((f / 2 + i * 8) % 12)})`} />)}
  </svg>;
};

/** A stack of n pies (n may be fractional while growing). */
export const PieStack: React.FC<{ x: number; y: number; s?: number; n: number }> = ({ x, y, s = 1, n }) => <>
  {Array.from({ length: Math.ceil(n) }, (_, i) => { const p = clamp01(n - i); return p <= 0 ? null : <div key={i} style={{ ...FULL, opacity: p, transform: `translateY(${(1 - p) * -40}px)` }}><Pie x={x + Math.sin(i * 1.7) * 8 * s} y={y - i * 58 * s} s={s} sugar={i % 3 === 2} /></div>; })}
</>;

/** A sack of berry seeds. */
export const SeedBag: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <svg width={240 * s} height={260 * s} viewBox="-120 -250 240 260" style={{ position: "absolute", left: x - 120 * s, top: y - 250 * s, overflow: "visible" }}>
    <path d="M-80 0 Q-104 -110 -60 -180 L-40 -200 Q0 -186 40 -200 L60 -180 Q104 -110 80 0 Z" fill="#d6a75c" stroke="#8a5a1e" strokeWidth={6} strokeLinejoin="round" />
    <path d="M-46 -198 Q0 -228 46 -198" stroke="#8a5a1e" strokeWidth={6} fill="#c08a3e" />
    <path d="M-56 -178 Q0 -166 56 -178" stroke="#dc2626" strokeWidth={10} fill="none" strokeLinecap="round" />
    <circle cx={0} cy={-80} r={42} fill="#fef3c7" stroke="#8a5a1e" strokeWidth={4} />
    {[[-14, -88], [10, -94], [0, -70], [16, -70], [-16, -66]].map(([sx, sy], i) => <ellipse key={i} cx={sx} cy={sy} rx={7} ry={10} fill="#7c2d12" transform={`rotate(${i * 30} ${sx} ${sy})`} />)}
    {[[-20, -206], [6, -214], [24, -204]].map(([sx, sy], i) => <ellipse key={`t${i}`} cx={sx} cy={sy} rx={6} ry={9} fill="#7c2d12" />)}
  </svg>
);

/** A shiny red cart full of pies (x, y = bottom centre). roll = wheel turn. */
export const Cart: React.FC<{ x: number; y: number; s?: number; roll?: number }> = ({ x, y, s = 1, roll = 0 }) => <>
  <svg width={420 * s} height={300 * s} viewBox="-210 -280 420 300" style={{ position: "absolute", left: x - 210 * s, top: y - 280 * s, overflow: "visible" }}>
    <path d="M150 -110 L210 -180" stroke="#7c2d12" strokeWidth={14} strokeLinecap="round" />
    <path d="M-170 -150 H160 L140 -60 H-150 Z" fill="#ef4444" stroke="#7f1d1d" strokeWidth={7} strokeLinejoin="round" />
    <path d="M-150 -128 H140" stroke="#fecaca" strokeWidth={7} strokeLinecap="round" />
    {[-100, 100].map((wx) => <g key={wx} transform={`translate(${wx} -46) rotate(${roll})`}><circle r={46} fill="#fde68a" stroke="#7c2d12" strokeWidth={8} />{[0, 60, 120].map((a) => <line key={a} x1={-40} y1={0} x2={40} y2={0} stroke="#7c2d12" strokeWidth={6} transform={`rotate(${a})`} />)}<circle r={10} fill="#7c2d12" /></g>)}
  </svg>
  {[[-90, 0], [10, 0], [110, 0], [-40, 1], [60, 1]].map(([dx, row], i) => <Pie key={i} x={x + dx * s} y={y - (150 + row * 50) * s} s={0.55 * s} sugar={i === 4} />)}
</>;

/** The dream bakery "Fizz's Famous Pies": tall, striped awning, golden bell on top. grow 0..1, bell = swing. sign = show the name. */
export const Bakery: React.FC<{ x: number; y: number; s?: number; grow?: number; bell?: number; sign?: number }> = ({ x, y, s = 1, grow = 1, bell = 0, sign = 1 }) => {
  if (grow <= 0) return null;
  return <div style={{ ...FULL, transform: `scaleY(${grow})`, transformOrigin: `${x}px ${y}px` }}>
    <svg width={600 * s} height={760 * s} viewBox="-300 -760 600 760" style={{ position: "absolute", left: x - 300 * s, top: y - 760 * s, overflow: "visible" }}>
      <rect x={-50} y={-700} width={100} height={110} fill="#fef3c7" stroke="#b45309" strokeWidth={7} />
      <path d="M-70 -700 L0 -760 L70 -700 Z" fill="#f472b6" stroke="#9d174d" strokeWidth={7} strokeLinejoin="round" />
      <g transform={`rotate(${bell} 0 -690)`}><path d="M-30 -610 Q-32 -680 0 -684 Q32 -680 30 -610 Z" fill="#facc15" stroke="#a16207" strokeWidth={6} /><circle cx={0} cy={-604} r={9} fill="#a16207" /></g>
      <path d="M-250 -590 L0 -650 L250 -590 Z" fill="#f472b6" stroke="#9d174d" strokeWidth={8} strokeLinejoin="round" />
      <rect x={-230} y={-590} width={460} height={590} fill="#fff7ed" stroke="#b45309" strokeWidth={8} />
      {[-160, 0, 160].map((wx) => <g key={wx}><rect x={wx - 50} y={-520} width={100} height={90} rx={14} fill="#bae6fd" stroke="#b45309" strokeWidth={6} /><line x1={wx} y1={-520} x2={wx} y2={-430} stroke="#b45309" strokeWidth={4} /></g>)}
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${-250 + i * 62.5} -260 h62.5 l-6 50 q-25 16 -50 0 Z`} fill={i % 2 ? "white" : "#ef4444"} stroke="#9f1239" strokeWidth={3} />)}
      <rect x={-60} y={-170} width={120} height={170} rx={20} fill="#b45309" stroke="#78350f" strokeWidth={6} /><circle cx={36} cy={-84} r={8} fill="#fde047" />
      {[-170, 170].map((px) => <g key={px}><rect x={px - 55} y={-170} width={110} height={110} rx={12} fill="#fde68a" stroke="#b45309" strokeWidth={5} /></g>)}
    </svg>
    {[-170, 170].map((px) => <Pie key={px} x={x + px * s} y={y - 70 * s} s={0.42 * s} />)}
    {sign > 0 && <div style={{ position: "absolute", left: x - 260 * s, top: y - 410 * s, width: 520 * s, height: 120 * s, opacity: sign, borderRadius: 24 * s, background: "#7c3aed", border: `${8 * s}px solid #fde047`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Rubik", fontWeight: 900, fontSize: 56 * s, color: "white", lineHeight: 1, textAlign: "center", transform: `scale(${0.6 + 0.4 * sign})` }}>Fizz's Famous Pies</div>}
  </div>;
};

/** A small, golden honey cake on a plate. cut = slices pulled apart 0..1. */
export const HoneyCake: React.FC<{ x: number; y: number; s?: number; cut?: number; steam?: boolean }> = ({ x, y, s = 1, cut = 0, steam = true }) => {
  const f = useCurrentFrame();
  return <svg width={300 * s} height={220 * s} viewBox="-150 -190 300 220" style={{ position: "absolute", left: x - 150 * s, top: y - 190 * s, overflow: "visible" }}>
    <ellipse cx={0} cy={0} rx={140} ry={26} fill="white" stroke="#94a3b8" strokeWidth={5} />
    {[-1, 1].map((k) => <g key={k} transform={`translate(${k * cut * 30} 0)`}>
      <path d={k < 0 ? "M0 -10 H-96 Q-104 -50 -96 -90 H0 Z" : "M0 -10 H96 Q104 -50 96 -90 H0 Z"} fill="#f4b860" stroke="#b7791f" strokeWidth={5} />
      <path d={k < 0 ? "M0 -90 H-96 Q-100 -104 -80 -108 H0 Z" : "M0 -90 H96 Q100 -104 80 -108 H0 Z"} fill="#f59e0b" stroke="#b45309" strokeWidth={4} />
      <path d={k < 0 ? "M-20 -90 Q-24 -72 -30 -70 Q-36 -74 -36 -90 M-70 -90 Q-72 -78 -76 -76 Q-82 -80 -80 -90" : "M24 -90 Q28 -74 34 -72 Q40 -76 40 -90 M70 -90 Q72 -80 76 -78 Q82 -82 80 -90"} fill="#f59e0b" />
    </g>)}
    {cut > 0 && <line x1={0} y1={-110} x2={0} y2={-8} stroke="#b7791f" strokeWidth={3} opacity={1 - cut} />}
    {steam && [-40, 0, 40].map((dx, i) => <path key={i} d={`M${dx} -120 q-12 -18 0 -34 q12 -16 0 -32`} stroke="white" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.45 + 0.3 * Math.sin(f / 10 + i)} />)}
  </svg>;
};

/** Fizz's leg kicking up out of the blanket: base (bx, by), p 0..1 (0 = hidden under the blanket, 1 = straight up), lean = degrees. */
export const KickLeg: React.FC<{ bx: number; by: number; s?: number; p: number; lean?: number }> = ({ bx, by, s = 1, p, lean = 8 }) => {
  if (p <= 0) return null; const L = 300 * s * p;
  return <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <g transform={`translate(${bx} ${by}) rotate(${lean})`}>
      <path d={`M0 0 L0 ${-L}`} stroke="#c2410c" strokeWidth={62 * s} strokeLinecap="round" />
      <path d={`M0 0 L0 ${-L}`} stroke="#fb923c" strokeWidth={50 * s} strokeLinecap="round" />
      <ellipse cx={0} cy={-L - 10 * s} rx={36 * s} ry={28 * s} fill="#7c2d12" />
      {[-16, 0, 16].map((tx) => <circle key={tx} cx={tx * s} cy={-L - 26 * s} r={7 * s} fill="#fda4af" />)}
    </g>
  </svg>;
};

/** A thin honey stream from (x1, y1) down to (x2, y2), p = how far it has run (0..1). */
export const Pour: React.FC<{ x1: number; y1: number; x2: number; y2: number; p: number }> = ({ x1, y1, x2, y2, p }) => {
  if (p <= 0) return null; const ex = mix(x1, x2, p), ey = mix(y1, y2, p * p);
  return <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <path d={`M${x1} ${y1} Q${x1 + (ex - x1) * 0.9} ${y1} ${ex} ${ey}`} stroke="#b45309" strokeWidth={22} fill="none" strokeLinecap="round" />
    <path d={`M${x1} ${y1} Q${x1 + (ex - x1) * 0.9} ${y1} ${ex} ${ey}`} stroke="#f59e0b" strokeWidth={15} fill="none" strokeLinecap="round" />
    <path d={`M${x1} ${y1 + 2} Q${x1 + (ex - x1) * 0.9} ${y1 + 2} ${ex} ${ey}`} stroke="#fde68a" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.8} />
  </svg>;
};

/** A dreamy cloud floor (white puffs along y). */
export const CloudFloor: React.FC<{ y: number; w?: number; n?: number; drift?: number }> = ({ y, w = W, n = 9, drift = 0.3 }) => {
  const f = useCurrentFrame();
  return <svg width={w} height={1920} style={{ ...FULL, overflow: "visible" }}>
    <rect x={-50} y={y + 30} width={w + 100} height={1200} fill="#f5f3ff" />
    {Array.from({ length: n + 2 }, (_, i) => { const cx = ((i * (w / n) + f * drift) % (w + 300)) - 150; return <g key={i}><circle cx={cx} cy={y + 20 + (i % 2) * 14} r={120 + (i % 3) * 20} fill={i % 2 ? "#ffffff" : "#ede9fe"} /></g>; })}
  </svg>;
};

/** Twinkling stars across an area (dream / night). */
export const Twinkles: React.FC<{ w?: number; h?: number; n?: number; c?: string; seed?: number }> = ({ w = W, h = 600, n = 18, c = "#fef9c3", seed = 0 }) => {
  const f = useCurrentFrame();
  return <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{Array.from({ length: n }, (_, i) => { const x = rnd(i + seed) * w, y = 30 + rnd(i + seed + 40) * (h - 60), r = 6 + rnd(i + seed + 80) * 9, o = 0.4 + 0.6 * Math.abs(Math.sin(f / 18 + i));
    return <path key={i} d={`M${x} ${y - r * 2} L${x + r * 0.5} ${y - r * 0.5} L${x + r * 2} ${y} L${x + r * 0.5} ${y + r * 0.5} L${x} ${y + r * 2} L${x - r * 0.5} ${y + r * 0.5} L${x - r * 2} ${y} L${x - r * 0.5} ${y - r * 0.5} Z`} fill={c} opacity={o} />; })}</svg>;
};

/** A soft dream frame: white cloudy edges. */
export const DreamEdge: React.FC<{ w?: number; h?: number }> = ({ w = W, h = H }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, pointerEvents: "none", background: "radial-gradient(ellipse at center, rgba(255,255,255,0) 58%, rgba(255,255,255,0.55) 82%, rgba(255,255,255,0.9) 100%)" }} />
);

/** "Zzz" floating up. */
export const Zzz: React.FC<{ x: number; y: number; at?: number; s?: number }> = ({ x, y, at = 0, s = 1 }) => {
  const f = useCurrentFrame(); if (f < at) return null;
  return <>{[0, 1, 2].map((i) => { const t = ((f - at) / 70 + i / 3) % 1; return <div key={i} style={{ position: "absolute", left: x + t * 90 * s + i * 10, top: y - t * 170 * s, fontFamily: "Rubik", fontWeight: 900, fontSize: (46 + i * 14) * s, color: "#a5b4fc", WebkitTextStroke: "3px #312e81", paintOrder: "stroke fill", opacity: Math.sin(t * Math.PI) }}>Z</div>; })}</>;
};

/* ============================== characters ============================== */

const FS = 0.66; // Fizz standing size
const Fizz: React.FC<Who & { cap?: boolean; honey?: number; shine?: boolean }> = ({ cap, honey = 0, shine, ...p }) => {
  const x = p.x ?? 960, y = p.y ?? GY, size = p.size ?? FS, face = p.face ?? "right";
  return <>
    <Character id="fizz" x={x} y={y} size={size} {...p} />
    {(cap || honey > 0) && (p.at === undefined) && <Over x={x} y={y} size={size} face={face}>{honey > 0 && <HoneyArt parts={honey} />}{cap && <CapArt />}</Over>}
    {shine && <Sparkles x={x} y={y - 300 * size} spread={180 * size / 0.66} color="#fde68a" count={6} />}
  </>;
};
const Bobo: React.FC<Who> = (p) => <Character id="bobo" x={600} y={GY} size={0.7} {...p} />;
const Pip: React.FC<Who> = (p) => <Character id="pip" x={700} y={GY} size={0.64} {...p} />;
const Mimi: React.FC<Who> = (p) => <Character id="mimi" x={500} y={GY} size={0.62} {...p} />;

/* ============================== the places ============================== */

type Tm = "sunset" | "night" | "morning";
const SKY: Record<Tm, string> = {
  sunset: "linear-gradient(180deg, #7c3aed 0%, #ec4899 34%, #fb923c 66%, #fde68a 100%)",
  night: "linear-gradient(180deg, #1e1b4b 0%, #312e81 60%, #4338ca 100%)",
  morning: "linear-gradient(180deg, #60a5fa 0%, #93c5fd 50%, #fef9c3 100%)",
};
const Puff: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "white" }) => (
  <svg width={300 * s} height={130 * s} viewBox="0 0 300 130" style={{ position: "absolute", left: x - 150 * s, top: y - 65 * s, overflow: "visible" }}>
    <path d="M40 118 A44 44 0 0 1 56 40 A62 62 0 0 1 170 26 A52 52 0 0 1 258 62 A32 32 0 0 1 256 118 Z" fill={c} opacity={0.95} />
  </svg>
);
const DX = 980; // Fizz's den door x (outside)

/** Outside Fizz's den: a grassy round mound with a red round door and a glowing window, at sunset or on a bright morning.
 *  sun = 0..1 how high the sun is; open = door open 0..1; line = washing line with the blanket; table = garden table. */
const Outside: React.FC<{ time?: "sunset" | "morning"; sun?: number; open?: number; line?: boolean; table?: boolean; blanket?: boolean }> = ({ time = "sunset", sun, open = 0, line, table, blanket = true }) => {
  const f = useCurrentFrame(); const ss = time === "sunset";
  const sy = ss ? 620 - (sun ?? 0.55) * 300 : 330 - (sun ?? 1) * 200, sx = ss ? 1580 : 1640;
  return <AbsoluteFill>
    <div style={{ ...FULL, background: SKY[time] }} />
    <div style={{ position: "absolute", left: sx - 300, top: sy - 300, width: 600, height: 600, borderRadius: "50%", background: ss ? "radial-gradient(circle, rgba(254,215,170,0.9) 0%, rgba(251,146,60,0.35) 40%, rgba(251,146,60,0) 70%)" : "radial-gradient(circle, rgba(254,249,195,0.8) 0%, rgba(254,240,138,0.25) 45%, rgba(254,240,138,0) 70%)" }} />
    <div style={{ position: "absolute", left: sx - 105, top: sy - 105, width: 210, height: 210, borderRadius: "50%", background: ss ? "radial-gradient(circle, #fff7ed 0%, #fdba74 60%, #f97316 100%)" : "radial-gradient(circle, #fffbeb 0%, #fde047 70%)" }} />
    <Puff x={420 + Math.sin(f / 90) * 20} y={150} s={0.9} c={ss ? "#fbcfe8" : "white"} /><Puff x={1180} y={100} s={0.6} c={ss ? "#fed7aa" : "white"} />
    <svg width={W} height={H} style={FULL}>
      <path d="M-50 610 Q350 500 800 580 Q1250 490 1970 590 V1080 H-50 Z" fill={ss ? "#a16207" : "#86c07a"} opacity={ss ? 0.55 : 1} />
      <path d="M-50 650 Q600 590 1100 640 Q1550 600 1970 650 V1080 H-50 Z" fill={ss ? "#65a30d" : "#65b35f"} />
      {/* the den: a round grassy mound */}
      <path d={`M${DX - 380} ${GY + 6} Q${DX - 390} 470 ${DX} 440 Q${DX + 390} 470 ${DX + 380} ${GY + 6} Z`} fill={ss ? "#4d7c0f" : "#4ade80"} stroke={ss ? "#365314" : "#15803d"} strokeWidth={8} />
      <path d={`M${DX - 300} 560 Q${DX} 470 ${DX + 300} 560`} stroke={ss ? "#84cc16" : "#86efac"} strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.7} />
      {[[DX - 250, 600], [DX + 230, 590], [DX - 120, 500], [DX + 120, 495]].map(([gx, gy], i) => <path key={i} d={`M${gx - 12} ${gy} l6 -22 l6 16 l6 -20 l6 24`} fill={ss ? "#a3e635" : "#22c55e"} stroke={ss ? "#365314" : "#15803d"} strokeWidth={2} />)}
      {/* round window, warm light */}
      <circle cx={DX + 215} cy={660} r={56} fill={ss ? "#fde68a" : "#bae6fd"} stroke="#7c2d12" strokeWidth={10} />
      <path d={`M${DX + 159} 660 H${DX + 271} M${DX + 215} 604 V716`} stroke="#7c2d12" strokeWidth={7} />
      {/* stone chimney with a little curl of smoke */}
      <rect x={DX - 210} y={430} width={60} height={90} fill="#a8a29e" stroke="#57534e" strokeWidth={6} />
      <path d={`M${DX - 180} 420 q-20 -30 0 -60 q20 -30 0 -60`} stroke="white" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.6} transform={`translate(0 ${-((f / 3) % 20)})`} />
      {/* the round red door (dark doorway behind it) */}
      <path d={`M${DX - 85} ${GY + 4} V680 A85 85 0 0 1 ${DX + 85} 680 V${GY + 4} Z`} fill="#451a03" />
      <g transform={`translate(${DX - 85} 0) scale(${1 - open * 0.85} 1) translate(${-(DX - 85)} 0)`}>
        <path d={`M${DX - 85} ${GY + 4} V680 A85 85 0 0 1 ${DX + 85} 680 V${GY + 4} Z`} fill="#dc2626" stroke="#7f1d1d" strokeWidth={8} />
        <path d={`M${DX - 40} 640 V${GY} M${DX} 600 V${GY} M${DX + 40} 640 V${GY}`} stroke="#b91c1c" strokeWidth={6} />
        <circle cx={DX + 55} cy={715} r={11} fill="#fde047" stroke="#a16207" strokeWidth={4} />
      </g>
      {/* path stones */}
      {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={DX - 30 + i * 18} cy={GY + 26 + i * 20} rx={46 - i * 2} ry={11} fill={ss ? "#d6b98c" : "#e7e5e4"} stroke="#a8a29e" strokeWidth={3} />)}
      {Array.from({ length: 26 }, (_, i) => { const gx = rnd(i + 40) * W, gy = 790 + rnd(i + 70) * 60; return Math.abs(gx - DX) < 120 ? null : <path key={i} d={`M${gx - 9} ${gy} l5 -18 l5 13 l5 -16 l5 21`} fill={ss ? "#84cc16" : "#22c55e"} stroke={ss ? "#3f6212" : "#15803d"} strokeWidth={2} />; })}
      {Array.from({ length: 12 }, (_, i) => { const x = 60 + rnd(i + 90) * 1800, y = 700 + rnd(i + 99) * 110; return Math.abs(x - DX) < 420 ? null : <g key={`f${i}`}>{[0, 72, 144, 216, 288].map((an) => <circle key={an} cx={x + Math.cos(an * Math.PI / 180) * 9} cy={y + Math.sin(an * Math.PI / 180) * 9} r={8} fill={["#f9a8d4", "#fde047", "#c4b5fd", "#ffffff"][i % 4]} />)}<circle cx={x} cy={y} r={6} fill="#fb923c" /></g>; })}
      {line && <g>
        <rect x={1460} y={360} width={16} height={450} fill="#92400e" /><rect x={1830} y={360} width={16} height={450} fill="#92400e" />
        <path d="M1468 380 Q1655 410 1838 380" stroke="#e5e7eb" strokeWidth={5} fill="none" />
        {blanket && <g transform={`rotate(${Math.sin(f / 25) * 1.5} 1655 395)`}>
          <path d="M1520 390 H1790 L1784 640 Q1655 655 1526 640 Z" fill="#f9a8d4" stroke="#be185d" strokeWidth={6} />
          {[0, 1, 2].map((r) => [0, 1, 2].map((c) => (r + c) % 2 ? <rect key={`${r}${c}`} x={1530 + c * 86} y={400 + r * 80} width={80} height={76} fill="#fde68a" opacity={0.9} /> : null))}
          {[1540, 1650, 1760].map((px) => <rect key={px} x={px} y={378} width={14} height={30} rx={4} fill="#60a5fa" />)}
        </g>}
      </g>}
      {table && <g><ellipse cx={560} cy={640} rx={230} ry={36} fill="#b45309" stroke="#78350f" strokeWidth={7} /><rect x={420} y={650} width={22} height={150} fill="#78350f" /><rect x={680} y={650} width={22} height={150} fill="#78350f" /><path d="M350 630 Q560 690 770 630" stroke="#f9a8d4" strokeWidth={10} fill="none" opacity={0.8} /></g>}
    </svg>
  </AbsoluteFill>;
};

/** Inside Fizz's den: warm wall, round window (sunset / night / morning outside), red door, little oven, lamp table,
 *  and the bed with a wooden shelf above. */
const SHX = 1370, SHY = 300; // the shelf (centre x, top y): the honey pot stands on it at (SHX, SHY)
const BED = { x1: 1120, x2: 1800, top: 600 };
const FBX = 1600, FBY = 735, FBS = 0.6; // Fizz in bed (feet hidden), face left
const winSky = (t: number) => t < 0.5 ? SKY.sunset : SKY.night; // window view for the evening -> night change

const Den: React.FC<{ time?: Tm; dark?: number; shake?: number }> = ({ time = "night", dark, shake = 0 }) => {
  const f = useCurrentFrame();
  const nt = dark ?? (time === "night" ? 1 : 0);
  const wall = time === "morning" ? "linear-gradient(180deg, #fef3c7 0%, #fde68a 100%)" : nt > 0.5 ? "linear-gradient(180deg, #5b4a8b 0%, #7c6aa6 100%)" : "linear-gradient(180deg, #fdba74 0%, #fed7aa 100%)";
  const sh = shake > 0 ? Math.sin(f * 2.4) * 8 * shake : 0;
  return <AbsoluteFill>
    <div style={{ ...FULL, background: wall }} />
    {time !== "morning" && nt > 0 && nt < 1 && <div style={{ ...FULL, background: "linear-gradient(180deg, #5b4a8b 0%, #7c6aa6 100%)", opacity: nt }} />}
    {/* round window */}
    <div style={{ position: "absolute", left: 620 - 125, top: 300 - 125, width: 250, height: 250, borderRadius: "50%", overflow: "hidden", border: "16px solid #92400e", boxSizing: "border-box", background: time === "morning" ? SKY.morning : winSky(nt) }}>
      {time === "morning" ? <div style={{ position: "absolute", left: 120, top: 40, width: 70, height: 70, borderRadius: "50%", background: "#fde047" }} />
        : nt < 0.5 ? <div style={{ position: "absolute", left: 120, top: 120, width: 80, height: 80, borderRadius: "50%", background: "#fdba74" }} />
        : <><div style={{ position: "absolute", left: 40, top: 40, width: 60, height: 60, borderRadius: "50%", background: "#fef9c3", boxShadow: "18px -6px 0 0 #312e81 inset" }} />
            <div style={{ position: "absolute", left: 150, top: 70, fontSize: 40, color: "#fef9c3", opacity: 0.6 + 0.4 * Math.sin(f / 10) }}>★</div></>}
      <div style={{ position: "absolute", left: 0, top: 150, width: 260, height: 120, background: time === "morning" ? "#65b35f" : nt > 0.5 ? "#1e3a2f" : "#65a30d" }} />
    </div>
    <svg width={W} height={H} style={FULL}>
      <line x1={620} y1={190} x2={620} y2={410} stroke="#92400e" strokeWidth={10} /><line x1={510} y1={300} x2={730} y2={300} stroke="#92400e" strokeWidth={10} />
      {/* curtains */}
      <path d="M470 160 Q500 300 470 450 L520 450 Q540 300 520 160 Z M770 160 Q740 300 770 450 L720 450 Q700 300 720 160 Z" fill="#f472b6" opacity={0.85} />
      {/* floor */}
      <rect x={0} y={760} width={W} height={320} fill="#b7793f" />
      {Array.from({ length: 9 }, (_, i) => <line key={i} x1={i * 240} y1={760} x2={i * 240 - 60} y2={1080} stroke="#92582a" strokeWidth={5} />)}
      <line x1={0} y1={762} x2={W} y2={762} stroke="#7c4a1e" strokeWidth={8} />
      {/* round rug */}
      <ellipse cx={760} cy={830} rx={300} ry={40} fill="#c4b5fd" stroke="#7c3aed" strokeWidth={5} opacity={0.9} />
      {/* the red door (left) */}
      <path d="M110 800 V470 A110 110 0 0 1 330 470 V800 Z" fill="#dc2626" stroke="#7f1d1d" strokeWidth={10} />
      <path d="M170 790 V440 M220 790 V400 M270 790 V440" stroke="#b91c1c" strokeWidth={7} />
      <circle cx={295} cy={620} r={13} fill="#fde047" stroke="#a16207" strokeWidth={4} />
      {/* little round oven (Granny helps with it) */}
      <rect x={380} y={560} width={190} height={240} rx={28} fill="#a8a29e" stroke="#57534e" strokeWidth={8} />
      <path d="M410 700 V650 A65 65 0 0 1 540 650 V700 Z" fill="#292524" stroke="#57534e" strokeWidth={6} />
      <rect x={400} y={720} width={150} height={16} rx={8} fill="#57534e" />
      {/* lamp table */}
      <rect x={900} y={640} width={160} height={22} rx={8} fill="#92400e" /><rect x={918} y={660} width={16} height={140} fill="#78350f" /><rect x={1026} y={660} width={16} height={140} fill="#78350f" />
    </svg>
    {/* the lantern (glows at night) */}
    {nt > 0.3 && time !== "morning" && <div style={{ position: "absolute", left: 980 - 210, top: 560 - 210, width: 420, height: 420, borderRadius: "50%", background: "radial-gradient(circle, rgba(254,240,138,0.55) 0%, rgba(254,240,138,0) 70%)", opacity: clamp01((nt - 0.3) * 2) }} />}
    <Icon name="lantern" x={980} y={580} size={110} color="#f59e0b" />
    <svg width={W} height={H} style={FULL}>
      {/* the bed: headboard right, footboard left */}
      <rect x={BED.x2 - 60} y={420} width={70} height={380} rx={20} fill="#a16207" stroke="#713f12" strokeWidth={8} />
      <rect x={BED.x1 - 20} y={540} width={56} height={260} rx={18} fill="#a16207" stroke="#713f12" strokeWidth={8} />
      <rect x={BED.x1} y={BED.top} width={BED.x2 - BED.x1 - 40} height={80} rx={20} fill="#f8fafc" stroke="#94a3b8" strokeWidth={6} />
      <rect x={BED.x1 + 10} y={BED.top + 70} width={BED.x2 - BED.x1 - 60} height={60} fill="#a16207" stroke="#713f12" strokeWidth={6} />
      <ellipse cx={1660} cy={570} rx={110} ry={50} fill="white" stroke="#cbd5e1" strokeWidth={6} />
    </svg>
    {/* the wooden shelf above the bed */}
    <div style={{ ...FULL, transform: `translate(${sh}px, ${Math.abs(sh) * 0.3}px)` }}>
      <svg width={W} height={H} style={FULL}>
        <rect x={SHX - 140} y={SHY} width={280} height={22} rx={6} fill="#b45309" stroke="#78350f" strokeWidth={6} />
        {[-100, 100].map((dx) => <path key={dx} d={`M${SHX + dx} ${SHY + 22} v40 l-24 -40`} fill="#92400e" stroke="#78350f" strokeWidth={5} />)}
      </svg>
    </div>
  </AbsoluteFill>;
};

/** Fizz in bed (face left, head on the right), the blanket over him, optional nightcap, honey, kick leg, pot on the shelf. */
type BedOpts = { mood?: Mood; look?: P; pose?: Pose; arms?: [number, number]; cap?: boolean; honey?: number; drop?: number; tongue?: number; kick?: number; kickLean?: number;
  pot?: { tip?: number; cloth?: number; glow?: number; drip?: boolean; level?: number; dx?: number } | false; pour?: number; sticky?: number; zzz?: number; talk?: boolean; hop?: number; shake?: number };
const InBed: React.FC<BedOpts> = ({ mood = "happy", look = [-0.3, 0], pose, arms, cap = true, honey = 0, drop = 0, tongue = 0, kick = 0, kickLean = 6, pot = {}, pour = 0, sticky = 0, zzz, talk, hop = 0, shake = 0 }) => {
  const f = useCurrentFrame(); const hy = hop ? -Math.abs(Math.sin(hop * Math.PI)) * 40 : 0;
  const wob = shake > 0 ? Math.sin(f / 2) * 10 * shake : 0;
  return <>
    {pot && <div style={{ ...FULL, transform: `rotate(${wob}deg)`, transformOrigin: `${SHX + (pot.dx ?? 0)}px ${SHY}px` }}><HoneyPot x={SHX + (pot.dx ?? 0)} y={SHY + 2} s={0.78} tip={pot.tip ?? 0} cloth={pot.cloth ?? 1} glow={pot.glow ?? 0} drip={pot.drip} level={pot.level ?? 1} /></div>}
    <Pour x1={SHX + 70} y1={SHY - 60} x2={FBX - 40} y2={FBY - 400} p={pour} />
    <KickLeg bx={1300} by={BED.top + 30} p={kick} lean={kickLean} s={0.95} />
    <div style={{ ...FULL, transform: `translateY(${hy}px)` }}>
      <Character id="fizz" x={FBX} y={FBY} size={FBS} face="left" mood={mood} look={look} pose={pose} arms={arms ?? [40, 60]} talk={talk} />
      <Over x={FBX} y={FBY} size={FBS} face="left">{honey > 0 && <HoneyArt parts={Math.min(2, honey)} drop={drop} />}<TongueArt p={tongue} />{cap && <CapArt />}</Over>
    </div>
    {/* the blanket: pink and yellow patches */}
    <svg width={W} height={H} style={FULL}>
      <path d={`M${BED.x1 + 10} ${BED.top - 6} Q${(BED.x1 + BED.x2) / 2} ${BED.top - 30} ${BED.x2 - 70} ${BED.top - 6} L${BED.x2 - 60} ${BED.top + 110} H${BED.x1 + 4} Z`} fill="#f9a8d4" stroke="#be185d" strokeWidth={6} />
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={BED.x1 + 30 + i * 96} y={BED.top + 4 + (i % 2) * 44} width={80} height={40} rx={8} fill="#fde68a" opacity={0.9} />)}
      <rect x={BED.x1 + 10} y={BED.top + 70} width={BED.x2 - BED.x1 - 60} height={60} fill="#a16207" stroke="#713f12" strokeWidth={6} />
      {honey >= 3 && <path d={`M${FBX + 30} ${BED.top - 8} q30 -10 60 0 q-6 30 -20 36 q-6 -14 -14 -10 q-6 22 -18 20 q-6 -20 -8 -46 Z`} fill="#f59e0b" stroke="#b45309" strokeWidth={3} />}
      {sticky > 0 && [[1240, 610], [1420, 620], [1520, 600]].map(([sx, sy], i) => <ellipse key={i} cx={sx} cy={sy} rx={44 * sticky} ry={14 * sticky} fill="#f59e0b" stroke="#b45309" strokeWidth={3} opacity={0.95} />)}
    </svg>
    {zzz !== undefined && <Zzz x={FBX - 160} y={360} at={zzz} />}
  </>;
};

/** The pastel dream world: lavender-pink sky, twinkles, floating puffs, cloud floor, soft white edges. */
const Dream: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill>
    <div style={{ ...FULL, background: "linear-gradient(180deg, #a78bfa 0%, #f0abfc 45%, #fbcfe8 75%, #fde68a 100%)" }} />
    <Twinkles n={22} h={620} />
    <Puff x={((300 + f * 0.8) % 2300) - 200} y={160} s={0.9} c="#fdf4ff" /><Puff x={((1400 + f * 0.6) % 2300) - 200} y={260} s={0.7} c="#fdf4ff" />
    <div style={{ position: "absolute", left: 1640, top: 70, width: 150, height: 150, borderRadius: "50%", background: "#fef9c3", boxShadow: "40px -16px 0 0 #c4b5fd inset, 0 0 60px 20px rgba(254,249,195,0.5)" }} />
    <CloudFloor y={GY - 10} />
    {children}
    <DreamEdge />
  </AbsoluteFill>;
};
const DFX = 430; // dream-Fizz x
const DreamFizz: React.FC<Who & { rot?: number; dx?: number }> = ({ rot = 0, dx = 0, ...p }) => {
  const x = (p.x ?? DFX) + dx, size = p.size ?? 0.66;
  return <div style={{ ...FULL, transform: `rotate(${rot}deg)`, transformOrigin: `${x}px ${GY}px` }}>
    <Character id="fizz" x={x} y={GY} size={size} {...p} />
    <Over x={x} y={GY} size={size} face={p.face ?? "right"}><CapArt /></Over>
  </div>;
};

/** Close-up push-in toward (x, y). */
const Focus: React.FC<{ x: number; y: number; to: number; tx?: number; ty?: number; at?: number; dur?: number; children: React.ReactNode }> = ({ x, y, to, tx = 960, ty = 460, at = 0, dur = 1, children }) => {
  const f = useCurrentFrame(); const e = ease(f, at, dur); const s = 1 + (to - 1) * e;
  const cl = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
  const dx = cl(x + (tx - x) * e, W - (W - x) * s, x * s), dy = cl(y + (ty - y) * e, H - (H - y) * s, y * s);
  return <AbsoluteFill style={{ transform: `translate(${dx - x}px, ${dy - y}px) scale(${s})`, transformOrigin: `${x}px ${y}px` }}>{children}</AbsoluteFill>;
};

/** A picture inside a soft panel (memories / plans). */
const Panel: React.FC<{ x: number; y: number; w: number; h: number; at?: number; bg?: string; children: React.ReactNode }> = ({ x, y, w, h, at = 0, bg = SKY.morning, children }) => (
  <Pop at={at}><div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: 50, overflow: "hidden", border: "10px solid white", boxShadow: "0 14px 30px rgba(30,27,75,0.25)", background: bg }}>
    <div style={{ position: "relative", width: w, height: h }}>{children}</div>
  </div></Pop>
);

/** Music notes bouncing (dance). */
const Notes2: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const f = useCurrentFrame();
  return <>{[0, 1, 2, 3].map((i) => { const t = ((f / 50) + i / 4) % 1; return <div key={i} style={{ position: "absolute", left: x + (i - 1.5) * 110 + Math.sin(t * 6) * 20, top: y - t * 200, fontSize: 70, color: ["#7c3aed", "#db2777", "#2563eb", "#ea580c"][i], opacity: Math.sin(t * Math.PI), fontWeight: 900 }}>♪</div>; })}</>;
};

/** Confetti rain. */
const Confetti: React.FC<{ at?: number }> = ({ at = 0 }) => {
  const f = useCurrentFrame(); if (f < at) return null;
  return <>{Array.from({ length: 36 }, (_, i) => { const x = rnd(i) * W, y = ((f - at) * (4 + rnd(i + 3) * 4) + rnd(i + 7) * 600) % 900 - 100; return <div key={i} style={{ position: "absolute", left: x, top: y, width: 22, height: 12, borderRadius: 3, background: ["#f472b6", "#facc15", "#60a5fa", "#4ade80", "#a78bfa"][i % 5], transform: `rotate(${f * 6 + i * 40}deg)` }} />; })}</>;
};

/** Little bees buzzing in loops. */
const Bees: React.FC<{ x: number; y: number; n?: number }> = ({ x, y, n = 3 }) => {
  const f = useCurrentFrame();
  return <>{Array.from({ length: n }, (_, i) => { const a = f / 14 + i * 2.1; return <svg key={i} width={60} height={50} viewBox="-30 -25 60 50" style={{ position: "absolute", left: x + Math.cos(a) * 90 - 30, top: y + Math.sin(a * 1.3) * 40 - 25, overflow: "visible" }}>
    <ellipse cx={-4} cy={-14} rx={10} ry={13} fill="#e0f2fe" opacity={0.85} /><ellipse cx={8} cy={-14} rx={10} ry={13} fill="#e0f2fe" opacity={0.85} />
    <ellipse cx={0} cy={0} rx={20} ry={14} fill="#facc15" stroke="#1e293b" strokeWidth={3} /><path d="M-6 -13 V13 M6 -13 V13" stroke="#1e293b" strokeWidth={5} /><circle cx={14} cy={-3} r={3} fill="#1e293b" />
  </svg>; })}</>;
};

/** A little beehive (Granny's garden). */
const Hive: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <svg width={200 * s} height={220 * s} viewBox="-100 -210 200 220" style={{ position: "absolute", left: x - 100 * s, top: y - 210 * s, overflow: "visible" }}>
    {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={0} cy={-30 - i * 44} rx={88 - i * 14} ry={30} fill={i % 2 ? "#fbbf24" : "#f59e0b"} stroke="#b45309" strokeWidth={5} />)}
    <ellipse cx={0} cy={-34} rx={20} ry={14} fill="#78350f" />
  </svg>
);

const hopY = (f: number, starts: number[], h = 50, d = 20) => starts.reduce((acc, s) => acc + (f >= s && f < s + d ? -Math.sin(((f - s) / d) * Math.PI) * h : 0), 0);

/* ============================== scenes ============================== */

// 0  Bobo's greeting
const S0 = () => { const { at, sec, frame } = useLine(); return <>
  <Outside sun={0.75} />
  <TitleSign x={1380} y={290} at={sec(0.05)} />
  <Bobo x={540} size={0.84} mood="excited" pose={frame >= at("ready") ? "cheer" : "wave"} look={[0.3, 0.2]} at={sec(0.05)} jump={at("begin")} />
  <T x={1380} y={620} size={66} bg="#2563eb" rotate={2} at={at("explorers")}>Hello, little explorers!</T>
  <Sparkles x={540} y={300} at={at("begin")} spread={300} count={10} color="#fef08a" />
</>; };

// 1  Bobo: "Today's story is a Panchatantra tale, a very old story from India."
const StoryBook: React.FC<{ x: number; y: number; open?: number }> = ({ x, y, open = 1 }) => (
  <div style={{ position: "absolute", left: x - 290, top: y - 200, width: 580, height: 400 }}>
    <svg width={580} height={400} viewBox="-290 -200 580 400" style={{ overflow: "visible" }}>
      <path d="M0 -150 Q-130 -190 -260 -150 L-260 150 Q-130 120 0 160 Z" fill="#fef3c7" stroke="#92400e" strokeWidth={8} transform={`scale(${0.3 + 0.7 * open} 1)`} />
      <path d="M0 -150 Q130 -190 260 -150 L260 150 Q130 120 0 160 Z" fill="#fef3c7" stroke="#92400e" strokeWidth={8} transform={`scale(${0.3 + 0.7 * open} 1)`} />
      {open > 0.8 && [-90, -40, 10, 60, 110].map((ly) => <line key={ly} x1={50} y1={ly} x2={210} y2={ly - 10} stroke="#d97706" strokeWidth={6} strokeLinecap="round" opacity={0.6} />)}
      <line x1={0} y1={-150} x2={0} y2={160} stroke="#92400e" strokeWidth={8} />
    </svg>
    {open > 0.8 && <HoneyPot x={150} y={300} s={0.7} />}
  </div>
);
const S1 = () => { const { at, frame } = useLine(); const o = ease(frame, at("panchatantra"), 30); return <>
  <Outside sun={0.72} />
  <Bobo x={460} size={0.8} mood="excited" pose="point" look={[1, -0.3]} />
  <Pop at={at("story")}><StoryBook x={1300} y={430} open={o} /></Pop>
  {o > 0.5 && <Sparkles x={1300} y={400} spread={320} color="#fde047" />}
  <Pop at={at("panchatantra")}><T x={1300} y={140} size={96} bg="#b45309" rotate={-3}>Panchatantra</T></Pop>
  <Pop at={at("india")}><T x={1300} y={700} size={70} color="#fde047" stroke rotate={2}>A very old story from India</T></Pop>
</>; };

// 2  Bobo: "It's about a fox, a honey pot, and a very big dream!"
const S2 = () => { const { at } = useLine(); return <>
  <Outside sun={0.7} />
  <Bobo x={300} size={0.7} mood="excited" pose="open" look={[1, -0.2]} />
  <Fizz x={760} size={0.62} mood="excited" pose="wave" at={at("fox")} />
  <Pop at={at("honey")}><HoneyPot x={1150} y={GY} s={1.2} glow={0.6} /></Pop>
  <Thought x={1560} y={330} w={520} h={330} at={at("dream")} tail={[1300, 560]}><Bakery x={260} y={330} s={0.42} sign={0} /><Twinkles w={520} h={200} n={6} /></Thought>
  <Pop at={at("dream")}><T x={1560} y={600} size={78} color="#f0abfc" stroke rotate={3}>A BIG dream!</T></Pop>
</>; };

// 3  "It was a golden evening on Hoppleberry Hill."
const S3 = () => { const { at, sec } = useLine(); return <>
  <Outside sun={0.65} />
  <T x={960} y={110} size={64} bg="#7c3aed" at={sec(0.05)}>Fizz's Big Honey Dream</T>
  <Pop at={at("golden")}><T x={960} y={270} size={100} bg="#ea580c" rotate={-3}>A golden evening</T></Pop>
  <Pop at={at("hoppleberry")}><T x={960} y={420} size={74} color="#bef264" stroke rotate={2}>Hoppleberry Hill</T></Pop>
</>; };

// 4  "The sun was going down, pink and orange, behind the hills."
const S4 = () => { const { at, frame, dur } = useLine(); return <>
  <Focus x={1580} y={460} to={1.25} tx={1400} ty={420} dur={dur}><Outside sun={0.6 - ease(frame, 0, dur) * 0.35} /></Focus>
  <Pop at={at("pink")}><T x={600} y={220} size={96} bg="#db2777" rotate={-3}>Pink...</T></Pop>
  <Pop at={at("orange")}><T x={800} y={380} size={96} bg="#ea580c" rotate={3}>...and orange!</T></Pop>
</>; };

// 5  "Near the meadow stood a little round den with a red door."
const S5 = () => { const { at, dur } = useLine(); return <>
  <Focus x={DX} y={640} to={1.3} tx={960} ty={560} dur={dur}><Outside sun={0.35} /></Focus>
  <Pop at={at("den")}><T x={420} y={200} size={84} bg="#15803d" rotate={-3}>A little round den</T></Pop>
  <Pop at={at("door")}><T x={1500} y={300} size={84} bg="#dc2626" rotate={3}>A red door!</T></Pop>
</>; };

// 6  "And in that den lived Fizz, the quick little fox."
const S6 = () => { const { at, frame } = useLine(); const fz = at("fizz"); const o = ease(frame, fz - 12, 14); return <>
  <Outside sun={0.35} open={o} />
  <Fizz x={DX} size={0.62} mood="excited" pose="wave" at={fz} look={[0, 0.2]} />
  <Pop at={fz}><T x={DX} y={130} size={110} color="#fb923c" stroke rotate={-3}>Fizz!</T></Pop>
  <Pop at={at("quick")}><T x={1520} y={330} size={74} bg="#ea580c" rotate={3}>The quick little fox</T></Pop>
</>; };

// 7  "Fizz was clever. Fizz was fast. And Fizz loved to dream."
const S7 = () => { const { at, frame } = useLine(); const c = at("clever"), fa = at("fast"), dr = at("dream");
  const run = ease(frame, fa, 40); const x = frame < fa ? 760 : frame < dr ? mix(300, 1500, run) : 960; return <>
  <Outside sun={0.32} open={1} />
  {frame >= fa && frame < dr && <svg width={W} height={H} style={FULL}>{[0, 1, 2].map((i) => <line key={i} x1={x - 180 - i * 40} y1={560 + i * 60} x2={x - 380 - i * 40} y2={560 + i * 60} stroke="white" strokeWidth={10} strokeLinecap="round" opacity={0.8} />)}</svg>}
  <Fizz x={x} size={0.62} mood={frame >= dr ? "happy" : "excited"} pose={frame >= dr ? "think" : frame >= fa ? "open" : "point"} walk={frame >= fa && frame < dr} look={frame >= dr ? [0.4, -1] : [1, 0]} />
  <Pop at={c}><Icon name="bulb" x={760} y={250} size={140} color="#facc15" /></Pop>
  <Show at={c} until={fa}><T x={1250} y={250} size={90} bg="#7c3aed" rotate={-3}>Clever!</T></Show>
  <Show at={fa} until={dr}><T x={960} y={180} size={100} color="#fde047" stroke rotate={3}>Fast! Zoom!</T></Show>
  <Thought x={1360} y={280} w={440} h={260} at={dr} tail={[1060, 440]}><Twinkles w={440} h={260} n={8} c="#f0abfc" /><Icon name="star" x={220} y={130} size={140} color="#facc15" /></Thought>
  <Pop at={dr}><T x={600} y={220} size={90} bg="#db2777" rotate={-3}>A dreamer!</T></Pop>
</>; };

// 8  "Knock, knock! Someone was at the door."
const S8 = () => { const { at, frame } = useLine(); const k1 = at("knock"), k2 = at("knock", 2); const dsh = (frame >= k1 && frame < k1 + 10) || (frame >= k2 && frame < k2 + 10) ? Math.sin(frame * 3) * 6 : 0; return <>
  <Den time="sunset" dark={0} />
  <Fizz x={760 + dsh} size={0.66} mood={frame >= at("someone") ? "surprised" : "happy"} look={[-1, 0]} face="left" />
  <Show at={k1}><Shake at={k1} dur={12}><T x={260} y={300} size={96} color="#fde047" stroke rotate={-4}>KNOCK!</T></Shake></Show>
  <Show at={k2}><Shake at={k2} dur={12}><T x={300} y={440} size={96} color="#fde047" stroke rotate={4}>KNOCK!</T></Shake></Show>
  <Pop at={at("someone")}><Icon name="question" x={1000} y={260} size={130} color="#a78bfa" rotate={10} /></Pop>
  <Pop at={at("door")}><T x={1300} y={200} size={74} bg="#dc2626" rotate={3}>Who's there?</T></Pop>
</>; };

// 9  Bobo: "Hello, Fizz! It's me, Bobo!"
const S9 = () => { const { at } = useLine(); return <>
  <Outside sun={0.3} open={1} />
  <Fizz x={DX + 40} size={0.62} mood="happy" look={[-1, 0]} face="left" />
  <Bobo x={560} size={0.72} mood="excited" pose="wave" look={[1, 0]} jump={at("hello")} />
  <Pop at={at("hello")}><T x={560} y={170} size={90} bg="#2563eb" rotate={-3}>Hello, Fizz!</T></Pop>
  <Pop at={at("bobo")}><T x={1480} y={300} size={80} color="#93c5fd" stroke rotate={3}>It's Bobo!</T></Pop>
</>; };

// 10  "Bobo held a round blue pot with a cloth on top."
const S10 = () => { const { at } = useLine(); return <>
  <Focus x={760} y={600} to={1.35} tx={760} ty={560}><Outside sun={0.3} open={1} />
    <Fizz x={DX + 40} size={0.62} mood="surprised" look={[-1, 0.3]} face="left" />
    <Bobo x={620} size={0.72} mood="happy" pose="hold" arms={[50, 50]} look={[1, 0.2]} />
    <HoneyPot x={640} y={745} s={0.78} glow={0.4} /></Focus>
  <Pop at={at("blue")}><T x={420} y={190} size={84} bg="#2563eb" rotate={-3}>A round blue pot</T></Pop>
  <Pop at={at("cloth")}><T x={1460} y={300} size={70} bg="#d97706" rotate={3}>with a cloth on top</T></Pop>
</>; };

// 11  Bobo: "Thank you for helping me fix my garden fence today."
const S11 = () => { const { at } = useLine(); return <>
  <Outside sun={0.28} open={1} />
  <Fizz x={DX + 260} size={0.6} mood="happy" look={[-1, 0]} face="left" />
  <Bobo x={420} size={0.68} mood="happy" pose="hold" arms={[50, 50]} look={[1, 0]} />
  <HoneyPot x={440} y={720} s={0.7} />
  <Panel x={960} y={290} w={640} h={380} at={at("fix")}>
    <svg width={640} height={380} style={FULL}>
      <rect x={0} y={260} width={640} height={120} fill="#65b35f" />
      <rect x={40} y={160} width={560} height={22} fill="#b45309" /><rect x={40} y={220} width={560} height={22} fill="#b45309" />
      {[70, 170, 270, 370, 470, 570].map((px) => <path key={px} d={`M${px - 22} 290 V130 L${px} 104 L${px + 22} 130 V290 Z`} fill="#f5d0a9" stroke="#92400e" strokeWidth={5} />)}
    </svg>
    <Character id="fizz" x={190} y={360} size={0.34} mood="excited" pose="cheer" />
    <Character id="bobo" x={460} y={360} size={0.36} mood="excited" pose="cheer" face="left" />
  </Panel>
  <Mark kind="check" x={1240} y={170} size={150} at={at("fence") + 8} />
  <Pop at={at("thank")}><T x={960} y={600} size={80} color="#fde047" stroke rotate={-2}>Thank you, Fizz!</T></Pop>
</>; };

// 12  Bobo: "Granny's bees made extra honey. This pot is for you!"
const S12 = () => { const { at } = useLine(); return <>
  <Outside sun={0.26} open={1} />
  <Fizz x={DX + 260} size={0.6} mood="excited" look={[-1, 0]} face="left" />
  <Bobo x={420} size={0.68} mood="excited" pose="hold" arms={[50, 50]} look={[1, 0]} />
  <HoneyPot x={440} y={720} s={0.7} glow={0.5} />
  <Panel x={960} y={290} w={640} h={380} at={at("bees")}>
    <svg width={640} height={380} style={FULL}><rect x={0} y={270} width={640} height={110} fill="#86c07a" /></svg>
    <Character id="granny" x={200} y={350} size={0.36} mood="happy" pose="wave" specs="eyes" />
    <Hive x={450} y={310} s={0.9} />
    <Bees x={450} y={150} n={3} />
  </Panel>
  <Pop at={at("extra")}><T x={1480} y={160} size={74} bg="#d97706" rotate={3}>Extra honey!</T></Pop>
  <Pop at={at("you")}><T x={960} y={610} size={90} color="#f9a8d4" stroke rotate={-2}>For you!</T></Pop>
</>; };

// 13  Fizz: "A whole pot of honey? For me? Thank you, Bobo!"
const S13 = () => { const { at, frame } = useLine(); return <>
  <Outside sun={0.24} open={1} />
  <Bobo x={560} size={0.68} mood="happy" look={[1, 0]} pose="open" />
  <Fizz x={DX + 120} size={0.66} mood="excited" pose={frame >= at("thank") ? "hold" : "cheer"} arms={frame >= at("thank") ? [50, 50] : undefined} look={[-0.6, 0]} face="left" jump={at("whole")} />
  {frame >= at("thank") && <HoneyPot x={DX + 110} y={715} s={0.72} glow={0.5} />}
  <Pop at={at("whole")}><T x={1450} y={200} size={84} bg="#7c3aed" rotate={3}>A WHOLE pot?</T></Pop>
  <Pop at={at("me")}><T x={1500} y={350} size={74} color="#fde047" stroke rotate={-2}>For me?</T></Pop>
  <Hearts x={800} y={460} at={at("thank")} count={5} />
</>; };

// 14  "Fizz lifted the cloth and sniffed. Mmm! Sweet and golden."
const S14 = () => { const { at, frame } = useLine(); const op = ease(frame, at("lifted"), 20); return <>
  <Focus x={DX} y={560} to={1.5} tx={900} ty={560}><Outside sun={0.22} open={1} />
    <Fizz x={DX + 20} size={0.66} mood={frame >= at("mmm") ? "excited" : "happy"} pose="hold" arms={[50, 50]} look={[0, 0.8]} />
    <HoneyPot x={DX + 10} y={715} s={0.72} open={op} cloth={1 - clamp01((op - 0.8) * 5)} glow={frame >= at("golden") ? 1 : op * 0.6} /></Focus>
  {frame >= at("sniffed") && <svg width={W} height={H} style={FULL}>{[0, 1, 2].map((i) => { const t = ((frame / 30) + i / 3) % 1; return <path key={i} d={`M${880 + i * 40} ${560 - t * 120} q-20 -25 0 -50 q20 -25 0 -50`} stroke="#fde68a" strokeWidth={8} fill="none" strokeLinecap="round" opacity={Math.sin(t * Math.PI)} />; })}</svg>}
  <Pop at={at("mmm")}><T x={1450} y={240} size={110} color="#fbbf24" stroke rotate={-3}>Mmm!</T></Pop>
  <Pop at={at("golden")}><T x={1450} y={420} size={76} bg="#d97706" rotate={3}>Sweet and golden</T></Pop>
  <Sparkles x={940} y={420} at={at("golden")} spread={260} color="#fde047" />
</>; };

// 15  "Bobo waved goodbye and hurried home for dinner."
const S15 = () => { const { at, frame } = useLine(); const go = ease(frame, at("hurried"), 90); return <>
  <Outside sun={0.18} open={1} />
  <Fizz x={DX + 40} size={0.62} mood="happy" pose="wave" look={[-1, 0]} face="left" />
  <HoneyPot x={DX + 150} y={GY} s={0.55} />
  <Bobo x={560 - go * 700} size={0.68} mood="happy" pose="wave" face={go > 0 ? "left" : "right"} walk={go > 0 && go < 1} look={go > 0 ? [-1, 0] : [1, 0]} />
  <Pop at={at("goodbye")}><T x={560} y={180} size={86} bg="#2563eb" rotate={-3}>Bye, Fizz!</T></Pop>
  <Pop at={at("dinner")}><T x={1450} y={250} size={70} bg="#7c3aed" rotate={3}>Home for dinner!</T></Pop>
</>; };

// 16  Fizz: "Now, where shall I keep my honey?"
const S16 = () => { const { at, frame } = useLine(); return <>
  <Den time="sunset" dark={0} />
  <Fizz x={800} size={0.66} mood="thinking" pose="hold" arms={[50, 50]} look={[Math.sin(frame / 18) * 0.9, -0.3]} />
  <HoneyPot x={795} y={715} s={0.72} />
  <Pop at={at("where")}><Icon name="question" x={560} y={250} size={130} color="#a78bfa" rotate={-12} /></Pop>
  <Pop at={at("keep")}><Icon name="question" x={1080} y={220} size={110} color="#f472b6" rotate={12} /></Pop>
  <Pop at={at("honey")}><T x={800} y={110} size={80} bg="#7c3aed" rotate={-2}>Where?</T></Pop>
</>; };

// 17  "Above his bed, there was a little wooden shelf."
const S17 = () => { const { at, dur } = useLine(); return <>
  <Focus x={1420} y={420} to={1.3} tx={1200} ty={420} dur={dur}><Den time="sunset" dark={0} />
    <Fizz x={900} size={0.66} mood="happy" pose="hold" arms={[50, 50]} look={[1, -1]} />
    <HoneyPot x={895} y={715} s={0.72} /></Focus>
  <Pop at={at("bed")}><T x={1500} y={760} size={70} bg="#be185d" rotate={2}>His bed</T></Pop>
  <Pop at={at("shelf")}><T x={1200} y={140} size={84} bg="#b45309" rotate={-3}>A wooden shelf</T></Pop>
</>; };

// 18  "Fizz stood on tiptoe and put the pot on top."
const S18 = () => { const { at, frame } = useLine(); const up = ease(frame, at("tiptoe"), 20) - ease(frame, at("top"), 20); const mv = ease(frame, at("put"), 36);
  const px = mix(SHX - 120, SHX, mv), py = mix(420, SHY + 2, mv); return <>
  <Den time="sunset" dark={0} />
  <Fizz x={SHX - 140} y={GY - up * 26} size={0.66} mood="happy" pose="cheer" look={[0.4, -1]} />
  <HoneyPot x={px} y={py} s={0.78} />
  <Pop at={at("tiptoe")}><T x={600} y={200} size={86} bg="#7c3aed" rotate={-3}>On tiptoe!</T></Pop>
  <Pop at={at("top")}><T x={1700} y={150} size={74} color="#fde047" stroke rotate={3}>On top!</T></Pop>
</>; };

// 19  Fizz: "There! Safe and sound, right above my head."
const S19 = () => { const { at } = useLine(); return <>
  <Den time="sunset" dark={0} />
  <HoneyPot x={SHX} y={SHY + 2} s={0.78} glow={0.4} />
  <Fizz x={SHX - 60} size={0.66} mood="excited" pose="point" look={[0.2, -1]} arms={[16, 160]} />
  <Pop at={at("there")}><T x={700} y={220} size={96} bg="#16a34a" rotate={-3}>There!</T></Pop>
  <Pop at={at("safe")}><T x={700} y={380} size={76} color="#bbf7d0" stroke rotate={2}>Safe and sound!</T></Pop>
</>; };

// 20  "Soon the sky grew dark, and the first star came out."
const S20 = () => { const { at, frame } = useLine(); const d = ease(frame, at("dark"), 50); return <>
  <Focus x={620} y={300} to={1.5} tx={760} ty={400}><Den time="night" dark={d} /><HoneyPot x={SHX} y={SHY + 2} s={0.78} /></Focus>
  <Pop at={at("dark")}><T x={1400} y={220} size={86} bg="#312e81" rotate={-3}>The sky grew dark</T></Pop>
  <Pop at={at("star")}><T x={1400} y={400} size={86} color="#fef08a" stroke rotate={3}>The first star!</T></Pop>
  <Sparkles x={830} y={330} at={at("star")} spread={120} color="#fef9c3" count={6} />
</>; };

// 21  "Fizz put on his cosy nightcap and climbed into bed."
const S21 = () => { const { at, frame } = useLine(); const nc = at("nightcap"), bed = at("bed"); return <>
  <Den time="night" />
  {frame < bed ? <>
    <HoneyPot x={SHX} y={SHY + 2} s={0.78} />
    <Fizz x={900} size={0.68} mood="happy" pose="cheer" look={[0, -0.6]} cap={frame >= nc} />
    <Pop at={nc}><T x={900} y={160} size={86} bg="#6366f1" rotate={-3}>A cosy nightcap!</T></Pop>
  </> : <>
    <InBed mood="happy" look={[-0.4, -0.2]} />
    <Pop at={bed}><T x={700} y={200} size={86} bg="#be185d" rotate={3}>Into bed!</T></Pop>
  </>}
</>; };

// 22  "He looked up at the honey pot, shining in the lamplight."
const S22 = () => { const { at, frame } = useLine(); return <>
  <Den time="night" />
  <InBed mood="happy" look={[-0.5, -1]} pot={{ glow: frame >= at("shining") ? 1 : 0.3 }} />
  <Sparkles x={SHX} y={SHY - 90} at={at("shining")} spread={150} color="#fde047" />
  <Pop at={at("shining")}><T x={600} y={180} size={84} color="#fde047" stroke rotate={-3}>Shining!</T></Pop>
</>; };

// 23  Fizz: "Hmm. What could I do with a whole pot of honey?"
const S23 = () => { const { at } = useLine(); return <>
  <Den time="night" />
  <InBed mood="thinking" look={[-0.6, -1]} arms={[40, 140]} pot={{ glow: 0.5 }} />
  <Thought x={640} y={330} w={560} h={360} at={at("what")} tail={[1440, 400]}>
    <HoneyPot x={180} y={300} s={0.9} /><Icon name="question" x={420} y={160} size={160} color="#a78bfa" rotate={10} />
  </Thought>
  <Pop at={at("hmm")}><T x={640} y={710} size={86} bg="#7c3aed" rotate={-2}>Hmm...</T></Pop>
</>; };

// 24  "His eyes grew sleepy... and soon, he began to dream."
const S24 = () => { const { at, frame, dur } = useLine(); const dr = at("dream"); const g = ease(frame, dr, dur - dr); return <>
  <Den time="night" />
  <InBed mood="sleepy" look={[0, 0]} zzz={at("sleepy")} />
  <Pop at={at("sleepy")}><T x={600} y={200} size={86} bg="#4338ca" rotate={-3}>Sleepy...</T></Pop>
  {frame >= dr && <div style={{ position: "absolute", left: 1380 - 1300 * g, top: 300 - 260 * g, width: 260 + 2340 * g, height: 160 + 1300 * g, borderRadius: "50%", overflow: "hidden", opacity: clamp01((frame - dr) / 10), background: "linear-gradient(180deg, #a78bfa 0%, #f0abfc 50%, #fde68a 100%)", border: "10px solid white" }}>
    <Twinkles w={2600} h={1400} n={30} />
  </div>}
  <Pop at={dr}><T x={960} y={140} size={96} color="#f0abfc" stroke rotate={3}>Dream time!</T></Pop>
</>; };

/* ---- the dream ---- */
// 25  Fizz: "First, I'll trade my honey for a big bag of berry seeds."
const S25 = () => { const { at, frame } = useLine(); const tr = ease(frame, at("trade"), 30), sd = at("seeds"); return <>
  <Dream>
    <DreamFizz mood="excited" pose="point" look={[1, -0.2]} />
    {frame < sd && <HoneyPot x={mix(640, 1100, tr)} y={GY} s={0.9} glow={0.5} />}
    {frame >= at("trade") && frame < sd && <Icon name="star" x={1300} y={500} size={80} color="#facc15" rotate={frame * 2} />}
    <Pop at={sd}><SeedBag x={1150} y={GY + 10} s={1.1} /></Pop>
  </Dream>
  <Pop at={at("trade")}><T x={1100} y={200} size={86} bg="#7c3aed" rotate={-3}>Trade my honey...</T></Pop>
  <Pop at={sd}><T x={1150} y={360} size={80} color="#fde047" stroke rotate={3}>...for berry seeds!</T></Pop>
</>; };

// 26  "In his dream, a bag of seeds appeared. Pop!"
const S26 = () => { const { at } = useLine(); return <>
  <Dream>
    <DreamFizz mood="surprised" pose="shrug" look={[1, 0]} />
    <Pop at={at("pop")}><SeedBag x={1100} y={GY + 10} s={1.5} /></Pop>
    <Sparkles x={1100} y={520} at={at("pop")} spread={300} color="#fde047" count={9} />
  </Dream>
  <Show at={at("pop")}><Shake at={at("pop")} dur={12}><T x={1500} y={220} size={120} color="#fde047" stroke rotate={4}>POP!</T></Shake></Show>
  <Pop at={at("seeds")}><T x={800} y={170} size={74} bg="#a16207" rotate={-3}>A bag of seeds!</T></Pop>
</>; };

// 27  Fizz: "I'll plant them all. Dig, dig, dig!"
const S27 = () => { const { at, frame } = useLine(); const digs = [at("dig"), at("dig", 2), at("dig", 3)]; return <>
  <Dream>
    <DreamFizz mood="excited" pose="hold" holding="trowel" look={[1, 0.6]} dx={-60} rot={digs.some((d) => frame >= d && frame < d + 14) ? 8 : 0} />
    <SeedBag x={1720} y={GY + 10} s={0.7} />
    {digs.map((d, i) => frame >= d && <g key={i}>
      <div style={{ position: "absolute", left: 820 + i * 260 - 60, top: GY - 20, width: 120, height: 40, borderRadius: "50%", background: "#a16207", border: "5px solid #713f12" }} />
      <Pop at={d + 8}><Icon name="sprout" x={820 + i * 260} y={GY - 70} size={110} color="#22c55e" /></Pop>
    </g>)}
  </Dream>
  {digs.map((d, i) => <Pop key={i} at={d}><T x={820 + i * 260} y={260 + (i % 2) * 70} size={84} color="#fde047" stroke rotate={i % 2 ? 4 : -4}>Dig!</T></Pop>)}
</>; };

// 28  Fizz: "And they'll grow into a hundred berry bushes!"
const S28 = () => { const { at, frame } = useLine(); const g = ease(frame, at("grow"), 40); return <>
  <Dream>
    <DreamFizz mood="excited" pose="cheer" look={[1, -0.2]} dx={-60} />
    {[0, 1, 2].map((i) => <div key={i} style={{ ...FULL, transform: `scale(${0.3 + 0.7 * g})`, transformOrigin: `${820 + i * 260}px ${GY + 40}px` }}><Bush x={820 + i * 260} y={GY + 40} scale={0.9} berries="#dc2626" /></div>)}
  </Dream>
  <Pop at={at("hundred")}><div style={{ position: "absolute", left: 960 - 300, top: 120, width: 600, display: "flex", justifyContent: "center" }}><div style={{ background: "#16a34a", borderRadius: 50, padding: "6px 40px", border: "8px solid white", display: "flex", alignItems: "center", gap: 20 }}>
    <div style={{ position: "relative", width: 190, height: 130 }}><Counter x={95} y={65} from={3} to={100} at={0} dur={40} size={110} color="white" /></div>
    <div style={{ fontFamily: "Rubik", fontWeight: 900, fontSize: 80, color: "white" }}>bushes!</div></div></div></Pop>
</>; };

/** Many berry bushes popping up across the cloud field. */
const BushField: React.FC<{ at?: number; n?: number }> = ({ at = 0, n = 14 }) => {
  const f = useCurrentFrame();
  return <>{Array.from({ length: n }, (_, i) => { const a = at + i * 5; if (f < a) return null; const x = 640 + (i % 7) * 200 + (i >= 7 ? 100 : 0), y = i >= 7 ? GY + 40 : GY - 80, s = (i >= 7 ? 0.75 : 0.55) * clamp01((f - a) / 10);
    return <Bush key={i} x={x} y={y} scale={s} berries="#dc2626" />; })}</>;
};
// 29  "Green bushes popped up everywhere, full of shiny red berries."
const S29 = () => { const { at } = useLine(); return <>
  <Dream>
    <BushField at={at("popped")} />
    <DreamFizz mood="excited" pose="cheer" look={[1, -0.3]} dx={-150} jump={at("everywhere")} />
    <Sparkles x={1200} y={560} at={at("shiny")} spread={420} color="#fecaca" count={9} />
  </Dream>
  <Pop at={at("everywhere")}><T x={1150} y={180} size={96} bg="#16a34a" rotate={-3}>Everywhere!</T></Pop>
  <Pop at={at("berries")}><T x={1150} y={340} size={78} color="#fca5a5" stroke rotate={3}>Shiny red berries!</T></Pop>
</>; };

// 30  Fizz: "Then I'll pick the berries and bake berry pies!"
const S30 = () => { const { at, frame } = useLine(); return <>
  <Dream>
    <Bush x={1650} y={GY + 40} scale={0.8} berries="#dc2626" />
    <DreamFizz mood="excited" pose="hold" holding="basket" look={[1, 0]} />
    <Pop at={at("pies")}><Pie x={1050} y={GY} s={1.6} steam /></Pop>
    {frame >= at("pick") && frame < at("pies") && <Icon name="strawberry" x={900} y={560} size={110} color="#dc2626" rotate={frame * 3} />}
  </Dream>
  <Pop at={at("pick")}><T x={800} y={180} size={84} bg="#dc2626" rotate={-3}>Pick, pick!</T></Pop>
  <Pop at={at("bake")}><T x={1250} y={320} size={90} color="#fde68a" stroke rotate={3}>Berry pies!</T></Pop>
</>; };

// 31  Fizz: "Big pies! Small pies! Pies with sparkly sugar!"
const S31 = () => { const { at } = useLine(); return <>
  <Dream>
    <DreamFizz mood="excited" pose="open" look={[1, 0]} dx={-80} />
    <Pop at={at("big")}><Pie x={820} y={GY} s={1.7} /></Pop>
    <Pop at={at("small")}><Pie x={1200} y={GY} s={0.8} /></Pop>
    <Pop at={at("sparkly")}><Pie x={1560} y={GY} s={1.3} sugar /></Pop>
    <Sparkles x={1560} y={600} at={at("sparkly")} spread={180} color="white" />
  </Dream>
  <Pop at={at("big")}><T x={820} y={300} size={90} bg="#ea580c" rotate={-4}>Big!</T></Pop>
  <Pop at={at("small")}><T x={1200} y={420} size={70} bg="#db2777" rotate={3}>Small!</T></Pop>
  <Pop at={at("sparkly")}><T x={1560} y={240} size={84} color="#fef9c3" stroke rotate={-2}>Sparkly!</T></Pop>
</>; };

// 32  "In his dream, the pies stacked up higher and higher."
const S32 = () => { const { at, frame } = useLine(); const n = 1 + ease(frame, at("stacked"), 40) * 3 + ease(frame, at("higher"), 30) * 2 + ease(frame, at("higher", 2), 30) * 2; return <>
  <Dream>
    <DreamFizz mood="surprised" pose="cheer" look={[1, -1]} dx={-60} />
    <PieStack x={1000} y={GY} s={1.0} n={n} />
    <PieStack x={1400} y={GY} s={1.0} n={Math.max(0, n - 2)} />
  </Dream>
  <Pop at={at("higher")}><T x={1700} y={300} size={80} bg="#7c3aed" rotate={4}>Higher...</T></Pop>
  <Pop at={at("higher", 2)}><T x={1700} y={460} size={90} color="#fde047" stroke rotate={-3}>...and higher!</T></Pop>
</>; };

/** Dream friends (Pip, Mimi, Rocky, Little Deer) standing on the clouds. */
const Friends: React.FC<{ at?: number[]; mood?: Mood; pose?: Pose; jump?: number; x0?: number; gap?: number; size?: number }> = ({ at = [], mood = "excited", pose = "cheer", jump, x0 = 860, gap = 260, size = 0.56 }) => <>
  {["pip", "mimi", "rocky", "deer"].map((id, i) => <Character key={id} id={id} x={x0 + i * gap} y={GY} size={size} mood={mood} pose={pose} look={[-1, -0.2]} face="left" at={at[i]} jump={jump !== undefined ? jump + i * 6 : undefined} />)}
</>;
// 33  Fizz: "Everyone on Hoppleberry Hill will want one!"
const S33 = () => { const { at } = useLine(); const e = at("everyone"); return <>
  <Dream>
    <DreamFizz mood="excited" pose="hold" arms={[50, 50]} look={[1, 0]} />
    <Pie x={DFX + 10} y={GY - 230} s={0.7} steam />
    <Friends at={[e, e + 6, e + 12, e + 18]} />
    <Hearts x={1250} y={500} at={at("want")} count={5} />
  </Dream>
  <Pop at={e}><T x={1250} y={170} size={90} bg="#db2777" rotate={-3}>Everyone wants one!</T></Pop>
</>; };

// 34  Fizz: "Pip will want one. Mimi will want two. Rocky will want ten!"
const S34 = () => { const { at } = useLine(); const p = at("pip"), m = at("mimi"), r = at("rocky"); return <>
  <Dream>
    <DreamFizz mood="excited" pose="point" look={[1, 0]} dx={-120} />
    <Character id="pip" x={820} y={GY} size={0.6} mood="excited" pose="cheer" face="left" look={[-1, 0]} at={p} />
    <Character id="mimi" x={1180} y={GY} size={0.58} mood="excited" pose="cheer" face="left" look={[-1, 0]} at={m} />
    <Character id="rocky" x={1540} y={GY} size={0.6} mood="excited" pose="cheer" face="left" look={[-1, 0]} at={r} />
  </Dream>
  <Pop at={at("one")}><T x={820} y={200} size={110} bg="#ec4899" rotate={-4}>1</T></Pop>
  <Pop at={at("two")}><T x={1180} y={200} size={110} bg="#ca8a04" rotate={3}>2</T></Pop>
  <Pop at={at("ten")}><T x={1540} y={200} size={120} bg="#64748b" rotate={-3}>10!</T></Pop>
  {[[820, at("one")], [1180, at("two")], [1540, at("ten")]].map(([x, a], i) => <Pop key={i} at={a + 4}><Pie x={x} y={380} s={0.5 + i * 0.1} /></Pop>)}
</>; };

// 35  "Fizz smiled in his sleep. His dream grew bigger and bigger."
const S35 = () => { const { at, frame } = useLine(); const g = 0.4 + ease(frame, at("bigger"), 40) * 0.3 + ease(frame, at("bigger", 2), 40) * 0.3; return <>
  <Den time="night" />
  <InBed mood="happy" look={[0, 0]} zzz={0} />
  <div style={{ position: "absolute", left: 760 - 360 * g, top: 360 - 230 * g, width: 720 * g, height: 460 * g, borderRadius: "50%", overflow: "hidden", border: "10px solid white", background: "linear-gradient(180deg, #a78bfa 0%, #f0abfc 55%, #fde68a 100%)" }}>
    <div style={{ position: "relative", width: 720 * g, height: 460 * g }}><PieStack x={360 * g} y={400 * g} s={0.6 * g} n={5} /><Twinkles w={720 * g} h={200 * g} n={6} /></div>
  </div>
  {[0, 1].map((k) => <div key={k} style={{ position: "absolute", left: 1300 - k * 110, top: 360 - k * 40, width: 40 - k * 10, height: 40 - k * 10, borderRadius: "50%", background: "white" }} />)}
  <Pop at={at("smiled")}><T x={1450} y={180} size={80} bg="#db2777" rotate={3}>A sleepy smile</T></Pop>
  <Pop at={at("bigger", 2)}><T x={760} y={760} size={80} color="#f0abfc" stroke rotate={-2}>Bigger and bigger!</T></Pop>
</>; };

// 36  Fizz: "Then I'll get a shiny red cart to carry all my pies!"
const S36 = () => { const { at, frame } = useLine(); const c = at("cart"); const rin = ease(frame, c - 20, 50); return <>
  <Dream>
    <DreamFizz mood="excited" pose="point" look={[1, 0]} />
    {frame >= c - 20 && <Cart x={mix(2200, 1200, rin)} y={GY} s={1.25} roll={-rin * 360} />}
    <Sparkles x={1200} y={500} at={at("shiny")} spread={280} color="white" />
  </Dream>
  <Pop at={at("shiny")}><T x={1200} y={170} size={96} bg="#dc2626" rotate={-3}>A shiny red cart!</T></Pop>
</>; };

// 37  Fizz: "And then, I'll open the biggest bakery on Hoppleberry Hill!"
const S37 = () => { const { at, frame } = useLine(); const g = ease(frame, at("biggest"), 40); return <>
  <Dream>
    <Bakery x={1250} y={GY} s={0.9} grow={0.15 + g * 0.85} sign={0} />
    <DreamFizz mood="excited" pose="cheer" look={[1, -0.6]} jump={at("biggest")} />
  </Dream>
  <Pop at={at("biggest")}><T x={560} y={180} size={86} bg="#7c3aed" rotate={-3}>The biggest bakery!</T></Pop>
</>; };

// 38  "A tall bakery grew, with a golden bell on top. Ding, ding!"
const S38 = () => { const { at, frame } = useLine(); const d1 = at("ding"), d2 = at("ding", 2); const bell = frame >= d1 ? Math.sin((frame - d1) / 4) * 26 * Math.max(0, 1 - (frame - d1) / 90) : 0; return <>
  <Focus x={1250} y={260} to={1.2} tx={1150} ty={360} dur={60}><Dream>
    <Bakery x={1250} y={GY} s={0.9} grow={0.4 + ease(frame, at("tall"), 40) * 0.6} bell={bell} sign={0} />
    <DreamFizz mood="excited" pose="point" look={[1, -1]} arms={[16, 150]} />
  </Dream></Focus>
  <Pop at={at("bell")}><T x={560} y={200} size={84} bg="#ca8a04" rotate={-3}>A golden bell!</T></Pop>
  <Show at={d1}><Shake at={d1} dur={12}><T x={1650} y={140} size={96} color="#fde047" stroke rotate={4}>DING!</T></Shake></Show>
  <Show at={d2}><Shake at={d2} dur={12}><T x={1700} y={300} size={96} color="#fde047" stroke rotate={-4}>DING!</T></Shake></Show>
</>; };

// 39  Fizz: "I'll call it Fizz's Famous Pies!"
const S39 = () => { const { at, frame } = useLine(); const sg = ease(frame, at("famous"), 16); return <>
  <Dream>
    <Bakery x={1250} y={GY} s={0.9} sign={sg} />
    <DreamFizz mood="excited" pose="cheer" look={[1, -0.6]} jump={at("famous")} />
    <Sparkles x={1250} y={420} at={at("famous")} spread={320} color="#fde047" count={10} />
  </Dream>
  <Pop at={at("call")}><T x={560} y={180} size={80} bg="#7c3aed" rotate={-3}>I'll call it...</T></Pop>
</>; };

// 40  Fizz: "Everyone will cheer. Hooray for Fizz!"
const S40 = () => { const { at } = useLine(); return <>
  <Dream>
    <Bakery x={1350} y={GY} s={0.7} />
    <DreamFizz mood="excited" pose="cheer" look={[1, 0]} jump={at("hooray")} />
    <Friends x0={880} gap={210} size={0.5} jump={at("cheer")} />
    <Confetti at={at("hooray")} />
  </Dream>
  <Pop at={at("hooray")}><T x={960} y={160} size={110} color="#fde047" stroke rotate={-3}>Hooray for Fizz!</T></Pop>
</>; };

// 41  Fizz: "And I'll do my famous happy dance!"
const S41 = () => { const { at, frame } = useLine(); const d = frame >= at("dance"); return <>
  <Dream>
    <Bakery x={1450} y={GY} s={0.65} />
    <DreamFizz x={800} mood="excited" pose={d ? "cheer" : "open"} look={[0.4, 0]} rot={d ? Math.sin(frame / 6) * 12 : 0} />
    {d && <Notes2 x={800} y={400} />}
  </Dream>
  <Pop at={at("happy")}><T x={800} y={150} size={96} bg="#db2777" rotate={-3}>Happy dance!</T></Pop>
</>; };

// 42  Fizz: "A wiggle to the left! A wiggle to the right!"
const S42 = () => { const { at, frame } = useLine(); const l = ease(frame, at("left"), 14), r = ease(frame, at("right"), 14); const x = 960 - l * 260 + r * 520; return <>
  <Dream>
    <DreamFizz x={x} mood="excited" pose="cheer" look={[r > 0.5 ? 1 : -1, 0]} face={r > 0.5 ? "right" : "left"} rot={(r > 0.5 ? 1 : l > 0.5 ? -1 : 0) * 14} />
    <Notes2 x={x} y={380} />
  </Dream>
  <Pop at={at("left")}><T x={420} y={180} size={86} bg="#2563eb" rotate={-4}>Wiggle left!</T></Pop>
  <Pop at={at("right")}><T x={1500} y={180} size={86} bg="#ea580c" rotate={4}>Wiggle right!</T></Pop>
</>; };

// 43  Fizz: "And one big, high, happy kick!"
const S43 = () => { const { at, frame } = useLine(); const k = at("kick"); const kp = ease(frame, k - 8, 10); return <>
  <Dream>
    <KickLeg bx={985} by={GY - 120} p={kp} lean={70} s={0.9} />
    <DreamFizz x={960} mood="excited" pose="cheer" look={[1, -0.5]} rot={-kp * 14} jump={k - 10} />
    {frame >= k && <svg width={W} height={H} style={FULL}><path d="M1200 640 A300 300 0 0 0 1260 380" stroke="white" strokeWidth={14} fill="none" strokeLinecap="round" strokeDasharray="30 24" /></svg>}
  </Dream>
  <Pop at={at("high")}><T x={560} y={200} size={84} bg="#7c3aed" rotate={-3}>Big! High!</T></Pop>
  <Show at={k}><Shake at={k} dur={14}><T x={1500} y={220} size={120} color="#fde047" stroke rotate={4}>KICK!</T></Shake></Show>
</>; };

/* ---- back in the real bed ---- */
// 44  "Kick! Fizz kicked his leg up high, right in his bed."
const S44 = () => { const { at, frame } = useLine(); const k = at("kick"); return <>
  <Den time="night" />
  <InBed mood="sleepy" look={[0, 0]} kick={ease(frame, k, 8)} kickLean={4} />
  <Show at={k}><Shake at={k} dur={14}><T x={700} y={220} size={120} color="#fde047" stroke rotate={-4}>KICK!</T></Shake></Show>
  <Pop at={at("bed")}><T x={700} y={400} size={74} bg="#be185d" rotate={3}>Right in his bed!</T></Pop>
</>; };

// 45  "Thump! His foot bumped the wall under the shelf."
const S45 = () => { const { at, frame } = useLine(); const th = at("thump"); return <>
  <Focus x={SHX} y={420} to={1.6} tx={960} ty={460}><Den time="night" shake={frame >= th && frame < th + 20 ? 1 : 0} />
    <InBed mood="sleepy" look={[0, 0]} kick={1} kickLean={4} pot={{}} shake={frame >= th && frame < th + 20 ? 0.6 : 0} /></Focus>
  <Show at={th}><Shake at={th} dur={16}><T x={500} y={250} size={120} color="#fde047" stroke rotate={-4}>THUMP!</T></Shake></Show>
  <Pop at={at("shelf")}><T x={1500} y={160} size={74} bg="#b45309" rotate={3}>Under the shelf</T></Pop>
</>; };

// 46  "The shelf shook. The honey pot wobbled. Wobble, wobble..."
const S46 = () => { const { at, frame } = useLine(); const sk = frame >= at("shook") ? 1 : 0; return <>
  <Focus x={SHX} y={300} to={1.7} tx={960} ty={420}><Den time="night" shake={sk && frame < at("wobbled") ? 1 : 0} />
    <InBed mood="sleepy" look={[0, 0]} pot={{}} shake={frame >= at("wobbled") ? 1.4 : sk * 0.4} /></Focus>
  <Pop at={at("shook")}><T x={480} y={200} size={86} bg="#b45309" rotate={-3}>Shake!</T></Pop>
  <Pop at={at("wobble")}><T x={1450} y={180} size={90} color="#fde047" stroke rotate={4}>Wobble,</T></Pop>
  <Pop at={at("wobble", 2)}><T x={1500} y={330} size={90} color="#fde047" stroke rotate={-4}>wobble...</T></Pop>
</>; };

// 47  "Then the pot tipped over, and the cloth slipped off."
const S47 = () => { const { at, frame } = useLine(); const tp = ease(frame, at("tipped"), 18) * 100; const cl = ease(frame, at("cloth"), 30);
  const cx = SHX + 120 + cl * 60, cy = SHY - 60 + cl * 380; return <>
  <Focus x={SHX} y={320} to={1.6} tx={960} ty={420}><Den time="night" />
    <InBed mood="sleepy" look={[0, 0]} pot={{ tip: tp, cloth: frame >= at("cloth") ? 0 : 1 }} />
    {frame >= at("cloth") && <svg width={W} height={H} style={FULL}><g transform={`translate(${cx} ${cy}) rotate(${cl * 160})`}><path d="M-52 -10 Q0 -40 52 -10 L46 12 Q0 22 -46 12 Z" fill="#fef3c7" stroke="#d97706" strokeWidth={5} /></g></svg>}</Focus>
  <Pop at={at("tipped")}><T x={500} y={200} size={90} bg="#dc2626" rotate={-3}>Tip!</T></Pop>
  <Pop at={at("slipped")}><T x={1500} y={170} size={74} bg="#d97706" rotate={3}>The cloth slipped off!</T></Pop>
</>; };

// 48  "Drip... drip... splat! Sticky honey poured down."
const S48 = () => { const { at, frame } = useLine(); const d1 = at("drip"), d2 = at("drip", 2), sp = at("splat");
  const drops = [d1, d2].map((d) => frame >= d && frame < d + 30 ? (frame - d) / 30 : -1); return <>
  <Den time="night" />
  <InBed mood="sleepy" look={[0, 0]} pot={{ tip: 100, cloth: 0, drip: true }} pour={frame >= sp ? ease(frame, sp - 6, 12) : 0} honey={frame >= sp + 6 ? 1 : 0} />
  {drops.map((t, i) => t >= 0 && <div key={i} style={{ position: "absolute", left: SHX + 90 - 10, top: SHY - 50 + t * 300, width: 22, height: 30, borderRadius: "50% 50% 50% 50% / 40% 40% 60% 60%", background: "#f59e0b", border: "3px solid #b45309" }} />)}
  <Pop at={d1}><T x={600} y={180} size={80} bg="#d97706" rotate={-3}>Drip...</T></Pop>
  <Pop at={d2}><T x={700} y={320} size={80} bg="#d97706" rotate={3}>drip...</T></Pop>
  <Show at={sp}><Shake at={sp} dur={16}><T x={960} y={140} size={130} color="#fbbf24" stroke rotate={-3}>SPLAT!</T></Shake></Show>
</>; };

// 49  "It landed on his nose, his ears, and his fluffy tail!"
const S49 = () => { const { at, frame } = useLine(); const parts = frame >= at("tail") ? 3 : frame >= at("ears") ? 2 : frame >= at("nose") ? 1 : 1; return <>
  <Focus x={FBX} y={450} to={1.55} tx={1100} ty={520}><Den time="night" />
    <InBed mood="sleepy" look={[0, 0]} pot={{ tip: 100, cloth: 0, drip: true }} honey={parts} /></Focus>
  <Pop at={at("nose")}><T x={420} y={200} size={84} bg="#d97706" rotate={-3}>His nose!</T></Pop>
  <Pop at={at("ears")}><T x={440} y={360} size={84} bg="#ea580c" rotate={3}>His ears!</T></Pop>
  <Pop at={at("tail")}><T x={460} y={520} size={84} bg="#b45309" rotate={-2}>His fluffy tail!</T></Pop>
</>; };

// 50  "Fizz woke up with a jump."
const S50 = () => { const { at, frame } = useLine(); const w = at("woke"); return <>
  <Den time="night" />
  <InBed mood={frame >= w ? "surprised" : "sleepy"} look={[-0.6, 0]} arms={frame >= w ? [140, 140] : undefined} pot={{ tip: 100, cloth: 0, drip: true }} honey={3} sticky={1} hop={frame >= at("jump") && frame < at("jump") + 20 ? (frame - at("jump")) / 20 : 0} />
  <Show at={w}><Shake at={w} dur={14}><T x={1200} y={170} size={130} color="#fde047" stroke rotate={-4}>!!</T></Shake></Show>
  <Pop at={at("woke")}><T x={600} y={250} size={90} bg="#7c3aed" rotate={-3}>Awake!</T></Pop>
</>; };

// 51  Fizz: "Huh? Where's my bakery? Where are my pies?"
const S51 = () => { const { at, frame } = useLine(); const b = at("bakery"), p = at("pies"); return <>
  <Den time="night" />
  <InBed mood="surprised" look={[Math.sin(frame / 14) * 0.9, -0.2]} arms={[110, 110]} pot={{ tip: 100, cloth: 0 }} honey={3} sticky={1} />
  <Pop at={at("huh")}><T x={1300} y={160} size={96} bg="#7c3aed" rotate={3}>Huh?</T></Pop>
  <Show at={b}><Bakery x={500} y={560} s={0.5} /><Icon name="question" x={760} y={260} size={110} color="#a78bfa" rotate={10} /></Show>
  <Show at={p}><Pie x={880} y={720} s={0.9} /><Icon name="question" x={1000} y={520} size={100} color="#f472b6" rotate={-10} /></Show>
</>; };

// 52  "No bakery. No pies. No shiny red cart."
const S52 = () => { const { at } = useLine(); const a = at("bakery"), b = at("pies"), c = at("cart"); return <>
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #5b4a8b 0%, #7c6aa6 100%)" }} />
  <Pop at={a}><Bakery x={420} y={700} s={0.6} /></Pop>
  <Pop at={b}><Pie x={960} y={640} s={1.5} /></Pop>
  <Pop at={c}><Cart x={1500} y={700} s={0.95} /></Pop>
  <Mark kind="cross" x={420} y={460} size={260} at={a + 8} />
  <Mark kind="cross" x={960} y={540} size={260} at={b + 8} />
  <Mark kind="cross" x={1500} y={540} size={260} at={c + 8} />
  <Pop at={a}><T x={960} y={110} size={86} color="#fde047" stroke rotate={-2}>No bakery. No pies. No cart.</T></Pop>
</>; };

// 53  "Just one sticky fox, in one sticky bed."
const S53 = () => { const { at } = useLine(); return <>
  <Den time="night" />
  <InBed mood="worried" look={[-0.4, 0.6]} arms={[60, 60]} pot={{ tip: 100, cloth: 0 }} honey={3} sticky={1} />
  <Pop at={at("fox")}><T x={640} y={200} size={90} bg="#d97706" rotate={-3}>One sticky fox</T></Pop>
  <Pop at={at("bed")}><T x={640} y={360} size={80} color="#fbbf24" stroke rotate={3}>One sticky bed!</T></Pop>
</>; };

// 54  "Fizz looked up at the pot. It was almost empty."
const S54 = () => { const { at } = useLine(); return <>
  <Den time="night" />
  <InBed mood="worried" look={[-0.6, -1]} pot={{ tip: 100, cloth: 0 }} honey={3} sticky={1} />
  <Panel x={640} y={360} w={460} h={400} at={at("almost")} bg="linear-gradient(180deg, #ede9fe, #ddd6fe)">
    <div style={{ position: "absolute", left: 0, top: 0, width: 460, height: 400, transform: "translate(0px, 30px)" }}>
      <HoneyPot x={230} y={330} s={1.4} cloth={0} level={0.15} />
    </div>
  </Panel>
  <Pop at={at("empty")}><T x={640} y={640} size={84} bg="#dc2626" rotate={-2}>Almost empty!</T></Pop>
</>; };

// 55  Fizz: "Oh no! My honey! I was so busy dreaming about tomorrow..."
const S55 = () => { const { at } = useLine(); return <>
  <Den time="night" />
  <InBed mood="sad" look={[-0.6, -0.6]} arms={[150, 150]} pot={{ tip: 100, cloth: 0 }} honey={3} sticky={1} />
  <Pop at={at("oh")}><T x={600} y={180} size={100} bg="#dc2626" rotate={-3}>Oh no!</T></Pop>
  <Thought x={640} y={460} w={460} h={300} at={at("dreaming")} tail={[1350, 420]}><Bakery x={230} y={300} s={0.36} sign={0} /><Twinkles w={460} h={150} n={5} /></Thought>
  <Pop at={at("tomorrow")}><T x={640} y={680} size={70} bg="#7c3aed" rotate={2}>Tomorrow...</T></Pop>
</>; };

// 56  Fizz: "...that I forgot to take care of the honey I had today."
const S56 = () => { const { at } = useLine(); return <>
  <Den time="night" />
  <InBed mood="sad" look={[-0.6, -1]} pot={{ tip: 100, cloth: 0, glow: 0.5 }} honey={3} sticky={1} />
  <Pop at={at("forgot")}><T x={600} y={200} size={90} bg="#475569" rotate={-3}>I forgot...</T></Pop>
  <Pop at={at("today")}><T x={600} y={370} size={96} color="#fde047" stroke rotate={3}>TODAY!</T></Pop>
</>; };

// 57  "Fizz felt sad. A drop of honey slid down his nose."
const S57 = () => { const { at, frame } = useLine(); const dp = ease(frame, at("drop"), 60); return <>
  <Focus x={FBX - 40} y={470} to={1.8} tx={960} ty={500}><Den time="night" />
    <InBed mood="sad" look={[-0.2, 0.6]} pot={false} honey={3} sticky={1} drop={frame >= at("drop") ? dp : 0} /></Focus>
  <Pop at={at("sad")}><T x={480} y={200} size={90} bg="#475569" rotate={-3}>So sad...</T></Pop>
  <Pop at={at("slid")}><T x={480} y={360} size={74} color="#fbbf24" stroke rotate={3}>Drip!</T></Pop>
</>; };

// 58  "He licked it. Mmm. It was still sweet."
const S58 = () => { const { at, frame } = useLine(); const tg = frame >= at("licked") && frame < at("licked") + 40 ? Math.sin(((frame - at("licked")) / 40) * Math.PI) : 0; return <>
  <Focus x={FBX - 40} y={470} to={1.8} tx={960} ty={500}><Den time="night" />
    <InBed mood={frame >= at("mmm") ? "happy" : "sad"} look={[-0.2, 0.8]} pot={false} honey={3} sticky={1} tongue={tg} /></Focus>
  <Pop at={at("licked")}><T x={480} y={200} size={86} bg="#db2777" rotate={-3}>Lick!</T></Pop>
  <Pop at={at("mmm")}><T x={1500} y={220} size={110} color="#fbbf24" stroke rotate={3}>Mmm!</T></Pop>
  <Pop at={at("sweet")}><T x={1480} y={400} size={74} bg="#d97706" rotate={-2}>Still sweet!</T></Pop>
</>; };

// 59  "Fizz giggled. Then he laughed out loud."
const S59 = () => { const { at, frame } = useLine(); const g = at("giggled"), l = at("laughed"); return <>
  <Den time="night" />
  <InBed mood={frame >= l ? "excited" : frame >= g ? "happy" : "sad"} look={[-0.4, 0]} arms={frame >= l ? [140, 140] : [40, 60]} pot={{ tip: 100, cloth: 0 }} honey={3} sticky={1} hop={frame >= l ? ((frame - l) % 24) / 24 : 0} />
  <Pop at={g}><T x={600} y={220} size={86} bg="#db2777" rotate={-3}>Hee hee!</T></Pop>
  <Pop at={l}><T x={700} y={400} size={110} color="#fde047" stroke rotate={3}>HA HA HA!</T></Pop>
  <Sparkles x={FBX - 60} y={380} at={l} spread={200} color="#fde68a" />
</>; };

// 60  Fizz: "Oh, Fizz! You silly, sticky fox!"
const S60 = () => { const { at } = useLine(); return <>
  <Den time="night" />
  <InBed mood="excited" look={[-0.3, 0.2]} arms={[120, 120]} pot={{ tip: 100, cloth: 0 }} honey={3} sticky={1} />
  <Pop at={at("silly")}><T x={640} y={220} size={96} bg="#7c3aed" rotate={-3}>Silly,</T></Pop>
  <Pop at={at("sticky")}><T x={680} y={390} size={100} color="#fbbf24" stroke rotate={3}>sticky fox!</T></Pop>
</>; };

// 61  Fizz: "Next time, my honey goes on the table, not over my head!"
const S61 = () => { const { at, frame } = useLine(); const tb = at("table"); return <>
  <Den time="night" />
  <InBed mood="excited" look={[-1, 0.2]} pose="point" arms={[40, 100]} pot={{ tip: 100, cloth: 0 }} honey={3} sticky={1} />
  <Pop at={tb}><HoneyPot x={980} y={642} s={0.55} /></Pop>
  <Mark kind="check" x={980} y={360} size={150} at={tb + 8} />
  <Pop at={at("head")}><T x={SHX} y={140} size={74} bg="#dc2626" rotate={3}>Not over my head!</T></Pop>
  <Pop at={tb}><T x={600} y={220} size={80} bg="#16a34a" rotate={-3}>On the table!</T></Pop>
  {frame >= at("head") && <Mark kind="cross" x={SHX} y={SHY - 50} size={130} at={at("head") + 6} />}
</>; };

/* ---- the next morning ---- */
// 62  "The next morning, the sun shone bright."
const S62 = () => { const { at, frame, dur } = useLine(); return <>
  <Outside time="morning" sun={0.4 + ease(frame, 0, dur) * 0.6} line blanket={false} />
  <Pop at={at("morning")}><T x={960} y={170} size={96} bg="#0284c7" rotate={-3}>The next morning</T></Pop>
  <Pop at={at("bright")}><T x={600} y={340} size={80} color="#fde047" stroke rotate={3}>Bright and sunny!</T></Pop>
</>; };

// 63  "Knock, knock! Bobo, Pip and Mimi came to visit."
const S63 = () => { const { at } = useLine(); return <>
  <Outside time="morning" line blanket={false} />
  <Bobo x={560} size={0.68} mood="happy" pose="wave" look={[1, 0]} at={at("bobo")} />
  <Pip x={340} size={0.6} mood="happy" look={[1, 0]} at={at("pip")} />
  <Mimi x={150} size={0.56} mood="happy" look={[1, 0]} at={at("mimi")} />
  <Show at={at("knock")}><Shake at={at("knock")} dur={12}><T x={DX} y={360} size={90} color="#fde047" stroke rotate={-4}>KNOCK!</T></Shake></Show>
  <Show at={at("knock", 2)}><Shake at={at("knock", 2)} dur={12}><T x={DX + 60} y={240} size={90} color="#fde047" stroke rotate={4}>KNOCK!</T></Shake></Show>
  <Pop at={at("visit")}><T x={1480} y={200} size={74} bg="#7c3aed" rotate={3}>Friends visit!</T></Pop>
</>; };

// 64  Pip: "Fizz? Why are you so... shiny?"
const S64 = () => { const { at } = useLine(); return <>
  <Outside time="morning" open={1} line blanket={false} />
  <Mimi x={180} size={0.56} mood="surprised" look={[1, 0]} />
  <Bobo x={400} size={0.66} mood="surprised" look={[1, 0]} />
  <Pip x={640} size={0.64} mood="surprised" pose="point" look={[1, 0]} />
  <Fizz x={DX} size={0.62} mood="happy" look={[-1, 0]} face="left" honey={3} shine />
  <Pop at={at("shiny")}><T x={1450} y={220} size={96} color="#fde047" stroke rotate={3}>Shiny?</T></Pop>
  <Pop at={at("why")}><Icon name="question" x={640} y={200} size={110} color="#a78bfa" rotate={-10} /></Pop>
</>; };

// 65  "Fizz told them about his giant dream and his big, sticky kick."
const S65 = () => { const { at, frame } = useLine(); const k = at("kick"); return <>
  <Outside time="morning" open={1} line blanket={false} />
  <Mimi x={180} size={0.56} mood="happy" look={[1, 0]} />
  <Bobo x={400} size={0.66} mood="happy" look={[1, 0]} />
  <Pip x={640} size={0.64} mood="excited" look={[1, 0]} />
  <Fizz x={DX} size={0.62} mood="excited" pose="open" look={[-1, 0]} face="left" honey={3} talk />
  <Thought x={1480} y={300} w={560} h={380} at={at("dream")} tail={[1080, 420]}>
    {frame < k ? <><Bakery x={280} y={380} s={0.45} sign={0} /><Twinkles w={560} h={200} n={6} /></>
      : <><div style={{ ...FULL, background: "#7c6aa6" }} /><KickLeg bx={280} by={360} p={1} lean={6} s={0.8} /><T x={280} y={80} size={64} color="#fde047" stroke>KICK!</T></>}
  </Thought>
  <Pop at={at("giant")}><T x={1480} y={620} size={70} bg="#db2777" rotate={-2}>A giant dream!</T></Pop>
</>; };

// 66  "Nobody laughed at him. Bobo brought a warm towel."
const S66 = () => { const { at, frame } = useLine(); const tw = frame >= at("towel"); return <>
  <Outside time="morning" open={1} line blanket={false} />
  <Mimi x={240} size={0.56} mood="happy" look={[1, 0]} />
  <Pip x={480} size={0.62} mood="happy" look={[1, 0]} />
  <Bobo x={740} size={0.68} mood="happy" pose={tw ? "point" : "hold"} look={[1, 0]} />
  <Fizz x={DX + 40} size={0.62} mood="happy" look={[-1, 0]} face="left" honey={3} towel={tw ? "#60a5fa" : undefined} />
  <Hearts x={760} y={420} at={at("nobody")} count={5} />
  <Pop at={at("nobody")}><T x={960} y={150} size={80} bg="#db2777" rotate={-3}>Kind friends</T></Pop>
  <Pop at={at("towel")}><T x={1500} y={300} size={74} bg="#2563eb" rotate={3}>A warm towel</T></Pop>
</>; };

// 67  Mimi: "Don't worry, Fizz. We'll help you clean up!"
const S67 = () => { const { at } = useLine(); return <>
  <Outside time="morning" open={1} line blanket={false} />
  <Pip x={300} size={0.6} mood="happy" look={[1, 0]} />
  <Mimi x={560} size={0.6} mood="excited" pose="cheer" look={[1, 0]} jump={at("help")} />
  <Bobo x={760} size={0.66} mood="happy" look={[1, 0]} />
  <Fizz x={DX + 60} size={0.62} mood="happy" look={[-1, 0]} face="left" honey={2} towel="#60a5fa" />
  <Pop at={at("worry")}><T x={560} y={160} size={80} bg="#ca8a04" rotate={-3}>Don't worry!</T></Pop>
  <Pop at={at("clean")}><T x={1500} y={260} size={84} color="#bae6fd" stroke rotate={3}>Clean up!</T></Pop>
</>; };

/** Soap bubbles floating. */
const Soap: React.FC<{ x: number; y: number; at?: number }> = ({ x, y, at = 0 }) => {
  const f = useCurrentFrame(); if (f < at) return null;
  return <>{Array.from({ length: 9 }, (_, i) => { const t = ((f - at) / 80 + i / 9) % 1; const r = 18 + (i % 3) * 12; return <div key={i} style={{ position: "absolute", left: x + Math.sin(t * 5 + i) * 120 + (i - 4) * 40 - r, top: y - t * 380 - r, width: r * 2, height: r * 2, borderRadius: "50%", border: "4px solid rgba(255,255,255,0.9)", background: "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.9) 0%, rgba(186,230,253,0.35) 40%, rgba(244,114,182,0.2) 100%)", opacity: Math.sin(t * Math.PI) }} />; })}</>;
};
// 68  "Together, they washed the blanket and hung it in the sun."
const S68 = () => { const { at, frame } = useLine(); const hung = frame >= at("hung"); return <>
  <Outside time="morning" open={1} line blanket={hung} />
  <Soap x={760} y={620} at={at("washed")} />
  {!hung && <div style={{ position: "absolute", left: 640, top: 690, width: 260, height: 110, borderRadius: "0 0 120px 120px", background: "#94a3b8", border: "8px solid #475569" }} />}
  <Pip x={460} size={0.58} mood="excited" pose={hung ? "cheer" : "hold"} look={[1, 0]} />
  <Mimi x={1080} size={0.56} mood="excited" pose={hung ? "cheer" : "hold"} look={[-1, 0]} face="left" />
  <Bobo x={1280} size={0.64} mood="happy" pose={hung ? "point" : "hold"} look={[1, -0.3]} />
  <Fizz x={240} size={0.6} mood="excited" pose="cheer" look={[1, 0]} />
  <Pop at={at("together")}><T x={760} y={160} size={84} bg="#16a34a" rotate={-3}>Together!</T></Pop>
  <Pop at={at("sun")}><T x={1640} y={150} size={70} bg="#ea580c" rotate={3}>In the sun</T></Pop>
</>; };

// 69  Fizz: "Look! There's still a little honey in the pot!"
const S69 = () => { const { at, frame } = useLine(); return <>
  <Outside time="morning" open={1} line />
  <Pip x={300} size={0.6} mood="surprised" look={[1, 0]} />
  <Bobo x={520} size={0.66} mood="surprised" look={[1, 0]} />
  <Fizz x={820} size={0.66} mood="excited" pose="hold" arms={[50, 50]} look={[0, 0.8]} jump={at("look")} />
  <HoneyPot x={815} y={715} s={0.72} cloth={0} level={0.25} glow={frame >= at("little") ? 0.8 : 0} />
  <Mimi x={1120} size={0.58} mood="surprised" look={[-1, 0]} face="left" />
  <Sparkles x={815} y={470} at={at("little")} spread={140} color="#fde047" />
  <Pop at={at("look")}><T x={820} y={150} size={96} bg="#7c3aed" rotate={-3}>Look!</T></Pop>
  <Pop at={at("little")}><T x={1450} y={300} size={76} color="#fbbf24" stroke rotate={3}>A little honey!</T></Pop>
</>; };

// 70  Bobo: "That's just enough for one small honey cake!"
const S70 = () => { const { at } = useLine(); return <>
  <Outside time="morning" open={1} line />
  <Fizz x={820} size={0.64} mood="happy" look={[-1, 0]} face="left" />
  <Bobo x={440} size={0.7} mood="excited" pose="open" look={[1, 0]} jump={at("enough")} />
  <Thought x={1400} y={330} w={500} h={340} at={at("cake")} tail={[620, 420]}><HoneyCake x={250} y={290} s={1.1} /></Thought>
  <Pop at={at("enough")}><T x={480} y={150} size={84} bg="#16a34a" rotate={-3}>Just enough!</T></Pop>
  <Pop at={at("cake")}><T x={1400} y={620} size={74} bg="#d97706" rotate={3}>One small cake</T></Pop>
</>; };

// 71  Fizz: "Then let's bake it together, right now. Not tomorrow!"
const S71 = () => { const { at } = useLine(); return <>
  <Outside time="morning" open={1} line />
  <Pip x={300} size={0.6} mood="excited" look={[1, 0]} />
  <Bobo x={520} size={0.66} mood="excited" look={[1, 0]} />
  <Fizz x={820} size={0.66} mood="excited" pose="cheer" look={[0, 0]} jump={at("now")} />
  <Mimi x={1100} size={0.58} mood="excited" look={[-1, 0]} face="left" />
  <Pop at={at("now")}><T x={820} y={150} size={100} bg="#16a34a" rotate={-3}>Right now!</T></Pop>
  <Pop at={at("tomorrow")}><T x={1500} y={300} size={80} bg="#64748b" rotate={3}>Not tomorrow!</T></Pop>
  <Mark kind="cross" x={1500} y={300} size={180} at={at("tomorrow") + 10} />
</>; };

// 72  "They mixed and stirred, and Granny Bear helped with the oven."
const S72 = () => { const { at, frame } = useLine(); const g = at("granny"); return <>
  <Den time="morning" />
  {frame >= g && <div style={{ position: "absolute", left: 475 - 60, top: 640, width: 120, height: 60, borderRadius: "50%", background: "radial-gradient(circle, rgba(251,146,60,0.9) 0%, rgba(251,146,60,0) 70%)" }} />}
  <Character id="granny" x={660} y={GY} size={0.66} mood="happy" pose="hold" specs="eyes" look={[-1, 0.4]} face="left" at={g} />
  <svg width={W} height={H} style={FULL}><ellipse cx={1180} cy={620} rx={260} ry={30} fill="#b45309" /><rect x={1000} y={630} width={20} height={170} fill="#78350f" /><rect x={1340} y={630} width={20} height={170} fill="#78350f" /></svg>
  <Character id="fizz" x={1040} y={GY} size={0.6} mood="excited" pose="hold" look={[1, 0.6]} />
  <Character id="pip" x={1500} y={GY} size={0.58} mood="excited" pose="hold" face="left" look={[-1, 0.6]} />
  <svg width={W} height={H} style={FULL}>
    <path d="M1100 560 Q1180 640 1260 560 Z" fill="#e0f2fe" stroke="#0284c7" strokeWidth={6} />
    <ellipse cx={1180} cy={560} rx={80} ry={16} fill="#fde68a" stroke="#0284c7" strokeWidth={5} />
    <line x1={1180 + Math.cos(frame / 5) * 30} y1={560 + Math.sin(frame / 5) * 6} x2={1210 + Math.cos(frame / 5) * 20} y2={470} stroke="#92400e" strokeWidth={10} strokeLinecap="round" />
  </svg>
  <Pop at={at("mixed")}><T x={1200} y={200} size={84} bg="#0284c7" rotate={-3}>Mix, stir!</T></Pop>
  <Pop at={at("oven")}><T x={480} y={240} size={74} bg="#be185d" rotate={3}>Granny helps!</T></Pop>
</>; };

// 73  "The cake was small, but warm and golden."
const S73 = () => { const { at } = useLine(); return <>
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #fff7ed 0%, #fde68a 60%, #fbbf24 100%)" }} />
  <HoneyCake x={960} y={700} s={2.4} />
  <Sparkles x={960} y={440} at={at("golden")} spread={420} color="#fef9c3" count={10} />
  <Pop at={at("small")}><T x={420} y={200} size={84} bg="#7c3aed" rotate={-3}>Small...</T></Pop>
  <Pop at={at("golden")}><T x={1500} y={200} size={84} color="#fbbf24" stroke rotate={3}>...warm and golden!</T></Pop>
</>; };

// 74  "Fizz cut it into pieces, one for everyone."
const S74 = () => { const { at, frame } = useLine(); return <>
  <Outside time="morning" line table />
  <HoneyCake x={560} y={620} s={0.9} cut={ease(frame, at("cut"), 20)} steam={false} />
  <Mimi x={240} size={0.56} mood="happy" look={[1, -0.2]} />
  <Fizz x={560} size={0.62} y={GY - 30} mood="excited" look={[0, 0.8]} />
  <Bobo x={900} size={0.64} mood="happy" look={[-1, -0.2]} face="left" />
  <Pip x={1140} size={0.58} mood="happy" look={[-1, -0.2]} face="left" />
  <Character id="granny" x={1380} y={GY} size={0.62} mood="happy" specs="eyes" look={[-1, 0]} face="left" />
  <Pop at={at("everyone")}><T x={960} y={150} size={86} bg="#16a34a" rotate={-3}>One for everyone!</T></Pop>
  {frame >= at("everyone") && [240, 900, 1140, 1380].map((x, i) => <Pop key={i} at={at("everyone") + i * 6}><Icon name="cake" x={x} y={330} size={90} color="#f4b860" /></Pop>)}
</>; };

// 75  Pip: "Mmm! The yummiest cake ever!"
const S75 = () => { const { at } = useLine(); return <>
  <Outside time="morning" line />
  <Pip x={760} size={0.78} mood="excited" pose="hold" holding="cake" look={[0, 0]} jump={at("yummiest")} />
  <Fizz x={1180} size={0.66} mood="happy" look={[-1, 0]} face="left" />
  <Hearts x={760} y={360} at={at("mmm")} count={5} />
  <Pop at={at("mmm")}><T x={420} y={200} size={100} color="#fbbf24" stroke rotate={-3}>Mmm!</T></Pop>
  <Pop at={at("yummiest")}><T x={1500} y={220} size={80} bg="#db2777" rotate={3}>The yummiest!</T></Pop>
</>; };

// 76  Fizz: "Maybe one day, I'll have a bakery. Today, I have this cake."
const S76 = () => { const { at, frame } = useLine(); const td = at("today"); return <>
  <Outside time="morning" line table />
  <Fizz x={900} size={0.7} mood="happy" pose={frame >= td ? "hold" : "think"} holding={frame >= td ? "cake" : undefined} look={frame >= td ? [0, 0.4] : [0.6, -1]} />
  <Thought x={1450} y={270} w={460} h={330} at={at("day")} tail={[1080, 360]}><Bakery x={230} y={330} s={0.4} sign={0} /><Twinkles w={460} h={160} n={5} /></Thought>
  <Pop at={at("day")}><T x={1450} y={540} size={70} bg="#7c3aed" rotate={2}>One day...</T></Pop>
  <Pop at={td}><T x={460} y={220} size={90} bg="#16a34a" rotate={-3}>Today: cake!</T></Pop>
</>; };

// 77  Fizz: "And best of all, I have you!"
const S77 = () => { const { at } = useLine(); return <>
  <Outside time="morning" line />
  <Mimi x={540} size={0.58} mood="excited" pose="cheer" look={[1, 0]} />
  <Pip x={760} size={0.6} mood="excited" pose="cheer" look={[1, 0]} />
  <Fizz x={980} size={0.66} mood="excited" pose="open" look={[0, 0]} jump={at("you")} />
  <Bobo x={1200} size={0.66} mood="excited" pose="cheer" look={[-1, 0]} face="left" />
  <Character id="granny" x={1420} y={GY} size={0.62} mood="happy" pose="wave" specs="eyes" look={[-1, 0]} face="left" />
  <Hearts x={980} y={400} at={at("best")} count={7} />
  <Pop at={at("you")}><T x={980} y={150} size={96} bg="#db2777" rotate={-3}>I have YOU!</T></Pop>
</>; };

// 78  Bobo: "Big dreams are wonderful! But take good care of what you have today."
const S78 = () => { const { at } = useLine(); return <>
  <Outside time="morning" line />
  <Bobo x={380} size={0.82} mood="excited" pose="cheer" look={[0.6, -0.2]} jump={at("wonderful")} />
  <Fizz x={1660} size={0.6} mood="happy" look={[-1, 0]} face="left" />
  <T x={1060} y={200} size={84} bg="#7c3aed" rotate={-2} at={at("big")}>Big dreams are wonderful!</T>
  <Pop at={at("care")}><T x={1060} y={380} size={86} bg="#db2777" rotate={2}>Take good care of</T></Pop>
  <Pop at={at("today")}><T x={1060} y={540} size={110} color="#fde047" stroke rotate={-2}>what you have TODAY!</T></Pop>
  <Sparkles x={1060} y={420} at={at("today")} spread={420} count={10} />
</>; };

// 79  Bobo: "Little explorers, what is YOUR big dream? What can you do today?"
const S79 = () => { const { at } = useLine(); return <>
  <Outside time="morning" line />
  <Bobo x={480} size={0.82} mood="happy" pose="point" look={[0.6, -0.3]} />
  <Thought x={1300} y={300} w={560} h={360} at={at("dream")} tail={[700, 380]}>
    <Twinkles w={560} h={360} n={10} c="#f0abfc" /><Icon name="star" x={280} y={180} size={180} color="#facc15" />
  </Thought>
  <Pop at={at("your")}><T x={1300} y={600} size={86} bg="#7c3aed" rotate={-2}>YOUR big dream?</T></Pop>
  <Pop at={at("today")}><T x={1300} y={740} size={66} bg="#16a34a" rotate={2}>What can you do today?</T></Pop>
</>; };

// 80  Bobo: "Bye-bye, little explorers! See you in the next story!"
const S80 = () => { const { at, sec } = useLine(); return <>
  <Outside time="morning" line />
  <Mimi x={1580} size={0.56} mood="happy" pose="wave" look={[-1, 0]} face="left" />
  <Fizz x={1380} size={0.62} mood="happy" pose="wave" look={[-1, 0]} face="left" honey={0} />
  <Bobo x={520} size={0.82} mood="excited" pose="wave" look={[0.3, 0.2]} jump={at("bye-bye")} />
  <TitleSign x={960} y={290} scale={0.8} at={sec(0.05)} />
  <Pop at={at("next")}><T x={960} y={600} size={76} bg="#2563eb" rotate={2}>See you next time!</T></Pop>
  <Hearts x={960} y={500} at={at("story")} count={5} />
</>; };

/* ============================== thumbnail art (no text) ============================== */
// Fizz BIG in bed, honey dripping from the tipped pot onto his surprised face; his dream bakery glows in a dream cloud (left).
const ThumbArt: React.FC = () => { const x = 1420, y = 1000, s = 1.0; return <>
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #4c3a7a 0%, #7c6aa6 100%)" }} />
  <div style={{ position: "absolute", left: x - 330, top: 300, width: 660, height: 660, borderRadius: "50%", background: "radial-gradient(circle, rgba(254,240,138,0.45) 0%, rgba(254,240,138,0) 70%)" }} />
  <svg width={W} height={H} style={FULL}><rect x={1020} y={190} width={420} height={26} rx={8} fill="#b45309" stroke="#78350f" strokeWidth={6} /></svg>
  <HoneyPot x={1240} y={192} s={1.0} tip={100} cloth={0} drip />
  <Pour x1={1330} y1={120} x2={1380} y2={360} p={1} />
  <Character id="fizz" x={x} y={y} size={s} mood="surprised" face="left" look={[-0.4, -0.6]} arms={[150, 150]} />
  <Over x={x} y={y} size={s} face="left"><HoneyArt parts={2} /><CapArt /></Over>
  <svg width={W} height={H} style={FULL}>
    <path d="M900 860 Q1400 820 1900 860 L1920 1080 H880 Z" fill="#f9a8d4" stroke="#be185d" strokeWidth={8} />
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={940 + i * 200} y={900 + (i % 2) * 70} width={150} height={60} rx={10} fill="#fde68a" />)}
    <ellipse cx={1250} cy={870} rx={70} ry={20} fill="#f59e0b" stroke="#b45309" strokeWidth={4} />
  </svg>
</>; };

export default episode({
  id: "x07",
  timing,
  world: "story",
  wide: true,
  accent: "#fbbf24",
  flags: {},
  thumb: { art: ThumbArt, title: "Oops! Sticky dream!", sub: "Panchatantra tale", side: "left", color: "#fbbf24" },
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27, S28, S29, S30, S31, S32, S33, S34, S35, S36, S37, S38, S39, S40, S41, S42, S43, S44, S45, S46, S47, S48, S49, S50, S51, S52, S53, S54, S55, S56, S57, S58, S59, S60, S61, S62, S63, S64, S65, S66, S67, S68, S69, S70, S71, S72, S73, S74, S75, S76, S77, S78, S79, S80],
});
