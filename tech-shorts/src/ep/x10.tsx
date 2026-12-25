// x10: Bobo the Story Explorer, Episode 10: "Bandu and the Crocodile | Panchatantra Full Story"  (16:9 long video, daily run 2026-12-25)
// PANCHATANTRA SERIES #5, retelling "The Monkey and the Crocodile" (the jamun tree by the river), kid-safe.
// Bandu the little monkey lives in a jamun tree by a sparkly river and shares his sweet purple berries with Magru, a big
// green crocodile with the biggest smile on the river. They become best friends, but Magru gets a greedy wish: if Bandu
// lived on his island, he could pick berries just for him. He invites Bandu to a "party" on the island, carries him on his
// back, and in the middle of the river says it was a trick. Bandu feels scared, remembers what Bobo always says ("When you
// feel scared, take a big breath, and think!"), breathes in and out, and thinks of a plan: "My best golden berries are back in
// my tree!" Magru swims back, Bandu hops up to his branch, safe, and tells him there are no golden berries: "Real friends
// never trick each other." Magru sees his greedy face in the water, says sorry and promises to just ask. At sunset, with
// Bobo and Pip, Bandu lowers a basket of berries for everyone.
// Original softened: the crocodile never wants to eat anyone (only a greedy berry trick), nobody is hurt, nobody is
// laughed at, Magru says sorry and gets another chance; Bandu admits right away that the golden berries were made up.
// Line 0 = Bobo's hook question (Aryan's rule), then the greeting. Places (new): the jamun tree by the sparkly river in the
// sunny MORNING, the middle of the river (the island far away), the riverbank at orange-pink SUNSET.
// Frame 1920x1080, feet on GY = 800, captions y 846-1046. Props for the Short (e26) exported.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import timing from "../timing/x10.json";
import { episode, useLine, Character, Icon, Txt, Sparkles, Hearts, Shake, Pop, Mark, Waves, Counter, ease } from "../kit";
import type { Mood, Pose } from "../kit";
import { TitleSign } from "./x01";
import { Thought } from "./x05";

const OUTLINE = "drop-shadow(0 0 2px #1e1b4b) drop-shadow(0 0 2px #1e1b4b) drop-shadow(0 5px 0 rgba(30,27,75,0.85))";
const T: React.FC<React.ComponentProps<typeof Txt>> = (p) => p.stroke ? <div style={{ position: "absolute", inset: 0, filter: OUTLINE }}><Txt maxWidth={1760} {...p} /></div> : <Txt maxWidth={1760} {...p} />;
const FULL: React.CSSProperties = { position: "absolute", inset: 0 };
const W = 1920, H = 1080, GY = 800;
const rnd = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export type P = [number, number];
export type Who = Partial<{ x: number; y: number; size: number; mood: Mood; pose: Pose; look: P; face: "left" | "right"; holding: string; walk: boolean; jump: number; at: number; out: number; arms: [number, number]; talk: boolean; earTilt: number }>;
const SVG: React.FC<{ children: React.ReactNode; o?: number }> = ({ children, o = 1 }) => <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: o }}>{children}</svg>;

/* ============================== time of day ============================== */
export type Tm = "day" | "sunset";
export const SKY: Record<Tm, string> = {
  day: "linear-gradient(180deg, #60c5f5 0%, #a5e0fb 50%, #ecfccb 100%)",
  sunset: "linear-gradient(180deg, #7c3aed 0%, #f472b6 38%, #fb923c 72%, #fde68a 100%)",
};
const WATER: Record<Tm, [string, string, string]> = {
  day: ["#38bdf8", "#0ea5e9", "#0369a1"],
  sunset: ["#f9a8d4", "#c084fc", "#7c3aed"],
};
const GRASS: Record<Tm, [string, string, string]> = { day: ["#86c07a", "#5fb35a", "#4c9a48"], sunset: ["#b0905c", "#8a8a52", "#6f7a46"] };

const Puff: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "white" }) => (
  <svg width={300 * s} height={130 * s} viewBox="0 0 300 130" style={{ position: "absolute", left: x - 150 * s, top: y - 65 * s, overflow: "visible", opacity: 0.95 }}>
    <path d="M40 118 A44 44 0 0 1 56 40 A62 62 0 0 1 170 26 A52 52 0 0 1 258 62 A32 32 0 0 1 256 118 Z" fill={c} />
  </svg>
);
const Sky: React.FC<{ t: Tm; sunX?: number }> = ({ t, sunX }) => {
  const f = useCurrentFrame();
  return <>
    <div style={{ ...FULL, background: SKY[t] }} />
    {t === "day" ? <>
      <div style={{ position: "absolute", left: (sunX ?? 1640) - 240, top: 130 - 240, width: 480, height: 480, borderRadius: "50%", background: "radial-gradient(circle, rgba(254,249,195,0.9) 0%, rgba(254,240,138,0.3) 40%, rgba(254,240,138,0) 70%)" }} />
      <div style={{ position: "absolute", left: (sunX ?? 1640) - 75, top: 55, width: 150, height: 150, borderRadius: "50%", background: "#fde047", border: "6px solid #facc15" }} />
      <Puff x={700 + Math.sin(f / 90) * 24} y={120} s={0.7} /><Puff x={1180 + Math.sin(f / 110) * 18} y={190} s={0.5} />
    </> : <>
      <div style={{ position: "absolute", left: (sunX ?? 1420) - 330, top: 420 - 330, width: 660, height: 660, borderRadius: "50%", background: "radial-gradient(circle, rgba(254,243,199,0.95) 0%, rgba(253,186,116,0.45) 38%, rgba(253,186,116,0) 70%)" }} />
      <div style={{ position: "absolute", left: (sunX ?? 1420) - 110, top: 420 - 110, width: 220, height: 220, borderRadius: "50%", background: "#fdba74", border: "6px solid #fb923c" }} />
      <Puff x={560} y={150} s={0.6} c="#fbcfe8" /><Puff x={1000} y={100} s={0.45} c="#fed7aa" />
    </>}
  </>;
};

/* ============================== props (also used in e26) ============================== */
/** One jamun berry (purple, or golden with a glow). */
export const Berry: React.FC<{ x: number; y: number; r?: number; gold?: boolean }> = ({ x, y, r = 16, gold }) => <>
  {gold && <circle cx={x} cy={y} r={r * 2.2} fill="#fde047" opacity={0.35} />}
  <ellipse cx={x} cy={y} rx={r * 0.86} ry={r} fill={gold ? "#facc15" : "#6d28d9"} stroke={gold ? "#a16207" : "#3b0764"} strokeWidth={Math.max(2, r * 0.16)} />
  <ellipse cx={x - r * 0.3} cy={y - r * 0.35} rx={r * 0.24} ry={r * 0.3} fill="white" opacity={0.7} />
</>;
/** A bunch of berries around (x, y). */
export const Bunch: React.FC<{ x: number; y: number; r?: number; gold?: boolean; n?: number }> = ({ x, y, r = 16, gold, n = 6 }) => <>
  {Array.from({ length: n }, (_, i) => <Berry key={i} x={x + Math.cos(i * 2.4) * r * 1.4 * Math.sqrt(i)} y={y + Math.sin(i * 2.4) * r * 1.2 * Math.sqrt(i)} r={r} gold={gold} />)}
</>;
/** A berry flying in an arc from a to b between frames at..at+dur (hidden before at and after landing). */
export const FlyBerry: React.FC<{ a: P; b: P; at: number; dur?: number; lift?: number; r?: number; gold?: boolean; keep?: boolean }> = ({ a, b, at, dur = 26, lift = 160, r = 18, gold, keep }) => {
  const f = useCurrentFrame(); if (f < at || (!keep && f > at + dur)) return null;
  const t = clamp01((f - at) / dur);
  return <SVG><Berry x={mix(a[0], b[0], t)} y={mix(a[1], b[1], t) - Math.sin(t * Math.PI) * lift} r={r} gold={gold} /></SVG>;
};

/** The tall jamun tree. (x = trunk centre, y = ground). The main branch reaches right; BRANCH gives where Bandu stands. */
export const JamunTree: React.FC<{ x: number; y?: number; s?: number; t?: Tm; berries?: boolean }> = ({ x, y = GY, s = 1, t = "day", berries = true }) => {
  const f = useCurrentFrame(); const dusk = t === "sunset";
  const leaf = dusk ? ["#3f7a3a", "#4c8a3f", "#2f6b34"] : ["#16a34a", "#22c55e", "#15803d"];
  const sw = Math.sin(f / 50) * 1.2;
  return <SVG>
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={6} rx={170} ry={18} fill="rgba(30,41,59,0.2)" />
      <path d="M-70 0 Q-80 -260 -50 -560 L50 -560 Q80 -260 70 0 Z" fill={dusk ? "#6b4423" : "#8b5a2b"} stroke="#4a2c14" strokeWidth={7} />
      <path d="M-20 -40 Q-10 -260 -26 -520 M24 -60 Q30 -300 14 -520" stroke="#6b4423" strokeWidth={5} fill="none" opacity={0.6} />
      {/* main branch to the right (Bandu's branch) and a small one to the left */}
      <path d="M30 -380 Q160 -420 330 -400" stroke={dusk ? "#6b4423" : "#8b5a2b"} strokeWidth={34} fill="none" strokeLinecap="round" />
      <path d="M30 -380 Q160 -420 330 -400" stroke="#4a2c14" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.5} />
      <path d="M-30 -470 Q-140 -520 -230 -500" stroke={dusk ? "#6b4423" : "#8b5a2b"} strokeWidth={24} fill="none" strokeLinecap="round" />
      <g transform={`rotate(${sw} 0 -600)`}>
        {[[-200, -640, 170, 0], [40, -720, 210, 1], [250, -620, 160, 2], [-60, -560, 150, 1], [160, -520, 120, 0], [-280, -520, 110, 2]].map(([cx, cy, r, k], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={leaf[k]} />)}
        {berries && Array.from({ length: 34 }, (_, i) => { const a = rnd(i + 3) * Math.PI * 2, d = Math.sqrt(rnd(i + 9)); return <Berry key={i} x={20 + Math.cos(a) * 300 * d} y={-620 + Math.sin(a) * 150 * d} r={14} />; })}
      </g>
    </g>
  </SVG>;
};
/** Where Bandu stands on the main branch of a tree at x (ground y, scale s). u 0..1 along the branch. */
export const branchAt = (x: number, s = 1, u = 0.75, y = GY): P => [x + mix(60, 320, u) * s, y - mix(392, 402, u) * s];

/** Magru's island far away: sand, two bushes and a little tree. */
export const Island: React.FC<{ x: number; y: number; s?: number; t?: Tm; party?: number }> = ({ x, y, s = 1, t = "day", party = 0 }) => {
  const f = useCurrentFrame();
  return <SVG>
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={260} ry={46} fill={t === "day" ? "#fde68a" : "#fdba74"} stroke="#ca8a04" strokeWidth={5} />
      <circle cx={-110} cy={-40} r={60} fill="#22c55e" stroke="#15803d" strokeWidth={4} /><circle cx={-50} cy={-30} r={44} fill="#16a34a" />
      <path d="M90 -10 Q96 -120 120 -170" stroke="#92400e" strokeWidth={14} fill="none" strokeLinecap="round" />
      {[[-70, 20], [-20, 60], [40, 30], [90, -20]].map(([a, l], i) => <path key={i} d={`M120 -170 q${a} ${-40 + l * 0.2} ${a * 1.8} ${l * 0.6}`} stroke="#15803d" strokeWidth={14} fill="none" strokeLinecap="round" />)}
      {party > 0 && [[-140, -150, "#f472b6"], [-40, -170, "#facc15"], [60, -150, "#60a5fa"]].map(([bx, by, c], i) => <g key={i} opacity={party} transform={`translate(0 ${Math.sin(f / 12 + i) * 8})`}><path d={`M${bx} ${(by as number) + 40} q8 40 -4 80`} stroke="#475569" strokeWidth={3} fill="none" /><ellipse cx={bx as number} cy={by as number} rx={30} ry={38} fill={c as string} stroke="#1e293b" strokeWidth={3} /></g>)}
    </g>
  </SVG>;
};

/** Magru swimming, side view, only the part above the water (x, y = water line at his middle). dir 1 = facing right.
 *  grin 0..1 = greedy grin, open = mouth open (talking), sad droops the eye, rider = draw Bandu on his back. */
