// x13: Bobo the Story Explorer, Episode 13: "Rocky and the Roaring Lion"  (16:9 long video, daily run 2026-12-28)
// PANCHATANTRA SERIES #8: The Lion and the Hare (the clever hare and the lion who saw "another lion" in the water), kid-safe.
// Garju, a big golden lion, comes to Hoppleberry Hill, climbs Pebble Hill and roars: "I am the King! Every morning, bring me a
// basket of your yummiest food!" Pip's carrots, Bobo's honey, Tula's lettuce and Mimi's berries all go, with no thank you.
// Under the old oak, Tula says a calm, clever idea can beat being big. Rocky the grey rabbit remembers Echo Pond below the tall
// grey cliff (still as a mirror; shout and the cliff shouts back). He takes his time, brings one tiny carrot and says, truly,
// "There's a lion there who roars just as loud as you!" Garju peeks into the pond, the "other lion" frowns back, the cliff calls
// "King here!", his biggest ROAR comes back even louder, he leans closer... splash, into knee-deep water. When the water goes still
// he sees a wet, droopy lion: himself. "That grumpy, shouting lion... is me?" Rocky helps him out, the friends bring a towel, he
// says sorry and thank you, digs Pip a new carrot patch and calls everyone to a picnic. "I never said WHICH lion!"
// Original softened: nobody falls into a well or is hurt; the lion slips into shallow water and learns; nobody laughs at him.
// Line 0 = Bobo's hook question (Aryan's rule), then the greeting. Places (new): the meadow on a bright MORNING, the top of Pebble
// Hill, the daisy path, Echo Pond under the tall grey cliff at sunny NOON, the oak picnic in the golden afternoon.
// Frame 1920x1080, feet on GY = 800 (Echo Pond far bank BANK = 600), captions y 846-1046. Props for the Short (e29) exported.
import React, { useId } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import timing from "../timing/x13.json";
import { episode, useLine, Character, Icon, Sparkles, Hearts, Shake, Pop, Waves, ease } from "../kit";
import type { Mood, Pose } from "../kit";
import { TitleSign, Butterflies, Cal } from "./x01";
import { T, Focus, SVG } from "./x11";
import { Thought } from "./x05";
import { Splash, Drips } from "./x08";
import { Puff, Leaves, tw, wob } from "./x12";

const FULL: React.CSSProperties = { position: "absolute", inset: 0 };
export const W = 1920, H = 1080, GY = 800, BANK = 600;
const rnd = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export type P = [number, number];
export type Who = Partial<{ x: number; y: number; size: number; mood: Mood; pose: Pose; look: P; face: "left" | "right"; holding: string; walk: boolean; jump: number; at: number; out: number; arms: [number, number]; talk: boolean; earTilt: number; towel: string; wet: number; crown: boolean }>;
export { tw, wob };

/* ============================== cast ============================== */
export const GS = 0.74;
export const Garju: React.FC<Who> = (p) => <Character id="garju" x={1250} y={GY} size={GS} face="left" {...p} />;
export const Rocky: React.FC<Who> = (p) => <Character id="rocky" x={640} y={GY} size={0.5} {...p} />;
/** Mouth point of a character (feet x, y, size). */
export const mouthOf = (x: number, y: number, s: number): P => [x, y - (262 - 140) * 2.6 * s];
/** Head centre of a character. */
export const headOf = (x: number, y: number, s: number): P => [x, y - (262 - 102) * 2.6 * s];
/** Rotate everything inside around (x, y) (a lean). */
export const Lean: React.FC<{ x: number; y: number; deg: number; children: React.ReactNode }> = ({ x, y, deg, children }) => (
  <AbsoluteFill style={{ transform: `rotate(${deg}deg)`, transformOrigin: `${x}px ${y}px` }}>{children}</AbsoluteFill>
);

