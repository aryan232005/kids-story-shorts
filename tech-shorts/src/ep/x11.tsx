// x11: Bobo the Story Explorer, Episode 11: "Dholu the Singing Donkey | Panchatantra Full Story"  (16:9 long video, daily run 2026-12-26)
// PANCHATANTRA SERIES #6, retelling "The Musical Donkey" (the donkey who sang at night, and his wise jackal friend), kid-safe.
// Dholu, a fluffy grey donkey with a VERY big voice, and his wise friend Jaggu the jackal take a moonlit walk through the
// sleeping village and munch two cucumbers each in Granny Bear's garden (with her permission). The moon is so pretty that
// Dholu wants to sing. Jaggu kindly warns him (everyone is asleep, his voice is very loud, try a whisper song or save it for
// the morning), but Dholu is sure everyone will love it. Jaggu waits on the far hill with his ears covered; Dholu sings
// HEE-HAW! Lights pop on all over the hill, the baby birds cry, Pip's nightcap flies off, Mimi rolls onto a pillow, Bobo
// (on a sleepover at Granny's) thinks it's thunder. Everyone comes out in pajamas. Dholu's ears droop; he says sorry and that
// he should have listened. Granny: a big voice needs the right time and the right place. Bobo: a sunrise sing-along! Dholu and
// Jaggu hum the baby birds back to sleep, the lights go out, and next morning on the hilltop Dholu's HEE-HAW is the big finale.
// Original softened: no stealing (Granny said they may have the cucumbers), no farmer, nobody is beaten or hurt or laughed at.
// Line 0 = Bobo's hook question (Aryan's rule), then the greeting. Places (new): the moonlit sleeping village at NIGHT (Granny's
// cottage and garden, Mimi's house, Pip's burrow, the nest tree, the far hill), the bedrooms, the hilltop at golden SUNRISE.
// Frame 1920x1080, feet on GY = 800, captions y 846-1046. Props for the Short (e27) exported.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import timing from "../timing/x11.json";
import { episode, useLine, Character, Icon, Txt, Sparkles, Hearts, Shake, Pop, Mark, Waves, Counter, Meter, ease } from "../kit";
import type { Mood, Pose } from "../kit";
import { TitleSign } from "./x01";
import { Thought, StarField } from "./x05";
import { Over, CapArt, Zzz } from "./x07";
import { mixHex } from "./x08";
import { Fireflies } from "./x09";

const OUTLINE = "drop-shadow(0 0 2px #1e1b4b) drop-shadow(0 0 2px #1e1b4b) drop-shadow(0 5px 0 rgba(30,27,75,0.85))";
export const T: React.FC<React.ComponentProps<typeof Txt>> = (p) => p.stroke ? <div style={{ position: "absolute", inset: 0, filter: OUTLINE }}><Txt maxWidth={1760} {...p} /></div> : <Txt maxWidth={1760} {...p} />;
const FULL: React.CSSProperties = { position: "absolute", inset: 0 };
const W = 1920, H = 1080, GY = 800;
const rnd = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export type P = [number, number];
export type Who = Partial<{ x: number; y: number; size: number; mood: Mood; pose: Pose; look: P; face: "left" | "right"; holding: string; walk: boolean; jump: number; at: number; out: number; arms: [number, number]; talk: boolean; earTilt: number; specs: "eyes" | "head"; scarf: string }>;
export const SVG: React.FC<{ children: React.ReactNode; o?: number }> = ({ children, o = 1 }) => <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: o }}>{children}</svg>;

/* ============================== time of day ============================== */
export type Tm = "day" | "night" | "sunrise";
export const SKY: Record<Tm, string> = {
  day: "linear-gradient(180deg, #60c5f5 0%, #a5e0fb 55%, #ecfccb 100%)",
  night: "linear-gradient(180deg, #0b1340 0%, #1e1b6b 55%, #3b3a9c 100%)",
  sunrise: "linear-gradient(180deg, #60a5fa 0%, #f9a8d4 48%, #fdba74 78%, #fde68a 100%)",
};
const GRASS: Record<Tm, [string, string, string]> = { day: ["#a3d98a", "#7cc46a", "#5aa84f"], night: ["#3f7a6a", "#2f6458", "#244f47"], sunrise: ["#b5d98a", "#8cc46a", "#6aa84f"] };

const Puff: React.FC<{ x: number; y: number; s?: number; c?: string; o?: number }> = ({ x, y, s = 1, c = "white", o = 0.95 }) => (
  <svg width={300 * s} height={130 * s} viewBox="0 0 300 130" style={{ position: "absolute", left: x - 150 * s, top: y - 65 * s, overflow: "visible", opacity: o }}>
    <path d="M40 118 A44 44 0 0 1 56 40 A62 62 0 0 1 170 26 A52 52 0 0 1 258 62 A32 32 0 0 1 256 118 Z" fill={c} />
  </svg>
);
/** The big silver moon with a glow. */
export const BigMoon: React.FC<{ x: number; y: number; r?: number; glow?: number }> = ({ x, y, r = 80, glow = 1 }) => {
  const f = useCurrentFrame();
  return <>
    <div style={{ position: "absolute", left: x - r * 3.2, top: y - r * 3.2, width: r * 6.4, height: r * 6.4, borderRadius: "50%", background: "radial-gradient(circle, rgba(224,231,255,0.55) 0%, rgba(199,210,254,0.18) 40%, rgba(199,210,254,0) 70%)", opacity: glow * (0.85 + Math.sin(f / 20) * 0.15) }} />
    <svg width={r * 2} height={r * 2} viewBox="-100 -100 200 200" style={{ position: "absolute", left: x - r, top: y - r, overflow: "visible" }}>
      <circle cx={0} cy={0} r={96} fill="#f1f5f9" stroke="#cbd5e1" strokeWidth={6} />
      <circle cx={-30} cy={-24} r={18} fill="#e2e8f0" /><circle cx={28} cy={20} r={24} fill="#e2e8f0" /><circle cx={-20} cy={44} r={11} fill="#e2e8f0" /><circle cx={40} cy={-40} r={9} fill="#e2e8f0" />
    </svg>
  </>;
};
const SkyBox: React.FC<{ t: Tm; moonX?: number; moonY?: number; moonR?: number; sunY?: number; stars?: boolean }> = ({ t, moonX = 1180, moonY = 140, moonR = 78, sunY = 130, stars = true }) => {
  const f = useCurrentFrame();
  return <>
    <div style={{ ...FULL, background: SKY[t] }} />
    {t === "night" && <>{stars && <StarField h={460} n={70} seed={11} />}<BigMoon x={moonX} y={moonY} r={moonR} /></>}
    {t === "day" && <>
      <div style={{ position: "absolute", left: 1700 - 75, top: 55, width: 150, height: 150, borderRadius: "50%", background: "#fde047", border: "6px solid #facc15" }} />
      <Puff x={620 + Math.sin(f / 90) * 24} y={120} s={0.7} /><Puff x={1180 + Math.sin(f / 110) * 18} y={200} s={0.5} />
    </>}
    {t === "sunrise" && <>
      <div style={{ position: "absolute", left: 1480 - 360, top: sunY - 360, width: 720, height: 720, borderRadius: "50%", background: "radial-gradient(circle, rgba(254,243,199,0.95) 0%, rgba(253,224,71,0.4) 38%, rgba(253,186,116,0) 70%)" }} />
      <div style={{ position: "absolute", left: 1480 - 110, top: sunY - 110, width: 220, height: 220, borderRadius: "50%", background: "#fde047", border: "8px solid #f59e0b" }} />
      <Puff x={500 + Math.sin(f / 90) * 20} y={140} s={0.6} c="#fce7f3" /><Puff x={980} y={90} s={0.45} c="#fef3c7" />
    </>}
  </>;
};