export const SwimCroc: React.FC<{ x: number; y: number; s?: number; dir?: 1 | -1; grin?: number; sad?: number; open?: number; look?: number; speed?: number; rider?: Who | false; riderSize?: number }> = ({ x, y, s = 1, dir = 1, grin = 0, sad = 0, open = 0, look = 0, speed = 0, rider, riderSize = 0.42 }) => {
  const f = useCurrentFrame(); const bob = Math.sin(f / 14) * 6 * s; const tw = Math.sin(f / 9) * 8;
  const col = "#4d9a4a", dark = "#2c5d2a", light = "#7cc276";
  const jaw = open * 26 + grin * 4;
  const blink = ((f + 100) % 190) < 5;
  return <>
    <SVG>
      <g transform={`translate(${x} ${y + bob}) scale(${s * dir} ${s})`}>
        {/* wake */}
        {speed > 0 && [0, 1, 2].map((k) => { const t = ((f / 30 + k / 3) % 1); return <path key={k} d={`M${-440 - t * 260} ${14 + k * 6} q60 -14 120 0`} stroke="white" strokeWidth={6} fill="none" strokeLinecap="round" opacity={(1 - t) * 0.8} />; })}
        {/* tail */}
        <path d={`M-200 4 Q-320 ${-30 + tw * 0.3} -460 ${-6 + tw} Q-330 4 -200 4 Z`} fill={col} stroke={dark} strokeWidth={5} strokeLinejoin="round" />
        {[-260, -320, -380].map((tx, i) => <path key={tx} d={`M${tx - 12} ${-18 + i * 3 + tw * 0.2 * i} l12 -20 l12 18 Z`} fill={dark} />)}
        {/* back */}
        <path d="M-230 6 C-226 -70 -120 -104 0 -104 C120 -104 190 -84 230 -50 L230 6 Z" fill={col} stroke={dark} strokeWidth={6} />
        {Array.from({ length: 9 }, (_, i) => { const tx = -180 + i * 44, ty = -96 + Math.pow((tx - 0) / 230, 2) * 60; return <path key={i} d={`M${tx - 14} ${ty + 6} Q${tx} ${ty - 22} ${tx + 14} ${ty + 6} Z`} fill={light} stroke={dark} strokeWidth={4} />; })}
        {[[-120, -50], [-40, -60], [40, -56], [120, -40], [-80, -20], [10, -26], [90, -16]].map(([sx, sy], i) => <ellipse key={i} cx={sx} cy={sy} rx={16} ry={10} fill={light} opacity={0.55} />)}
        {/* head + long snout */}
        <path d={`M170 6 C170 -110 260 -150 330 -118 C372 -98 392 -74 430 -70 L560 -64 Q608 -60 606 -32 L604 ${-18} L330 ${-18} Z`} fill={col} stroke={dark} strokeWidth={6} strokeLinejoin="round" />
        {/* lower jaw (drops when talking) */}
        <path d={`M320 ${-20} L600 ${-24 + jaw * 0.2} Q604 ${2 + jaw} 570 ${6 + jaw} L330 ${10 + jaw * 0.4} Z`} fill={col} stroke={dark} strokeWidth={6} strokeLinejoin="round" />
        {jaw > 3 && <path d={`M336 -18 L596 -24 L590 ${-10 + jaw * 0.85} L340 ${-8 + jaw * 0.35} Z`} fill="#9f1239" />}
        {jaw > 3 && <ellipse cx={500} cy={-14 + jaw * 0.6} rx={50} ry={Math.max(2, jaw * 0.25)} fill="#fb7185" />}
        {/* smile line: a gentle curve, or the big greedy grin rising to the cheek */}
        <path d={`M${330 - grin * 30} ${-40 - grin * 30} Q${350} ${-10} ${420} ${-18} L590 -26`} stroke={dark} strokeWidth={6} fill="none" strokeLinecap="round" />
        <circle cx={326 - grin * 30} cy={-40 - grin * 30} r={5} fill={dark} />
        {[[574, -64], [548, -66]].map(([nx, ny]) => <ellipse key={nx} cx={nx} cy={ny} rx={9} ry={6} fill={dark} />)}
        <ellipse cx={262} cy={-58} rx={26} ry={16} fill="#fb7185" opacity={0.4} />
        {/* eye bump */}
        <circle cx={292} cy={-128} r={40} fill={col} stroke={dark} strokeWidth={6} />
        <ellipse cx={298} cy={-128} rx={24} ry={blink ? 3 : 26} fill="white" stroke="#1e293b" strokeWidth={4} />
        {!blink && <><circle cx={304 + look * 8} cy={-124} r={12} fill="#1e293b" /><circle cx={308 + look * 8} cy={-130} r={4.5} fill="white" /></>}
        {sad > 0 && <path d={`M272 ${-150 + 6 * sad} Q298 ${-158 + 18 * sad} 324 ${-150 - 4 * sad}`} stroke={dark} strokeWidth={7} fill="none" strokeLinecap="round" />}
        {grin > 0.5 && <path d="M270 -162 L324 -150" stroke={dark} strokeWidth={7} strokeLinecap="round" />}
        {/* water line + ripples */}
        {[-480, -160, 200, 520].map((rx, i) => <path key={rx} d={`M${rx + Math.sin(f / 10 + i) * 10} 10 q40 -16 80 0 q40 16 80 0`} stroke="white" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.85} />)}
      </g>
    </SVG>
    {rider && <Character id="bandu" x={x + dir * -30 * s} y={y + bob - 98 * s} size={riderSize * s} face={dir === 1 ? "right" : "left"} {...rider} />}
  </>;
};

/** A woven basket full of berries. */
export const Basket: React.FC<{ x: number; y: number; s?: number; full?: boolean }> = ({ x, y, s = 1, full = true }) => (
  <SVG>
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-70 -70 Q0 -150 70 -70" stroke="#92400e" strokeWidth={9} fill="none" />
      {full && <Bunch x={0} y={-74} r={15} n={9} />}
      <path d="M-84 -66 H84 L66 0 H-66 Z" fill="#d97706" stroke="#92400e" strokeWidth={6} strokeLinejoin="round" />
      {[-48, -16, 16, 48].map((bx) => <path key={bx} d={`M${bx} -62 L${bx * 0.8} -4`} stroke="#92400e" strokeWidth={4} />)}
      <path d="M-78 -40 H78 M-72 -20 H72" stroke="#b45309" strokeWidth={5} />
    </g>
  </SVG>
);

/** Breathing circle: grows (in) and shrinks (out). p 0..1. */
const BreathRing: React.FC<{ x: number; y: number; p: number; r?: number; label?: string }> = ({ x, y, p, r = 150, label }) => {
  const rr = r * (0.55 + 0.45 * p);
  return <>
    <div style={{ position: "absolute", left: x - rr, top: y - rr, width: rr * 2, height: rr * 2, borderRadius: "50%", background: "radial-gradient(circle, rgba(191,219,254,0.9) 0%, rgba(96,165,250,0.55) 60%, rgba(96,165,250,0.15) 100%)", border: "8px solid white" }} />
    {label && <T x={x} y={y} size={66} color="#1e3a8a">{label}</T>}
  </>;
};

