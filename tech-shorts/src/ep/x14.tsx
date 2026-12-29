// x14: Bobo the Story Explorer, Episode 14: "Jaggu and the Mystery Boom"  (16:9 long video, daily run 2026-12-29)
// PANCHATANTRA SERIES #9: The Jackal and the Drum (Gomaya the jackal hears a frightening sound in the forest, finds the
// courage to go and look, and discovers it is only a drum whose skin is struck by a branch in the wind). Kid-safe retelling.
// One windy pink-and-gold evening, Jaggu the jackal skips past the Whispering Woods: BOOM! He runs to the meadow, where Pip,
// Mimi and Rocky guess what it could be (a giant patting his tummy, an elephant with stompy feet, a thunder cloud that fell
// out of the sky) and the mystery BOOM grows bigger with every guess. Bobo asks: did anyone SEE it? Then we don't know yet if
// it's scary at all. Granny comes too with her lantern ("let's stay together on the path"). In the woods: BOOM, everyone
// jumps; Jaggu peeks from a bush, sees only wiggly shadows; Bobo: "just one brave step". Step, step... something round and
// red with gold dots under the old oak. Whoosh, a long branch swings down: tap! BOOM! Jaggu jumps... but looks again: the
// branch is tapping it. It's the lost summer-fair DRUM (it rolled down the hill). They roll it home, Granny claps, and that
// night under the first stars Jaggu plays a drum song while everyone dances (Dholu sings along at the right time, hee-haw).
// Lesson: when something seems scary, take a brave little look (with friends and a grown-up close by) and find out.
// Line 0 = Bobo's hook question (Aryan's rule), then the greeting. Places (new vs. the last 2 days): the windy SUNSET lane by
// the Whispering Woods, the meadow at sunset (Granny's porch), inside the woods at DUSK (long shadows, the old oak), the
// village hill at NIGHT with lanterns and first stars.
// Frame 1920x1080, feet on GY = 800, captions y 846-1046. Props for the Short (e30) are exported.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import timing from "../timing/x14.json";
import { episode, useLine, Character, Icon, Sparkles, Hearts, Shake, Pop, Mark, ease } from "../kit";
import type { Mood, Pose } from "../kit";
import { TitleSign } from "./x01";
import { T, Focus, SVG, Granny, Lantern, Notes, Boom } from "./x11";
import { Thought, StarField } from "./x05";
import { Puff, Leaves, tw, wob } from "./x12";
import { Lean, Mini, mouthOf, headOf, Bush } from "./x13";

const FULL: React.CSSProperties = { position: "absolute", inset: 0 };
export const W = 1920, H = 1080, GY = 800;
const rnd = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export type P = [number, number];
export type Who = Partial<{ x: number; y: number; size: number; mood: Mood; pose: Pose; look: P; face: "left" | "right"; holding: string; walk: boolean; jump: number; at: number; out: number; arms: [number, number]; talk: boolean; earTilt: number }>;
export { tw, wob, Lean, Mini, mouthOf, headOf, Bush };

/* ============================== cast ============================== */
export const JS = 0.56;
export const Jaggu: React.FC<Who> = (p) => <Character id="jaggu" x={960} y={GY} size={JS} {...p} />;
const C: React.FC<Who & { id: string }> = ({ id, ...p }) => <Character id={id} x={960} y={GY} size={0.5} {...p} />;

/* ============================== skies ============================== */
export type Tm = "eve" | "dusk" | "night";
export const SKY: Record<Tm, string> = {
  eve: "linear-gradient(180deg, #7b8fe0 0%, #c4a0e6 30%, #f8a8cf 55%, #fdba74 78%, #fde68a 100%)",
  dusk: "linear-gradient(180deg, #5363c2 0%, #9a82d6 35%, #ee9fc4 64%, #fdb47a 100%)",
  night: "linear-gradient(180deg, #0b1340 0%, #1e1b6b 55%, #3b3a9c 100%)",
};
const GRASS: Record<Tm, [string, string, string]> = { eve: ["#b9c98a", "#93b866", "#77a352"], dusk: ["#8fa877", "#6f955c", "#557d4a"], night: ["#3f7a6a", "#2f6458", "#244f47"] };
/** The low evening sun, half behind the hills. */
export const LowSun: React.FC<{ x?: number; y?: number }> = ({ x = 1500, y = 560 }) => { const f = useCurrentFrame(); return <>
  <div style={{ position: "absolute", left: x - 320, top: y - 320, width: 640, height: 640, borderRadius: "50%", background: `radial-gradient(circle, rgba(254,240,138,0.85) 0%, rgba(253,186,116,${0.4 + Math.sin(f / 30) * 0.05}) 40%, rgba(253,186,116,0) 70%)` }} />
  <div style={{ position: "absolute", left: x - 95, top: y - 95, width: 190, height: 190, borderRadius: "50%", background: "#fdba74", border: "8px solid #fb923c" }} />
</>; };
const Clouds: React.FC<{ t?: Tm; speed?: number }> = ({ t = "eve", speed = 1 }) => { const f = useCurrentFrame(); const c = t === "eve" ? "#fde2f0" : "#f5c6e0"; return <>
  <Puff x={(400 + f * 1.2 * speed) % 2300 - 200} y={130} s={0.7} c={c} /><Puff x={(1300 + f * 0.9 * speed) % 2300 - 200} y={230} s={0.5} c="#fff1f8" />
</>; };

/* ============================== props (also used in e30) ============================== */
/** The festival drum: a big red barrel drum with gold rims, gold dots and a tight round top.
 *  (x, y) = bottom centre. hits = local frames when it booms (it bounces); dark = 0..1 hidden in shadow (a mystery shape). */