/* ============================== props (also used in e27) ============================== */
/** One cucumber (cx, cy centre, rot deg). */
export const Cuke: React.FC<{ x: number; y: number; s?: number; rot?: number; bite?: number }> = ({ x, y, s = 1, rot = 0, bite = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-60} y={-20} width={120 - bite * 50} height={40} rx={20} fill="#16a34a" stroke="#14532d" strokeWidth={5} />
    <path d="M-44 -6 h12 M-14 6 h12 M16 -6 h12" stroke="#86efac" strokeWidth={5} strokeLinecap="round" />
    {bite > 0 && <ellipse cx={60 - bite * 50} cy={0} rx={10} ry={18} fill="#bbf7d0" stroke="#14532d" strokeWidth={4} />}
  </g>
);
/** The garden's cucumber patch with a little fence (back of the garden at y). */
export const CukePatch: React.FC<{ x0?: number; x1?: number; y?: number; n?: number }> = ({ x0 = 60, x1 = 560, y = 780, n = 7 }) => (
  <SVG>
    {Array.from({ length: Math.round((x1 - x0) / 70) + 1 }, (_, i) => { const px = x0 + i * 70; return <rect key={i} x={px - 9} y={y - 120} width={18} height={100} rx={5} fill="#d6a76a" stroke="#7c4a1e" strokeWidth={4} />; })}
    <rect x={x0 - 10} y={y - 100} width={x1 - x0 + 20} height={14} rx={6} fill="#c08457" stroke="#7c4a1e" strokeWidth={4} />
    {Array.from({ length: n }, (_, i) => { const cx = x0 + 30 + (i / Math.max(1, n - 1)) * (x1 - x0 - 60); return <g key={i}>
      <ellipse cx={cx - 22} cy={y - 18} rx={34} ry={24} fill="#22c55e" stroke="#15803d" strokeWidth={4} />
      <ellipse cx={cx + 24} cy={y - 26} rx={30} ry={22} fill="#4ade80" stroke="#15803d" strokeWidth={4} />
      <Cuke x={cx + (i % 2 ? 10 : -6)} y={y + 6} s={0.55} rot={i % 2 ? 12 : -10} />
    </g>; })}
  </SVG>
);
/** A baby bird. eyes: open / shut; cry = open beak + tears; flap wings when happy. */
export const Chick: React.FC<{ x: number; y: number; s?: number; shut?: boolean; cry?: boolean; sing?: boolean; c?: string; seed?: number }> = ({ x, y, s = 1, shut, cry, sing, c = "#fde047", seed = 0 }) => {
  const f = useCurrentFrame(); const open = (cry || sing) && (f + seed * 5) % 16 < 9; const bob = cry ? Math.sin(f / 3 + seed) * 3 : sing ? Math.sin(f / 6 + seed) * 5 : 0;
  return <g transform={`translate(${x} ${y + bob}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={34} ry={32} fill={c} stroke={mixHex(c, "#000000", 0.45)} strokeWidth={4} />
    <path d="M-4 -30 Q0 -46 6 -30" stroke={mixHex(c, "#000000", 0.45)} strokeWidth={4} fill="none" strokeLinecap="round" />
    {[-12, 12].map((ex) => shut ? <path key={ex} d={`M${ex - 7} -6 q7 6 14 0`} stroke="#1e293b" strokeWidth={4} fill="none" strokeLinecap="round" /> : <g key={ex}><circle cx={ex} cy={-6} r={6} fill="#1e293b" /><circle cx={ex + 2} cy={-8} r={2} fill="white" /></g>)}
    {open ? <path d="M-10 6 L0 0 L10 6 L0 22 Z" fill="#f97316" stroke="#9a3412" strokeWidth={3} strokeLinejoin="round" /> : <path d="M-8 4 L8 4 L0 14 Z" fill="#f97316" stroke="#9a3412" strokeWidth={3} strokeLinejoin="round" />}
    {cry && [-16, 16].map((tx, i) => { const t = ((f + i * 9 + seed * 4) % 24) / 24; return <ellipse key={tx} cx={tx + Math.sign(tx) * 4} cy={2 + t * 26} rx={4} ry={6} fill="#60a5fa" opacity={1 - t} />; })}
  </g>;
};
/** The nest on its branch with three chicks. modes per chick: "sleep" | "cry" | "awake". */
export type ChickMode = "sleep" | "cry" | "awake";
export const Nest: React.FC<{ x: number; y: number; s?: number; modes?: ChickMode[]; branch?: boolean }> = ({ x, y, s = 1, modes = ["sleep", "sleep", "sleep"], branch = true }) => (
  <SVG>
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {branch && <path d="M-200 50 Q0 30 220 60" stroke="#7c4a1e" strokeWidth={26} fill="none" strokeLinecap="round" />}
      {modes.map((m, i) => <Chick key={i} x={-52 + i * 52} y={-14 + (i === 1 ? -8 : 0)} s={0.95} shut={m === "sleep"} cry={m === "cry"} c={["#fde047", "#fdba74", "#fef08a"][i]} seed={i} />)}
      <path d="M-100 0 Q-96 52 0 56 Q96 52 100 0 Z" fill="#a16207" stroke="#713f12" strokeWidth={5} />
      {[-70, -30, 10, 50].map((sx, i) => <path key={sx} d={`M${sx} ${8 + (i % 2) * 6} q24 10 48 0`} stroke="#ca8a04" strokeWidth={5} fill="none" strokeLinecap="round" />)}
    </g>
  </SVG>
);
/** Granny's lantern (x, y = the handle top). */
export const Lantern: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame(); const fl = 1 + Math.sin(f / 4) * 0.08;
  return <>
    <div style={{ position: "absolute", left: x - 170 * s, top: y + 60 * s - 170 * s, width: 340 * s, height: 340 * s, borderRadius: "50%", background: "radial-gradient(circle, rgba(254,240,138,0.7) 0%, rgba(254,240,138,0.2) 45%, rgba(254,240,138,0) 70%)" }} />
    <SVG><g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-22 0 Q0 -26 22 0" stroke="#475569" strokeWidth={6} fill="none" />
      <rect x={-34} y={0} width={68} height={16} rx={6} fill="#b45309" stroke="#78350f" strokeWidth={4} />
      <rect x={-30} y={16} width={60} height={78} rx={10} fill="#fef9c3" stroke="#78350f" strokeWidth={5} />
      <ellipse cx={0} cy={60} rx={11 * fl} ry={20 * fl} fill="#fb923c" /><ellipse cx={0} cy={64} rx={6} ry={11} fill="#fde047" />
      <rect x={-36} y={92} width={72} height={16} rx={6} fill="#b45309" stroke="#78350f" strokeWidth={4} />
    </g></SVG>
  </>;
};
/** Pip's little drum. hit = local frames when it gets a boom. */
export const Drum: React.FC<{ x: number; y: number; s?: number; hits?: number[] }> = ({ x, y, s = 1, hits = [] }) => {
  const f = useCurrentFrame(); const b = hits.reduce((a, h) => a + (f >= h && f < h + 10 ? Math.sin(((f - h) / 10) * Math.PI) : 0), 0);
  return <SVG><g transform={`translate(${x} ${y}) scale(${s * (1 + b * 0.06)})`}>
    <path d="M-70 -50 V30 Q0 56 70 30 V-50 Z" fill="#ef4444" stroke="#7f1d1d" strokeWidth={5} />
    {[-50, -16, 18, 52].map((zx, i) => <path key={zx} d={`M${zx} -40 L${zx + (i % 2 ? -14 : 14)} 34`} stroke="#fde047" strokeWidth={5} />)}
    <ellipse cx={0} cy={-50} rx={70} ry={20} fill="#fef3c7" stroke="#7f1d1d" strokeWidth={5} />
  </g></SVG>;
};
/** Music notes floating up. */
export const Notes: React.FC<{ x: number; y: number; n?: number; c?: string; size?: number; spread?: number; speed?: number }> = ({ x, y, n = 5, c = "#7c3aed", size = 64, spread = 90, speed = 60 }) => {
  const f = useCurrentFrame();
  return <>{Array.from({ length: n }, (_, i) => { const t = ((f / speed + i / n) % 1); return <div key={i} style={{ position: "absolute", left: x + Math.sin(i * 2 + f / 20) * spread - size * 0.4, top: y - t * 220, fontSize: size, fontWeight: 900, color: c, WebkitTextStroke: "3px #1e1b4b", paintOrder: "stroke fill", opacity: Math.sin(t * Math.PI), fontFamily: "Rubik" }}>{i % 2 ? "♪" : "♫"}</div>; })}</>;
};
/** Sound rings bursting out of a mouth. */
export const Boom: React.FC<{ x: number; y: number; at?: number; s?: number; c?: string }> = ({ x, y, at = 0, s = 1, c = "#fde047" }) => {
  const f = useCurrentFrame(); if (f < at) return null;
  return <SVG>{[0, 1, 2, 3].map((k) => { const t = (((f - at) / 34) + k / 4) % 1; return <path key={k} d={`M${x + 40 * s} ${y - 140 * s * (0.3 + t)} A${200 * s * (0.3 + t)} ${200 * s * (0.3 + t)} 0 0 1 ${x + 40 * s} ${y + 140 * s * (0.3 + t)}`} fill="none" stroke={c} strokeWidth={16 * (1 - t) + 2} strokeLinecap="round" opacity={1 - t} transform={`translate(${t * 260 * s} 0)`} />; })}
    {[0, 1, 2, 3].map((k) => { const t = (((f - at) / 34) + k / 4 + 0.12) % 1; return <path key={"l" + k} d={`M${x - 40 * s} ${y - 140 * s * (0.3 + t)} A${200 * s * (0.3 + t)} ${200 * s * (0.3 + t)} 0 0 0 ${x - 40 * s} ${y + 140 * s * (0.3 + t)}`} fill="none" stroke={c} strokeWidth={16 * (1 - t) + 2} strokeLinecap="round" opacity={1 - t} transform={`translate(${-t * 260 * s} 0)`} />; })}
  </SVG>;
};

/* ============================== the village ============================== */
// layout of the sleeping village: houses on the middle ground (bases y ≈ 650), the nest tree, the far hill on the right.
export const GRANNY_X = 300, MIMI_X = 820, PIP_X = 1200, TREE_X = 1560, NEST: P = [1500, 450];
export const FAR_HILL: P = [1806, 408];
const WIN_OFF = "#28336b";
const Win: React.FC<{ x: number; y: number; w: number; h: number; on: number; night: boolean; round?: boolean }> = ({ x, y, w, h, on, night, round }) => {
  const fill = night ? mixHex(WIN_OFF, "#fde68a", on) : "#bae6fd";
  return <g>
    {night && on > 0 && <circle cx={x} cy={y} r={Math.max(w, h) * 1.3} fill="#fde68a" opacity={0.3 * on} />}
    {round ? <circle cx={x} cy={y} r={w / 2} fill={fill} stroke="#5b3a1a" strokeWidth={6} /> : <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={8} fill={fill} stroke="#5b3a1a" strokeWidth={6} />}
    {round ? <path d={`M${x - w / 2} ${y} H${x + w / 2}`} stroke="#5b3a1a" strokeWidth={4} /> : <path d={`M${x} ${y - h / 2} V${y + h / 2} M${x - w / 2} ${y} H${x + w / 2}`} stroke="#5b3a1a" strokeWidth={5} />}
  </g>;
};
/** Village scenery. lit = window light 0..1 for [Granny, Mimi, Pip, the far little houses]. quake = shake amount (houses wobble),
 *  leaves = trees shaking + leaves falling (day hello), zzz = sleeping Zs over the houses, jag = little Jaggu on the far hill. */
export const Village: React.FC<{ t?: Tm; lit?: number[]; quake?: number; leaves?: number; zzz?: boolean; nest?: ChickMode[]; jag?: Who | false; patch?: boolean; fire?: boolean; children?: React.ReactNode }> = ({ t = "night", lit = [0, 0, 0, 0], quake = 0, leaves = 0, zzz, nest = ["sleep", "sleep", "sleep"], jag = false, patch = true, fire = true, children }) => {
  const f = useCurrentFrame(); const night = t === "night"; const [g1, g2, g3] = GRASS[t];
  const qx = (i: number) => quake > 0 ? Math.sin(f * 1.7 + i * 2) * 7 * quake : 0;
  const lw = leaves > 0 ? Math.sin(f / 2.2) * 5 * leaves : 0;
  const L = (i: number) => lit[i] ?? 0;
  return <AbsoluteFill>
    <SkyBox t={t} />
    <svg width={W} height={H} style={FULL}>
      {/* back hills, the far hill (right) and little far houses */}
      <path d="M-50 610 Q300 470 700 560 Q1000 490 1350 590 L1350 700 H-50 Z" fill={g1} />
      <path d="M1180 700 Q1650 330 2000 420 V720 Z" fill={mixHex(g1, "#ffffff", 0.08)} stroke={g2} strokeWidth={4} />
      {[[560, 545, 0.34, "#f472b6"], [1010, 525, 0.3, "#60a5fa"], [1340, 585, 0.28, "#a78bfa"]].map(([hx, hy, hs, rc], i) => <g key={i} transform={`translate(${(hx as number) + qx(i + 5)} ${hy}) scale(${hs})`}>
        <rect x={-90} y={-120} width={180} height={120} fill="#fef3c7" stroke="#78350f" strokeWidth={8} />
        <path d="M-120 -112 L0 -200 L120 -112 Z" fill={rc as string} stroke="#78350f" strokeWidth={8} strokeLinejoin="round" />
        <Win x={0} y={-62} w={70} h={60} on={L(3)} night={night} />
      </g>)}
      {/* ground */}
      <path d="M-50 650 Q960 600 1970 655 V1080 H-50 Z" fill={g2} />
      <path d="M700 1080 Q820 860 980 760 Q1120 690 1380 660" stroke={mixHex(g2, "#fde68a", 0.35)} strokeWidth={70} fill="none" strokeLinecap="round" opacity={0.7} />
      {Array.from({ length: 16 }, (_, i) => { const gx = rnd(i + 40) * 1900, gy = 690 + rnd(i + 70) * 120; return <path key={i} d={`M${gx - 9} ${gy} l5 -18 l5 13 l5 -16 l5 21`} fill={g3} stroke={mixHex(g3, "#000000", 0.25)} strokeWidth={2} />; })}
      {/* Granny Bear's cottage */}
      <g transform={`translate(${GRANNY_X + qx(0)} 660)`}>
        <rect x={60} y={-300} width={44} height={90} fill="#a8a29e" stroke="#57534e" strokeWidth={6} />
        <rect x={-170} y={-210} width={340} height={210} fill="#fde7c8" stroke="#78350f" strokeWidth={7} />
        <path d="M-210 -196 L0 -330 L210 -196 Z" fill="#f472b6" stroke="#9d174d" strokeWidth={7} strokeLinejoin="round" />
        <rect x={40} y={-120} width={80} height={120} rx={10} fill="#b45309" stroke="#78350f" strokeWidth={6} /><circle cx={104} cy={-60} r={6} fill="#fde047" />
      </g>
      {/* Mimi's little house */}
      <g transform={`translate(${MIMI_X + qx(1)} 650) scale(0.8)`}>
        <rect x={-120} y={-180} width={240} height={180} fill="#fde68a" stroke="#92400e" strokeWidth={8} />
        <path d="M-150 -170 L0 -280 L150 -170 Z" fill="#fb923c" stroke="#9a3412" strokeWidth={8} strokeLinejoin="round" />
        <rect x={-30} y={-90} width={60} height={90} rx={28} fill="#92400e" />
      </g>
      {/* Pip's burrow */}
      <g transform={`translate(${PIP_X + qx(2)} 662)`}>
        <path d="M-190 0 Q-180 -150 0 -150 Q180 -150 190 0 Z" fill={mixHex(g1, "#000000", 0.08)} stroke={mixHex(g3, "#000000", 0.3)} strokeWidth={6} />
        {[-110, -40, 60, 130].map((fx, i) => <circle key={fx} cx={fx} cy={-120 - (i % 2) * 14} r={10} fill={["#f472b6", "#fde047", "#f472b6", "#a78bfa"][i]} />)}
        <path d="M-90 0 Q-90 -96 -30 -96 Q30 -96 30 0 Z" fill="#7c4a1e" stroke="#4a2c14" strokeWidth={6} /><circle cx={12} cy={-44} r={5} fill="#fde047" />
      </g>
      {/* the nest tree */}
      <g transform={`translate(${TREE_X + qx(3)} 660)`}>
        <path d="M-40 0 Q-50 -160 -26 -300 L26 -300 Q50 -160 40 0 Z" fill="#8b5a2b" stroke="#4a2c14" strokeWidth={6} />
        <g transform={`rotate(${lw} 0 -300)`}>{[[-110, -380, 120, 0], [40, -440, 150, 1], [140, -340, 110, 2], [-30, -330, 120, 1]].map(([cx, cy, r, k], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={["#16a34a", "#22c55e", "#15803d"][k]} />)}</g>
      </g>
    </svg>
    {/* windows (bright on top of the night) */}
    <svg width={W} height={H} style={FULL}>
      <Win x={GRANNY_X - 80 + qx(0)} y={560} w={84} h={76} on={L(0)} night={night} />
      <Win x={MIMI_X + qx(1)} y={650 - 0.8 * 120} w={56} h={56} on={L(1)} night={night} round />
      <Win x={PIP_X + 110 + qx(2)} y={600} w={50} h={50} on={L(2)} night={night} round />
    </svg>
    <Nest x={NEST[0] + qx(3)} y={NEST[1]} s={0.55} modes={nest} branch={false} />
    {leaves > 0 && Array.from({ length: 10 }, (_, i) => { const t = ((f / 70 + rnd(i)) % 1); return <div key={i} style={{ position: "absolute", left: TREE_X - 160 + rnd(i + 3) * 320 + Math.sin(f / 10 + i) * 30, top: 260 + t * 420, width: 30, height: 18, borderRadius: "50%", background: i % 2 ? "#22c55e" : "#4ade80", opacity: (1 - t) * leaves, transform: `rotate(${f * 4 + i * 40}deg)` }} />; })}
    {zzz && <><Zzz x={GRANNY_X - 40} y={420} s={0.8} /><Zzz x={MIMI_X} y={450} s={0.7} /><Zzz x={PIP_X + 40} y={470} s={0.7} /></>}
    {night && fire && <Fireflies n={12} y0={560} y1={780} seed={4} />}
    {patch && <CukePatch />}
    {jag && <Character id="jaggu" x={FAR_HILL[0]} y={FAR_HILL[1]} size={0.22} face="left" {...jag} />}
    {children}
  </AbsoluteFill>;
};

/** The far hill under the moon (Jaggu sings / waits here). */
export const MoonHill: React.FC<{ children?: React.ReactNode; village?: number[] }> = ({ children, village = [0, 0, 0] }) => {
  const [g1, g2] = GRASS.night;
  return <AbsoluteFill>
    <SkyBox t="night" moonX={1380} moonY={250} moonR={150} />
    <svg width={W} height={H} style={FULL}>
      {/* the village far below on the left */}
      <path d="M-50 760 Q300 690 760 740 V1080 H-50 Z" fill={g2} />
      {[[140, 740, "#f472b6"], [300, 720, "#fb923c"], [470, 735, "#60a5fa"]].map(([hx, hy, rc], i) => <g key={i} transform={`translate(${hx} ${hy}) scale(0.3)`}>
        <rect x={-90} y={-120} width={180} height={120} fill="#c7b9a4" stroke="#3b2a1a" strokeWidth={8} />
        <path d="M-120 -112 L0 -200 L120 -112 Z" fill={rc as string} stroke="#3b2a1a" strokeWidth={8} strokeLinejoin="round" />
        <rect x={-35} y={-92} width={70} height={60} rx={8} fill={mixHex(WIN_OFF, "#fde68a", village[i] ?? 0)} stroke="#3b2a1a" strokeWidth={6} />
      </g>)}
      <path d="M380 1080 Q620 560 1100 520 Q1600 500 1970 700 V1080 Z" fill={g1} stroke={mixHex(g1, "#000000", 0.25)} strokeWidth={5} />
      {Array.from({ length: 10 }, (_, i) => { const gx = 700 + rnd(i + 20) * 1100, gy = 600 + rnd(i + 30) * 160; return <path key={i} d={`M${gx - 9} ${gy} l5 -18 l5 13 l5 -16 l5 21`} fill={g2} />; })}
    </svg>
    {children}
  </AbsoluteFill>;
};

/** The hilltop at sunrise (the sing-along). sunY moves the sun (rising). */
export const HillTop: React.FC<{ sunY?: number; t?: Tm; log?: boolean; children?: React.ReactNode }> = ({ sunY = 230, t = "sunrise", log = true, children }) => {
  const f = useCurrentFrame(); const [g1, g2, g3] = GRASS[t];
  return <AbsoluteFill>
    <SkyBox t={t} sunY={sunY} />
    <svg width={W} height={H} style={FULL}>
      <path d="M-50 640 Q400 540 900 600 Q1400 520 1970 610 V720 H-50 Z" fill={mixHex(g1, "#a78bfa", 0.25)} />
      <path d="M-50 700 Q960 520 1970 700 V1080 H-50 Z" fill={g2} />
      <path d="M-50 760 Q960 600 1970 760" stroke={g1} strokeWidth={26} fill="none" />
      {Array.from({ length: 18 }, (_, i) => { const fx = rnd(i + 5) * 1900, fy = 720 + rnd(i + 8) * 110; return <g key={i} transform={`translate(${fx} ${fy})`}><path d="M0 0 V-24" stroke={g3} strokeWidth={4} />{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 9} cy={-28 + Math.sin((a * Math.PI) / 180) * 9} r={7} fill={["#f472b6", "#facc15", "#ffffff", "#a78bfa"][i % 4]} />)}<circle cx={0} cy={-28} r={5} fill="#fb923c" /></g>; })}
      {log && <g transform="translate(1560 770)"><rect x={-200} y={-46} width={400} height={56} rx={28} fill="#a16207" stroke="#713f12" strokeWidth={6} /><ellipse cx={-200} cy={-18} rx={18} ry={28} fill="#ca8a04" stroke="#713f12" strokeWidth={5} /></g>}
    </svg>
    {Array.from({ length: 3 }, (_, i) => <div key={i} style={{ position: "absolute", left: 300 + i * 260 + ((f * 0.8 + i * 200) % 300), top: 200 + i * 40 + Math.sin(f / 15 + i) * 10, fontSize: 40, color: "#475569", fontWeight: 900, fontFamily: "Rubik" }}>︶</div>)}
    {children}
  </AbsoluteFill>;
};

/** Cosy room at night (Granny's cottage or Mimi's house) or Pip's burrow. lamp = warm light on. */
export const Inside: React.FC<{ kind?: "room" | "burrow"; lamp?: number; children?: React.ReactNode; winX?: number }> = ({ kind = "room", lamp = 0, children, winX = 1500 }) => {
  const burrow = kind === "burrow";
  return <AbsoluteFill>
    <div style={{ ...FULL, background: burrow ? "radial-gradient(ellipse at 50% 40%, #8b5a2b 0%, #5b3a1a 70%, #3b2410 100%)" : "linear-gradient(180deg, #343a85 0%, #2a2f6e 70%)" }} />
    {burrow ? <svg width={W} height={H} style={FULL}>
      {Array.from({ length: 14 }, (_, i) => <ellipse key={i} cx={rnd(i + 3) * 1900} cy={80 + rnd(i + 9) * 600} rx={24 + rnd(i) * 20} ry={14} fill="#6b4423" opacity={0.6} />)}
      <circle cx={winX} cy={300} r={130} fill="#1e1b6b" stroke="#3b2410" strokeWidth={18} />
      <circle cx={winX + 40} cy={260} r={36} fill="#f1f5f9" />
      <path d={`M${winX - 130} 300 H${winX + 130}`} stroke="#3b2410" strokeWidth={10} />
    </svg> : <svg width={W} height={H} style={FULL}>
      <rect x={winX - 170} y={130} width={340} height={300} rx={20} fill="#1e1b6b" stroke="#78350f" strokeWidth={18} />
      <circle cx={winX + 60} cy={220} r={44} fill="#f1f5f9" />
      {[[winX - 110, 200], [winX - 60, 330], [winX + 100, 360], [winX - 20, 170]].map(([sx, sy], i) => <circle key={i} cx={sx} cy={sy} r={5} fill="#fef9c3" />)}
      <path d={`M${winX} 130 V430 M${winX - 170} 280 H${winX + 170}`} stroke="#78350f" strokeWidth={12} />
      <rect x={300} y={170} width={180} height={140} rx={10} fill="#fde68a" stroke="#78350f" strokeWidth={10} />
      <path d="M330 280 Q390 200 450 280 Z" fill="#4ade80" /><circle cx={420} cy={215} r={20} fill="#fb923c" />
    </svg>}
    <div style={{ position: "absolute", left: 0, top: 720, width: W, height: 360, background: burrow ? "#4a2c14" : "#7c4a1e" }} />
    {!burrow && <svg width={W} height={H} style={FULL}>{Array.from({ length: 9 }, (_, i) => <line key={i} x1={i * 240} y1={720} x2={i * 240 - 60} y2={1080} stroke="#5b3a1a" strokeWidth={6} />)}</svg>}
    {lamp > 0 && <div style={{ ...FULL, background: "radial-gradient(circle at 50% 45%, rgba(254,240,138,0.45) 0%, rgba(254,240,138,0) 60%)", opacity: lamp }} />}
    {children}
  </AbsoluteFill>;
};
/** A bed: headboard behind the sleeper (call BedBack before the character and BedFront after it). */
export const BedBack: React.FC<{ x: number; w?: number; color?: string }> = ({ x, w = 520, color = "#b45309" }) => (
  <SVG><g>
    <rect x={x - w / 2 - 30} y={470} width={60} height={330} rx={16} fill={color} stroke="#78350f" strokeWidth={6} />
    <rect x={x - w / 2 - 30} y={500} width={150} height={70} rx={34} fill="#f8fafc" stroke="#94a3b8" strokeWidth={5} />
  </g></SVG>
);
export const BedFront: React.FC<{ x: number; w?: number; quilt?: string; y?: number }> = ({ x, w = 520, quilt = "#a78bfa", y = 650 }) => (
  <SVG><g>
    <path d={`M${x - w / 2 + 10} ${y} Q${x} ${y - 30} ${x + w / 2} ${y} L${x + w / 2 + 10} ${y + 250} L${x - w / 2} ${y + 250} Z`} fill={quilt} stroke={mixHex(quilt, "#000000", 0.4)} strokeWidth={6} strokeLinejoin="round" />
    {[0.25, 0.5, 0.75].map((u) => <circle key={u} cx={x - w / 2 + u * w} cy={y + 70} r={14} fill="white" opacity={0.6} />)}
    <rect x={x - w / 2 - 10} y={y + 240} width={w + 30} height={40} rx={12} fill="#92400e" stroke="#78350f" strokeWidth={6} />
    <rect x={x + w / 2 - 10} y={y - 40} width={40} height={320} rx={12} fill="#b45309" stroke="#78350f" strokeWidth={6} />
  </g></SVG>
);
/** Mimi's round wicker basket bed (back and front). */
export const BasketBack: React.FC<{ x: number; y?: number }> = ({ x, y = 790 }) => <SVG><ellipse cx={x} cy={y - 120} rx={230} ry={70} fill="#92400e" stroke="#5b3a1a" strokeWidth={6} /><ellipse cx={x} cy={y - 110} rx={200} ry={52} fill="#f9a8d4" /></SVG>;
export const BasketFront: React.FC<{ x: number; y?: number }> = ({ x, y = 790 }) => <SVG>
  <path d={`M${x - 230} ${y - 120} Q${x - 220} ${y + 10} ${x} ${y + 14} Q${x + 220} ${y + 10} ${x + 230} ${y - 120} Q${x} ${y - 60} ${x - 230} ${y - 120} Z`} fill="#d97706" stroke="#5b3a1a" strokeWidth={6} />
  {[-150, -75, 0, 75, 150].map((bx) => <path key={bx} d={`M${x + bx} ${y - 86} Q${x + bx * 1.05} ${y - 30} ${x + bx * 0.95} ${y + 8}`} stroke="#92400e" strokeWidth={5} fill="none" />)}
  <path d={`M${x - 220} ${y - 70} Q${x} ${y - 10} ${x + 220} ${y - 70}`} stroke="#b45309" strokeWidth={6} fill="none" />
</SVG>;
/** A soft pillow on the floor. */
export const Pillow: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#f9a8d4" }) => <SVG><g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-130 -40 Q0 -70 130 -40 Q150 0 130 40 Q0 66 -130 40 Q-150 0 -130 -40 Z" fill={c} stroke={mixHex(c, "#000000", 0.35)} strokeWidth={6} /><path d="M-60 -10 Q0 10 60 -10" stroke="white" strokeWidth={6} fill="none" opacity={0.6} /></g></SVG>;

/* ============================== helpers ============================== */
/** Close-up push-in toward (x, y). */
export const Focus: React.FC<{ x: number; y: number; to: number; tx?: number; ty?: number; at?: number; dur?: number; children: React.ReactNode }> = ({ x, y, to, tx = 960, ty = 460, at = 0, dur = 1, children }) => {
  const f = useCurrentFrame(); const e = ease(f, at, dur); const s = 1 + (to - 1) * e;
  const cl = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
  const dx = cl(x + (tx - x) * e, W - (W - x) * s, x * s), dy = cl(y + (ty - y) * e, H - (H - y) * s, y * s);
  return <AbsoluteFill style={{ transform: `translate(${dx - x}px, ${dy - y}px) scale(${s})`, transformOrigin: `${x}px ${y}px` }}>{children}</AbsoluteFill>;
};
const Quake: React.FC<{ amount: number; children: React.ReactNode }> = ({ amount, children }) => { const f = useCurrentFrame(); return <AbsoluteFill style={{ transform: `translate(${Math.sin(f * 2.1) * 8 * amount}px, ${Math.cos(f * 2.7) * 5 * amount}px)` }}>{children}</AbsoluteFill>; };
/** The storybook (opening). */
const StoryBook: React.FC<{ x: number; y: number; open?: number }> = ({ x, y, open = 1 }) => (
  <div style={{ position: "absolute", left: x - 290, top: y - 200, width: 580, height: 400 }}>
    <svg width={580} height={400} viewBox="-290 -200 580 400" style={{ overflow: "visible" }}>
      <path d="M0 -150 Q-130 -190 -260 -150 L-260 150 Q-130 120 0 160 Z" fill="#1e1b6b" stroke="#92400e" strokeWidth={8} transform={`scale(${0.3 + 0.7 * open} 1)`} />
      <path d="M0 -150 Q130 -190 260 -150 L260 150 Q130 120 0 160 Z" fill="#1e1b6b" stroke="#92400e" strokeWidth={8} transform={`scale(${0.3 + 0.7 * open} 1)`} />
      {open > 0.8 && <><circle cx={-170} cy={-80} r={34} fill="#f1f5f9" />{[[-60, -100], [80, -120], [170, -60], [-220, -10]].map(([sx, sy], i) => <circle key={i} cx={sx} cy={sy} r={5} fill="#fef9c3" />)}<path d="M-230 110 Q-130 90 -30 110 V140 H-230 Z" fill="#3f7a6a" /><path d="M30 110 Q130 90 230 110 V140 H30 Z" fill="#3f7a6a" /></>}
      <line x1={0} y1={-150} x2={0} y2={160} stroke="#92400e" strokeWidth={8} />
    </svg>
    {open > 0.8 && <><Character id="jaggu" x={150} y={335} size={0.25} mood="happy" look={[1, 0]} /><Character id="dholu" x={430} y={335} size={0.27} mood="excited" look={[-1, -0.3]} face="left" /></>}
  </div>
);

/* ============================== the cast ============================== */
export const DX = 1060, DS = 0.72, JX = 660, JS = 0.6;
export const Dholu: React.FC<Who> = (p) => <Character id="dholu" x={DX} y={GY} size={DS} face="left" {...p} />;
export const Jaggu: React.FC<Who> = (p) => <Character id="jaggu" x={JX} y={GY} size={JS} {...p} />;
const Bobo: React.FC<Who> = (p) => <Character id="bobo" x={420} y={GY} size={0.7} {...p} />;
export const Granny: React.FC<Who & { lantern?: boolean; cap?: boolean }> = ({ lantern, cap, ...p }) => { const x = p.x ?? 330, s = p.size ?? 0.72;
  return <><Character id="granny" x={x} y={p.y ?? GY} size={s} specs="eyes" pose={lantern ? "hold" : p.pose} {...p} />
    {cap && <Over x={x} y={p.y ?? GY} size={s} face={p.face ?? "right"}><CapArt /></Over>}
    {lantern && <Lantern x={x + (p.face === "left" ? -150 : 150) * s * 1.0} y={(p.y ?? GY) - 330 * s} s={0.9 * s / 0.72} />}</>; };
const Pip: React.FC<Who> = (p) => <Character id="pip" x={1400} y={GY} size={0.6} {...p} />;
const Mimi: React.FC<Who> = (p) => <Character id="mimi" x={1640} y={GY} size={0.58} {...p} />;
/** Screen point of Dholu's mouth (for notes and sound rings). */
export const mouthOf = (x = DX, y = GY, s = DS): P => [x, y - 270 * 2.6 * s + 10 * s + 146 * 2.6 * s];
/** Wide open mouth drawn on Dholu (o 0..1). */
export const OpenMouth: React.FC<{ x?: number; y?: number; s?: number; o: number; face?: "left" | "right" }> = ({ x = DX, y = GY, s = DS, o, face = "left" }) => o <= 0 ? null : (
  <Over x={x} y={y} size={s} face={face}><ellipse cx={100} cy={146} rx={14 + 8 * o} ry={4 + 16 * o} fill="#7f1d1d" stroke="#1e293b" strokeWidth={3} /><ellipse cx={100} cy={152 + 8 * o} rx={9 + 3 * o} ry={3 + 4 * o} fill="#fb7185" /></Over>
);
/** The night garden two-shot: Jaggu left, Dholu right (facing each other). */
export const Garden: React.FC<{ d?: Who; j?: Who; lit?: number[]; nest?: ChickMode[]; jag?: Who | false; zzz?: boolean; quake?: number; children?: React.ReactNode; front?: React.ReactNode }> = ({ d = {}, j = {}, lit, nest, jag, zzz, quake, children, front }) => <>
  <Village t="night" lit={lit} nest={nest} jag={jag} zzz={zzz} quake={quake}>
    {children}
    <Jaggu look={[1, -0.4]} {...j} />
    <Dholu look={[-1, 0.2]} {...d} />
  </Village>
  {front}
</>;
/** The crowd in pajamas outside (Granny with lantern, Bobo, Pip, Mimi) + Dholu. */
export const Crowd: React.FC<{ d?: Who; g?: Who; b?: Who; p?: Who; m?: Who; j?: Who | false; lit?: number[]; nest?: ChickMode[]; children?: React.ReactNode }> = ({ d = {}, g = {}, b = {}, p = {}, m = {}, j = false, lit = [1, 1, 1, 1], nest = ["cry", "cry", "cry"], children }) => <>
  <Village t="night" lit={lit} nest={nest} patch={false}>
    <Granny x={300} size={0.66} lantern cap mood="sleepy" look={[1, -0.2]} {...g} />
    <Bobo x={560} size={0.56} mood="sleepy" look={[1, -0.2]} {...b} />
    <Over x={b.x ?? 560} y={GY} size={0.56}><CapArt /></Over>
    {j && <Character id="jaggu" x={1250} y={GY} size={0.52} face="left" look={[-1, -0.3]} {...j} />}
    <Pip x={1420} size={0.54} face="left" mood="sleepy" look={[-1, -0.2]} {...p} />
    <Mimi x={1650} size={0.52} face="left" mood="sleepy" look={[-1, -0.2]} {...m} />
    <Over x={m.x ?? 1650} y={GY} size={0.52} face="left"><CapArt /></Over>
    <Dholu x={960} size={0.68} face="right" look={[-0.2, 0.2]} {...d} />
    {children}
  </Village>
</>;
/** Morning sing-along line-up on the hilltop. */
export const Sing: React.FC<{ d?: Who; j?: Who; g?: Who; b?: Who; p?: Who; m?: Who; birds?: "sit" | "sing" | "none"; sunY?: number; hits?: number[]; children?: React.ReactNode }> = ({ d = {}, j = {}, g = {}, b = {}, p = {}, m = {}, birds = "sit", sunY = 230, hits = [], children }) => <>
  <HillTop sunY={sunY}>
    {birds !== "none" && <SVG>{[0, 1, 2].map((i) => <Chick key={i} x={1460 + i * 100} y={690} s={0.9} sing={birds === "sing"} c={["#fde047", "#fdba74", "#fef08a"][i]} seed={i} />)}</SVG>}
    <Granny x={200} size={0.62} look={[1, -0.2]} {...g} />
    <Bobo x={420} size={0.58} look={[1, -0.2]} {...b} />
    <Jaggu x={660} size={0.56} look={[1, -0.3]} {...j} />
    <Dholu x={960} size={0.7} face="left" look={[-0.4, 0]} {...d} />
    <Pip x={1240} size={0.54} face="left" look={[-1, -0.2]} {...p} />
    <Drum x={1240 + 130} y={770} s={0.7} hits={hits} />
    <Mimi x={1790} size={0.5} face="left" look={[-1, -0.2]} {...m} />
    {children}
  </HillTop>
</>;

/* ============================== scenes ============================== */
// 0  Bobo: "Little explorers, would YOU sing your loudest song in the middle of the night?"  (the big moment at once)
const S0 = () => { const { at, sec, frame } = useLine(); const mo = mouthOf(1180, GY, 0.72); return <>
  <Village t="night" zzz>
    <Character id="dholu" x={1180} y={GY} size={0.72} face="left" mood="excited" pose="cheer" look={[-0.3, -0.8]} at={sec(0.05)} />
    <OpenMouth x={1180} o={frame >= at("loudest") ? 1 : 0.4} />
    <Bobo x={300} size={0.66} mood="excited" pose="point" look={[1, -0.2]} at={sec(0.05)} />
  </Village>
  {frame >= at("loudest") && <Boom x={mo[0]} y={mo[1]} at={at("loudest")} s={0.8} />}
  {frame >= at("loudest") && <Notes x={mo[0] - 60} y={mo[1] - 120} n={4} c="#fde047" />}
  <T x={760} y={110} size={72} bg="#7c3aed" rotate={-2} at={sec(0.05)}>Your LOUDEST song...</T>
  <Pop at={at("middle")}><T x={760} y={260} size={86} bg="#db2777" rotate={2}>...in the middle of the NIGHT?</T></Pop>
</>; };

// 1  greeting (bright hilltop)
const S1 = () => { const { at, sec, frame } = useLine(); return <>
  <HillTop t="day" log={false} />
  <TitleSign x={1350} y={300} at={sec(0.05)} />
  <Bobo x={560} size={0.82} mood="excited" pose={frame >= at("ready") ? "cheer" : "wave"} look={[0.3, 0.2]} at={sec(0.05)} jump={at("begin")} />
  <T x={1350} y={640} size={66} bg="#2563eb" rotate={2} at={at("explorers")}>Hello, little explorers!</T>
  <Sparkles x={560} y={300} at={at("begin")} spread={300} count={10} color="#fef08a" />
</>; };

// 2  "Today's story is a Panchatantra tale, a very old story from India."
const S2 = () => { const { at, frame } = useLine(); const o = ease(frame, at("panchatantra"), 30); return <>
  <HillTop t="day" log={false} />
  <Bobo x={560} size={0.8} mood="excited" pose="point" look={[1, -0.3]} />
  <Pop at={at("story")}><StoryBook x={1300} y={430} open={o} /></Pop>
  {o > 0.5 && <Sparkles x={1300} y={400} spread={320} color="#fde68a" />}
  <Pop at={at("panchatantra")}><T x={1300} y={140} size={96} bg="#b45309" rotate={-3}>Panchatantra</T></Pop>
  <Pop at={at("india")}><T x={1300} y={720} size={70} color="#fde047" stroke rotate={2}>A very old story from India</T></Pop>
</>; };

// 3  "It's about a donkey who loved to sing, and his wise friend, Jaggu the jackal."
const S3 = () => { const { at, frame } = useLine(); return <>
  <Village t="day" patch={false}>
    <Dholu x={1080} at={at("donkey")} mood="excited" pose={frame >= at("sing") ? "cheer" : "wave"} look={[-0.6, -0.2]} />
    <Jaggu x={1520} face="left" at={at("jaggu")} mood="happy" pose="wave" look={[-1, -0.3]} />
    <Bobo x={300} size={0.62} mood="excited" pose="open" look={[1, -0.3]} />
  </Village>
  {frame >= at("sing") && <Notes x={1000} y={330} n={4} />}
  <Pop at={at("donkey")}><T x={1000} y={130} size={84} bg="#7c3aed" rotate={-3}>A singing donkey!</T></Pop>
  <Pop at={at("wise")}><T x={1560} y={280} size={80} bg="#b45309" rotate={3}>Wise Jaggu!</T></Pop>
</>; };

// 4  "At the edge of Hoppleberry Hill lived a fluffy grey donkey named Dholu."
const S4 = () => { const { at, dur } = useLine(); return <>
  <Focus x={1060} y={560} to={1.12} dur={dur}><Village t="day"><Dholu at={at("donkey")} mood="happy" pose="wave" look={[-0.4, 0]} /></Village></Focus>
  <Pop at={at("hoppleberry")}><T x={500} y={140} size={80} bg="#16a34a" rotate={-2}>Hoppleberry Hill</T></Pop>
  <Pop at={at("fluffy")}><T x={1560} y={260} size={74} bg="#78716c" rotate={2}>Fluffy and grey</T></Pop>
  <Pop at={at("dholu")}><T x={1560} y={430} size={130} color="#e7e5e4" stroke rotate={-3}>Dholu!</T></Pop>
</>; };

// 5  "Dholu had long, floppy ears and a very, very big voice."
const S5 = () => { const { at, frame } = useLine(); const wig = frame >= at("floppy") ? Math.sin(frame / 4) * 14 : 0; const mo = mouthOf(); return <>
  <Focus x={DX} y={360} to={1.7} tx={760} ty={520}><Village t="day" patch={false}><Dholu mood={frame >= at("voice") ? "excited" : "happy"} earTilt={wig} look={[-0.3, 0]} /></Village></Focus>
  <Pop at={at("ears")}><T x={1450} y={200} size={88} bg="#78716c" rotate={3}>Long, floppy ears</T></Pop>
  <Pop at={at("voice")}><T x={1450} y={420} size={116} color="#fde047" stroke rotate={-3}>A BIG voice!</T></Pop>
  {frame >= at("voice") && <Waves x={760 + (mo[0] - DX) * 1.7} y={520 + (mo[1] - 360) * 1.7} color="#fde047" size={260} />}
</>; };

// 6  Dholu: "Hee-haw! Good morning, everybody!"
const S6 = () => { const { at, frame } = useLine(); const mo = mouthOf(); return <>
  <Village t="day" patch={false}><Dholu mood="excited" pose={frame >= at("morning") ? "wave" : "cheer"} look={[-0.3, -0.2]} jump={at("good")} /></Village>
  <Boom x={mo[0]} y={mo[1]} at={0} s={0.6} />
  <Pop at={at("heehaw")}><Shake at={at("heehaw")}><T x={560} y={250} size={140} color="#fde047" stroke rotate={-4}>HEE-HAW!</T></Shake></Pop>
  <Pop at={at("morning")}><T x={1520} y={200} size={80} bg="#f59e0b" rotate={3}>Good morning!</T></Pop>
</>; };

// 7  "When Dholu said hello, the leaves shook on the trees!"
const S7 = () => { const { at, frame } = useLine(); const lv = frame >= at("leaves") ? 1 : 0.2; return <>
  <Village t="day" leaves={lv} patch={false} quake={frame >= at("shook") ? 0.4 : 0}><Dholu x={900} face="right" mood="excited" pose="wave" talk={frame < at("leaves")} look={[0.6, -0.4]} /></Village>
  <Pop at={at("hello")}><T x={500} y={160} size={84} bg="#7c3aed" rotate={-2}>"Hello!"</T></Pop>
  <Pop at={at("shook")}><Shake at={at("shook")}><T x={1560} y={130} size={110} color="#86efac" stroke rotate={3}>Shake, shake!</T></Shake></Pop>
</>; };

// 8  "His best friend was Jaggu, a jackal with a bushy tail."
const S8 = () => { const { at, frame, dur } = useLine(); const jx = mix(1900, 1420, ease(frame, 0, Math.min(60, dur))); return <>
  <Village t="day" patch={false}>
    <Dholu x={980} face="right" mood="happy" look={[1, 0]} />
    <Jaggu x={jx} face="left" mood="happy" pose={frame >= at("jaggu") ? "wave" : "idle"} walk={frame < 60} look={[-1, -0.3]} />
  </Village>
  {frame >= at("friend") && <Hearts x={1200} y={330} at={at("friend")} count={5} />}
  <Pop at={at("jaggu")}><T x={700} y={150} size={96} bg="#db2777" rotate={-3}>Best friend: Jaggu!</T></Pop>
  <Pop at={at("bushy")}><T x={1600} y={300} size={80} bg="#b45309" rotate={3}>Bushy tail!</T></Pop>
</>; };

// 9  "Jaggu loved music too. He liked to sing softly to the moon."
const S9 = () => { const { at, frame } = useLine(); return <>
  <MoonHill>
    <Character id="jaggu" x={1000} y={620} size={0.56} mood={frame >= at("softly") ? "sleepy" : "happy"} pose="open" look={[0.8, -1]} talk={frame >= at("sing")} />
  </MoonHill>
  {frame >= at("music") && <Notes x={1150} y={330} n={4} c="#c7d2fe" size={52} speed={90} />}
  <Pop at={at("music")}><T x={500} y={160} size={84} bg="#6366f1" rotate={-2}>He loved music!</T></Pop>
  <Pop at={at("softly")}><T x={500} y={330} size={76} color="#c7d2fe" stroke rotate={2}>Softly, to the moon</T></Pop>
</>; };

// 10  "Every evening, the two friends went for a moonlit walk."
const S10 = () => { const { at, frame, dur } = useLine(); const dx = mix(-300, 380, ease(frame, 0, dur)); return <>
  <Village t="night" lit={[1, 1, 1, 1]}>
    <Character id="jaggu" x={500 + dx} y={GY} size={0.56} walk mood="happy" look={[1, -0.3]} />
    <Character id="dholu" x={200 + dx} y={GY} size={0.68} walk mood="happy" look={[1, 0]} />
  </Village>
  <Pop at={at("evening")}><T x={1300} y={140} size={80} bg="#4338ca" rotate={-2}>Every evening...</T></Pop>
  <Pop at={at("moonlit")}><T x={1450} y={300} size={86} color="#e0e7ff" stroke rotate={2}>A moonlit walk!</T></Pop>
</>; };

// 11  "One night, the moon was big, round and silver."
const S11 = () => { const { at, frame } = useLine(); const r = 120 + 50 * ease(frame, at("big"), 40); return <>
  <div style={{ ...FULL, background: SKY.night }} /><StarField h={1080} n={90} seed={5} size={1.3} />
  <BigMoon x={960} y={430} r={r} />
  <Pop at={at("night")}><T x={480} y={150} size={84} bg="#4338ca" rotate={-3}>One night...</T></Pop>
  <Pop at={at("big")}><T x={1500} y={260} size={84} color="#e0e7ff" stroke rotate={3}>Big!</T></Pop>
  <Pop at={at("round")}><T x={1500} y={420} size={84} color="#e0e7ff" stroke rotate={-2}>Round!</T></Pop>
  <Pop at={at("silver")}><T x={1500} y={580} size={96} bg="#64748b" rotate={2}>Silver!</T></Pop>
</>; };

// 12  "The stars twinkled, and the whole village was fast asleep."
const S12 = () => { const { at, dur } = useLine(); return <>
  <Focus x={960} y={500} to={1.06} dur={dur}><Village t="night" zzz={true} patch={false} /></Focus>
  <Pop at={at("stars")}><T x={520} y={140} size={80} color="#fef9c3" stroke rotate={-2}>Twinkle stars</T></Pop>
  <Pop at={at("asleep")}><T x={1500} y={300} size={96} bg="#4338ca" rotate={2}>Fast asleep...</T></Pop>
</>; };

// 13  "Pip was snuggled in her burrow. Mimi was curled up in her basket."
const S13 = () => { const { at, frame } = useLine(); const half = (c: React.ReactNode, left: boolean, show: boolean) => <div style={{ position: "absolute", left: left ? 0 : 960, top: 0, width: 960, height: H, overflow: "hidden", opacity: show ? 1 : 0.25 }}><div style={{ position: "absolute", left: left ? -480 : -480, top: 0, width: W, height: H }}>{c}</div></div>; return <>
  {half(<Inside kind="burrow" winX={1300}><BedBack x={960} /><Character id="pip" x={960} y={870} size={0.72} mood="sleepy" look={[0, 0]} /><Over x={960} y={870} size={0.72}><CapArt /></Over><BedFront x={960} quilt="#f9a8d4" /></Inside>, true, true)}
  {half(<Inside kind="room" winX={1300}><BasketBack x={960} /><Character id="mimi" x={960} y={800} size={0.62} mood="sleepy" look={[0, 0]} /><BasketFront x={960} /></Inside>, false, frame >= at("mimi"))}
  <div style={{ position: "absolute", left: 954, top: 0, width: 12, height: H, background: "white" }} />
  <Pop at={at("pip")}><T x={480} y={130} size={84} bg="#db2777" rotate={-2}>Pip: snuggled!</T></Pop>
  <Pop at={at("mimi")}><T x={1440} y={130} size={84} bg="#d97706" rotate={2}>Mimi: curled up!</T></Pop>
  <Zzz x={560} y={420} /><Zzz x={1520} y={480} at={at("mimi")} />
</>; };

// 14  "Three baby birds were sleeping in their nest."
const S14 = () => { const { at, frame } = useLine(); const n = frame >= at("three") ? 3 : 0; return <>
  <div style={{ ...FULL, background: SKY.night }} /><StarField h={700} n={50} seed={8} /><BigMoon x={1600} y={180} r={70} />
  <SVG><circle cx={960} cy={300} r={520} fill="#15803d" opacity={0.9} /><circle cx={360} cy={140} r={300} fill="#166534" /><circle cx={1500} cy={120} r={300} fill="#166534" /></SVG>
  <Nest x={960} y={600} s={2.1} />
  <Zzz x={1200} y={380} />
  {n > 0 && <Counter x={1560} y={560} from={1} to={3} at={at("three")} dur={30} size={170} color="#fde047" />}
  <Pop at={at("baby")}><T x={480} y={180} size={84} bg="#ca8a04" rotate={-2}>Three baby birds</T></Pop>
  <Pop at={at("nest")}><T x={500} y={330} size={76} color="#fef9c3" stroke rotate={2}>Sleeping in their nest</T></Pop>
</>; };

// 15  "And in her cottage, Granny Bear was snoring softly."
const S15 = () => { const { at, frame } = useLine(); const sn = frame >= at("snoring") ? 1 + 0.03 * Math.sin(frame / 8) : 1; return <>
  <Inside kind="room">
    <BedBack x={760} />
    <div style={{ ...FULL, transform: `scale(${sn})`, transformOrigin: "760px 900px" }}><Character id="granny" x={760} y={900} size={0.78} mood="sleepy" specs="head" /><Over x={760} y={900} size={0.78}><CapArt /></Over></div>
    <BedFront x={760} quilt="#f472b6" />
    <BedBack x={1450} w={360} color="#a16207" /><Character id="bobo" x={1450} y={860} size={0.6} mood="sleepy" /><Over x={1450} y={860} size={0.6}><CapArt /></Over><BedFront x={1450} w={360} quilt="#60a5fa" y={680} />
  </Inside>
  <Pop at={at("cottage")}><T x={760} y={120} size={80} bg="#be185d" rotate={-2}>Granny Bear's cottage</T></Pop>
  {frame >= at("snoring") && <Pop at={at("snoring")}><T x={1080} y={300} size={90} color="#c7d2fe" stroke rotate={3}>Snore... snore...</T></Pop>}
  <Zzz x={860} y={380} at={at("snoring")} />
</>; };

// 16  "Dholu and Jaggu tiptoed into Granny Bear's garden."
const S16 = () => { const { at, frame, dur } = useLine(); const p = ease(frame, 0, dur); const tip = Math.abs(Math.sin(frame / 9)) * 14; return <>
  <Village t="night" zzz>
    <Character id="jaggu" x={mix(1300, 760, p)} y={GY - tip} size={JS} face="left" mood="thinking" pose="think" look={[-1, 0]} />
    <Character id="dholu" x={mix(1700, 1120, p)} y={GY - tip} size={DS} face="left" mood="thinking" look={[-1, 0]} />
  </Village>
  <Pop at={at("tiptoed")}><T x={1300} y={150} size={96} color="#c7d2fe" stroke rotate={-3}>Tiptoe, tiptoe...</T></Pop>
  <Pop at={at("garden")}><T x={400} y={320} size={76} bg="#16a34a" rotate={2}>Granny's garden</T></Pop>
</>; };

// 17  Jaggu: "Shh! Granny Bear said we may have two cucumbers each."
const S17 = () => { const { at, frame } = useLine(); return <>
  <Garden j={{ pose: "think", mood: "happy", look: [1, -0.4] }} d={{ mood: "happy", look: [-1, 0.2] }} zzz />
  <Pop at={at("shh")}><T x={JX} y={240} size={120} color="#c7d2fe" stroke rotate={-3}>Shh!</T></Pop>
  <Pop at={at("two")}><T x={1450} y={160} size={84} bg="#16a34a" rotate={2}>Two each!</T></Pop>
  {frame >= at("two") && <SVG>{[0, 1].map((i) => frame >= at("two") + i * 10 ? <Cuke key={i} x={1360 + i * 180} y={320} s={1.1} rot={-14 + i * 28} /> : null)}</SVG>}
</>; };

// 18  "Crunch, crunch! The cucumbers were cool and juicy."
const S18 = () => { const { at, frame } = useLine(); const b1 = clamp01((frame - at("crunch")) / 30), b2 = clamp01((frame - at("crunch", 2)) / 30); const [mx, my] = mouthOf(); const jm: P = [JX, GY - 270 * 2.6 * JS + 10 * JS + 140 * 2.6 * JS]; return <>
  <Focus x={860} y={520} to={1.35} tx={960} ty={560}><Garden j={{ mood: "excited", look: [1, 0], pose: "hold" }} d={{ mood: "excited", look: [-1, 0.2], pose: "hold" }}>
  </Garden>
    <SVG><Cuke x={jm[0] + 70} y={jm[1] + 20} s={0.8} rot={-20} bite={b1} /><Cuke x={mx - 80} y={my + 30} s={0.9} rot={200} bite={b2} /></SVG>
  </Focus>
  <Pop at={at("crunch")}><Shake at={at("crunch")}><T x={420} y={180} size={120} color="#86efac" stroke rotate={-4}>CRUNCH!</T></Shake></Pop>
  <Pop at={at("crunch", 2)}><Shake at={at("crunch", 2)}><T x={1500} y={160} size={120} color="#86efac" stroke rotate={4}>CRUNCH!</T></Shake></Pop>
  <Pop at={at("cool")}><T x={960} y={110} size={80} bg="#0284c7" rotate={2}>Cool and juicy!</T></Pop>
</>; };

// 19  Dholu: "Mmm! What a yummy snack, and what a beautiful night!"
const S19 = () => { const { at, frame } = useLine(); return <>
  <Garden d={{ mood: "excited", pose: frame >= at("night") ? "open" : "hold", look: [-0.5, -0.6] }} j={{ mood: "happy", look: [1, -0.4] }} />
  <Pop at={at("mmm")}><T x={1460} y={200} size={120} color="#fda4af" stroke rotate={3}>Mmm!</T></Pop>
  <Pop at={at("beautiful")}><T x={500} y={200} size={86} bg="#4338ca" rotate={-2}>A beautiful night!</T></Pop>
  {frame >= at("beautiful") && <Sparkles x={1180} y={180} at={at("beautiful")} spread={260} color="#fef9c3" count={10} />}
</>; };

// 20  "Dholu looked up at the shining moon. He felt so happy."
const S20 = () => { const { at, frame } = useLine(); return <>
  <Focus x={1060} y={300} to={1.4} tx={1060} ty={560}><Garden d={{ mood: frame >= at("happy") ? "excited" : "happy", look: [0.2, -1], pose: frame >= at("happy") ? "open" : "idle" }} j={{ mood: "happy", look: [1, -0.6] }} /></Focus>
  <Pop at={at("moon")}><T x={500} y={200} size={84} color="#e0e7ff" stroke rotate={-3}>The shining moon</T></Pop>
  <Pop at={at("happy")}><T x={1560} y={300} size={100} bg="#db2777" rotate={3}>So happy!</T></Pop>
  {frame >= at("happy") && <Hearts x={1060} y={260} at={at("happy")} count={6} />}
</>; };

// 21  Dholu: "Jaggu, a night like this makes me want to sing!"
const S21 = () => { const { at, frame } = useLine(); return <>
  <Garden d={{ mood: "excited", pose: frame >= at("sing") ? "cheer" : "open", look: [-1, -0.1] }} j={{ mood: "happy", look: [1, -0.4] }} />
  <Thought x={1500} y={240} w={420} h={280} at={at("night")} tail={[1130, 330]}>
    <div style={{ ...FULL, background: "#e0e7ff" }} />
    <Notes x={170} y={260} n={5} c="#7c3aed" size={70} spread={120} />
  </Thought>
  <Pop at={at("sing")}><T x={560} y={170} size={110} color="#fde047" stroke rotate={-3}>I want to SING!</T></Pop>
</>; };

// 22  "Jaggu's ears popped up."
const S22 = () => { const { at, frame } = useLine(); const up = frame >= at("popped") ? Math.max(-6, 34 * (1 - (frame - at("popped")) / 6)) : 34; return <>
  <Focus x={JX} y={420} to={1.8} tx={760} ty={540}><Garden j={{ mood: frame >= at("popped") ? "surprised" : "neutral", earTilt: up, look: [1, -0.6] }} d={{ mood: "excited" }} /></Focus>
  <Pop at={at("popped")}><Shake at={at("popped")}><T x={1450} y={250} size={140} color="#fde047" stroke rotate={4}>POP!</T></Shake></Pop>
  <Pop at={at("ears")}><T x={1450} y={460} size={80} bg="#b45309" rotate={-2}>Ears up!</T></Pop>
</>; };

// 23  Jaggu: "Sing? Now? Oh no, Dholu. Everyone is sleeping!"
const S23 = () => { const { at, frame } = useLine(); return <>
  <Garden zzz j={{ mood: frame >= at("oh") ? "worried" : "surprised", pose: frame >= at("everyone") ? "point" : "shrug", face: frame >= at("everyone") ? "left" : "right", look: frame >= at("everyone") ? [-1, -0.3] : [1, -0.4] }} d={{ mood: "excited" }} />
  <Pop at={at("sing")}><T x={500} y={150} size={92} bg="#b45309" rotate={-3}>Sing?</T></Pop>
  <Pop at={at("now")}><T x={800} y={150} size={92} bg="#b45309" rotate={3}>Now?</T></Pop>
  <Pop at={at("everyone")}><T x={1460} y={170} size={84} bg="#4338ca" rotate={2}>Everyone is sleeping!</T></Pop>
</>; };

// 24  Dholu: "But my song is wonderful! Listen!"
const S24 = () => { const { at, frame } = useLine(); return <>
  <Garden d={{ mood: "excited", pose: frame >= at("listen") ? "cheer" : "open", look: [-1, -0.2], jump: at("listen") }} j={{ mood: "worried", look: [1, -0.4] }} />
  <Sparkles x={1060} y={250} at={at("wonderful")} spread={220} color="#fde047" />
  <Pop at={at("wonderful")}><T x={1520} y={180} size={96} color="#fde047" stroke rotate={3}>Wonderful!</T></Pop>
  <Pop at={at("listen")}><T x={1520} y={360} size={86} bg="#7c3aed" rotate={-2}>Listen!</T></Pop>
</>; };

// 25  Jaggu: "Wait! Your voice is lovely, but it is very, very loud."
const S25 = () => { const { at, frame } = useLine(); return <>
  <Garden j={{ mood: "worried", pose: frame >= at("wait") ? "open" : "idle", look: [1, -0.4] }} d={{ mood: "surprised", look: [-1, 0.2] }} />
  <Pop at={at("wait")}><T x={JX} y={200} size={110} color="#fca5a5" stroke rotate={-3}>Wait!</T></Pop>
  <Pop at={at("lovely")}><T x={1500} y={130} size={76} bg="#db2777" rotate={2}>Lovely...</T></Pop>
  <Pop at={at("very")}><Meter x={1500} y={300} w={520} h={60} value={1} at={at("very")} dur={60} color="#ef4444" label="LOUD!" /></Pop>
  <Pop at={at("loud")}><T x={1500} y={440} size={96} color="#fde047" stroke rotate={-2}>VERY, VERY loud!</T></Pop>
</>; };

// 26  Jaggu: "If you sing now, you'll wake up the whole village."
const S26 = () => { const { at } = useLine(); return <>
  <Garden j={{ mood: "worried", pose: "open", look: [1, -0.4] }} d={{ mood: "thinking", look: [-0.6, -0.4] }} />
  <Thought x={1400} y={270} w={760} h={420} at={at("wake")} tail={[760, 380]}>
    <div style={{ position: "absolute", left: -580, top: -260, width: W, height: H, transform: "scale(0.62)", transformOrigin: "960px 400px" }}><Village t="night" lit={[1, 1, 1, 1]} nest={["cry", "cry", "cry"]} patch={false} fire={false} /></div>
  </Thought>
  <Pop at={at("village")}><T x={560} y={150} size={84} bg="#4338ca" rotate={-2}>Wake up the village!</T></Pop>
</>; };

// 27  Dholu: "Don't worry, Jaggu! My song is so good, everyone will love it!"
const S27 = () => { const { at, frame } = useLine(); return <>
  <Garden d={{ mood: "excited", pose: frame >= at("love") ? "cheer" : "shrug", look: [-1, -0.1] }} j={{ mood: "worried", look: [1, -0.4] }} />
  <Thought x={1520} y={250} w={460} h={300} at={at("good")} tail={[1140, 330]}>
    <div style={{ ...FULL, background: "#fef3c7" }} />
    <Hearts x={230} y={150} at={at("good")} count={6} />
  </Thought>
  <Pop at={at("worry")}><T x={480} y={160} size={84} bg="#7c3aed" rotate={-2}>Don't worry!</T></Pop>
  <Pop at={at("love")}><T x={1500} y={480} size={80} color="#fda4af" stroke rotate={3}>Everyone will love it!</T></Pop>
</>; };

// 28  "Jaggu tried again, gently."
const S28 = () => { const { at } = useLine(); return <>
  <Focus x={JX + 200} y={500} to={1.35} tx={860} ty={560}><Garden j={{ mood: "happy", pose: "open", look: [1, -0.5] }} d={{ mood: "neutral", look: [-1, 0.2] }} /></Focus>
  <Pop at={at("again")}><T x={1450} y={170} size={84} bg="#b45309" rotate={2}>He tried again...</T></Pop>
  <Pop at={at("gently")}><T x={1450} y={340} size={100} color="#bbf7d0" stroke rotate={-2}>gently</T></Pop>
  <Hearts x={900} y={360} at={at("gently")} count={4} />
</>; };

/** An option card (whisper song / morning). */
const Card2: React.FC<{ x: number; y: number; title: string; at: number; children: React.ReactNode; cross?: boolean; crossAt?: number }> = ({ x, y, title, at, children, crossAt }) => <Pop at={at}>
  <div style={{ position: "absolute", left: x - 210, top: y - 170, width: 420, height: 340, borderRadius: 40, background: "white", border: "8px solid #c7d2fe", boxShadow: "0 12px 0 rgba(30,27,75,0.25)" }} />
  {children}
  <T x={x} y={y + 110} size={48} color="#1e1b4b">{title}</T>
  {crossAt !== undefined && <Pop at={crossAt}><Mark kind="cross" x={x} y={y} size={240} /></Pop>}
</Pop>;

// 29  Jaggu: "How about a whisper song? Or we can save it for the morning?"
const S29 = () => { const { at } = useLine(); return <>
  <Garden j={{ mood: "happy", pose: "open", look: [1, -0.4] }} d={{ mood: "thinking", look: [-0.6, -0.4] }} />
  <Card2 x={1180} y={240} title="Whisper song?" at={at("whisper")}><Notes x={1180} y={260} n={3} c="#a5b4fc" size={44} spread={60} /></Card2>
  <Card2 x={1660} y={240} title="In the morning?" at={at("morning")}><Icon name="sun" x={1660} y={200} size={170} color="yellow" /></Card2>
</>; };

// 30  Dholu: "Whisper? Morning? No! The moon is shining now!"
const S30 = () => { const { at, frame } = useLine(); return <>
  <Garden d={{ mood: frame >= at("no") ? "angry" : "thinking", pose: frame >= at("moon") ? "point" : "shrug", face: frame >= at("moon") ? "right" : "left", look: frame >= at("moon") ? [0.3, -1] : [-1, -0.2] }} j={{ mood: "worried", look: [1, -0.4] }} />
  <Card2 x={420} y={240} title="Whisper song?" at={0} crossAt={at("no")}><Notes x={420} y={260} n={3} c="#a5b4fc" size={44} spread={60} /></Card2>
  <Card2 x={1560} y={300} title="In the morning?" at={0} crossAt={at("no")}><Icon name="sun" x={1560} y={260} size={170} color="yellow" /></Card2>
  <Pop at={at("now")}><T x={960} y={120} size={110} color="#fde047" stroke rotate={-3}>NOW!</T></Pop>
</>; };

// 31  "Dholu puffed up his chest. He took a giant breath."
const S31 = () => { const { at, frame } = useLine(); const pf = 1 + 0.1 * ease(frame, at("puffed"), 30) + 0.08 * ease(frame, at("giant"), 40); const [mx, my] = mouthOf(); return <>
  <Village t="night" zzz>
    <Jaggu mood="worried" look={[1, -0.4]} />
    <div style={{ ...FULL, transform: `scale(${pf}, ${1 + (pf - 1) * 0.6})`, transformOrigin: `${DX}px ${GY}px` }}><Dholu mood={frame >= at("giant") ? "excited" : "happy"} pose="cheer" look={[-0.2, -0.6]} /></div>
  </Village>
  {frame >= at("breath") && [0, 1, 2, 3].map((k) => { const t = ((frame - at("breath")) / 24 + k / 4) % 1; return <div key={k} style={{ position: "absolute", left: mx - 260 + t * 220, top: my - 120 + k * 40, width: 120 * (1 - t), height: 14, borderRadius: 8, background: "#e0e7ff", opacity: 1 - t }} />; })}
  <Pop at={at("puffed")}><T x={1560} y={200} size={110} color="#fde047" stroke rotate={3}>PUFF!</T></Pop>
  <Pop at={at("giant")}><T x={1560} y={400} size={84} bg="#7c3aed" rotate={-2}>A GIANT breath!</T></Pop>
</>; };

// 32  Jaggu: "Okay, okay! Then I'll wait for you on the far hill!"
const S32 = () => { const { at, frame } = useLine(); return <>
  <Garden j={{ mood: "worried", pose: frame >= at("far") ? "point" : "shrug", look: [1, -0.6] }} d={{ mood: "excited", pose: "cheer", look: [-0.2, -0.6] }} />
  {frame >= at("far") && <Waves x={FAR_HILL[0]} y={FAR_HILL[1] - 40} color="#fde047" size={160} />}
  <Pop at={at("okay")}><T x={520} y={160} size={92} bg="#b45309" rotate={-2}>Okay, okay!</T></Pop>
  <Pop at={at("far")}><T x={1500} y={240} size={90} color="#fde047" stroke rotate={3}>The far hill!</T></Pop>
</>; };

// 33  "Jaggu hurried up the far hill and covered his ears."
const S33 = () => { const { at, frame } = useLine(); const p = ease(frame, 0, at("covered")); return <>
  <MoonHill>
    <Character id="jaggu" x={mix(500, 1100, p)} y={mix(900, 600, p)} size={0.5} walk={frame < at("covered")} mood={frame >= at("covered") ? "worried" : "surprised"} pose={frame >= at("covered") ? "cover" : "idle"} look={[-1, 0.3]} face={frame >= at("covered") ? "left" : "right"} />
  </MoonHill>
  <Pop at={at("hurried")}><T x={500} y={160} size={92} bg="#b45309" rotate={-3}>Hurry, hurry!</T></Pop>
  <Pop at={at("covered")}><T x={1500} y={480} size={92} color="#fde047" stroke rotate={3}>Cover ears!</T></Pop>
</>; };

// 34  "Then Dholu opened his mouth as wide as it could go."
const S34 = () => { const { at, frame } = useLine(); const o = ease(frame, at("opened"), 50); return <>
  <Focus x={DX} y={330} to={2.0} tx={960} ty={500}><Village t="night" patch={false}><Dholu mood="excited" pose="cheer" look={[-0.2, -0.6]} /><OpenMouth o={o} /></Village></Focus>
  <Pop at={at("opened")}><T x={420} y={200} size={90} color="#fde047" stroke rotate={-3}>Wider...</T></Pop>
  <Pop at={at("wide")}><T x={1520} y={260} size={110} color="#fde047" stroke rotate={3}>WIDER!</T></Pop>
</>; };

// 35  Dholu: "HEE-HAW! HEE-HAW! HEE-HAAAW!"
const S35 = () => { const { at } = useLine(); const mo = mouthOf(); return <>
  <Quake amount={1}><Village t="night" quake={1} jag={{ mood: "worried", pose: "cover" }} patch={false}><Dholu mood="excited" pose="cheer" look={[-0.2, -0.7]} /></Village></Quake>
  <Boom x={mo[0]} y={mo[1]} at={0} s={1.2} />
  <Pop at={at("heehaw")}><Shake at={at("heehaw")}><T x={420} y={200} size={120} color="#fde047" stroke rotate={-5}>HEE-HAW!</T></Shake></Pop>
  <Pop at={at("heehaw", 2)}><Shake at={at("heehaw", 2)}><T x={1520} y={150} size={120} color="#fde047" stroke rotate={5}>HEE-HAW!</T></Shake></Pop>
  <Pop at={at("heehaw", 3)}><Shake at={at("heehaw", 3)}><T x={960} y={110} size={140} color="#f9a8d4" stroke rotate={-2}>HEE-HAAAW!</T></Shake></Pop>
</>; };

// 36  "The song boomed across the sleeping village."
const S36 = () => { const { at, frame } = useLine(); return <>
  <Quake amount={0.6}><Village t="night" quake={0.8} patch={false}><Dholu x={960} size={0.5} face="right" mood="excited" pose="cheer" look={[0, -0.8]} talk /></Village></Quake>
  <Boom x={960} y={480} at={0} s={2.2} c="#fef08a" />
  <Pop at={at("boomed")}><Shake at={at("boomed")}><T x={960} y={140} size={140} color="#fde047" stroke rotate={-3}>BOOM!</T></Shake></Pop>
  {frame >= at("sleeping") && <T x={1560} y={320} size={70} bg="#4338ca" rotate={3}>The sleeping village</T>}
</>; };

// 37  "Pop! A light came on in Granny Bear's window."
const S37 = () => { const { at, frame } = useLine(); const on = frame >= at("pop") + 4 ? 1 : 0; return <>
  <Focus x={GRANNY_X} y={520} to={2.0} tx={860} ty={540}><Village t="night" lit={[on, 0, 0, 0]} patch={false} /></Focus>
  <Pop at={at("pop")}><Shake at={at("pop")}><T x={1500} y={220} size={150} color="#fde047" stroke rotate={4}>POP!</T></Shake></Pop>
  <Pop at={at("window")}><T x={1500} y={430} size={80} bg="#be185d" rotate={-2}>Granny's window!</T></Pop>
</>; };

// 38  "Pop! Pop! More lights came on, all over the hill."
const S38 = () => { const { at, frame } = useLine(); const t1 = at("pop"), t2 = at("pop", 2); const lit = [1, frame >= t1 ? 1 : 0, frame >= t2 ? 1 : 0, frame >= at("all") ? 1 : 0]; return <>
  <Village t="night" lit={lit} patch={false} />
  <Pop at={t1}><Shake at={t1}><T x={MIMI_X} y={300} size={110} color="#fde047" stroke rotate={-3}>POP!</T></Shake></Pop>
  <Pop at={t2}><Shake at={t2}><T x={PIP_X + 110} y={360} size={110} color="#fde047" stroke rotate={3}>POP!</T></Shake></Pop>
  <Pop at={at("all")}><T x={760} y={130} size={84} bg="#ca8a04" rotate={-2}>Lights all over the hill!</T></Pop>
</>; };

// 39  "The three baby birds woke up. Cheep! Cheep! They began to cry."
const S39 = () => { const { at, frame } = useLine(); const m: ChickMode = frame >= at("cry") ? "cry" : frame >= at("woke") ? "awake" : "sleep"; return <>
  <div style={{ ...FULL, background: SKY.night }} /><StarField h={700} n={50} seed={8} /><BigMoon x={1600} y={180} r={70} />
  <SVG><circle cx={960} cy={300} r={520} fill="#15803d" opacity={0.9} /><circle cx={360} cy={140} r={300} fill="#166534" /><circle cx={1500} cy={120} r={300} fill="#166534" /></SVG>
  <Nest x={960} y={600} s={2.1} modes={[m, m, m]} />
  <Pop at={at("cheep")}><Shake at={at("cheep")}><T x={480} y={240} size={110} color="#fde047" stroke rotate={-4}>Cheep!</T></Shake></Pop>
  <Pop at={at("cheep", 2)}><Shake at={at("cheep", 2)}><T x={1450} y={240} size={110} color="#fde047" stroke rotate={4}>Cheep!</T></Shake></Pop>
  <Pop at={at("cry")}><T x={960} y={110} size={80} bg="#2563eb" rotate={2}>They began to cry</T></Pop>
</>; };

// 40  "Pip sat up so fast, her nightcap flew off. Whoosh!"
const S40 = () => { const { at, frame } = useLine(); const t = clamp01((frame - at("flew")) / 40); const up = frame >= at("sat"); return <>
  <Inside kind="burrow" lamp={1}>
    <BedBack x={900} />
    <Character id="pip" x={900} y={up ? 800 : 870} size={0.72} mood={up ? "surprised" : "sleepy"} jump={at("sat")} look={[0.5, -0.4]} />
    {frame < at("flew") && <Over x={900} y={up ? 800 : 870} size={0.72}><CapArt /></Over>}
    <BedFront x={900} quilt="#f9a8d4" />
  </Inside>
  {frame >= at("flew") && <SVG><g transform={`translate(${900 + t * 700 - 260} ${360 - Math.sin(t * Math.PI) * 280 + t * 120}) rotate(${t * 540}) scale(1.6) translate(-100 -40)`}><CapArt /></g></SVG>}
  <Pop at={at("sat")}><T x={500} y={150} size={84} bg="#db2777" rotate={-2}>Pip sat up!</T></Pop>
  <Pop at={at("whoosh")}><Shake at={at("whoosh")}><T x={1450} y={560} size={130} color="#c7d2fe" stroke rotate={3}>WHOOSH!</T></Shake></Pop>
</>; };

// 41  "Mimi rolled out of her basket, plop, onto a soft pillow."
const S41 = () => { const { at, frame } = useLine(); const t = ease(frame, at("rolled"), 50); return <>
  <Inside kind="room" lamp={1}>
    <BasketBack x={700} />
    <Pillow x={1300} y={820} s={1.4} />
    <div style={{ ...FULL, transform: `translate(${t * 600}px, ${-Math.sin(t * Math.PI) * 140 + t * 20}px) rotate(${t * 360}deg)`, transformOrigin: `700px 700px` }}><Character id="mimi" x={700} y={800} size={0.62} mood={t > 0.95 ? "surprised" : t > 0 ? "worried" : "sleepy"} /></div>
    {t < 0.3 && <BasketFront x={700} />}
  </Inside>
  <Pop at={at("rolled")}><T x={600} y={150} size={84} bg="#d97706" rotate={-2}>Roll, roll...</T></Pop>
  <Pop at={at("plop")}><Shake at={at("plop")}><T x={1300} y={380} size={130} color="#f9a8d4" stroke rotate={3}>PLOP!</T></Shake></Pop>
  <Pop at={at("pillow")}><T x={1400} y={170} size={76} bg="#db2777" rotate={2}>A soft pillow</T></Pop>
</>; };

// 42  "Bobo was having a sleepover at Granny's. He sat up in bed."
const S42 = () => { const { at, frame } = useLine(); const up = frame >= at("sat"); return <>
  <Inside kind="room" lamp={0.6}>
    <BedBack x={1000} w={420} color="#a16207" />
    <Character id="bobo" x={1000} y={up ? 860 : 940} size={0.72} mood={up ? "surprised" : "sleepy"} jump={at("sat")} look={[0.6, -0.4]} />
    <Over x={1000} y={up ? 860 : 940} size={0.72}><CapArt /></Over>
    <BedFront x={1000} w={420} quilt="#60a5fa" y={690} />
  </Inside>
  <Pop at={at("sleepover")}><T x={520} y={160} size={80} bg="#2563eb" rotate={-2}>A sleepover at Granny's!</T></Pop>
  <Pop at={at("sat")}><T x={1450} y={560} size={92} color="#fde047" stroke rotate={3}>Bobo sat up!</T></Pop>
</>; };

// 43  Bobo: "Huh? Is that thunder?"
const S43 = () => { const { at, frame } = useLine(); return <>
  <Focus x={1000} y={560} to={1.4} tx={760} ty={560}><Inside kind="room" lamp={0.6}>
    <BedBack x={1000} w={420} color="#a16207" />
    <Character id="bobo" x={1000} y={860} size={0.72} mood="surprised" pose="shrug" look={[1, -0.6]} />
    <Over x={1000} y={860} size={0.72}><CapArt /></Over>
    <BedFront x={1000} w={420} quilt="#60a5fa" y={690} />
  </Inside></Focus>
  <Pop at={at("huh")}><T x={1420} y={180} size={120} color="#fde047" stroke rotate={3}>Huh?</T></Pop>
  <Pop at={at("thunder")}><T x={1420} y={400} size={92} bg="#475569" rotate={-2}>Thunder?</T></Pop>
  {frame >= at("thunder") && <Pop at={at("thunder")}><Icon name="question" x={1700} y={620} size={160} color="purple" /></Pop>}
</>; };

// 44  "Soon, everyone came outside in their pajamas."
const S44 = () => { const { at, frame } = useLine(); const p = ease(frame, at("everyone") - 10, 50); const wL = (x: number) => mix(x - 500, x, p), wR = (x: number) => mix(x + 500, x, p); return <>
  <Crowd d={{ mood: "worried" }} g={{ x: wL(300), walk: p < 1 }} b={{ x: wL(560), walk: p < 1 }} p={{ x: wR(1420), walk: p < 1 }} m={{ x: wR(1650), walk: p < 1 }} />
  <Pop at={at("outside")}><T x={960} y={130} size={84} bg="#4338ca" rotate={-2}>Everyone came outside!</T></Pop>
  <Pop at={at("pajamas")}><T x={1500} y={290} size={96} color="#c7d2fe" stroke rotate={3}>Pajamas!</T></Pop>
</>; };

// 45  "Granny Bear held up her lantern, sleepy and surprised."
const S45 = () => { const { at, frame } = useLine(); return <>
  <Focus x={300} y={460} to={1.7} tx={700} ty={560}><Crowd g={{ mood: frame >= at("surprised") ? "surprised" : "sleepy" }} /></Focus>
  <Pop at={at("lantern")}><T x={1400} y={200} size={86} bg="#ca8a04" rotate={2}>Her lantern</T></Pop>
  <Pop at={at("sleepy")}><T x={1400} y={380} size={76} color="#c7d2fe" stroke rotate={-2}>Sleepy...</T></Pop>
  <Pop at={at("surprised")}><T x={1400} y={520} size={86} color="#fde047" stroke rotate={2}>...and surprised!</T></Pop>
</>; };

// 46  Granny: "Goodness me! What is all this noise?"
const S46 = () => { const { at } = useLine(); return <>
  <Crowd g={{ mood: "surprised", look: [1, -0.1] }} d={{ mood: "worried" }} />
  <Pop at={at("goodness")}><T x={560} y={150} size={96} bg="#be185d" rotate={-3}>Goodness me!</T></Pop>
  <Pop at={at("noise")}><T x={1400} y={170} size={86} color="#fde047" stroke rotate={3}>What is all this noise?</T></Pop>
</>; };

// 47  Pip: "The baby birds are crying!"
const S47 = () => { const { at } = useLine(); return <>
  <Crowd p={{ mood: "worried", pose: "point", face: "right", look: [0.6, -1] }} />
  <Pop at={at("birds")}><T x={1200} y={150} size={92} bg="#2563eb" rotate={2}>The baby birds!</T></Pop>
  <Pop at={at("crying")}><T x={1580} y={300} size={86} color="#93c5fd" stroke rotate={-2}>Crying!</T></Pop>
</>; };

// 48  Mimi: "And I was having the nicest dream."
const S48 = () => { const { at } = useLine(); return <>
  <Crowd m={{ mood: "sleepy", pose: "think" }} />
  <Thought x={1560} y={250} w={480} h={300} at={at("dream")} tail={[1650, 440]}>
    <div style={{ ...FULL, background: "linear-gradient(180deg,#fce7f3,#e0e7ff)" }} />
    <Character id="mimi" x={150} y={280} size={0.3} mood="excited" pose="cheer" />
    <Icon name="cake" x={340} y={180} size={150} color="pink" />
  </Thought>
  <Pop at={at("nicest")}><T x={900} y={140} size={86} bg="#d97706" rotate={-2}>The nicest dream...</T></Pop>
</>; };

// 49  "Dholu stopped singing. He looked at all the sleepy faces."
const S49 = () => { const { at, frame } = useLine(); return <>
  <Crowd d={{ mood: frame >= at("looked") ? "worried" : "surprised", look: frame >= at("faces") ? [1, 0] : [-1, 0], face: frame >= at("faces") ? "right" : "left" }} />
  <Pop at={at("stopped")}><Mark kind="cross" x={960} y={200} size={150} /></Pop>
  <Pop at={at("stopped")}><T x={500} y={150} size={80} bg="#64748b" rotate={-2}>No more singing</T></Pop>
  <Pop at={at("sleepy")}><T x={1450} y={150} size={84} color="#c7d2fe" stroke rotate={3}>Sleepy faces...</T></Pop>
</>; };

// 50  "His long ears drooped down, down, down."
const S50 = () => { const { at, frame } = useLine(); const d = 70 * ease(frame, at("drooped"), Math.max(30, at("down", 3) - at("drooped") + 20)); return <>
  <Focus x={960} y={380} to={1.9} tx={960} ty={540}><Crowd d={{ mood: "neutral", earTilt: d, look: [0, 0.5] }} /></Focus>
  <Pop at={at("down")}><T x={400} y={300} size={90} color="#c7d2fe" stroke rotate={-3}>Down...</T></Pop>
  <Pop at={at("down", 2)}><T x={1520} y={420} size={90} color="#c7d2fe" stroke rotate={3}>down...</T></Pop>
  <Pop at={at("down", 3)}><T x={500} y={600} size={90} color="#c7d2fe" stroke rotate={-2}>down.</T></Pop>
</>; };

// 51  Dholu: "Oh no. I didn't mean to wake you all up."
const S51 = () => { const { at } = useLine(); return <>
  <Crowd d={{ mood: "sad", look: [1, 0.2], face: "right" }} g={{ mood: "neutral" }} b={{ mood: "neutral" }} />
  <Pop at={at("oh")}><T x={960} y={120} size={92} color="#c7d2fe" stroke rotate={-2}>Oh no...</T></Pop>
  <Pop at={at("mean")}><T x={1400} y={290} size={80} bg="#64748b" rotate={2}>I didn't mean to!</T></Pop>
</>; };

// 52  "From the far hill, Jaggu came trotting back down."
const S52 = () => { const { at, frame, dur } = useLine(); const p = ease(frame, at("trotting") - 10, dur - at("trotting")); return <>
  <Village t="night" lit={[1, 1, 1, 1]} nest={["cry", "cry", "cry"]} patch={false}>
    <Character id="jaggu" x={mix(FAR_HILL[0], 1350, p)} y={mix(FAR_HILL[1], GY, p)} size={mix(0.22, 0.56, p)} face="left" walk mood="happy" look={[-1, 0.2]} />
    <Dholu x={760} face="right" mood="sad" look={[1, -0.2]} />
  </Village>
  <Pop at={at("far")}><T x={1500} y={170} size={80} bg="#b45309" rotate={2}>From the far hill...</T></Pop>
  <Pop at={at("trotting")}><T x={1150} y={330} size={92} color="#fde047" stroke rotate={-2}>Trot, trot!</T></Pop>
</>; };

/** The sorry two-shot at night with the lights on: Dholu left (facing right), Jaggu right. */
export const Sorry: React.FC<{ d?: Who; j?: Who; children?: React.ReactNode }> = ({ d = {}, j = {}, children }) => <>
  <Village t="night" lit={[1, 1, 1, 1]} nest={["cry", "cry", "cry"]} patch={false}>
    <Dholu x={760} face="right" mood="sad" look={[1, -0.2]} {...d} />
    <Jaggu x={1220} face="left" mood="happy" look={[-1, -0.3]} {...j} />
  </Village>
  {children}
</>;

// 53  Jaggu: "I did try to tell you, Dholu."
const S53 = () => { const { at } = useLine(); return <Sorry j={{ mood: "neutral", pose: "open" }}>
  <Pop at={at("try")}><T x={1300} y={170} size={86} bg="#b45309" rotate={2}>I did try to tell you.</T></Pop>
</Sorry>; };

// 54  Dholu: "You did. I should have listened to you, my friend."
const S54 = () => { const { at, frame } = useLine(); return <Sorry d={{ mood: frame >= at("listened") ? "thinking" : "sad", look: [1, -0.3] }} j={{ mood: "happy" }}>
  <Pop at={at("listened")}><T x={720} y={160} size={86} bg="#7c3aed" rotate={-2}>I should have listened.</T></Pop>
  <Pop at={at("friend")}><Hearts x={990} y={330} at={at("friend")} count={4} /></Pop>
</Sorry>; };

// 55  Dholu: "I'm so sorry, everyone. I just wanted to sing."
const S55 = () => { const { at } = useLine(); return <>
  <Crowd j={{ mood: "happy" }} d={{ mood: "sad", look: [0, 0.3], face: "right" }} g={{ mood: "neutral" }} b={{ mood: "neutral" }} p={{ mood: "neutral" }} m={{ mood: "neutral" }} />
  <Pop at={at("sorry")}><T x={960} y={120} size={110} bg="#db2777" rotate={-2}>So sorry!</T></Pop>
  <Pop at={at("sing")}><T x={1500} y={290} size={76} color="#c7d2fe" stroke rotate={2}>I just wanted to sing.</T></Pop>
</>; };

// 56  "Granny Bear smiled a kind, sleepy smile."
const S56 = () => { const { at } = useLine(); return <>
  <Focus x={300} y={460} to={1.7} tx={700} ty={560}><Crowd g={{ mood: "happy" }} /></Focus>
  <Pop at={at("smiled")}><T x={1400} y={220} size={92} bg="#be185d" rotate={2}>A kind smile</T></Pop>
  <Hearts x={700} y={300} at={at("kind")} count={5} />
</>; };

// 57  Granny: "Dholu, you have a wonderful, big voice."
const S57 = () => { const { at, frame } = useLine(); return <>
  <Crowd g={{ mood: "happy", look: [1, -0.2] }} d={{ mood: frame >= at("wonderful") ? "surprised" : "sad", face: "left", look: [-1, -0.1] }} />
  <Pop at={at("wonderful")}><T x={760} y={140} size={86} bg="#be185d" rotate={-2}>A wonderful, big voice!</T></Pop>
  <Sparkles x={960} y={300} at={at("big")} spread={220} color="#fde047" />
</>; };

// 58  Granny: "But a big voice needs the right time and the right place."
const S58 = () => { const { at } = useLine(); return <>
  <Crowd g={{ mood: "happy", pose: "point", look: [1, -0.2] }} d={{ mood: "thinking", face: "left", look: [-1, -0.2] }} />
  <Pop at={at("time")}><Icon name="clock" x={760} y={190} size={150} color="#f59e0b" /></Pop>
  <Pop at={at("time")}><T x={760} y={330} size={84} bg="#2563eb" rotate={-2}>The right TIME</T></Pop>
  <Pop at={at("place")}><Icon name="house" x={1320} y={190} size={150} color="#ec4899" /></Pop>
  <Pop at={at("place")}><T x={1320} y={330} size={84} bg="#db2777" rotate={2}>The right PLACE</T></Pop>
</>; };

// 59  Bobo: "I know! What if you sing tomorrow morning, on top of the hill?"
const S59 = () => { const { at } = useLine(); return <>
  <Crowd b={{ mood: "excited", pose: "point", look: [1, -0.4], jump: at("know") }} d={{ mood: "surprised", face: "left", look: [-1, 0] }} />
  <Pop at={at("know")}><Icon name="bulb" x={560} y={140} size={150} color="yellow" /></Pop>
  <Thought x={1450} y={240} w={620} h={360} at={at("tomorrow")} tail={[620, 430]}>
    <div style={{ position: "absolute", left: -650, top: -360, width: W, height: H, transform: "scale(0.36)", transformOrigin: "960px 640px" }}><HillTop log={false} /></div>
  </Thought>
  <Pop at={at("hill")}><T x={1450} y={490} size={70} bg="#16a34a" rotate={2}>Top of the hill!</T></Pop>
</>; };

// 60  "Dholu's ears popped back up."
const S60 = () => { const { at, frame } = useLine(); const e = frame >= at("popped") ? Math.max(-8, 70 * (1 - (frame - at("popped")) / 6)) : 70; return <>
  <Focus x={960} y={380} to={1.9} tx={960} ty={540}><Crowd d={{ mood: frame >= at("popped") ? "excited" : "neutral", earTilt: e, look: [0, -0.4] }} /></Focus>
  <Pop at={at("popped")}><Shake at={at("popped")}><T x={420} y={260} size={150} color="#fde047" stroke rotate={-4}>POP!</T></Shake></Pop>
  <Pop at={at("up")}><T x={1500} y={300} size={86} bg="#78716c" rotate={3}>Ears up!</T></Pop>
</>; };

// 61  Dholu: "In the morning? When nobody is sleeping?"
const S61 = () => { const { at, frame } = useLine(); return <>
  <Crowd d={{ mood: frame >= at("nobody") ? "excited" : "thinking", face: "left", pose: "think", look: [-0.6, -0.5] }} />
  <Pop at={at("morning")}><Icon name="sun" x={760} y={190} size={170} color="yellow" /></Pop>
  <Pop at={at("morning")}><T x={760} y={350} size={80} bg="#f59e0b" rotate={-2}>In the morning?</T></Pop>
  <Pop at={at("nobody")}><T x={1350} y={200} size={76} color="#fde047" stroke rotate={2}>Nobody sleeping?</T></Pop>
</>; };

// 62  Bobo: "Yes! We can have a sunrise sing-along!"
const S62 = () => { const { at, frame } = useLine(); return <>
  <Crowd b={{ mood: "excited", pose: "cheer", jump: at("yes") }} d={{ mood: "excited", face: "left", look: [-1, 0] }} p={{ mood: "happy" }} m={{ mood: "happy" }} g={{ mood: "happy" }} />
  <Pop at={at("yes")}><T x={560} y={140} size={110} color="#fde047" stroke rotate={-3}>Yes!</T></Pop>
  <Pop at={at("sunrise")}><T x={1300} y={170} size={92} bg="#f97316" rotate={2}>A sunrise sing-along!</T></Pop>
  {frame >= at("sunrise") && <Notes x={1300} y={420} n={5} c="#fde047" />}
</>; };

// 63  "Then Dholu had one more idea."
const S63 = () => { const { at } = useLine(); return <>
  <Focus x={960} y={420} to={1.6} tx={960} ty={560}><Crowd d={{ mood: "thinking", pose: "think", face: "right", look: [0.6, -0.8] }} /></Focus>
  <Pop at={at("idea")}><Icon name="bulb" x={1240} y={170} size={200} color="yellow" /></Pop>
  <Pop at={at("one")}><T x={480} y={230} size={92} bg="#7c3aed" rotate={-3}>One more idea!</T></Pop>
</>; };

/** Under the nest tree at night: Dholu (and Jaggu) singing the baby birds to sleep. */
const Lull: React.FC<{ modes: ChickMode[]; jaggu?: boolean; children?: React.ReactNode; dMood?: Mood; jAt?: number }> = ({ modes, jaggu, children, dMood = "happy", jAt }) => <>
  <Focus x={1500} y={520} to={1.55} tx={1100} ty={540}><Village t="night" lit={[1, 1, 1, 1]} nest={modes} patch={false}>
    <Character id="dholu" x={1300} y={GY} size={0.6} face="right" mood={dMood} look={[0.6, -1]} />
    {jaggu && <Character id="jaggu" x={1760} y={GY} size={0.5} face="left" mood="sleepy" look={[-0.6, -1]} at={jAt} />}
  </Village></Focus>
  {children}
</>;

// 64  Dholu: "First, let me help the baby birds fall asleep again."
const S64 = () => { const { at } = useLine(); return <Lull modes={["cry", "cry", "cry"]}>
  <Pop at={at("help")}><T x={500} y={160} size={84} bg="#7c3aed" rotate={-2}>Let me help!</T></Pop>
  <Pop at={at("asleep")}><T x={500} y={330} size={76} color="#c7d2fe" stroke rotate={2}>Back to sleep...</T></Pop>
</Lull>; };

// 65  "Very, very softly, Dholu hummed a lullaby. Mmm, mmm, mmm."
const S65 = () => { const { at, frame } = useLine(); const m: ChickMode = frame >= at("mmm", 2) ? "awake" : "cry"; return <Lull modes={[m, m, m]} dMood="sleepy">
  {frame >= at("hummed") && <Notes x={1050} y={420} n={3} c="#c7d2fe" size={48} speed={110} spread={60} />}
  <Pop at={at("softly")}><T x={480} y={150} size={84} color="#c7d2fe" stroke rotate={-2}>Very, very softly...</T></Pop>
  <Pop at={at("lullaby")}><T x={480} y={320} size={80} bg="#6366f1" rotate={2}>A lullaby</T></Pop>
  <Pop at={at("mmm")}><T x={520} y={560} size={70} color="#e0e7ff" stroke rotate={-2}>Mmm, mmm, mmm</T></Pop>
</Lull>; };

// 66  "Jaggu joined in, sweet and low. Ooo, ooo, ooo."
const S66 = () => { const { at } = useLine(); return <Lull modes={["awake", "awake", "awake"]} jaggu jAt={at("jaggu")} dMood="sleepy">
  <Notes x={1050} y={420} n={3} c="#c7d2fe" size={48} speed={110} spread={60} />
  <Notes x={1520} y={480} n={3} c="#f9a8d4" size={48} speed={120} spread={60} />
  <Pop at={at("joined")}><T x={480} y={150} size={84} bg="#b45309" rotate={-2}>Jaggu joined in</T></Pop>
  <Pop at={at("ooo")}><T x={500} y={330} size={76} color="#f9a8d4" stroke rotate={2}>Ooo, ooo, ooo</T></Pop>
</Lull>; };

// 67  "One by one, the baby birds closed their eyes."
const S67 = () => { const { at, frame } = useLine(); const c0 = at("closed") - 10; const m = (i: number): ChickMode => frame >= c0 + i * 18 ? "sleep" : "awake"; return <>
  <div style={{ ...FULL, background: SKY.night }} /><StarField h={700} n={50} seed={8} /><BigMoon x={1600} y={180} r={70} />
  <SVG><circle cx={960} cy={300} r={520} fill="#15803d" opacity={0.9} /><circle cx={360} cy={140} r={300} fill="#166534" /><circle cx={1500} cy={120} r={300} fill="#166534" /></SVG>
  <Nest x={960} y={600} s={2.1} modes={[m(0), m(1), m(2)]} />
  {frame >= c0 + 36 && <Zzz x={1200} y={380} at={c0 + 36} />}
  <Pop at={at("one")}><T x={480} y={180} size={84} color="#c7d2fe" stroke rotate={-2}>One by one...</T></Pop>
  <Pop at={at("closed")}><T x={1480} y={180} size={80} bg="#4338ca" rotate={2}>Eyes closed</T></Pop>
</>; };

// 68  "And one by one, the lights went out again."
const S68 = () => { const { at, frame } = useLine(); const t0 = at("lights"); const L = (i: number) => frame >= t0 + i * 14 ? 0 : 1; return <>
  <Village t="night" lit={[L(3), L(1), L(2), L(0)]} zzz={frame >= t0 + 56} patch={false} />
  <Pop at={at("one")}><T x={760} y={130} size={80} color="#c7d2fe" stroke rotate={-2}>One by one...</T></Pop>
  <Pop at={at("out")}><T x={1450} y={280} size={84} bg="#312e81" rotate={2}>Lights out!</T></Pop>
</>; };

// 69  "The next morning, the sun came up, golden and bright."
const S69 = () => { const { at, frame, dur } = useLine(); const sy = mix(700, 230, ease(frame, 0, dur)); return <>
  <HillTop sunY={sy} log={false} />
  <Pop at={at("morning")}><T x={560} y={140} size={84} bg="#f97316" rotate={-2}>The next morning...</T></Pop>
  <Pop at={at("golden")}><T x={600} y={320} size={96} color="#fde047" stroke rotate={2}>Golden and bright!</T></Pop>
  <Sparkles x={1480} y={sy} at={at("golden")} spread={300} color="#fef08a" />
</>; };

// 70  "Everyone climbed to the top of the hill."
const S70 = () => { const { frame, at, dur } = useLine(); const p = ease(frame, 0, dur); const w = (x: number, k: number) => mix(x - 1200 - k * 60, x, clamp01(p * 1.15)); return <>
  <Sing birds="none" g={{ x: w(200, 0), walk: p < 0.87 }} b={{ x: w(420, 1), walk: p < 0.87 }} j={{ x: w(660, 2), walk: p < 0.87, face: "right" }} d={{ x: w(960, 3), walk: p < 0.87, face: "right" }} p={{ x: w(1240, 4), walk: p < 0.87, face: "right" }} />
  <Pop at={at("climbed")}><T x={1500} y={150} size={96} color="#fde047" stroke rotate={3}>To the top!</T></Pop>
</>; };

// 71  "Pip brought her little drum, and the birds sat in a row."
const S71 = () => { const { at, frame } = useLine(); const r = at("row"); return <>
  <HillTop>
    <SVG>{[0, 1, 2].map((i) => frame >= r - 20 + i * 10 ? <Chick key={i} x={1460 + i * 100} y={690} s={0.9} c={["#fde047", "#fdba74", "#fef08a"][i]} seed={i} /> : null)}</SVG>
    <Character id="dholu" x={760} y={GY} size={0.7} face="right" mood="happy" look={[1, 0]} />
    <Pip x={1080} size={0.6} face="left" mood="excited" pose="hold" look={[0.5, 0.4]} />
    {frame >= at("drum") && <Drum x={1210} y={770} s={0.8} />}
  </HillTop>
  <Pop at={at("drum")}><T x={1100} y={160} size={84} bg="#ef4444" rotate={-2}>Her little drum!</T></Pop>
  <Pop at={at("row")}><T x={1560} y={360} size={76} bg="#ca8a04" rotate={2}>Birds in a row</T></Pop>
</>; };

// 72  Bobo: "Ready, everyone? One, two, three!"
const S72 = () => { const { at, frame } = useLine(); const n = frame >= at("three") ? 3 : frame >= at("two") ? 2 : frame >= at("one") ? 1 : 0; return <>
  <Sing b={{ mood: "excited", pose: frame % 30 < 15 && n > 0 ? "cheer" : "point", look: [1, -0.3] }} />
  <Pop at={at("ready")}><T x={560} y={150} size={84} bg="#2563eb" rotate={-2}>Ready, everyone?</T></Pop>
  {n > 0 && <T x={1300} y={230} size={190} color="#fde047" stroke rotate={3}>{String(n)}</T>}
</>; };

// 73  "Jaggu sang high, the birds sang tweet, and Pip's drum went boom, boom!"
const S73 = () => { const { at, frame } = useLine(); const hits = [at("boom"), at("boom", 2)]; return <>
  <Sing birds={frame >= at("tweet") ? "sing" : "sit"} hits={hits} j={{ mood: "excited", pose: "open", talk: frame >= at("sang") && frame < at("birds"), look: [0.4, -1] }} p={{ mood: "excited", jump: at("boom") }} />
  {frame >= at("sang") && <Notes x={700} y={300} n={4} c="#f9a8d4" size={56} />}
  <Pop at={at("high")}><T x={660} y={140} size={80} color="#f9a8d4" stroke rotate={-2}>La-la-la!</T></Pop>
  <Pop at={at("tweet")}><T x={1560} y={480} size={86} color="#fde047" stroke rotate={3}>Tweet!</T></Pop>
  <Pop at={at("boom")}><Shake at={at("boom")}><T x={1300} y={160} size={100} bg="#ef4444" rotate={2}>Boom, boom!</T></Shake></Pop>
</>; };

// 74  "Then came Dholu's big moment."
const S74 = () => { const { at, frame } = useLine(); return <>
  <Sing d={{ mood: "excited", pose: "wave", look: [-0.2, 0] }} />
  <div style={{ ...FULL, background: `radial-gradient(circle at 960px 520px, rgba(255,255,255,0) 0%, rgba(255,255,255,0) 18%, rgba(30,27,75,${0.35 * ease(frame, at("big") - 10, 20)}) 34%)` }} />
  <Sparkles x={960} y={350} at={at("big")} spread={260} color="#fde047" count={12} />
  <Pop at={at("big")}><T x={960} y={130} size={100} color="#fde047" stroke rotate={-2}>Dholu's BIG moment!</T></Pop>
</>; };

// 75  Dholu: "HEE-HAW! HEE-HAW! HEE-HAAAW!" (morning, everyone loves it)
const S75 = () => { const { at, frame } = useLine(); const mo = mouthOf(960, GY, 0.7); const hops = [at("heehaw"), at("heehaw", 2), at("heehaw", 3)]; return <>
  <Sing d={{ mood: "excited", pose: "cheer", look: [-0.2, -0.6] }} b={{ mood: "excited", pose: "cheer", jump: hops[0] }} j={{ mood: "excited", pose: "cheer", jump: hops[1] }} p={{ mood: "excited", pose: "cheer", jump: hops[2] }} g={{ mood: "excited", pose: "wave" }} birds="sing" />
  <Boom x={mo[0]} y={mo[1]} at={0} s={1.1} c="#f472b6" />
  <Notes x={960} y={260} n={6} c="#fde047" spread={300} />
  <Pop at={hops[0]}><T x={420} y={170} size={110} color="#fde047" stroke rotate={-5}>HEE-HAW!</T></Pop>
  <Pop at={hops[1]}><T x={1520} y={150} size={110} color="#fde047" stroke rotate={5}>HEE-HAW!</T></Pop>
  <Pop at={hops[2]}><T x={960} y={110} size={130} color="#f9a8d4" stroke rotate={-2}>HEE-HAAAW!</T></Pop>
</>; };

// 76  "This time, everyone cheered and clapped!"
const S76 = () => { const { at, frame } = useLine(); const c = frame >= at("cheered"); const pz: Pose = c && frame % 20 < 10 ? "cheer" : "open"; return <>
  <Sing d={{ mood: "excited", pose: "cheer" }} g={{ mood: "excited", pose: pz }} b={{ mood: "excited", pose: pz, jump: at("cheered") }} j={{ mood: "excited", pose: pz, jump: at("clapped") }} p={{ mood: "excited", pose: pz, jump: at("cheered") + 8 }} birds="sing" />
  {c && <Hearts x={960} y={300} at={at("cheered")} count={8} />}
  <Pop at={at("cheered")}><T x={960} y={130} size={120} color="#fde047" stroke rotate={-3}>Hooray!</T></Pop>
  <Pop at={at("clapped")}><T x={1500} y={300} size={80} bg="#db2777" rotate={2}>Clap, clap!</T></Pop>
</>; };

// 77  Granny: "Now that is the perfect song, at the perfect time!"
const S77 = () => { const { at } = useLine(); return <>
  <Focus x={500} y={500} to={1.4} tx={700} ty={560}><Sing g={{ mood: "excited", pose: "cheer", look: [1, -0.2] }} d={{ mood: "excited" }} /></Focus>
  <Pop at={at("song")}><T x={1400} y={180} size={92} bg="#be185d" rotate={2}>The perfect song!</T></Pop>
  <Pop at={at("time")}><T x={1400} y={360} size={92} color="#fde047" stroke rotate={-2}>The perfect time!</T></Pop>
  <Pop at={at("time")}><Icon name="sun" x={1700} y={560} size={140} color="yellow" /></Pop>
</>; };

// 78  Dholu: "Thank you, Jaggu, for being such a good friend."
const S78 = () => { const { at } = useLine(); return <>
  <HillTop>
    <Jaggu x={760} mood="happy" look={[1, -0.4]} />
    <Dholu x={1140} mood="happy" pose="open" look={[-1, 0.1]} />
  </HillTop>
  <Pop at={at("thank")}><T x={960} y={140} size={92} bg="#7c3aed" rotate={-2}>Thank you, Jaggu!</T></Pop>
  <Pop at={at("friend")}><T x={1500} y={300} size={80} color="#fda4af" stroke rotate={2}>A good friend</T></Pop>
  <Hearts x={950} y={330} at={at("friend")} count={6} />
</>; };

// 79  Jaggu: "And thank you for listening, Dholu!"
const S79 = () => { const { at } = useLine(); return <>
  <HillTop>
    <Jaggu x={760} mood="excited" pose="cheer" look={[1, -0.4]} jump={at("listening")} />
    <Dholu x={1140} mood="excited" look={[-1, 0.1]} />
  </HillTop>
  <Pop at={at("listening")}><T x={960} y={140} size={92} bg="#b45309" rotate={2}>Thank you for listening!</T></Pop>
  <Sparkles x={960} y={350} at={at("listening")} spread={280} color="#fde047" />
</>; };

// 80  Bobo: "There's a right time and a right place for everything, even a big song."
const S80 = () => { const { at, frame } = useLine(); return <>
  <HillTop log={false}>
    <Character id="dholu" x={1640} y={GY} size={0.6} face="left" mood="happy" look={[-1, 0]} />
    <Character id="bobo" x={360} y={GY} size={0.8} mood="excited" pose={frame >= at("everything") ? "cheer" : "open"} look={[0.6, -0.2]} jump={at("song")} />
  </HillTop>
  <Pop at={at("time")}><T x={1000} y={180} size={100} bg="#db2777" rotate={-2}>A right TIME</T></Pop>
  <Pop at={at("place")}><T x={1000} y={360} size={100} bg="#2563eb" rotate={2}>and a right PLACE</T></Pop>
  <Pop at={at("everything")}><T x={1000} y={540} size={110} color="#fde047" stroke rotate={-2}>for everything!</T></Pop>
</>; };

// 81  Bobo: "And when a good friend gives kind advice, it's smart to listen."
const S81 = () => { const { at, frame } = useLine(); return <>
  <HillTop log={false}>
    <Character id="jaggu" x={1640} y={GY} size={0.56} face="left" mood="happy" look={[-1, -0.2]} />
    <Character id="bobo" x={360} y={GY} size={0.8} mood="happy" pose={frame >= at("listen") ? "cheer" : "point"} look={[0.6, -0.2]} />
  </HillTop>
  <Pop at={at("kind")}><T x={1000} y={200} size={92} bg="#b45309" rotate={-2}>Kind advice?</T></Pop>
  <Pop at={at("listen")}><T x={1000} y={400} size={130} color="#fde047" stroke rotate={2}>LISTEN!</T></Pop>
  <Hearts x={1640} y={320} at={at("kind")} count={4} />
</>; };

// 82  Bobo: "Little explorers, when is the best time for YOUR loudest song?"
const S82 = () => { const { at, frame } = useLine(); return <>
  <HillTop log={false}>
    <Character id="bobo" x={480} y={GY} size={0.82} mood="happy" pose="point" look={[0.6, -0.3]} />
  </HillTop>
  <Pop at={at("best")}><div style={{ position: "absolute", left: 1000, top: 220, width: 320, height: 320, borderRadius: 40, background: SKY.sunrise, border: "8px solid white" }} /><Icon name="sun" x={1160} y={380} size={190} color="yellow" /></Pop>
  <Pop at={at("best") + 12}><div style={{ position: "absolute", left: 1400, top: 220, width: 320, height: 320, borderRadius: 40, background: SKY.night, border: "8px solid white" }} /><SVG><circle cx={1600} cy={330} r={50} fill="#f1f5f9" /></SVG><Zzz x={1500} y={440} /></Pop>
  {frame >= at("loudest") && <Notes x={1160} y={300} n={3} c="#7c3aed" />}
  <Pop at={at("explorers")}><T x={1360} y={110} size={64} bg="#7c3aed" rotate={-2}>When is the best time...</T></Pop>
  <Pop at={at("your")}><T x={1360} y={660} size={84} color="#fde047" stroke rotate={2}>for YOUR loudest song?</T></Pop>
</>; };

// 83  Bobo: "Bye-bye, little explorers! See you in the next story!"
const S83 = () => { const { at, sec } = useLine(); return <>
  <Sing b={{ x: 420, mood: "excited", pose: "wave", jump: at("byebye") }} d={{ mood: "excited", pose: "wave" }} j={{ mood: "happy", pose: "wave" }} p={{ mood: "happy", pose: "wave" }} g={{ mood: "happy", pose: "wave" }} birds="sing" />
  <TitleSign x={1300} y={230} scale={0.72} at={sec(0.05)} />
  <Pop at={at("next")}><T x={1300} y={470} size={76} bg="#2563eb" rotate={2}>See you next time!</T></Pop>
  <Hearts x={1300} y={420} at={at("story")} count={5} />
</>; };

/* ============================== thumbnail art (no text) ============================== */
// Dholu BIG, singing his loudest under the moon, sound rings, the sleeping village with Zs behind. Title LEFT.
const ThumbArt: React.FC = () => <>
  <Village t="night" zzz patch={false} fire={false} />
  <div style={{ position: "absolute", left: 1380 - 520, top: 0, width: 1040, height: 1040, borderRadius: "50%", background: "radial-gradient(circle, rgba(224,231,255,0.35) 0%, rgba(224,231,255,0) 70%)" }} />
  <Character id="dholu" x={1440} y={1150} size={1.3} face="left" mood="excited" pose="cheer" look={[-0.2, -0.8]} />
  <OpenMouth x={1440} y={1150} s={1.3} o={1} />
  <Boom x={1440} y={mouthOf(1440, 1150, 1.3)[1]} at={-100} s={1.3} />
  <Notes x={1300} y={300} n={4} c="#fde047" size={90} spread={200} />
</>;

export default episode({
  id: "x11",
  timing,
  world: "story",
  wide: true,
  accent: "#fde047",
  flags: {},
  thumb: { art: ThumbArt, title: "Sing at MIDNIGHT?", sub: "Uh-oh... what next?", side: "left", color: "#fde047" },
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27, S28, S29, S30, S31, S32, S33, S34, S35, S36, S37, S38, S39, S40, S41, S42, S43, S44, S45, S46, S47, S48, S49, S50, S51, S52, S53, S54, S55, S56, S57, S58, S59, S60, S61, S62, S63, S64, S65, S66, S67, S68, S69, S70, S71, S72, S73, S74, S75, S76, S77, S78, S79, S80, S81, S82, S83],
});
