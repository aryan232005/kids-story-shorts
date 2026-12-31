// x16: Bobo the Story Explorer, Episode 16: "Little Deer and the Four Friends"  (16:9 long video, daily run 2026-12-31)
// PANCHATANTRA SERIES #11: The Four Friends (the crow, the mouse, the tortoise and the deer; Panchatantra Book 2, "Mitra
// Samprapti", the winning of friends). Kid-safe retelling: no hunter and no trap. The wind has blown an old berry net into the
// bushes and Little Deer gets tangled (not hurt, just stuck); the tortoise isn't carried off, she slips on a muddy bank and
// lands on her back in soft mud (not hurt, just upside down), and the deer is the one who helps her over.
// By Lotus Lake, past Hoppleberry Hill, three friends meet every evening on the big flat rock: Kaalu the crow (NEW character,
// new "crow" drawing) who sees everything from his tree, Chutki the mouse (from x09) whose tiny teeth snip anything, and slow,
// wise Tula the turtle. Shy Little Deer joins them ("I'm just a deer, what can I do?" "Just be you!"). One night she doesn't
// come: Kaalu flies up and spots her tangled in the net; Chutki rides on his back and nibbles it apart; slow Tula comes too,
// slips and ends up upside down; crow and mouse can't turn her, but Little Deer's nose and long legs can: "push with me!"
// Flip! Home under the stars with fireflies. Lesson: real friends help each other; together, friends can do anything.
// Line 0 = Bobo's hook question (Aryan's rule), then the greeting. Places (new vs. the last 2 days): Lotus Lake at purple
// twilight and under the moon, the berry bushes in the moonlit meadow, the night sky over the treetops.
// Frame 1920x1080, feet on GY = 800, captions y 846-1046. Props for the Short (e32) are exported.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import timing from "../timing/x16.json";
import { episode, useLine, Character, Icon, Txt, Sparkles, Hearts, Shake, Pop, Mark, ease } from "../kit";
import type { Mood, Pose } from "../kit";
import { TitleSign } from "./x01";
import { Focus, SVG } from "./x11";
import { Thought, StarField, Moon } from "./x05";
import { Fireflies } from "./x09";
import { Bunch } from "./x10";
import { CloverPile } from "./x04";
import { Lean } from "./x13";
import { Leaves } from "./x12";

const FULL: React.CSSProperties = { position: "absolute", inset: 0 };
export const W = 1920, H = 1080, GY = 800;
const rnd = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export type P = [number, number];
export type Who = Partial<{ x: number; y: number; size: number; mood: Mood; pose: Pose; look: P; face: "left" | "right"; holding: string; walk: boolean; jump: number; at: number; out: number; arms: [number, number]; talk: boolean }>;
/** Outlined text: pale fill with a thick navy outline. */
export const OUTLINE = "drop-shadow(4px 0 0 #1e1b4b) drop-shadow(-4px 0 0 #1e1b4b) drop-shadow(0 4px 0 #1e1b4b) drop-shadow(0 -4px 0 #1e1b4b) drop-shadow(0 6px 0 rgba(30,27,75,0.6))";
export const T: React.FC<React.ComponentProps<typeof Txt>> = ({ stroke, ...p }) => stroke ? <div style={{ position: "absolute", inset: 0, filter: OUTLINE }}><Txt maxWidth={1760} weight={900} {...p} /></div> : <Txt maxWidth={1760} {...p} />;
/** A sound word that pops and shakes. */
export const Bang: React.FC<{ at: number; x: number; y: number; size?: number; color?: string; rot?: number; children: React.ReactNode }> = ({ at, x, y, size = 120, color = "#fde047", rot = -4, children }) =>
  <Pop at={at}><Shake at={at} amount={14}><T x={x} y={y} size={size} color={color} stroke rotate={rot}>{children}</T></Shake></Pop>;
/** Soft moonlight rim so the dark crow reads on the night sky. */
const RIM = "drop-shadow(0 0 3px rgba(224,231,255,0.95)) drop-shadow(0 0 2px rgba(224,231,255,0.9))";

/* ============================== the cast ============================== */
const flapA = (f: number, k = 1) => 70 + Math.sin(f / 3.2) * 62 * k;
export const Kaalu: React.FC<Who & { fly?: boolean }> = ({ fly, arms, ...p }) => { const f = useCurrentFrame(); const a = flapA(f); return <div style={{ ...FULL, filter: RIM }}><Character id="kaalu" x={960} y={GY} size={0.42} arms={fly ? [a, a] : arms} {...p} /></div>; };
export const Deer: React.FC<Who> = (p) => <Character id="deer" x={1300} y={GY} size={0.6} {...p} />;
export const Chutki: React.FC<Who> = (p) => <Character id="chutki" x={800} y={GY} size={0.3} {...p} />;
export const Tula: React.FC<Who> = (p) => <Character id="tula" x={1100} y={GY} size={0.5} {...p} />;
export const Bobo: React.FC<Who> = (p) => <Character id="bobo" x={420} y={GY} size={0.6} {...p} />;

/** Kaalu flying with Chutki riding on his back (she peeks over his shoulder). (x, y) = Kaalu's feet. */
export const Rider: React.FC<{ x: number; y: number; s?: number; face?: "left" | "right"; k?: Who; c?: Who; flap?: boolean }> = ({ x, y, s = 1, face = "right", k = {}, c = {}, flap = true }) => {
  const d = face === "right" ? -1 : 1;
  return <>
    <Chutki x={x + d * 62 * s} y={y - 150 * s} size={0.22 * s} mood="excited" arms={[150, 150]} face={face} look={[-d * 0.6, 0.2]} {...c} />
    <Kaalu x={x} y={y} size={0.42 * s} fly={flap} face={face} mood="happy" {...k} />
  </>;
};
/** Little Deer carrying Tula on her back (Tula peeks over her shoulder). */
export const Carry: React.FC<{ x: number; y?: number; s?: number; face?: "left" | "right"; d?: Who; t?: Who }> = ({ x, y = GY, s = 1, face = "right", d = {}, t = {} }) => {
  const k = face === "right" ? -1 : 1;
  return <>
    <Tula x={x + k * 95 * s} y={y - 205 * s} size={0.3 * s} mood="happy" face={face} {...t} />
    <Deer x={x} y={y} size={0.6 * s} face={face} mood="happy" {...d} />
  </>;
};

/** Tula upside down in the mud: shell down, belly up, little legs waving, head peeking out at the side. */
export const UpTula: React.FC<{ x: number; y?: number; s?: number; wig?: number; mood?: "surprised" | "worried" | "happy"; squash?: number; tilt?: number }> = ({ x, y = GY, s = 1, wig = 1, mood = "worried", squash = 0, tilt = 0 }) => {
  const f = useCurrentFrame();
  const leg = (lx: number, i: number) => { const a = Math.sin(f / 3 + i * 1.7) * 24 * wig; return <g key={i} transform={`rotate(${a} ${lx} -78)`}><rect x={lx - 13} y={-138} width={26} height={64} rx={13} fill="#4ade80" stroke="#15803d" strokeWidth={4} /></g>; };
  return <SVG><g transform={`translate(${x} ${y}) scale(${s} ${s * (1 - squash * 0.8)}) rotate(${Math.sin(f / 6) * 3 * wig + tilt})`}>
    <ellipse cx={0} cy={4} rx={160} ry={14} fill="rgba(30,41,59,0.28)" />
    {[-92, -34, 34, 92].map(leg)}
    <path d="M-104 -74 Q-148 -86 -150 -60" stroke="#15803d" strokeWidth={10} fill="none" strokeLinecap="round" />
    <path d="M-150 -62 Q-142 10 0 10 Q142 10 150 -62 Z" fill="#a16207" stroke="#713f12" strokeWidth={6} strokeLinejoin="round" />
    <path d="M-96 -44 L-58 -8 M0 -60 L0 6 M96 -44 L58 -8" stroke="#ca8a04" strokeWidth={6} strokeLinecap="round" />
    <ellipse cx={0} cy={-66} rx={146} ry={32} fill="#fde68a" stroke="#a16207" strokeWidth={6} />
    <path d="M-60 -92 V-40 M0 -98 V-34 M60 -92 V-40 M-124 -66 H124" stroke="#eab308" strokeWidth={4} />
    <g transform={`rotate(${Math.sin(f / 5) * 6 * wig} 140 -50)`}>
      <path d="M120 -60 Q150 -66 168 -52" stroke="#15803d" strokeWidth={30} strokeLinecap="round" fill="none" />
      <path d="M120 -60 Q150 -66 168 -52" stroke="#4ade80" strokeWidth={22} strokeLinecap="round" fill="none" />
      <circle cx={196} cy={-52} r={50} fill="#4ade80" stroke="#15803d" strokeWidth={5} />
      {[180, 214].map((ex) => <g key={ex}><ellipse cx={ex} cy={-64} rx={11} ry={13} fill="white" stroke="#1e293b" strokeWidth={3} /><circle cx={ex + 2} cy={-62} r={6.5} fill="#1e293b" /><circle cx={ex + 4} cy={-65} r={2.2} fill="white" /></g>)}
      {mood === "worried" && [[180, -86, -1], [214, -86, 1]].map(([bx, by, sd]) => <line key={bx} x1={bx - 10} y1={by} x2={bx + 10} y2={by} stroke="#1e293b" strokeWidth={4} strokeLinecap="round" transform={`rotate(${-sd * 18} ${bx} ${by})`} />)}
      {mood === "happy" ? <path d="M182 -32 Q197 -18 212 -32" stroke="#1e293b" strokeWidth={4} fill="none" strokeLinecap="round" />
        : <ellipse cx={197} cy={-28} rx={7} ry={mood === "surprised" ? 10 : 6} fill="#7f1d1d" />}
      <circle cx={166} cy={-40} r={7} fill="#fb7185" opacity={0.45} /><circle cx={226} cy={-40} r={7} fill="#fb7185" opacity={0.45} />
    </g>
  </g></SVG>;
};
/** Tula rolling over (rot degrees about her shell centre) while still the right way up drawing. */
export const RollTula: React.FC<Who & { rot: number }> = ({ rot, x = 900, y = GY, size = 0.5, ...p }) => {
  const cy = y - 702 * size * 0.25;
  return <div style={{ ...FULL, transform: `rotate(${rot}deg)`, transformOrigin: `${x}px ${cy}px` }}><Tula x={x} y={y} size={size} {...p} /></div>;
};

/* ============================== skies ============================== */
export type Tm = "eve" | "night";
export const SKY: Record<Tm, string> = {
  eve: "linear-gradient(180deg, #3b2a8f 0%, #7c3aed 36%, #d8b4fe 66%, #fecdd3 100%)",
  night: "linear-gradient(180deg, #0c1445 0%, #1e2f7a 45%, #3d55b0 78%, #6a7fd4 100%)",
};
const COL: Record<Tm, { hill: string; hill2: string; lake: string; lakeHi: string; grass: string; grassD: string; leaf: string; leafD: string; rock: string; rockD: string; rockTop: string; trunk: string }> = {
  eve: { hill: "#6b4fb3", hill2: "#57409c", lake: "#9f8ef0", lakeHi: "#ddd6fe", grass: "#5c9450", grassD: "#447a3c", leaf: "#4d8a55", leafD: "#2f6038", rock: "#a8a3b8", rockD: "#5b5670", rockTop: "#c9c4d8", trunk: "#7a4e2d" },
  night: { hill: "#2a3577", hill2: "#222b63", lake: "#3a5ab0", lakeHi: "#c7d2fe", grass: "#3a7058", grassD: "#2a5544", leaf: "#2f6a5a", leafD: "#1c4a3e", rock: "#8a93b5", rockD: "#4a5276", rockTop: "#aeb6d4", trunk: "#5c3d26" },
};
export const SkyBg: React.FC<{ t: Tm; moon?: P | false; moonR?: number; stars?: number; warm?: number; star1?: boolean }> = ({ t, moon, moonR = 70, stars, warm = 0, star1 }) => <>
  <div style={{ ...FULL, background: SKY[t] }} />
  {warm > 0 && <div style={{ ...FULL, background: "linear-gradient(180deg, rgba(249,115,22,0.25) 0%, rgba(251,146,60,0.85) 50%, rgba(253,224,71,0.9) 72%)", opacity: warm }} />}
  <StarField n={stars ?? (t === "night" ? 70 : 12)} h={470} seed={t === "night" ? 3 : 7} size={t === "night" ? 1 : 0.8} />
  {star1 && <BigStar x={1480} y={150} />}
  {moon && <Moon x={moon[0]} y={moon[1]} r={moonR} />}
</>;
/** The first evening star: a big twinkly star. */
export const BigStar: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(); const k = 0.85 + Math.sin(f / 9) * 0.15; return <>
  <div style={{ position: "absolute", left: x - 90 * s, top: y - 90 * s, width: 180 * s, height: 180 * s, borderRadius: "50%", background: "radial-gradient(circle, rgba(254,249,195,0.8) 0%, rgba(254,249,195,0) 65%)" }} />
  <SVG><path transform={`translate(${x} ${y}) scale(${k * s}) rotate(${Math.sin(f / 30) * 8})`} d="M0 -46 L11 -11 L46 0 L11 11 L0 46 L-11 11 L-46 0 L-11 -11 Z" fill="#fef9c3" stroke="#fde047" strokeWidth={4} strokeLinejoin="round" /></SVG>