/* ============================== the places ============================== */
// The riverbank: grass on the left, the river on the right with the far bank behind.
const BANK_EDGE = (y: number) => mix(640, 900, clamp01((y - 600) / 480));
/** Water-line y for a character standing in the river so that the snout/chin is just above the water. */
export const inWater = (s: number, wl = 760) => wl + 250 * s;
export const Bank: React.FC<{ t?: Tm; tree?: boolean; treeX?: number; island?: boolean; sparkle?: boolean }> = ({ t = "day", tree = true, treeX = 360, island = false, sparkle = true }) => {
  const f = useCurrentFrame(); const [w1, w2, w3] = WATER[t]; const [g1, g2, g3] = GRASS[t];
  return <AbsoluteFill>
    <Sky t={t} />
    <svg width={W} height={H} style={FULL}>
      <defs><linearGradient id={`rv${t}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={w1} /><stop offset="0.5" stopColor={w2} /><stop offset="1" stopColor={w3} /></linearGradient></defs>
      <path d="M-50 470 Q500 420 1000 455 Q1500 415 1970 450 V560 H-50 Z" fill={g1} />
      <rect x={-50} y={520} width={2020} height={600} fill={`url(#rv${t})`} />
      {t === "sunset" && <rect x={1360} y={520} width={120} height={560} fill="#fde68a" opacity={0.35} />}
      {Array.from({ length: 12 }, (_, i) => { const x = 700 + ((i * 167 + f * 1.4) % 1250), y = 560 + (i % 4) * 60; return <path key={i} d={`M${x} ${y} q26 -10 52 0`} stroke="white" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />; })}
      <path d={`M-50 590 L620 590 Q800 660 ${BANK_EDGE(1080)} 1080 L-50 1080 Z`} fill={g3} />
      <path d="M-50 590 L620 590 Q800 660 880 840" stroke={g2} strokeWidth={22} fill="none" />
      {[680, 720, 790].map((rx, i) => <path key={i} d={`M${rx} ${640 + i * 40} Q${rx + 8} ${520 + i * 40} ${rx + 20} ${480 + i * 40}`} stroke="#15803d" strokeWidth={8} fill="none" strokeLinecap="round" />)}
      {[700, 780].map((rx, i) => <ellipse key={rx} cx={rx + 18} cy={490 + i * 80} rx={8} ry={24} fill="#92400e" />)}
      {Array.from({ length: 14 }, (_, i) => { const gx = rnd(i + 40) * 640, gy = GY - 30 + rnd(i + 70) * 90; return <path key={i} d={`M${gx - 9} ${gy} l5 -18 l5 13 l5 -16 l5 21`} fill={g2} stroke="#15803d" strokeWidth={2} />; })}
    </svg>
    {island && <Island x={1620} y={505} s={0.45} t={t} />}
    {sparkle && t === "day" && Array.from({ length: 7 }, (_, i) => { const o = Math.max(0, Math.sin(f / 9 + i * 1.7)); return <div key={i} style={{ position: "absolute", left: 900 + rnd(i + 5) * 950, top: 560 + rnd(i + 15) * 220, width: 26, height: 26, opacity: o, background: "white", clipPath: "polygon(50% 0,60% 40%,100% 50%,60% 60%,50% 100%,40% 60%,0 50%,40% 40%)" }} />; })}
    {tree && <JamunTree x={treeX} t={t} />}
  </AbsoluteFill>;
};
/** The front water over anyone standing in the river (draw after them). */
export const Front: React.FC<{ t?: Tm; wl?: number }> = ({ t = "day", wl = 760 }) => {
  const f = useCurrentFrame(); const [, w2, w3] = WATER[t];
  return <svg width={W} height={H} style={FULL}>
    <defs><linearGradient id={`fr${t}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={w2} /><stop offset="1" stopColor={w3} /></linearGradient></defs>
    <path d={`M${BANK_EDGE(wl) + 10} ${wl} ${Array.from({ length: 24 }, (_, i) => { const x = BANK_EDGE(wl) + 10 + i * 50; return `L${x} ${wl + Math.sin(i * 0.9 + f / 8) * 5}`; }).join(" ")} L1970 ${wl} V1080 L${BANK_EDGE(1080)} 1080 Z`} fill={`url(#fr${t})`} opacity={0.96} />
    {Array.from({ length: 6 }, (_, i) => { const x = 1000 + ((i * 160 + f * 1.2) % 900); return <path key={i} d={`M${x} ${wl + 8} q30 -10 60 0`} stroke="white" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />; })}
  </svg>;
};

/** The middle of the river: water everywhere, the jamun tree far behind (treeS) and the island far ahead. */
export const MidRiver: React.FC<{ t?: Tm; treeS?: number; treeX?: number; islandS?: number; flow?: number; party?: number }> = ({ t = "day", treeS = 0.3, treeX = 260, islandS = 0.5, flow = 1, party = 0 }) => {
  const f = useCurrentFrame(); const [w1, w2, w3] = WATER[t]; const [g1, g2] = GRASS[t];
  const HZ = 430;
  return <AbsoluteFill>
    <Sky t={t} />
    <svg width={W} height={H} style={FULL}>
      <defs><linearGradient id={`mr${t}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={w1} /><stop offset="0.45" stopColor={w2} /><stop offset="1" stopColor={w3} /></linearGradient></defs>
      <path d={`M-50 ${HZ - 30} Q500 ${HZ - 60} 1000 ${HZ - 36} Q1500 ${HZ - 66} 1970 ${HZ - 34} V${HZ + 10} H-50 Z`} fill={g1} />
      <path d={`M-50 ${HZ - 6} Q960 ${HZ - 20} 1970 ${HZ - 6} V${HZ + 10} H-50 Z`} fill={g2} />
      <rect x={-50} y={HZ} width={2020} height={H} fill={`url(#mr${t})`} />
      {Array.from({ length: 22 }, (_, i) => { const row = i % 6, x = ((rnd(i) * 2200 + f * (1 + row * 0.6) * flow) % 2200) - 140, y = HZ + 30 + row * row * 14 + row * 30; return <path key={i} d={`M${x} ${y} q${20 + row * 8} -${4 + row * 2} ${40 + row * 16} 0`} stroke="white" strokeWidth={3 + row} fill="none" strokeLinecap="round" opacity={0.6} />; })}
    </svg>
    {treeS > 0 && <JamunTree x={treeX} y={HZ + 4} s={treeS} t={t} />}
    {islandS > 0 && <Island x={1660} y={HZ + 14} s={islandS} t={t} party={party} />}
  </AbsoluteFill>;
};

/* ============================== helpers ============================== */
/** Close-up push-in toward (x, y). */
const Focus: React.FC<{ x: number; y: number; to: number; tx?: number; ty?: number; at?: number; dur?: number; children: React.ReactNode }> = ({ x, y, to, tx = 960, ty = 460, at = 0, dur = 1, children }) => {
  const f = useCurrentFrame(); const e = ease(f, at, dur); const s = 1 + (to - 1) * e;
  const cl = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
  const dx = cl(x + (tx - x) * e, W - (W - x) * s, x * s), dy = cl(y + (ty - y) * e, H - (H - y) * s, y * s);
  return <AbsoluteFill style={{ transform: `translate(${dx - x}px, ${dy - y}px) scale(${s})`, transformOrigin: `${x}px ${y}px` }}>{children}</AbsoluteFill>;
};
const sayT = (frame: number, a: number, b?: number) => frame >= a && (b === undefined || frame < b);
const hopY = (f: number, starts: number[], h = 50, d = 20) => starts.reduce((acc, s) => acc + (f >= s && f < s + d ? -Math.sin(((f - s) / d) * Math.PI) * h : 0), 0);
/** Music notes / party bits floating. */
const Notes: React.FC<{ x: number; y: number; n?: number; c?: string }> = ({ x, y, n = 5, c = "#7c3aed" }) => {
  const f = useCurrentFrame();
  return <>{Array.from({ length: n }, (_, i) => { const t = ((f / 60 + i / n) % 1); return <div key={i} style={{ position: "absolute", left: x + Math.sin(i * 2 + f / 20) * 90 - 25, top: y - t * 220, fontSize: 64, fontWeight: 900, color: c, opacity: Math.sin(t * Math.PI), fontFamily: "Rubik" }}>{i % 2 ? "♪" : "♫"}</div>; })}</>;
};
/** A little fish jumping out of the water at (x, y), every `per` frames. */
const Fish: React.FC<{ x: number; y: number; per?: number; c?: string; s?: number; off?: number }> = ({ x, y, per = 70, c = "#fb923c", s = 1, off = 0 }) => {
  const f = useCurrentFrame(); const t = ((f + off) % per) / 40; if (t > 1) return null;
  const px = x + t * 160 * s, py = y - Math.sin(t * Math.PI) * 140 * s, rot = -50 + t * 100;
  return <SVG><g transform={`translate(${px} ${py}) rotate(${rot}) scale(${s})`}><ellipse cx={0} cy={0} rx={34} ry={18} fill={c} stroke="#9a3412" strokeWidth={4} /><path d="M-30 0 L-56 -18 L-56 18 Z" fill={c} stroke="#9a3412" strokeWidth={4} strokeLinejoin="round" /><circle cx={16} cy={-4} r={4} fill="#1e293b" /></g></SVG>;
};
/** The storybook (opening). */
const StoryBook: React.FC<{ x: number; y: number; open?: number }> = ({ x, y, open = 1 }) => (
  <div style={{ position: "absolute", left: x - 290, top: y - 200, width: 580, height: 400 }}>
    <svg width={580} height={400} viewBox="-290 -200 580 400" style={{ overflow: "visible" }}>
      <path d="M0 -150 Q-130 -190 -260 -150 L-260 150 Q-130 120 0 160 Z" fill="#fef3c7" stroke="#92400e" strokeWidth={8} transform={`scale(${0.3 + 0.7 * open} 1)`} />
      <path d="M0 -150 Q130 -190 260 -150 L260 150 Q130 120 0 160 Z" fill="#fef3c7" stroke="#92400e" strokeWidth={8} transform={`scale(${0.3 + 0.7 * open} 1)`} />
      {open > 0.8 && <><path d="M-230 110 Q-130 90 -30 110 V140 H-230 Z" fill="#38bdf8" /><path d="M30 110 Q130 90 230 110 V140 H30 Z" fill="#38bdf8" /></>}
      <line x1={0} y1={-150} x2={0} y2={160} stroke="#92400e" strokeWidth={8} />
    </svg>
    {open > 0.8 && <><Character id="bandu" x={160} y={330} size={0.26} mood="happy" look={[1, 0]} /><Character id="magru" x={430} y={330} size={0.27} mood="happy" look={[-1, 0]} face="left" /></>}
  </div>
);

/* ============================== the cast ============================== */
const TX = 360;                         // the jamun tree on the bank
const [BX, BY] = branchAt(TX, 1, 0.78); // Bandu on his branch
const MX = 1260, MS = 0.78, MY = inWater(MS); // Magru standing in the river near the bank
export const Bandu: React.FC<Who> = (p) => <Character id="bandu" x={BX} y={BY} size={0.42} {...p} />;
export const Magru: React.FC<Who> = (p) => <Character id="magru" x={MX} y={MY} size={MS} face="left" {...p} />;
const Bobo: React.FC<Who> = (p) => <Character id="bobo" x={500} y={GY} size={0.7} {...p} />;
const Pip: React.FC<Who> = (p) => <Character id="pip" x={250} y={GY} size={0.6} {...p} />;
/** Magru's mouth in the standing shot (where berries land). */
const mouthOf = (x = MX, y = MY, s = MS): P => [x, y - 702 * s + 10 * s + 146 * 2.6 * s];

/* ============================== scenes ============================== */
// 0  Bobo: "Little explorers, when something goes wrong, can YOU stay calm and think?"  (the big moment at once: Bandu on Magru's back, mid-river)
const S0 = () => { const { at, sec, frame } = useLine(); return <>
  <MidRiver treeS={0.32} islandS={0.5} />
  <SwimCroc x={1180} y={700} s={0.9} grin={0.8} rider={{ mood: frame >= at("calm") ? "thinking" : "worried", pose: "hold", look: [-0.6, -0.2] }} speed={1} />
  <svg width={W} height={H} style={FULL}><path d="M-50 700 Q260 650 520 700 Q620 760 640 1080 H-50 Z" fill="#4c9a48" /></svg>
  <Bobo x={300} y={760} size={0.66} mood="excited" pose="point" look={[1, -0.2]} at={sec(0.05)} />
  <T x={980} y={110} size={74} bg="#7c3aed" rotate={-2} at={sec(0.05)}>When something goes wrong...</T>
  <Pop at={at("calm")}><T x={1100} y={250} size={92} bg="#db2777" rotate={3}>Stay CALM and THINK?</T></Pop>
  {frame >= at("think") && <Waves x={1150} y={440} color="#fde047" size={220} />}
</>; };

// 1  greeting
const S1 = () => { const { at, sec, frame } = useLine(); return <>
  <Bank island />
  <Front />
  <TitleSign x={1350} y={300} at={sec(0.05)} />
  <Bobo x={560} size={0.82} mood="excited" pose={frame >= at("ready") ? "cheer" : "wave"} look={[0.3, 0.2]} at={sec(0.05)} jump={at("begin")} />
  <T x={1350} y={640} size={66} bg="#2563eb" rotate={2} at={at("explorers")}>Hello, little explorers!</T>
  <Sparkles x={560} y={300} at={at("begin")} spread={300} count={10} color="#fef08a" />
</>; };

// 2  "Today's story is a Panchatantra tale, a very old story from India."
const S2 = () => { const { at, frame } = useLine(); const o = ease(frame, at("panchatantra"), 30); return <>
  <Bank />
  <Bobo x={560} size={0.8} mood="excited" pose="point" look={[1, -0.3]} />
  <Pop at={at("story")}><StoryBook x={1300} y={430} open={o} /></Pop>
  {o > 0.5 && <Sparkles x={1300} y={400} spread={320} color="#fde68a" />}
  <Pop at={at("panchatantra")}><T x={1300} y={140} size={96} bg="#b45309" rotate={-3}>Panchatantra</T></Pop>
  <Pop at={at("india")}><T x={1300} y={720} size={70} color="#fde047" stroke rotate={2}>A very old story from India</T></Pop>
</>; };

// 3  "It's about a clever monkey and a crocodile with a very big smile!"
const S3 = () => { const { at, frame } = useLine(); return <>
  <Bank />
  <Bandu at={at("monkey")} mood="happy" pose="wave" look={[1, 0]} />
  <Magru at={at("crocodile")} mood={frame >= at("smile") ? "excited" : "happy"} look={[-0.6, -0.3]} />
  <Front />
  <Bobo x={200} size={0.62} mood="excited" pose="open" look={[1, -0.4]} />
  <Pop at={at("clever")}><T x={BX + 40} y={130} size={84} bg="#b45309" rotate={-3}>Clever monkey!</T></Pop>
  <Pop at={at("smile")}><T x={MX + 120} y={300} size={90} color="#4ade80" stroke rotate={3}>BIG smile!</T></Pop>
</>; };

// 4  "By a sparkly river, there stood a tall jamun tree."
const S4 = () => { const { at, dur } = useLine(); return <>
  <Focus x={900} y={560} to={1.08} dur={dur}><Bank /><Front /></Focus>
  <Pop at={at("sparkly")}><T x={1360} y={420} size={86} bg="#0284c7" rotate={2}>A sparkly river</T></Pop>
  <Pop at={at("jamun")}><T x={900} y={160} size={86} bg="#15803d" rotate={-3}>A tall jamun tree</T></Pop>
</>; };

// 5  "Its branches were full of sweet, purple jamun berries."
const S5 = () => { const { at, frame } = useLine(); const pp = 1 + 0.08 * Math.sin(frame / 6) * (frame >= at("purple") ? 1 : 0); return <>
  <Focus x={380} y={180} to={1.9} tx={760} ty={420}><Bank /></Focus>
  <div style={{ position: "absolute", left: 1480 - 180, top: 430 - 180, width: 360, height: 360, transform: `scale(${pp})` }}>
    <svg width={360} height={360} style={{ overflow: "visible" }}><Bunch x={180} y={170} r={42} n={7} /></svg>
  </div>
  <Pop at={at("sweet")}><T x={1480} y={120} size={92} bg="#7c3aed" rotate={3}>Sweet</T></Pop>
  <Pop at={at("purple")}><T x={1320} y={720} size={84} bg="#6d28d9" rotate={-2}>Purple jamun berries!</T></Pop>
</>; };

// 6  "High in the tree lived Bandu, a little monkey with a long, curly tail."
const S6 = () => { const { at } = useLine(); return <>
  <Focus x={BX} y={BY - 120} to={1.7} tx={760} ty={560}><Bank /><Bandu at={at("bandu")} mood="happy" pose="wave" look={[0.4, 0.2]} /></Focus>
  <Pop at={at("bandu")}><T x={1420} y={200} size={120} color="#fdba74" stroke rotate={3}>Bandu!</T></Pop>
  <Pop at={at("monkey")}><T x={1420} y={380} size={76} bg="#b45309" rotate={-2}>A little monkey</T></Pop>
  <Pop at={at("tail")}><T x={1420} y={520} size={76} bg="#7c3aed" rotate={2}>Long, curly tail</T></Pop>
</>; };

// 7  Bandu: "Good morning, river! Good morning, berries!"
const S7 = () => { const { at } = useLine(); return <>
  <Bank />
  <Front />
  <Bandu mood="excited" pose={"wave"} look={[1, 0]} jump={at("river")} />
  <Pop at={at("river")}><T x={1300} y={420} size={86} bg="#0284c7" rotate={2}>Good morning, river!</T></Pop>
  <Pop at={at("berries")}><T x={900} y={110} size={86} bg="#7c3aed" rotate={-2}>Good morning, berries!</T></Pop>
  <Sparkles x={1300} y={620} at={at("river")} spread={300} color="white" />
</>; };

// 8  "Bandu loved to swing from branch to branch. Wheee!"
const S8 = () => { const { at, frame } = useLine(); const tt = clamp01((frame - at("swing")) / 70); const a = Math.sin(tt * Math.PI); const [x1, y1] = branchAt(TX, 1, 0.4), x2 = TX - 210, y2 = GY - 498;
  const x = frame < at("swing") ? x1 : mix(x1, x2, tt), y = frame < at("swing") ? y1 : mix(y1, y2, tt) + a * 120; return <>
  <Focus x={360} y={360} to={1.35} tx={760} ty={520}><Bank />
    <Character id="bandu" x={x} y={y} size={0.42} mood="excited" pose={frame >= at("swing") && tt < 1 ? "cheer" : "idle"} face={frame >= at("swing") ? "left" : "right"} look={[-0.4, -0.2]} /></Focus>
  <Pop at={at("swing")}><T x={1380} y={240} size={84} bg="#db2777" rotate={3}>Swing, swing!</T></Pop>
  <Pop at={at("wheee")}><Shake at={at("wheee")}><T x={1380} y={460} size={130} color="#fde047" stroke rotate={-4}>Wheee!</T></Shake></Pop>
</>; };

// 9  "One sunny morning, a big green crocodile swam up to the tree."
const S9 = () => { const { at, frame, dur } = useLine(); const x = mix(2200, 1300, ease(frame, at("crocodile") - 20, dur - at("crocodile"))); return <>
  <Bank />
  <Bandu mood="surprised" look={[1, 0.4]} />
  <SwimCroc x={x} y={700} s={0.62} dir={-1} speed={1} look={1} />
  <Pop at={at("sunny")}><T x={1260} y={140} size={80} bg="#f59e0b" rotate={-2}>One sunny morning...</T></Pop>
  <Pop at={at("crocodile")}><T x={1300} y={300} size={88} bg="#15803d" rotate={3}>A big green crocodile!</T></Pop>
</>; };

// 10  "His name was Magru, and he had the biggest smile on the river."
const S10 = () => { const { at } = useLine(); return <>
  <Focus x={MX} y={560} to={1.5} tx={960} ty={560}><Bank tree={false} /><Magru x={MX} mood={"excited"} look={[-0.2, 0]} face="right" /><Front /></Focus>
  <Pop at={at("magru")}><T x={480} y={200} size={124} color="#4ade80" stroke rotate={-3}>Magru!</T></Pop>
  <Pop at={at("smile")}><T x={1500} y={160} size={86} bg="#16a34a" rotate={3}>The biggest smile!</T></Pop>
  <Sparkles x={MX} y={520} at={at("biggest")} spread={240} color="#fef08a" />
</>; };

/** The standard two-shot: Bandu on his branch, Magru in the river looking up. */
const Two: React.FC<{ b?: Who; m?: Who; t?: Tm; children?: React.ReactNode; front?: React.ReactNode }> = ({ b = {}, m = {}, t = "day", children, front }) => <>
  <Bank t={t} />
  <Bandu look={[1, 0.6]} {...b} />
  <Magru look={[-0.8, -0.8]} {...m} />
  {children}
  <Front t={t} />
  {front}
</>;

// 11  Magru: "Hello up there! Those berries smell delicious!"
const S11 = () => { const { at, frame } = useLine(); return <>
  <Two b={{ mood: frame >= at("hello") ? "surprised" : "happy" }} m={{ mood: "excited", pose: "wave" }} />
  <Pop at={at("hello")}><T x={MX} y={180} size={84} bg="#16a34a" rotate={3}>Hello up there!</T></Pop>
  <Pop at={at("delicious")}><T x={MX + 60} y={330} size={80} color="#c4b5fd" stroke rotate={-2}>Delicious!</T></Pop>
  {frame >= at("smell") && [0, 1, 2].map((k) => <div key={k} style={{ position: "absolute", left: BX + 120 + k * 150, top: 420 + Math.sin(frame / 10 + k) * 20, fontSize: 70, color: "#a78bfa", fontWeight: 900, fontFamily: "Rubik", opacity: 0.8 }}>~</div>)}
</>; };

// 12  Bandu: "Would you like some? Catch!"
const S12 = () => { const { at } = useLine(); const a: P = [BX + 60, BY - 160]; return <>
  <Two b={{ mood: "happy", pose: "wave", holding: "none" }} m={{ mood: "excited", look: [-0.8, -0.9] }} />
  <FlyBerry a={a} b={[MX - 300, 300]} at={at("catch")} dur={40} lift={120} />
  <SVG><Berry x={a[0]} y={a[1]} r={20} /></SVG>
  <Pop at={at("like")}><T x={1320} y={170} size={84} bg="#7c3aed" rotate={-2}>Would you like some?</T></Pop>
  <Pop at={at("catch")}><T x={1100} y={340} size={110} color="#fde047" stroke rotate={3}>Catch!</T></Pop>
</>; };

// 13  "Plop! A berry landed right in Magru's mouth."
const S13 = () => { const { at, frame } = useLine(); const mo = mouthOf(); const land = at("landed") + 10; return <>
  <Focus x={MX} y={560} to={1.5} tx={1100} ty={560}><Bank tree={false} />
    <Magru mood={frame >= land ? "excited" : "surprised"} look={[-0.3, -1]} />
    <FlyBerry a={[MX - 600, 120]} b={mo} at={0} dur={land} lift={60} r={16} />
    <Front /></Focus>
  <Pop at={at("plop")}><Shake at={at("plop")}><T x={500} y={250} size={140} color="#c4b5fd" stroke rotate={-4}>PLOP!</T></Shake></Pop>
  <Pop at={at("mouth")}><T x={1600} y={200} size={80} bg="#16a34a" rotate={3}>Right in!</T></Pop>
</>; };

// 14  Magru: "Mmm! That's the sweetest berry I've ever tasted!"
const S14 = () => { const { at } = useLine(); return <>
  <Focus x={MX} y={560} to={1.4} tx={1100} ty={560}><Bank tree={false} /><Magru mood="excited" pose="cheer" look={[-0.4, -0.3]} /><Front /></Focus>
  <Pop at={at("mmm")}><T x={480} y={220} size={130} color="#fda4af" stroke rotate={-4}>Mmm!</T></Pop>
  <Pop at={at("sweetest")}><T x={520} y={440} size={96} bg="#7c3aed" rotate={2}>The sweetest!</T></Pop>
  <Hearts x={1100} y={330} at={at("sweetest")} count={5} />
</>; };

// 15  "Bandu threw down more berries. One, two, three, ten!"
const S15 = () => { const { at, frame } = useLine(); const mo = mouthOf(); const a: P = [BX + 60, BY - 160];
  const starts = [at("one"), at("two"), at("three"), at("ten"), at("ten") + 8, at("ten") + 16]; return <>
  <Two b={{ mood: "excited", pose: frame % 30 < 15 ? "wave" : "cheer" }} m={{ mood: "excited", look: [-0.8, -0.9], pose: "open" }}>
    {starts.map((s0, i) => <FlyBerry key={i} a={a} b={[mo[0] + (i % 2 ? 30 : -30), mo[1]]} at={s0 - 10} dur={26} lift={140} />)}
  </Two>
  {frame >= at("one") && <Counter x={1500} y={220} from={1} to={frame >= at("ten") ? 10 : frame >= at("three") ? 3 : frame >= at("two") ? 2 : 1} dur={4} size={170} color="#7c3aed" />}
  <Pop at={at("more")}><T x={900} y={110} size={80} bg="#7c3aed" rotate={-2}>More berries!</T></Pop>
</>; };

// 16  "From that day on, Magru came to the tree every morning."
const S16 = () => { const { at, frame, dur } = useLine(); const k = Math.min(2, Math.floor(clamp01((frame - at("every")) / Math.max(1, dur - at("every"))) * 3)); return <>
  <Bank />
  <Bandu mood="happy" pose="wave" look={[1, 0.6]} />
  <SwimCroc x={mix(1900, 1320, ease(frame, 0, 40))} y={700} s={0.6} dir={-1} look={-1} />
  <Front />
  <Pop at={at("day")}><T x={1300} y={140} size={80} bg="#f59e0b" rotate={-2}>From that day on...</T></Pop>
  {frame >= at("every") && [0, 1, 2].map((i) => i <= k ? <Pop key={i} at={at("every") + i * 20}><Icon name="sun" x={1060 + i * 190} y={330} size={130} color="yellow" /></Pop> : null)}
  <Pop at={at("morning")}><T x={1250} y={480} size={84} color="#fde047" stroke rotate={2}>Every morning!</T></Pop>
</>; };

// 17  "Bandu shared his berries, and Magru told funny river stories."
const S17 = () => { const { at, frame } = useLine(); return <>
  <Two b={{ mood: frame >= at("stories") ? "excited" : "happy", pose: "hold" }} m={{ mood: "excited", pose: frame >= at("magru") ? "open" : "idle", talk: frame >= at("told") }}>
    <FlyBerry a={[BX + 60, BY - 160]} b={mouthOf()} at={at("shared")} dur={26} />
  </Two>
  <Pop at={at("shared")}><T x={980} y={120} size={80} bg="#7c3aed" rotate={-2}>Bandu shared!</T></Pop>
  <Pop at={at("stories")}><T x={1500} y={260} size={80} bg="#16a34a" rotate={3}>Funny river stories!</T></Pop>
</>; };

// 18  Magru: "Once, a little fish tickled my nose. Ah... ah... ah-choo!"
const S18 = () => { const { at, frame } = useLine(); const ch = at("ah-choo"); return <>
  <Focus x={MX} y={560} to={1.4} tx={1100} ty={560}><Bank tree={false} />
    <Shake at={ch} amount={20}><Magru mood={frame >= ch ? "surprised" : frame >= at("tickled") ? "thinking" : "happy"} look={[-0.3, 0.6]} /></Shake>
    <Front /></Focus>
  {frame >= at("fish") && frame < ch && <SVG><g transform={`translate(${1060 + Math.sin(frame / 4) * 14} ${560}) scale(1.2)`}><ellipse cx={0} cy={0} rx={34} ry={18} fill="#fb923c" stroke="#9a3412" strokeWidth={4} /><path d="M30 0 L56 -18 L56 18 Z" fill="#fb923c" stroke="#9a3412" strokeWidth={4} /><circle cx={-16} cy={-4} r={4} fill="#1e293b" /></g></SVG>}
  <Pop at={at("tickled")}><T x={460} y={220} size={80} bg="#f97316" rotate={-2}>Tickle, tickle!</T></Pop>
  <Pop at={ch}><Shake at={ch}><T x={480} y={440} size={130} color="#fde047" stroke rotate={-4}>AH-CHOO!</T></Shake></Pop>
  {frame >= ch && <Sparkles x={1100} y={600} at={ch} spread={260} color="#bae6fd" count={12} />}
</>; };

// 19  Bandu: "Ha ha! Tell me another one!"
const S19 = () => { const { at } = useLine(); return <>
  <Focus x={BX} y={BY - 120} to={1.6} tx={760} ty={560}><Bank /><Bandu mood="excited" pose="cheer" look={[0.6, 0.3]} jump={at("ha", 2)} /></Focus>
  <Pop at={at("ha")}><Shake at={at("ha")}><T x={1400} y={240} size={130} color="#fdba74" stroke rotate={3}>Ha ha!</T></Shake></Pop>
  <Pop at={at("another")}><T x={1400} y={460} size={80} bg="#7c3aed" rotate={-2}>Tell me another one!</T></Pop>
</>; };

// 20  "They laughed and laughed, and soon they were the best of friends."
const S20 = () => { const { at, frame } = useLine(); return <>
  <Two b={{ mood: "excited", pose: "cheer", jump: at("laughed", 2) }} m={{ mood: "excited", pose: "cheer", jump: at("laughed") }} />
  <Pop at={at("laughed")}><T x={1000} y={140} size={84} color="#fde047" stroke rotate={-3}>Ha ha ha!</T></Pop>
  <Pop at={at("friends")}><T x={1450} y={300} size={96} bg="#db2777" rotate={3}>Best friends!</T></Pop>
  {frame >= at("friends") && <Hearts x={950} y={400} at={at("friends")} count={7} />}
</>; };

// 21  "But Magru had a greedy little wish."
const S21 = () => { const { at } = useLine(); return <>
  <Focus x={MX} y={560} to={1.4} tx={1100} ty={560}><Bank tree={false} /><Magru mood="thinking" pose="think" look={[-0.4, -0.6]} /><Front /></Focus>
  <Thought x={480} y={340} w={560} h={380} at={at("wish")} tail={[860, 520]}>
    <div style={{ ...FULL, background: "#fef3c7" }} />
    <svg width={560} height={380} style={{ position: "absolute", left: 0, top: 0 }}><Bunch x={280} y={200} r={34} n={14} /></svg>
  </Thought>
  <Pop at={at("greedy")}><T x={1500} y={140} size={92} bg="#f59e0b" rotate={3}>A greedy wish...</T></Pop>
</>; };

// 22  Magru: "I can't climb trees. I always have to wait for Bandu."
const S22 = () => { const { at, frame } = useLine(); return <>
  <Two b={{ mood: "happy", look: [1, 0.6] }} m={{ mood: frame >= at("wait") ? "sad" : "worried", look: [-0.8, -0.9] }} />
  <Pop at={at("climb")}><Mark kind="cross" x={600} y={560} size={200} /></Pop>
  <Pop at={at("climb")}><T x={1380} y={160} size={92} bg="#dc2626" rotate={3}>Can't climb!</T></Pop>
  <Pop at={at("wait")}><T x={1450} y={330} size={80} bg="#64748b" rotate={-2}>Always wait...</T></Pop>
  {frame >= at("wait") && <Icon name="clock" x={1700} y={520} size={150} color="#f59e0b" />}
</>; };

// 23  Magru: "If Bandu lived on my island, he could pick berries just for me!"
const S23 = () => { const { at } = useLine(); return <>
  <Focus x={MX} y={560} to={1.35} tx={1150} ty={560}><Bank tree={false} /><Magru mood="excited" pose="think" look={[-0.4, -0.6]} /><Front /></Focus>
  <Thought x={540} y={360} w={760} h={480} at={at("island")} tail={[880, 560]}>
    <div style={{ ...FULL, background: SKY.day }} />
    <div style={{ position: "absolute", left: 0, top: 330, width: 760, height: 200, background: "#38bdf8" }} />
    <Island x={380} y={340} s={0.9} />
    <Character id="bandu" x={260} y={330} size={0.3} mood="worried" pose="hold" look={[1, 0]} />
    <svg width={760} height={480} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><Bunch x={470} y={300} r={20} n={14} /></svg>
  </Thought>
  <Pop at={at("pick")}><T x={1450} y={130} size={84} bg="#f59e0b" rotate={3}>Just for me!</T></Pop>
</>; };

// 24  "So Magru made a sneaky plan."
const S24 = () => { const { at, frame } = useLine(); return <>
  <Focus x={MX} y={560} to={1.5} tx={1050} ty={560}><Bank tree={false} /><Magru mood="thinking" pose="think" look={[0.6, -0.3]} face="right" /><Front /></Focus>
  {frame >= at("sneaky") && <Pop at={at("sneaky")}><Icon name="bulb" x={1300} y={170} size={180} color="yellow" /></Pop>}
  <Pop at={at("plan")}><T x={500} y={260} size={110} bg="#f59e0b" rotate={-3}>A sneaky plan!</T></Pop>
</>; };

// 25  Magru: "Bandu, my friend! Come and visit my island today!"
const S25 = () => { const { at } = useLine(); return <>
  <Bank island />
  <Bandu mood="happy" look={[1, 0.6]} />
  <Magru mood="excited" pose="wave" look={[-0.8, -0.9]} />
  <Front />
  <Pop at={at("friend")}><T x={MX} y={170} size={84} bg="#16a34a" rotate={3}>Bandu, my friend!</T></Pop>
  <Pop at={at("island")}><T x={1600} y={360} size={76} bg="#0284c7" rotate={-2}>My island!</T></Pop>
</>; };

// 26  Magru: "There's a big party, with music and games!"
const S26 = () => { const { at, frame } = useLine(); return <>
  <Two b={{ mood: frame >= at("party") ? "excited" : "happy" }} m={{ mood: "excited", pose: "open" }} />
  <Thought x={1120} y={290} w={620} h={400} at={at("party")} tail={[MX - 40, 560]}>
    <div style={{ ...FULL, background: SKY.day }} />
    <div style={{ position: "absolute", left: 0, top: 290, width: 620, height: 200, background: "#38bdf8" }} />
    <Island x={310} y={300} s={0.85} party={1} />
    {frame >= at("music") && <Notes x={150} y={260} n={4} />}
  </Thought>
  <Pop at={at("party")}><T x={1120} y={600} size={90} color="#f9a8d4" stroke rotate={3}>A big party!</T></Pop>
</>; };

// 27  Bandu: "A party? But I can't swim!"
const S27 = () => { const { at, frame } = useLine(); return <>
  <Focus x={BX} y={BY - 120} to={1.6} tx={760} ty={560}><Bank /><Bandu mood={frame >= at("swim") ? "worried" : "excited"} pose={frame >= at("swim") ? "shrug" : "cheer"} look={[0.6, 0.6]} /></Focus>
  <Pop at={at("party")}><T x={1400} y={220} size={100} color="#f9a8d4" stroke rotate={3}>A party?</T></Pop>
  <Pop at={at("swim")}><T x={1400} y={430} size={92} bg="#0284c7" rotate={-2}>I can't swim!</T></Pop>
</>; };

// 28  Magru: "No problem. Just sit on my back and hold on tight!"
const S28 = () => { const { at, frame } = useLine(); return <>
  <Bank />
  <Bandu mood="worried" look={[1, 0.8]} />
  <SwimCroc x={1250} y={720} s={0.66} dir={-1} open={frame >= at("problem") && frame % 14 < 7 ? 0.6 : 0} look={-1} />
  <Front wl={780} />
  <Pop at={at("back")}><T x={1300} y={300} size={88} bg="#16a34a" rotate={3}>Sit on my back!</T></Pop>
  <Pop at={at("tight")}><T x={1300} y={160} size={80} color="#fde047" stroke rotate={-2}>Hold on tight!</T></Pop>
  {frame >= at("back") && <Waves x={1250} y={640} color="#fde047" size={180} />}
</>; };

// 29  "Bandu climbed down and sat on Magru's bumpy back."
const S29 = () => { const { at, frame } = useLine(); const d = ease(frame, at("climbed"), 50), s2 = ease(frame, at("sat") - 10, 26);
  const cx = 1250, cy = 720, s = 0.66;
  const x = s2 > 0 ? mix(TX + 90, cx + 30 * s, s2) : TX + 90, y = s2 > 0 ? mix(GY, cy - 98 * s, s2) - Math.sin(s2 * Math.PI) * 120 : mix(BY, GY, d); return <>
  <Bank />
  <SwimCroc x={cx} y={cy} s={s} dir={-1} look={-1} />
  <Character id="bandu" x={frame < at("climbed") ? BX : x} y={frame < at("climbed") ? BY : y} size={0.42 * mix(1, 0.86, s2)} mood="worried" pose={s2 > 0 && s2 < 1 ? "cheer" : "hold"} face="right" look={[1, 0.4]} />
  <Front wl={780} />
  <Pop at={at("climbed")}><T x={1000} y={140} size={80} bg="#b45309" rotate={-2}>Climb down...</T></Pop>
  <Pop at={at("bumpy")}><T x={1350} y={330} size={88} color="#4ade80" stroke rotate={3}>Bumpy back!</T></Pop>
</>; };

// 30  "Swish, swish! Off they went, across the river."
const S30 = () => { const { at, frame, dur } = useLine(); const x = mix(800, 1100, ease(frame, 0, dur)); return <>
  <MidRiver treeS={0.55} treeX={260} islandS={0.4} flow={2} />
  <SwimCroc x={x} y={730} s={1.0} speed={1} rider={{ mood: "excited", pose: "hold", look: [1, 0] }} look={1} />
  <Pop at={at("swish")}><Shake at={at("swish")}><T x={1300} y={160} size={110} color="#bae6fd" stroke rotate={-3}>Swish, swish!</T></Shake></Pop>
  <Pop at={at("across")}><T x={1400} y={320} size={80} bg="#0284c7" rotate={2}>Across the river!</T></Pop>
</>; };

// 31  Bandu: "Wow! The water is so sparkly! I can see little fish!"
const S31 = () => { const { at, frame } = useLine(); return <>
  <MidRiver treeS={0.45} islandS={0.45} />
  <SwimCroc x={900} y={740} s={1.05} speed={1} rider={{ mood: "excited", pose: "point", look: [1, 0.6] }} />
  {frame >= at("fish") && <><Fish x={1400} y={760} per={64} /><Fish x={1560} y={720} per={64} off={30} c="#facc15" s={0.8} /></>}
  <Pop at={at("sparkly")}><T x={500} y={180} size={92} color="#bae6fd" stroke rotate={-3}>So sparkly!</T></Pop>
  <Pop at={at("fish")}><T x={1500} y={260} size={80} bg="#f97316" rotate={3}>Little fish!</T></Pop>
  {frame >= at("sparkly") && <Sparkles x={960} y={850} at={at("sparkly")} spread={500} color="white" count={10} />}
</>; };

// 32  "The jamun tree got smaller and smaller behind them."
const S32 = () => { const { at, frame, dur } = useLine(); const k = ease(frame, at("smaller") - 10, dur - at("smaller")); return <>
  <MidRiver treeS={mix(0.5, 0.18, k)} treeX={mix(300, 220, k)} islandS={0.45} />
  <SwimCroc x={1100} y={740} s={1.0} speed={1} rider={{ mood: "happy", pose: "hold", look: [-1, -0.2] }} />
  <Pop at={at("smaller")}><T x={500} y={140} size={84} bg="#15803d" rotate={-2}>Smaller...</T></Pop>
  <Pop at={at("smaller", 2)}><T x={560} y={270} size={64} bg="#15803d" rotate={2}>and smaller...</T></Pop>
</>; };

// 33  "Soon, they were right in the middle of the river."
const S33 = () => { const { at } = useLine(); return <>
  <MidRiver treeS={0.16} treeX={200} islandS={0.35} />
  <SwimCroc x={900} y={740} s={1.0} rider={{ mood: "happy", pose: "hold", look: [0, -0.2] }} />
  <Pop at={at("middle")}><T x={960} y={150} size={96} bg="#0369a1" rotate={-2}>The middle of the river!</T></Pop>
  <Pop at={at("middle")}><Waves x={960} y={720} color="white" size={420} /></Pop>
</>; };

// 34  Bandu: "Magru, where's the party? I can't hear any music."
const S34 = () => { const { at, frame } = useLine(); return <>
  <MidRiver treeS={0.16} treeX={200} islandS={0.4} />
  <SwimCroc x={880} y={745} s={1.05} rider={{ mood: "thinking", pose: "shrug", look: [1, -0.3] }} look={-0.6} />
  <Pop at={at("party")}><T x={1300} y={170} size={92} color="#f9a8d4" stroke rotate={3}>Where's the party?</T></Pop>
  {frame >= at("music") && <><Icon name="speaker" x={1500} y={360} size={130} color="#7c3aed" /><Mark kind="cross" x={1500} y={360} size={150} at={at("music") + 4} /></>}
</>; };

// 35  "Magru grinned his biggest, greediest grin."
const S35 = () => { const { at, frame } = useLine(); const g = ease(frame, at("grinned"), 30); return <>
  <Focus x={1180} y={600} to={1.55} tx={960} ty={560}><MidRiver treeS={0.16} treeX={200} islandS={0.4} />
    <SwimCroc x={880} y={745} s={1.05} grin={g} look={-0.4} rider={{ mood: "neutral", pose: "hold", look: [1, 0.3] }} /></Focus>
  <Pop at={at("biggest")}><T x={1300} y={150} size={92} bg="#f59e0b" rotate={3}>A greedy grin!</T></Pop>
</>; };

// 36  Magru: "There's no party, Bandu. That was a trick!"
const S36 = () => { const { at, frame } = useLine(); const talk = frame % 14 < 7 ? 0.55 : 0.1; return <>
  <MidRiver treeS={0.16} treeX={200} islandS={0.4} />
  <SwimCroc x={880} y={745} s={1.05} grin={0.8} open={talk} look={-0.4} rider={{ mood: frame >= at("trick") ? "surprised" : "worried", pose: "hold", look: [1, 0.3] }} />
  {frame < at("trick") + 6 && <Island x={1650} y={480} s={0.6} party={1 - ease(frame, at("no"), 20)} />}
  <Pop at={at("party")}><T x={1450} y={160} size={84} bg="#64748b" rotate={-2}>No party...</T></Pop>
  <Pop at={at("trick")}><Shake at={at("trick")}><T x={1450} y={320} size={110} color="#fde047" stroke rotate={3}>A TRICK!</T></Shake></Pop>
</>; };

// 37  Magru: "You'll live on my island and pick berries for me. Every single day!"
const S37 = () => { const { at, frame } = useLine(); const talk = frame % 14 < 7 ? 0.5 : 0.1; return <>
  <MidRiver treeS={0.16} treeX={200} islandS={0.4} />
  <SwimCroc x={720} y={750} s={1.0} grin={0.7} open={talk} look={0.6} rider={{ mood: "worried", pose: "hold", look: [1, 0.3] }} />
  <Thought x={1420} y={330} w={680} h={440} at={at("island")} tail={[1080, 620]}>
    <div style={{ ...FULL, background: SKY.day }} />
    <div style={{ position: "absolute", left: 0, top: 300, width: 680, height: 200, background: "#38bdf8" }} />
    <Island x={340} y={310} s={0.85} />
    <Character id="bandu" x={230} y={300} size={0.28} mood="sad" pose="hold" look={[1, 0]} />
    <svg width={680} height={440} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><Bunch x={430} y={270} r={18} n={Math.min(18, 4 + Math.floor((frame - at("island")) / 6))} /></svg>
  </Thought>
  <Pop at={at("every")}><T x={1420} y={650} size={80} bg="#f59e0b" rotate={-2}>Every single day!</T></Pop>
</>; };

// 38  "Bandu's tummy did a flip. He felt scared."
const S38 = () => { const { at, frame } = useLine(); return <>
  <Focus x={900} y={560} to={1.7} tx={960} ty={600}><MidRiver treeS={0.16} treeX={200} islandS={0.4} />
    <SwimCroc x={880} y={745} s={1.05} grin={0.5} look={-0.4} rider={{ mood: "worried", pose: "cover", look: [0, 0.3] }} /></Focus>
  <Pop at={at("flip")}><Shake at={at("flip")}><T x={1440} y={260} size={110} color="#fde047" stroke rotate={3}>Flip!</T></Shake></Pop>
  <Pop at={at("scared")}><T x={500} y={220} size={92} bg="#6366f1" rotate={-2}>He felt scared.</T></Pop>
  {frame >= at("flip") && <SVG><path transform={`translate(1000 ${660}) rotate(${frame * 6})`} d="M0 -40 A40 40 0 1 1 -28 28" stroke="#fde047" strokeWidth={10} fill="none" strokeLinecap="round" /></SVG>}
</>; };

// 39  Bandu: "But my home is in the jamun tree!"
const S39 = () => { const { at } = useLine(); return <>
  <MidRiver treeS={0.2} treeX={240} islandS={0.4} />
  <SwimCroc x={1000} y={740} s={1.0} grin={0.4} look={0.4} rider={{ mood: "sad", pose: "point", face: "left", look: [-1, -0.2] }} />
  <Pop at={at("home")}><T x={600} y={200} size={92} bg="#15803d" rotate={-2}>My home!</T></Pop>
  <Pop at={at("tree")}><Waves x={240} y={350} color="#fde047" size={160} /></Pop>
</>; };

// 40  "There was water all around. Bandu wanted to cry."
const S40 = () => { const { at, frame, dur } = useLine(); return <>
  <Focus x={960} y={620} to={1.08} at={0} dur={dur}><MidRiver treeS={0.14} treeX={200} islandS={0.32} /></Focus>
  <SwimCroc x={960} y={760} s={0.85} look={0} rider={{ mood: "sad", pose: "hold", look: [0, 0.4] }} />
  <Pop at={at("water")}><T x={960} y={160} size={92} bg="#0369a1" rotate={-2}>Water all around</T></Pop>
  {frame >= at("cry") && <SVG><path transform={`translate(${948} ${560 + ((frame - at("cry")) % 40) * 1.5})`} d="M0 -14 Q10 0 0 10 Q-10 0 0 -14 Z" fill="#7dd3fc" stroke="#0284c7" strokeWidth={2} /></SVG>}
</>; };

// 41  "But then, he remembered what his friend Bobo always said."
const S41 = () => { const { at, frame } = useLine(); return <>
  <MidRiver treeS={0.16} treeX={200} islandS={0.4} />
  <SwimCroc x={720} y={750} s={1.0} look={0.4} rider={{ mood: frame >= at("remembered") ? "thinking" : "sad", pose: "think", look: [1, -0.6] }} />
  <Thought x={1400} y={330} w={560} h={420} at={at("bobo")} tail={[900, 520]}>
    <div style={{ ...FULL, background: "linear-gradient(180deg,#e0f2fe,#fef9c3)" }} />
    <Character id="bobo" x={280} y={400} size={0.5} mood="happy" pose="wave" look={[0, 0]} />
  </Thought>
  <Pop at={at("remembered")}><T x={600} y={150} size={80} bg="#7c3aed" rotate={-2}>He remembered...</T></Pop>
</>; };

// 42  Bobo (memory): "When you feel scared, take a big breath, and think!"
const S42 = () => { const { at, frame } = useLine(); const p = frame >= at("breath") ? 0.5 + 0.5 * Math.sin((frame - at("breath")) / 14) : 0; return <>
  <div style={{ ...FULL, background: "linear-gradient(180deg,#c7d2fe 0%,#e0f2fe 55%,#fef9c3 100%)" }} />
  {Array.from({ length: 10 }, (_, i) => <div key={i} style={{ position: "absolute", left: rnd(i + 2) * W, top: rnd(i + 30) * 700, width: 120, height: 120, borderRadius: "50%", background: "white", opacity: 0.35 }} />)}
  {frame >= at("breath") && <BreathRing x={1350} y={430} p={p} r={190} />}
  <Character id="bobo" x={560} y={GY} size={0.85} mood="happy" pose={frame >= at("think") ? "think" : "open"} look={[0.5, -0.2]} />
  <Pop at={at("scared")}><T x={1350} y={130} size={80} bg="#6366f1" rotate={-2}>When you feel scared...</T></Pop>
  <Pop at={at("breath")}><T x={1350} y={430} size={92} color="#1e3a8a">Big breath</T></Pop>
  <Pop at={at("think")}><T x={1350} y={720} size={110} color="#fde047" stroke rotate={3}>and THINK!</T></Pop>
</>; };

// 43  "So Bandu took a big, slow breath. In... and out."
const S43 = () => { const { at, frame } = useLine(); const i0 = at("in"), o0 = at("out"); const p = frame < i0 ? 0.2 : frame < o0 ? ease(frame, i0, o0 - i0) : 1 - ease(frame, o0, 50); return <>
  <Focus x={900} y={560} to={1.6} tx={700} ty={600}><MidRiver treeS={0.16} treeX={200} islandS={0.4} />
    <SwimCroc x={880} y={745} s={1.05} look={-0.4} rider={{ mood: "neutral", pose: "hold", look: [0, -0.4] }} /></Focus>
  <BreathRing x={1450} y={420} p={p} r={220} label={frame >= o0 ? "Out..." : frame >= i0 ? "In..." : ""} />
  <Pop at={at("breath")}><T x={1450} y={110} size={80} bg="#2563eb" rotate={2}>A big, slow breath</T></Pop>
</>; };

// 44  "His heart slowed down, and his clever mind started working."
const S44 = () => { const { at, frame } = useLine(); const slow = frame >= at("slowed") ? 26 : 10; const beat = 1 + 0.12 * Math.max(0, Math.sin(frame / slow * Math.PI)); return <>
  <Focus x={900} y={560} to={1.6} tx={700} ty={600}><MidRiver treeS={0.16} treeX={200} islandS={0.4} />
    <SwimCroc x={880} y={745} s={1.05} look={-0.4} rider={{ mood: frame >= at("clever") ? "thinking" : "neutral", pose: "think", look: [0.6, -0.6] }} /></Focus>
  <div style={{ position: "absolute", left: 1250, top: 180, transform: `scale(${beat})`, transformOrigin: "100px 100px" }}><svg width={200} height={200}><path d="M100 170 C20 110 20 40 70 40 C90 40 100 60 100 70 C100 60 110 40 130 40 C180 40 180 110 100 170 Z" fill="#f43f5e" stroke="#9f1239" strokeWidth={6} /></svg></div>
  <Pop at={at("slowed")}><T x={1600} y={200} size={72} bg="#db2777" rotate={3}>Slow...</T></Pop>
  {frame >= at("clever") && <Pop at={at("clever")}><Icon name="bulb" x={1450} y={520} size={200} color="yellow" /></Pop>}
  {frame >= at("working") && <><Icon name="gear" x={1640} y={480} size={110} color="#64748b" rotate={frame * 3} /><Sparkles x={1450} y={520} at={at("working")} spread={200} /></>}
  <Pop at={at("clever")}><T x={1450} y={730} size={84} color="#fde047" stroke rotate={-2}>Clever mind!</T></Pop>
</>; };

/** Mid-river two-shot for the plan: Magru (left half, facing right) carrying Bandu. */
const Ride: React.FC<{ grin?: number; open?: number; b?: Who; look?: number; children?: React.ReactNode }> = ({ grin = 0.4, open = 0, b = {}, look = 0.5, children }) => <>
  <MidRiver treeS={0.16} treeX={200} islandS={0.4} />
  <SwimCroc x={800} y={750} s={1.05} grin={grin} open={open} look={look} rider={{ mood: "happy", pose: "hold", look: [1, 0.4], ...b }} />
  {children}
</>;

// 45  Bandu: "Oh, Magru! Why didn't you say so before?"
const S45 = () => { const { at } = useLine(); return <>
  <Ride grin={0.6} b={{ mood: "happy", pose: "open", look: [1, 0.6] }} />
  <Pop at={at("oh")}><T x={1400} y={170} size={100} color="#fdba74" stroke rotate={3}>Oh, Magru!</T></Pop>
  <Pop at={at("say")}><T x={1450} y={340} size={78} bg="#7c3aed" rotate={-2}>Why didn't you say so?</T></Pop>
</>; };

// 46  Bandu: "My very best berries are still back in my tree!"
const S46 = () => { const { at, frame } = useLine(); return <>
  <Ride grin={0.5} look={-0.3} b={{ mood: "excited", pose: "point", face: "left", look: [-1, -0.2] }} />
  <Pop at={at("best")}><T x={1400} y={170} size={92} bg="#7c3aed" rotate={3}>My very best berries!</T></Pop>
  <Pop at={at("tree")}><T x={520} y={160} size={84} bg="#15803d" rotate={-2}>Back in my tree!</T></Pop>
  {frame >= at("tree") && <Waves x={200} y={340} color="#fde047" size={140} />}
</>; };

// 47  Magru: "Your best berries?"
const S47 = () => { const { at } = useLine(); return <>
  <Focus x={1300} y={600} to={1.5} tx={1100} ty={560}><Ride grin={0.2} open={0.3} look={0.8} b={{ mood: "happy" }} /></Focus>
  <Pop at={at("best")}><T x={660} y={200} size={96} color="#4ade80" stroke rotate={-3}>Your best berries?</T></Pop>
  <Pop at={at("berries")}><T x={1500} y={160} size={140} color="#fde047" stroke rotate={4}>?</T></Pop>
</>; };

// 48  Bandu: "The golden ones! The sweetest berries in the whole wide world!"
const S48 = () => { const { at, frame } = useLine(); return <>
  <Ride grin={0.3} look={0.8} b={{ mood: "excited", pose: "open", look: [1, 0.4] }} />
  <Thought x={1420} y={330} w={560} h={400} at={at("golden")} tail={[1000, 560]}>
    <div style={{ ...FULL, background: "linear-gradient(180deg,#fef9c3,#fde68a)" }} />
    <svg width={560} height={400} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><Bunch x={280} y={200} r={40} n={8} gold /></svg>
  </Thought>
  {frame >= at("golden") && <Sparkles x={1420} y={330} at={at("golden")} spread={280} color="#fde047" count={12} />}
  <Pop at={at("golden")}><T x={1420} y={110} size={96} color="#fde047" stroke rotate={3}>Golden berries!</T></Pop>
  <Pop at={at("sweetest")}><T x={1420} y={650} size={76} bg="#f59e0b" rotate={-2}>The sweetest!</T></Pop>
</>; };

// 49  Bandu: "Let's go back and get them first!"
const S49 = () => { const { at } = useLine(); return <>
  <Ride grin={0.6} look={-0.4} b={{ mood: "excited", pose: "point", face: "left", look: [-1, -0.1] }} />
  <Pop at={at("back")}><T x={1350} y={190} size={100} bg="#16a34a" rotate={3}>Let's go back!</T></Pop>
  <Pop at={at("first")}><Icon name="cursor" x={420} y={430} size={150} color="#fde047" rotate={-90} /></Pop>
</>; };

// 50  "Magru licked his lips. Golden berries? Yes, please!"
const S50 = () => { const { at, frame } = useLine(); const lick = sayT(frame, at("licked"), at("licked") + 40); return <>
  <Focus x={1300} y={600} to={1.5} tx={1100} ty={560}><Ride grin={0.9} open={lick ? 0.5 : 0} look={0.9} b={{ mood: "happy" }} /></Focus>
  {lick && <SVG><ellipse cx={1610 + Math.sin(frame / 3) * 30} cy={640} rx={44} ry={16} fill="#fb7185" stroke="#9f1239" strokeWidth={4} /></SVG>}
  <Thought x={420} y={300} w={460} h={340} at={at("golden")} tail={[900, 440]}>
    <div style={{ ...FULL, background: "linear-gradient(180deg,#fef9c3,#fde68a)" }} />
    <svg width={460} height={340} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><Bunch x={230} y={170} r={34} n={7} gold /></svg>
  </Thought>
  <Pop at={at("yes")}><T x={420} y={600} size={96} color="#fde047" stroke rotate={-3}>Yes, please!</T></Pop>
</>; };

// 51  "He turned around and swam back, fast. Splash, splash, splash!"
const S51 = () => { const { at, frame, dur } = useLine(); const turned = frame >= at("turned") + 10; const x = turned ? mix(1100, 760, ease(frame, at("swam"), dur - at("swam"))) : 1100; return <>
  <MidRiver treeS={0.22} treeX={240} islandS={0.38} flow={-2} />
  <SwimCroc x={x} y={730} s={0.9} dir={turned ? -1 : 1} speed={turned ? 1 : 0} look={turned ? -1 : 0} rider={{ mood: "happy", pose: "hold", look: [turned ? -1 : 1, -0.1] }} />
  {frame >= at("splash") && [0, 1, 2].map((k) => <Pop key={k} at={at("splash", k + 1)}><SVG>{Array.from({ length: 7 }, (_, i) => <path key={i} transform={`translate(${x + 360 + k * 40 + i * 18} ${700 - Math.sin(i) * 40})`} d="M0 -16 Q11 0 0 10 Q-11 0 0 -16 Z" fill="#bae6fd" stroke="#0284c7" strokeWidth={2.5} />)}</SVG></Pop>)}
  <Pop at={at("fast")}><T x={1300} y={160} size={92} bg="#0284c7" rotate={2}>Back, fast!</T></Pop>
  <Pop at={at("splash")}><Shake at={at("splash")}><T x={1350} y={340} size={110} color="#bae6fd" stroke rotate={-3}>Splash!</T></Shake></Pop>
</>; };

// 52  "The jamun tree got bigger and bigger."
const S52 = () => { const { at, frame, dur } = useLine(); const k = ease(frame, 0, dur); return <>
  <MidRiver treeS={mix(0.25, 0.7, k)} treeX={mix(300, 420, k)} islandS={0} flow={-2} />
  <SwimCroc x={1250} y={740} s={0.8} dir={-1} speed={1} look={-1} rider={{ mood: "excited", pose: "hold", look: [-1, -0.2] }} />
  <Pop at={at("bigger")}><T x={1400} y={170} size={92} bg="#15803d" rotate={3}>Bigger...</T></Pop>
  <Pop at={at("bigger", 2)}><T x={1450} y={320} size={70} bg="#15803d" rotate={-2}>and bigger!</T></Pop>
</>; };

// 53  "As soon as they reached the bank, Bandu jumped. Hop!"
const S53 = () => { const { at, frame } = useLine(); const cx = 1250, cy = 720, s = 0.66; const j = ease(frame, at("jumped"), 30);
  const x = mix(cx + 30 * s, TX + 90, j), y = mix(cy - 98 * s, GY, j) - Math.sin(j * Math.PI) * 220; return <>
  <Bank />
  <SwimCroc x={cx} y={cy} s={s} dir={-1} look={-1} />
  <Character id="bandu" x={frame < at("jumped") ? cx + 30 * s : x} y={frame < at("jumped") ? cy - 98 * s : y} size={0.36} mood="excited" pose={j > 0 && j < 1 ? "cheer" : "hold"} face="left" look={[-1, -0.3]} />
  <Front wl={780} />
  <Pop at={at("bank")}><T x={1100} y={140} size={80} bg="#15803d" rotate={-2}>The riverbank!</T></Pop>
  <Pop at={at("hop")}><Shake at={at("hop")}><T x={900} y={330} size={130} color="#fdba74" stroke rotate={3}>HOP!</T></Shake></Pop>
</>; };

// 54  "Up, up, up he climbed, to his favorite branch."
const S54 = () => { const { at, frame } = useLine(); const u = ease(frame, at("up"), Math.max(10, at("favorite") - at("up"))); const v = ease(frame, at("favorite"), 30);
  const x = v > 0 ? mix(TX + 70, BX, v) : TX + 70, y = v > 0 ? mix(GY - 420, BY, v) : mix(GY, GY - 420, u); return <>
  <Focus x={460} y={480} to={1.25} tx={760} ty={540}><Bank />
    <Character id="bandu" x={x} y={y} size={0.42} mood="excited" pose={v >= 1 ? "cheer" : "cover"} face="right" look={[0, -1]} /></Focus>
  {["up", "up", "up"].map((w, i) => <Pop key={i} at={at(w, i + 1)}><T x={1300 + i * 120} y={600 - i * 170} size={90 + i * 10} color="#fde047" stroke rotate={-3 + i * 3}>Up!</T></Pop>)}
  <Pop at={at("favorite")}><T x={1450} y={140} size={76} bg="#b45309" rotate={2}>His favorite branch</T></Pop>
</>; };

// 55  Bandu: "Phew! I'm home, safe and sound!"
const S55 = () => { const { at } = useLine(); return <>
  <Focus x={BX} y={BY - 120} to={1.6} tx={760} ty={560}><Bank /><Bandu mood="excited" pose="cheer" look={[0.3, 0]} jump={at("home")} /></Focus>
  <Pop at={at("phew")}><T x={1400} y={210} size={120} color="#bae6fd" stroke rotate={-3}>Phew!</T></Pop>
  <Pop at={at("safe")}><T x={1400} y={430} size={92} bg="#16a34a" rotate={2}>Safe and sound!</T></Pop>
  <Sparkles x={760} y={420} at={at("home")} spread={300} color="#fef08a" />
</>; };

// 56  Magru: "Bandu, where are the golden berries?"
const S56 = () => { const { at, frame } = useLine(); return <>
  <Two b={{ mood: "neutral", look: [1, 0.6] }} m={{ mood: "thinking", pose: "shrug", look: [-0.8, -0.9] }} />
  <Pop at={at("golden")}><T x={1300} y={170} size={84} bg="#f59e0b" rotate={3}>Where are the golden berries?</T></Pop>
  {frame >= at("berries") && <Sparkles x={MX} y={330} at={at("berries")} spread={160} color="#fde047" count={6} />}
</>; };

// 57  Bandu: "There are no golden berries, Magru. I just needed to get home."
const S57 = () => { const { at, frame } = useLine(); return <>
  <Two b={{ mood: "neutral", pose: "open", look: [1, 0.6] }} m={{ mood: "surprised", look: [-0.8, -0.9] }} />
  <div style={{ position: "absolute", left: 1350 - 140, top: 250 - 120, width: 280, height: 240 }}><svg width={280} height={240} style={{ overflow: "visible" }}><Bunch x={140} y={120} r={36} n={6} gold /></svg></div>
  <Pop at={at("no")}><Mark kind="cross" x={1350} y={250} size={260} /></Pop>
  <Pop at={at("home")}><T x={1300} y={500} size={80} bg="#15803d" rotate={-2}>I needed to get home.</T></Pop>
</>; };

// 58  Bandu: "You tricked me. And real friends never trick each other."
const S58 = () => { const { at } = useLine(); return <>
  <Focus x={BX} y={BY - 120} to={1.6} tx={760} ty={560}><Bank /><Bandu mood="sad" pose="open" look={[0.8, 0.6]} /></Focus>
  <Pop at={at("tricked")}><T x={1420} y={200} size={86} bg="#64748b" rotate={-2}>You tricked me.</T></Pop>
  <Pop at={at("real")}><T x={1420} y={380} size={84} bg="#db2777" rotate={2}>Real friends</T></Pop>
  <Pop at={at("never")}><T x={1420} y={530} size={92} color="#fde047" stroke rotate={-2}>never trick!</T></Pop>
</>; };

// 59  "Magru's big smile slowly went away."
const S59 = () => { const { at, frame } = useLine(); return <>
  <Focus x={MX} y={560} to={1.6} tx={1000} ty={560}><Bank tree={false} /><Magru mood={frame >= at("away") ? "sad" : frame >= at("slowly") ? "neutral" : "happy"} look={[-0.5, 0.3]} /><Front /></Focus>
  <Pop at={at("smile")}><T x={1500} y={200} size={84} bg="#64748b" rotate={3}>His smile...</T></Pop>
  <Pop at={at("away")}><T x={1500} y={360} size={76} bg="#475569" rotate={-2}>went away.</T></Pop>
</>; };

// 60  "He looked down and saw his own greedy face in the water."
const S60 = () => { const { at, frame } = useLine(); const r = ease(frame, at("saw"), 24); return <>
  <div style={{ ...FULL, background: "linear-gradient(180deg,#38bdf8 0%,#0369a1 100%)" }} />
  <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, opacity: 0.75 * r, transform: `skewX(${Math.sin(frame / 9) * 2.5}deg) scaleY(${1 + Math.sin(frame / 13) * 0.02})`, transformOrigin: "960px 600px", filter: "saturate(0.8) brightness(0.95)" }}>
    <Character id="magru" x={960} y={1240} size={1.25} mood="excited" look={[0, 0.4]} />
  </div>
  <svg width={W} height={H} style={FULL}>{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${(i * 233 + frame * 1.5) % 2100 - 100} ${90 + i * 62} q50 -14 100 0 q50 14 100 0`} stroke="white" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.45} />)}</svg>
  <Pop at={at("looked")}><T x={420} y={140} size={80} bg="#0f172a" rotate={-2}>He looked down...</T></Pop>
  <Pop at={at("greedy")}><T x={1500} y={160} size={92} color="#fde047" stroke rotate={3}>A greedy face!</T></Pop>
</>; };

// 61  Magru: "Oh no. What have I done?"
const S61 = () => { const { at, frame } = useLine(); return <>
  <Focus x={MX} y={560} to={1.5} tx={1050} ty={560}><Bank tree={false} /><Magru mood="sad" pose={frame >= at("done") ? "cover" : "idle"} look={[-0.3, 0.6]} /><Front /></Focus>
  <Pop at={at("oh")}><T x={480} y={220} size={110} color="#bae6fd" stroke rotate={-3}>Oh no.</T></Pop>
  <Pop at={at("done")}><T x={520} y={420} size={80} bg="#475569" rotate={2}>What have I done?</T></Pop>
</>; };

// 62  Magru: "Bandu, I'm so sorry. I was greedy. I only thought about me."
const S62 = () => { const { at } = useLine(); return <>
  <Two b={{ mood: "neutral", look: [1, 0.6] }} m={{ mood: "sad", pose: "open", look: [-0.8, -0.9] }} />
  <Pop at={at("sorry")}><T x={1300} y={170} size={100} bg="#db2777" rotate={3}>I'm so sorry.</T></Pop>
  <Pop at={at("greedy")}><T x={1350} y={330} size={76} bg="#64748b" rotate={-2}>I was greedy.</T></Pop>
</>; };

// 63  Bandu: "You scared me, Magru. You could have just asked."
const S63 = () => { const { at } = useLine(); return <>
  <Two b={{ mood: "neutral", pose: "open", look: [1, 0.7] }} m={{ mood: "sad", look: [-0.8, -0.9] }} />
  <Pop at={at("scared")}><T x={1300} y={170} size={84} bg="#6366f1" rotate={-2}>You scared me.</T></Pop>
  <Pop at={at("asked")}><T x={1350} y={330} size={92} color="#fde047" stroke rotate={2}>Just ask!</T></Pop>
</>; };

// 64  Magru: "You're right. Friends ask. They don't trick."
const S64 = () => { const { at } = useLine(); return <>
  <Two b={{ mood: "happy", look: [1, 0.7] }} m={{ mood: "neutral", pose: "point", look: [-0.8, -0.9] }} />
  <Pop at={at("ask")}><T x={1300} y={170} size={96} bg="#16a34a" rotate={3}>Friends ask.</T><Mark kind="check" x={1640} y={170} size={120} /></Pop>
  <Pop at={at("trick")}><T x={1300} y={330} size={86} bg="#64748b" rotate={-2}>They don't trick.</T></Pop>
</>; };

// 65  Magru: "I promise, I'll never trick you again."
const S65 = () => { const { at } = useLine(); return <>
  <Focus x={MX} y={560} to={1.45} tx={1050} ty={560}><Bank tree={false} /><Magru mood="happy" pose="wave" look={[-0.6, -0.7]} /><Front /></Focus>
  <Pop at={at("promise")}><T x={500} y={220} size={110} color="#4ade80" stroke rotate={-3}>I promise!</T></Pop>
  <Hearts x={1050} y={330} at={at("again")} count={4} />
</>; };

// 66  "Bandu thought for a moment. Then he smiled a little smile."
const S66 = () => { const { at, frame } = useLine(); return <>
  <Focus x={BX} y={BY - 120} to={1.6} tx={760} ty={560}><Bank /><Bandu mood={frame >= at("smiled") ? "happy" : "thinking"} pose={frame >= at("smiled") ? "idle" : "think"} look={[0.6, 0.4]} /></Focus>
  <Pop at={at("thought")}><T x={1400} y={220} size={84} bg="#7c3aed" rotate={-2}>Hmm...</T></Pop>
  <Pop at={at("smiled")}><T x={1400} y={420} size={84} color="#fdba74" stroke rotate={3}>A little smile</T></Pop>
</>; };

// 67  Bandu: "Okay. A friend who says sorry gets another chance."
const S67 = () => { const { at } = useLine(); return <>
  <Two b={{ mood: "happy", pose: "open", look: [1, 0.7] }} m={{ mood: "excited", look: [-0.8, -0.9] }} />
  <Pop at={at("sorry")}><T x={1300} y={170} size={84} bg="#db2777" rotate={-2}>Say sorry...</T></Pop>
  <Pop at={at("chance")}><T x={1350} y={320} size={96} color="#fde047" stroke rotate={3}>Another chance!</T></Pop>
  <Hearts x={900} y={420} at={at("chance")} count={5} />
</>; };

// 68  Bandu: "But I'll stay up here, and you stay down there!"
const S68 = () => { const { at } = useLine(); return <>
  <Two b={{ mood: "happy", pose: "point", look: [1, 0.7] }} m={{ mood: "happy", look: [-0.8, -0.9] }} />
  <Pop at={at("up")}><T x={BX + 60} y={110} size={84} bg="#b45309" rotate={-2}>Up here!</T></Pop>
  <Pop at={at("down")}><T x={MX + 200} y={380} size={84} bg="#0284c7" rotate={2}>Down there!</T></Pop>
</>; };

// 69  Magru: "That's fair! Ha ha!"
const S69 = () => { const { at } = useLine(); return <>
  <Two b={{ mood: "excited", pose: "cheer", jump: at("ha", 2) }} m={{ mood: "excited", pose: "cheer", jump: at("ha") }} />
  <Pop at={at("fair")}><T x={1300} y={170} size={100} bg="#16a34a" rotate={3}>That's fair!</T></Pop>
  <Pop at={at("ha")}><T x={1000} y={330} size={100} color="#fde047" stroke rotate={-3}>Ha ha!</T></Pop>
</>; };

/* ---- sunset ---- */
// 70  "Just then, Bobo and Pip came walking along the riverbank."
const S70 = () => { const { at, frame, dur } = useLine(); const x = mix(-150, 360, ease(frame, 0, dur)); return <>
  <Bank t="sunset" tree treeX={-180} />
  <Character id="bandu" x={branchAt(-180, 1, 0.95)[0]} y={branchAt(-180, 1, 0.95)[1]} size={0.4} mood="happy" look={[1, 0.4]} />
  <Character id="bobo" x={x + 200} y={GY} size={0.66} walk={frame < dur - 10} mood="happy" look={[1, 0]} at={at("bobo")} />
  <Character id="pip" x={x} y={GY} size={0.56} walk={frame < dur - 10} mood="happy" look={[1, 0]} at={at("pip")} />
  <Magru x={1250} y={inWater(0.7)} size={0.7} mood="happy" look={[-0.8, 0]} />
  <Front t="sunset" />
  <Pop at={at("bobo")}><T x={1100} y={150} size={84} bg="#2563eb" rotate={-2}>Bobo and Pip!</T></Pop>
</>; };

/** The sunset riverbank with everyone (tree at TX). */
const Eve: React.FC<{ b?: Who; m?: Who; bo?: Who; pi?: Who; children?: React.ReactNode; front?: React.ReactNode }> = ({ b = {}, m = {}, bo = {}, pi = {}, children, front }) => <>
  <Bank t="sunset" />
  <Bandu look={[1, 0.6]} {...b} />
  <Character id="pip" x={200} y={GY} size={0.56} look={[1, -0.6]} {...pi} />
  <Character id="bobo" x={600} y={GY} size={0.64} look={[1, -0.2]} {...bo} />
  <Magru look={[-0.8, -0.6]} {...m} />
  {children}
  <Front t="sunset" />
  {front}
</>;

// 71  Bobo: "Hello! What's all the splashing about?"
const S71 = () => { const { at } = useLine(); return <>
  <Eve bo={{ mood: "excited", pose: "wave" }} b={{ look: [-0.6, 0.6] }} m={{ look: [-1, 0] }} />
  <Pop at={at("hello")}><T x={1200} y={170} size={96} bg="#2563eb" rotate={-2}>Hello!</T></Pop>
  <Pop at={at("splashing")}><T x={1300} y={330} size={84} color="#bae6fd" stroke rotate={3}>All the splashing?</T></Pop>
</>; };

// 72  "Bandu told them the whole story, from the trick to the big breath."
const S72 = () => { const { at, frame } = useLine(); return <>
  <Eve b={{ mood: "excited", pose: frame % 40 < 20 ? "open" : "point", look: [-0.6, 0.6], talk: true }} bo={{ mood: "surprised", look: [0.3, -0.8] }} pi={{ mood: "surprised", look: [0.6, -0.8] }} />
  <Thought x={1180} y={250} w={430} h={300} at={at("trick")} tail={[BX + 100, BY - 220]}>
    <div style={{ ...FULL, background: SKY.day }} />
    <div style={{ position: "absolute", left: 0, top: 200, width: 430, height: 120, background: "#38bdf8" }} />
    <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: "scale(0.22)", transformOrigin: "0 0" }}><SwimCroc x={960} y={900} s={1} grin={0.8} rider={{ mood: "worried", pose: "hold" }} /></div>
  </Thought>
  <Thought x={1640} y={520} w={380} h={280} at={at("breath")} tail={[BX + 100, BY - 200]}>
    <div style={{ ...FULL, background: "linear-gradient(180deg,#e0f2fe,#fef9c3)" }} />
    <BreathRing x={190} y={140} p={0.5 + 0.5 * Math.sin(frame / 12)} r={110} />
  </Thought>
  <Pop at={at("whole")}><T x={1180} y={500} size={76} bg="#7c3aed" rotate={-2}>The whole story!</T></Pop>
</>; };

// 73  Pip: "Wow, Bandu! You stayed calm and thought of a plan!"
const S73 = () => { const { at } = useLine(); return <>
  <Eve pi={{ mood: "excited", pose: "cheer", jump: at("wow") }} bo={{ mood: "happy", look: [-1, 0] }} b={{ mood: "happy", look: [-0.6, 0.6] }} />
  <Pop at={at("wow")}><T x={1150} y={160} size={110} color="#f9a8d4" stroke rotate={-3}>Wow!</T></Pop>
  <Pop at={at("calm")}><T x={1250} y={320} size={84} bg="#2563eb" rotate={2}>You stayed calm</T></Pop>
  <Pop at={at("plan")}><T x={1350} y={460} size={84} bg="#f59e0b" rotate={-2}>and made a plan!</T></Pop>
</>; };

// 74  Bandu: "It was hard. But the big breath really helped!"
const S74 = () => { const { at, frame } = useLine(); return <>
  <Focus x={BX} y={BY - 120} to={1.6} tx={760} ty={560}><Bank t="sunset" /><Bandu mood={frame >= at("helped") ? "excited" : "neutral"} pose={frame >= at("helped") ? "cheer" : "idle"} look={[0.5, 0.3]} /></Focus>
  <Pop at={at("hard")}><T x={1400} y={190} size={84} bg="#64748b" rotate={-2}>It was hard.</T></Pop>
  {frame >= at("breath") && <BreathRing x={1400} y={470} p={0.5 + 0.5 * Math.sin((frame - at("breath")) / 12)} r={150} />}
  <Pop at={at("helped")}><T x={1400} y={720} size={84} color="#fde047" stroke rotate={3}>It really helped!</T></Pop>
</>; };

// 75  "As the sun went down, Bandu lowered a basket of berries."
const S75 = () => { const { at, frame } = useLine(); const d = ease(frame, at("lowered"), 70); const bx = BX + 150, by = mix(BY - 60, GY - 20, d); return <>
  <Eve b={{ mood: "happy", pose: "hold", look: [0.6, 0.8] }} bo={{ look: [0.6, -0.7] }} pi={{ look: [0.8, -0.6] }} m={{ look: [-1, -0.4] }}>
    <svg width={W} height={H} style={FULL}><line x1={bx} y1={BY - 220} x2={bx} y2={by - 100} stroke="#92400e" strokeWidth={6} /></svg>
    <Basket x={bx} y={by} s={0.9} />
  </Eve>
  <Pop at={at("sun")}><T x={1450} y={140} size={80} bg="#c2410c" rotate={-2}>The sun went down...</T></Pop>
  <Pop at={at("basket")}><T x={1100} y={320} size={84} bg="#b45309" rotate={2}>A basket of berries!</T></Pop>
</>; };

// 76  Bandu: "Berries for everyone! Magru, catch!"
const S76 = () => { const { at } = useLine(); const mo = mouthOf(); return <>
  <Eve b={{ mood: "excited", pose: "wave" }} bo={{ mood: "excited", pose: "cheer", holding: "none" }} pi={{ mood: "excited", pose: "cheer" }} m={{ mood: "excited", look: [-0.8, -0.9] }}>
    <Basket x={BX + 150} y={GY - 20} s={0.9} />
    <FlyBerry a={[BX + 60, BY - 160]} b={mo} at={at("catch")} dur={28} />
  </Eve>
  <Pop at={at("everyone")}><T x={1100} y={140} size={92} bg="#7c3aed" rotate={-2}>Berries for everyone!</T></Pop>
  <Pop at={at("catch")}><T x={1450} y={300} size={100} color="#fde047" stroke rotate={3}>Catch!</T></Pop>
</>; };

// 77  Magru: "Thank you, Bandu. Next time, I'll just ask!"
const S77 = () => { const { at } = useLine(); return <>
  <Focus x={MX} y={560} to={1.45} tx={1050} ty={560}><Bank t="sunset" tree={false} /><Magru mood="excited" pose="wave" look={[-0.6, -0.6]} /><Front t="sunset" /></Focus>
  <Pop at={at("thank")}><T x={480} y={200} size={100} color="#4ade80" stroke rotate={-3}>Thank you!</T></Pop>
  <Pop at={at("ask")}><T x={500} y={400} size={84} bg="#16a34a" rotate={2}>I'll just ask!</T></Pop>
</>; };

// 78  "They all shared berries, and the river glowed orange and pink."
const S78 = () => { const { at, frame } = useLine(); return <>
  <Eve b={{ mood: "happy" }} bo={{ mood: "happy", holding: "none", pose: "hold" }} pi={{ mood: "happy", pose: "hold" }} m={{ mood: "happy" }}>
    <Basket x={BX + 150} y={GY - 20} s={0.9} />
  </Eve>
  {frame >= at("glowed") && <div style={{ ...FULL, background: "linear-gradient(180deg, rgba(251,146,60,0) 40%, rgba(244,114,182,0.25) 100%)" }} />}
  <Pop at={at("shared")}><T x={1150} y={140} size={84} bg="#7c3aed" rotate={-2}>Sharing berries</T></Pop>
  <Pop at={at("orange")}><T x={1400} y={300} size={84} color="#fdba74" stroke rotate={3}>Orange and pink!</T></Pop>
  <Sparkles x={1400} y={700} at={at("glowed")} spread={400} color="#fde68a" count={12} />
</>; };

// 79  Bobo: "When you feel scared, take a big breath and think. Your clever mind will help you!"
const S79 = () => { const { at, frame } = useLine(); return <>
  <Bank t="sunset" />
  <Bandu mood="happy" look={[1, 0.6]} />
  <Character id="bobo" x={560} y={GY} size={0.8} mood="excited" pose={frame >= at("think") ? "cheer" : "open"} look={[0.6, -0.2]} jump={at("think")} />
  <Front t="sunset" />
  <T x={1300} y={150} size={80} bg="#6366f1" rotate={-2} at={at("scared")}>When you feel scared...</T>
  <Pop at={at("breath")}><T x={1300} y={310} size={96} bg="#2563eb" rotate={2}>Take a big breath</T></Pop>
  <Pop at={at("think")}><T x={1300} y={470} size={120} color="#fde047" stroke rotate={-2}>and THINK!</T></Pop>
  <Pop at={at("clever")}><Icon name="bulb" x={1720} y={600} size={150} color="yellow" /></Pop>
</>; };

// 80  Bobo: "And remember, real friends never trick each other."
const S80 = () => { const { at } = useLine(); return <>
  <Eve bo={{ mood: "happy", pose: "point", look: [1, -0.2] }} b={{ mood: "happy" }} m={{ mood: "happy" }} />
  <Pop at={at("real")}><T x={1200} y={170} size={96} bg="#db2777" rotate={-2}>Real friends</T></Pop>
  <Pop at={at("never")}><T x={1250} y={330} size={100} color="#fde047" stroke rotate={2}>never trick!</T></Pop>
  <Hearts x={1100} y={420} at={at("each")} count={6} />
</>; };

// 81  Bobo: "Little explorers, next time something goes wrong, will YOU take a big breath?"
const S81 = () => { const { at, frame } = useLine(); return <>
  <Bank t="sunset" tree={false} />
  <Character id="bobo" x={480} y={GY} size={0.82} mood="happy" pose="point" look={[0.6, -0.3]} />
  <Front t="sunset" />
  {frame >= at("breath") && <BreathRing x={1300} y={380} p={0.5 + 0.5 * Math.sin((frame - at("breath")) / 14)} r={200} />}
  <Pop at={at("wrong")}><T x={1220} y={120} size={64} bg="#7c3aed" rotate={-2}>Next time something goes wrong...</T></Pop>
  <Pop at={at("you")}><T x={1300} y={380} size={96} color="#1e3a8a">Will YOU</T></Pop>
  <Pop at={at("breath")}><T x={1300} y={690} size={92} color="#fde047" stroke rotate={2}>take a big breath?</T></Pop>
</>; };

// 82  Bobo: "Bye-bye, little explorers! See you in the next story!"
const S82 = () => { const { at, sec } = useLine(); return <>
  <Eve bo={{ x: 640, mood: "excited", pose: "wave", jump: at("bye-bye") }} pi={{ mood: "happy", pose: "wave" }} b={{ mood: "happy", pose: "wave" }} m={{ mood: "excited", pose: "wave" }} />
  <TitleSign x={1250} y={230} scale={0.72} at={sec(0.05)} />
  <Pop at={at("next")}><T x={1250} y={480} size={76} bg="#2563eb" rotate={2}>See you next time!</T></Pop>
  <Hearts x={1250} y={420} at={at("story")} count={5} />
</>; };

/* ============================== thumbnail art (no text) ============================== */
// Bandu BIG on Magru's back in the middle of the river, worried; Magru's greedy grin; the island far away. Title LEFT.
const ThumbArt: React.FC = () => <>
  <MidRiver treeS={0} islandS={0.55} />
  <div style={{ position: "absolute", left: 1350 - 480, top: 40, width: 960, height: 960, borderRadius: "50%", background: "radial-gradient(circle, rgba(254,243,199,0.8) 0%, rgba(254,243,199,0) 70%)" }} />
  <SwimCroc x={1250} y={900} s={1.25} grin={0.9} look={-0.5} rider={{ mood: "worried", pose: "hold", look: [-0.4, 0.2] }} riderSize={0.5} />
  <Sparkles x={1250} y={300} spread={200} count={5} />
</>;

export default episode({
  id: "x10",
  timing,
  world: "story",
  wide: true,
  accent: "#86efac",
  flags: {},
  thumb: { art: ThumbArt, title: "Stuck on a crocodile?", sub: "How will he escape?", side: "left", color: "#fde047" },
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27, S28, S29, S30, S31, S32, S33, S34, S35, S36, S37, S38, S39, S40, S41, S42, S43, S44, S45, S46, S47, S48, S49, S50, S51, S52, S53, S54, S55, S56, S57, S58, S59, S60, S61, S62, S63, S64, S65, S66, S67, S68, S69, S70, S71, S72, S73, S74, S75, S76, S77, S78, S79, S80, S81, S82],
});