/* ============================== skies ============================== */
export type Tm = "morning" | "noon" | "aft";
export const SKY: Record<Tm, string> = {
  morning: "linear-gradient(180deg, #7cc8f5 0%, #bfe6fb 55%, #fff1c9 100%)",
  noon: "linear-gradient(180deg, #38b6f0 0%, #86d3f7 50%, #e0f5ff 100%)",
  aft: "linear-gradient(180deg, #6aa9f0 0%, #b5d9f6 45%, #fddc8f 100%)",
};
const SUN: Record<Tm, P> = { morning: [300, 230], noon: [960, 110], aft: [1680, 200] };
export const Sun: React.FC<{ t: Tm }> = ({ t }) => { const [x, y] = SUN[t]; const f = useCurrentFrame(); return <>
  <div style={{ position: "absolute", left: x - 230, top: y - 230, width: 460, height: 460, borderRadius: "50%", background: `radial-gradient(circle, rgba(254,243,199,0.9) 0%, rgba(253,224,71,${0.3 + Math.sin(f / 30) * 0.05}) 40%, rgba(253,224,71,0) 70%)` }} />
  <div style={{ position: "absolute", left: x - 80, top: y - 80, width: 160, height: 160, borderRadius: "50%", background: t === "aft" ? "#fcd34d" : "#fde047", border: "7px solid #f59e0b" }} />
</>; };
const Clouds: React.FC<{ speed?: number }> = ({ speed = 1 }) => { const f = useCurrentFrame(); return <>
  <Puff x={(500 + f * 0.8 * speed) % 2300 - 200} y={120} s={0.7} /><Puff x={(1400 + f * 0.5 * speed) % 2300 - 200} y={220} s={0.5} c="#f8fafc" />
</>; };
const Daisy: React.FC<{ x: number; y: number; s?: number; c?: string; sway?: number }> = ({ x, y, s = 1, c = "#ffffff", sway = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${sway}) scale(${s})`}><path d="M0 0 V-34" stroke="#15803d" strokeWidth={5} />{[0, 60, 120, 180, 240, 300].map((a) => <ellipse key={a} cx={Math.cos((a * Math.PI) / 180) * 11} cy={-40 + Math.sin((a * Math.PI) / 180) * 11} rx={8} ry={6} fill={c} stroke="#d4d4d8" strokeWidth={1.5} transform={`rotate(${a} ${Math.cos((a * Math.PI) / 180) * 11} ${-40 + Math.sin((a * Math.PI) / 180) * 11})`} />)}<circle cx={0} cy={-40} r={7} fill="#facc15" /></g>
);

/* ============================== props (also used in e29) ============================== */
export type Food = "carrot" | "honey" | "lettuce" | "berry";
const ItemG: React.FC<{ kind: Food; x: number; y: number; s?: number; rot?: number; empty?: boolean }> = ({ kind, x, y, s = 1, rot = 0, empty }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {kind === "carrot" && <><path d="M-6 -40 Q-14 -64 -4 -72 M2 -40 Q4 -70 14 -76 M6 -40 Q18 -58 26 -60" stroke="#16a34a" strokeWidth={7} fill="none" strokeLinecap="round" /><path d="M-15 -42 Q0 -50 15 -42 L3 30 Q0 36 -3 30 Z" fill="#f97316" stroke="#c2410c" strokeWidth={4} strokeLinejoin="round" /><path d="M-8 -22 h9 M-4 -4 h8" stroke="#c2410c" strokeWidth={3} strokeLinecap="round" /></>}
    {kind === "honey" && <><rect x={-24} y={-46} width={48} height={52} rx={12} fill={empty ? "#e0f2fe" : "#f59e0b"} stroke={empty ? "#64748b" : "#92400e"} strokeWidth={4} /><rect x={-27} y={-58} width={54} height={16} rx={6} fill={empty ? "#cbd5e1" : "#f472b6"} stroke={empty ? "#64748b" : "#92400e"} strokeWidth={3} />{!empty && <rect x={-14} y={-32} width={28} height={18} rx={4} fill="#fef3c7" />}</>}
    {kind === "lettuce" && <><circle cx={0} cy={-20} r={34} fill="#4ade80" stroke="#15803d" strokeWidth={4} />{[-18, 0, 18].map((dx) => <path key={dx} d={`M${dx} -2 Q${dx * 1.4} -30 ${dx * 0.6} -50`} stroke="#bbf7d0" strokeWidth={4} fill="none" />)}<path d="M-30 -30 Q-20 -52 0 -54 Q20 -52 30 -30" stroke="#16a34a" strokeWidth={4} fill="none" /></>}
    {kind === "berry" && <>{[[-16, -20, "#ef4444"], [12, -24, "#7c3aed"], [0, -44, "#ef4444"], [22, -2, "#7c3aed"], [-24, 2, "#ef4444"], [0, 0, "#dc2626"]].map(([bx, by, bc], i) => <g key={i}><circle cx={bx as number} cy={by as number} r={15} fill={bc as string} stroke="#450a0a" strokeWidth={3} /><circle cx={(bx as number) - 5} cy={(by as number) - 5} r={4} fill="white" opacity={0.7} /></g>)}</>}
  </g>
);
/** A woven basket of food. (x, y) = bottom of the basket. n = items still in it. */
export const BasketG: React.FC<{ x: number; y: number; s?: number; kind: Food; n?: number }> = ({ x, y, s = 1, kind, n = 4 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-80 -64 Q0 -170 80 -64" stroke="#92400e" strokeWidth={10} fill="none" />
    {Array.from({ length: n }, (_, i) => { const u = n === 1 ? 0.5 : i / (n - 1); return <ItemG key={i} kind={kind} x={mix(-52, 52, u)} y={-64 - Math.sin(u * Math.PI) * 12} rot={(u - 0.5) * 30} s={kind === "honey" ? 0.85 : 1} />; })}
    <path d="M-92 -66 H92 L72 0 H-72 Z" fill="#d97706" stroke="#92400e" strokeWidth={6} strokeLinejoin="round" />
    {[-52, -18, 18, 52].map((bx) => <path key={bx} d={`M${bx} -62 L${bx * 0.8} -4`} stroke="#92400e" strokeWidth={4} />)}
    <path d="M-86 -42 H86 M-80 -20 H80" stroke="#b45309" strokeWidth={5} />
  </g>
);
export const Basket: React.FC<React.ComponentProps<typeof BasketG>> = (p) => <SVG><BasketG {...p} /></SVG>;
export const Item: React.FC<React.ComponentProps<typeof ItemG>> = (p) => <SVG><ItemG {...p} /></SVG>;

/** Bobo's outdoor honey shelf: full 0..1 (jars fill from left). */
export const HoneyShelf: React.FC<{ x: number; y?: number; s?: number; full?: number }> = ({ x, y = GY, s = 1, full = 1 }) => (
  <SVG><g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-130, 130].map((px) => <rect key={px} x={px - 10} y={-330} width={20} height={330} rx={6} fill="#92400e" stroke="#5b2a0b" strokeWidth={4} />)}
    {[-310, -170].map((sy, r) => <g key={sy}><rect x={-160} y={sy} width={320} height={20} rx={8} fill="#b45309" stroke="#5b2a0b" strokeWidth={4} />
      {[-90, 0, 90].map((jx, k) => { const on = (r * 3 + k) < Math.round(full * 6); return <g key={jx} transform={`translate(${jx} ${sy})`}>
        <rect x={-32} y={-74} width={64} height={74} rx={14} fill={on ? "#f59e0b" : "#e0f2fe"} fillOpacity={on ? 1 : 0.55} stroke={on ? "#92400e" : "#64748b"} strokeWidth={4} />
        <rect x={-35} y={-88} width={70} height={18} rx={6} fill={on ? "#f472b6" : "#cbd5e1"} stroke={on ? "#92400e" : "#64748b"} strokeWidth={3} />
        {on && <rect x={-18} y={-52} width={36} height={22} rx={4} fill="#fef3c7" />}
      </g>; })}</g>)}
  </g></SVG>
);
/** A round leafy bush. */
export const Bush: React.FC<{ x: number; y?: number; s?: number; shake?: number }> = ({ x, y = GY + 10, s = 1, shake = 0 }) => {
  const f = useCurrentFrame(); const r = Math.sin(f * 1.3) * 3 * shake;
  return <SVG><g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {[[-120, -90, 100], [0, -150, 130], [120, -90, 100], [-60, -60, 100], [60, -60, 100]].map(([cx, cy, rr], i) => <circle key={i} cx={cx} cy={cy} r={rr} fill={["#16a34a", "#22c55e", "#15803d"][i % 3]} stroke="#14532d" strokeWidth={5} />)}
    {[[-90, -120], [40, -190], [110, -110], [-20, -80]].map(([fx, fy], i) => <circle key={i} cx={fx} cy={fy} r={12} fill="#f472b6" stroke="#9d174d" strokeWidth={3} />)}
  </g></SVG>;
};
/** Little brown dirt clods flying up from a digging spot. */
const DirtFly: React.FC<{ x: number; y: number; at?: number }> = ({ x, y, at = 0 }) => {
  const f = useCurrentFrame(); if (f < at) return null;
  return <SVG>{Array.from({ length: 8 }, (_, i) => { const t = (((f - at) / 26) + i / 8) % 1, dir = i % 2 ? 1 : -1; return <ellipse key={i} cx={x + dir * (40 + rnd(i) * 140) * t} cy={y - Math.sin(t * Math.PI) * (120 + rnd(i + 3) * 90)} rx={12} ry={9} fill={i % 3 ? "#92400e" : "#78350f"} opacity={1 - t * 0.6} />; })}</SVG>;
};

/* ============================== places ============================== */
export const OAK_X = 1180;
/** Hoppleberry Hill meadow: Pip's burrow and carrot patch (left), the old oak (middle), Pebble Hill far away (right). */
export const Meadow: React.FC<{ t?: Tm; patch?: number; sprout?: number; shake?: number; peb?: boolean; blanket?: boolean; children?: React.ReactNode }> = ({ t = "morning", patch = 1, sprout = 0, shake = 0, peb = true, blanket = false, children }) => {
  const f = useCurrentFrame(); const sw = Math.sin(f / 30) * 0.8 + Math.sin(f * 1.7) * 2.5 * shake;
  const warm = t === "aft";
  return <AbsoluteFill>
    <div style={{ ...FULL, background: SKY[t] }} />
    <Sun t={t} /><Clouds />
    <svg width={W} height={H} style={FULL}>
      {peb && <g><path d="M1300 600 Q1440 330 1640 320 Q1840 330 1980 560 V640 H1300 Z" fill={warm ? "#b7cf8a" : "#a6d68e"} stroke="#6aa35a" strokeWidth={5} />
        {[[1560, 400], [1650, 380], [1720, 420], [1600, 450], [1500, 470], [1780, 470]].map(([px, py], i) => <ellipse key={i} cx={px} cy={py} rx={18} ry={11} fill="#cbd5e1" stroke="#94a3b8" strokeWidth={3} />)}
        <path d="M1610 330 Q1640 290 1690 300 Q1720 316 1700 334 Z" fill="#94a3b8" stroke="#64748b" strokeWidth={3} /></g>}
      <path d="M-50 600 Q500 520 1000 585 Q1450 520 1970 610 V720 H-50 Z" fill={warm ? "#b8d98a" : "#a7d98c"} />
      <path d="M-50 668 Q960 618 1970 672 V1080 H-50 Z" fill={warm ? "#8fc865" : "#86c96a"} />
      {/* Pip's burrow */}
      <g transform="translate(170 790)"><path d="M-150 0 Q-140 -150 0 -160 Q140 -150 150 0 Z" fill="#a3e635" stroke="#4d7c0f" strokeWidth={6} /><ellipse cx={0} cy={-44} rx={62} ry={58} fill="#78350f" stroke="#451a03" strokeWidth={6} /><ellipse cx={0} cy={-36} rx={44} ry={42} fill="#451a03" /><circle cx={-110} cy={-60} r={12} fill="#f472b6" /><circle cx={104} cy={-80} r={12} fill="#facc15" /></g>
      {/* carrot patch */}
      <ellipse cx={510} cy={800} rx={230} ry={36} fill="#92400e" stroke="#5b2a0b" strokeWidth={5} />
      {Array.from({ length: 8 }, (_, i) => { const cx = 330 + i * 52, cy = 794 + (i % 2) * 8; const on = i < Math.round(patch * 8); const sp = clamp01(sprout * 8 - i);
        return <g key={i}>{on ? <><path d={`M${cx - 6} ${cy - 6} Q${cx - 16} ${cy - 40} ${cx - 6} ${cy - 50} M${cx} ${cy - 6} Q${cx + 2} ${cy - 46} ${cx + 12} ${cy - 54} M${cx + 5} ${cy - 6} Q${cx + 20} ${cy - 30} ${cx + 26} ${cy - 34}`} stroke="#16a34a" strokeWidth={7} fill="none" strokeLinecap="round" /><path d={`M${cx - 11} ${cy - 6} Q${cx} ${cy - 12} ${cx + 11} ${cy - 6} L${cx} ${cy + 6} Z`} fill="#f97316" stroke="#c2410c" strokeWidth={3} /></>
          : sp > 0 ? <g transform={`translate(${cx} ${cy}) scale(${sp})`}><path d="M0 0 Q-10 -24 -2 -34 M0 0 Q8 -26 16 -30" stroke="#22c55e" strokeWidth={7} fill="none" strokeLinecap="round" /><ellipse cx={0} cy={2} rx={20} ry={8} fill="#78350f" /></g>
          : <ellipse cx={cx} cy={cy} rx={14} ry={7} fill="#451a03" />}</g>; })}
      {/* the old oak */}
      <g transform={`translate(${OAK_X} 760)`}>
        <path d="M-50 40 Q-60 -170 -30 -330 L30 -330 Q60 -170 50 40 Z" fill="#8b5a2b" stroke="#4a2c14" strokeWidth={6} />
        <path d="M-30 -260 Q-120 -330 -200 -330 M30 -240 Q130 -320 210 -310" stroke="#7c4a1e" strokeWidth={26} fill="none" strokeLinecap="round" />
        <g transform={`rotate(${sw} 0 -330)`}>{[[-220, -420, 150, 0], [0, -520, 190, 1], [220, -420, 150, 2], [-110, -340, 140, 1], [120, -350, 140, 0], [0, -380, 150, 2]].map(([cx, cy, r, k], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={["#15803d", "#16a34a", "#22c55e"][k]} />)}
          {[[-160, -450], [60, -560], [170, -380], [-40, -420], [-240, -360]].map(([ax, ay], i) => <ellipse key={i} cx={ax} cy={ay} rx={16} ry={11} fill="#a16207" stroke="#713f12" strokeWidth={3} />)}</g>
      </g>
      {Array.from({ length: 12 }, (_, i) => <Daisy key={i} x={760 + rnd(i + 5) * 1120} y={820 + rnd(i + 9) * 60} s={0.9 + rnd(i) * 0.4} c={["#ffffff", "#f9a8d4", "#fde047", "#c4b5fd"][i % 4]} sway={Math.sin(f / 14 + i) * 5} />)}
      {blanket && <g><defs><pattern id="x13check" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="#eff6ff" /><rect width="30" height="30" fill="#60a5fa" /><rect x="30" y="30" width="30" height="30" fill="#60a5fa" /></pattern></defs>
        <path d="M620 752 H1480 L1560 840 H540 Z" fill="url(#x13check)" stroke="#1d4ed8" strokeWidth={6} strokeLinejoin="round" /></g>}
    </svg>
    {shake > 0 && <Leaves n={10} amount={shake} y0={160} y1={560} seed={4} x0={OAK_X - 500} w={1000} />}
    {children}
  </AbsoluteFill>;
};

/** The top of Pebble Hill: Hoppleberry Hill far below, pebbles, the big round boulder (Garju's spot). */
export const BOULDER_X = 1530, BOULDER_TOP = 520;
export const PebbleTop: React.FC<{ t?: Tm; children?: React.ReactNode; leaves?: number }> = ({ t = "morning", children, leaves = 0 }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill>
    <div style={{ ...FULL, background: SKY[t] }} />
    <Sun t={t} /><Clouds speed={0.6} />
    <svg width={W} height={H} style={FULL}>
      {/* the meadow far below */}
      <path d="M-50 560 Q500 500 1000 540 Q1500 500 1970 550 V700 H-50 Z" fill="#c6e5a8" />
      {[[180, 548, "#f472b6"], [330, 540, "#fde68a"], [520, 552, "#93c5fd"]].map(([hx, hy, hc], i) => <g key={i} transform={`translate(${hx} ${hy})`}><rect x={-22} y={-24} width={44} height={24} fill="#fef3c7" stroke="#a16207" strokeWidth={2} /><path d="M-28 -22 L0 -42 L28 -22 Z" fill={hc as string} stroke="#a16207" strokeWidth={2} /></g>)}
      {[[700, 540], [780, 548], [1080, 530], [1180, 536], [880, 552]].map(([tx, ty], i) => <g key={i}><rect x={tx - 3} y={ty - 16} width={6} height={16} fill="#8b5a2b" /><circle cx={tx} cy={ty - 26} r={16} fill={i % 2 ? "#16a34a" : "#22c55e"} /></g>)}
      {/* hilltop */}
      <path d="M-50 650 Q900 560 1970 640 V1080 H-50 Z" fill="#8fd37a" stroke="#5aa84f" strokeWidth={6} />
      <path d="M-50 740 Q900 680 1970 730" stroke="#9fdc8a" strokeWidth={26} fill="none" opacity={0.7} />
      {Array.from({ length: 22 }, (_, i) => { const px = rnd(i + 30) * 1900, py = 680 + rnd(i + 60) * 160; return <ellipse key={i} cx={px} cy={py} rx={12 + rnd(i) * 14} ry={8 + rnd(i) * 6} fill={i % 3 ? "#cbd5e1" : "#e2e8f0"} stroke="#94a3b8" strokeWidth={3} />; })}
      {Array.from({ length: 14 }, (_, i) => { const gx = rnd(i + 40) * 1900, gy = 690 + rnd(i + 70) * 150; return <path key={i} d={`M${gx - 9} ${gy} l5 -18 l5 13 l5 -16 l5 21`} fill="#5aa84f" transform={`rotate(${Math.sin(f / 10 + i) * 4} ${gx} ${gy})`} />; })}
      {/* the boulder */}
      <g transform={`translate(${BOULDER_X} ${GY + 10})`}>
        <path d="M-230 0 Q-260 -170 -150 -260 Q-20 -320 120 -280 Q250 -230 240 -80 Q236 -20 220 0 Z" fill="#a8b3c2" stroke="#475569" strokeWidth={7} />
        <path d="M-150 -230 Q-40 -280 90 -250" stroke="#e2e8f0" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.8} />
        <path d="M60 -150 l40 30 l-10 40 M-120 -90 l30 -20" stroke="#64748b" strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d="M-230 0 Q-200 -30 -170 0 M180 0 Q200 -36 226 0" fill="#5aa84f" />
      </g>
    </svg>
    {leaves > 0 && <Leaves n={9} amount={leaves} y0={140} y1={620} seed={8} />}
    {children}
  </AbsoluteFill>;
};

/** The daisy path through the tall grass (scroll = how far we've walked). sign = the "Echo Pond" signpost. */
export const Path: React.FC<{ t?: Tm; scroll?: number; sign?: number; children?: React.ReactNode }> = ({ t = "morning", scroll = 0, sign = 0, children }) => {
  const f = useCurrentFrame(); const off = -scroll;
  return <AbsoluteFill>
    <div style={{ ...FULL, background: SKY[t] }} />
    <Sun t={t} /><Clouds />
    <svg width={W} height={H} style={FULL}>
      <path d="M-50 590 Q400 500 900 560 Q1400 500 1970 580 V720 H-50 Z" fill="#b5dd9a" />
      {Array.from({ length: 7 }, (_, i) => { const tx = ((i * 330 + off * 0.4) % 2310 + 2310) % 2310 - 200, ty = 590; return <g key={i}><rect x={tx - 10} y={ty - 60} width={20} height={60} fill="#8b5a2b" /><circle cx={tx} cy={ty - 90} r={56} fill={i % 2 ? "#16a34a" : "#22c55e"} /></g>; })}
      <path d="M-50 660 Q960 610 1970 665 V1080 H-50 Z" fill="#86c96a" />
      <path d="M-50 820 Q960 760 1970 815 L1970 870 Q960 820 -50 880 Z" fill="#e7c9a0" opacity={0.9} />
      {Array.from({ length: 16 }, (_, i) => { const dx = ((i * 137 + off) % 2100 + 2100) % 2100 - 90; return <Daisy key={i} x={dx} y={760 + (i % 3) * 18} s={1.1 + (i % 2) * 0.3} c={["#ffffff", "#fde047", "#f9a8d4", "#ffffff"][i % 4]} sway={Math.sin(f / 12 + i) * 6} />; })}
      {sign > 0 && <g transform={`translate(${1500 + off * 0} ${790}) scale(${sign})`}><rect x={-10} y={-260} width={20} height={260} fill="#92400e" stroke="#5b2a0b" strokeWidth={4} /><path d="M-150 -250 H120 L170 -205 L120 -160 H-150 Z" fill="#fde68a" stroke="#92400e" strokeWidth={6} strokeLinejoin="round" /><text x={-10} y={-190} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={54} fill="#1e3a8a">Echo Pond</text></g>}
    </svg>
    {children}
    {/* tall grass in front */}
    <svg width={W} height={H} style={{ ...FULL, pointerEvents: "none" }}>
      {Array.from({ length: 26 }, (_, i) => { const gx = ((i * 83 + off * 1.3) % 2200 + 2200) % 2200 - 140, gy = 1080; const h = 150 + rnd(i) * 80; return <path key={i} d={`M${gx - 14} ${gy} Q${gx + Math.sin(f / 15 + i) * 16} ${gy - h} ${gx + 6} ${gy - h - 10} Q${gx + 4} ${gy - h * 0.5} ${gx + 14} ${gy} Z`} fill={i % 2 ? "#4d9a3f" : "#5fb24e"} />; })}
    </svg>
  </AbsoluteFill>;
};

/* ---------- Echo Pond ---------- */
const CLIFF = "M1150 606 L1200 430 L1170 330 L1250 190 L1340 110 L1500 70 L1690 90 L1840 40 L1980 60 V606 Z";
/** Mirror the children around y = line, shown only from top to bottom (the water), faded and wobbly. */
export const Reflect: React.FC<{ line?: number; top?: number; bottom?: number; o?: number; wave?: number; children: React.ReactNode }> = ({ line = BANK, top = BANK, bottom = H, o = 0.5, wave = 0, children }) => {
  const f = useCurrentFrame();
  return <div style={{ position: "absolute", left: 0, top, width: W, height: bottom - top, overflow: "hidden", opacity: o }}>
    <div style={{ position: "absolute", left: 0, top: -top, width: W, height: H, transform: `translateY(${2 * line}px) scaleY(-1) skewX(${Math.sin(f / 5) * wave * 5}deg) scaleX(${1 + Math.sin(f / 4) * wave * 0.03})`, transformOrigin: "960px 0px" }}>{children}</div>
  </div>;
};
/** Rings spreading on the water. */
export const Ripples: React.FC<{ x: number; y: number; amt?: number; w?: number; n?: number }> = ({ x, y, amt = 1, w = 260, n = 3 }) => {
  const f = useCurrentFrame(); if (amt <= 0) return null;
  return <SVG>{Array.from({ length: n }, (_, i) => { const t = ((f / 40) + i / n) % 1; return <ellipse key={i} cx={x} cy={y} rx={w * (0.2 + t)} ry={w * 0.16 * (0.2 + t)} fill="none" stroke="#e0f2fe" strokeWidth={6} opacity={(1 - t) * amt} />; })}</SVG>;
};
/** Water in front of a character standing in the pond (wl = water line). */
export const WaterFront: React.FC<{ wl: number; x?: number; w?: number }> = ({ wl, x = 960, w = 700 }) => {
  const f = useCurrentFrame(); const id = "wf" + useId().replace(/[^a-zA-Z0-9]/g, "");
  return <SVG>
    <defs><linearGradient id={id} x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#3fb2ea" stopOpacity={0} /><stop offset="0.22" stopColor="#3fb2ea" stopOpacity={0.85} /><stop offset="0.78" stopColor="#3fb2ea" stopOpacity={0.85} /><stop offset="1" stopColor="#3fb2ea" stopOpacity={0} /></linearGradient></defs>
    <path d={`M${x - w / 2} ${wl} Q${x} ${wl - 10 + Math.sin(f / 8) * 4} ${x + w / 2} ${wl} L${x + w / 2} ${wl + 400} H${x - w / 2} Z`} fill={`url(#${id})`} />
    <path d={`M${x - w * 0.38} ${wl + 4} Q${x} ${wl - 6 + Math.sin(f / 8) * 4} ${x + w * 0.38} ${wl + 4}`} stroke="#e0f2fe" strokeWidth={8} fill="none" strokeLinecap="round" />
    {[0, 1].map((k) => <path key={k} d={`M${x - w * 0.25 + k * w * 0.3} ${wl + 40 + k * 30} h${w * 0.18}`} stroke="#bae6fd" strokeWidth={6} strokeLinecap="round" opacity={0.8} />)}
  </SVG>;
};
/** Echo Pond under the tall grey cliff. bank = characters standing on the far bank (also mirrored in the water);
 *  front = things in the pond (drawn after the water); ripple = [x, y, amount]. */
export const EchoPond: React.FC<{ t?: Tm; bank?: React.ReactNode; front?: React.ReactNode; ripple?: [number, number, number]; wave?: number; children?: React.ReactNode }> = ({ t = "noon", bank, front, ripple, wave = 0, children }) => {
  const f = useCurrentFrame();
  const sceneBack = <svg width={W} height={H} style={FULL}>
    <path d="M-50 560 Q400 470 900 530 Q1100 500 1200 520 V610 H-50 Z" fill="#b5dd9a" />
    {[[140, 520], [300, 506], [520, 500], [760, 512], [960, 520]].map(([tx, ty], i) => <g key={i}><rect x={tx - 10} y={ty - 50} width={20} height={50} fill="#8b5a2b" /><circle cx={tx} cy={ty - 80} r={48 + (i % 2) * 10} fill={i % 2 ? "#16a34a" : "#22c55e"} /></g>)}
    <path d={CLIFF} fill="#94a3b8" stroke="#475569" strokeWidth={7} strokeLinejoin="round" />
    <path d="M1250 190 L1300 330 L1240 470 L1300 606 M1500 70 L1470 260 L1560 420 L1520 606 M1690 90 L1720 240 L1660 400 M1840 40 L1800 220 L1860 380" stroke="#64748b" strokeWidth={6} fill="none" strokeLinejoin="round" />
    <path d="M1340 110 L1380 250 L1330 380 L1250 190 Z M1560 420 L1660 400 L1700 606 L1520 606 Z" fill="#cbd5e1" opacity={0.7} />
    {[[1290, 300], [1600, 200], [1760, 330], [1420, 470]].map(([gx, gy], i) => <path key={i} d={`M${gx - 24} ${gy} q12 -30 24 -6 q12 -28 24 4`} fill="#4ade80" stroke="#15803d" strokeWidth={3} />)}
    <path d="M-50 566 Q600 546 1160 580 L1160 612 H-50 Z" fill="#86c96a" stroke="#4d8a3c" strokeWidth={4} />
  </svg>;
  return <AbsoluteFill>
    <div style={{ ...FULL, background: SKY[t] }} />
    <Sun t={t} /><Clouds speed={0.5} />
    {sceneBack}
    {/* the water */}
    <div style={{ position: "absolute", left: 0, top: BANK, width: W, height: H - BANK, background: "linear-gradient(180deg, #7fd0f5 0%, #3fb2ea 45%, #0f8fd0 100%)" }} />
    <Reflect o={0.42} wave={wave}><div style={{ ...FULL, background: SKY[t] }} />{sceneBack}</Reflect>
    {bank && <Reflect o={0.6} wave={wave}>{bank}</Reflect>}
    <div style={{ position: "absolute", left: 0, top: BANK, width: W, height: H - BANK, background: "linear-gradient(180deg, rgba(56,189,248,0.25) 0%, rgba(14,116,144,0.35) 100%)" }} />
    <SVG>{Array.from({ length: 6 }, (_, i) => { const y = BANK + 40 + i * 50, x = ((i * 420 + f * (0.6 + i * 0.1)) % 2300) - 200; return <path key={i} d={`M${x} ${y} h${140 + (i % 3) * 60}`} stroke="#e0f2fe" strokeWidth={5} strokeLinecap="round" opacity={0.55} />; })}</SVG>
    {ripple && <Ripples x={ripple[0]} y={ripple[1]} amt={ripple[2]} />}
    {bank}
    {front}
    {/* reeds and lily pads in front */}
    <SVG>
      {[[60, 1000], [130, 960], [1820, 990], [1880, 950]].map(([rx, ry], i) => <g key={i}><path d={`M${rx} 1090 Q${rx + Math.sin(f / 16 + i) * 10} ${ry - 140} ${rx + 6} ${ry - 210}`} stroke="#15803d" strokeWidth={10} fill="none" strokeLinecap="round" /><ellipse cx={rx + 6} cy={ry - 200} rx={12} ry={34} fill="#92400e" /></g>)}
      {[[420, 900], [1460, 930], [1260, 880]].map(([lx, ly], i) => <g key={i}><path d={`M${lx} ${ly} m-60 0 a60 22 0 1 0 120 0 a60 22 0 1 0 -120 0 Z`} fill="#4ade80" stroke="#15803d" strokeWidth={4} /><path d={`M${lx} ${ly} L${lx + 46} ${ly - 10}`} stroke="#15803d" strokeWidth={4} />{i === 1 && <circle cx={lx - 10} cy={ly - 10} r={14} fill="#f9a8d4" stroke="#db2777" strokeWidth={3} />}</g>)}
    </SVG>
    {children}
  </AbsoluteFill>;
};

/** Close-up, looking down into Echo Pond: the "water lion" in the round still pool, the real Garju leaning in on the left.
 *  water: the reflection (show 0..1 fades it in, wave wobbles it); real: the real Garju (false = hidden). */
export const POOL: P = [1170, 500];
export const PondView: React.FC<{ water?: Who & { show?: number }; real?: Who | false; lean?: number; wave?: number; children?: React.ReactNode }> = ({ water = {}, real = {}, lean = 10, wave = 0, children }) => {
  const f = useCurrentFrame(); const { show = 1, ...wl } = water;
  const rx = 640, ry = 330, [cx, cy] = POOL;
  return <AbsoluteFill>
    <div style={{ ...FULL, background: "radial-gradient(ellipse at 60% 45%, #a7e08f 0%, #7cc96a 55%, #5ea852 100%)" }} />
    <SVG>{Array.from({ length: 26 }, (_, i) => { const gx = rnd(i + 3) * 1900, gy = rnd(i + 13) * 1080; return <path key={i} d={`M${gx - 9} ${gy} l5 -18 l5 13 l5 -16 l5 21`} fill="#4d9a3f" />; })}</SVG>
    {/* the pool */}
    <div style={{ position: "absolute", left: cx - rx, top: cy - ry, width: rx * 2, height: ry * 2, borderRadius: "50%", overflow: "hidden", background: "linear-gradient(180deg, #9bdcf8 0%, #62c3f0 50%, #2aa3df 100%)" }}>
      <div style={{ position: "absolute", left: -cx + rx, top: -cy + ry, width: W, height: H }}>
        <Puff x={(cx - 300 + f * 0.4) % 1400 + 500} y={cy - 220} s={0.8} o={0.75} /><Puff x={(cx + 200 + f * 0.3) % 1400 + 500} y={cy + 200} s={0.6} o={0.6} />
        {show > 0 && <AbsoluteFill style={{ opacity: show * (1 - wave * 0.35), transform: `skewX(${Math.sin(f / 4) * wave * 9}deg) scaleY(${1 + Math.sin(f / 3) * wave * 0.05})`, transformOrigin: `${cx}px ${cy}px` }}>
          <Character id="garju" x={cx + 40} y={cy + 430} size={1.02} face="left" mood="surprised" look={[-0.4, -0.5]} {...wl} />
        </AbsoluteFill>}
        <div style={{ ...FULL, background: "linear-gradient(180deg, rgba(186,230,253,0.12), rgba(14,116,144,0.2))" }} />
        <Ripples x={cx} y={cy + 60} amt={wave} w={520} n={4} />
        <SVG>{[0, 1, 2].map((k) => <path key={k} d={`M${cx - 420 + k * 260} ${cy - 160 + k * 120} q60 -14 120 0`} stroke="white" strokeWidth={8} strokeLinecap="round" opacity={0.5} />)}</SVG>
      </div>
    </div>
    {/* stones around the rim */}
    <SVG>{Array.from({ length: 30 }, (_, i) => { const a = (i / 30) * Math.PI * 2; return <ellipse key={i} cx={cx + Math.cos(a) * (rx + 18)} cy={cy + Math.sin(a) * (ry + 16)} rx={30 + rnd(i) * 16} ry={18 + rnd(i + 2) * 8} fill={i % 3 ? "#cbd5e1" : "#e2e8f0"} stroke="#64748b" strokeWidth={4} />; })}
      {[[cx - 520, cy + 210], [cx + 470, cy - 220]].map(([lx, ly], i) => <g key={i}><ellipse cx={lx} cy={ly} rx={58} ry={24} fill="#4ade80" stroke="#15803d" strokeWidth={4} /><circle cx={lx + 10} cy={ly - 8} r={13} fill="#f9a8d4" stroke="#db2777" strokeWidth={3} /></g>)}
    </SVG>
    {real && <Lean x={real.x ?? 330} y={real.y ?? 1060} deg={lean}><Character id="garju" x={330} y={1060} size={0.95} mood="surprised" look={[1, 0.6]} {...real} /></Lean>}
    {children}
  </AbsoluteFill>;
};

/** Words bouncing back off the cliff: copies appear one after another, moving left and shrinking. */
export const Echo: React.FC<{ text: string; x?: number; y?: number; at: number; n?: number; size?: number; gap?: number; dx?: number; color?: string }> = ({ text, x = 1480, y = 300, at, n = 3, size = 96, gap = 16, dx = -300, color = "#e0e7ff" }) => {
  const f = useCurrentFrame(); if (f < at) return null;
  return <>{Array.from({ length: n }, (_, k) => { const t0 = at + k * gap; if (f < t0) return null; const p = ease(f, t0, 30);
    return <div key={k} style={{ ...FULL, opacity: (1 - k * 0.22) * (0.4 + 0.6 * p) }}><T x={x + dx * k * (0.6 + 0.4 * p)} y={y + k * 70} size={Math.round(size * (1 - k * 0.18))} color={color} stroke rotate={k % 2 ? 4 : -4}>{text}</T></div>; })}</>;
};
/** Sound arcs coming out of a mouth (dir 1 = to the right). */
export const RoarArcs: React.FC<{ x: number; y: number; at?: number; dir?: 1 | -1; s?: number; c?: string }> = ({ x, y, at = 0, dir = 1, s = 1, c = "#fde047" }) => {
  const f = useCurrentFrame(); if (f < at) return null;
  return <SVG>{Array.from({ length: 4 }, (_, i) => { const t = (((f - at) / 22) + i / 4) % 1; const r = (60 + t * 360) * s; return <path key={i} d={`M${x + dir * r * 0.5} ${y - r * 0.7} Q${x + dir * r} ${y} ${x + dir * r * 0.5} ${y + r * 0.7}`} stroke={c} strokeWidth={14 * s * (1 - t * 0.6)} fill="none" strokeLinecap="round" opacity={1 - t} />; })}</SVG>;
};
/** Soft white dreamy edges (a memory / an idea). */
export const Memory: React.FC = () => <div style={{ ...FULL, background: "radial-gradient(ellipse at 50% 45%, rgba(255,255,255,0) 55%, rgba(255,255,255,0.85) 100%)" }} />;
/** Scale a full 1920x1080 picture into a w-wide box (for thought bubbles). */
export const Mini: React.FC<{ w: number; children: React.ReactNode; cx?: number; cy?: number; s?: number }> = ({ w, children, cx = 960, cy = 540, s = 1 }) => { const k = (w / W) * s; return <div style={{ position: "absolute", left: w / 2 - cx * k, top: (H * (w / W)) / 2 - cy * k, width: W, height: H, transform: `scale(${k})`, transformOrigin: "0 0" }}>{children}</div>; };

/* ============================== shot helpers ============================== */
/** Pebble Hill two-shot: someone on the left (Rocky by default), Garju on the right. */
export const Duel: React.FC<{ g?: Who; r?: Who | false; t?: Tm; children?: React.ReactNode; front?: React.ReactNode }> = ({ g = {}, r = {}, t = "morning", children, front }) => (
  <PebbleTop t={t}>
    {r && <Rocky x={640} look={[1, -0.3]} {...r} />}
    <Garju x={1250} look={[-1, 0.3]} {...g} />
    {front}{children}
  </PebbleTop>
);
/** The friends under the old oak (afternoon). Pass overrides per friend. */
const Meet: React.FC<{ p?: Who; b?: Who; d?: Who; m?: Who; tu?: Who; r?: Who; children?: React.ReactNode }> = ({ p = {}, b = {}, d = {}, m = {}, tu = {}, r = {}, children }) => (
  <Meadow t="aft" peb>
    <Character id="tula" x={520} y={GY} size={0.5} look={[1, -0.1]} {...tu} />
    <Character id="pip" x={760} y={GY} size={0.5} look={[1, 0]} {...p} />
    <Character id="bobo" x={990} y={GY} size={0.56} look={[1, 0]} {...b} />
    <Character id="deer" x={1250} y={GY} size={0.5} face="left" look={[-1, 0]} {...d} />
    <Character id="mimi" x={1460} y={GY} size={0.48} face="left" look={[-1, 0]} {...m} />
    <Character id="rocky" x={1680} y={GY} size={0.5} face="left" look={[-1, 0]} {...r} />
    {children}
  </Meadow>
);
/** Echo Pond wide: Rocky and Garju on the far bank (mirrored in the water). */
export const GX = 820, RX = 520, PS = 0.5;
export const Pond: React.FC<{ g?: Who | false; r?: Who | false; glean?: number; extra?: React.ReactNode; front?: React.ReactNode; ripple?: [number, number, number]; wave?: number; children?: React.ReactNode }> = ({ g = {}, r = {}, glean = 0, extra, front, ripple, wave, children }) => (
  <EchoPond bank={<>{r && <Character id="rocky" x={RX} y={BANK} size={0.36} look={[1, -0.2]} {...r} />}{g && <Lean x={g.x ?? GX} y={BANK} deg={glean}><Character id="garju" x={GX} y={BANK} size={PS} face="right" look={[0.6, 0.5]} {...g} /></Lean>}{extra}</>} front={front} ripple={ripple} wave={wave}>{children}</EchoPond>
);
/** Garju standing / sitting in the pond: feet at y, water line wl. */
export const InPond: React.FC<{ g?: Who; y?: number; wl?: number; drips?: number }> = ({ g = {}, y = 770, wl = 742, drips = 0 }) => {
  const x = g.x ?? 900, s = g.size ?? 0.52;
  return <><Character id="garju" x={x} y={y} size={s} face="right" look={[-0.6, 0]} {...g} />{drips > 0 && <Drips x={x} y={y - 380 * s} w={260 * s * 2} h={300} n={8} o={drips} />}<WaterFront wl={wl} x={x} w={620} /></>;
};

/* ============================== scenes ============================== */
// 0  Bobo: "Little explorers, does the biggest, loudest roar really make you a king?"  (the big moment at once: the roar at Echo Pond)
const S0 = () => { const { at, sec, frame } = useLine(); const [mx, my] = mouthOf(GX, BANK, PS); return <>
  <Pond g={{ mood: "excited", talk: true, at: sec(0.05), look: [1, 0.4] }} r={{ pose: "cover", mood: "surprised", earTilt: 40, at: sec(0.05) }} />
  <RoarArcs x={mx + 40} y={my} at={0} s={0.9} />
  <Echo text="ROAR!" x={1560} y={190} at={sec(0.4)} n={3} size={120} gap={14} dx={-170} />
  <T x={560} y={110} size={78} bg="#7c3aed" rotate={-2} at={sec(0.05)}>The BIGGEST roar...</T>
  <Pop at={at("king")}><T x={600} y={250} size={96} color="#fde047" stroke rotate={2}>...makes a KING?</T></Pop>
  {frame >= at("king") && <Icon name="crown" x={1000} y={250} size={120} color="#facc15" at={at("king")} rotate={Math.sin(frame / 10) * 8} />}
</>; };

// 1  greeting
const S1 = () => { const { at, sec, frame } = useLine(); return <>
  <Meadow t="morning" />
  <TitleSign x={1300} y={300} at={sec(0.05)} />
  <Character id="bobo" x={560} y={GY} size={0.84} mood="excited" pose={frame >= at("ready") ? "cheer" : "wave"} look={[0.3, 0.2]} at={sec(0.05)} jump={at("begin")} />
  <T x={1300} y={640} size={66} bg="#2563eb" rotate={2} at={at("explorers")}>Hello, little explorers!</T>
  <Sparkles x={560} y={300} at={at("begin")} spread={300} count={10} color="#fef08a" />
</>; };

// 2  Bobo: "Today's story is a Panchatantra tale, about a clever rabbit and a roaring lion!"
const S2 = () => { const { at, frame } = useLine(); const [mx, my] = mouthOf(1500, GY, 0.66); return <>
  <Meadow t="morning" />
  <Character id="bobo" x={380} y={GY} size={0.8} mood="excited" pose="point" look={[1, -0.2]} />
  <Pop at={at("panchatantra")}><T x={1100} y={120} size={88} bg="#b45309" rotate={-3}>A Panchatantra tale</T></Pop>
  <Rocky x={930} at={at("rabbit")} mood="happy" pose="wave" look={[1, 0]} />
  <Pop at={at("rabbit")}><T x={930} y={380} size={70} bg="#64748b" rotate={-2}>a clever rabbit</T></Pop>
  <Garju x={1500} size={0.66} at={at("lion")} mood="excited" talk={frame >= at("roaring") && frame < at("roaring") + 40} look={[-1, 0]} />
  {frame >= at("roaring") && frame < at("roaring") + 50 && <RoarArcs x={mx - 40} y={my} at={at("roaring")} dir={-1} s={0.6} />}
  <Pop at={at("lion")}><T x={1500} y={250} size={70} color="#fde047" stroke rotate={2}>and a roaring lion!</T></Pop>
</>; };

// 3  "One bright morning, a big lion came to Hoppleberry Hill."
const S3 = () => { const { at, frame, dur } = useLine(); const p = ease(frame, at("lion") - 10, Math.min(110, dur - at("lion") + 10)); return <>
  <Meadow t="morning">
    <Character id="pip" x={300} y={GY} size={0.46} mood={frame >= at("lion") ? "surprised" : "happy"} look={[1, -0.2]} earTilt={frame >= at("lion") ? 25 : 0} />
    <Garju x={mix(2200, 1350, p)} walk={p > 0 && p < 1} mood="happy" look={[-1, -0.2]} />
  </Meadow>
  <Pop at={at("bright")}><T x={620} y={110} size={80} bg="#f59e0b" rotate={-2}>One bright morning...</T></Pop>
  <Pop at={at("hoppleberry")}><T x={760} y={250} size={84} bg="#16a34a" rotate={2}>Hoppleberry Hill</T></Pop>
</>; };

// 4  "His name was Garju. He had a golden mane and a loud, loud roar."
const S4 = () => { const { at, frame, dur } = useLine(); const roaring = frame >= at("roar") && frame < at("roar") + 50; const [mx, my] = mouthOf(1300, GY, GS); return <>
  <Focus x={1300} y={500} to={1.35} tx={1380} ty={560} dur={dur}><Meadow t="morning"><Garju x={1300} mood={roaring ? "excited" : "happy"} talk={roaring} pose={frame >= at("mane") && !roaring ? "wave" : "idle"} look={[-0.5, 0]} /></Meadow></Focus>
  {roaring && <RoarArcs x={mx - 70} y={my - 30} at={at("roar")} dir={-1} s={0.8} />}
  <Pop at={at("garju")}><T x={460} y={170} size={120} color="#fbbf24" stroke rotate={-3}>Garju</T></Pop>
  <Pop at={at("mane")}><T x={460} y={360} size={84} bg="#c2560c" rotate={2}>Golden mane!</T></Pop>
  <Pop at={at("roar")}><Shake at={at("roar")}><T x={460} y={530} size={92} color="#fde047" stroke rotate={-2}>Loud, loud roar!</T></Shake></Pop>
</>; };

// 5  "Garju climbed to the top of Pebble Hill and looked all around."
const S5 = () => { const { at, frame } = useLine(); const p = ease(frame, 0, Math.max(30, at("looked") - 4)); const lk = frame >= at("looked") ? Math.sin((frame - at("looked")) / 14) : -1; return <>
  <PebbleTop t="morning"><Garju x={mix(380, 1180, p)} y={mix(GY + 170, GY, p)} walk={p < 1} face={p < 1 || lk < 0 ? "right" : "left"} mood="happy" look={[Math.abs(lk), -0.3]} /></PebbleTop>
  <Pop at={at("pebble")}><T x={700} y={130} size={92} bg="#64748b" rotate={-2}>Pebble Hill</T></Pop>
  <Pop at={at("around")}><T x={700} y={280} size={76} color="#fef9c3" stroke rotate={2}>Look all around!</T></Pop>
</>; };

// 6  Garju: "What a lovely place! I think I'll be the king here."
const S6 = () => { const { at, frame } = useLine(); return <>
  <PebbleTop t="morning"><Garju x={1200} mood="excited" pose={frame >= at("king") ? "cheer" : "open"} look={[-0.6, -0.4]} /></PebbleTop>
  <Pop at={at("lovely")}><T x={560} y={140} size={84} bg="#16a34a" rotate={-2}>What a lovely place!</T></Pop>
  <Thought x={560} y={430} w={440} h={300} at={at("king")} tail={[1000, 420]}><Icon name="crown" x={220} y={140} size={190} color="#facc15" /><div style={{ position: "absolute", left: 0, right: 0, top: 226, textAlign: "center", fontFamily: "Rubik", fontWeight: 900, fontSize: 56, color: "#7c3aed" }}>King Garju?</div></Thought>
</>; };

// 7  "Then he took a big breath and roared. ROAR!"
const S7 = () => { const { at, frame } = useLine(); const inh = ease(frame, at("breath"), 24) * (1 - ease(frame, at("roared"), 8)); const r = frame >= at("roared"); const [mx, my] = mouthOf(1200, GY, GS); return <>
  <PebbleTop t="morning" leaves={r ? 1.4 : 0}><Shake at={at("roar")} amount={r ? 6 : 0} dur={40}><Garju x={1200} size={GS * (1 + inh * 0.06)} mood={r ? "excited" : "neutral"} talk={r} pose={r ? "open" : "idle"} look={[-1, -0.2]} /></Shake></PebbleTop>
  {r && <RoarArcs x={mx - 80} y={my - 20} at={at("roared")} dir={-1} s={1.1} />}
  <Pop at={at("breath")}><T x={560} y={150} size={80} bg="#0ea5e9" rotate={-2}>A big breath...</T></Pop>
  <Pop at={at("roar")}><Shake at={at("roar")} amount={14}><T x={560} y={380} size={190} color="#fde047" stroke rotate={-5}>ROAR!</T></Shake></Pop>
</>; };

// 8  "The leaves shook. The birds flew up. Pip's ears went flat."
const S8 = () => { const { at, frame } = useLine(); const fl = ease(frame, at("birds"), 50); return <>
  <Meadow t="morning" shake={frame >= at("shook") ? 1.2 : 0.2}>
    <Character id="pip" x={760} y={GY} size={0.62} mood={frame >= at("flat") ? "surprised" : "worried"} earTilt={tw(frame, 5, 78, at("flat"), 10)} pose={frame >= at("flat") ? "cover" : "idle"} look={[1, -0.5]} />
  </Meadow>
  {frame >= at("birds") && [0, 1, 2].map((k) => { const bx = OAK_X - 120 + k * 120 + fl * (k - 1) * 200, by = 300 - fl * 380 + k * 20, flap = Math.sin(frame / 2 + k) * 12; return <svg key={k} width={120} height={100} viewBox="0 0 120 100" style={{ position: "absolute", left: bx - 60, top: by - 50, overflow: "visible" }}><ellipse cx={60} cy={56} rx={28} ry={22} fill={["#60a5fa", "#f472b6", "#facc15"][k]} stroke="#1e3a8a" strokeWidth={3} /><path d={`M48 50 Q30 ${30 - flap} 14 ${44 - flap} Q34 60 48 58 Z M72 50 Q90 ${30 - flap} 106 ${44 - flap} Q86 60 72 58 Z`} fill={["#93c5fd", "#f9a8d4", "#fde68a"][k]} stroke="#1e3a8a" strokeWidth={3} /><circle cx={70} cy={50} r={4} fill="#1e293b" /><path d="M84 54 L96 58 L84 62 Z" fill="#f97316" /></svg>; })}
  <Pop at={at("shook")}><Shake at={at("shook")}><T x={1580} y={140} size={84} color="#bbf7d0" stroke rotate={3}>Shake, shake!</T></Shake></Pop>
  <Pop at={at("birds")}><T x={1580} y={300} size={80} bg="#2563eb" rotate={-2}>Flap, flap!</T></Pop>
  <Pop at={at("flat")}><T x={360} y={240} size={84} bg="#db2777" rotate={-3}>Ears flat!</T></Pop>
</>; };

// 9  Garju: "Listen, everyone! I am the King of Hoppleberry Hill!"   (Garju on his boulder, everyone small below)
export const Crowd: React.FC<{ mood?: Mood; pose?: Pose }> = ({ mood = "worried", pose = "idle" }) => <>
  {[["tula", 230, 0.4], ["pip", 400, 0.4], ["mimi", 560, 0.38], ["deer", 720, 0.4], ["bobo", 880, 0.44], ["rocky", 1040, 0.4]].map(([id, x, s]) => <Character key={id as string} id={id as string} x={x as number} y={GY + 40} size={s as number} mood={mood} pose={id === "rocky" ? "think" : pose} look={[1, -0.8]} />)}
</>;
const S9 = () => { const { at, frame } = useLine(); return <>
  <PebbleTop t="morning"><Garju x={BOULDER_X} y={BOULDER_TOP + 10} size={0.58} mood="excited" pose={frame >= at("king") ? "cheer" : "open"} look={[-1, 0.6]} /><Crowd mood={frame >= at("king") ? "surprised" : "worried"} /></PebbleTop>
  <Pop at={at("listen")}><T x={640} y={140} size={92} color="#fde047" stroke rotate={-3}>"Listen, everyone!"</T></Pop>
  <Pop at={at("king")}><T x={640} y={300} size={80} bg="#7c3aed" rotate={2}>The KING of Hoppleberry Hill?</T></Pop>
</>; };

// 10  Garju: "Every morning, bring me a basket of your yummiest food!"
const S10 = () => { const { at, frame } = useLine(); return <>
  <PebbleTop t="morning"><Garju x={BOULDER_X} y={BOULDER_TOP + 10} size={0.58} mood="excited" pose="point" look={[-1, 0.6]} /><Crowd /></PebbleTop>
  <Pop at={at("morning")}><T x={640} y={130} size={88} bg="#f59e0b" rotate={-2}>Every morning!</T></Pop>
  {(["carrot", "honey", "berry"] as Food[]).map((k, i) => <Pop key={k} at={at("basket") + i * 6}><Basket x={420 + i * 300} y={520} s={0.95} kind={k} n={4} /></Pop>)}
  <Pop at={at("yummiest")}><T x={1020} y={250} size={84} color="#fde68a" stroke rotate={3}>Yummiest food!</T></Pop>
  {frame >= at("yummiest") && <Sparkles x={720} y={430} at={at("yummiest")} spread={300} color="#fde047" />}
</>; };

// 11  Garju: "Or I'll roar even louder!"
const S11 = () => { const { at, frame } = useLine(); const [mx, my] = mouthOf(BOULDER_X, BOULDER_TOP + 10, 0.58); return <>
  <PebbleTop t="morning" leaves={frame >= at("roar") ? 1 : 0}><Garju x={BOULDER_X} y={BOULDER_TOP + 10} size={0.58} mood="angry" pose="cheer" look={[-1, 0.5]} /><Crowd mood="worried" pose={frame >= at("louder") ? "cover" : "idle"} /></PebbleTop>
  {frame >= at("roar") && <RoarArcs x={mx - 60} y={my} at={at("roar")} dir={-1} s={0.8} />}
  <Pop at={at("louder")}><Shake at={at("louder")} amount={12}><T x={700} y={220} size={140} color="#fca5a5" stroke rotate={-4}>Even LOUDER!</T></Shake></Pop>
</>; };

// 12  "Little Deer hid behind a bush. Mimi hid behind Bobo."
const S12 = () => { const { at, frame } = useLine(); const dp = ease(frame, at("hid"), 16), mp = ease(frame, at("hid", 2), 16); return <>
  <Meadow t="morning" peb={false}>
    <Character id="deer" x={560 + dp * 40} y={GY + dp * 30} size={0.5} mood="worried" look={[1, -0.3]} />
    <Bush x={560} s={0.95} shake={frame >= at("bush") ? 1 : 0} />
    <Character id="mimi" x={1400 - mp * 90} y={GY} size={0.44} mood="worried" look={[1, -0.3]} />
    <Character id="bobo" x={1260} y={GY} size={0.6} mood="worried" look={[1, -0.3]} />
  </Meadow>
  <Pop at={at("bush")}><T x={560} y={160} size={80} bg="#15803d" rotate={-2}>Behind a bush!</T></Pop>
  <Pop at={at("bobo")}><T x={1320} y={160} size={80} bg="#2563eb" rotate={2}>Behind Bobo!</T></Pop>
</>; };

// 13  "So the next morning, Pip carried up a basket of crunchy carrots."
const S13 = () => { const { at, frame, dur } = useLine(); const p = ease(frame, 0, dur); const px = mix(300, 900, p), py = mix(GY + 140, GY, p); return <>
  <PebbleTop t="morning"><Character id="pip" x={px} y={py} size={0.52} mood="worried" pose="cheer" walk look={[1, -0.3]} /><Basket x={px} y={py - 590 * 0.52 + Math.sin(frame / 7) * 6} s={0.7} kind="carrot" n={5} /><Garju x={1400} mood="happy" look={[-1, 0.2]} /></PebbleTop>
  <Pop at={at("morning")}><T x={560} y={120} size={80} bg="#f59e0b" rotate={-2}>The next morning...</T></Pop>
  <Pop at={at("carrots")}><T x={560} y={260} size={84} color="#fdba74" stroke rotate={2}>Crunchy carrots!</T></Pop>
</>; };

// 14  "Garju gobbled them all up. Crunch, crunch! He didn't even say thank you."
const S14 = () => { const { at, frame } = useLine(); const n = Math.max(0, 5 - [at("gobbled"), at("crunch"), at("crunch", 2), at("crunch", 2) + 14, at("crunch", 2) + 28].filter((h) => frame >= h).length); return <>
  <Duel r={false} front={<><Character id="pip" x={600} y={GY} size={0.5} mood={frame >= at("thank") ? "sad" : "worried"} look={[1, -0.2]} /><Basket x={950} y={GY + 10} s={0.9} kind="carrot" n={n} /></>} g={{ mood: n > 0 ? "excited" : "happy", talk: frame >= at("gobbled") && n > 0, look: [-1, 0.6] }} />
  <Pop at={at("crunch")}><Shake at={at("crunch")}><T x={620} y={150} size={110} color="#fdba74" stroke rotate={-3}>Crunch!</T></Shake></Pop>
  <Pop at={at("crunch", 2)}><Shake at={at("crunch", 2)}><T x={1000} y={220} size={110} color="#fdba74" stroke rotate={3}>Crunch!</T></Shake></Pop>
  <Pop at={at("thank")}><T x={640} y={360} size={80} bg="#475569" rotate={-2}>No thank you?</T></Pop>
</>; };

// 15  "The next day, Bobo brought his honey. Slurp! Garju licked every jar."
const S15 = () => { const { at, frame } = useLine(); const done = frame >= at("every") ? 3 : frame >= at("slurp") ? 1 : 0; return <>
  <Duel r={false} front={<><Character id="bobo" x={600} y={GY} size={0.56} mood={done ? "sad" : "worried"} look={[1, -0.2]} />{[0, 1, 2].map((k) => <Item key={k} kind="honey" x={880 + k * 80} y={GY + 6} s={1.1} empty={k < done} />)}</>}
    g={{ mood: "excited", holding: "honey", pose: "hold", talk: frame >= at("slurp") && frame < at("slurp") + 40, look: [-0.5, 0.2] }} />
  <Pop at={at("honey")}><T x={600} y={140} size={84} bg="#d97706" rotate={-2}>Bobo's honey</T></Pop>
  <Pop at={at("slurp")}><Shake at={at("slurp")}><T x={1000} y={260} size={120} color="#fcd34d" stroke rotate={3}>SLURP!</T></Shake></Pop>
  <Pop at={at("every")}><T x={640} y={380} size={76} bg="#475569" rotate={-2}>Every jar!</T></Pop>
</>; };

// 16  "Then Tula brought her lettuce, and Mimi brought her berries."
const S16 = () => { const { at, frame } = useLine(); return <>
  <Duel r={false} front={<>
    <Character id="tula" x={420} y={GY} size={0.5} mood="worried" look={[1, -0.2]} at={at("tula") - 4} /><Basket x={620} y={GY + 10} s={0.8} kind="lettuce" n={3} />
    <Character id="mimi" x={820} y={GY} size={0.46} mood="worried" look={[1, -0.2]} at={at("mimi") - 4} />{frame >= at("berries") && <Basket x={1010} y={GY + 10} s={0.8} kind="berry" n={3} />}
  </>} g={{ x: 1420, mood: "excited", pose: "open", look: [-1, 0.5] }} />
  <Pop at={at("lettuce")}><T x={520} y={160} size={84} bg="#16a34a" rotate={-2}>Lettuce!</T></Pop>
  <Pop at={at("berries")}><T x={960} y={260} size={84} bg="#be123c" rotate={2}>Berries!</T></Pop>
</>; };

// 17  "Soon, Pip's carrot patch was empty. Bobo's honey shelf was bare."
const S17 = () => { const { at } = useLine(); return <>
  <Meadow t="noon" patch={0} peb={false}>
    <Character id="pip" x={760} y={GY} size={0.5} mood="sad" look={[-1, 0.4]} face="left" />
    <HoneyShelf x={1560} full={0} />
    <Character id="bobo" x={1300} y={GY} size={0.56} mood="sad" look={[1, -0.3]} />
  </Meadow>
  <Pop at={at("empty")}><T x={520} y={560} size={92} color="#fca5a5" stroke rotate={-3}>Empty!</T></Pop>
  <Pop at={at("bare")}><T x={1560} y={300} size={92} color="#fca5a5" stroke rotate={3}>Bare!</T></Pop>
</>; };

// 18  "Everyone's tummies were rumbling. Grumble, grumble!"
const S18 = () => { const { at, frame } = useLine(); return <>
  <Meadow t="noon" patch={0} peb={false}>
    {[["tula", 420, 0.5], ["pip", 640, 0.5], ["bobo", 860, 0.56], ["deer", 1080, 0.5], ["mimi", 1290, 0.46], ["rocky", 1500, 0.5]].map(([id, x, s], i) => <Shake key={id as string} at={at("grumble", 1 + (i % 2))} amount={frame >= at("grumble") ? 4 : 0} dur={30}><Character id={id as string} x={x as number} y={GY} size={s as number} mood="sad" pose="hold" look={[0, 0.6]} /></Shake>)}
  </Meadow>
  <Pop at={at("rumbling")}><T x={960} y={140} size={84} bg="#a16207" rotate={-2}>Rumbly tummies...</T></Pop>
  <Pop at={at("grumble")}><Shake at={at("grumble")}><T x={600} y={300} size={110} color="#fde68a" stroke rotate={-4}>Grumble!</T></Shake></Pop>
  <Pop at={at("grumble", 2)}><Shake at={at("grumble", 2)}><T x={1320} y={300} size={110} color="#fde68a" stroke rotate={4}>Grumble!</T></Shake></Pop>
</>; };

// 19  "That afternoon, the friends met under the old oak tree."
const S19 = () => { const { at, frame, dur } = useLine(); const p = ease(frame, 0, Math.min(90, dur)); return <>
  <Meet tu={{ x: mix(-200, 520, p), walk: p < 1 }} p={{ x: mix(-100, 760, p), walk: p < 1 }} b={{ x: mix(100, 990, p), walk: p < 1 }} d={{ x: mix(2100, 1250, p), walk: p < 1 }} m={{ x: mix(2200, 1460, p), walk: p < 1 }} r={{ x: mix(2400, 1680, p), walk: p < 1 }} />
  <Pop at={at("afternoon")}><T x={560} y={120} size={84} bg="#ea580c" rotate={-2}>That afternoon...</T></Pop>
  <Pop at={at("oak")}><T x={1500} y={120} size={80} bg="#15803d" rotate={2}>The old oak tree</T></Pop>
</>; };

// 20  Pip: "My carrots are all gone!"
const S20 = () => { const { at } = useLine(); return <>
  <Meet p={{ mood: "sad", pose: "open", look: [0.4, -0.2] }} b={{ mood: "sad", look: [-1, 0] }} tu={{ mood: "sad" }} d={{ mood: "sad" }} m={{ mood: "sad" }} r={{ mood: "thinking" }} />
  <Pop at={at("carrots")}><Item kind="carrot" x={760} y={330} s={2} rot={-20} /></Pop>
  <Pop at={at("gone")}><T x={760} y={150} size={96} color="#fca5a5" stroke rotate={-3}>All gone!</T></Pop>
</>; };

// 21  Bobo: "My honey too. And he never says please or thank you."
const S21 = () => { const { at } = useLine(); return <>
  <Meet b={{ mood: "sad", pose: "shrug", look: [0, -0.2] }} p={{ mood: "sad", look: [1, 0] }} tu={{ mood: "sad", look: [1, 0] }} d={{ mood: "sad" }} m={{ mood: "sad" }} r={{ mood: "thinking" }} />
  <Pop at={at("honey")}><T x={990} y={140} size={84} bg="#d97706" rotate={-2}>No more honey!</T></Pop>
  <Pop at={at("please")}><T x={620} y={300} size={80} color="#e9d5ff" stroke rotate={-3}>No please...</T></Pop>
  <Pop at={at("thank")}><T x={1380} y={300} size={80} color="#e9d5ff" stroke rotate={3}>No thank you!</T></Pop>
</>; };

// 22  Little Deer: "But what can we do? He's so big!"
const S22 = () => { const { at } = useLine(); return <>
  <Meet d={{ mood: "worried", pose: "open", look: [-0.4, -0.3] }} b={{ mood: "worried", look: [1, 0] }} p={{ mood: "worried", look: [1, 0] }} tu={{ mood: "sad", look: [1, 0] }} m={{ mood: "worried", look: [-1, 0] }} r={{ mood: "thinking", look: [-1, 0] }} />
  <Pop at={at("do")}><T x={760} y={140} size={84} bg="#7c3aed" rotate={-2}>What can we do?</T></Pop>
  <Thought x={1250} y={250} w={440} h={300} at={at("big")} tail={[1250, 470]}><Mini w={440} cx={1250} cy={480} s={1.4}><PebbleTop><Garju x={1250} size={0.9} mood="neutral" look={[-1, 0]} /></PebbleTop></Mini></Thought>
  <Pop at={at("big")}><T x={1620} y={420} size={92} color="#fde047" stroke rotate={4}>So BIG!</T></Pop>
</>; };

// 23  Mimi: "And so loud!"
const S23 = () => { const { at } = useLine(); return <>
  <Meet m={{ mood: "worried", pose: "cover", earTilt: 30, look: [-0.4, -0.3] }} d={{ mood: "worried", look: [1, 0] }} b={{ mood: "worried", look: [1, 0] }} p={{ mood: "worried", pose: "cover", earTilt: 60 }} tu={{ mood: "sad", look: [1, 0] }} r={{ mood: "thinking", look: [-1, 0] }} />
  <Pop at={at("loud")}><Shake at={at("loud")} amount={12}><T x={1460} y={200} size={130} color="#fca5a5" stroke rotate={-4}>So LOUD!</T></Shake></Pop>
</>; };

// 24  Tula: "Being big isn't everything. A calm, clever idea can be even better."
const S24 = () => { const { at, frame } = useLine(); return <>
  <Focus x={620} y={560} to={1.25} tx={700} ty={600} dur={60}><Meet tu={{ mood: "happy", pose: "point", look: [1, -0.3] }} p={{ mood: "neutral", look: [-1, 0] }} b={{ mood: "neutral", look: [-1, 0] }} d={{ look: [-1, 0] }} m={{ look: [-1, 0] }} r={{ mood: frame >= at("clever") ? "excited" : "thinking", look: [-1, 0] }} /></Focus>
  <Pop at={at("everything")}><T x={1300} y={130} size={80} bg="#15803d" rotate={-2}>Big isn't everything!</T></Pop>
  <Pop at={at("clever")}><Icon name="bulb" x={1100} y={330} size={160} color="#facc15" /></Pop>
  <Pop at={at("clever")}><T x={1460} y={330} size={84} color="#fde047" stroke rotate={3}>A calm, clever idea!</T></Pop>
  {frame >= at("clever") && <Sparkles x={1100} y={330} at={at("clever")} spread={160} color="#fde047" />}
</>; };

// 25  "Rocky the grey rabbit wiggled his nose. Tomorrow was his turn."
const S25 = () => { const { at, frame, dur } = useLine(); const wig = frame >= at("wiggled") && frame < at("wiggled") + 50 ? Math.sin(frame * 1.2) * 3 : 0; return <>
  <Focus x={1000} y={520} to={1.6} tx={760} ty={600} dur={dur}><Meadow t="aft"><Rocky x={1000 + wig} mood="thinking" look={[-0.4, -0.2]} /></Meadow></Focus>
  <Pop at={at("wiggled")}><T x={1450} y={180} size={92} color="#e2e8f0" stroke rotate={3}>Wiggle, wiggle!</T></Pop>
  <Cal x={1450} y={500} label="Rocky" at={at("tomorrow")} color="#64748b" />
  <Pop at={at("tomorrow")}><T x={1450} y={330} size={66} bg="#475569" rotate={-2}>Tomorrow...</T></Pop>
</>; };

// 26  Rocky: "Hmm. Let me think..."
const S26 = () => { const { at, frame } = useLine(); return <>
  <Focus x={1000} y={520} to={1.6} tx={760} ty={600}><Meadow t="aft"><Rocky x={1000} mood="thinking" pose="think" look={[0.4, -0.6]} /></Meadow></Focus>
  <Pop at={at("hmm")}><T x={1450} y={200} size={110} color="#ddd6fe" stroke rotate={-3}>Hmm...</T></Pop>
  {frame >= at("think") && [0, 1, 2].map((k) => <div key={k} style={{ position: "absolute", left: 1300 + k * 90, top: 400 - k * 40, width: 50 + k * 14, height: 50 + k * 14, borderRadius: "50%", background: "white", border: "6px solid #c7d2fe", opacity: (frame - at("think")) / 8 > k ? 1 : 0, transform: `scale(${1 + Math.sin(frame / 8 + k) * 0.08})` }} />)}
</>; };

// 27  "He thought about Echo Pond, below the tall grey cliff."
const S27 = () => { const { at } = useLine(); return <>
  <Meadow t="aft"><Rocky x={330} size={0.6} mood="thinking" pose="think" look={[1, -0.6]} /></Meadow>
  <Thought x={1160} y={400} w={1100} h={620} at={2} tail={[520, 380]}><Mini w={1100}><EchoPond t="noon" /></Mini></Thought>
  <Pop at={at("echo")}><T x={980} y={160} size={84} bg="#0284c7" rotate={-2}>Echo Pond</T></Pop>
  <Pop at={at("cliff")}><T x={1460} y={260} size={70} bg="#475569" rotate={3}>The tall grey cliff</T></Pop>
</>; };

// 28  "The water there was so still, it was like a mirror."  (a memory: Rocky sees himself in the still water)
const S28 = () => { const { at, frame } = useLine(); return <>
  <Focus x={700} y={600} to={1.3} tx={760} ty={540}><EchoPond bank={<Character id="rocky" x={700} y={BANK} size={0.42} mood={frame >= at("mirror") ? "excited" : "happy"} look={[0.2, 0.6]} />} /></Focus>
  <Memory />
  <Pop at={at("still")}><T x={1300} y={150} size={84} bg="#0284c7" rotate={-2}>So still...</T></Pop>
  <Pop at={at("mirror")}><T x={1300} y={300} size={96} color="#e0f2fe" stroke rotate={3}>Like a mirror!</T></Pop>
  {frame >= at("mirror") && <Sparkles x={760} y={760} at={at("mirror")} spread={200} color="#ffffff" />}
</>; };

// 29  "And if you shouted, the cliff shouted right back!"
const S29 = () => { const { at, frame } = useLine(); const [mx, my] = mouthOf(700, BANK, 0.42); return <>
  <EchoPond bank={<Character id="rocky" x={700} y={BANK} size={0.42} mood="excited" pose="cheer" talk={frame >= at("shouted") && frame < at("shouted") + 30} look={[1, -0.3]} />} />
  <Memory />
  <Pop at={at("shouted")}><T x={mx + 260} y={my - 60} size={88} color="#fde047" stroke rotate={-3}>"Hello!"</T></Pop>
  <Echo text="Hello!" x={1500} y={260} at={at("back")} n={3} size={84} gap={14} />
</>; };

// 30  Rocky: "Aha! I have an idea!"
const S30 = () => { const { at, frame } = useLine(); return <>
  <Focus x={1000} y={520} to={1.5} tx={800} ty={600}><Meadow t="aft"><Rocky x={1000} mood="excited" pose={frame >= at("idea") ? "cheer" : "point"} look={[0.2, -0.6]} jump={at("aha")} /></Meadow></Focus>
  <Pop at={at("aha")}><T x={1460} y={180} size={130} color="#fde047" stroke rotate={-4}>Aha!</T></Pop>
  <Pop at={at("idea")}><Icon name="bulb" x={1460} y={460} size={200} color="#facc15" /></Pop>
  {frame >= at("idea") && <Sparkles x={1460} y={460} at={at("idea")} spread={220} color="#fde047" count={9} />}
</>; };

// 31  "The next morning, Rocky did not hurry."
const S31 = () => { const { at, frame, dur } = useLine(); const p = ease(frame, 0, dur); return <>
  <Path t="morning" scroll={p * 120}><Rocky x={mix(560, 700, p)} y={GY + 20} walk={Math.floor(frame / 40) % 2 === 0} mood="happy" look={[1, -0.2]} /></Path>
  <Pop at={at("morning")}><T x={1200} y={140} size={84} bg="#f59e0b" rotate={-2}>The next morning...</T></Pop>
  <Pop at={at("hurry")}><T x={1200} y={290} size={96} color="#bbf7d0" stroke rotate={3}>No hurry!</T></Pop>
</>; };

// 32  "He hopped slowly. He smelled the daisies. He waved to a butterfly."
const S32 = () => { const { at, frame } = useLine(); const sniff = frame >= at("smelled") && frame < at("waved"); return <>
  <Path t="morning" scroll={160 + Math.min(frame, at("smelled")) * 0.6}><Lean x={760} y={GY + 20} deg={sniff ? 12 : 0}><Rocky x={760} y={GY + 20} walk={frame < at("smelled")} jump={frame < at("smelled") ? at("hopped") : undefined} mood={sniff ? "sleepy" : "happy"} pose={frame >= at("waved") ? "wave" : "idle"} look={[1, frame >= at("waved") ? -0.8 : 0.4]} /></Lean></Path>
  <Butterflies cx={1080} cy={360} at={at("butterfly") - 10} n={3} spread={120} />
  <Pop at={at("hopped")}><T x={520} y={150} size={80} bg="#64748b" rotate={-2}>Hop... hop...</T></Pop>
  <Pop at={at("smelled")}><T x={1000} y={130} size={84} color="#f9a8d4" stroke rotate={2}>Sniff! Ahh...</T></Pop>
  <Pop at={at("waved")}><T x={1480} y={170} size={80} bg="#a855f7" rotate={3}>Hi, butterfly!</T></Pop>
</>; };

// 33  "Up on Pebble Hill, Garju waited. His tummy rumbled. Grumble!"
const S33 = () => { const { at, frame } = useLine(); return <>
  <Duel r={false} t="noon" g={{ x: 1150, mood: frame >= at("rumbled") ? "angry" : "neutral", pose: frame >= at("rumbled") ? "hold" : "idle", look: [-1, 0] }} />
  <Pop at={at("waited")}><Icon name="clock" x={560} y={420} size={190} color="#3b82f6" rotate={Math.sin(frame / 6) * 10} /></Pop>
  <Pop at={at("waited")}><T x={560} y={170} size={84} bg="#475569" rotate={-2}>Wait... wait...</T></Pop>
  <Pop at={at("grumble")}><Shake at={at("grumble")} amount={12}><T x={1150} y={180} size={120} color="#fde68a" stroke rotate={4}>GRUMBLE!</T></Shake></Pop>
</>; };

// 34  "At last, Rocky hopped up with just one tiny carrot."
const S34 = () => { const { at, frame } = useLine(); const p = ease(frame, at("rocky") - 6, 60); return <>
  <Duel t="noon" r={{ x: mix(-150, 640, p), walk: p > 0 && p < 1, holding: "carrot", pose: "hold", mood: "happy" }} g={{ mood: "surprised", look: [-1, 0.4] }} />
  <Pop at={at("last")}><T x={600} y={150} size={84} bg="#0f766e" rotate={-2}>At last!</T></Pop>
  <Pop at={at("tiny")}><T x={960} y={320} size={88} color="#fdba74" stroke rotate={3}>One tiny carrot!</T></Pop>
</>; };

// 35  Garju: "You're late! And where is my big basket?"
const S35 = () => { const { at } = useLine(); return <>
  <Duel t="noon" r={{ holding: "carrot", pose: "hold", mood: "neutral" }} g={{ mood: "angry", pose: "point", look: [-1, 0.5] }} />
  <Pop at={at("late")}><Shake at={at("late")}><T x={700} y={160} size={120} color="#fca5a5" stroke rotate={-4}>LATE!</T></Shake></Pop>
  <Pop at={at("basket")}><T x={760} y={340} size={80} bg="#7c3aed" rotate={2}>Where's my basket?</T></Pop>
</>; };

// 36  Rocky: "Sorry I'm late, King Garju. I was down at Echo Pond."
const S36 = () => { const { at } = useLine(); return <>
  <Duel t="noon" r={{ holding: "carrot", pose: "open", mood: "happy" }} g={{ mood: "angry", look: [-1, 0.5] }} />
  <Pop at={at("sorry")}><T x={640} y={140} size={84} bg="#0f766e" rotate={-2}>"Sorry I'm late!"</T></Pop>
  <Thought x={430} y={330} w={420} h={240} at={at("echo")} tail={[600, 470]}><Mini w={420}><EchoPond /></Mini></Thought>
</>; };

// 37  Rocky: "And guess what? There's a lion there who roars just as loud as you!"
const S37 = () => { const { at, frame } = useLine(); return <>
  <Duel t="noon" r={{ pose: "point", mood: "excited", look: [-1, -0.2], face: "left" }} g={{ mood: frame >= at("lion") ? "surprised" : "angry", look: [-1, 0.5] }} />
  <Pop at={at("guess")}><T x={640} y={130} size={84} bg="#7c3aed" rotate={-2}>Guess what?</T></Pop>
  <Thought x={360} y={420} w={420} h={280} at={at("lion")} tail={[560, 500]}><Mini w={420} cx={GX} cy={560} s={1.6}><Pond r={false} g={{ mood: "angry" }} /></Mini></Thought>
  <Pop at={at("loud")}><T x={980} y={290} size={80} color="#fde047" stroke rotate={3}>Just as LOUD!</T></Pop>
</>; };

// 38  Garju: "Another lion? Nobody roars as loud as me!"
const S38 = () => { const { at, frame } = useLine(); return <>
  <Duel t="noon" r={{ mood: "neutral", look: [1, -0.3] }} g={{ mood: frame >= at("nobody") ? "angry" : "surprised", pose: frame >= at("nobody") ? "cheer" : "shrug", look: [-1, 0.3] }} />
  <Pop at={at("another")}><T x={640} y={150} size={96} color="#fde047" stroke rotate={-3}>ANOTHER lion?!</T></Pop>
  <Pop at={at("nobody")}><Shake at={at("nobody")}><T x={720} y={320} size={84} bg="#b91c1c" rotate={2}>Nobody is louder!</T></Shake></Pop>
</>; };

// 39  Garju: "Show me this lion, right now!"
const S39 = () => { const { at, frame } = useLine(); return <>
  <Duel t="noon" r={{ mood: "happy", look: [1, -0.3] }} g={{ mood: "angry", pose: "point", jump: at("now"), look: [-1, 0.3] }} />
  <Pop at={at("show")}><T x={640} y={150} size={110} color="#fca5a5" stroke rotate={-3}>Show me!</T></Pop>
  <Pop at={at("now")}><Shake at={at("now")}><T x={700} y={320} size={96} bg="#b91c1c" rotate={2}>Right NOW!</T></Shake></Pop>
  {frame >= at("now") && <Sparkles x={1250} y={780} at={at("now")} spread={200} color="#a8a29e" />}
</>; };

// 40  "Rocky led him down to Echo Pond, under the tall grey cliff."
const S40 = () => { const { at, frame, dur } = useLine(); const p = ease(frame, 0, dur); return <>
  <Path t="noon" scroll={p * 900} sign={ease(frame, at("echo"), 16)}>
    <Rocky x={mix(500, 1000, p)} y={GY + 20} walk mood="happy" look={[1, -0.2]} jump={at("led")} />
    <Garju x={mix(-100, 560, p)} y={GY + 20} size={0.66} face="right" walk mood="angry" look={[1, 0.2]} />
  </Path>
  <Pop at={at("echo")}><T x={1460} y={150} size={84} bg="#0284c7" rotate={2}>To Echo Pond!</T></Pop>
</>; };

// 41  Rocky: "Have a look, King Garju."
const S41 = () => { const { at } = useLine(); return <>
  <Focus x={700} y={560} to={1.35} tx={760} ty={560} dur={40}><Pond r={{ pose: "point", mood: "happy", look: [1, 0.6] }} g={{ mood: "angry", look: [0.2, 0.8] }} /></Focus>
  <Pop at={at("look")}><T x={1400} y={160} size={92} bg="#0f766e" rotate={-2}>Have a look!</T></Pop>
</>; };

// 42  "Garju peeked into the still, shiny water."
const S42 = () => { const { at, frame } = useLine(); return <>
  <PondView lean={tw(frame, 0, 16, 0, 40)} water={{ show: ease(frame, at("water"), 40) * 0.25 }} real={{ mood: "neutral", look: [1, 0.7] }} />
  <Pop at={at("peeked")}><T x={1170} y={110} size={84} bg="#0284c7" rotate={-2}>Peek...</T></Pop>
  <Pop at={at("shiny")}><T x={1580} y={860 - 120} size={76} color="#e0f2fe" stroke rotate={3}>Still and shiny</T></Pop>
  {frame >= at("shiny") && <Sparkles x={1170} y={500} at={at("shiny")} spread={300} color="#ffffff" />}
</>; };

// 43  "A big lion with a golden mane peeked back at him!"
const S43 = () => { const { at, frame } = useLine(); return <>
  <PondView lean={16} water={{ show: ease(frame, at("big"), 24), mood: frame >= at("back") ? "surprised" : "neutral" }} real={{ mood: frame >= at("back") ? "surprised" : "neutral", look: [1, 0.7] }} />
  <Pop at={at("lion")}><T x={1170} y={110} size={92} color="#fde047" stroke rotate={-3}>A big lion?!</T></Pop>
  <Pop at={at("back")}><T x={1690} y={300} size={80} bg="#c2560c" rotate={4}>Peek!</T></Pop>
</>; };

// 44  "Garju frowned. The lion in the water frowned too."
const S44 = () => { const { at, frame } = useLine(); return <>
  <PondView lean={16} water={{ mood: frame >= at("frowned", 2) ? "angry" : "surprised" }} real={{ mood: frame >= at("frowned") ? "angry" : "surprised", look: [1, 0.7] }} />
  <Pop at={at("frowned")}><T x={330} y={260} size={92} color="#fca5a5" stroke rotate={-4}>Frown!</T></Pop>
  <Pop at={at("frowned", 2)}><T x={1700} y={180} size={92} color="#fca5a5" stroke rotate={4}>Frown!</T></Pop>
</>; };

// 45  Garju: "Hey, you! I am the king here!"
const S45 = () => { const { at } = useLine(); return <>
  <Focus x={760} y={560} to={1.3} tx={760} ty={560}><Pond r={{ mood: "worried", look: [1, -0.2] }} g={{ mood: "angry", pose: "point", look: [0.4, 0.8] }} /></Focus>
  <Pop at={at("hey")}><T x={1380} y={150} size={110} color="#fde047" stroke rotate={-3}>"Hey, you!"</T></Pop>
  <Pop at={at("king")}><T x={1400} y={320} size={84} bg="#7c3aed" rotate={2}>I am the king here!</T></Pop>
</>; };

// 46  'And the cliff called back, "King here! King here!"'
const S46 = () => { const { at, frame } = useLine(); return <>
  <Pond r={{ mood: "surprised", look: [1, -0.4] }} g={{ mood: frame >= at("king") ? "surprised" : "angry", look: [1, -0.4], earTilt: frame >= at("king") ? -10 : 0 }} />
  <Echo text="King here!" x={1480} y={220} at={at("king")} n={2} size={92} gap={12} dx={-360} />
  <Echo text="King here!" x={1500} y={420} at={at("king", 2)} n={2} size={80} gap={12} dx={-360} />
  <Waves x={1460} y={330} at={at("called")} color="#e0e7ff" size={420} count={3} period={40} />
</>; };

// 47  "Garju made a grumpy face. So did the water lion!"
const S47 = () => { const { at, frame } = useLine(); return <>
  <PondView lean={18} water={{ mood: frame >= at("so") ? "angry" : "surprised", look: [-0.6, -0.6] }} real={{ mood: "angry", look: [1, 0.7] }} />
  <Pop at={at("grumpy")}><T x={330} y={240} size={92} bg="#b91c1c" rotate={-3}>Grumpy face!</T></Pop>
  <Pop at={at("so")}><T x={1700} y={170} size={84} color="#fca5a5" stroke rotate={3}>Same face!</T></Pop>
</>; };

// 48  Garju: "Oh yeah? Well, listen to THIS!"
const S48 = () => { const { at, frame } = useLine(); const inh = ease(frame, at("listen"), 30); return <>
  <Focus x={760} y={540} to={1.4} tx={760} ty={560}><Pond r={{ mood: "worried", pose: frame >= at("this") ? "cover" : "idle", earTilt: frame >= at("this") ? 40 : 0, look: [1, -0.3] }} g={{ size: PS * (1 + inh * 0.06), mood: "angry", pose: "shrug", look: [0.6, 0.6] }} /></Focus>
  <Pop at={at("yeah")}><T x={1400} y={150} size={96} color="#fde047" stroke rotate={-3}>"Oh yeah?"</T></Pop>
  <Pop at={at("this")}><T x={1400} y={320} size={92} bg="#b91c1c" rotate={2}>Listen to THIS!</T></Pop>
</>; };

// 49  "He took his biggest breath, and roared his loudest roar. ROAR!"
const S49 = () => { const { at, frame } = useLine(); const r = frame >= at("roared"); const [mx, my] = mouthOf(GX, BANK, PS); return <>
  <Shake at={at("roar", 2)} amount={r ? 5 : 0} dur={40}><Pond r={{ mood: "surprised", pose: "cover", earTilt: 50, look: [1, -0.3] }} g={{ mood: r ? "excited" : "neutral", talk: r, pose: r ? "open" : "idle", size: PS * (1 + ease(frame, at("breath"), 20) * 0.05 * (r ? 0 : 1)), look: [1, 0.2] }} ripple={r ? [1000, 720, 1] : undefined} /></Shake>
  {r && <RoarArcs x={mx + 60} y={my} at={at("roared")} s={1} />}
  <Pop at={at("breath")}><T x={480} y={140} size={80} bg="#0ea5e9" rotate={-2}>Biggest breath...</T></Pop>
  <Pop at={at("roar", 2)}><Shake at={at("roar", 2)} amount={14}><T x={1200} y={260} size={180} color="#fde047" stroke rotate={-5}>ROAR!</T></Shake></Pop>
</>; };

// 50  "The cliff roared back, even louder! ROAR... roar... roar..."
const S50 = () => { const { at, frame } = useLine(); const hit = frame >= at("roared"); return <>
  <Pond glean={hit ? -6 - wob(frame, at("roared"), 4) : 0} r={{ mood: "surprised", pose: "cover", earTilt: 50, look: [1, -0.3] }} g={{ mood: hit ? "surprised" : "excited", look: [1, -0.3], earTilt: hit ? -20 : 0 }} ripple={[1000, 720, 1]} />
  {hit && <RoarArcs x={1300} y={330} at={at("roared")} dir={-1} s={1.1} c="#e0e7ff" />}
  <Pop at={at("louder")}><T x={520} y={130} size={84} bg="#475569" rotate={-2}>Even LOUDER!</T></Pop>
  {[["ROAR!", 1460, 260, 150], ["roar...", 1240, 400, 110], ["roar...", 1020, 520, 84]].map(([w, x, y, s], i) => <Pop key={i} at={at("roar", i + 1)}><Shake at={at("roar", i + 1)}><T x={x as number} y={y as number} size={s as number} color="#e0e7ff" stroke rotate={i % 2 ? 4 : -4}>{w as string}</T></Shake></Pop>)}
</>; };

// 51  "Garju leaned closer, and closer, and... splash!"
const S51 = () => { const { at, frame } = useLine(); const lean = frame < at("splash") ? tw(frame, 0, 14, at("leaned"), 30) + tw(frame, 0, 14, at("closer", 2), 24) : 0;
  const sp = ease(frame, at("splash"), 14); const inWater = frame >= at("splash");
  return <>
  <Pond glean={lean} r={{ mood: inWater ? "surprised" : "worried", look: [1, inWater ? 0.8 : 0.2] }} g={inWater ? false : { mood: "angry", look: [1, 0.9] }}
    front={inWater ? <InPond g={{ x: mix(GX + 40, 900, sp), size: 0.52, mood: "surprised", look: [0, -0.5] }} y={mix(640, 770, sp)} wl={742} /> : null} ripple={inWater ? [900, 760, 1] : undefined} />
  <Splash x={900} y={740} p={clamp01((frame - at("splash")) / 40)} s={1.2} />
  <Pop at={at("closer")}><T x={480} y={140} size={80} bg="#475569" rotate={-2}>Closer...</T></Pop>
  <Pop at={at("closer", 2)}><T x={520} y={280} size={80} bg="#475569" rotate={2}>...and closer...</T></Pop>
  <Pop at={at("splash")}><Shake at={at("splash")} amount={14}><T x={1300} y={240} size={170} color="#bae6fd" stroke rotate={-5}>SPLASH!</T></Shake></Pop>
</>; };

// 52  "He slipped into the shallow water. It only came up to his knees."
const S52 = () => { const { at } = useLine(); return <>
  <Focus x={900} y={620} to={1.3} tx={900} ty={560}><Pond g={false} r={{ mood: "worried", look: [1, 0.6] }} front={<InPond g={{ mood: "surprised", look: [0, 0.6], wet: 0.5 }} />} ripple={[900, 770, 0.8]} /></Focus>
  <Pop at={at("shallow")}><T x={1450} y={150} size={84} bg="#0284c7" rotate={-2}>Shallow water</T></Pop>
  <Pop at={at("knees")}><T x={1450} y={320} size={84} color="#e0f2fe" stroke rotate={3}>Only knee-deep!</T></Pop>
</>; };

// 53  "Garju sat in the pond, dripping wet. His mane was flat and droopy."
const S53 = () => { const { at, frame } = useLine(); const sit = ease(frame, at("sat"), 20); const wet = ease(frame, at("mane"), 24); return <>
  <Focus x={900} y={620} to={1.3} tx={900} ty={560}><Pond g={false} r={{ mood: "worried", look: [1, 0.6] }} front={<InPond g={{ mood: "sad", look: [0, -0.4], wet: 0.5 + wet * 0.5 }} y={770 + sit * 70} wl={742} drips={frame >= at("dripping") ? 1 : 0} />} ripple={[900, 770, 0.6]} /></Focus>
  <Pop at={at("dripping")}><T x={1450} y={150} size={96} color="#bae6fd" stroke rotate={-3}>Drip, drip!</T></Pop>
  <Pop at={at("droopy")}><T x={1450} y={320} size={80} bg="#c2560c" rotate={2}>Flat and droopy!</T></Pop>
</>; };

// 54  Garju: "Where did that other lion go?"
const S54 = () => { const { at, frame } = useLine(); const lk = Math.sin(frame / 12); return <>
  <Focus x={900} y={620} to={1.3} tx={900} ty={560}><Pond g={false} r={{ mood: "neutral", look: [1, 0.6] }} front={<InPond g={{ mood: "surprised", look: [lk, 0.4], face: lk > 0 ? "right" : "left", wet: 1 }} y={840} wl={742} drips={0.6} />} ripple={[900, 770, 1]} wave={1} /></Focus>
  <Pop at={at("where")}><T x={1450} y={150} size={96} color="#fde047" stroke rotate={-3}>Where did he go?</T></Pop>
  <Pop at={at("lion")}><Icon name="question" x={1450} y={380} size={170} color="#7c3aed" rotate={Math.sin(frame / 8) * 10} /></Pop>
</>; };

// 55  "Slowly, the water went still again."
const S55 = () => { const { at, frame, dur } = useLine(); const calm = ease(frame, 0, dur); return <>
  <PondView lean={14} wave={1 - calm} water={{ show: 0.3 + calm * 0.7, wet: 1, mood: "surprised" }} real={{ mood: "neutral", wet: 1, look: [1, 0.7] }} />
  <Pop at={at("slowly")}><T x={1170} y={110} size={84} bg="#0284c7" rotate={-2}>Slowly...</T></Pop>
  <Pop at={at("still")}><T x={1680} y={300} size={80} color="#e0f2fe" stroke rotate={3}>Shh... still.</T></Pop>
</>; };

// 56  "Garju saw a wet, droopy lion, looking just as surprised as he was."
const S56 = () => { const { at } = useLine(); return <>
  <PondView lean={14} water={{ wet: 1, mood: "surprised", look: [-0.6, -0.6] }} real={{ mood: "surprised", wet: 1, look: [1, 0.7] }}><Drips x={330} y={520} w={300} h={260} n={7} /></PondView>
  <Pop at={at("wet")}><T x={1170} y={110} size={84} bg="#0284c7" rotate={-2}>A wet, droopy lion!</T></Pop>
  <Pop at={at("surprised")}><T x={1690} y={300} size={80} color="#fde047" stroke rotate={4}>Surprised!</T></Pop>
</>; };

// 57  Rocky: "That's you, King Garju. That's how you look and sound to us."
const S57 = () => { const { at, frame } = useLine(); return <>
  <Focus x={700} y={600} to={1.3} tx={760} ty={560}><Pond g={false} r={{ mood: "happy", pose: "open", look: [1, 0.6] }} front={<InPond g={{ mood: frame >= at("sound") ? "sad" : "surprised", look: [-1, -0.4], face: "left", wet: 1 }} y={840} wl={742} />} /></Focus>
  <Pop at={at("you")}><T x={1420} y={150} size={110} color="#fde047" stroke rotate={-3}>That's YOU!</T></Pop>
  <Pop at={at("look", 1)}><T x={1420} y={320} size={80} bg="#0f766e" rotate={2}>How you look and sound</T></Pop>
</>; };

// 58  "Garju lifted his paw. The water lion lifted its paw too."
const S58 = () => { const { at, frame } = useLine(); const a = tw(frame, 16, 150, at("lifted"), 14), b = tw(frame, 16, 150, at("lifted", 2), 14); return <>
  <PondView lean={14} water={{ wet: 1, mood: "surprised", arms: [16, b], look: [-0.6, -0.6] }} real={{ mood: "surprised", wet: 1, arms: [16, a], look: [1, 0.7] }} />
  <Pop at={at("lifted")}><T x={330} y={240} size={88} bg="#c2560c" rotate={-3}>Paw up!</T></Pop>
  <Pop at={at("lifted", 2)}><T x={1700} y={170} size={88} bg="#c2560c" rotate={3}>Paw up!</T></Pop>
</>; };

// 59  Garju: "That grumpy, shouting lion... is me?"
const S59 = () => { const { at, frame, dur } = useLine(); return <>
  <Focus x={900} y={560} to={1.7} tx={1150} ty={560} dur={dur}><Pond g={false} r={false} front={<InPond g={{ mood: frame >= at("me") ? "sad" : "surprised", look: [-0.6, -0.3], wet: 1 }} y={840} wl={742} />} /></Focus>
  <Thought x={430} y={330} w={460} h={330} at={at("grumpy")} tail={[700, 420]}><Mini w={460} cx={GX} cy={430} s={2.2}><Pond r={false} g={{ mood: "angry", talk: true }} /></Mini></Thought>
  <Pop at={at("me")}><T x={1500} y={170} size={110} color="#fde047" stroke rotate={3}>...is ME?</T></Pop>
</>; };

// 60  Garju: "Oh dear. No wonder everyone hides when I come."
const S60 = () => { const { at } = useLine(); return <>
  <Focus x={900} y={560} to={1.7} tx={1150} ty={560}><Pond g={false} r={false} front={<InPond g={{ mood: "sad", look: [-0.6, -0.3], wet: 1 }} y={840} wl={742} />} /></Focus>
  <Thought x={480} y={360} w={640} h={380} at={at("hides")} tail={[760, 420]}><Mini w={640} cx={960} cy={560}><Meadow peb={false}><Character id="deer" x={600} y={GY + 30} size={0.5} mood="worried" look={[1, -0.3]} /><Bush x={560} s={0.95} /><Character id="mimi" x={1310} y={GY} size={0.44} mood="worried" look={[1, -0.3]} /><Character id="bobo" x={1260} y={GY} size={0.6} mood="worried" look={[1, -0.3]} /></Meadow></Mini></Thought>
  <Pop at={at("dear")}><T x={1500} y={150} size={96} color="#fda4af" stroke rotate={3}>Oh dear...</T></Pop>
  <Pop at={at("hides")}><T x={480} y={620} size={76} bg="#475569" rotate={-2}>Everyone hides!</T></Pop>
</>; };

// 61  Garju: "I thought a king had to be the biggest and the loudest."
const S61 = () => { const { at, frame } = useLine(); return <>
  <Focus x={900} y={560} to={1.7} tx={1150} ty={560}><Pond g={false} r={false} front={<InPond g={{ mood: "sad", look: [-0.6, -0.6], wet: 1, pose: "shrug" }} y={840} wl={742} />} /></Focus>
  <Pop at={at("king")}><Icon name="crown" x={450} y={200} size={160} color="#facc15" rotate={Math.sin(frame / 12) * 6} /></Pop>
  <Pop at={at("biggest")}><T x={450} y={390} size={92} bg="#7c3aed" rotate={-3}>Biggest?</T></Pop>
  <Pop at={at("loudest")}><T x={450} y={560} size={92} bg="#b91c1c" rotate={3}>Loudest?</T></Pop>
</>; };

// 62  Rocky: "A real king doesn't take everything. A real king helps everyone."
const S62 = () => { const { at, frame } = useLine(); return <>
  <Focus x={700} y={600} to={1.3} tx={760} ty={560}><Pond g={false} r={{ mood: "happy", pose: frame >= at("helps") ? "open" : "idle", look: [1, 0.6] }} front={<InPond g={{ mood: frame >= at("helps") ? "thinking" : "sad", look: [-1, -0.5], face: "left", wet: 1 }} y={840} wl={742} />} /></Focus>
  <Pop at={at("real")}><T x={1420} y={150} size={84} bg="#0f766e" rotate={-2}>A real king...</T></Pop>
  <Pop at={at("helps")}><T x={1420} y={320} size={100} color="#fde047" stroke rotate={3}>HELPS everyone!</T></Pop>
  {frame >= at("helps") && <Hearts x={640} y={300} at={at("helps")} count={5} />}
</>; };

// 63  "Rocky held out his paw and helped the big lion out."
const S63 = () => { const { at, frame } = useLine(); const p = ease(frame, at("helped"), 50); return <>
  <Pond g={p >= 1 ? { x: 860, mood: "happy", wet: 1, look: [-1, 0], face: "left" } : false} r={{ mood: "happy", pose: "point", look: [1, 0.4], x: 600 }}
    front={p < 1 ? <InPond g={{ x: mix(900, 860, p), mood: "worried", look: [-1, -0.5], face: "left", wet: 1 }} y={mix(800, 640, p)} wl={742} /> : null} ripple={[900, 760, 1 - p]} />
  <Pop at={at("paw")}><T x={600} y={160} size={84} bg="#0f766e" rotate={-2}>A helping paw!</T></Pop>
  <Pop at={at("out")}><T x={1300} y={240} size={92} color="#fde047" stroke rotate={3}>Up you come!</T></Pop>
</>; };

// 64  "Bobo and the friends came running with a fluffy towel."
export const Friends: React.FC<{ p?: number; mood?: Mood }> = ({ p = 1, mood = "happy" }) => <>
  {[["pip", 160, 0.34], ["mimi", 260, 0.32], ["bobo", 380, 0.38], ["tula", 1020, 0.34], ["deer", 1110, 0.34]].map(([id, x, s], i) => <Character key={id as string} id={id as string} x={i < 3 ? mix(-200, x as number, p) : mix(1300, x as number, p)} y={BANK} size={s as number} mood={mood} walk={p < 1} face={i < 3 ? "right" : "left"} look={[i < 3 ? 1 : -1, 0]} />)}
</>;
const S64 = () => { const { at, frame } = useLine(); const p = ease(frame, at("running") - 10, 50); const tw2 = frame >= at("towel"); return <>
  <Pond g={{ x: 840, mood: tw2 ? "happy" : "sad", wet: 1, towel: tw2 ? "#f472b6" : undefined, look: [-1, 0], face: "left" }} r={{ x: 620, mood: "happy", look: [1, 0] }} extra={<Friends p={p} />} />
  <Pop at={at("friends")}><T x={520} y={150} size={84} bg="#2563eb" rotate={-2}>Here come the friends!</T></Pop>
  <Pop at={at("towel")}><T x={1300} y={260} size={92} bg="#db2777" rotate={3}>A fluffy towel!</T></Pop>
</>; };

// 65  Garju: "Friends, I'm sorry I was so bossy. Thank you for all that food."
const S65 = () => { const { at, frame } = useLine(); return <>
  <Focus x={700} y={480} to={1.45} tx={760} ty={560}><Pond g={{ x: 840, mood: frame >= at("thank") ? "happy" : "sad", wet: 0.7, towel: "#f472b6", look: [-1, 0], face: "left" }} r={{ x: 620, mood: "happy", look: [1, 0] }} extra={<Friends />} /></Focus>
  <Pop at={at("sorry")}><T x={1440} y={150} size={84} bg="#7c3aed" rotate={-2}>"I'm sorry!"</T></Pop>
  <Pop at={at("thank")}><T x={1440} y={320} size={92} color="#fde047" stroke rotate={3}>Thank you!</T></Pop>
  {frame >= at("thank") && <Hearts x={960} y={380} at={at("thank")} count={6} />}
</>; };

// 66  Garju: "From now on, I'll use my big paws to help!"
const S66 = () => { const { at, frame } = useLine(); return <>
  <Focus x={700} y={480} to={1.45} tx={760} ty={560}><Pond g={{ x: 840, mood: "excited", wet: 0.5, towel: "#f472b6", pose: frame >= at("paws") ? "cheer" : "open", look: [-0.5, -0.3], face: "left", jump: at("help") }} r={{ x: 620, mood: "excited", pose: "cheer", look: [1, -0.2] }} extra={<Friends mood="excited" />} /></Focus>
  <Pop at={at("paws")}><T x={1440} y={170} size={84} bg="#c2560c" rotate={-2}>Big paws...</T></Pop>
  <Pop at={at("help")}><T x={1440} y={330} size={110} color="#fde047" stroke rotate={3}>...to HELP!</T></Pop>
  {frame >= at("help") && <Sparkles x={960} y={420} at={at("help")} spread={260} color="#fde047" count={9} />}
</>; };

// 67  "And he did! He dug a brand new carrot patch for Pip."
const S67 = () => { const { at, frame, dur } = useLine(); const s = ease(frame, at("dug"), Math.max(30, dur - at("dug") - 10)); return <>
  <Meadow t="noon" patch={0} sprout={s} peb={false}>
    <Garju x={820} size={0.62} face="left" mood="happy" pose={frame >= at("dug") ? "hold" : "cheer"} arms={frame >= at("dug") ? [40 + Math.sin(frame / 3) * 30, 40 + Math.cos(frame / 3) * 30] : undefined} look={[-0.6, 0.7]} />
    <Character id="pip" x={1120} y={GY} size={0.5} face="left" mood="excited" jump={at("pip")} look={[-1, 0.2]} />
  </Meadow>
  <DirtFly x={560} y={790} at={at("dug")} />
  <Pop at={at("did")}><T x={1400} y={140} size={92} color="#fde047" stroke rotate={-3}>And he did!</T></Pop>
  <Pop at={at("dug")}><T x={500} y={230} size={92} bg="#92400e" rotate={-2}>Dig, dig!</T></Pop>
  <Pop at={at("patch")}><T x={1400} y={300} size={80} bg="#16a34a" rotate={3}>A new carrot patch!</T></Pop>
</>; };

// 68  "And he used his big voice to call everyone for lunch. Lunch time!"
const S68 = () => { const { at, frame } = useLine(); const p = ease(frame, at("everyone"), 60); const [mx, my] = mouthOf(1000, GY, 0.66); return <>
  <Meadow t="noon" patch={1} peb={false}>
    <Garju x={1000} size={0.66} face="left" mood="excited" pose="cheer" talk={frame >= at("lunch", 2) && frame < at("lunch", 2) + 50} look={[-0.6, -0.4]} />
    {[["tula", -200, 420], ["pip", -100, 620], ["mimi", 2100, 1360], ["deer", 2200, 1560], ["bobo", 2300, 1760]].map(([id, x0, x1], i) => <Character key={id as string} id={id as string} x={mix(x0 as number, x1 as number, p)} y={GY} size={0.46} face={i < 2 ? "right" : "left"} walk={p > 0 && p < 1} mood="excited" look={[i < 2 ? 1 : -1, 0]} />)}
  </Meadow>
  {frame >= at("lunch", 2) && <RoarArcs x={mx - 60} y={my} at={at("lunch", 2)} dir={-1} s={0.6} c="#fdba74" />}
  {frame >= at("lunch", 2) && <RoarArcs x={mx + 60} y={my} at={at("lunch", 2)} dir={1} s={0.6} c="#fdba74" />}
  <Pop at={at("voice")}><T x={560} y={150} size={80} bg="#c2560c" rotate={-2}>His big voice...</T></Pop>
  <Pop at={at("lunch", 2)}><Shake at={at("lunch", 2)}><T x={1300} y={220} size={130} color="#fde047" stroke rotate={3}>LUNCH TIME!</T></Shake></Pop>
</>; };

// 69  "They all had a picnic, and Garju said thank you for every bite."  (golden afternoon under the oak)
export const Picnic: React.FC<{ g?: Who; b?: Who; r?: Who; children?: React.ReactNode }> = ({ g = {}, b = {}, r = {}, children }) => (
  <Meadow t="aft" blanket peb>
    <Character id="tula" x={470} y={GY} size={0.46} look={[1, 0]} />
    <Character id="pip" x={660} y={GY} size={0.46} look={[1, 0]} />
    <Character id="bobo" x={850} y={GY} size={0.5} look={[1, 0]} {...b} />
    <Garju x={1120} y={GY} size={0.6} face="left" look={[-1, 0.2]} mood="happy" {...g} />
    <Character id="rocky" x={1390} y={GY} size={0.46} face="left" look={[-1, 0]} {...r} />
    <Character id="mimi" x={1560} y={GY} size={0.42} face="left" look={[-1, 0]} />
    <Character id="deer" x={1730} y={GY} size={0.44} face="left" look={[-1, 0]} />
    <Basket x={780} y={846} s={0.7} kind="carrot" n={4} /><Basket x={1000} y={846} s={0.7} kind="berry" n={3} /><Item kind="honey" x={1250} y={840} s={1.1} /><Item kind="lettuce" x={1520} y={840} s={1} />
    {children}
  </Meadow>
);
const S69 = () => { const { at, frame } = useLine(); return <>
  <Picnic g={{ mood: frame >= at("thank") ? "excited" : "happy", holding: "carrot", pose: "hold", talk: frame >= at("thank") && frame < at("thank") + 40 }} />
  <Pop at={at("picnic")}><T x={560} y={140} size={92} bg="#2563eb" rotate={-2}>Picnic time!</T></Pop>
  <Pop at={at("thank")}><T x={1200} y={250} size={84} color="#fde047" stroke rotate={3}>"Thank you!"</T></Pop>
  {frame >= at("bite") && <Hearts x={1120} y={420} at={at("bite")} count={5} />}
</>; };

// 70  Bobo: "Rocky, how did you know your idea would work?"
const S70 = () => { const { at } = useLine(); return <>
  <Focus x={1120} y={560} to={1.25} tx={1000} ty={560} dur={40}><Picnic b={{ mood: "thinking", pose: "point", look: [1, -0.1] }} r={{ mood: "happy", look: [-1, 0] }} g={{ look: [-1, 0.1] }} /></Focus>
  <Pop at={at("know")}><T x={960} y={160} size={96} bg="#7c3aed" rotate={-2}>How did you know?</T></Pop>
</>; };

// 71  Rocky: "I said a lion was at Echo Pond. I never said which lion!"
const S71 = () => { const { at, frame } = useLine(); return <>
  <Focus x={1120} y={560} to={1.25} tx={1000} ty={560}><Picnic r={{ mood: frame >= at("which") ? "excited" : "happy", pose: frame >= at("which") ? "cheer" : "open", look: [-1, -0.2] }} g={{ mood: frame >= at("which") ? "excited" : "happy", look: [1, 0], face: "right", talk: frame >= at("which") + 20 && frame < at("which") + 70 }} b={{ mood: "excited", look: [1, 0] }} /></Focus>
  <Thought x={420} y={310} w={480} h={340} at={at("echo")} tail={[760, 420]}><Mini w={480} cx={1170} cy={500} s={1.1}><PondView real={false} water={{ mood: "angry" }} /></Mini></Thought>
  <Pop at={at("which")}><T x={1460} y={170} size={110} color="#fde047" stroke rotate={3}>WHICH lion?</T></Pop>
  {frame >= at("which") + 20 && <T x={1460} y={330} size={76} color="#fdba74" stroke rotate={-2}>Ha ha ha!</T>}
</>; };

// 72  Bobo: "Being big and loud doesn't make you a king. Being kind does!"
const S72 = () => { const { at, frame } = useLine(); const kind = frame >= at("kind"); return <>
  <Picnic b={{ mood: "excited", pose: kind ? "cheer" : "open", look: [0.2, -0.2], jump: at("kind") }} g={{ mood: "happy", crown: kind, look: [-1, -0.1] }} />
  <Pop at={at("loud")}><T x={620} y={150} size={80} bg="#475569" rotate={-3} out={at("kind")}>Big and loud?</T></Pop>
  <Pop at={at("kind")}><T x={1080} y={150} size={96} bg="#db2777" rotate={-2}>Being KIND</T></Pop>
  <Pop at={at("does")}><T x={1100} y={300} size={110} color="#fde047" stroke rotate={2}>makes a KING!</T></Pop>
  {kind && <Hearts x={1120} y={420} at={at("kind")} count={6} />}
</>; };

// 73  Bobo: "And a calm, clever idea is stronger than the biggest roar."
const S73 = () => { const { at, frame } = useLine(); return <>
  <Picnic b={{ mood: "happy", pose: "point", look: [1, -0.2] }} r={{ mood: "excited", pose: "cheer", jump: at("clever") }} g={{ mood: "happy", crown: true, look: [1, 0], face: "right" }} />
  <Pop at={at("clever")}><Icon name="bulb" x={1390} y={330} size={150} color="#facc15" /></Pop>
  {frame >= at("clever") && <Sparkles x={1390} y={330} at={at("clever")} spread={160} color="#fde047" />}
  <Pop at={at("calm")}><T x={640} y={150} size={84} bg="#0f766e" rotate={-2}>A calm, clever idea</T></Pop>
  <Pop at={at("stronger")}><T x={760} y={300} size={92} color="#fde047" stroke rotate={2}>beats the BIGGEST roar!</T></Pop>
</>; };

// 74  Bobo: "So, little explorers... what makes a real king: a big roar, or a kind heart?"
const S74 = () => { const { at, frame } = useLine(); const [mx, my] = mouthOf(520, GY, 0.6); return <>
  <Meadow t="aft" peb={false}>
    <Garju x={520} size={0.6} face="right" mood={frame >= at("roar") ? "excited" : "neutral"} talk={frame >= at("roar") && frame < at("heart")} look={[1, -0.2]} />
    <Garju x={1440} size={0.6} face="left" mood="happy" crown={frame >= at("heart")} pose={frame >= at("heart") ? "open" : "idle"} look={[-1, -0.2]} />
    <Character id="bobo" x={980} y={GY} size={0.58} mood="happy" pose="shrug" look={[0, -0.2]} />
  </Meadow>
  {frame >= at("roar") && frame < at("heart") && <RoarArcs x={mx + 70} y={my} at={at("roar")} s={0.6} />}
  {frame >= at("heart") && <Hearts x={1440} y={330} at={at("heart")} count={5} />}
  <Pop at={at("king")}><T x={980} y={120} size={84} bg="#7c3aed" rotate={-2}>What makes a real king?</T></Pop>
  <Pop at={at("roar")}><T x={520} y={270} size={88} color="#fde047" stroke rotate={-3}>A big roar...</T></Pop>
  <Pop at={at("heart")}><T x={1440} y={270} size={88} color="#fda4af" stroke rotate={3}>...or a kind heart?</T></Pop>
</>; };

// 75  Bobo: "Bye-bye, little explorers! See you in the next story!"
const S75 = () => { const { at, sec } = useLine(); return <>
  <Picnic b={{ mood: "excited", pose: "wave", look: [0.2, -0.1] }} g={{ mood: "happy", crown: true, pose: "wave", look: [-0.2, -0.1] }} r={{ mood: "happy", pose: "wave" }} />
  <TitleSign x={960} y={260} scale={0.85} at={sec(0.05)} />
  <Pop at={at("bye-bye")}><T x={960} y={520} size={96} bg="#db2777" rotate={-2}>Bye-bye!</T></Pop>
</>; };

/* ---------- YouTube thumbnail art (no text): Garju peeking into the pond, his grumpy reflection, Rocky grinning ---------- */
const ThumbArt: React.FC = () => <>
  <div style={{ ...FULL, background: "#7cc96a" }} />
  <AbsoluteFill style={{ transform: "translate(330px, 60px) scale(0.92)", transformOrigin: "1170px 500px" }}><PondView real={false} water={{ mood: "angry", look: [-0.6, -0.4] }} /></AbsoluteFill>
  <div style={{ ...FULL, background: "linear-gradient(90deg, rgba(124,201,106,1) 0%, rgba(124,201,106,0.9) 30%, rgba(124,201,106,0) 52%)" }} />
  <Lean x={930} y={1130} deg={14}><Character id="garju" x={930} y={1130} size={0.82} mood="surprised" look={[1, -0.5]} /></Lean>
  <Character id="rocky" x={1820} y={1090} size={0.42} face="left" mood="excited" pose="point" look={[-1, -0.3]} />
</>;

export default episode({
  id: "x13",
  timing,
  world: "story",
  wide: true,
  accent: "#f6b73c",
  flags: {},
  thumb: { art: ThumbArt, title: "Who's the REAL king?", sub: "A lion meets... a lion?", side: "left", color: "#fde047" },
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27, S28, S29,
    S30, S31, S32, S33, S34, S35, S36, S37, S38, S39, S40, S41, S42, S43, S44, S45, S46, S47, S48, S49, S50, S51, S52, S53, S54, S55, S56, S57, S58, S59,
    S60, S61, S62, S63, S64, S65, S66, S67, S68, S69, S70, S71, S72, S73, S74, S75],
});