</>; };
const Tuft: React.FC<{ x: number; y: number; s?: number; c: string; d: string }> = ({ x, y, s = 1, c, d }) => { const f = useCurrentFrame(); const sw = Math.sin(f / 22 + x) * 4; return <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sw})`}>
  <path d="M-30 0 Q-34 -40 -44 -70 Q-18 -40 -10 0 Z M-8 0 Q-6 -60 2 -96 Q12 -50 10 0 Z M10 0 Q22 -44 42 -66 Q30 -30 28 0 Z" fill={c} stroke={d} strokeWidth={3} strokeLinejoin="round" />
</g>; };

/* ============================== Lotus Lake (home) ============================== */
export const TREE_X = 250, BRANCH: P = [482, 330], HOLE: P = [338, GY + 4], ROCK = { x: 1010, top: 732, w: 680 }, TULA_X = 1660;
export const LOTUS: P[] = [[600, 628], [820, 668], [1250, 640], [1480, 676], [1760, 626], [1030, 606]];
export const Lotus: React.FC<{ x: number; y: number; s?: number; bloom?: number; f: number; i: number }> = ({ x, y, s = 1, bloom = 1, f, i }) => { const by = Math.sin(f / 26 + i) * 3; return <g transform={`translate(${x} ${y + by}) scale(${s})`}>
  <ellipse cx={-20} cy={8} rx={54} ry={14} fill="#16a34a" stroke="#14532d" strokeWidth={3} />
  <g transform={`scale(${0.2 + 0.8 * bloom})`}>
    {[-50, -25, 0, 25, 50].map((a) => <path key={a} d="M0 0 Q-16 -26 0 -54 Q16 -26 0 0 Z" fill="#f9a8d4" stroke="#db2777" strokeWidth={3} transform={`rotate(${a})`} />)}
    <path d="M0 0 Q-12 -22 0 -42 Q12 -22 0 0 Z" fill="#fbcfe8" stroke="#db2777" strokeWidth={2.5} />
    <circle cx={0} cy={-6} r={7} fill="#fde047" />
  </g>
</g>; };
export const BigTree: React.FC<{ t: Tm }> = ({ t }) => { const c = COL[t]; const f = useCurrentFrame(); const sw = Math.sin(f / 40) * 3; return <g>
  <path d={`M${TREE_X - 70} ${GY + 24} Q${TREE_X - 30} ${GY - 40} ${TREE_X - 34} ${GY - 300} L${TREE_X - 30} 160 L${TREE_X + 44} 160 L${TREE_X + 40} ${GY - 300} Q${TREE_X + 36} ${GY - 40} ${TREE_X + 130} ${GY + 24} Z`} fill={c.trunk} stroke="#3b2414" strokeWidth={6} strokeLinejoin="round" />
  <path d={`M${TREE_X + 30} ${BRANCH[1] + 14} Q${TREE_X + 150} ${BRANCH[1] - 10} ${BRANCH[0] + 120} ${BRANCH[1] - 4}`} stroke="#3b2414" strokeWidth={34} fill="none" strokeLinecap="round" />
  <path d={`M${TREE_X + 30} ${BRANCH[1] + 14} Q${TREE_X + 150} ${BRANCH[1] - 10} ${BRANCH[0] + 120} ${BRANCH[1] - 4}`} stroke={c.trunk} strokeWidth={24} fill="none" strokeLinecap="round" />
  <path d={`M${TREE_X - 12} ${GY - 220} q10 -60 0 -120 M${TREE_X + 20} 420 q-8 40 4 90`} stroke="#4a2e18" strokeWidth={6} fill="none" strokeLinecap="round" />
  <g transform={`rotate(${sw} ${TREE_X} 300)`}>
    {[[110, 150, 150], [290, 90, 160], [450, 170, 120], [70, 300, 110], [230, 250, 130], [30, 120, 100]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? c.leafD : c.leaf} stroke={c.leafD} strokeWidth={5} />)}
    {[[180, 110], [330, 60], [420, 160], [100, 250], [260, 210]].map(([cx, cy], i) => <path key={i} d={`M${cx} ${cy} q20 -14 40 0`} stroke={t === "night" ? "#4b8a76" : "#6fb06f"} strokeWidth={6} fill="none" strokeLinecap="round" />)}
  </g>
  {/* roots and Chutki's little hole */}
  <path d={`M${HOLE[0] - 64} ${GY + 22} Q${HOLE[0] - 60} ${GY - 70} ${HOLE[0]} ${GY - 72} Q${HOLE[0] + 60} ${GY - 70} ${HOLE[0] + 64} ${GY + 22} Z`} fill={c.trunk} stroke="#3b2414" strokeWidth={5} />
  <path d={`M${HOLE[0] - 40} ${GY + 20} Q${HOLE[0] - 38} ${GY - 44} ${HOLE[0]} ${GY - 46} Q${HOLE[0] + 38} ${GY - 44} ${HOLE[0] + 40} ${GY + 20} Z`} fill="#2b1a10" />
  <path d={`M${HOLE[0] - 30} ${GY + 18} Q${HOLE[0]} ${GY + 4} ${HOLE[0] + 30} ${GY + 18}`} stroke="#fbbf24" strokeWidth={6} fill="none" opacity={0.6} />
</g>; };
export const FlatRock: React.FC<{ t: Tm; glow?: number }> = ({ t, glow = 0 }) => { const c = COL[t]; const { x, top, w } = ROCK; const l = x - w / 2, r = x + w / 2; return <g>
  <ellipse cx={x} cy={GY + 34} rx={w / 2 + 30} ry={18} fill="rgba(15,23,42,0.25)" />
  <path d={`M${l} ${top + 8} Q${l - 20} ${top + 50} ${l + 14} ${GY + 30} L${r - 14} ${GY + 30} Q${r + 20} ${top + 50} ${r} ${top + 8} Z`} fill={c.rock} stroke={c.rockD} strokeWidth={6} strokeLinejoin="round" />
  <path d={`M${l + 10} ${top + 10} Q${x} ${top - 24} ${r - 10} ${top + 10} Q${x} ${top + 30} ${l + 10} ${top + 10} Z`} fill={c.rockTop} stroke={c.rockD} strokeWidth={5} />
  <path d={`M${l + 70} ${top + 50} q40 -10 80 4 M${r - 200} ${top + 60} q50 -12 100 2`} stroke={c.rockD} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6} />
  {glow > 0 && <path d={`M${l + 10} ${top + 10} Q${x} ${top - 24} ${r - 10} ${top + 10} Q${x} ${top + 30} ${l + 10} ${top + 10} Z`} fill="none" stroke="#fde047" strokeWidth={10} opacity={glow} />}
</g>; };
/** Tall grass clump (drawn in front of someone hiding in it). sway = extra wiggle. */
export const TallGrass: React.FC<{ x: number; y?: number; s?: number; sway?: number; t?: Tm }> = ({ x, y = GY + 30, s = 1, sway = 0, t = "eve" }) => { const f = useCurrentFrame(); const c = COL[t]; return <SVG><g transform={`translate(${x} ${y}) scale(${s})`}>
  {Array.from({ length: 11 }, (_, i) => { const bx = -150 + i * 30, h = 260 + rnd(i + 3) * 120, a = Math.sin(f / 18 + i) * (3 + sway * 10); return <path key={i} transform={`rotate(${a} ${bx} 0)`} d={`M${bx - 14} 0 Q${bx - 10} ${-h * 0.6} ${bx + (i % 2 ? 22 : -18)} ${-h} Q${bx + 6} ${-h * 0.5} ${bx + 14} 0 Z`} fill={i % 2 ? c.grass : c.grassD} stroke={c.grassD} strokeWidth={3} strokeLinejoin="round" />; })}
</g></SVG>; };

export const Home: React.FC<{ t?: Tm; moon?: P | false; warm?: number; bloom?: number; flies?: number; star1?: boolean; rockGlow?: number; children?: React.ReactNode; front?: React.ReactNode }> = ({ t = "eve", moon, warm = 0, bloom = 1, flies = 0, star1, rockGlow = 0, children, front }) => {
  const f = useCurrentFrame(); const c = COL[t]; const mn = moon === undefined ? (t === "night" ? ([1500, 180] as P) : false) : moon;
  return <AbsoluteFill>
    <SkyBg t={t} moon={mn} warm={warm} star1={star1} />
    <svg width={W} height={H} style={FULL}>
      <path d="M-50 560 Q300 470 700 530 Q1100 450 1500 520 Q1750 480 1970 520 V700 H-50 Z" fill={c.hill} />
      <path d="M600 560 Q900 520 1200 552 Q1500 515 1970 548 V700 H600 Z" fill={c.hill2} />
      {[[700, 560], [760, 552], [1560, 548], [1640, 540], [1700, 550]].map(([tx, ty], i) => <g key={i}><rect x={tx - 4} y={ty - 30} width={8} height={30} fill={c.hill2} /><circle cx={tx} cy={ty - 44} r={22} fill={c.hill2} /></g>)}
      <path d="M-50 590 Q960 570 1970 590 V710 Q960 730 -50 710 Z" fill={c.lake} />
      <path d="M-50 590 Q960 570 1970 590 V600 Q960 582 -50 600 Z" fill={c.lakeHi} opacity={0.6} />
      {Array.from({ length: 12 }, (_, i) => { const xx = 520 + ((i * 163 + f * 1.2) % 1450); return <path key={i} d={`M${xx} ${614 + (i % 3) * 30} q24 -8 48 0`} stroke={c.lakeHi} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />; })}
      {mn && <g opacity={0.7}>{[0, 1, 2, 3].map((k) => <rect key={k} x={mn[0] - 50 + k * 8 + Math.sin(f / 12 + k) * 10} y={598 + k * 26} width={100 - k * 16} height={10} rx={5} fill="#fef9c3" />)}</g>}
      {LOTUS.map(([lx, ly], i) => <Lotus key={i} x={lx} y={ly} s={0.9} bloom={bloom} f={f} i={i} />)}
      <path d={`M-50 700 Q960 680 1970 700 V1080 H-50 Z`} fill={c.grass} />
      <path d={`M-50 ${GY + 40} Q960 ${GY + 10} 1970 ${GY + 40} V1080 H-50 Z`} fill={c.grassD} opacity={0.5} />
      {[1560, 1590, 1840, 1870, 1900].map((rx, i) => <g key={i}><path d={`M${rx} 712 Q${rx + 6} 600 ${rx + (i % 2 ? 14 : -10)} 560`} stroke="#14532d" strokeWidth={8} fill="none" strokeLinecap="round" /><ellipse cx={rx + (i % 2 ? 14 : -10)} cy={568} rx={8} ry={24} fill="#78350f" /></g>)}
      <BigTree t={t} />
      <FlatRock t={t} glow={rockGlow} />
      {[[560, GY + 10], [1450, GY + 20], [1780, GY + 6], [120, GY + 40]].map(([gx, gy], i) => <Tuft key={i} x={gx} y={gy} s={0.9} c={c.grass} d={c.grassD} />)}
    </svg>
    {flies > 0 && <div style={{ ...FULL, opacity: flies }}><Fireflies n={20} seed={5} y0={160} y1={760} /></div>}
    {children}
    {front}
  </AbsoluteFill>;
};
/** Feet line on top of the flat rock, and the usual spots. */
export const RY = ROCK.top + 12;
export const SPOT = { chutki: 780, kaalu: 920, tula: 1090, deer: 1290 };
/** The friends on the rock (any can be false). */
export const OnRock: React.FC<{ t?: Tm; k?: (Who & { fly?: boolean }) | false; c?: Who | false; u?: Who | false; d?: Who | false; food?: number; clover?: number; children?: React.ReactNode; front?: React.ReactNode; moon?: P | false; flies?: number; rockGlow?: number; warm?: number; zoom?: Zm }> = ({ t = "eve", k = {}, c = {}, u = {}, d = false, food = 0, clover = 0, children, front, moon, flies, rockGlow, warm, zoom = [1030, 530, 1.3, 520] }) =>
  <Z z={zoom}><Home t={t} moon={moon} flies={flies} rockGlow={rockGlow} warm={warm} front={front}>
    {food > 0 && <SVG><g opacity={food}><Bunch x={1000} y={RY - 6} r={11} n={7} /></g></SVG>}
    {food > 0 && <SVG><g opacity={food}>{Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx={860 + (i % 6) * 12 + (i > 5 ? 6 : 0)} cy={RY - 4 - (i > 5 ? 10 : 0)} rx={6} ry={4} fill="#fde68a" stroke="#a16207" strokeWidth={1.5} />)}</g></SVG>}
    {clover > 0 && <div style={{ ...FULL, opacity: clover }}><CloverPile x={1180} y={RY + 4} s={0.35} /></div>}
    {c && <Chutki x={SPOT.chutki} y={RY} look={[0.6, -0.4]} {...c} />}
    {u && <Tula x={SPOT.tula} y={RY} face="left" look={[-0.6, -0.2]} {...u} />}
    {k && <Kaalu x={SPOT.kaalu} y={RY} look={[0.3, -0.1]} {...k} />}
    {d && <Deer x={SPOT.deer} y={RY} face="left" look={[-0.8, 0.1]} {...d} />}
    {children}
  </Home></Z>;

/* ============================== the berry bushes in the moonlit meadow ============================== */
export const BUSH: P = [1400, GY], MUD = { x: 820, y: GY + 16, w: 330 };
export const BerryBush: React.FC<{ x: number; y?: number; s?: number; shake?: number; t?: Tm }> = ({ x, y = GY, s = 1, shake = 0, t = "night" }) => { const f = useCurrentFrame(); const c = COL[t]; const jx = Math.sin(f * 1.9) * 6 * shake; return <SVG><g transform={`translate(${x + jx} ${y}) scale(${s})`}>
  <ellipse cx={0} cy={10} rx={240} ry={20} fill="rgba(15,23,42,0.28)" />
  {[[-150, -90, 110], [0, -150, 150], [150, -90, 115], [-80, -40, 100], [90, -40, 100]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? c.leafD : c.leaf} stroke={c.leafD} strokeWidth={5} />)}
  {[[-150, -120], [-60, -200], [40, -180], [130, -110], [-20, -80], [170, -60], [-170, -50], [70, -250], [-110, -160]].map(([bx, by], i) => <g key={i}>{[0, 1, 2].map((k) => <circle key={k} cx={bx + (k - 1) * 13} cy={by + (k === 1 ? -10 : 0)} r={10} fill={i % 3 ? "#7c3aed" : "#e11d48"} stroke="#3b0764" strokeWidth={2.5} />)}</g>)}
</g></SVG>; };
/** The old berry net: a sagging diamond mesh draped over (x, y) = centre of its top, w x h. cut 0..1 = strands snipped away
 *  (they drop and fade); wob = struggling wobble; o = opacity; fall 0..1 = whole net blown in from the left. */
export const Net: React.FC<{ x: number; y: number; w?: number; h?: number; cut?: number; wob?: number; o?: number; fall?: number; pile?: number }> = ({ x, y, w = 520, h = 400, cut = 0, wob = 0, o = 1, fall = 1, pile = 0 }) => {
  const f = useCurrentFrame(); if (o <= 0) return null;
  const pt = (u: number, v: number): P => { const sag = Math.sin(Math.PI * u); return [x + (u - 0.5) * w * (0.86 + 0.2 * v) + Math.sin(f / 4 + v * 5) * wob * 8, y - sag * 50 + v * h + Math.sin(f / 5 + u * 7) * wob * 7]; };
  const n = 8, strands: { pts: P[]; k: number }[] = [];
  for (let i = -n; i <= n; i++) {
    for (const dir of [1, -1]) { const pts: P[] = []; for (let s = 0; s <= 24; s++) { const u = s / 24, v = dir === 1 ? u - i / n : -u + 1 - i / n; if (v >= 0 && v <= 1) pts.push(pt(u, v)); } if (pts.length > 1) strands.push({ pts, k: strands.length }); }
  }
  const N = strands.length; const tx = (1 - fall) * -900, rot = (1 - fall) * -40;
  const shrink = 1 - pile * 0.7;
  return <SVG><g opacity={o} transform={`translate(${tx} ${(1 - fall) * -200}) rotate(${rot} ${x} ${y + h / 2}) translate(${x} ${y + h}) scale(1 ${shrink}) translate(${-x} ${-(y + h)})`}>
    {strands.map(({ pts, k }) => { const order = rnd(k * 3.1 + 7) * N; const gone = clamp01(cut * N - order); if (gone >= 1) return null; const d = pts.map(([px, py], j) => `${j ? "L" : "M"}${px} ${py}`).join(" ");
      return <g key={k} opacity={1 - gone} transform={`translate(${gone * 30} ${gone * 160})`}><path d={d} stroke="#57534e" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke="#f5f5f4" strokeWidth={4.5} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>; })}
    {cut < 0.98 && [0, 1].map((side) => { const pts = Array.from({ length: 13 }, (_, s) => pt(side ? 1 : 0, s / 12)); const d = pts.map(([px, py], j) => `${j ? "L" : "M"}${px} ${py}`).join(" "); return <g key={side} opacity={1 - cut}><path d={d} stroke="#57534e" strokeWidth={11} fill="none" strokeLinecap="round" /><path d={d} stroke="#e7e5e4" strokeWidth={6} fill="none" strokeLinecap="round" /></g>; })}
  </g></SVG>;
};
/** Soft mud at the bank: a brown puddle with shine; splat = local frame of a splash. */
export const Mud: React.FC<{ splat?: number }> = ({ splat }) => { const f = useCurrentFrame(); const { x, y, w } = MUD; const k = splat !== undefined && f >= splat && f < splat + 26 ? (f - splat) / 26 : -1; return <SVG><g>
  <ellipse cx={x} cy={y} rx={w / 2} ry={44} fill="#6b4423" stroke="#3f2713" strokeWidth={5} />
  <ellipse cx={x - 30} cy={y - 8} rx={w / 2 - 50} ry={26} fill="#7c522c" />
  <path d={`M${x - 110} ${y - 14} q30 -8 60 0 M${x + 40} ${y + 4} q24 -6 48 0`} stroke="#a47148" strokeWidth={5} fill="none" strokeLinecap="round" />
  {k >= 0 && Array.from({ length: 8 }, (_, i) => { const a = (i / 7) * Math.PI, r = 40 + k * 140; return <circle key={i} cx={x + Math.cos(a) * r * -1} cy={y - Math.sin(a) * r * 0.7 + k * k * 60} r={12 * (1 - k * 0.6)} fill="#6b4423" stroke="#3f2713" strokeWidth={2} opacity={1 - k} />; })}
</g></SVG>; };
export const Field: React.FC<{ t?: Tm; moon?: P | false; wind?: number; mud?: boolean; splat?: number; bush?: number; scroll?: number; children?: React.ReactNode; front?: React.ReactNode; tall?: number }> = ({ t = "night", moon = [430, 170], wind = 0, mud = true, splat, bush = 0, scroll = 0, children, front, tall }) => {
  const c = COL[t];
  return <AbsoluteFill>
    <SkyBg t={t} moon={moon} moonR={80} />
    <svg width={W} height={H} style={FULL}>
      <path d={`M-50 600 Q400 520 900 570 Q1400 500 1970 560 V1080 H-50 Z`} fill={c.hill} />
      <path d={`M-50 660 Q600 610 1200 640 Q1600 615 1970 640 V1080 H-50 Z`} fill={c.hill2} />
      <g transform={`translate(${-scroll * 0.4} 0)`}>{[[200, 640], [520, 620], [1700, 610], [1880, 630], [2300, 620]].map(([tx, ty], i) => <g key={i}><rect x={tx - 6} y={ty - 40} width={12} height={40} fill="#1c2a5a" /><circle cx={tx} cy={ty - 60} r={34} fill="#1c2a5a" /></g>)}</g>
      <path d={`M-50 700 Q960 670 1970 700 V1080 H-50 Z`} fill={c.grass} />
      <path d={`M-50 ${GY + 40} Q960 ${GY + 10} 1970 ${GY + 40} V1080 H-50 Z`} fill={c.grassD} opacity={0.5} />
      <g transform={`translate(${-scroll} 0)`}>{[[300, GY + 10], [1080, GY + 24], [1720, GY + 8], [1980, GY + 20], [2500, GY + 12]].map(([gx, gy], i) => <Tuft key={i} x={gx} y={gy} s={0.9} c={c.grass} d={c.grassD} />)}</g>
    </svg>
    <div style={{ ...FULL, transform: `translateX(${-scroll}px)` }}>
      <BerryBush x={1760} s={0.75} t={t} />
      <BerryBush x={BUSH[0]} y={BUSH[1] - 20} s={1} shake={bush} t={t} />
      {mud && <Mud splat={splat} />}
    </div>
    {wind > 0 && <div style={{ ...FULL, opacity: wind }}><Leaves n={12} y0={200} y1={720} /><WindLines /></div>}
    {children}
    {tall !== undefined && <TallGrass x={190} sway={tall} t={t} />}
    {front}
  </AbsoluteFill>;
};
const WindLines: React.FC = () => { const f = useCurrentFrame(); return <SVG>{Array.from({ length: 6 }, (_, i) => { const xx = ((f * 22 + i * 400) % 2400) - 300, yy = 260 + i * 80; return <path key={i} d={`M${xx} ${yy} q80 -24 160 0 q60 18 120 -10`} stroke="#e0e7ff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />; })}</SVG>; };

/* ============================== the night sky over the treetops ============================== */
export const SkyFly: React.FC<{ scroll?: number; far?: boolean; children?: React.ReactNode; dir?: 1 | -1 }> = ({ scroll = 0, far, children }) => {
  const k = far ? 0.45 : 1, base = far ? 920 : 860;
  return <AbsoluteFill>
    <SkyBg t="night" moon={[1500, 200]} moonR={100} stars={90} />
    <SVG>
      {Array.from({ length: 4 }, (_, i) => { const xx = (((i * 620 - scroll * 0.3) % 2480) + 2480) % 2480 - 280; return <path key={i} d={`M${xx} ${300 + i * 60} q60 -40 120 0 q50 -30 110 4 q40 20 -10 30 h-200 q-50 -10 -20 -34 Z`} fill="#c7d2fe" opacity={0.35} />; })}
      {far && <g><ellipse cx={1500 - ((scroll * 0.5) % 2600)} cy={base - 60} rx={220} ry={40} fill="#3a5ab0" stroke="#1e2f7a" strokeWidth={4} /><ellipse cx={1500 - ((scroll * 0.5) % 2600)} cy={base - 66} rx={150} ry={14} fill="#c7d2fe" opacity={0.5} /></g>}
      {Array.from({ length: 16 }, (_, i) => { const xx = (((i * 170 - scroll) % 2720) + 2720) % 2720 - 200, r = (110 + rnd(i) * 60) * k, yy = base + (i % 3) * 30 * k; return <g key={i}><circle cx={xx} cy={yy} r={r} fill={i % 2 ? "#1c4a3e" : "#2f6a5a"} stroke="#163a31" strokeWidth={5} /><path d={`M${xx - r * 0.4} ${yy - r * 0.5} q${r * 0.3} -${r * 0.2} ${r * 0.6} 0`} stroke="#4b8a76" strokeWidth={6} fill="none" strokeLinecap="round" /></g>; })}
    </SVG>
    {children}
  </AbsoluteFill>;
};
/** Speed lines behind a flyer. */
export const Speed: React.FC<{ x: number; y: number; dir?: 1 | -1; o?: number }> = ({ x, y, dir = 1, o = 1 }) => { const f = useCurrentFrame(); return <SVG o={o}>{[0, 1, 2, 3].map((i) => { const L = 140 + ((f * 9 + i * 37) % 90); const yy = y - 120 + i * 60; return <path key={i} d={`M${x - dir * 120} ${yy} h${-dir * L}`} stroke="#e0e7ff" strokeWidth={7} strokeLinecap="round" opacity={0.8} />; })}</SVG>; };
/** A string being nibbled in two at (x, y) (snip = local frame). */
const Snip: React.FC<{ x: number; y: number; snip: number }> = ({ x, y, snip }) => { const f = useCurrentFrame(); const k = f >= snip ? ease(f, snip, 14) : 0; return <SVG>
  <path d={`M${x - 260} ${y - 20} Q${x - 130} ${y + 10} ${x - 8} ${y + k * 60}`} stroke="#57534e" strokeWidth={12} fill="none" strokeLinecap="round" /><path d={`M${x - 260} ${y - 20} Q${x - 130} ${y + 10} ${x - 8} ${y + k * 60}`} stroke="#f5f5f4" strokeWidth={6} fill="none" strokeLinecap="round" />
  <path d={`M${x + 8} ${y + k * 60} Q${x + 130} ${y + 10} ${x + 260} ${y - 20}`} stroke="#57534e" strokeWidth={12} fill="none" strokeLinecap="round" /><path d={`M${x + 8} ${y + k * 60} Q${x + 130} ${y + 10} ${x + 260} ${y - 20}`} stroke="#f5f5f4" strokeWidth={6} fill="none" strokeLinecap="round" />
</SVG>; };
/** Big counting number. */
const Num: React.FC<{ at: number; x: number; y: number; n: string; c?: string }> = ({ at, x, y, n, c = "#fde047" }) => <Pop at={at}><T x={x} y={y} size={150} color={c} stroke>{n}</T></Pop>;

/* ============================== shot helpers ============================== */
/** Optional camera zoom: z = [x, y, zoom, screen y for that point]. */
export type Zm = [number, number, number, number] | false;
export const Z: React.FC<{ z: Zm; children: React.ReactNode }> = ({ z, children }) => z ? <Focus x={z[0]} y={z[1]} to={z[2]} tx={z[0]} ty={z[3]}>{children}</Focus> : <>{children}</>;
/** The stuck moment (used for the hook and the ending question): Little Deer in the net by the berry bush, Kaalu flying in
 *  with Chutki on his back, Bobo on the left asking. */
export const Stuck: React.FC<{ p?: number; bobo?: Who | false; deer?: Who; wob?: number }> = ({ p = 0, bobo = {}, deer = {}, wob = 1 }) => { const f = useCurrentFrame(); return <Field mud={false}>
  <Deer x={1380} y={GY + 10} size={0.62} mood="worried" face="left" look={[-0.6, -0.5]} {...deer} />
  <Net x={1380} y={GY - 430} w={520} h={450} wob={wob} />
  <Rider x={mix(1880, 1020, p)} y={mix(330, 420, p) + Math.sin(f / 12) * 12} s={1.05} face="left" k={{ look: [0.6, 0.5] }} />
  {bobo && <Bobo x={330} size={0.62} mood="thinking" pose="point" look={[1, -0.2]} {...bobo} />}
</Field>; };

/* ============================== scenes ============================== */
// 0  Bobo: "Little explorers, if your friend got stuck, how would YOU help?"
const S0 = () => { const { at, sec, frame, dur } = useLine(); return <>
  <Stuck p={ease(frame, 0, dur)} />
  <Pop at={sec(0.05)}><T x={960} y={110} size={84} bg="#7c3aed" rotate={-2}>If your friend got stuck...</T></Pop>
  <Bang at={at("stuck")} x={1380} y={300} size={110} color="#fca5a5" rot={4}>STUCK!</Bang>
  <Pop at={at("help")}><T x={900} y={280} size={96} color="#fde047" stroke rotate={-2}>How would YOU help?</T></Pop>
</>; };

// 1  greeting
const S1 = () => { const { at, sec, frame } = useLine(); return <>
  <Home t="eve" star1 />
  <TitleSign x={1250} y={300} at={sec(0.05)} />
  <Bobo x={620} size={0.8} mood="excited" pose={frame >= at("ready") ? "cheer" : "wave"} look={[0.3, 0.2]} at={sec(0.05)} jump={at("begin")} />
  <T x={1250} y={640} size={66} bg="#2563eb" rotate={2} at={at("explorers")}>Hello, little explorers!</T>
  <Sparkles x={620} y={300} at={at("begin")} spread={300} count={10} color="#fef08a" />
</>; };

// 2  Bobo: "Today's story is a Panchatantra tale, about four friends who help each other!"
const S2 = () => { const { at, frame } = useLine(); const fr = at("four"); return <>
  <Home t="eve" star1>
    <Bobo x={400} size={0.72} mood="excited" pose={frame >= fr ? "open" : "point"} look={[1, -0.2]} />
    <Kaalu x={920} y={RY} size={0.42} at={fr} mood="happy" pose="wave" />
    <Chutki x={780} y={RY} at={fr + 6} mood="happy" pose="wave" />
    <Tula x={1100} y={RY} at={fr + 12} face="left" mood="happy" />
    <Deer x={1310} y={RY} at={fr + 18} face="left" mood="happy" />
  </Home>
  <Pop at={at("panchatantra")}><T x={1050} y={120} size={86} bg="#b45309" rotate={-3}>A Panchatantra tale</T></Pop>
  <Pop at={fr}><T x={1050} y={280} size={80} color="#fde68a" stroke rotate={2}>Four friends!</T></Pop>
  <Hearts x={1050} y={420} at={at("help")} />
</>; };

// 3  "Past Hoppleberry Hill, there was a quiet lake, full of pink lotus flowers."
const S3 = () => { const { at, frame, dur } = useLine(); const lo = at("lotus"); const b = frame < lo ? 0.15 : ease(frame, lo, 24); return <>
  <Focus x={1100} y={620} to={1.25 - 0.25 * ease(frame, 0, dur)} tx={960} ty={560}><Home t="eve" bloom={b} /></Focus>
  <Pop at={at("hoppleberry")}><T x={560} y={120} size={64} bg="#475569" rotate={-2}>Past Hoppleberry Hill...</T></Pop>
  <Pop at={at("lake")}><T x={1200} y={250} size={92} color="#e0e7ff" stroke rotate={2}>A quiet lake</T></Pop>
  {frame >= lo && LOTUS.slice(0, 4).map(([lx, ly], i) => <Sparkles key={i} x={lx} y={ly - 30} at={lo + i * 4} spread={70} count={4} color="#fbcfe8" />)}
  <Pop at={lo}><T x={1200} y={400} size={76} bg="#db2777" rotate={-2}>Pink lotus flowers</T></Pop>
</>; };

// 4  "It was evening. The sky turned purple, and the first star came out."
const S4 = () => { const { at, frame } = useLine(); const pu = at("purple"); const st = at("star"); return <>
  <Home t="eve" warm={1 - ease(frame, pu - 20, 40)} star1={false} />
  {frame >= st && <Pop at={st}><BigStar x={1480} y={150} s={1.4} /></Pop>}
  <Sparkles x={1480} y={150} at={st} spread={160} count={8} color="#fef9c3" />
  <Pop at={at("evening")}><T x={700} y={140} size={92} color="#fed7aa" stroke rotate={-2}>Evening...</T></Pop>
  <Pop at={pu}><T x={700} y={300} size={86} bg="#7c3aed" rotate={2}>Purple sky</T></Pop>
  <Pop at={st}><T x={1200} y={330} size={84} color="#fef9c3" stroke rotate={-3}>The first star!</T></Pop>
</>; };

// 5  "Three good friends lived by Lotus Lake."
const S5 = () => { const { at } = useLine(); const th = at("three"); return <>
  <Home t="eve" star1>
    <Kaalu x={BRANCH[0]} y={BRANCH[1]} size={0.36} at={th} mood="happy" look={[0.6, 0.3]} />
    <Chutki x={HOLE[0]} y={HOLE[1]} size={0.28} at={th + 10} mood="happy" look={[0.6, -0.3]} />
    <Tula x={TULA_X} y={GY - 10} size={0.46} at={th + 20} face="left" mood="happy" look={[-0.6, 0]} />
  </Home>
  <Pop at={th}><T x={1000} y={160} size={90} bg="#16a34a" rotate={-2}>Three good friends</T></Pop>
  <Pop at={at("lotus")}><T x={1000} y={330} size={84} color="#fbcfe8" stroke rotate={2}>Lotus Lake</T></Pop>
</>; };

// 6  "Kaalu the crow lived high up in the big tree."
const S6 = () => { const { at, frame } = useLine(); const ka = at("kaalu"); const land = at("tree"); const p = ease(frame, ka, Math.max(10, land - ka)); const fl = frame < land; return <>
  <Focus x={420} y={360} to={1.55} tx={760} ty={520}><Home t="eve" star1>
    <Kaalu x={mix(1300, BRANCH[0], p)} y={mix(160, BRANCH[1], p) - Math.sin(p * Math.PI) * 60} size={0.36} fly={fl} mood="happy" face={fl ? "left" : "right"} look={[0.4, 0.2]} />
  </Home></Focus>
  <Pop at={ka}><T x={1200} y={200} size={100} color="#e0e7ff" stroke rotate={-2}>Kaalu</T></Pop>
  <Pop at={at("crow")}><T x={1200} y={340} size={76} bg="#334155" rotate={2}>the crow</T></Pop>
  <Pop at={at("high")}><T x={1250} y={500} size={70} bg="#16a34a" rotate={-2}>high in the big tree</T></Pop>
</>; };

// 7  Kaalu: "Caw, caw! From up here, I can see everything!"
const S7 = () => { const { at, frame } = useLine(); const see = at("see"); return <>
  <Focus x={480} y={300} to={1.9} tx={760} ty={560}><Home t="eve" star1>
    <Kaalu x={BRANCH[0]} y={BRANCH[1]} size={0.36} mood="excited" arms={frame < at("from") ? [flapA(frame), flapA(frame)] : [150, 150]} look={frame >= see ? [Math.sin(frame / 10), 0.3] : [0.4, 0]} />
  </Home></Focus>
  <Bang at={at("caw")} x={1250} y={180} size={130}>CAW! CAW!</Bang>
  <Pop at={see}><Icon name="eye" x={1250} y={420} size={150} color="#e0e7ff" /></Pop>
  <Pop at={at("everything")}><T x={1250} y={600} size={76} bg="#334155" rotate={2}>I can see everything!</T></Pop>
</>; };

// 8  "Chutki the mouse lived in a cosy hole, under the roots."
const S8 = () => { const { at } = useLine(); return <>
  <Focus x={HOLE[0]} y={GY - 120} to={2.2} tx={700} ty={600}><Home t="eve" star1>
    <Chutki x={HOLE[0] + 6} y={HOLE[1]} size={0.28} at={at("chutki")} jump={at("cosy")} mood="happy" pose="wave" look={[0.5, -0.2]} />
  </Home></Focus>
  <Pop at={at("chutki")}><T x={1300} y={200} size={100} color="#fbcfe8" stroke rotate={-2}>Chutki</T></Pop>
  <Pop at={at("mouse")}><T x={1300} y={340} size={76} bg="#be185d" rotate={2}>the mouse</T></Pop>
  <Pop at={at("hole")}><T x={1300} y={500} size={70} bg="#92400e" rotate={-2}>a cosy hole</T></Pop>
</>; };

// 9  Chutki: "Nibble, nibble! My tiny teeth can snip anything!"
const S9 = () => { const { at } = useLine(); const sn = at("snip"); return <>
  <Focus x={HOLE[0]} y={GY - 120} to={2.2} tx={600} ty={600}><Home t="eve" star1>
    <Chutki x={HOLE[0] + 6} y={HOLE[1]} size={0.28} mood="excited" pose="hold" look={[0.6, 0.3]} jump={sn} />
  </Home></Focus>
  <Snip x={1250} y={560} snip={sn} />
  <Bang at={at("nibble")} x={1250} y={180} size={104} color="#fbcfe8">Nibble, nibble!</Bang>
  <Bang at={sn} x={1250} y={380} size={130} rot={4}>SNIP!</Bang>
</>; };

// 10  "And Tula the turtle lived right by the water."
const S10 = () => { const { at, frame, dur } = useLine(); const p = ease(frame, 0, dur); return <>
  <Focus x={TULA_X} y={GY - 100} to={1.7} tx={1200} ty={600}><Home t="eve" star1>
    <Tula x={mix(1880, TULA_X, p)} y={GY - 10} size={0.46} walk={p < 1} face="left" mood="happy" look={[-0.6, 0]} />
  </Home></Focus>
  <Pop at={at("tula")}><T x={500} y={200} size={100} color="#bbf7d0" stroke rotate={-2}>Tula</T></Pop>
  <Pop at={at("turtle")}><T x={500} y={340} size={76} bg="#15803d" rotate={2}>the turtle</T></Pop>
  <Pop at={at("water")}><T x={500} y={500} size={70} bg="#2563eb" rotate={-2}>by the water</T></Pop>
</>; };

// 11  Tula: "Hello, dears. I'm slow, but I always think things through."
const S11 = () => { const { at, frame } = useLine(); const th = at("think"); return <>
  <Focus x={TULA_X} y={GY - 100} to={2} tx={1200} ty={600}><Home t="eve" star1>
    <Tula x={TULA_X} y={GY - 10} size={0.46} face="left" mood={frame >= th ? "thinking" : "happy"} pose={frame < at("slow") ? "wave" : frame >= th ? "think" : "idle"} look={[-0.6, frame >= th ? -0.4 : 0]} />
  </Home></Focus>
  <Pop at={at("slow")}><T x={480} y={220} size={96} color="#bbf7d0" stroke rotate={-2}>Slow...</T></Pop>
  <Thought x={520} y={520} w={340} h={260} at={th} tail={[900, 560]}><Icon name="bulb" x={170} y={130} size={170} color="#facc15" /></Thought>
  <Pop at={th}><T x={980} y={160} size={76} bg="#15803d" rotate={2}>...but wise!</T></Pop>
</>; };

// 12  "Every evening, the three friends met on the big flat rock."
const S12 = () => { const { at, frame } = useLine(); const rk = at("rock"); const p = ease(frame, 0, Math.max(20, rk)); return <>
  <Home t="eve" star1 rockGlow={frame >= rk ? 0.5 + Math.sin(frame / 6) * 0.3 : 0}>
    <Kaalu x={mix(BRANCH[0], SPOT.kaalu, p)} y={mix(BRANCH[1], RY, p) - Math.sin(p * Math.PI) * 80} size={0.42} fly={p < 1} mood="happy" />
    <Chutki x={mix(HOLE[0], SPOT.chutki, p)} y={mix(HOLE[1], RY, p)} walk={p < 1} mood="happy" />
    <Tula x={mix(TULA_X, SPOT.tula, p)} y={mix(GY - 10, RY, p)} walk={p < 1} face="left" mood="happy" />
  </Home>
  <Pop at={at("every")}><T x={960} y={140} size={86} bg="#7c3aed" rotate={-2}>Every evening</T></Pop>
  <Pop at={rk}><T x={960} y={300} size={86} color="#e0e7ff" stroke rotate={2}>The big flat rock</T></Pop>
</>; };

// 13  "They shared berries and seeds, and told stories under the stars."
const S13 = () => { const { at, frame } = useLine(); const be = at("berries"), se = at("seeds"), st = at("stories"); return <>
  <OnRock food={frame >= be ? 1 : 0} k={{ talk: frame >= st, pose: frame >= st ? "open" : "idle", mood: "excited" }} c={{ mood: "happy", holding: frame >= se ? "acorn" : undefined }} u={{ mood: "happy" }} />
  <Pop at={be}><T x={600} y={150} size={80} bg="#7c3aed" rotate={-2}>Berries</T></Pop>
  <Pop at={se}><T x={960} y={150} size={80} bg="#ca8a04" rotate={2}>Seeds</T></Pop>
  <Pop at={st}><T x={1340} y={150} size={80} bg="#2563eb" rotate={-2}>Stories!</T></Pop>
  <Sparkles x={960} y={330} at={at("stars")} spread={500} count={10} color="#fef9c3" />
  <Hearts x={960} y={480} at={st} />
</>; };

// 14  "But tonight, someone new peeked out from the tall grass."
const S14 = () => { const { at, frame } = useLine(); const pk = at("peeked"); const up = ease(frame, pk, 24); return <>
  <OnRock k={{ look: [1, 0], mood: frame >= at("someone") ? "surprised" : "happy" }} c={{ look: [1, -0.2], mood: frame >= at("someone") ? "surprised" : "happy" }} u={{ face: "right", look: [1, 0], mood: "happy" }}
    front={<TallGrass x={1640} y={GY + 40} s={1.15} sway={frame >= at("grass") ? 1 : 0.3} />}>
    <Deer x={1650} y={GY + 40 + (1 - up) * 230} size={0.58} face="left" mood="worried" look={[-0.8, 0]} />
  </OnRock>
  <Pop at={at("someone")}><T x={760} y={160} size={90} color="#e0e7ff" stroke rotate={-2}>Someone new...</T></Pop>
  <Pop at={at("someone")}><T x={860} y={430} size={110} color="#fde047" stroke>?</T></Pop>
</>; };

// 15  "It was Little Deer, with big shy eyes and a spotty back."
const S15 = () => { const { at, frame } = useLine(); const ey = at("eyes"); return <>
  <Focus x={1500} y={GY - 230} to={1.8} tx={1100} ty={560}><OnRock zoom={false} k={{ look: [1, 0] }} c={{ look: [1, -0.2] }} u={{ face: "right", look: [1, 0] }}>
    <Deer x={1500} y={GY + 20} size={0.58} face="left" mood="worried" look={[-0.5, 0.3]} at={0} />
  </OnRock></Focus>
  <Pop at={at("deer")}><T x={480} y={200} size={100} color="#fed7aa" stroke rotate={-2}>Little Deer</T></Pop>
  {frame >= ey && <SVG><ellipse cx={1100} cy={568} rx={130} ry={56} fill="none" stroke="#fde047" strokeWidth={9} opacity={0.6 + Math.sin(frame / 5) * 0.3} /></SVG>}
  <Pop at={ey}><T x={480} y={360} size={76} bg="#7c3aed" rotate={2}>Big shy eyes</T></Pop>
  <Sparkles x={1100} y={720} at={at("spotty")} spread={200} count={8} color="#fef9c3" />
  <Pop at={at("spotty")}><T x={480} y={520} size={76} bg="#b45309" rotate={-2}>A spotty back</T></Pop>
</>; };

// 16  Little Deer: "Um... hello. Can I sit with you?"
const S16 = () => { const { at, frame } = useLine(); return <>
  <OnRock k={{ look: [1, 0], mood: "happy" }} c={{ look: [1, -0.3], mood: "happy" }} u={{ face: "right", look: [1, 0], mood: "happy" }}>
    <Deer x={1530} y={GY + 10} size={0.6} face="left" mood={frame >= at("sit") ? "happy" : "worried"} pose={frame >= at("sit") ? "point" : "idle"} look={[-0.8, 0.2]} />
  </OnRock>
  <Pop at={at("hello")}><T x={1530} y={180} size={80} color="#fed7aa" stroke rotate={-2}>Um... hello.</T></Pop>
  <Pop at={at("sit")}><T x={1200} y={330} size={82} bg="#7c3aed" rotate={2}>Can I sit with you?</T></Pop>
</>; };

// 17  Chutki: "Of course! There's always room on our rock!"
const S17 = () => { const { at, frame } = useLine(); const rm = ease(frame, at("room"), 20); return <>
  <OnRock k={{ x: SPOT.kaalu - rm * 60, look: [1, 0], mood: "happy" }} c={{ x: SPOT.chutki - rm * 60, mood: "excited", pose: "cheer", look: [1, -0.3], jump: at("course") }} u={{ x: SPOT.tula - rm * 60, face: "right", look: [1, 0], mood: "happy" }}>
    <Deer x={1530} y={GY + 10} size={0.6} face="left" mood="happy" look={[-0.8, 0.2]} />
  </OnRock>
  <Pop at={at("course")}><T x={760} y={180} size={100} color="#fbcfe8" stroke rotate={-2}>Of course!</T></Pop>
  <Pop at={at("room")}><T x={960} y={340} size={84} bg="#16a34a" rotate={2}>Room for you!</T></Pop>
  <Hearts x={1300} y={480} at={at("room")} />
</>; };

// 18  Little Deer: "I'm new here. I don't have any friends yet."
const S18 = () => { const { at, frame } = useLine(); const fr = at("friends"); return <>
  <Focus x={1290} y={RY - 220} to={1.7} tx={1150} ty={540}><OnRock zoom={false} d={{ mood: frame >= fr ? "sad" : "worried", look: [-0.4, 0.5] }} k={{ x: 860, look: [1, 0], mood: "neutral" }} c={{ x: 720, look: [1, -0.3], mood: "neutral" }} u={{ x: 1040, face: "right", look: [1, 0], mood: "neutral" }} /></Focus>
  <Pop at={at("new")}><T x={480} y={200} size={86} color="#fed7aa" stroke rotate={-2}>I'm new here...</T></Pop>
  <Pop at={fr}><T x={480} y={360} size={80} bg="#475569" rotate={2}>No friends yet</T></Pop>
</>; };

// 19  Tula: "Well, now you have three!"
const S19 = () => { const { at, frame } = useLine(); const th = at("three"); return <>
  <OnRock d={{ mood: frame >= th ? "surprised" : "sad", look: [-0.6, 0] }} k={{ x: 860, mood: "happy", jump: th + 4 }} c={{ x: 720, mood: "happy", jump: th + 8 }} u={{ x: 1060, face: "right", look: [1, -0.2], mood: "happy", pose: "open", jump: th }} />
  {frame >= th && [720, 860, 1060].map((hx, i) => <Pop key={hx} at={th + i * 5}><Icon name="heart" x={hx} y={RY - 420} size={90} color="#f472b6" /></Pop>)}
  <Pop at={th}><T x={960} y={160} size={100} color="#fde047" stroke rotate={-2}>Now you have THREE!</T></Pop>
</>; };

// 20  "Little Deer smiled a big, happy smile."
const S20 = () => { const { at } = useLine(); return <>
  <Focus x={1290} y={RY - 220} to={2} tx={960} ty={520}><OnRock zoom={false} d={{ mood: "happy", look: [-0.3, -0.2] }} k={{ x: 860 }} c={{ x: 720 }} u={{ x: 1060, face: "right", look: [1, -0.2] }} /></Focus>
  <Sparkles x={960} y={400} at={at("smiled")} spread={300} count={10} color="#fef08a" />
  <Hearts x={960} y={300} at={at("happy")} />
  <Pop at={at("smile")}><T x={960} y={140} size={96} bg="#db2777" rotate={-2}>A big, happy smile!</T></Pop>
</>; };

// 21  "But then she looked down at her little hooves."
const S21 = () => { const { at, frame } = useLine(); const dn = at("down"); return <>
  <Focus x={1290} y={RY - 160} to={1.9} tx={960} ty={480}><OnRock zoom={false} d={{ mood: frame >= dn ? "worried" : "happy", look: frame >= dn ? [0, 1] : [-0.3, 0] }} k={{ x: 860 }} c={{ x: 720 }} u={{ x: 1060, face: "right", look: [1, -0.2] }} /></Focus>
  <Pop at={dn}><T x={480} y={180} size={92} color="#e0e7ff" stroke rotate={-2}>Hmm...</T></Pop>
  {frame >= at("hooves") && <SVG><ellipse cx={960} cy={1000} rx={220} ry={60} fill="none" stroke="#fde047" strokeWidth={8} opacity={0.7} /></SVG>}
  <Pop at={at("hooves")}><T x={1450} y={300} size={76} bg="#b45309" rotate={2}>Little hooves</T></Pop>
</>; };

// 22  Little Deer: "Kaalu can fly. Chutki can snip. And Tula is so wise."
const S22 = () => { const { at, frame } = useLine(); const fl = at("fly"), sn = at("snip"), wi = at("wise"); return <>
  <OnRock d={{ mood: "worried", look: [-1, frame >= wi ? 0 : -0.3] }}
    k={{ x: 900, y: frame >= fl ? RY - 120 - Math.sin(frame / 8) * 20 : RY, fly: frame >= fl, mood: "happy" }} c={{ x: 720, mood: "excited", jump: sn }} u={{ x: 1080, face: "right", mood: "thinking", pose: frame >= wi ? "think" : "idle" }} />
  <Pop at={fl}><T x={900} y={160} size={82} bg="#334155" rotate={-2}>Fly!</T></Pop>
  <Pop at={sn}><T x={620} y={340} size={82} bg="#be185d" rotate={2}>Snip!</T></Pop>
  <Pop at={wi}><Icon name="bulb" x={1180} y={300} size={130} color="#facc15" /></Pop>
  <Pop at={wi}><T x={1260} y={160} size={82} bg="#15803d" rotate={-2}>Wise!</T></Pop>
</>; };

// 23  Little Deer: "What can I do? I'm just a deer."
const S23 = () => { const { at, frame } = useLine(); return <>
  <Focus x={1290} y={RY - 220} to={1.9} tx={1050} ty={520}><OnRock zoom={false} d={{ mood: frame >= at("just") ? "sad" : "worried", pose: "shrug", look: [-0.2, 0.4] }} k={{ x: 860, mood: "neutral" }} c={{ x: 720, mood: "neutral" }} u={{ x: 1060, face: "right", mood: "neutral" }} /></Focus>
  <Pop at={at("what")}><T x={480} y={200} size={92} bg="#7c3aed" rotate={-2}>What can I do?</T></Pop>
  <Pop at={at("what")}><T x={1500} y={240} size={170} color="#fde047" stroke rotate={8}>?</T></Pop>
  <Pop at={at("just")}><T x={480} y={380} size={76} color="#e0e7ff" stroke rotate={2}>Just a deer...</T></Pop>
</>; };

// 24  Kaalu: "Friends don't have to do anything special. Just be you!"
const S24 = () => { const { at, frame } = useLine(); const jb = at("just"); return <>
  <OnRock d={{ mood: frame >= at("you") ? "happy" : "worried", look: [-0.8, 0] }} k={{ x: 1130, mood: "happy", pose: frame >= jb ? "open" : "point", look: [1, 0], jump: jb }} c={{ x: 760, mood: "happy" }} u={{ x: 940, face: "right", mood: "happy" }} />
  <Pop at={at("special")}><T x={760} y={170} size={76} bg="#334155" rotate={-2}>Nothing special needed</T></Pop>
  <Pop at={jb}><T x={960} y={330} size={110} color="#fde047" stroke rotate={2}>Just be YOU!</T></Pop>
  <Hearts x={1290} y={450} at={at("you")} />
</>; };

// 25  "From that night on, the four friends met on the rock every evening."
const S25 = () => { const { at, frame, dur } = useLine(); const p = ease(frame, 0, dur); return <>
  <OnRock t="night" moon={[mix(300, 1700, p), 220 + Math.abs(p - 0.5) * 160]} d={{ mood: "happy" }} k={{ mood: "happy", pose: "wave" }} c={{ mood: "happy" }} u={{ mood: "happy" }} />
  <Pop at={at("four")}><T x={960} y={330} size={92} bg="#16a34a" rotate={-2}>Four friends</T></Pop>
  <Pop at={at("every")}><T x={960} y={490} size={80} color="#e0e7ff" stroke rotate={2}>every evening!</T></Pop>
</>; };

// 26  "Little Deer brought sweet clover. Chutki brought seeds. Everyone shared."
const S26 = () => { const { at, frame } = useLine(); const cl = at("clover"), se = at("seeds"), sh = at("shared"); return <>
  <OnRock t="night" clover={frame >= cl ? 1 : 0} food={frame >= se ? 1 : 0} d={{ mood: "happy", jump: cl }} k={{ mood: "happy", jump: sh }} c={{ mood: "excited", jump: se }} u={{ mood: "happy", jump: sh + 6 }} />
  <Pop at={cl}><T x={1380} y={180} size={80} bg="#16a34a" rotate={2}>Sweet clover</T></Pop>
  <Pop at={se}><T x={620} y={180} size={80} bg="#ca8a04" rotate={-2}>Seeds</T></Pop>
  <Pop at={sh}><T x={960} y={330} size={96} color="#fbcfe8" stroke>Everyone shared!</T></Pop>
  <Hearts x={960} y={480} at={sh} />
</>; };

// 27  "Then one evening, Little Deer didn't come."
const S27 = () => { const { at, frame } = useLine(); const dc = at("didn't"); return <>
  <OnRock zoom={false} t="eve" k={{ mood: frame >= dc ? "worried" : "neutral", look: [Math.sin(frame / 14), 0] }} c={{ mood: frame >= dc ? "worried" : "neutral", look: [1, -0.2] }} u={{ mood: frame >= dc ? "worried" : "neutral", face: "right", look: [1, 0] }} />
  {frame >= dc && <SVG><ellipse cx={SPOT.deer} cy={RY - 200} rx={110} ry={200} fill="none" stroke="#e0e7ff" strokeWidth={8} strokeDasharray="22 18" opacity={0.7} /></SVG>}
  <Pop at={dc}><T x={SPOT.deer} y={RY - 210} size={160} color="#fde047" stroke>?</T></Pop>
  <Pop at={at("evening")}><T x={760} y={160} size={84} color="#e0e7ff" stroke rotate={-2}>Then one evening...</T></Pop>
  <Pop at={dc}><T x={760} y={310} size={80} bg="#475569" rotate={2}>No Little Deer</T></Pop>
</>; };

// 28  "The friends waited, and waited. The round moon came up."
const S28 = () => { const { at, frame } = useLine(); const mo = at("moon"); const m = ease(frame, mo - 10, 50); return <>
  <div style={{ ...FULL, opacity: 1 - m }}><OnRock t="eve" k={{ mood: "sleepy" }} c={{ mood: "worried", look: [1, 0] }} u={{ mood: "neutral", face: "right", look: [1, 0] }} /></div>
  <div style={{ ...FULL, opacity: m }}><OnRock t="night" moon={[1500, mix(560, 190, m)]} k={{ mood: "neutral", look: [1, -0.6] }} c={{ mood: "worried", look: [1, -0.6] }} u={{ mood: "neutral", face: "right", look: [1, -0.6] }} /></div>
  <Pop at={at("waited")}><T x={760} y={160} size={84} color="#e0e7ff" stroke rotate={-2}>Waiting...</T></Pop>
  <Pop at={at("waited", 2)}><T x={760} y={300} size={84} color="#e0e7ff" stroke rotate={2}>...and waiting</T></Pop>
  <Pop at={mo}><T x={1180} y={420} size={76} bg="#1e3a8a" rotate={-2}>The round moon</T></Pop>
</>; };

// 29  Chutki: "Where is Little Deer? She's never late!"
const S29 = () => { const { at, frame } = useLine(); return <>
  <Focus x={SPOT.chutki} y={RY - 100} to={2.1} tx={760} ty={560}><OnRock zoom={false} t="night" k={{ look: [-1, 0.3], mood: "worried" }} c={{ mood: "worried", pose: "shrug", look: [Math.sin(frame / 10), -0.2] }} u={{ face: "left", mood: "worried" }} /></Focus>
  <Pop at={at("where")}><T x={1350} y={200} size={96} bg="#7c3aed" rotate={-2}>Where is she?</T></Pop>
  <Pop at={at("never")}><T x={1350} y={370} size={80} color="#fbcfe8" stroke rotate={2}>Never late!</T></Pop>
</>; };

// 30  Tula: "Kaalu, you can see far. Please fly up and look."
const S30 = () => { const { at, frame } = useLine(); const fl = at("fly"); return <>
  <OnRock t="night" k={{ look: [1, 0], mood: frame >= fl ? "excited" : "happy" }} c={{ look: [1, -0.3], mood: "worried" }} u={{ face: "left", mood: "thinking", pose: frame >= fl ? "point" : "open", look: [-1, -0.3] }} />
  <Pop at={at("far")}><Icon name="eye" x={760} y={330} size={120} color="#e0e7ff" /></Pop>
  <Pop at={at("far")}><T x={760} y={170} size={78} bg="#334155" rotate={-2}>You can see far</T></Pop>
  <Pop at={fl}><T x={1250} y={250} size={88} color="#fde047" stroke rotate={2}>Fly up and look!</T></Pop>
</>; };

// 31  Kaalu: "I'm on it! Flap, flap, flap!"
const S31 = () => { const { at, frame, dur } = useLine(); const fl = at("flap"); const up = ease(frame, fl, dur - fl); return <>
  <OnRock t="night" k={{ y: RY - up * 760, fly: frame >= fl, mood: "excited", look: [0, -0.6] }} c={{ mood: "excited", pose: "cheer", look: [0.5, -0.9] }} u={{ face: "left", mood: "happy", look: [-0.4, -0.9] }} />
  <Pop at={at("on")}><T x={1500} y={170} size={86} bg="#334155" rotate={-2}>I'm on it!</T></Pop>
  <Bang at={fl} x={1560} y={340} size={110}>FLAP!</Bang>
  <Bang at={at("flap", 2)} x={1560} y={500} size={110} rot={4}>FLAP!</Bang>
  <Bang at={at("flap", 3)} x={560} y={300} size={110}>FLAP!</Bang>
</>; };

// 32  "Kaalu flew high over the trees, in the silver moonlight."
const S32 = () => { const { at, frame } = useLine(); return <>
  <SkyFly scroll={frame * 9}>
    <Kaalu x={900} y={560 + Math.sin(frame / 14) * 24} size={0.5} fly mood="happy" look={[1, 0.2]} />
    <Speed x={900} y={420} />
  </SkyFly>
  <Pop at={at("high")}><T x={760} y={150} size={92} color="#e0e7ff" stroke rotate={-2}>High over the trees</T></Pop>
  <Sparkles x={1500} y={200} at={at("moonlight")} spread={220} count={10} color="#f1f5f9" />
  <Pop at={at("moonlight")}><T x={1450} y={420} size={76} bg="#475569" rotate={2}>Silver moonlight</T></Pop>
</>; };

// 33  "There, by the berry bushes, he spotted Little Deer."
const S33 = () => { const { at, frame } = useLine(); const sp = at("spotted"); return <>
  <Field mud={false}>
    <Deer x={1380} y={GY + 10} size={0.52} mood="worried" face="left" look={[-0.4, 0.3]} />
    <Net x={1380} y={GY - 380} w={460} h={390} wob={0.6} />
    <Kaalu x={520 + Math.sin(frame / 20) * 30} y={360 + Math.sin(frame / 12) * 14} size={0.4} fly mood={frame >= sp ? "surprised" : "happy"} look={[1, 0.6]} />
  </Field>
  {frame >= sp && <SVG><circle cx={1380} cy={GY - 200} r={300 + Math.sin(frame / 5) * 12} fill="none" stroke="#fde047" strokeWidth={10} opacity={0.75} /></SVG>}
  <Pop at={at("berry")}><T x={1500} y={140} size={80} bg="#7c3aed" rotate={2}>The berry bushes</T></Pop>
  <Pop at={sp}><T x={540} y={160} size={160} color="#fde047" stroke rotate={-6}>!</T></Pop>
  <Pop at={sp}><T x={760} y={600} size={76} bg="#b45309" rotate={-2}>Little Deer!</T></Pop>
</>; };

// 34  "The wind had blown an old berry net into the bushes."
const S34 = () => { const { at, frame } = useLine(); const nt = at("net"); const fall = ease(frame, at("blown"), Math.max(20, at("bushes") - at("blown"))); return <>
  <Field mud={false} wind={1} bush={frame < at("bushes") + 20 ? 0.6 : 0}>
    <Net x={BUSH[0]} y={GY - 440} w={540} h={420} fall={fall} wob={1 - fall * 0.7} />
  </Field>
  <Bang at={at("wind")} x={520} y={180} size={120} color="#e0e7ff">WHOOSH!</Bang>
  <Pop at={nt}><T x={700} y={400} size={86} bg="#57534e" rotate={-2}>An old berry net</T></Pop>
</>; };

// 35  "And Little Deer was all tangled up in it. Not hurt, just stuck!"
const S35 = () => { const { at, frame } = useLine(); const hu = at("hurt"); return <>
  <Field mud={false} bush={0.3}>
    <Deer x={BUSH[0] - 20} y={GY + 10} size={0.62} mood={frame >= hu ? "worried" : "surprised"} face="left" look={[-0.5, 0.3]} />
    <Net x={BUSH[0] - 20} y={GY - 450} w={540} h={470} wob={1} />
  </Field>
  <Bang at={at("tangled")} x={600} y={180} size={110} color="#fca5a5">Tangled!</Bang>
  <Pop at={hu}><T x={600} y={380} size={80} bg="#16a34a" rotate={2}>Not hurt</T></Pop>
  <Mark kind="check" x={900} y={380} size={110} at={hu} />
  <Pop at={at("stuck")}><T x={600} y={540} size={92} color="#fde68a" stroke rotate={-2}>Just stuck!</T></Pop>
</>; };

// 36  Little Deer: "Oh no! My legs are all tangled! I can't get out!"
const S36 = () => { const { at, frame } = useLine(); return <>
  <Focus x={BUSH[0] - 20} y={GY - 240} to={1.6} tx={1150} ty={520}><Field mud={false} bush={0.6}>
    <Deer x={BUSH[0] - 20} y={GY + 10} size={0.62} mood="worried" face="left" look={[Math.sin(frame / 8) * 0.6, 0.6]} />
    <Net x={BUSH[0] - 20} y={GY - 450} w={540} h={470} wob={1.8} />
  </Field></Focus>
  <Pop at={at("no")}><T x={460} y={200} size={100} color="#fca5a5" stroke rotate={-2}>Oh no!</T></Pop>
  <Pop at={at("out")}><T x={460} y={380} size={80} bg="#475569" rotate={2}>I can't get out!</T></Pop>
</>; };

// 37  Kaalu: "Don't worry, Little Deer! Help is coming!"
const S37 = () => { const { at, frame } = useLine(); const hp = at("help"); return <>
  <Field mud={false} bush={0.2}>
    <Deer x={BUSH[0] - 20} y={GY + 10} size={0.62} mood={frame >= hp ? "happy" : "worried"} face="left" look={[-0.8, -0.6]} />
    <Net x={BUSH[0] - 20} y={GY - 450} w={540} h={470} wob={0.6} />
    <Kaalu x={880} y={440 + Math.sin(frame / 12) * 14} size={0.44} fly mood="happy" look={[1, 0.3]} />
  </Field>
  <Pop at={at("worry")}><T x={700} y={160} size={84} bg="#334155" rotate={-2}>Don't worry!</T></Pop>
  <Pop at={hp}><T x={760} y={680} size={88} color="#fde047" stroke rotate={2}>Help is coming!</T></Pop>
</>; };

// 38  "Kaalu zoomed back to the lake. Whoosh!"
const S38 = () => { const { at, frame } = useLine(); return <>
  <SkyFly scroll={-frame * 22}>
    <Kaalu x={1000} y={540 + Math.sin(frame / 10) * 20} size={0.5} fly face="left" mood="excited" look={[1, 0]} />
    <Speed x={1000} y={400} dir={-1} />
  </SkyFly>
  <Pop at={at("zoomed")}><T x={760} y={150} size={86} color="#e0e7ff" stroke rotate={-2}>Back to the lake!</T></Pop>
  <Bang at={at("whoosh")} x={1400} y={300} size={140}>WHOOSH!</Bang>
</>; };

// 39  Kaalu: "Little Deer is stuck in a net! We have to help her!"
const S39 = () => { const { at, frame } = useLine(); const nt = at("net"); return <>
  <OnRock t="night" k={{ x: 1180, mood: "worried", pose: "open", look: [-1, 0] }} c={{ mood: frame >= nt ? "surprised" : "neutral", look: [1, -0.3] }} u={{ x: 960, face: "right", mood: frame >= nt ? "surprised" : "neutral", look: [1, -0.2] }} />
  <Thought x={1500} y={300} w={420} h={300} at={at("stuck")} tail={[1220, 520]}><SVG><g transform="translate(210 150) scale(0.5)"><circle r={150} fill="#c7d2fe" /></g></SVG><Character id="deer" x={210} y={292} size={0.36} mood="worried" look={[0, -0.3]} /><Net x={210} y={170} w={210} h={120} wob={1} /></Thought>
  <Pop at={nt}><T x={700} y={170} size={86} bg="#475569" rotate={-2}>Stuck in a net!</T></Pop>
  <Pop at={at("help")}><T x={700} y={330} size={92} color="#fde047" stroke rotate={2}>Let's help her!</T></Pop>
</>; };

// 40  Chutki: "My teeth can snip the net! But my legs are so short."
const S40 = () => { const { at, frame } = useLine(); const sh = at("short"); return <>
  <Focus x={SPOT.chutki + 80} y={RY - 120} to={1.9} tx={800} ty={540}><OnRock zoom={false} t="night" k={{ x: 1180, mood: "neutral", look: [-1, 0.3] }} c={{ x: SPOT.chutki + 60, mood: frame >= sh ? "worried" : "excited", walk: frame >= sh, pose: frame >= sh ? "idle" : "cheer", look: [1, frame >= sh ? 0.8 : -0.3] }} u={{ x: 960, face: "left", mood: "thinking" }} /></Focus>
  <Bang at={at("snip")} x={1400} y={200} size={110} color="#fbcfe8">Snip!</Bang>
  <Pop at={sh}><T x={1400} y={400} size={80} bg="#475569" rotate={2}>Short legs...</T></Pop>
  <Pop at={sh}><T x={1400} y={540} size={66} color="#e0e7ff" stroke rotate={-2}>The bushes are far!</T></Pop>
</>; };

// 41  Kaalu: "Hop on my back, Chutki. Hold on tight!"
const S41 = () => { const { at, frame } = useLine(); const hop = at("hop"); const p = ease(frame, hop, 22); const on = p >= 1; const kx = 1000, ky = RY; return <>
  <Focus x={kx} y={RY - 160} to={1.7} tx={960} ty={520}><Home t="night">
    <Tula x={1250} y={RY} face="left" mood="happy" look={[-1, -0.3]} />
    {!on && <Chutki x={mix(760, kx - 62, p)} y={mix(RY, ky - 150, p) - Math.sin(p * Math.PI) * 120} size={mix(0.3, 0.22, p)} mood="excited" pose="cheer" look={[1, -0.4]} />}
    {on ? <Rider x={kx} y={ky} flap={false} k={{ mood: "excited", arms: [70, 70], look: [-0.4, 0] }} c={{ look: [0.4, 0.2] }} />
      : <Kaalu x={kx} y={ky} mood="happy" pose="open" look={[-1, 0]} />}
  </Home></Focus>
  <Pop at={hop}><T x={480} y={200} size={96} bg="#334155" rotate={-2}>Hop on!</T></Pop>
  <Pop at={at("tight")}><T x={480} y={380} size={86} color="#fde047" stroke rotate={2}>Hold on tight!</T></Pop>
</>; };

// 42  "Up they went, the crow and the little mouse, high into the sky."
const S42 = () => { const { at, frame, dur } = useLine(); const p = ease(frame, at("up"), dur - at("up")); return <>
  <Home t="night">
    <Tula x={1250} y={RY} face="left" mood="happy" pose="wave" look={[-0.6, -0.9]} />
    <Rider x={mix(1000, 1400, p)} y={mix(RY, 230, p)} s={1.1} face="right" />
  </Home>
  <Pop at={at("up")}><T x={560} y={180} size={100} color="#fde047" stroke rotate={-2}>Up, up, up!</T></Pop>
  <Pop at={at("sky")}><T x={560} y={360} size={80} bg="#1e3a8a" rotate={2}>into the sky!</T></Pop>
</>; };

// 43  Chutki: "Wheee! Everything looks so tiny from up here!"
const S43 = () => { const { at, frame } = useLine(); return <>
  <SkyFly scroll={frame * 7} far>
    <Rider x={900} y={560 + Math.sin(frame / 12) * 22} s={1.5} c={{ mood: "excited", look: [0.3, 0.9] }} />
    <Speed x={860} y={380} />
  </SkyFly>
  <Bang at={at("wheee")} x={1400} y={200} size={140} color="#fbcfe8">Wheee!</Bang>
  <Pop at={at("tiny")}><T x={1400} y={420} size={86} bg="#1e3a8a" rotate={2}>So tiny!</T></Pop>
</>; };

// 44  "They landed softly, right next to Little Deer."
const S44 = () => { const { at, frame } = useLine(); const la = at("landed"); const p = ease(frame, 0, Math.max(20, la + 20)); return <>
  <Field mud={false}>
    <Deer x={BUSH[0] - 20} y={GY + 10} size={0.62} mood={p >= 1 ? "happy" : "worried"} face="left" look={[-0.8, -0.3]} />
    <Net x={BUSH[0] - 20} y={GY - 450} w={540} h={470} wob={0.5} />
    <Rider x={mix(500, 960, p)} y={mix(240, GY, p)} flap={p < 1} k={{ arms: p >= 1 ? [70, 70] : undefined }} />
  </Field>
  {frame >= la + 20 && <Sparkles x={960} y={GY - 40} at={la + 20} spread={140} count={6} color="#e0e7ff" />}
  <Pop at={at("softly")}><T x={640} y={180} size={88} color="#e0e7ff" stroke rotate={-2}>Soft landing!</T></Pop>
</>; };

// 45  Chutki: "Stay still, Little Deer. I'll be quick!"
const S45 = () => { const { at, frame } = useLine(); const p = ease(frame, 0, 26); return <>
  <Field mud={false}>
    <Deer x={BUSH[0] - 20} y={GY + 10} size={0.62} mood="happy" face="left" look={[-0.8, 0.5]} />
    <Net x={BUSH[0] - 20} y={GY - 450} w={540} h={470} wob={0.2} />
    <Kaalu x={860} mood="happy" look={[1, 0]} />
    <Chutki x={mix(910, 1110, p)} y={mix(GY - 150, GY, p) - Math.sin(p * Math.PI) * 100} size={mix(0.22, 0.3, p)} mood="excited" pose={frame >= at("quick") ? "cheer" : "open"} look={[1, -0.4]} />
  </Field>
  <Pop at={at("still")}><T x={600} y={180} size={92} bg="#be185d" rotate={-2}>Stay still!</T></Pop>
  <Pop at={at("quick")}><T x={600} y={350} size={86} color="#fbcfe8" stroke rotate={2}>I'll be quick!</T></Pop>
</>; };

// 46  "Nibble, nibble, snip! Nibble, nibble, snip!"
const S46 = () => { const { at, frame, dur } = useLine(); const cut = 0.45 * ease(frame, 0, dur); return <>
  <Focus x={BUSH[0] - 120} y={GY - 220} to={1.6} tx={1000} ty={500}><Field mud={false}>
    <Deer x={BUSH[0] - 20} y={GY + 10} size={0.62} mood="happy" face="left" look={[-0.6, 0.6]} />
    <Net x={BUSH[0] - 20} y={GY - 450} w={540} h={470} cut={cut} />
    <Chutki x={1110 + Math.sin(frame / 6) * 30} y={GY} size={0.3} talk mood="excited" pose="hold" look={[1, -0.2]} />
  </Field></Focus>
  <Bang at={at("snip")} x={460} y={200} size={130}>SNIP!</Bang>
  <Bang at={at("snip", 2)} x={460} y={400} size={130} rot={4}>SNIP!</Bang>
  <Pop at={at("nibble")}><T x={1500} y={140} size={76} color="#fbcfe8" stroke rotate={2}>Nibble, nibble!</T></Pop>
</>; };

// 47  "One by one, the strings of the net came apart."
const S47 = () => { const { at, frame, dur } = useLine(); const cut = 0.45 + 0.55 * ease(frame, 0, dur - 6); return <>
  <Field mud={false}>
    <Deer x={BUSH[0] - 20} y={GY + 10} size={0.62} mood="excited" face="left" look={[-0.6, 0.4]} />
    <Net x={BUSH[0] - 20} y={GY - 450} w={540} h={470} cut={cut} />
    <Kaalu x={860} mood="excited" look={[1, 0]} />
    <Chutki x={1110 + Math.sin(frame / 6) * 40} y={GY} size={0.3} mood="excited" pose="hold" look={[1, -0.3]} />
  </Field>
  <Pop at={at("one")}><T x={600} y={180} size={92} color="#e0e7ff" stroke rotate={-2}>One by one...</T></Pop>
  <Pop at={at("apart")}><T x={600} y={350} size={86} bg="#16a34a" rotate={2}>Snip, snip, snip!</T></Pop>
</>; };

// 48  "Little Deer stepped out. She was free!"
const S48 = () => { const { at, frame } = useLine(); const st = at("stepped"); const p = ease(frame, st, 30); return <>
  <Field mud={false}>
    <Net x={BUSH[0] - 20} y={GY - 450} w={540} h={470} cut={1} />
    <Kaalu x={760} mood="excited" pose="cheer" look={[1, 0]} jump={at("free")} />
    <Chutki x={940} size={0.3} mood="excited" pose="cheer" look={[1, -0.3]} jump={at("free") + 6} />
    <Deer x={mix(BUSH[0] - 20, 1240, p)} y={GY + 10} size={0.62} walk={p > 0 && p < 1} mood="excited" face="left" look={[-0.6, 0]} jump={at("free")} />
  </Field>
  <Sparkles x={1240} y={500} at={at("free")} spread={300} count={12} color="#fef08a" />
  <Bang at={at("free")} x={1240} y={180} size={150}>FREE!</Bang>
</>; };

// 49  Little Deer: "Thank you, thank you! You came for me!"
const S49 = () => { const { at } = useLine(); return <>
  <Field mud={false}>
    <Kaalu x={820} mood="happy" look={[1, 0]} />
    <Chutki x={1000} size={0.3} mood="happy" look={[1, -0.4]} />
    <Deer x={1240} y={GY + 10} size={0.62} mood="happy" face="left" pose="open" look={[-0.8, 0.2]} />
  </Field>
  <Hearts x={1020} y={420} at={at("thank")} count={7} />
  <Pop at={at("thank")}><T x={1020} y={160} size={100} bg="#db2777" rotate={-2}>Thank you!</T></Pop>
  <Pop at={at("came")}><T x={1020} y={320} size={80} color="#fbcfe8" stroke rotate={2}>You came for me!</T></Pop>
</>; };

/** After the rescue: the three by the bushes, facing the grass on the left. */
export const Wait: React.FC<{ children?: React.ReactNode; tall?: number; splat?: number; look?: P; zoom?: Zm }> = ({ children, tall, splat, look = [-1, 0], zoom = [1100, 600, 1.3, 550] }) => <Z z={zoom}><Field tall={tall} splat={splat}>
  <Kaalu x={1250} mood="surprised" look={look} face="left" />
  <Chutki x={1400} size={0.3} mood="surprised" look={look} face="left" />
  <Deer x={1600} y={GY + 10} size={0.62} mood="surprised" face="left" look={look} />
  {children}
</Field></Z>;

// 50  "But wait... who was that, coming slowly through the grass?"
const S50 = () => { const { at, frame } = useLine(); return <>
  <Wait tall={frame >= at("coming") ? 1 : 0.2} />
  <Pop at={at("who")}><T x={760} y={180} size={96} color="#e0e7ff" stroke rotate={-2}>Who's that?</T></Pop>
  <Pop at={at("who")}><T x={200} y={420} size={170} color="#fde047" stroke rotate={-6}>?</T></Pop>
  <Pop at={at("slowly")}><T x={760} y={340} size={76} bg="#475569" rotate={2}>Slowly... slowly...</T></Pop>
</>; };

// 51  "It was Tula! Step... by step... by step."
const S51 = () => { const { at, frame, dur } = useLine(); const p = ease(frame, 0, dur); return <>
  <Wait look={[-1, 0.2]}>
    <Tula x={mix(260, 540, p)} y={GY + 4} size={0.48} walk mood="happy" look={[1, -0.2]} />
  </Wait>
  <Pop at={at("tula")}><T x={700} y={150} size={100} color="#bbf7d0" stroke rotate={-2}>Tula!</T></Pop>
  {[1, 2, 3].map((k) => <Pop key={k} at={at("step", k)}><T x={400 + k * 250} y={330 + (k % 2) * 40} size={74} bg="#15803d" rotate={k % 2 ? -3 : 3}>Step...</T></Pop>)}
</>; };

// 52  Tula: "I couldn't just sit at home. A friend needed help!"
const S52 = () => { const { at } = useLine(); return <>
  <Focus x={600} y={GY - 140} to={1.7} tx={760} ty={540}><Wait zoom={false} look={[-1, 0.2]}>
    <Tula x={560} y={GY + 4} size={0.48} mood="happy" pose="open" look={[1, -0.2]} />
  </Wait></Focus>
  <Pop at={at("home")}><T x={1400} y={180} size={76} bg="#475569" rotate={-2}>Sit at home? No!</T></Pop>
  <Pop at={at("friend")}><T x={1400} y={350} size={90} color="#fde047" stroke rotate={2}>A friend needed help!</T></Pop>
  <Hearts x={760} y={300} at={at("friend")} />
</>; };

// 53  "Tula took one more step, on the muddy bank. Squelch!"
const S53 = () => { const { at, frame } = useLine(); const sq = at("squelch"); const p = ease(frame, at("step"), 30); return <>
  <Wait splat={sq} look={[-1, 0.4]}>
    <Tula x={mix(560, MUD.x - 20, p)} y={GY + 4 + p * 10} size={0.48} walk={p < 1} mood={frame >= sq ? "surprised" : "happy"} look={[1, 0.4]} />
  </Wait>
  <Pop at={at("muddy")}><T x={700} y={180} size={84} bg="#78350f" rotate={-2}>The muddy bank</T></Pop>
  <Bang at={sq} x={1100} y={330} size={130} color="#d6a35c">SQUELCH!</Bang>
</>; };

// 54  "Her feet slipped. Whoops! She rolled right over..."
const S54 = () => { const { at, frame } = useLine(); const sl = at("slipped"), ro = at("rolled"); const wob = frame >= sl ? Math.sin(frame / 2.5) * 12 : 0; const r = frame >= ro ? ease(frame, ro, 30) * 150 : wob; return <>
  <Wait look={[-1, 0.5]}>
    <RollTula x={MUD.x - 20 + (frame >= ro ? ease(frame, ro, 30) * 40 : 0)} y={GY + 14} size={0.48} rot={r} mood="surprised" look={[0, -0.6]} arms={[130, 130]} />
  </Wait>
  <Pop at={sl}><T x={700} y={180} size={84} color="#e0e7ff" stroke rotate={-2}>Slip!</T></Pop>
  <Bang at={at("whoops")} x={1150} y={250} size={130} color="#fde047">WHOOPS!</Bang>
</>; };

// 55  "...and landed on her back, in the soft mud. Plop! Not hurt, just upside down!"
const S55 = () => { const { at, frame } = useLine(); const la = at("landed"); const k = ease(frame, 0, 10); return <>
  <Wait look={[-1, 0.5]} splat={la}>
    <UpTula x={MUD.x + 20} y={GY + 30 - (1 - k) * 80} s={0.8} mood="surprised" />
  </Wait>
  <Bang at={at("plop")} x={600} y={180} size={130} color="#d6a35c">PLOP!</Bang>
  <Pop at={at("hurt")}><T x={1350} y={180} size={80} bg="#16a34a" rotate={2}>Not hurt!</T></Pop>
  <Mark kind="check" x={1640} y={180} size={100} at={at("hurt")} />
  <Pop at={at("upside")}><T x={1150} y={350} size={92} color="#fde68a" stroke rotate={-2}>Upside down!</T></Pop>
</>; };

// 56  Tula: "Oh dear! I'm upside down! I can't turn over!"
const S56 = () => { const { at } = useLine(); return <>
  <Focus x={MUD.x + 60} y={GY - 60} to={2} tx={900} ty={560}><Field><UpTula x={MUD.x + 20} y={GY + 30} s={0.8} mood="worried" wig={1.4} /></Field></Focus>
  <Pop at={at("dear")}><T x={600} y={180} size={100} color="#fca5a5" stroke rotate={-2}>Oh dear!</T></Pop>
  <Pop at={at("turn")}><T x={1300} y={200} size={84} bg="#475569" rotate={2}>I can't turn over!</T></Pop>
</>; };

// 57  "Her little legs waved in the air. Wiggle, wiggle!"
const S57 = () => { const { at } = useLine(); return <>
  <Focus x={MUD.x + 20} y={GY - 80} to={2.4} tx={960} ty={640}><Field><UpTula x={MUD.x + 20} y={GY + 30} s={0.8} mood="surprised" wig={2.2} /></Field></Focus>
  <Pop at={at("legs")}><T x={960} y={140} size={80} bg="#15803d" rotate={-2}>Little legs in the air</T></Pop>
  <Bang at={at("wiggle")} x={960} y={300} size={120} color="#bbf7d0">Wiggle, wiggle!</Bang>
</>; };

/** By the upside-down turtle: Kaalu, Chutki and Little Deer (any can be moved). */
export const Flip: React.FC<{ k?: Who; c?: Who; d?: Who | false; up?: { mood?: "surprised" | "worried" | "happy"; wig?: number; squash?: number; tilt?: number } | false; children?: React.ReactNode; dLean?: number; zoom?: Zm }> = ({ k = {}, c = {}, d = {}, up = {}, children, dLean = 0, zoom = [1100, 600, 1.3, 550] }) => <Z z={zoom}><Field>
  {up && <UpTula x={MUD.x + 20} y={GY + 30} s={0.8} mood="worried" {...up} />}
  <Kaalu x={MUD.x - 250} mood="worried" look={[1, 0.4]} {...k} />
  <Chutki x={MUD.x + 250} size={0.3} face="left" mood="worried" look={[-1, 0.3]} {...c} />
  {d && <Lean x={1330} y={GY} deg={-dLean}><Deer x={1330} y={GY + 10} size={0.62} face="left" mood="worried" look={[-1, 0.4]} {...d} /></Lean>}
  {children}
</Field></Z>;

// 58  "Kaalu pushed and pushed. But a crow is much too light."
const S58 = () => { const { at, frame } = useLine(); const pu = at("pushed"); const push = frame >= pu ? Math.abs(Math.sin(frame / 6)) * 30 : 0; return <>
  <Flip k={{ x: MUD.x - 210 + push, mood: frame >= at("light") ? "sad" : "excited", pose: "open", look: [1, 0.4] }} up={{ tilt: push * 0.08 }} d={{ x: 1420, mood: "worried" }} />
  <Bang at={pu} x={600} y={180} size={110}>Push! Push!</Bang>
  <Pop at={at("light")}><T x={1100} y={300} size={86} bg="#334155" rotate={2}>Too light!</T></Pop>
</>; };

// 59  "Chutki pushed and pushed. But a mouse is much too small."
const S59 = () => { const { at, frame } = useLine(); const pu = at("pushed"); const push = frame >= pu ? Math.abs(Math.sin(frame / 5)) * 24 : 0; return <>
  <Flip k={{ mood: "sad" }} c={{ x: MUD.x + 230 - push, mood: frame >= at("small") ? "sad" : "excited", pose: "open", look: [-1, 0.3] }} up={{ tilt: -push * 0.05 }} d={{ x: 1420, mood: "worried" }} />
  <Bang at={pu} x={1300} y={180} size={110} color="#fbcfe8">Push! Push!</Bang>
  <Pop at={at("small")}><T x={800} y={300} size={86} bg="#be185d" rotate={-2}>Too small!</T></Pop>
</>; };

// 60  Chutki: "What can we do? She's too heavy for us!"
const S60 = () => { const { at } = useLine(); return <>
  <Flip k={{ mood: "sad", pose: "shrug" }} c={{ mood: "worried", pose: "shrug", look: [-1, -0.3] }} d={{ x: 1420, mood: "worried" }} />
  <Pop at={at("what")}><T x={760} y={180} size={92} bg="#7c3aed" rotate={-2}>What can we do?</T></Pop>
  <Pop at={at("heavy")}><T x={760} y={340} size={86} color="#e0e7ff" stroke rotate={2}>Too heavy!</T></Pop>
</>; };

// 61  "Little Deer looked at Tula. Then she looked at her own long legs."
const S61 = () => { const { at, frame } = useLine(); const lg = at("legs"); return <>
  <Focus x={1330} y={GY - 200} to={1.6} tx={1150} ty={500}><Flip zoom={false} k={{ mood: "sad" }} c={{ mood: "sad" }} d={{ mood: "thinking", look: frame >= at("then") ? [0, 1] : [-1, 0.5] }} /></Focus>
  {frame >= lg && <SVG>{[1080, 1220].map((lx) => <path key={lx} d={`M${lx} 1000 L${lx} 880`} stroke="#fde047" strokeWidth={12} strokeLinecap="round" opacity={0.6 + Math.sin(frame / 5) * 0.3} />)}</SVG>}
  <Pop at={at("looked")}><T x={500} y={180} size={80} color="#e0e7ff" stroke rotate={-2}>Hmm...</T></Pop>
  <Pop at={at("long")}><T x={500} y={340} size={92} bg="#b45309" rotate={2}>Long legs!</T></Pop>
</>; };

// 62  Little Deer: "Wait! I know! I can help!"
const S62 = () => { const { at, frame } = useLine(); return <>
  <Flip k={{ mood: "surprised", look: [1, -0.2] }} c={{ mood: "surprised", look: [1, -0.3], face: "right", x: 1080 }} d={{ x: 1400, mood: frame >= at("know") ? "excited" : "thinking", pose: frame >= at("help") ? "cheer" : "idle", jump: at("help") }} />
  <Pop at={at("know")}><Icon name="bulb" x={1400} y={260} size={170} color="#facc15" /></Pop>
  <Sparkles x={1400} y={260} at={at("know")} spread={180} count={8} color="#fef08a" />
  <Pop at={at("help")}><T x={700} y={200} size={100} color="#fde047" stroke rotate={-2}>I can help!</T></Pop>
</>; };

// 63  "She bent down, and put her nose gently under Tula's shell."
const S63 = () => { const { at, frame } = useLine(); const b = ease(frame, at("bent"), 30); return <>
  <Focus x={1050} y={GY - 120} to={1.5} tx={960} ty={520}><Flip zoom={false} k={{ mood: "happy", look: [1, 0.3] }} c={{ mood: "happy", x: 1360, face: "left" }} d={{ x: mix(1330, 1180, b), mood: "happy", look: [-1, 1] }} dLean={b * 24} up={{ mood: "surprised", wig: 0.4 }} /></Focus>
  <Pop at={at("gently")}><T x={1450} y={180} size={92} color="#fbcfe8" stroke rotate={-2}>Gently...</T></Pop>
  <Pop at={at("shell")}><Hearts x={1080} y={560} at={at("shell")} count={3} /></Pop>
</>; };

// 64  Little Deer: "Kaalu, Chutki, push with me! One, two, three... heave!"
const S64 = () => { const { at, frame } = useLine(); const hv = at("heave"); const tilt = frame >= hv ? ease(frame, hv, 20) * 14 : 0; return <>
  <Flip k={{ x: MUD.x - 200, mood: "excited", pose: "open", look: [1, 0.4] }} c={{ x: MUD.x - 90, face: "right", mood: "excited", pose: "open", look: [1, 0.2] }} d={{ x: 1180, mood: "excited", look: [-1, 1] }} dLean={24} up={{ mood: "surprised", wig: 0.6, tilt }} />
  <Pop at={at("push")}><T x={960} y={150} size={84} bg="#7c3aed" rotate={-2}>Push with me!</T></Pop>
  <Num at={at("one")} x={560} y={350} n="1" />
  <Num at={at("two")} x={860} y={320} n="2" />
  <Num at={at("three")} x={1160} y={350} n="3" />
  <Bang at={hv} x={1500} y={330} size={140}>HEAVE!</Bang>
</>; };

// 65  "Everyone pushed together. And... flip! Tula rolled right over!"
const S65 = () => { const { at, frame } = useLine(); const fl = at("flip"); const sq = frame < fl ? 0 : ease(frame, fl, 8); const flipped = frame >= fl + 8; return <>
  <Flip k={{ x: MUD.x - 200, mood: flipped ? "excited" : "excited", pose: flipped ? "cheer" : "open", look: [1, 0.4] }} c={{ x: MUD.x - 90, face: "right", mood: "excited", pose: flipped ? "cheer" : "open" }} d={{ x: 1180, mood: "excited", look: [-1, flipped ? 0.2 : 1] }} dLean={flipped ? 0 : 24}
    up={flipped ? false : { mood: "surprised", wig: 0.5, tilt: Math.min(30, ease(frame, at("together"), 30) * 22), squash: sq }}>
    {flipped && <Tula x={MUD.x + 20} y={GY + 30} size={0.48} mood="excited" pose="cheer" at={fl + 8} jump={fl + 10} look={[0, -0.3]} />}
  </Flip>
  <Pop at={at("together")}><T x={960} y={150} size={84} bg="#16a34a" rotate={-2}>All together!</T></Pop>
  <Bang at={fl} x={1300} y={320} size={150}>FLIP!</Bang>
  <Sparkles x={MUD.x + 20} y={GY - 200} at={fl + 8} spread={260} count={12} color="#fef08a" />
</>; };

/** Everyone happy by the bank (Tula the right way up). */
export const Happy: React.FC<{ k?: Who & { fly?: boolean }; c?: Who; d?: Who; u?: Who; children?: React.ReactNode; zoom?: Zm }> = ({ k = {}, c = {}, d = {}, u = {}, children, zoom = [1100, 600, 1.3, 550] }) => <Z z={zoom}><Field>
  <Kaalu x={MUD.x - 260} mood="happy" look={[1, 0]} {...k} />
  <Tula x={MUD.x + 20} y={GY + 30} size={0.48} mood="happy" look={[1, -0.2]} {...u} />
  <Chutki x={MUD.x + 250} size={0.3} face="left" mood="happy" look={[-1, -0.3]} {...c} />
  <Deer x={1400} y={GY + 10} size={0.62} face="left" mood="happy" look={[-1, 0.2]} {...d} />
  {children}
</Field></Z>;

// 66  Tula: "Oh! I'm the right way up! Thank you, Little Deer!"
const S66 = () => { const { at } = useLine(); return <>
  <Happy u={{ mood: "excited", pose: "cheer", jump: at("right"), face: "right", look: [1, -0.4] }} />
  <Pop at={at("right")}><T x={760} y={180} size={92} color="#bbf7d0" stroke rotate={-2}>Right way up!</T></Pop>
  <Pop at={at("thank")}><T x={1200} y={340} size={84} bg="#db2777" rotate={2}>Thank you!</T></Pop>
  <Hearts x={1150} y={460} at={at("thank")} />
</>; };

// 67  Little Deer: "I helped! I really helped!"
const S67 = () => { const { at } = useLine(); return <>
  <Happy d={{ mood: "excited", pose: "cheer", jump: at("helped") }} />
  <Sparkles x={1400} y={400} at={at("helped")} spread={260} count={12} color="#fef08a" />
  <Pop at={at("helped")}><T x={760} y={180} size={100} color="#fde047" stroke rotate={-2}>I helped!</T></Pop>
  <Pop at={at("really")}><T x={760} y={350} size={84} bg="#b45309" rotate={2}>I REALLY helped!</T></Pop>
</>; };

// 68  Tula: "You were strong and gentle. And we all did it together!"
const S68 = () => { const { at, frame } = useLine(); const tg = at("together"); return <>
  <Happy u={{ face: "right", look: [1, -0.4], pose: "open" }} k={{ jump: tg }} c={{ jump: tg + 5 }} d={{ jump: tg + 10, pose: frame >= tg ? "cheer" : "idle" }} />
  <Pop at={at("strong")}><T x={760} y={170} size={84} bg="#7c3aed" rotate={-2}>Strong and gentle</T></Pop>
  <Pop at={tg}><T x={960} y={340} size={110} color="#fde047" stroke rotate={2}>Together!</T></Pop>
  <Hearts x={960} y={480} at={tg} count={7} />
</>; };

// 69  Chutki: "Kaalu found you, I snipped the net, and you flipped Tula!"
const S69 = () => { const { at } = useLine(); const fo = at("found"), sn = at("snipped"), fl = at("flipped"); return <>
  <Happy k={{ jump: fo, mood: "excited" }} c={{ jump: sn, mood: "excited", pose: "open" }} d={{ jump: fl, mood: "excited" }} />
  <Pop at={fo}><Icon name="eye" x={MUD.x - 260} y={300} size={110} color="#e0e7ff" /></Pop>
  <Pop at={fo}><T x={MUD.x - 260} y={160} size={72} bg="#334155" rotate={-2}>Found!</T></Pop>
  <Pop at={sn}><T x={MUD.x + 250} y={250} size={72} bg="#be185d" rotate={2}>Snip!</T></Pop>
  <Pop at={fl}><T x={1400} y={160} size={72} bg="#b45309" rotate={-2}>Flip!</T></Pop>
</>; };

// 70  Kaalu: "Caw, caw! Hooray for the four friends!"
const S70 = () => { const { at, frame } = useLine(); const hr = at("hooray"); return <>
  <Happy k={{ fly: frame >= hr, y: frame >= hr ? GY - 140 - Math.sin(frame / 8) * 20 : GY, mood: "excited" }} c={{ pose: "cheer", jump: hr, mood: "excited" }} d={{ pose: "cheer", jump: hr + 6, mood: "excited" }} u={{ pose: "cheer", jump: hr + 12, mood: "excited" }} />
  <Bang at={at("caw")} x={560} y={160} size={110} color="#e0e7ff">CAW! CAW!</Bang>
  <Bang at={hr} x={1200} y={200} size={140}>HOORAY!</Bang>
  <Pop at={at("four")}><T x={1200} y={380} size={86} bg="#16a34a" rotate={2}>Four friends!</T></Pop>
  <Sparkles x={960} y={300} at={hr} spread={600} count={14} color="#fef08a" />
</>; };

// 71  "Little Deer carried Tula home on her back, nice and slow."
const S71 = () => { const { at, frame, dur } = useLine(); return <>
  <Field mud={false} scroll={frame * 2.2} moon={[1500, 170]}>
    <Carry x={1000} y={GY + 30} s={1.3} face="right" d={{ walk: true }} />
    <Rider x={560} y={360 + Math.sin(frame / 12) * 16} s={0.9} />
  </Field>
  <Pop at={at("carried")}><T x={1450} y={180} size={84} bg="#b45309" rotate={-2}>Going home</T></Pop>
  <Pop at={at("slow")}><T x={1450} y={340} size={84} color="#e0e7ff" stroke rotate={2}>Nice and slow...</T></Pop>
  {frame > dur && null}
</>; };

// 72  "Back at the big flat rock, the fireflies came out to dance."
const S72 = () => { const { at, frame } = useLine(); const ff = at("fireflies"); return <>
  <OnRock t="night" flies={ease(frame, ff - 6, 30)} d={{ mood: "happy", look: [-0.4, -0.6] }} k={{ mood: "happy", look: [0.4, -0.8] }} c={{ mood: "excited", look: [0.6, -0.8] }} u={{ mood: "happy", look: [-0.4, -0.8] }} />
  <Pop at={at("rock")}><T x={960} y={150} size={80} color="#e0e7ff" stroke rotate={-2}>Back at the rock</T></Pop>
  <Pop at={ff}><T x={960} y={310} size={96} bg="#ca8a04" rotate={2}>Fireflies!</T></Pop>
</>; };

// 73  "The four friends shared clover and seeds, under the twinkly stars."
const S73 = () => { const { at } = useLine(); return <>
  <OnRock t="night" flies={1} clover={1} food={1} d={{ mood: "happy" }} k={{ mood: "happy", pose: "open" }} c={{ mood: "happy", holding: "acorn" }} u={{ mood: "happy" }} />
  <Pop at={at("shared")}><T x={960} y={330} size={86} bg="#16a34a" rotate={-2}>Sharing</T></Pop>
  <Sparkles x={960} y={200} at={at("stars")} spread={700} count={14} color="#fef9c3" />
  <Pop at={at("twinkly")}><T x={960} y={480} size={84} color="#fef9c3" stroke rotate={2}>Twinkly stars</T></Pop>
</>; };

// 74  Little Deer: "I'm so happy I found friends like you."
const S74 = () => { const { at } = useLine(); return <>
  <Focus x={1150} y={RY - 200} to={1.6} tx={1050} ty={520}><OnRock zoom={false} t="night" flies={1} d={{ mood: "happy", pose: "open", look: [-1, 0] }} k={{ mood: "happy" }} c={{ mood: "happy" }} u={{ mood: "happy", face: "right", look: [1, -0.3] }} /></Focus>
  <Hearts x={1100} y={400} at={at("happy")} count={7} />
  <Pop at={at("friends")}><T x={460} y={200} size={92} bg="#db2777" rotate={-2}>Friends like you</T></Pop>
</>; };

// 75  Tula: "And we're so happy we found you."
const S75 = () => { const { at } = useLine(); return <>
  <Focus x={1150} y={RY - 200} to={1.6} tx={1050} ty={520}><OnRock zoom={false} t="night" flies={1} d={{ mood: "happy", look: [-1, 0] }} k={{ mood: "happy", look: [1, 0] }} c={{ mood: "happy" }} u={{ mood: "happy", face: "right", look: [1, -0.3], pose: "open" }} /></Focus>
  <Hearts x={1100} y={420} at={at("happy")} count={7} />
  <Pop at={at("happy")}><T x={460} y={200} size={92} color="#bbf7d0" stroke rotate={-2}>So happy!</T></Pop>
</>; };

// 76  Bobo: "Real friends help each other. And together, friends can do anything!"
const S76 = () => { const { at, frame } = useLine(); const tg = at("together"); return <>
  <OnRock t="night" flies={1} d={{ mood: "happy", pose: frame >= tg ? "cheer" : "idle" }} k={{ mood: "happy", pose: frame >= tg ? "cheer" : "idle" }} c={{ mood: "happy", pose: frame >= tg ? "cheer" : "idle" }} u={{ mood: "happy" }}>
    <Bobo x={420} size={0.66} mood="excited" pose={frame >= tg ? "cheer" : "open"} look={[0.6, -0.2]} />
  </OnRock>
  <Pop at={at("real")}><T x={1100} y={150} size={84} bg="#db2777" rotate={-2}>Real friends help each other</T></Pop>
  <Pop at={tg}><T x={1100} y={320} size={130} color="#fde047" stroke rotate={2}>TOGETHER!</T></Pop>
  <Sparkles x={1100} y={320} at={tg} spread={420} count={12} color="#fef08a" />
</>; };

// 77  Bobo: "So, little explorers... if a friend got stuck, how would YOU help?"
const S77 = () => { const { at, frame, dur } = useLine(); return <>
  <Stuck p={ease(frame, 0, dur)} bobo={{ mood: "happy", pose: "open" }} />
  <Pop at={at("stuck")}><T x={900} y={120} size={84} bg="#7c3aed" rotate={-2}>If a friend got stuck...</T></Pop>
  <Pop at={at("help")}><T x={900} y={290} size={100} color="#fde047" stroke rotate={2}>How would YOU help?</T></Pop>
</>; };

// 78  Bobo: "Bye-bye, little explorers! See you in the next story!"
const S78 = () => { const { at, sec } = useLine(); return <>
  <OnRock t="night" flies={1} d={{ mood: "happy", pose: "wave" }} k={{ mood: "happy", pose: "wave" }} c={{ mood: "happy", pose: "wave" }} u={{ mood: "happy" }}>
    <Bobo x={420} size={0.66} mood="excited" pose="wave" look={[0.4, -0.1]} />
  </OnRock>
  <TitleSign x={1100} y={250} scale={0.8} at={sec(0.05)} />
  <Pop at={at("bye-bye")}><T x={1100} y={500} size={96} bg="#db2777" rotate={-2}>Bye-bye!</T></Pop>
</>; };

/* ---------- YouTube thumbnail art (no text; fallback if the poster picture fails) ---------- */
const ThumbArt: React.FC = () => <Stuck p={0.6} bobo={false} />;

export default episode({
  id: "x16",
  timing,
  world: "story",
  wide: true,
  accent: "#7c3aed",
  flags: {},
  thumb: { art: ThumbArt, title: "Who will help?", sub: "Can tiny friends do it?", side: "left", color: "#fde047",
    poster: { img: "thumbart/x16.png", sign: "Little Deer|& the Four|*FRIENDS*", hook: "Who will|come to|*HELP?*", tag: "A Panchatantra|Tale", signX: 720, signY: 215, hookX: 1650, hookY: 720 } },
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27, S28, S29,
    S30, S31, S32, S33, S34, S35, S36, S37, S38, S39, S40, S41, S42, S43, S44, S45, S46, S47, S48, S49, S50, S51, S52, S53, S54, S55, S56, S57, S58, S59,
    S60, S61, S62, S63, S64, S65, S66, S67, S68, S69, S70, S71, S72, S73, S74, S75, S76, S77, S78],
});