export const DrumG: React.FC<{ x: number; y: number; s?: number; hits?: number[]; dark?: number; f: number; tilt?: number; roll?: number }> = ({ x, y, s = 1, hits = [], dark = 0, f, tilt = 0, roll = 0 }) => {
  const b = hits.reduce((a, h) => a + (f >= h && f < h + 14 ? Math.sin(((f - h) / 14) * Math.PI) * (1 - (f - h) / 14) : 0), 0);
  const sil = "#2e2350";
  return <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s * (1 + b * 0.05)} ${s * (1 - b * 0.06)})`}>
    <ellipse cx={0} cy={4} rx={170} ry={22} fill="rgba(30,20,60,0.3)" />
    <path d="M-150 -250 Q-178 -125 -150 0 Q0 26 150 0 Q178 -125 150 -250 Z" fill="#dc2626" stroke="#7f1d1d" strokeWidth={7} strokeLinejoin="round" />
    {/* rope zig-zag */}
    <path d={Array.from({ length: 9 }, (_, i) => `${i ? "L" : "M"}${-140 + i * 35} ${i % 2 ? -40 : -210}`).join(" ")} stroke="#fef3c7" strokeWidth={7} fill="none" strokeLinejoin="round" transform={`translate(${(roll * 35) % 70 - 0} 0)`} />
    {[[-110, -125], [-55, -90], [0, -160], [55, -90], [110, -125], [-80, -185], [80, -185], [0, -60]].map(([dx, dy], i) => <circle key={i} cx={dx} cy={dy} r={11} fill="#facc15" stroke="#a16207" strokeWidth={3} />)}
    <path d="M-158 -18 Q0 8 158 -18" stroke="#facc15" strokeWidth={16} fill="none" strokeLinecap="round" />
    <path d="M-158 -18 Q0 8 158 -18" stroke="#a16207" strokeWidth={3} fill="none" strokeLinecap="round" transform="translate(0 9)" />
    {/* tight round top with its gold rim */}
    <ellipse cx={0} cy={-250} rx={152} ry={40} fill="#facc15" stroke="#a16207" strokeWidth={6} />
    <ellipse cx={0} cy={-252 - b * 4} rx={136} ry={32 - b * 6} fill="#fef3c7" stroke="#d6b56a" strokeWidth={4} />
    <ellipse cx={-40} cy={-260} rx={40} ry={8} fill="white" opacity={0.7} />
    {b > 0.05 && [0, 1].map((k) => <ellipse key={k} cx={0} cy={-252} rx={60 + k * 40 + b * 30} ry={(60 + k * 40 + b * 30) * 0.22} fill="none" stroke="#f59e0b" strokeWidth={4} opacity={b} />)}
    {dark > 0 && <path d="M-160 -255 Q-186 -125 -160 6 Q0 34 160 6 Q186 -125 160 -255 Q0 -300 -160 -255 Z" fill={sil} opacity={dark * 0.92} />}
  </g>;
};
export const Drum: React.FC<Omit<React.ComponentProps<typeof DrumG>, "f">> = (p) => { const f = useCurrentFrame(); return <SVG><DrumG {...p} f={f} /></SVG>; };

/** The friendly imaginary giant patting his round tummy (for thought bubbles). (x, y) = feet. */
export const GiantG: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => { const pat = Math.abs(Math.sin(f / 7)) * 18; return (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-80} y={-90} width={60} height={90} rx={24} fill="#8b5cf6" stroke="#4c1d95" strokeWidth={6} /><rect x={20} y={-90} width={60} height={90} rx={24} fill="#8b5cf6" stroke="#4c1d95" strokeWidth={6} />
    <ellipse cx={0} cy={-240} rx={170} ry={180} fill="#a78bfa" stroke="#4c1d95" strokeWidth={7} />
    <ellipse cx={0} cy={-210} rx={110} ry={110} fill="#ddd6fe" />
    <circle cx={0} cy={-470} r={92} fill="#fcd9b6" stroke="#9a3412" strokeWidth={6} />
    <path d="M-80 -500 Q-60 -580 0 -570 Q60 -580 80 -500 Q40 -540 0 -530 Q-40 -540 -80 -500 Z" fill="#f97316" stroke="#9a3412" strokeWidth={4} />
    <circle cx={-32} cy={-478} r={11} fill="#1e293b" /><circle cx={32} cy={-478} r={11} fill="#1e293b" />
    <path d="M-34 -436 Q0 -404 34 -436" stroke="#1e293b" strokeWidth={7} fill="none" strokeLinecap="round" />
    <circle cx={-60} cy={-440} r={14} fill="#fda4af" opacity={0.7} /><circle cx={60} cy={-440} r={14} fill="#fda4af" opacity={0.7} />
    <path d={`M-150 -300 Q-140 ${-230 + pat} -60 ${-220 + pat}`} stroke="#4c1d95" strokeWidth={36} fill="none" strokeLinecap="round" /><path d={`M-150 -300 Q-140 ${-230 + pat} -60 ${-220 + pat}`} stroke="#a78bfa" strokeWidth={24} fill="none" strokeLinecap="round" />
    <path d={`M150 -300 Q140 ${-230 + pat} 60 ${-220 + pat}`} stroke="#4c1d95" strokeWidth={36} fill="none" strokeLinecap="round" /><path d={`M150 -300 Q140 ${-230 + pat} 60 ${-220 + pat}`} stroke="#a78bfa" strokeWidth={24} fill="none" strokeLinecap="round" />
    <circle cx={-56} cy={-220 + pat} r={26} fill="#fcd9b6" stroke="#9a3412" strokeWidth={5} /><circle cx={56} cy={-220 + pat} r={26} fill="#fcd9b6" stroke="#9a3412" strokeWidth={5} />
  </g>); };
/** A cute grey thunder cloud that fell out of the sky (bouncing on the grass). */
export const CloudG: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => { const hop = Math.abs(Math.sin(f / 9)) * 50; return (
  <g transform={`translate(${x} ${y - hop}) scale(${s * (1 + (hop < 6 ? 0.06 : 0))} ${s * (1 - (hop < 6 ? 0.06 : 0))})`}>
    <path d="M-200 0 A80 80 0 0 1 -150 -130 A110 110 0 0 1 60 -170 A90 90 0 0 1 200 -90 A70 70 0 0 1 190 0 Z" fill="#94a3b8" stroke="#334155" strokeWidth={8} />
    <circle cx={-40} cy={-80} r={12} fill="#1e293b" /><circle cx={40} cy={-80} r={12} fill="#1e293b" />
    <ellipse cx={0} cy={-44} rx={16} ry={20} fill="#1e293b" />
    <path d="M150 10 L110 70 L150 70 L120 130" stroke="#facc15" strokeWidth={14} fill="none" strokeLinejoin="round" strokeLinecap="round" />
  </g>); };
const Grass: React.FC<{ y?: number }> = ({ y = 330 }) => <rect x={-2000} y={y} width={6000} height={800} fill="#86c96a" />;

/** The old oak's long branch. swing 0 = resting up in the leaves, 1 = its tip taps the drum top. (bx, by) = where it leaves the trunk. */
export const BRANCH: P = [1560, 380];
export const BranchG: React.FC<{ swing: number; bx?: number; by?: number; f: number; wind?: number }> = ({ swing, bx = BRANCH[0], by = BRANCH[1], f, wind = 0 }) => {
  const ang = -mix(-12, 52, swing) + Math.sin(f / 9) * 3 * wind;
  return <g transform={`translate(${bx} ${by}) rotate(${ang})`}>
    <path d="M0 0 Q-150 -16 -300 6" stroke="#5b3a1e" strokeWidth={30} fill="none" strokeLinecap="round" />
    <path d="M0 0 Q-150 -16 -300 6" stroke="#7c4a24" strokeWidth={18} fill="none" strokeLinecap="round" />
    <path d="M-140 -10 L-180 -60 M-220 -4 L-250 40" stroke="#5b3a1e" strokeWidth={12} fill="none" strokeLinecap="round" />
    {[[-180, -66], [-252, 44], [-300, 0], [-110, -30], [-320, -26]].map(([lx, ly], i) => <ellipse key={i} cx={lx} cy={ly} rx={30} ry={17} fill={["#4d7c0f", "#65a30d", "#3f6212"][i % 3]} stroke="#1a2e05" strokeWidth={3} transform={`rotate(${i * 50 + Math.sin(f / 7 + i) * 10} ${lx} ${ly})`} />)}
  </g>;
};

/* ============================== places ============================== */
/** The lane past the Whispering Woods on a windy sunset: Hoppleberry Hill's houses far away on the left, the woods on the right.
 *  scroll = how far we've walked, wind = leaves, boom = the woods wobble (0..1), sign = the "Whispering Woods" signpost. */
export const WOODS_X = 1180;
export const Lane: React.FC<{ t?: Tm; scroll?: number; wind?: number; boom?: number; sign?: number; children?: React.ReactNode }> = ({ t = "eve", scroll = 0, wind = 1, boom = 0, sign = 0, children }) => {
  const f = useCurrentFrame(); const g = GRASS[t]; const sh = Math.sin(f * 1.9) * 6 * boom; const off = -scroll;
  return <AbsoluteFill>
    <div style={{ ...FULL, background: SKY[t] }} />
    <LowSun x={520} y={600} /><Clouds t={t} />
    <svg width={W} height={H} style={FULL}>
      <path d="M-50 600 Q300 500 700 560 Q1000 520 1300 580 V700 H-50 Z" fill={g[0]} />
      {[[140, 556, "#f9a8d4"], [260, 540, "#fde68a"], [390, 552, "#93c5fd"], [520, 560, "#fca5a5"]].map(([hx, hy, hc], i) => <g key={i} transform={`translate(${(hx as number) + off * 0.15} ${hy})`}><rect x={-24} y={-26} width={48} height={26} fill="#fef3c7" stroke="#a16207" strokeWidth={2} /><path d="M-30 -24 L0 -46 L30 -24 Z" fill={hc as string} stroke="#a16207" strokeWidth={2} /><rect x={-6} y={-18} width={12} height={12} fill="#fde047" /></g>)}
      <path d="M-50 660 Q960 610 1970 665 V1080 H-50 Z" fill={g[1]} />
      <path d="M-50 812 Q700 770 1970 800 L1970 860 Q700 830 -50 880 Z" fill="#e8c9a2" opacity={0.95} />
      {Array.from({ length: 10 }, (_, i) => { const gx = ((i * 230 + off) % 2300 + 2300) % 2300 - 150; return <path key={i} d={`M${gx - 12} 900 l6 -24 l6 18 l6 -22 l6 28`} fill={g[2]} transform={`rotate(${Math.sin(f / 9 + i) * 8 * wind} ${gx} 900)`} />; })}
    </svg>
    {/* the Whispering Woods (right) */}
    <svg width={W} height={H} style={FULL}>
      <g transform={`translate(${off * 0.6} 0)`}>
        {Array.from({ length: 9 }, (_, i) => { const tx = WOODS_X + i * 110 + (i % 2) * 30, ty = 660 + (i % 3) * 18, r = 110 + (i % 3) * 26; const sw = Math.sin(f / 14 + i) * 3 * wind + (i % 2 ? sh : -sh);
          return <g key={i} transform={`rotate(${sw} ${tx} ${ty})`}><rect x={tx - 16} y={ty - 140} width={32} height={150} fill="#5b3a2e" stroke="#2e1a14" strokeWidth={4} /><circle cx={tx} cy={ty - 200} r={r} fill={["#3f6f5a", "#4a7d62", "#356152"][i % 3]} stroke="#1f3d33" strokeWidth={5} /><circle cx={tx - 40} cy={ty - 240} r={r * 0.45} fill="#5a8f6e" opacity={0.6} /></g>; })}
      </g>
      {sign > 0 && <g transform={`translate(${1060 + off * 0.6} ${800}) scale(${sign})`}><rect x={-10} y={-250} width={20} height={250} fill="#92400e" stroke="#5b2a0b" strokeWidth={4} /><path d="M-170 -240 H130 L178 -196 L130 -152 H-170 Z" fill="#fde68a" stroke="#92400e" strokeWidth={6} strokeLinejoin="round" /><text x={-14} y={-183} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={40} fill="#14532d">Whispering Woods</text></g>}
    </svg>
    {children}
    {wind > 0 && <Leaves n={12} amount={Math.min(1, wind)} y0={150} y1={760} seed={3} />}
  </AbsoluteFill>;
};

/** The meadow at sunset: Granny's cottage + porch (left), the picnic blanket, the Whispering Woods far away (right). */
export const PORCH_X = 330;
export const SunsetMeadow: React.FC<{ t?: Tm; blanket?: boolean; basket?: boolean; wind?: number; woodsBoom?: number; children?: React.ReactNode }> = ({ t = "eve", blanket = true, basket = true, wind = 0.5, woodsBoom = 0, children }) => {
  const f = useCurrentFrame(); const g = GRASS[t];
  return <AbsoluteFill>
    <div style={{ ...FULL, background: SKY[t] }} />
    <LowSun x={1180} y={600} /><Clouds t={t} speed={0.6} />
    <svg width={W} height={H} style={FULL}>
      <path d="M-50 600 Q500 530 1000 580 Q1450 530 1970 600 V720 H-50 Z" fill={g[0]} />
      {/* the woods, far away */}
      {Array.from({ length: 8 }, (_, i) => { const tx = 1500 + i * 62, ty = 600 + (i % 2) * 8; const sw = Math.sin(f * 1.9 + i) * 4 * woodsBoom; return <g key={i} transform={`rotate(${sw} ${tx} ${ty})`}><rect x={tx - 6} y={ty - 40} width={12} height={40} fill="#5b3a2e" /><circle cx={tx} cy={ty - 66} r={44 + (i % 3) * 8} fill={["#3f6f5a", "#4a7d62", "#356152"][i % 3]} stroke="#1f3d33" strokeWidth={3} /></g>; })}
      <path d="M-50 668 Q960 618 1970 672 V1080 H-50 Z" fill={g[1]} />
      {/* Granny's cottage with its porch */}
      <g transform={`translate(${PORCH_X} 790)`}>
        <rect x={-250} y={-330} width={330} height={330} fill="#fde68a" stroke="#a16207" strokeWidth={6} />
        <path d="M-290 -320 L-85 -470 L120 -320 Z" fill="#db2777" stroke="#9d174d" strokeWidth={6} strokeLinejoin="round" />
        <rect x={-210} y={-250} width={90} height={80} rx={8} fill="#fef08a" stroke="#a16207" strokeWidth={5} /><path d="M-165 -250 V-170 M-210 -210 H-120" stroke="#a16207" strokeWidth={4} />
        <rect x={-60} y={-200} width={90} height={200} rx={12} fill="#b45309" stroke="#78350f" strokeWidth={5} /><circle cx={14} cy={-100} r={7} fill="#facc15" />
        {/* porch roof + posts */}
        <path d="M60 -240 H260 L240 -270 H80 Z" fill="#f472b6" stroke="#9d174d" strokeWidth={5} strokeLinejoin="round" />
        <rect x={236} y={-240} width={14} height={240} fill="#92400e" /><rect x={-10} y={-14} width={280} height={18} rx={4} fill="#a16207" stroke="#78350f" strokeWidth={4} />
      </g>
      {Array.from({ length: 10 }, (_, i) => { const fx = 700 + rnd(i + 3) * 1150, fy = 830 + rnd(i + 8) * 60; return <g key={i} transform={`rotate(${Math.sin(f / 12 + i) * 6 * (0.4 + wind)} ${fx} ${fy})`}><path d={`M${fx} ${fy} V${fy - 30}`} stroke="#15803d" strokeWidth={4} /><circle cx={fx} cy={fy - 34} r={9} fill={["#f9a8d4", "#fde047", "#c4b5fd", "#ffffff"][i % 4]} stroke="#9d174d" strokeWidth={2} /></g>; })}
      {blanket && <g><defs><pattern id="x14check" width="56" height="56" patternUnits="userSpaceOnUse"><rect width="56" height="56" fill="#fff7ed" /><rect width="28" height="28" fill="#f87171" /><rect x="28" y="28" width="28" height="28" fill="#f87171" /></pattern></defs>
        <path d="M760 770 H1340 L1400 840 H700 Z" fill="url(#x14check)" stroke="#b91c1c" strokeWidth={6} strokeLinejoin="round" /></g>}
    </svg>
    {basket && <PicnicBasket x={1050} y={812} />}
    {wind > 0 && <Leaves n={7} amount={wind} y0={160} y1={700} seed={6} />}
    {children}
  </AbsoluteFill>;
};
export const PicnicBasket: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <SVG><g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-90 -100 Q0 -200 90 -100" stroke="#92400e" strokeWidth={12} fill="none" />
  <path d="M-110 -110 H110 L90 0 H-90 Z" fill="#d97706" stroke="#78350f" strokeWidth={6} strokeLinejoin="round" />
  <path d="M-104 -76 H104 M-98 -42 H98 M-60 -108 L-52 -2 M0 -108 V-2 M60 -108 L52 -2" stroke="#92400e" strokeWidth={5} />
  <path d="M-110 -110 Q-60 -130 0 -112 Q60 -130 110 -110 L104 -92 Q0 -104 -104 -92 Z" fill="#f87171" stroke="#b91c1c" strokeWidth={4} />
</g></SVG>;

/** Inside the edge of the Whispering Woods at dusk: tree trunks, long shadows, the bush (left), the old oak with its long
 *  branch and the festival drum under it (right). reveal 0..1 = how well we can see the drum; swing 0..1 = the branch;
 *  hits = drum booms (local frames); wiggle = wiggly shadows; glow = lantern light on the drum; bush = show the bush. */
export const OAK_X = 1620, DRUM_X = 1290, DRUM_S = 0.78;
export const Woods: React.FC<{ reveal?: number; swing?: number; hits?: number[]; wiggle?: number; glow?: number; bush?: boolean; wind?: number; quake?: number; children?: React.ReactNode; front?: React.ReactNode }> = ({ reveal = 0, swing = 0, hits = [], wiggle = 0.5, glow = 0, bush = true, wind = 0.6, quake = 0, children, front }) => {
  const f = useCurrentFrame(); const g = GRASS.dusk; const qx = Math.sin(f * 2.3) * 7 * quake;
  return <AbsoluteFill style={{ transform: `translate(${qx}px, 0)` }}>
    <div style={{ ...FULL, background: SKY.dusk }} />
    <div style={{ position: "absolute", left: -200, top: 300, width: 900, height: 600, borderRadius: "50%", background: "radial-gradient(circle, rgba(253,186,116,0.8) 0%, rgba(253,186,116,0) 70%)" }} />
    <svg width={W} height={H} style={FULL}>
      {/* far trunks */}
      {Array.from({ length: 12 }, (_, i) => { const tx = 80 + i * 165 + rnd(i) * 40; return <rect key={i} x={tx - 18} y={120} width={36} height={560} fill="#7a6a9a" opacity={0.55} />; })}
      <path d="M-50 0 H1970 V200 Q1500 260 960 210 Q400 260 -50 200 Z" fill="#2f5d50" />
      {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={i * 150 + 20} cy={170 + (i % 3) * 30} r={100 + (i % 2) * 30} fill={["#2f5d50", "#3b6e5a", "#285446"][i % 3]} />)}
      <path d="M-50 640 Q960 600 1970 640 V1080 H-50 Z" fill={g[1]} />
      <path d="M-50 720 Q960 690 1970 720 V1080 H-50 Z" fill={g[2]} />
      {/* the path */}
      <path d="M-50 830 Q600 770 1300 800 Q1700 815 1970 790 L1970 850 Q1700 870 1300 860 Q600 840 -50 900 Z" fill="#c9a77e" opacity={0.85} />
      {/* near trunks */}
      {[[260, 0.9], [760, 1.1], [1060, 0.8]].map(([tx, s], i) => <g key={i}><path d={`M${tx - 40 * s} 760 Q${tx - 30 * s} 400 ${tx - 26 * s} 120 L${tx + 26 * s} 120 Q${tx + 30 * s} 400 ${tx + 40 * s} 760 Z`} fill="#5b3a2e" stroke="#2e1a14" strokeWidth={6} /><path d={`M${tx - 10} 300 q10 30 0 60 M${tx + 8} 520 q-12 30 0 60`} stroke="#3b2418" strokeWidth={5} fill="none" /></g>)}
      {/* long shadows */}
      {[[260, 0], [760, 1], [1060, 2], [OAK_X, 3]].map(([tx, k]) => <path key={k} d={`M${tx - 30} 770 L${tx + 380 + Math.sin(f / 10 + k) * 40 * wiggle} 840 L${tx + 440 + Math.sin(f / 10 + k) * 40 * wiggle} 870 L${tx + 30} 790 Z`} fill="#2e2350" opacity={0.28} />)}
      {/* the old oak */}
      <g transform={`translate(${OAK_X} 800)`}>
        <path d="M-90 10 Q-120 -300 -70 -560 L70 -560 Q120 -300 90 10 Z" fill="#6b4226" stroke="#2e1a14" strokeWidth={7} />
        <path d="M-90 10 Q-150 0 -180 20 M90 10 Q150 0 190 24" stroke="#6b4226" strokeWidth={26} fill="none" strokeLinecap="round" />
        <ellipse cx={20} cy={-300} rx={26} ry={40} fill="#3b2418" />
        <path d="M-40 -150 q20 30 0 70 M40 -420 q-20 40 0 70" stroke="#3b2418" strokeWidth={6} fill="none" />
      </g>
      {[[OAK_X - 160, 140, 170], [OAK_X + 90, 100, 190], [OAK_X + 250, 190, 150], [OAK_X - 40, 40, 160]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy + Math.sin(f / 16 + i) * 3 * wind} r={r} fill={["#3b6e5a", "#2f5d50", "#447a62"][i % 3]} stroke="#1f3d33" strokeWidth={5} />)}
    </svg>
    {glow > 0 && <div style={{ position: "absolute", left: DRUM_X - 300, top: 460 - 200, width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle, rgba(254,240,138,0.55) 0%, rgba(254,240,138,0) 70%)", opacity: glow }} />}
    <SVG><DrumG x={DRUM_X} y={GY + 6} s={DRUM_S} hits={hits} dark={1 - reveal} f={f} /></SVG>
    <SVG><BranchG swing={swing} f={f} wind={wind} /></SVG>
    {children}
    {bush && <Bush x={430} y={GY + 40} s={0.95} shake={0.4 * wind} />}
    {front}
    {wiggle > 0 && <SVG>{Array.from({ length: 5 }, (_, i) => { const sx = 200 + i * 380 + Math.sin(f / 13 + i) * 60 * wiggle; return <ellipse key={i} cx={sx} cy={930 + (i % 2) * 40} rx={130 + Math.sin(f / 9 + i) * 30 * wiggle} ry={22} fill="#1e1638" opacity={0.25} />; })}</SVG>}
    {wind > 0 && <Leaves n={8} amount={wind} y0={200} y1={720} seed={11} />}
  </AbsoluteFill>;
};
/** Where the tip of the branch is when it taps the drum. */
export const DRUM_TOP: P = [DRUM_X, GY + 6 - 252 * DRUM_S];

/** The village hill at night: first stars, a string of little lanterns, the festival drum on the grass. */
export const NightHill: React.FC<{ hits?: number[]; drum?: boolean; children?: React.ReactNode; dx?: number }> = ({ hits = [], drum = true, children, dx = 1050 }) => {
  const f = useCurrentFrame(); const g = GRASS.night;
  return <AbsoluteFill>
    <div style={{ ...FULL, background: SKY.night }} />
    <StarField n={70} h={520} seed={14} />
    <div style={{ position: "absolute", left: 1640 - 90, top: 150 - 90, width: 180, height: 180, borderRadius: "50%", background: "#f1f5f9", boxShadow: "0 0 90px 40px rgba(224,231,255,0.35)" }} />
    <svg width={W} height={H} style={FULL}>
      {[[200, 560, "#f9a8d4"], [380, 545, "#fde68a"], [1500, 548, "#93c5fd"], [1700, 560, "#fca5a5"]].map(([hx, hy, hc], i) => <g key={i} transform={`translate(${hx} ${hy})`}><rect x={-34} y={-38} width={68} height={38} fill="#fef3c7" stroke="#a16207" strokeWidth={3} /><path d="M-42 -36 L0 -66 L42 -36 Z" fill={hc as string} stroke="#a16207" strokeWidth={3} /><rect x={-9} y={-28} width={18} height={18} fill="#fde047" /></g>)}
      <path d="M-50 620 Q960 520 1970 620 V1080 H-50 Z" fill={g[0]} />
      <path d="M-50 720 Q960 650 1970 720 V1080 H-50 Z" fill={g[1]} />
      {/* string of lanterns */}
      <path d="M40 160 Q500 330 960 250 Q1420 330 1880 160" stroke="#334155" strokeWidth={5} fill="none" />
      {Array.from({ length: 13 }, (_, i) => { const t = i / 12; const u = t < 0.5 ? t * 2 : (t - 0.5) * 2; const [a, b, c2] = t < 0.5 ? [[40, 160], [500, 330], [960, 250]] : [[960, 250], [1420, 330], [1880, 160]];
        const lx = (1 - u) ** 2 * a[0] + 2 * u * (1 - u) * b[0] + u * u * c2[0], yy = (1 - u) ** 2 * a[1] + 2 * u * (1 - u) * b[1] + u * u * c2[1]; const c = ["#f472b6", "#facc15", "#60a5fa", "#4ade80", "#fb923c"][i % 5];
        return <g key={i}><circle cx={lx} cy={yy + 26} r={38} fill={c} opacity={0.25 + Math.sin(f / 10 + i) * 0.08} /><rect x={lx - 16} y={yy + 6} width={32} height={40} rx={10} fill={c} stroke="#1e293b" strokeWidth={3} /><path d={`M${lx} ${yy} V${yy + 6}`} stroke="#1e293b" strokeWidth={3} /></g>; })}
    </svg>
    {drum && <Drum x={dx} y={GY + 4} s={0.62} hits={hits} />}
    {children}
  </AbsoluteFill>;
};

/* ============================== shot helpers ============================== */
/** Sound word that bursts with a shake. */
export const Bang: React.FC<{ at: number; x: number; y: number; size?: number; rot?: number; color?: string; children: React.ReactNode }> = ({ at, x, y, size = 150, rot = -4, color = "#fde047", children }) => (
  <Pop at={at}><Shake at={at} amount={14}><T x={x} y={y} size={size} color={color} stroke rotate={rot}>{children}</T></Shake></Pop>
);
/** Meadow group: Pip, Mimi, Rocky around the picnic, Jaggu on the right, Bobo optional (far right). */
export const Gang: React.FC<{ p?: Who; m?: Who; r?: Who; j?: Who | false; b?: Who | false; g?: Who | false; t?: Tm; basket?: boolean; boom?: number; children?: React.ReactNode }> = ({ p = {}, m = {}, r = {}, j = {}, b = false, g = false, basket = true, boom = 0, children }) => (
  <SunsetMeadow woodsBoom={boom} basket={basket}>
    {g && <Granny x={PORCH_X + 160} y={GY - 10} size={0.5} look={[1, 0]} {...g} />}
    <C id="pip" x={760} size={0.48} look={[1, 0]} {...p} />
    <C id="mimi" x={930} size={0.44} look={[1, 0]} {...m} />
    <C id="rocky" x={1230} size={0.48} face="left" look={[1, 0]} {...r} />
    {j && <Jaggu x={1470} size={0.52} face="left" look={[-1, 0]} {...j} />}
    {b && <C id="bobo" x={1720} size={0.52} face="left" look={[-1, 0]} {...b} />}
    {children}
  </SunsetMeadow>
);
/** The friends together in the woods: Bobo, Jaggu (in the middle), Pip, Mimi, Rocky and Granny with her lantern at the back. */
export const Trek: React.FC<{ j?: Who; b?: Who; p?: Who | false; m?: Who | false; r?: Who; g?: Who | false; wood?: Omit<React.ComponentProps<typeof Woods>, "children">; children?: React.ReactNode; front?: React.ReactNode }> = ({ j = {}, b = {}, p = {}, m = {}, r = {}, g = {}, wood = {}, children, front }) => (
  <Woods bush={false} {...wood} front={front}>
    {g && <Granny x={140} y={GY - 6} size={0.5} lantern look={[1, -0.1]} {...g} />}
    {m && <C id="mimi" x={340} size={0.4} look={[1, 0]} {...m} />}
    <C id="bobo" x={520} size={0.46} look={[1, 0]} {...b} />
    <Jaggu x={700} size={0.48} look={[1, 0]} {...j} />
    {p && <C id="pip" x={870} size={0.42} look={[1, 0]} {...p} />}
    <C id="rocky" x={1010} size={0.42} look={[-1, 0]} face="left" {...r} />
    {children}
  </Woods>
);
/** Thought bubble with one of the friends' guesses. */
export type Guess = "giant" | "elephant" | "cloud";
export const GuessArt: React.FC<{ kind: Guess; k?: number }> = ({ kind, k = 1 }) => { const f = useCurrentFrame(); return <div style={{ position: "absolute", left: 0, top: 0, width: 500, height: 560, transform: `scale(${k})`, transformOrigin: "0 0" }}>
  <div style={{ ...FULL, background: "linear-gradient(180deg, #c4b5fd 0%, #fbcfe8 60%, #86c96a 60%)" }} />
  {kind === "elephant" ? <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, transform: `translate(${0}px, ${-Math.abs(Math.sin(f / 8)) * 20}px)` }}><Character id="gullu" x={250} y={520} size={0.62} mood="happy" walk look={[1, 0]} /></div>
    : <svg width={500} height={560} style={FULL}>{kind === "giant" ? <GiantG x={250} y={540} s={0.82} f={f} /> : <CloudG x={250} y={500} s={0.9} f={f} />}</svg>}
</div>; };
export const GuessBubble: React.FC<{ kind: Guess; x: number; y: number; at: number; tail: P; w?: number; h?: number }> = ({ kind, x, y, at, tail, w = 500, h = 560 }) => (
  <Thought x={x} y={y} w={w} h={h} at={at} tail={tail}><GuessArt kind={kind} k={Math.max(w / 500, h / 560)} /></Thought>
);

/* ============================== scenes ============================== */
// 0  Bobo: "Little explorers, what would YOU do if you heard a mystery BOOM in the woods?"  (the big moment at once: the branch taps the drum in the dark woods, BOOM!, Jaggu peeks out of the bush)
const S0 = () => { const { at, sec, frame } = useLine(); const tapA = at("boom") - 8; const swing = frame < tapA - 20 ? 0.2 : tw(frame, 0.2, 1, tapA - 20, 18) - tw(frame, 0, 0.8, tapA + 6, 20); return <>
  <Woods reveal={0} swing={swing} hits={[tapA]} wind={1} quake={frame >= tapA && frame < tapA + 20 ? 0.6 : 0} front={<Jaggu x={560} y={GY + 30} size={0.5} mood={frame >= tapA ? "surprised" : "worried"} earTilt={frame >= tapA ? -12 : 10} look={[1, -0.2]} at={sec(0.05)} jump={tapA} />} />
  <Pop at={sec(0.05)}><T x={700} y={130} size={78} bg="#7c3aed" rotate={-2}>What would YOU do?</T></Pop>
  <Bang at={at("boom")} x={1180} y={300} size={190}>BOOM!</Bang>
  {frame >= tapA && <Boom x={DRUM_X} y={DRUM_TOP[1] + 60} at={tapA} s={0.9} c="#fde68a" />}
  <Pop at={at("mystery")}><T x={620} y={290} size={84} color="#fbcfe8" stroke rotate={2}>A mystery sound...</T></Pop>
</>; };

// 1  greeting
const S1 = () => { const { at, sec, frame } = useLine(); return <>
  <SunsetMeadow blanket={false} basket={false} wind={0.4} />
  <TitleSign x={1250} y={300} at={sec(0.05)} />
  <Character id="bobo" x={620} y={GY} size={0.84} mood="excited" pose={frame >= at("ready") ? "cheer" : "wave"} look={[0.3, 0.2]} at={sec(0.05)} jump={at("begin")} />
  <T x={1250} y={640} size={66} bg="#2563eb" rotate={2} at={at("explorers")}>Hello, little explorers!</T>
  <Sparkles x={620} y={300} at={at("begin")} spread={300} count={10} color="#fef08a" />
</>; };

// 2  Bobo: "Today's story is a Panchatantra tale, about a jackal and a mystery sound!"
const S2 = () => { const { at, frame } = useLine(); return <>
  <SunsetMeadow blanket={false} basket={false} wind={0.4} />
  <Character id="bobo" x={380} y={GY} size={0.8} mood="excited" pose="point" look={[1, -0.2]} />
  <Pop at={at("panchatantra")}><T x={1100} y={120} size={88} bg="#b45309" rotate={-3}>A Panchatantra tale</T></Pop>
  <Jaggu x={960} size={0.62} at={at("jackal")} mood="happy" pose="wave" look={[1, 0]} />
  <Pop at={at("jackal")}><T x={960} y={300} size={70} bg="#c2410c" rotate={-2}>a jackal</T></Pop>
  <Drum x={1500} y={GY} s={0.8} dark={1} hits={[at("sound")]} />
  {frame >= at("mystery") && <Icon name="question" x={1500} y={500} size={150} color="#fde047" at={at("mystery")} rotate={Math.sin(frame / 8) * 10} />}
  <Pop at={at("sound")}><T x={1500} y={250} size={70} color="#fbcfe8" stroke rotate={2}>and a mystery sound!</T></Pop>
</>; };

// 3  "One windy evening, the sky over Hoppleberry Hill turned pink and gold."
const S3 = () => { const { at, frame, dur } = useLine(); const p = ease(frame, 0, dur); return <>
  <Focus x={960} y={300} to={1.12} tx={900} ty={330} dur={dur}><Lane wind={1.2} scroll={p * 60} /></Focus>
  <Pop at={at("windy")}><T x={700} y={130} size={84} bg="#7c3aed" rotate={-2}>One windy evening...</T></Pop>
  <Pop at={at("pink")}><T x={640} y={300} size={96} color="#f9a8d4" stroke rotate={2}>Pink...</T></Pop>
  <Pop at={at("gold")}><T x={980} y={300} size={96} color="#fde047" stroke rotate={-2}>...and gold!</T></Pop>
</>; };

// 4  "Jaggu the jackal was skipping home, swishing his bushy tail."
const S4 = () => { const { at, frame, dur } = useLine(); const p = ease(frame, 0, dur); const hop = Math.floor(frame / 22); return <>
  <Lane scroll={p * 260}><Jaggu x={mix(420, 820, p)} y={GY + 20} size={0.58} walk mood="happy" look={[1, -0.2]} jump={hop * 22} /></Lane>
  <Pop at={at("jaggu")}><T x={1320} y={140} size={100} color="#fdba74" stroke rotate={-3}>Jaggu the jackal</T></Pop>
  <Pop at={at("skipping")}><T x={1320} y={300} size={80} bg="#c2410c" rotate={2}>Skip, skip!</T></Pop>
  <Pop at={at("swishing")}><T x={1320} y={440} size={80} bg="#a16207" rotate={-2}>Swish, swish!</T></Pop>
</>; };

// 5  Jaggu: "La la la! What a lovely, breezy evening!"
const S5 = () => { const { at, frame } = useLine(); const [mx, my] = mouthOf(820, GY + 20, 0.62); return <>
  <Lane scroll={300 + frame * 0.6}><Jaggu x={820} y={GY + 20} size={0.62} mood="happy" pose={frame >= at("lovely") ? "open" : "wave"} look={[0.4, -0.4]} /></Lane>
  <Notes x={mx + 80} y={my - 60} n={5} c="#f472b6" />
  <Pop at={at("la")}><T x={460} y={180} size={110} color="#fbcfe8" stroke rotate={-4}>La la la!</T></Pop>
  <Pop at={at("breezy")}><T x={1400} y={170} size={84} bg="#0ea5e9" rotate={3}>A breezy evening!</T></Pop>
</>; };

// 6  "His path went right past the Whispering Woods."
const S6 = () => { const { at, frame, dur } = useLine(); const p = ease(frame, 0, dur); return <>
  <Lane scroll={mix(-200, 200, p)} sign={ease(frame, at("whispering") - 6, 16)}><Jaggu x={mix(300, 700, p)} y={GY + 20} size={0.5} walk mood="happy" look={[1, -0.2]} /></Lane>
  <Pop at={at("path")}><T x={560} y={140} size={80} bg="#a16207" rotate={-2}>His path...</T></Pop>
  <Pop at={at("woods")}><T x={1400} y={140} size={80} bg="#166534" rotate={2}>The Whispering Woods</T></Pop>
</>; };

// 7  "The wind blew. Whoosh! Orange leaves danced all around him."
const S7 = () => { const { at, frame } = useLine(); const w = frame >= at("whoosh") ? 2.2 : 1; return <>
  <Lane scroll={420} wind={w}><Lean x={760} y={GY + 20} deg={frame >= at("whoosh") ? -4 + Math.sin(frame / 6) * 2 : 0}><Jaggu x={760} y={GY + 20} size={0.6} mood={frame >= at("danced") ? "excited" : "surprised"} pose={frame >= at("danced") ? "cheer" : "idle"} look={[-0.6, -0.4]} earTilt={frame >= at("whoosh") ? 20 : 0} /></Lean></Lane>
  {frame >= at("leaves") && <Leaves n={14} amount={1} y0={260} y1={640} seed={21} x0={500} w={560} size={1.5} />}
  <Pop at={at("whoosh")}><T x={1350} y={170} size={140} color="#bae6fd" stroke rotate={-4}>WHOOSH!</T></Pop>
  <Pop at={at("danced")}><T x={1350} y={360} size={80} bg="#ea580c" rotate={2}>Dancing leaves!</T></Pop>
</>; };

// 8  "And then... BOOM!"
const S8 = () => { const { at, frame } = useLine(); const hit = frame >= at("boom"); return <>
  <Shake at={at("boom")} amount={hit ? 10 : 0} dur={30}><Lane scroll={460} boom={hit ? 1 : 0} wind={0.6}><Jaggu x={720} y={GY + 20} size={0.6} mood={hit ? "surprised" : "happy"} look={[1, -0.2]} earTilt={hit ? -10 : 0} jump={at("boom")} /></Lane></Shake>
  <Pop at={at("then")}><T x={560} y={150} size={84} bg="#475569" rotate={-2}>And then...</T></Pop>
  {hit && <Boom x={1500} y={420} at={at("boom")} s={1.1} c="#fde68a" />}
  <Bang at={at("boom")} x={1400} y={300} size={210}>BOOM!</Bang>
</>; };

// 9  "Jaggu stopped. His pointy ears stood straight up."
const S9 = () => { const { at, frame, dur } = useLine(); const ears = frame >= at("ears") ? tw(frame, 25, -14, at("ears"), 10) : 25; return <>
  <Focus x={720} y={560} to={1.6} tx={760} ty={620} dur={Math.min(40, dur)}><Lane scroll={460} wind={0.4}><Jaggu x={720} y={GY + 20} size={0.6} mood="surprised" look={[1, -0.3]} earTilt={ears} /></Lane></Focus>
  <Pop at={at("stopped")}><T x={1400} y={170} size={110} color="#fca5a5" stroke rotate={-3}>STOP!</T></Pop>
  <Pop at={at("ears")}><T x={1400} y={350} size={84} bg="#c2410c" rotate={2}>Ears straight up!</T></Pop>
</>; };

// 10  Jaggu: "W-what was that?"
const S10 = () => { const { at, frame } = useLine(); return <>
  <Focus x={720} y={560} to={1.6} tx={760} ty={620}><Lane scroll={460} wind={0.4}><Shake at={0} amount={2} dur={600}><Jaggu x={720} y={GY + 20} size={0.6} mood="worried" pose="cover" look={[1, -0.2]} earTilt={-10} /></Shake></Lane></Focus>
  <Pop at={at("w-what")}><T x={1400} y={200} size={110} color="#fde047" stroke rotate={-3}>W-what was that?</T></Pop>
  <Pop at={at("that")}><Icon name="question" x={1400} y={430} size={170} color="#a78bfa" rotate={Math.sin(frame / 8) * 10} /></Pop>
</>; };

// 11  "BOOM! BOOM-BOOM! The sound came from inside the trees."
const S11 = () => { const { at, frame } = useLine(); const b1 = at("boom"), b2 = at("boom-boom"); const on = (h: number) => frame >= h && frame < h + 26 ? 1 : 0; return <>
  <Lane scroll={460} boom={Math.max(on(b1), on(b2), on(b2 + 14))} wind={0.6}><Jaggu x={560} y={GY + 20} size={0.52} mood="surprised" look={[1, -0.3]} earTilt={-12} /></Lane>
  {frame >= b1 && <Boom x={1560} y={400} at={b1} s={1} c="#fde68a" />}
  <Bang at={b1} x={1250} y={170} size={150}>BOOM!</Bang>
  <Bang at={b2} x={1500} y={330} size={130} rot={4}>BOOM-BOOM!</Bang>
  <Pop at={at("trees")}><T x={560} y={150} size={80} bg="#166534" rotate={-2}>From the trees!</T></Pop>
</>; };

// 12  "Jaggu did not wait to look. He ran all the way to the meadow!"
const S12 = () => { const { at, frame, dur } = useLine(); const r0 = at("ran") - 6; const p = ease(frame, r0, dur - r0); return <>
  <Lane scroll={460 - p * 900} wind={0.8}><Jaggu x={frame < r0 ? 900 : mix(900, 300, p)} y={GY + 20} size={0.56} face="left" walk={frame >= r0} mood="worried" look={[-1, -0.1]} earTilt={-10} /></Lane>
  {frame >= r0 && <SVG>{[0, 1, 2].map((k) => { const t = ((frame / 14) + k / 3) % 1; const x = mix(900, 300, p) + 80 + t * 160; return <circle key={k} cx={x} cy={GY + 10 - t * 30} r={20 + t * 30} fill="#e8c9a2" opacity={(1 - t) * 0.8} />; })}</SVG>}
  <Pop at={at("wait")}><T x={1400} y={150} size={80} bg="#475569" rotate={-2}>No waiting!</T></Pop>
  <Pop at={at("ran")}><T x={1400} y={300} size={110} color="#fde047" stroke rotate={3}>Run, run, run!</T></Pop>
</>; };

// 13  "His friends were packing up their picnic basket."
const S13 = () => { const { at, frame } = useLine(); return <>
  <Gang j={false} p={{ pose: "hold", holding: "apple", look: [1, 0.5] }} m={{ pose: frame % 60 < 30 ? "hold" : "idle", look: [1, 0.6] }} r={{ pose: "open", look: [-1, 0.4] }} />
  <Pop at={at("friends")}><T x={960} y={130} size={84} bg="#2563eb" rotate={-2}>His friends...</T></Pop>
  <Pop at={at("picnic")}><T x={1100} y={280} size={80} bg="#dc2626" rotate={2}>Picnic basket!</T></Pop>
</>; };

// 14  Pip: "Jaggu! Why are you running so fast?"
const S14 = () => { const { at, frame } = useLine(); const p = ease(frame, 0, 50); return <>
  <Gang j={{ x: mix(2100, 1470, p), walk: p < 1, mood: "worried", earTilt: -10 }} p={{ mood: "surprised", pose: "open", look: [1, -0.1] }} m={{ mood: "surprised", look: [1, 0] }} r={{ mood: "surprised", look: [1, 0], face: "right" }} />
  <Pop at={at("jaggu")}><T x={760} y={140} size={96} color="#f9a8d4" stroke rotate={-3}>"Jaggu!"</T></Pop>
  <Pop at={at("running")}><T x={900} y={300} size={80} bg="#be185d" rotate={2}>Why so fast?</T></Pop>
</>; };

// 15  Jaggu: "There's a BOOM in the woods! A big, loud BOOM!"
const S15 = () => { const { at } = useLine(); return <>
  <Gang j={{ mood: "worried", pose: "open", earTilt: -10, look: [-1, -0.2] }} p={{ mood: "surprised", look: [1, -0.1] }} m={{ mood: "worried", look: [1, 0] }} r={{ mood: "surprised", look: [1, 0], face: "right" }} />
  <Bang at={at("boom")} x={1300} y={170} size={130}>BOOM!</Bang>
  <Pop at={at("woods")}><T x={1640} y={330} size={72} bg="#166534" rotate={3}>in the woods!</T></Pop>
  <Bang at={at("boom", 2)} x={700} y={260} size={110} rot={4}>Big, loud BOOM!</Bang>
</>; };

// 16  Mimi: "A boom? What kind of boom?"
const S16 = () => { const { at, frame } = useLine(); return <>
  <Gang j={{ mood: "worried", earTilt: -10, look: [-1, 0] }} p={{ mood: "thinking", look: [1, 0] }} m={{ mood: "thinking", pose: "shrug", look: [0.6, -0.3] }} r={{ mood: "thinking", look: [1, 0], face: "right" }} />
  <Pop at={at("boom")}><T x={930} y={150} size={96} color="#fde047" stroke rotate={-3}>A boom?</T></Pop>
  <Pop at={at("kind")}><T x={930} y={300} size={80} bg="#7c3aed" rotate={2}>What kind?</T></Pop>
  {frame >= at("kind") && <Icon name="question" x={1250} y={250} size={130} color="#a78bfa" rotate={Math.sin(frame / 8) * 10} />}
</>; };

// 17  Jaggu: "I don't know! I didn't stay to look."
const S17 = () => { const { at } = useLine(); return <>
  <Focus x={1470} y={560} to={1.35} tx={1300} ty={580} dur={30}><Gang j={{ mood: "worried", pose: "shrug", earTilt: -6, look: [-0.6, -0.2] }} p={{ mood: "neutral", look: [1, 0] }} m={{ mood: "neutral", look: [1, 0] }} r={{ mood: "neutral", look: [1, 0], face: "right" }} /></Focus>
  <Pop at={at("know")}><T x={620} y={160} size={96} color="#fde68a" stroke rotate={-3}>"I don't know!"</T></Pop>
  <Pop at={at("look")}><Icon name="eye" x={560} y={380} size={150} color="#64748b" /></Pop>
  <Mark kind="cross" x={560} y={380} size={170} at={at("look") + 6} />
  <Pop at={at("look")}><T x={860} y={380} size={72} bg="#475569" rotate={2}>Didn't look!</T></Pop>
</>; };

// 18  Rocky: "Maybe it's a giant, patting his great big tummy!"
const S18 = () => { const { at } = useLine(); return <>
  <Gang j={{ mood: "worried", look: [-1, 0] }} p={{ mood: "worried", look: [1, 0] }} m={{ mood: "worried", look: [1, 0] }} r={{ mood: "excited", pose: "open", look: [-0.2, -0.6] }} />
  <GuessBubble kind="giant" x={1240} y={300} at={at("giant") - 4} tail={[1230, 520]} w={420} h={470} />
  <Pop at={at("giant")}><T x={560} y={160} size={96} color="#c4b5fd" stroke rotate={-3}>A giant?</T></Pop>
  <Pop at={at("patting")}><T x={560} y={320} size={80} bg="#7c3aed" rotate={2}>Pat, pat!</T></Pop>
</>; };

// 19  Pip: "Maybe it's an elephant with huge, stompy feet!"
const S19 = () => { const { at, frame } = useLine(); return <>
  <Gang j={{ mood: "worried", look: [-1, 0] }} p={{ mood: "excited", pose: "open", look: [0.4, -0.6], jump: at("stompy") }} m={{ mood: "worried", look: [-1, 0], face: "left" }} r={{ mood: "worried", look: [-1, 0] }} />
  <GuessBubble kind="elephant" x={760} y={300} at={at("elephant") - 4} tail={[760, 520]} w={460} h={460} />
  <Pop at={at("elephant")}><T x={1400} y={160} size={96} color="#cbd5e1" stroke rotate={3}>An elephant?</T></Pop>
  <Pop at={at("stompy")}><Shake at={at("stompy")}><T x={1400} y={320} size={88} bg="#475569" rotate={-2}>Stomp, stomp!</T></Shake></Pop>
  {frame >= at("stompy") && <Sparkles x={760} y={480} at={at("stompy")} spread={120} color="#a8a29e" />}
</>; };

// 20  Mimi: "Maybe it's a thunder cloud that fell out of the sky!"
const S20 = () => { const { at } = useLine(); return <>
  <Gang j={{ mood: "worried", look: [-1, 0] }} p={{ mood: "worried", look: [1, 0] }} m={{ mood: "excited", pose: "point", look: [0.2, -0.8] }} r={{ mood: "worried", look: [-1, 0] }} />
  <GuessBubble kind="cloud" x={930} y={290} at={at("thunder") - 4} tail={[930, 540]} w={460} h={440} />
  <Pop at={at("thunder")}><T x={1500} y={160} size={92} color="#e2e8f0" stroke rotate={3}>A thunder cloud?</T></Pop>
  <Pop at={at("fell")}><T x={1500} y={320} size={80} bg="#334155" rotate={-2}>Bump!</T></Pop>
</>; };

// 21  "With every guess, the mystery BOOM felt bigger and bigger."
const S21 = () => { const { at, frame, dur } = useLine(); const g = ease(frame, at("bigger") - 20, Math.max(30, dur - at("bigger") + 10)); return <>
  <Gang j={{ mood: "worried", earTilt: -10, look: [-1, -0.5] }} p={{ mood: "worried", look: [0.4, -0.8] }} m={{ mood: "worried", look: [0.4, -0.8] }} r={{ mood: "worried", look: [-0.4, -0.8] }} />
  <div style={{ ...FULL, transform: `scale(${0.55 + g * 0.75})`, transformOrigin: "960px 260px" }}><Shake at={0} amount={1 + g * 3} dur={900}><T x={960} y={260} size={150} color="#fde047" stroke rotate={-3}>BOOM?</T></Shake></div>
  <Pop at={at("guess")}><T x={420} y={120} size={72} bg="#7c3aed" rotate={-2}>Every guess...</T></Pop>
  <Pop at={at("bigger", 2)}><T x={1560} y={120} size={72} bg="#b91c1c" rotate={2}>Bigger and bigger!</T></Pop>
</>; };

// 22  "Mimi hid behind the basket. Pip's whiskers trembled."
const S22 = () => { const { at, frame } = useLine(); const hide = ease(frame, at("hid"), 14); const tr = frame >= at("whiskers") ? Math.sin(frame * 1.7) * 5 : 0; return <>
  <Gang j={{ mood: "worried", look: [-1, 0] }} p={{ x: 760 + tr, mood: "worried", look: [1, 0], earTilt: frame >= at("whiskers") ? 20 : 0 }} m={{ x: mix(930, 1050, hide), y: GY + hide * 20, mood: "worried", look: [-1, -0.3], face: "left" }} r={{ mood: "worried", look: [-1, 0] }} basket={false}>
    <PicnicBasket x={1050} y={812} s={1.15} />
  </Gang>
  <Pop at={at("basket")}><T x={1200} y={170} size={80} bg="#dc2626" rotate={2}>Behind the basket!</T></Pop>
  <Pop at={at("trembled")}><Shake at={at("trembled")} amount={8} dur={60}><T x={560} y={300} size={88} color="#fbcfe8" stroke rotate={-3}>Tremble, tremble!</T></Shake></Pop>
</>; };

// 23  "Just then, Bobo came along with his yellow backpack."
const S23 = () => { const { at, frame } = useLine(); const p = ease(frame, at("bobo") - 10, 60); return <>
  <Gang j={{ mood: "worried", look: [1, 0], face: "right" }} p={{ mood: "neutral", look: [1, 0] }} m={{ mood: "neutral", look: [1, 0] }} r={{ mood: "surprised", look: [1, 0], face: "right" }} b={{ x: mix(2200, 1720, p), walk: p > 0 && p < 1, mood: "happy", look: [-1, 0] }} />
  <Pop at={at("then")}><T x={760} y={150} size={84} bg="#475569" rotate={-2}>Just then...</T></Pop>
  <Pop at={at("backpack")}><T x={1500} y={260} size={84} color="#fde047" stroke rotate={3}>Here comes Bobo!</T></Pop>
</>; };

// 24  Bobo: "Hi, friends! Why do you all look so worried?"
const S24 = () => { const { at } = useLine(); return <>
  <Gang j={{ mood: "worried", look: [1, 0], face: "right" }} p={{ mood: "worried", look: [1, 0] }} m={{ mood: "worried", look: [1, 0] }} r={{ mood: "worried", look: [1, 0], face: "right" }} b={{ mood: "happy", pose: "wave", look: [-1, 0] }} />
  <Pop at={at("hi")}><T x={1600} y={150} size={96} bg="#2563eb" rotate={2}>"Hi, friends!"</T></Pop>
  <Pop at={at("worried")}><T x={900} y={260} size={84} color="#bae6fd" stroke rotate={-2}>Why so worried?</T></Pop>
</>; };

// 25  Jaggu: "Bobo, there's a mystery BOOM in the Whispering Woods!"
const S25 = () => { const { at } = useLine(); return <>
  <Gang j={{ mood: "worried", pose: "point", look: [1, -0.1], face: "right", earTilt: -8 }} p={{ mood: "worried", look: [1, 0] }} m={{ mood: "worried", look: [1, 0] }} r={{ mood: "worried", look: [1, 0], face: "right" }} b={{ mood: "surprised", look: [-1, 0] }} />
  <Pop at={at("mystery")}><T x={900} y={150} size={92} color="#fde047" stroke rotate={-3}>A mystery BOOM!</T></Pop>
  <Thought x={900} y={360} w={420} h={240} at={at("whispering")} tail={[1400, 520]}><Mini w={420} cx={1350} cy={480} s={1.5}><Woods reveal={0} bush={false} wind={0} wiggle={0} /></Mini></Thought>
</>; };

// 26  Bobo: "Ooh, a mystery! Did anyone see what makes the sound?"
const S26 = () => { const { at, frame } = useLine(); return <>
  <Gang j={{ mood: "worried", look: [1, 0], face: "right" }} p={{ mood: "thinking", look: [1, 0] }} m={{ mood: "thinking", look: [1, 0] }} r={{ mood: "thinking", look: [1, 0], face: "right" }} b={{ mood: "excited", pose: frame >= at("see") ? "point" : "cheer", look: [-1, -0.2] }} />
  <Pop at={at("ooh")}><T x={1600} y={140} size={96} color="#fde047" stroke rotate={3}>Ooh, a mystery!</T></Pop>
  <Pop at={at("see")}><Icon name="search" x={1000} y={300} size={170} color="#2563eb" rotate={Math.sin(frame / 10) * 8} /></Pop>
  <Pop at={at("see")}><T x={1000} y={470} size={72} bg="#2563eb" rotate={-2}>Did anyone SEE it?</T></Pop>
</>; };

// 27  "Everyone looked at each other. Nobody had seen it."
const S27 = () => { const { at, frame } = useLine(); const lk = Math.sin(frame / 10); const shake = frame >= at("nobody") ? Math.sin(frame / 3) * 0.6 : lk; return <>
  <Gang j={{ mood: "thinking", look: [shake, 0], face: "left" }} p={{ mood: "thinking", look: [shake, 0] }} m={{ mood: "thinking", look: [-shake, 0] }} r={{ mood: "thinking", look: [shake, 0] }} b={{ mood: "thinking", look: [-1, 0] }} />
  <Pop at={at("looked")}><T x={960} y={150} size={84} bg="#7c3aed" rotate={-2}>Look, look...</T></Pop>
  <Pop at={at("nobody")}><T x={960} y={300} size={96} color="#fde68a" stroke rotate={2}>Nobody saw it!</T></Pop>
</>; };

// 28  Bobo: "Then we don't know yet if it's scary at all!"
const S28 = () => { const { at, frame } = useLine(); return <>
  <Focus x={1720} y={560} to={1.4} tx={1450} ty={600} dur={30}><Gang j={{ mood: "thinking", look: [1, 0], face: "right" }} p={{ mood: "neutral", look: [1, 0] }} m={{ mood: "neutral", look: [1, 0] }} r={{ mood: "thinking", look: [1, 0], face: "right" }} b={{ mood: "happy", pose: "open", look: [-1, -0.2] }} /></Focus>
  <Pop at={at("know")}><T x={620} y={160} size={84} bg="#0f766e" rotate={-2}>We don't know YET...</T></Pop>
  <Pop at={at("scary")}><T x={620} y={330} size={96} color="#fde047" stroke rotate={2}>Scary? Maybe not!</T></Pop>
  {frame >= at("scary") && <Icon name="question" x={620} y={520} size={130} color="#a78bfa" at={at("scary")} rotate={Math.sin(frame / 8) * 10} />}
</>; };

// 29  Jaggu: "But what if it IS scary?"
const S29 = () => { const { at } = useLine(); return <>
  <Focus x={1470} y={560} to={1.4} tx={1200} ty={600} dur={30}><Gang j={{ mood: "worried", pose: "cover", earTilt: -10, look: [1, -0.2], face: "right" }} p={{ mood: "worried", look: [1, 0] }} m={{ mood: "worried", look: [1, 0] }} r={{ mood: "worried", look: [1, 0], face: "right" }} b={{ mood: "neutral", look: [-1, 0] }} /></Focus>
  <Pop at={at("what")}><T x={560} y={170} size={96} color="#fca5a5" stroke rotate={-3}>But what if...</T></Pop>
  <Pop at={at("scary")}><T x={560} y={330} size={100} bg="#b91c1c" rotate={2}>...it IS scary?</T></Pop>
</>; };

// 30  Bobo: "And what if it isn't? Let's go and find out, together."
const S30 = () => { const { at, frame } = useLine(); const tog = frame >= at("together"); return <>
  <Gang j={{ mood: tog ? "happy" : "worried", look: [1, 0], face: "right", jump: tog ? at("together") : undefined }} p={{ mood: tog ? "excited" : "neutral", pose: tog ? "cheer" : "idle", look: [1, 0] }} m={{ mood: tog ? "happy" : "neutral", look: [1, 0] }} r={{ mood: tog ? "excited" : "neutral", pose: tog ? "cheer" : "idle", look: [1, 0], face: "right" }} b={{ mood: "excited", pose: frame >= at("find") ? "cheer" : "shrug", look: [-1, -0.2] }} />
  <Pop at={at("isn't")}><T x={900} y={140} size={92} color="#bbf7d0" stroke rotate={-3}>What if it isn't?</T></Pop>
  <Pop at={at("find")}><T x={900} y={290} size={84} bg="#2563eb" rotate={2}>Let's find out...</T></Pop>
  <Pop at={at("together")}><T x={1300} y={420} size={100} color="#fde047" stroke rotate={-2}>TOGETHER!</T></Pop>
  {tog && <Hearts x={1100} y={420} at={at("together")} count={5} />}
</>; };

// 31  "Granny Bear was knitting on her porch nearby."
const S31 = () => { const { at, frame } = useLine(); const k = Math.sin(frame / 4) * 14; return <>
  <Focus x={PORCH_X + 200} y={560} to={1.45} tx={760} ty={600} dur={30}><SunsetMeadow basket={false} blanket={false} wind={0.3}>
    <Granny x={PORCH_X + 170} y={GY - 10} size={0.56} mood="happy" pose="hold" arms={[50 + k, 50 - k]} look={[0.2, 0.6]} />
    <SVG><circle cx={PORCH_X + 300} cy={GY - 20} r={36} fill="#a855f7" stroke="#6b21a8" strokeWidth={5} /><path d={`M${PORCH_X + 280} ${GY - 40} q20 -20 40 0 M${PORCH_X + 276} ${GY - 18} q24 -14 48 4`} stroke="#d8b4fe" strokeWidth={4} fill="none" /><path d={`M${PORCH_X + 270} ${GY - 40} Q${PORCH_X + 220} ${GY - 120} ${PORCH_X + 190} ${GY - 210}`} stroke="#a855f7" strokeWidth={5} fill="none" /></SVG>
  </SunsetMeadow></Focus>
  <Pop at={at("granny")}><T x={1350} y={150} size={96} bg="#db2777" rotate={-2}>Granny Bear</T></Pop>
  <Pop at={at("knitting")}><T x={1350} y={310} size={84} color="#e9d5ff" stroke rotate={2}>Click, click!</T></Pop>
</>; };

// 32  Granny: "I'll come too, and bring my lantern. Let's stay together on the path."
const S32 = () => { const { at, frame } = useLine(); return <>
  <Gang g={{ mood: "happy", lantern: frame >= at("lantern"), pose: frame >= at("lantern") ? undefined : "wave", look: [1, -0.1] } as Who} j={{ mood: "neutral", look: [-1, 0] }} p={{ mood: "happy", look: [-1, 0], face: "left" }} m={{ mood: "happy", look: [-1, 0], face: "left" }} r={{ mood: "happy", look: [-1, 0] }} b={{ mood: "happy", look: [-1, 0] }} />
  <Pop at={at("come")}><T x={960} y={140} size={92} bg="#db2777" rotate={-2}>"I'll come too!"</T></Pop>
  <Pop at={at("lantern")}><T x={960} y={290} size={80} color="#fde68a" stroke rotate={2}>Granny's lantern</T></Pop>
  <Pop at={at("together")}><T x={1300} y={430} size={76} bg="#0f766e" rotate={-2}>Stay together!</T></Pop>
</>; };

// 33  Bobo: "Thank you, Granny!"
const S33 = () => { const { at } = useLine(); return <>
  <Gang g={{ mood: "happy", lantern: true, look: [1, -0.1] } as Who} j={{ mood: "happy", look: [-1, 0] }} p={{ mood: "happy", look: [-1, 0], face: "left" }} m={{ mood: "happy", look: [-1, 0], face: "left" }} r={{ mood: "happy", look: [-1, 0] }} b={{ mood: "excited", pose: "wave", look: [-1, 0] }} />
  <Pop at={at("thank")}><T x={1200} y={170} size={110} color="#fbcfe8" stroke rotate={-3}>Thank you, Granny!</T></Pop>
  <Hearts x={600} y={420} at={at("thank")} count={5} />
</>; };

// 34  "Jaggu took a deep breath. His knees wobbled a little."
const S34 = () => { const { at, frame, dur } = useLine(); const inh = ease(frame, at("breath"), 24) * (1 - ease(frame, at("breath") + 40, 20)); const wob2 = frame >= at("wobbled") ? Math.sin(frame / 2.2) * 3 : 0; return <>
  <Focus x={1000} y={560} to={1.5} tx={800} ty={620} dur={dur}><SunsetMeadow basket={false} blanket={false} wind={0.3}><Lean x={1000} y={GY} deg={wob2}><Jaggu x={1000} y={GY} size={0.6 * (1 + inh * 0.05)} mood={frame >= at("wobbled") ? "worried" : "neutral"} look={[-0.6, -0.4]} /></Lean></SunsetMeadow></Focus>
  <Pop at={at("breath")}><T x={420} y={160} size={84} bg="#0ea5e9" rotate={-2}>A deep breath...</T></Pop>
  <Pop at={at("wobbled")}><Shake at={at("wobbled")} amount={6} dur={60}><T x={420} y={330} size={92} color="#fde68a" stroke rotate={3}>Wobble, wobble!</T></Shake></Pop>
</>; };

// 35  Jaggu: "Okay. But can I walk in the middle?"
const S35 = () => { const { at } = useLine(); return <>
  <Gang j={{ mood: "worried", pose: "open", look: [-0.6, -0.2] }} p={{ mood: "happy", look: [1, 0] }} m={{ mood: "happy", look: [1, 0] }} r={{ mood: "happy", look: [1, 0], face: "right" }} b={{ mood: "happy", look: [-1, 0] }} />
  <Pop at={at("okay")}><T x={760} y={150} size={96} color="#fde68a" stroke rotate={-3}>"Okay..."</T></Pop>
  <Pop at={at("middle")}><T x={900} y={310} size={84} bg="#c2410c" rotate={2}>In the middle?</T></Pop>
</>; };

// 36  Rocky: "Of course! We'll all stay close."
const S36 = () => { const { at, frame } = useLine(); const close = ease(frame, at("close") - 4, 20); return <>
  <Gang j={{ x: 1450, mood: "happy", look: [-1, 0] }} p={{ x: mix(760, 1120, close), mood: "happy", look: [1, 0] }} m={{ x: mix(930, 1250, close), mood: "happy", look: [1, 0] }} r={{ x: mix(1230, 1290, close), mood: "excited", pose: "cheer", look: [1, 0], face: "right" }} b={{ x: mix(1720, 1620, close), mood: "happy", look: [-1, 0] }} />
  <Pop at={at("course")}><T x={700} y={160} size={100} color="#e2e8f0" stroke rotate={-3}>"Of course!"</T></Pop>
  <Pop at={at("close")}><T x={700} y={320} size={84} bg="#475569" rotate={2}>Stay close!</T></Pop>
  {frame >= at("close") && <Hearts x={1400} y={380} at={at("close")} count={5} />}
</>; };

// 37  "So the friends tiptoed back to the Whispering Woods, side by side."
const S37 = () => { const { at, frame, dur } = useLine(); const p = ease(frame, 0, dur); const xs = [280, 430, 560, 700, 830, 950]; return <>
  <Lane scroll={p * 500} wind={0.5}>
    <Granny x={mix(xs[0] - 200, xs[0] + 120, p)} y={GY + 20} size={0.44} lantern walk look={[1, -0.1]} />
    {(["mimi", "bobo", "jaggu", "pip", "rocky"] as const).map((id, i) => <Character key={id} id={id} x={mix(xs[i + 1] - 200, xs[i + 1] + 120, p)} y={GY + 20} size={id === "bobo" ? 0.44 : id === "jaggu" ? 0.46 : 0.4} walk={Math.floor(frame / 30 + i) % 2 === 0} mood={id === "jaggu" ? "worried" : "neutral"} look={[1, -0.1]} />)}
  </Lane>
  <Pop at={at("tiptoed")}><T x={1450} y={150} size={92} color="#e9d5ff" stroke rotate={-3}>Tiptoe, tiptoe...</T></Pop>
  <Pop at={at("side")}><T x={1450} y={310} size={80} bg="#7c3aed" rotate={2}>Side by side</T></Pop>
</>; };

// 38  "The sun was low. Long shadows stretched across the path."
const S38 = () => { const { at, frame, dur } = useLine(); const p = ease(frame, 0, dur); return <>
  <Focus x={960} y={600} to={1.1} tx={980} ty={560} dur={dur}><Trek wood={{ wiggle: 0.3 + p * 0.4 }} j={{ mood: "worried", look: [1, -0.1] }} b={{ mood: "neutral" }} p={{ mood: "worried" }} m={{ mood: "worried" }} r={{ mood: "neutral", look: [1, 0], face: "right" }} /></Focus>
  <Pop at={at("low")}><T x={600} y={140} size={84} bg="#ea580c" rotate={-2}>The sun was low...</T></Pop>
  <Pop at={at("shadows")}><T x={1300} y={500} size={84} color="#c4b5fd" stroke rotate={2}>Long shadows</T></Pop>
</>; };

// 39  "BOOM! Everyone jumped. Pip hid behind Rocky."
const S39 = () => { const { at, frame } = useLine(); const b = at("boom"); const hide = ease(frame, at("hid"), 14); return <>
  <Trek wood={{ hits: [b], quake: frame >= b && frame < b + 20 ? 0.6 : 0, swing: frame < b ? tw(frame, 0.2, 1, b - 18, 16) : tw(frame, 1, 0.2, b + 4, 20) }} j={{ mood: frame >= b ? "surprised" : "neutral", jump: at("jumped"), earTilt: frame >= b ? -12 : 0 }} b={{ mood: frame >= b ? "surprised" : "neutral", jump: at("jumped") + 3 }} m={{ mood: frame >= b ? "surprised" : "neutral", jump: at("jumped") + 6 }} p={{ x: mix(870, 1080, hide), mood: frame >= b ? "surprised" : "neutral", jump: at("jumped") + 2, look: [-1, -0.2], face: hide > 0.5 ? "left" : "right" }} r={{ x: 990, mood: frame >= b ? "surprised" : "neutral", jump: at("jumped") + 5 }} />
  {frame >= b && <Boom x={DRUM_X} y={DRUM_TOP[1] + 40} at={b} s={0.8} c="#fde68a" />}
  <Bang at={b} x={1300} y={200} size={170}>BOOM!</Bang>
  <Pop at={at("hid")}><T x={560} y={170} size={80} bg="#db2777" rotate={-2}>Pip hides!</T></Pop>
</>; };

// 40  "Jaggu peeked out from behind a bush."
const S40 = () => { const { at, frame } = useLine(); const pk = tw(frame, 0, 1, at("peeked"), 20); return <>
  <Woods reveal={0} wiggle={0.6} front={<></>}>
    <Jaggu x={430 + pk * 40} y={GY + 40 - pk * 80} size={0.5} mood="worried" look={[1, -0.1]} earTilt={-6} />
  </Woods>
  <Pop at={at("peeked")}><T x={900} y={160} size={110} color="#fde68a" stroke rotate={-3}>Peek...</T></Pop>
  <Pop at={at("bush")}><T x={900} y={320} size={76} bg="#15803d" rotate={2}>from behind a bush</T></Pop>
</>; };

// 41  "He saw only swaying branches and wiggly shadows."
const S41 = () => { const { at, frame } = useLine(); return <>
  <Focus x={1300} y={500} to={1.35} tx={1200} ty={520} dur={40}><Woods reveal={0} wiggle={2} wind={1.6} swing={0.15 + Math.sin(frame / 10) * 0.1} bush={false} /></Focus>
  <Pop at={at("swaying")}><T x={560} y={170} size={92} color="#bbf7d0" stroke rotate={-3}>Sway, sway...</T></Pop>
  <Pop at={at("wiggly")}><T x={560} y={340} size={92} color="#c4b5fd" stroke rotate={2}>Wiggly shadows!</T></Pop>
</>; };

// 42  Jaggu: "I can't see anything. Maybe we should go home."
const S42 = () => { const { at } = useLine(); return <>
  <Focus x={480} y={600} to={1.45} tx={620} ty={620} dur={30}><Woods reveal={0} wiggle={0.8}><Jaggu x={480} y={GY - 40} size={0.5} mood="sad" look={[-0.6, -0.2]} face="left" earTilt={10} /></Woods></Focus>
  <Pop at={at("anything")}><T x={1300} y={160} size={92} color="#e2e8f0" stroke rotate={3}>"I can't see!"</T></Pop>
  <Pop at={at("home")}><Icon name="house" x={1300} y={400} size={170} color="#f472b6" /></Pop>
  <Pop at={at("home")}><T x={1300} y={570} size={72} bg="#475569" rotate={-2}>Go home?</T></Pop>
</>; };

// 43  Bobo: "Let's take just one brave step closer. Just one!"
const S43 = () => { const { at, frame } = useLine(); return <>
  <Trek wood={{ wiggle: 0.5 }} j={{ mood: "worried", look: [-1, -0.1], face: "left" }} b={{ mood: "happy", pose: frame >= at("one", 2) ? "cheer" : "point", look: [1, -0.2] }} p={{ mood: "neutral", look: [-1, 0], face: "left" }} m={{ mood: "neutral" }} r={{ mood: "happy" }} />
  <Pop at={at("brave")}><T x={1300} y={160} size={92} bg="#2563eb" rotate={-2}>One brave step!</T></Pop>
  <Pop at={at("one", 2)}><T x={1300} y={340} size={140} color="#fde047" stroke rotate={3}>Just ONE!</T></Pop>
</>; };

/** One step of Jaggu toward the drum: n = steps taken (fractional while stepping). */
const stepX = (n: number) => 640 + n * 120;
// 44  "Jaggu lifted one paw. Then he put it down. Step!"
const S44 = () => { const { at, frame } = useLine(); const lift = frame >= at("lifted") && frame < at("down") ? 1 : 0; const n = ease(frame, at("step") - 6, 14); return <>
  <Trek wood={{ wiggle: 0.5 }} j={{ x: stepX(n), mood: "worried", arms: lift ? [16, 90] : undefined, look: [1, 0.2], y: GY - lift * 14 }} b={{ x: 470, mood: "happy", look: [1, 0] }} p={false} r={{ x: 330, mood: "happy", look: [1, 0], face: "right" }} m={{ x: 230 }} />
  <Pop at={at("lifted")}><T x={1150} y={160} size={84} bg="#c2410c" rotate={-2}>Paw up...</T></Pop>
  <Pop at={at("down")}><T x={1150} y={300} size={84} bg="#a16207" rotate={2}>...paw down.</T></Pop>
  <Bang at={at("step")} x={1250} y={460} size={130} rot={3}>STEP!</Bang>
</>; };

// 45  Jaggu: "Hey, that wasn't so hard."
const S45 = () => { const { at, frame } = useLine(); return <>
  <Focus x={stepX(1)} y={580} to={1.4} tx={760} ty={620} dur={30}><Trek wood={{ wiggle: 0.4 }} j={{ x: stepX(1), mood: frame >= at("hard") ? "happy" : "surprised", pose: frame >= at("hard") ? "open" : "idle", look: [-0.6, -0.3] }} b={{ x: 470, mood: "happy", look: [1, 0] }} p={false} r={{ x: 330, mood: "happy", look: [1, 0], face: "right" }} m={{ x: 230 }} /></Focus>
  <Pop at={at("hey")}><T x={1350} y={170} size={100} color="#fde68a" stroke rotate={-3}>"Hey!"</T></Pop>
  <Pop at={at("hard")}><T x={1350} y={330} size={84} bg="#16a34a" rotate={2}>Not so hard!</T></Pop>
</>; };

// 46  "Then he took another step. And another."
const S46 = () => { const { at, frame } = useLine(); const n = 1 + ease(frame, at("step") - 6, 14) + ease(frame, at("another", 2) - 4, 14); return <>
  <Trek wood={{ wiggle: 0.4, glow: 0.2 }} j={{ x: stepX(n), mood: "neutral", look: [1, 0.2], walk: (frame > at("step") - 6 && frame < at("step") + 8) || (frame > at("another", 2) - 4 && frame < at("another", 2) + 10) }} b={{ x: 470 + (n - 1) * 60, mood: "happy", look: [1, 0] }} p={false} r={{ x: 330 + (n - 1) * 60, mood: "happy", look: [1, 0], face: "right" }} m={{ x: 230 + (n - 1) * 60 }} g={{ x: 110 + (n - 1) * 60 }} />
  <Pop at={at("step")}><T x={1150} y={170} size={92} color="#fde047" stroke rotate={-3}>Step!</T></Pop>
  <Pop at={at("another", 2)}><T x={1350} y={320} size={92} color="#fde047" stroke rotate={3}>Step!</T></Pop>
</>; };

// 47  "Now he could see something under the old oak tree."
const S47 = () => { const { at, frame, dur } = useLine(); return <>
  <Focus x={DRUM_X} y={600} to={1.25} tx={1150} ty={560} dur={dur}><Trek wood={{ wiggle: 0.3, reveal: ease(frame, at("something"), 30) * 0.2, glow: 0.3 }} j={{ x: stepX(3), mood: "surprised", look: [1, 0.2], earTilt: -10 }} b={{ x: 590, mood: "surprised", look: [1, 0] }} p={false} r={{ x: 450, mood: "surprised", look: [1, 0], face: "right" }} m={{ x: 350 }} g={{ x: 230 }} /></Focus>
  {frame >= at("something") && <Icon name="question" x={DRUM_X - 60} y={300} size={130} color="#fde047" at={at("something")} rotate={Math.sin(frame / 8) * 10} />}
  <Pop at={at("oak")}><T x={560} y={150} size={84} bg="#166534" rotate={-2}>Under the old oak...</T></Pop>
</>; };

// 48  "Something round. Something red, with shiny gold dots."
const S48 = () => { const { at, frame } = useLine(); const rv = 0.2 + ease(frame, at("red"), 30) * 0.4 + ease(frame, at("gold"), 30) * 0.15; return <>
  <Focus x={DRUM_X} y={600} to={1.55} tx={1150} ty={600}><Woods reveal={rv} glow={0.6} wiggle={0.2} bush={false} wind={0.3} /></Focus>
  <Pop at={at("round")}><T x={480} y={170} size={110} color="#fde68a" stroke rotate={-3}>Round...</T></Pop>
  <Pop at={at("red")}><T x={480} y={350} size={110} color="#fca5a5" stroke rotate={3}>Red...</T></Pop>
  <Pop at={at("gold")}><T x={480} y={530} size={90} bg="#a16207" rotate={-2}>Gold dots!</T></Pop>
  {frame >= at("shiny") && <Sparkles x={1150} y={520} at={at("shiny")} spread={200} color="#fde047" />}
</>; };

// 49  Mimi: "What is it?"
const S49 = () => { const { at, frame } = useLine(); return <>
  <Trek wood={{ reveal: 0.55, glow: 0.4, wiggle: 0.3 }} j={{ x: stepX(3), mood: "thinking", look: [1, 0.2] }} b={{ x: 590, mood: "thinking", look: [1, 0] }} p={false} r={{ x: 450, mood: "thinking", look: [1, 0], face: "right" }} m={{ x: 350, mood: "thinking", pose: "shrug", look: [1, -0.2] }} g={{ x: 230 }} />
  <Pop at={at("what")}><T x={600} y={170} size={110} color="#fde047" stroke rotate={-3}>What is it?</T></Pop>
  {frame >= at("it") && <Icon name="question" x={DRUM_X} y={330} size={140} color="#fde047" at={at("it")} rotate={Math.sin(frame / 8) * 10} />}
</>; };

// 50  Jaggu: "I don't know yet. Let's get a little closer."
const S50 = () => { const { at, frame } = useLine(); const n = 3 + ease(frame, at("closer") - 4, 20) * 0.8; return <>
  <Trek wood={{ reveal: 0.6, glow: 0.5, wiggle: 0.3 }} j={{ x: stepX(n), mood: "neutral", pose: frame < at("closer") ? "open" : "idle", look: [frame < at("closer") ? -1 : 1, 0], face: frame < at("closer") ? "left" : "right", walk: frame > at("closer") - 4 && frame < at("closer") + 18 }} b={{ x: 590, mood: "happy", look: [1, 0] }} p={false} r={{ x: 450, mood: "happy", look: [1, 0], face: "right" }} m={{ x: 350 }} g={{ x: 230 }} />
  <Pop at={at("yet")}><T x={560} y={160} size={92} color="#fde68a" stroke rotate={-3}>Don't know... YET!</T></Pop>
  <Pop at={at("closer")}><T x={560} y={320} size={84} bg="#c2410c" rotate={2}>A little closer</T></Pop>
</>; };

// 51  "Whoosh! The wind blew again. A long branch swung down."
const S51 = () => { const { at, frame } = useLine(); const sw = tw(frame, 0.1, 0.8, at("swung"), 24); return <>
  <Trek wood={{ reveal: 0.65, glow: 0.5, wind: frame >= at("whoosh") ? 2 : 0.5, swing: sw }} j={{ x: stepX(3.8), mood: "surprised", look: [1, -0.6], earTilt: 14 }} b={{ x: 590, mood: "surprised", look: [1, -0.3] }} p={false} r={{ x: 450, mood: "surprised", look: [1, -0.3], face: "right" }} m={{ x: 350 }} g={{ x: 230 }} />
  <Pop at={at("whoosh")}><T x={560} y={160} size={130} color="#bae6fd" stroke rotate={-4}>WHOOSH!</T></Pop>
  <Pop at={at("branch")}><T x={1050} y={110} size={80} bg="#7c4a24" rotate={2}>A long branch...</T></Pop>
</>; };

// 52  "Tap! went the branch. BOOM! went the round red thing."
const S52 = () => { const { at, frame } = useLine(); const tap = at("tap"); const sw = frame < tap ? tw(frame, 0.8, 1, tap - 10, 10) : tw(frame, 1, 0.4, tap + 6, 24); const hit = at("boom") - 4; return <>
  <Focus x={DRUM_X} y={560} to={1.35} tx={1150} ty={560}><Woods reveal={0.7} glow={0.6} swing={sw} hits={[tap, hit]} bush={false} wind={0.6} quake={frame >= hit && frame < hit + 20 ? 0.5 : 0} /></Focus>
  <Bang at={tap} x={1500} y={150} size={120} rot={5} color="#fdba74">TAP!</Bang>
  <Bang at={at("boom")} x={560} y={260} size={190}>BOOM!</Bang>
  {frame >= hit && <Boom x={1150} y={500} at={hit} s={1} c="#fde68a" />}
</>; };

// 53  "Jaggu jumped so high, his tail went zoom!"
const S53 = () => { const { at, frame } = useLine(); const j = at("jumped"); const up = frame >= j ? Math.sin(clamp01((frame - j) / 40) * Math.PI) * 220 : 0; return <>
  <Trek wood={{ reveal: 0.7, glow: 0.5 }} j={{ x: stepX(3.8), y: GY - up, mood: "surprised", pose: up > 10 ? "cheer" : "idle", look: [1, -0.3], earTilt: -14 }} b={{ x: 590, mood: "surprised", look: [1, -0.5] }} p={false} r={{ x: 450, mood: "surprised", look: [1, -0.5], face: "right" }} m={{ x: 350, mood: "surprised" }} g={{ x: 230, mood: "surprised" }} />
  <Pop at={at("high")}><T x={560} y={160} size={100} color="#fde68a" stroke rotate={-3}>So high!</T></Pop>
  <Bang at={at("zoom")} x={1200} y={200} size={140} rot={4} color="#fdba74">ZOOM!</Bang>
</>; };

// 54  "But this time, he didn't run away. He looked again."
const S54 = () => { const { at, frame } = useLine(); return <>
  <Focus x={stepX(3.8)} y={560} to={1.4} tx={820} ty={600} dur={30}><Trek wood={{ reveal: 0.7, glow: 0.5 }} j={{ x: stepX(3.8), mood: frame >= at("looked") ? "thinking" : "worried", look: [1, 0.2], earTilt: frame >= at("looked") ? 0 : -10 }} b={{ x: 590, mood: "neutral", look: [1, 0] }} p={false} r={{ x: 450, mood: "neutral", look: [1, 0], face: "right" }} m={{ x: 350 }} g={{ x: 230 }} /></Focus>
  <Pop at={at("run")}><T x={1450} y={160} size={92} bg="#16a34a" rotate={-2}>No running away!</T></Pop>
  <Pop at={at("looked")}><Icon name="eye" x={1450} y={400} size={170} color="#2563eb" /></Pop>
  <Pop at={at("again")}><T x={1450} y={570} size={80} color="#bfdbfe" stroke rotate={2}>Look again...</T></Pop>
</>; };

// 55  "The wind blew. The branch tapped. BOOM!"
const S55 = () => { const { at, frame } = useLine(); const tap = at("tapped"); const sw = frame < tap ? tw(frame, 0.2, 1, tap - 20, 18) : tw(frame, 1, 0.3, tap + 8, 24); return <>
  <Focus x={DRUM_X} y={420} to={1.5} tx={1100} ty={520}><Woods reveal={0.78} glow={0.6} swing={sw} hits={[at("boom") - 4]} bush={false} wind={frame >= at("wind") ? 1.6 : 0.4} /></Focus>
  <Pop at={at("wind")}><T x={420} y={150} size={84} color="#bae6fd" stroke rotate={-3}>Whoosh...</T></Pop>
  <Pop at={at("tapped")}><T x={420} y={320} size={84} bg="#7c4a24" rotate={2}>Tap...</T></Pop>
  <Bang at={at("boom")} x={460} y={520} size={170}>BOOM!</Bang>
</>; };

// 56  Jaggu: "Wait a minute! I saw it! The branch is tapping it!"
const S56 = () => { const { at, frame } = useLine(); const tp = at("tapping"); const sw = 0.4 + Math.max(0, Math.sin((frame - tp) / 10)) * 0.6 * (frame >= tp ? 1 : 0); return <>
  <Trek wood={{ reveal: 0.85, glow: 0.6, swing: sw, hits: frame >= tp ? [tp + 15, tp + 78] : [] }} j={{ x: stepX(3.8), mood: frame >= at("saw") ? "excited" : "surprised", pose: frame >= at("branch") ? "point" : "open", look: [1, -0.4], jump: at("saw") }} b={{ x: 590, mood: "surprised", look: [1, -0.3] }} p={false} r={{ x: 450, mood: "surprised", look: [1, -0.3], face: "right" }} m={{ x: 350 }} g={{ x: 230 }} />
  <Pop at={at("wait")}><T x={560} y={150} size={96} color="#fde047" stroke rotate={-3}>Wait a minute!</T></Pop>
  <Pop at={at("saw")}><T x={560} y={300} size={84} bg="#16a34a" rotate={2}>"I saw it!"</T></Pop>
  <Pop at={at("tapping")}><T x={1000} y={110} size={76} bg="#7c4a24" rotate={-2}>The branch taps it!</T></Pop>
</>; };

// 57  "He tiptoed right up to the round red thing."
const S57 = () => { const { at, frame, dur } = useLine(); const p = ease(frame, at("tiptoed") - 4, Math.min(80, dur - at("tiptoed"))); return <>
  <Trek wood={{ reveal: mix(0.85, 1, p), glow: 0.6, swing: 0.3 }} j={{ x: mix(stepX(3.8), 1010, p), walk: p > 0 && p < 1, mood: "thinking", look: [1, 0.3] }} b={{ x: 590, mood: "happy", look: [1, 0] }} p={false} r={{ x: 450, mood: "happy", look: [1, 0], face: "right" }} m={{ x: 350 }} g={{ x: 230 }} />
  <Pop at={at("tiptoed")}><T x={560} y={170} size={92} color="#e9d5ff" stroke rotate={-3}>Tiptoe... tiptoe...</T></Pop>
</>; };

// 58  "It had a tight, round top, like a big tummy. And a shiny gold rim."
const S58 = () => { const { at, frame } = useLine(); return <>
  <Focus x={DRUM_X} y={540} to={1.9} tx={1100} ty={640}><Woods reveal={1} glow={0.7} swing={0.25} bush={false} wind={0.3} wiggle={0.1}><Jaggu x={930} y={GY} size={0.48} mood="happy" pose="point" look={[1, 0.2]} /></Woods></Focus>
  <Pop at={at("top")}><T x={460} y={160} size={84} bg="#a16207" rotate={-2}>A tight round top</T></Pop>
  <Pop at={at("tummy")}><T x={460} y={320} size={92} color="#fbcfe8" stroke rotate={2}>Like a big tummy!</T></Pop>
  <Pop at={at("rim")}><T x={460} y={490} size={84} color="#fde047" stroke rotate={-2}>A gold rim!</T></Pop>
  {frame >= at("shiny") && <Sparkles x={1100} y={360} at={at("shiny")} spread={240} color="#fde047" />}
</>; };

// 59  Jaggu: "It's not a giant. It's not an elephant. It's a DRUM!"
const S59 = () => { const { at, frame } = useLine(); const d = frame >= at("drum"); return <>
  <Woods reveal={1} glow={0.8} swing={0.25} bush={false} wind={0.3} wiggle={0}><Jaggu x={1010} y={GY} size={0.5} mood={d ? "excited" : "happy"} pose={d ? "cheer" : "open"} look={[-0.4, -0.3]} jump={at("drum")} /></Woods>
  <Thought x={300} y={280} w={300} h={336} at={at("giant") - 4} tail={[860, 420]}><GuessArt kind="giant" k={0.6} /></Thought>
  <Mark kind="cross" x={420} y={160} size={110} at={at("giant") + 8} />
  <Thought x={680} y={280} w={300} h={336} at={at("elephant") - 4} tail={[880, 440]}><GuessArt kind="elephant" k={0.6} /></Thought>
  <Mark kind="cross" x={800} y={160} size={110} at={at("elephant") + 8} />
  <Pop at={at("drum")}><Shake at={at("drum")} amount={10}><T x={1300} y={150} size={150} color="#fde047" stroke rotate={-3}>A DRUM!</T></Shake></Pop>
  {d && <Sparkles x={DRUM_X} y={520} at={at("drum")} spread={300} color="#fde047" count={12} />}
</>; };

// 60  "Jaggu gave it a gentle pat. Boom! Boom-boom!"
const S60 = () => { const { at, frame } = useLine(); const h = [at("pat"), at("boom") - 3, at("boom-boom") - 3, at("boom-boom") + 10]; const pat = h.some((t) => frame >= t - 6 && frame < t + 4); return <>
  <Focus x={DRUM_X} y={540} to={1.4} tx={1060} ty={600}><Woods reveal={1} glow={0.8} swing={0.25} bush={false} wind={0.3} wiggle={0} hits={h}><Jaggu x={1060} y={GY} size={0.5} mood="excited" arms={pat ? [16, 70] : [16, 110]} look={[1, 0.3]} /></Woods></Focus>
  <Pop at={at("gentle")}><T x={460} y={170} size={84} bg="#c2410c" rotate={-2}>A gentle pat...</T></Pop>
  <Bang at={at("boom")} x={460} y={360} size={130}>Boom!</Bang>
  <Bang at={at("boom-boom")} x={560} y={530} size={110} rot={4}>Boom-boom!</Bang>
  {frame >= at("boom") && <Notes x={1200} y={300} n={4} c="#fde047" />}
</>; };

// 61  Pip: "A drum! The mystery BOOM was a drum!"
const S61 = () => { const { at, frame } = useLine(); return <>
  <Trek wood={{ reveal: 1, glow: 0.7, swing: 0.25, wiggle: 0 }} j={{ x: 1060, mood: "excited", look: [-1, 0], face: "left" }} b={{ x: 640, mood: "excited", look: [1, 0] }} p={{ x: 820, mood: "excited", pose: "cheer", look: [1, -0.2], jump: at("drum", 2) }} r={{ x: 480, mood: "happy", look: [1, 0], face: "right" }} m={{ x: 330, mood: "happy" }} g={{ x: 190 }} />
  <Pop at={at("drum")}><T x={700} y={150} size={110} color="#fde047" stroke rotate={-3}>"A drum!"</T></Pop>
  <Pop at={at("mystery")}><T x={760} y={310} size={80} bg="#be185d" rotate={2}>The mystery BOOM...</T></Pop>
  <Pop at={at("drum", 2)}><T x={760} y={450} size={92} color="#fdba74" stroke rotate={-2}>...was a drum!</T></Pop>
  {frame >= at("drum", 2) && <Sparkles x={DRUM_X} y={520} at={at("drum", 2)} spread={240} color="#fde047" />}
</>; };

// 62  "Everybody giggled. Even Mimi came out to see."
const S62 = () => { const { at, frame } = useLine(); const mp = ease(frame, at("mimi"), 40); const gig = frame >= at("giggled") ? Math.abs(Math.sin(frame / 5)) * 6 : 0; return <>
  <Trek wood={{ reveal: 1, glow: 0.7, swing: 0.25, wiggle: 0 }} j={{ x: 1060, y: GY - gig, mood: "excited", look: [-1, 0], face: "left" }} b={{ x: 640, y: GY - gig, mood: "excited", look: [1, -0.2] }} p={{ x: 820, y: GY - gig, mood: "excited", look: [1, -0.2] }} r={{ x: 480, y: GY - gig, mood: "excited", look: [1, 0], face: "right" }} m={{ x: mix(330, 900, mp), walk: mp > 0 && mp < 1, mood: "happy", look: [1, -0.1] }} g={{ x: 190, mood: "excited" }} />
  <Pop at={at("giggled")}><T x={600} y={160} size={110} color="#fbcfe8" stroke rotate={-3}>Hee hee hee!</T></Pop>
  <Pop at={at("mimi")}><T x={700} y={330} size={80} bg="#ca8a04" rotate={2}>Here comes Mimi!</T></Pop>
</>; };

// 63  Rocky: "But how did a drum get into the woods?"
const S63 = () => { const { at, frame } = useLine(); return <>
  <Trek wood={{ reveal: 1, glow: 0.7, swing: 0.25, wiggle: 0 }} j={{ x: 1060, mood: "thinking", look: [-1, 0], face: "left" }} b={{ x: 640, mood: "thinking", look: [1, 0] }} p={{ x: 820, mood: "thinking", look: [1, 0] }} r={{ x: 480, mood: "thinking", pose: "shrug", look: [1, -0.2], face: "right" }} m={{ x: 900, mood: "thinking", look: [-1, 0], face: "left" }} g={{ x: 190 }} />
  <Pop at={at("how")}><T x={700} y={160} size={92} color="#e2e8f0" stroke rotate={-3}>But how...</T></Pop>
  <Pop at={at("woods")}><T x={700} y={320} size={80} bg="#166534" rotate={2}>...into the woods?</T></Pop>
  {frame >= at("woods") && <Icon name="question" x={1100} y={240} size={120} color="#a78bfa" at={at("woods")} rotate={Math.sin(frame / 8) * 10} />}
</>; };

/** The summer fair (a memory): bunting, a sunny stage on the hill, the drum. */
export const Fair: React.FC<{ drum?: boolean; roll?: number }> = ({ drum = true, roll = -1 }) => { const f = useCurrentFrame(); return <AbsoluteFill>
  <div style={{ ...FULL, background: "linear-gradient(180deg, #60c5f5 0%, #a5e0fb 60%, #ecfccb 100%)" }} />
  <div style={{ position: "absolute", left: 1500, top: 60, width: 170, height: 170, borderRadius: "50%", background: "#fde047", border: "8px solid #f59e0b" }} />
  <svg width={W} height={H} style={FULL}>
    <path d="M-50 520 Q500 260 900 280 Q1300 300 1970 700 V1080 H-50 Z" fill="#86c96a" stroke="#5aa84f" strokeWidth={6} />
    <path d="M100 300 Q500 380 900 300 Q1300 380 1700 300" stroke="#334155" strokeWidth={4} fill="none" />
    {Array.from({ length: 16 }, (_, i) => { const t = i / 15, x = mix(100, 1700, t), y = 300 + Math.sin((t * 2) * Math.PI) ** 2 * 60 + 10; return <path key={i} d={`M${x - 26} ${y - 10} L${x + 26} ${y - 10} L${x} ${y + 40} Z`} fill={["#ef4444", "#facc15", "#3b82f6", "#22c55e", "#f472b6"][i % 5]} />; })}
    <rect x={560} y={340} width={460} height={30} rx={8} fill="#b45309" />
    {/* the oak at the bottom of the hill */}
    <g transform="translate(1700 760)"><rect x={-26} y={-180} width={52} height={190} fill="#6b4226" /><circle cx={0} cy={-250} r={120} fill="#3b6e5a" /></g>
  </svg>
  {drum && roll < 0 && <Drum x={790} y={345} s={0.5} />}
  {roll >= 0 && <SVG><DrumG x={mix(800, 1560, roll)} y={mix(345, 760, roll) + Math.abs(Math.sin(roll * 14)) * -20} s={0.45} f={f} tilt={roll * 720} /></SVG>}
</AbsoluteFill>; };
// 64  Bobo: "I know this drum! It's from the summer fair!"
const S64 = () => { const { at, frame } = useLine(); return <>
  <Trek wood={{ reveal: 1, glow: 0.7, swing: 0.25, wiggle: 0 }} j={{ x: 1060, mood: "happy", look: [-1, 0], face: "left" }} b={{ x: 640, mood: "excited", pose: frame >= at("fair") ? "cheer" : "point", look: [1, -0.2] }} p={{ x: 820, mood: "happy", look: [-1, 0], face: "left" }} r={{ x: 480, mood: "happy", look: [1, 0], face: "right" }} m={{ x: 900, mood: "happy", look: [-1, 0], face: "left" }} g={{ x: 190 }} />
  <Thought x={560} y={290} w={620} h={360} at={at("summer") - 6} tail={[640, 480]}><Mini w={620}><Fair /></Mini></Thought>
  <Pop at={at("know")}><T x={1400} y={140} size={92} color="#fde047" stroke rotate={3}>"I know this drum!"</T></Pop>
  <Pop at={at("fair")}><T x={560} y={520} size={80} bg="#2563eb" rotate={-2}>The summer fair!</T></Pop>
</>; };

// 65  Bobo: "It must have rolled down the hill, all the way to this tree."
const S65 = () => { const { at, frame, dur } = useLine(); const r0 = at("rolled") - 4; const roll = ease(frame, r0, Math.max(40, at("tree") - r0 + 10)); return <>
  <Fair roll={roll} />
  <div style={{ ...FULL, background: "radial-gradient(ellipse at 50% 45%, rgba(255,255,255,0) 55%, rgba(255,255,255,0.85) 100%)" }} />
  <Pop at={at("rolled")}><T x={560} y={540} size={92} color="#fde047" stroke rotate={-3}>Roll, roll, roll!</T></Pop>
  <Pop at={at("tree")}><T x={1500} y={480} size={80} bg="#166534" rotate={2}>...to this tree!</T></Pop>
  {frame >= r0 && frame < r0 + dur && <SVG>{[0, 1, 2].map((k) => { const t = clamp01(roll - k * 0.06); return <circle key={k} cx={mix(800, 1560, t) - 60} cy={mix(345, 760, t) + 10} r={14} fill="#e8c9a2" opacity={0.6 * (1 - k * 0.3)} />; })}</SVG>}
</>; };

// 66  Jaggu: "Poor drum, all alone. Let's take it home!"
const S66 = () => { const { at, frame } = useLine(); return <>
  <Focus x={1150} y={560} to={1.35} tx={1060} ty={600} dur={30}><Woods reveal={1} glow={0.8} swing={0.25} bush={false} wind={0.3} wiggle={0}><Jaggu x={1060} y={GY} size={0.5} mood={frame >= at("home") ? "excited" : "sad"} pose={frame >= at("home") ? "cheer" : "hold"} look={[1, 0.2]} /></Woods></Focus>
  <Pop at={at("poor")}><T x={500} y={160} size={92} color="#bfdbfe" stroke rotate={-3}>Poor drum...</T></Pop>
  <Pop at={at("alone")}><T x={500} y={320} size={80} bg="#475569" rotate={2}>All alone!</T></Pop>
  <Pop at={at("home")}><T x={500} y={480} size={96} color="#fde047" stroke rotate={-2}>Let's take it home!</T></Pop>
  {frame >= at("home") && <Hearts x={DRUM_X} y={420} at={at("home")} count={5} />}
</>; };

// 67  "Together, they rolled the drum out of the woods, nice and slowly."
const S67 = () => { const { at, frame, dur } = useLine(); const p = ease(frame, 0, dur); const f = frame; const dx = mix(900, 640, p); return <>
  <Lane scroll={mix(600, 200, p)} wind={0.4} t="dusk">
    <SVG><DrumG x={dx} y={GY + 30} s={0.46} f={f} tilt={-p * 300} /></SVG>
    {(["jaggu", "bobo", "rocky"] as const).map((id, i) => <Character key={id} id={id} x={dx + 170 + i * 120} y={GY + 30} size={0.4} face="left" walk mood="excited" look={[-1, 0]} />)}
    {(["pip", "mimi"] as const).map((id, i) => <Character key={id} id={id} x={dx - 190 - i * 120} y={GY + 30} size={0.38} face="left" walk mood="happy" look={[-1, 0]} />)}
    <Granny x={dx + 560} y={GY + 30} size={0.42} lantern face="left" walk look={[-1, 0]} />
  </Lane>
  <Pop at={at("together")}><T x={960} y={150} size={92} color="#bbf7d0" stroke rotate={-3}>Together!</T></Pop>
  <Pop at={at("slowly")}><T x={960} y={300} size={80} bg="#7c3aed" rotate={2}>Nice and slowly</T></Pop>
</>; };

// 68  "Granny clapped her paws when she saw the drum."
const S68 = () => { const { at, frame } = useLine(); const clap = frame >= at("clapped") && Math.floor(frame / 7) % 2 === 0; return <>
  <SunsetMeadow t="dusk" basket={false} blanket={false} wind={0.2}>
    <Granny x={560} y={GY} size={0.62} mood="excited" arms={frame >= at("clapped") ? (clap ? [110, 110] : [80, 80]) : undefined} look={[1, 0.1]} />
    <Drum x={1060} y={GY + 10} s={0.62} />
    <C id="jaggu" x={1400} size={0.5} face="left" mood="happy" look={[-1, 0]} />
    <C id="bobo" x={1600} size={0.5} face="left" mood="happy" look={[-1, 0]} />
  </SunsetMeadow>
  <Pop at={at("clapped")}><T x={560} y={150} size={110} color="#fbcfe8" stroke rotate={-3}>Clap, clap!</T></Pop>
  {frame >= at("drum") && <Sparkles x={1060} y={560} at={at("drum")} spread={200} color="#fde047" />}
</>; };

// 69  Granny: "The lost festival drum! We looked for it all summer!"
const S69 = () => { const { at, frame } = useLine(); return <>
  <SunsetMeadow t="dusk" basket={false} blanket={false} wind={0.2}>
    <Granny x={560} y={GY} size={0.62} mood="excited" pose={frame >= at("looked") ? "open" : "cheer"} look={[1, 0.1]} />
    <Drum x={1060} y={GY + 10} s={0.62} />
    <C id="jaggu" x={1400} size={0.5} face="left" mood="excited" look={[-1, 0]} />
    <C id="bobo" x={1600} size={0.5} face="left" mood="excited" look={[-1, 0]} />
  </SunsetMeadow>
  <Pop at={at("festival")}><T x={1060} y={150} size={96} bg="#db2777" rotate={-2}>The festival drum!</T></Pop>
  <Pop at={at("summer")}><T x={1100} y={320} size={80} color="#fde047" stroke rotate={2}>Lost all summer!</T></Pop>
</>; };

/** The night music party: Pip and Rocky hop, Mimi twirls, Dholu sings, Granny and Bobo clap, Jaggu plays the drum. */
export const Party: React.FC<{ hits?: number[]; j?: Who; b?: Who; dance?: boolean; sing?: boolean; children?: React.ReactNode }> = ({ hits = [], j = {}, b = {}, dance = false, sing = false, children }) => { const f = useCurrentFrame(); const hop = (k: number) => dance ? Math.abs(Math.sin(f / 9 + k)) * 40 : 0; return (
  <NightHill hits={hits}>
    <Granny x={200} y={GY} size={0.5} mood="happy" look={[1, 0]} />
    <C id="bobo" x={400} size={0.48} look={[1, 0]} mood="happy" {...b} />
    <C id="pip" x={600} y={GY - hop(0)} size={0.42} mood={dance ? "excited" : "happy"} pose={dance ? "cheer" : "idle"} look={[1, 0]} />
    <Jaggu x={860} size={0.5} look={[1, 0.2]} mood="excited" {...j} />
    <C id="rocky" x={1300} y={GY - hop(1.5)} size={0.42} face="left" mood={dance ? "excited" : "happy"} pose={dance ? "cheer" : "idle"} look={[-1, 0]} />
    <div style={{ ...FULL, transform: `rotate(${dance ? Math.sin(f / 8) * 8 : 0}deg)`, transformOrigin: `1480px ${GY - 120}px` }}><C id="mimi" x={1480} size={0.4} face={dance && Math.floor(f / 20) % 2 ? "left" : "right"} mood="excited" pose={dance ? "wave" : "idle"} look={[-1, 0]} /></div>
    <Character id="dholu" x={1720} y={GY} size={0.56} face="left" mood={sing ? "excited" : "happy"} talk={sing} look={[-1, -0.3]} />
    {children}
  </NightHill>); };
// 70  "That night, under the first twinkly stars, there was music on the hill."
const S70 = () => { const { at, frame } = useLine(); const beat = Array.from({ length: 30 }, (_, i) => at("music") + i * 28); return <>
  <Party hits={frame >= at("music") ? beat : []} j={{ arms: frame >= at("music") && Math.floor(frame / 14) % 2 ? [16, 70] : [16, 110] }} />
  <Pop at={at("night")}><T x={640} y={130} size={84} bg="#4338ca" rotate={-2}>That night...</T></Pop>
  <Pop at={at("stars")}><T x={1300} y={130} size={80} color="#fef9c3" stroke rotate={2}>Twinkly stars!</T></Pop>
  {frame >= at("music") && <Notes x={1050} y={420} n={6} c="#fde047" spread={160} />}
</>; };

// 71  "Jaggu played the drum. Boom, boom, ba-boom!"
const S71 = () => { const { at, frame } = useLine(); const h = [at("played"), at("boom") - 3, at("boom", 2) - 3, at("ba-boom") - 3, at("ba-boom") + 12]; const pat = h.some((t) => frame >= t - 6 && frame < t + 4); return <>
  <Focus x={950} y={560} to={1.4} tx={900} ty={600} dur={30}><Party hits={h} j={{ arms: pat ? [16, 70] : [16, 110], mood: "excited" }} /></Focus>
  <Bang at={at("boom")} x={400} y={180} size={110}>Boom!</Bang>
  <Bang at={at("boom", 2)} x={700} y={330} size={110} rot={3}>Boom!</Bang>
  <Bang at={at("ba-boom")} x={1450} y={250} size={130} rot={-3} color="#fdba74">Ba-BOOM!</Bang>
  <Notes x={1050} y={420} n={6} c="#fde047" spread={160} />
</>; };

// 72  "Pip and Rocky hopped. Mimi twirled. Dholu the donkey sang along. Hee-haw!"
const S72 = () => { const { at, frame } = useLine(); const beat = Array.from({ length: 30 }, (_, i) => i * 28); const sing = frame >= at("sang"); const [mx, my] = mouthOf(1720, GY, 0.56); return <>
  <Party hits={beat} dance j={{ arms: Math.floor(frame / 14) % 2 ? [16, 70] : [16, 110] }} sing={sing} />
  {sing && <Notes x={mx - 80} y={my - 40} n={5} c="#f472b6" />}
  <Pop at={at("hopped")}><T x={560} y={140} size={84} bg="#be185d" rotate={-2}>Hop, hop!</T></Pop>
  <Pop at={at("twirled")}><T x={1100} y={140} size={84} bg="#ca8a04" rotate={2}>Twirl!</T></Pop>
  <Bang at={at("hee-haw")} x={1500} y={300} size={130} rot={-3} color="#e9d5ff">Hee-haw!</Bang>
</>; };

// 73  Bobo: "Jaggu, were you scared?"
const S73 = () => { const { at } = useLine(); return <>
  <Focus x={630} y={560} to={1.5} tx={760} ty={600} dur={30}><Party j={{ face: "left", look: [-1, 0], mood: "happy" }} b={{ mood: "thinking", pose: "point", look: [1, -0.1] }} /></Focus>
  <Pop at={at("scared")}><T x={1400} y={170} size={100} color="#bfdbfe" stroke rotate={3}>Were you scared?</T></Pop>
</>; };

// 74  Jaggu: "Yes! But I peeked anyway. And now I have a drum song!"
const S74 = () => { const { at, frame } = useLine(); const h = frame >= at("song") ? [at("song"), at("song") + 20, at("song") + 40] : []; return <>
  <Focus x={630} y={560} to={1.5} tx={760} ty={600}><Party hits={h} j={{ face: frame >= at("song") ? "right" : "left", look: [-1, -0.2], mood: "excited", pose: frame >= at("song") ? undefined : frame >= at("peeked") ? "open" : "shrug", arms: frame >= at("song") ? (Math.floor(frame / 10) % 2 ? [16, 70] : [16, 110]) : undefined }} b={{ mood: "happy", look: [1, -0.1] }} /></Focus>
  <Pop at={at("yes")}><T x={1400} y={150} size={100} color="#fde68a" stroke rotate={-3}>"Yes!"</T></Pop>
  <Pop at={at("peeked")}><T x={1400} y={300} size={80} bg="#c2410c" rotate={2}>But I peeked!</T></Pop>
  <Pop at={at("song")}><T x={1400} y={450} size={88} color="#fde047" stroke rotate={-2}>A drum song!</T></Pop>
  {frame >= at("song") && <Notes x={1000} y={380} n={5} c="#fde047" />}
</>; };

// 75  Bobo: "When something seems scary, take a brave little look. It might just be a drum!"
const S75 = () => { const { at, frame } = useLine(); return <>
  <Party b={{ mood: "excited", pose: frame >= at("drum") ? "cheer" : "open", look: [0.3, -0.2] }} j={{ mood: "excited" }} hits={frame >= at("drum") ? [at("drum")] : []} />
  <Pop at={at("scary")}><T x={760} y={130} size={76} bg="#475569" rotate={-2}>Something seems scary?</T></Pop>
  <Pop at={at("brave")}><T x={900} y={270} size={92} bg="#db2777" rotate={2}>Take a brave little look!</T></Pop>
  <Pop at={at("drum")}><T x={1100} y={420} size={110} color="#fde047" stroke rotate={-2}>It might be a DRUM!</T></Pop>
  {frame >= at("brave") && <Sparkles x={960} y={300} at={at("brave")} spread={360} color="#fde047" count={10} />}
</>; };

// 76  Bobo: "So, little explorers... if you hear a mystery sound, will you be brave and find out, with a grown-up close by?"
const S76 = () => { const { at, frame } = useLine(); return <>
  <Woods reveal={0} wiggle={0.5} swing={0.2} bush={false}>
    <Granny x={210} y={GY - 6} size={0.5} lantern look={[1, -0.1]} />
    <C id="bobo" x={620} size={0.5} mood="happy" pose={frame >= at("brave") ? "cheer" : "shrug"} look={[1, -0.2]} />
  </Woods>
  {frame >= at("mystery") && <Icon name="question" x={DRUM_X} y={420} size={160} color="#fde047" at={at("mystery")} rotate={Math.sin(frame / 8) * 10} />}
  <Pop at={at("mystery")}><T x={960} y={120} size={84} bg="#7c3aed" rotate={-2}>A mystery sound?</T></Pop>
  <Pop at={at("brave")}><T x={1000} y={270} size={88} color="#fde047" stroke rotate={2}>Be brave, find out...</T></Pop>
  <Pop at={at("grown-up")}><T x={560} y={420} size={76} bg="#db2777" rotate={-2}>with a grown-up!</T></Pop>
</>; };

// 77  Bobo: "Bye-bye, little explorers! See you in the next story!"
const S77 = () => { const { at, sec } = useLine(); return <>
  <Party b={{ mood: "excited", pose: "wave", look: [0.2, -0.1] }} j={{ mood: "happy", pose: "wave", face: "left", look: [-0.3, -0.1] }} />
  <TitleSign x={960} y={260} scale={0.85} at={sec(0.05)} />
  <Pop at={at("bye-bye")}><T x={960} y={520} size={96} bg="#db2777" rotate={-2}>Bye-bye!</T></Pop>
</>; };

/* ---------- YouTube thumbnail art (no text): Jaggu peeking out of the bush, wide-eyed; the mystery drum in the dark woods with a BOOM ring ---------- */
const ThumbArt: React.FC = () => <>
  <AbsoluteFill style={{ transform: "translate(-120px, 40px) scale(1.12)", transformOrigin: "1290px 700px" }}><Woods reveal={0.15} swing={0.9} wiggle={0.3} bush={false} wind={0.4} /></AbsoluteFill>
  <SVG>{[0, 1, 2].map((k) => <ellipse key={k} cx={1200} cy={520} rx={180 + k * 110} ry={(180 + k * 110) * 0.5} fill="none" stroke="#fde68a" strokeWidth={18 - k * 4} opacity={0.85 - k * 0.22} />)}</SVG>
  <Character id="jaggu" x={1580} y={1120} size={0.95} face="left" mood="surprised" earTilt={-14} look={[-1, -0.3]} />
  <Bush x={1620} y={1120} s={1.15} />
</>;

export default episode({
  id: "x14",
  timing,
  world: "story",
  wide: true,
  accent: "#f472b6",
  flags: {},
  thumb: { art: ThumbArt, title: "What goes BOOM?", sub: "Dare to peek?", side: "left", color: "#fde047",
    poster: { img: "thumbart/x14.png", sign: "Jaggu & the|Mystery *BOOM!*", hook: "What's hiding|in the|*WOODS?*", tag: "A Panchatantra|Tale" } },
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27, S28, S29,
    S30, S31, S32, S33, S34, S35, S36, S37, S38, S39, S40, S41, S42, S43, S44, S45, S46, S47, S48, S49, S50, S51, S52, S53, S54, S55, S56, S57, S58, S59,
    S60, S61, S62, S63, S64, S65, S66, S67, S68, S69, S70, S71, S72, S73, S74, S75, S76, S77],
});
