// x17: Bobo the Story Explorer, Episode 17: "Pip and the Strongest of All"  (16:9 long video, daily run 2027-01-01)
// PANCHATANTRA SERIES #12: The Mouse Maiden (Panchatantra Book 3: a sage looks for "the mightiest of all" for his little mouse
// daughter; the Sun says the Cloud is mightier, the Cloud says the Wind, the Wind says the Mountain, and the Mountain says the
// little mouse who digs holes in him is mightier still). Kid-safe retelling: no marriage and no magic; it is a search for
// "the strongest in the whole world". Pip can't lift Granny's big shovel on apple-tree planting day and wishes she were the
// strongest; Bobo turns it into an explorer adventure (Granny: "stay on the path, be home by sunset"). On the sunny hilltop
// Mister Sun says Miss Cloud can cover him; Cloud (who sneezes a sprinkle on Bobo's nose) says Mister Wind blows her away;
// Wind says he can never move Old Mountain; at the Big Blue Mountain, Old Mountain says tiny diggers dig right into him, and
// Rocky pops out of his burrow: bunnies have the strongest digging paws! At sunset Granny's ground is too hard, and Pip digs
// the perfect hole for the apple tree. Lesson: everyone is strong in their own special way, so be proud of being you.
// New speakers (drawn here as scene props, not Character species): Sun, Cloud, Wind, Old Mountain (voices in cast.json).
// Places and times (new vs. the last 2 days): Granny's garden on a spring MORNING and at pink SUNSET, the sunny hilltop
// (grey when the cloud comes, windy), the trail, the Big Blue Mountain in the golden AFTERNOON.
// Frame 1920x1080, feet on GY = 800, captions y 846-1046. Props for the Short (e33) are exported.
import React, { useContext } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import timing from "../timing/x17.json";
import { episode, useLine, Character, Icon, Sparkles, Hearts, Pop, Shake, ease, House, Tree } from "../kit";
import type { Mood, Pose } from "../kit";
import { LineContext } from "../kit/timing";
import { TitleSign } from "./x01";
import { Focus, SVG } from "./x11";
import { Thought } from "./x05";
import { Leaves } from "./x12";
import { T, Bang, mix } from "./x16";

const FULL: React.CSSProperties = { position: "absolute", inset: 0 };
export const W = 1920, H = 1080, GY = 800;
const rnd = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export type P = [number, number];
export type Who = Partial<{ x: number; y: number; size: number; mood: Mood; pose: Pose; look: P; face: "left" | "right"; holding: string; walk: boolean; jump: number; at: number; out: number; arms: [number, number]; talk: boolean; earTilt: number }>;

/* ============================== the cast ============================== */
export const Pip: React.FC<Who> = (p) => <Character id="pip" x={860} y={GY} size={0.56} {...p} />;
export const Bobo: React.FC<Who> = (p) => <Character id="bobo" x={420} y={GY} size={0.6} {...p} />;
export const Granny: React.FC<Who> = (p) => <Character id="granny" x={1300} y={GY} size={0.68} specs="eyes" {...p} />;
export const Rocky: React.FC<Who> = (p) => <Character id="rocky" x={760} y={GY} size={0.5} {...p} />;

/** Mouth opening (0..1) while `id` speaks this line, like the kit's characters. */
export const useMouth = (id: string) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const ctx = useContext(LineContext);
  if (!ctx || (ctx.line as { speaker?: string }).speaker !== id) return 0;
  const now = (ctx.from + f) / fps;
  for (const w of ctx.line.words) if (now >= w.s && now <= w.e) return 0.35 + 0.65 * Math.abs(Math.sin(((now - w.s) / Math.max(0.08, w.e - w.s)) * Math.PI * 1.6));
  return 0;
};
type FaceMood = "happy" | "surprised" | "sorry" | "sleepy" | "proud" | "blow";
/** A friendly face for the sky friends, drawn around (0, 0); s = size (1 ~ 100 px wide eyes-to-eyes). */
const Face: React.FC<{ s?: number; mood?: FaceMood; mouth?: number; look?: P; ink?: string; cheek?: string; seed?: number; eyes?: number }> = ({ s = 1, mood = "happy", mouth = 0, look = [0, 0], ink = "#1e293b", cheek = "#fb7185", seed = 0, eyes = 1 }) => {
  const f = useCurrentFrame(); const cyc = (f + seed * 13) % 190; const blink = cyc < 5 ? 1 - Math.abs(cyc - 2.5) / 2.5 : 0;
  const open = mood === "sleepy" ? 0 : eyes * (1 - blink);
  return <g transform={`scale(${s})`}>
    {[-1, 1].map((k) => <g key={k} transform={`translate(${k * 52} 0)`}>
      {open > 0.15 ? <g><ellipse cx={0} cy={0} rx={22} ry={27 * open} fill="white" stroke={ink} strokeWidth={5} /><circle cx={look[0] * 8} cy={look[1] * 8 + 2} r={13 * Math.min(1, open + 0.3)} fill={ink} /><circle cx={look[0] * 8 + 5} cy={look[1] * 8 - 3} r={4.5} fill="white" /></g>
        : <path d="M-20 2 Q0 16 20 2" stroke={ink} strokeWidth={6} fill="none" strokeLinecap="round" />}
      {mood === "sorry" && <path d={`M${-18 * k} -40 L${16 * k} -32`} stroke={ink} strokeWidth={6} strokeLinecap="round" transform={`scale(${k} 1)`} />}
      <ellipse cx={k * 18} cy={40} rx={22} ry={13} fill={cheek} opacity={0.5} />
    </g>)}
    {mood === "blow" ? <g><circle cx={0} cy={58} r={16 + mouth * 6} fill="#7f1d1d" stroke={ink} strokeWidth={5} /><circle cx={-62} cy={44} r={30} fill={cheek} opacity={0.35} /><circle cx={62} cy={44} r={30} fill={cheek} opacity={0.35} /></g>
      : mouth > 0.05 ? <ellipse cx={0} cy={56} rx={22 + mouth * 6} ry={8 + mouth * 20} fill="#7f1d1d" stroke={ink} strokeWidth={5} />
      : mood === "surprised" ? <ellipse cx={0} cy={58} rx={14} ry={18} fill="#7f1d1d" stroke={ink} strokeWidth={5} />
      : mood === "sorry" ? <path d="M-22 64 Q0 50 22 64" stroke={ink} strokeWidth={6} fill="none" strokeLinecap="round" />
      : mood === "sleepy" ? <path d="M-16 58 Q0 64 16 58" stroke={ink} strokeWidth={6} fill="none" strokeLinecap="round" />
      : <path d={mood === "proud" ? "M-30 48 Q0 80 30 48" : "M-26 48 Q0 74 26 48"} stroke={ink} strokeWidth={6} fill={mood === "proud" ? "#7f1d1d" : "none"} strokeLinecap="round" strokeLinejoin="round" />}
  </g>;
};

/** Mister Sun: (x, y) = centre, r = radius. dim 0..1 = hidden behind the cloud (greyer); squint = warm happy eyes. */
export const Sun: React.FC<{ x: number; y: number; r?: number; mood?: FaceMood; look?: P; dim?: number; glow?: number }> = ({ x, y, r = 150, mood = "happy", look = [0, 0.2], dim = 0, glow = 1 }) => {
  const f = useCurrentFrame(); const m = useMouth("sun"); const rot = f * 0.35; const k = r / 150;
  return <>
    <div style={{ position: "absolute", left: x - r * 2.4, top: y - r * 2.4, width: r * 4.8, height: r * 4.8, borderRadius: "50%", background: "radial-gradient(circle, rgba(254,240,138,0.75) 0%, rgba(254,240,138,0.25) 40%, rgba(254,240,138,0) 68%)", opacity: glow * (1 - dim * 0.8) }} />
    <SVG><g transform={`translate(${x} ${y + Math.sin(f / 25) * 4})`} opacity={1 - dim * 0.35}>
      <g transform={`rotate(${rot})`}>{Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d={`M${-22 * k} ${-r - 18 * k} L0 ${-r - (i % 2 ? 62 : 86) * k} L${22 * k} ${-r - 18 * k} Z`} fill="#fbbf24" stroke="#d97706" strokeWidth={5 * k} strokeLinejoin="round" />)}</g>
      <circle r={r} fill="#fde047" stroke="#f59e0b" strokeWidth={8 * k} />
      <circle r={r * 0.82} cx={-r * 0.12} cy={-r * 0.12} fill="#fef08a" opacity={0.8} />
      <g transform={`translate(0 ${-r * 0.12})`}><Face s={k * 1.05} mood={m > 0 && mood !== "surprised" ? "happy" : mood} mouth={m} look={look} ink="#7c2d12" cheek="#fb923c" seed={3} /></g>
      {dim > 0 && <circle r={r + 4} fill="#94a3b8" opacity={dim * 0.45} />}
    </g></SVG>
  </>;
};

/** Miss Cloud: (x, y) = centre of the fluffy body, s = scale (1 ~ 520 px wide). rain 0..1 = a little sprinkle below. */
export const CloudC: React.FC<{ x: number; y: number; s?: number; mood?: FaceMood; look?: P; puff?: number; rain?: number; grey?: number; tilt?: number; sneeze?: number }> = ({ x, y, s = 1, mood = "happy", look = [0, 0.2], puff = 0, rain = 0, grey = 0, tilt = 0, sneeze }) => {
  const f = useCurrentFrame(); const m = useMouth("cloud"); const sc = s * (1 + puff * 0.18 + Math.sin(f / 18) * 0.015);
  const sn = sneeze !== undefined && f >= sneeze && f < sneeze + 22 ? Math.sin(((f - sneeze) / 22) * Math.PI) : 0;
  const body = grey > 0 ? `rgb(${Math.round(248 - grey * 60)},${Math.round(250 - grey * 56)},${Math.round(252 - grey * 44)})` : "#f8fafc";
  return <SVG><g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${sc * (1 + sn * 0.08)} ${sc * (1 - sn * 0.06)})`}>
    {rain > 0 && Array.from({ length: 12 }, (_, i) => { const t = ((f / 26 + rnd(i) ) % 1); return <path key={i} transform={`translate(${-190 + i * 34 + Math.sin(i) * 8} ${120 + t * 300})`} d="M0 -14 Q9 0 0 8 Q-9 0 0 -14 Z" fill="#60a5fa" stroke="#1d4ed8" strokeWidth={2} opacity={rain * (1 - t)} />; })}
    <ellipse cx={0} cy={118} rx={230} ry={18} fill="rgba(71,85,105,0.18)" />
    <path d="M-250 100 Q-300 100 -292 48 Q-284 -8 -214 0 Q-222 -96 -124 -98 Q-84 -176 8 -150 Q76 -206 150 -128 Q252 -140 250 -40 Q318 -18 294 52 Q284 104 226 104 Z" fill={body} stroke="#94a3b8" strokeWidth={8} strokeLinejoin="round" />
    <path d="M-170 -40 Q-150 -90 -96 -86 M-20 -118 Q20 -150 74 -124" stroke="white" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.9} />
    <g transform="translate(0 4)"><Face s={1.05} mood={sn > 0.2 ? "surprised" : m > 0 && mood !== "sorry" ? "happy" : mood} mouth={sn > 0.2 ? 0 : m} look={look} ink="#334155" cheek="#f9a8d4" seed={7} eyes={sn > 0.2 ? 0 : 1} /></g>
  </g></SVG>;
};

/** Mister Wind: a round breezy face with swirly air trailing behind (to the left). (x, y) = face centre. blow 0..1 = gust lines. */
export const WindC: React.FC<{ x: number; y: number; s?: number; mood?: FaceMood; look?: P; blow?: number; dir?: 1 | -1 }> = ({ x, y, s = 1, mood = "happy", look = [0.4, 0.2], blow = 0, dir = 1 }) => {
  const f = useCurrentFrame(); const m = useMouth("wind");
  return <SVG><g transform={`translate(${x} ${y + Math.sin(f / 10) * 10}) scale(${s * dir} ${s})`}>
    {[0, 1, 2].map((i) => <path key={i} d={`M-40 ${-40 + i * 40} C-140 ${-90 + i * 40 + Math.sin(f / 8 + i) * 16} -240 ${-10 + i * 40} -330 ${-60 + i * 40 + Math.sin(f / 9 + i) * 20} c-50 -26 -40 -80 6 -70`} stroke="#e0f2fe" strokeWidth={30 - i * 6} fill="none" strokeLinecap="round" opacity={0.95} />)}
    {[0, 1, 2].map((i) => <path key={i} d={`M-40 ${-40 + i * 40} C-140 ${-90 + i * 40 + Math.sin(f / 8 + i) * 16} -240 ${-10 + i * 40} -330 ${-60 + i * 40 + Math.sin(f / 9 + i) * 20} c-50 -26 -40 -80 6 -70`} stroke="#7dd3fc" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.9} />)}
    <circle r={120} fill="#e0f2fe" stroke="#38bdf8" strokeWidth={8} />
    <path d="M-96 -70 Q-60 -150 10 -120 Q60 -170 104 -96 Q70 -110 40 -84 Q0 -120 -40 -84 Q-70 -100 -96 -70 Z" fill="#bae6fd" stroke="#38bdf8" strokeWidth={6} strokeLinejoin="round" />
    <Face s={0.95} mood={m > 0 && mood !== "blow" ? "happy" : mood} mouth={m} look={look} ink="#0c4a6e" cheek="#7dd3fc" seed={11} />
    {blow > 0 && [0, 1, 2, 3].map((i) => { const L = 160 + ((f * 14 + i * 53) % 120); return <path key={i} d={`M${150} ${-50 + i * 34} h${L}`} stroke="#e0f2fe" strokeWidth={10} strokeLinecap="round" opacity={blow * 0.9} />; })}
  </g></SVG>;
};

/** Old Mountain (the Big Blue Mountain). (x, y) = middle of his base, s = scale (1 = 1640 px wide, 780 px tall).
 *  awake 0..1 opens his eyes; glow 0..1 = golden afternoon light; doors = the bunny burrows along his feet. */
export const BURROWS: [number, number][] = [[-470, -34], [-250, -26], [250, -26], [480, -34]];
export const Mountain: React.FC<{ x: number; y: number; s?: number; awake?: number; mood?: FaceMood; look?: P; glow?: number; doors?: number; hi?: number; face?: boolean; puffs?: number }> = ({ x, y, s = 1, awake = 1, mood = "happy", look = [0, 0.3], glow = 0, doors = 1, hi = 0, face = true, puffs }) => {
  const f = useCurrentFrame(); const m = useMouth("mountain");
  const body = glow > 0 ? "#6a8ad6" : "#6d8fc7";
  return <SVG><g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-820 0 Q-640 -260 -420 -470 Q-220 -700 -60 -770 Q0 -790 60 -770 Q240 -690 430 -460 Q650 -240 820 0 Z" fill={body} stroke="#3b4f86" strokeWidth={10} strokeLinejoin="round" />
    <path d="M-420 -470 Q-220 -700 -60 -770 Q0 -790 60 -770 Q240 -690 430 -460 Q300 -420 200 -480 Q110 -400 0 -470 Q-110 -400 -210 -480 Q-310 -410 -420 -470 Z" fill="#eef2ff" stroke="#a5b4fc" strokeWidth={6} strokeLinejoin="round" />
    <path d="M-560 -200 Q-440 -330 -300 -380 M380 -330 Q520 -250 600 -150" stroke="#8aa6dc" strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.8} />
    {glow > 0 && <path d="M-820 0 Q-640 -260 -420 -470 Q-220 -700 -60 -770 Q0 -790 60 -770 Q240 -690 430 -460 Q650 -240 820 0 Z" fill="#fde68a" opacity={glow * 0.12} />}
    {[[-700, -20, 80], [-620, -10, 60], [660, -14, 76], [720, -8, 56], [-100, -8, 50], [120, -10, 54]].map(([tx, ty, r], i) => <g key={i}><circle cx={tx} cy={ty - r * 0.5} r={r} fill="#3f8f4a" stroke="#1f5e2c" strokeWidth={5} /></g>)}
    {doors > 0 && BURROWS.map(([bx, by], i) => <g key={i} opacity={doors}>
      {hi > 0 && <circle cx={bx} cy={by - 30} r={74 + Math.sin(f / 5 + i) * 6} fill="none" stroke="#fde047" strokeWidth={8} opacity={hi} />}
      <path d={`M${bx - 48} ${by} V${by - 34} A48 48 0 0 1 ${bx + 48} ${by - 34} V${by} Z`} fill="#3b2414" stroke="#2a1a0e" strokeWidth={6} />
      <path d={`M${bx - 62} ${by + 4} Q${bx} ${by - 14} ${bx + 62} ${by + 4}`} stroke="#8b5a2b" strokeWidth={16} strokeLinecap="round" fill="none" />
      {puffs !== undefined && f >= puffs + i * 9 && (() => { const t = ((f - puffs - i * 9) % 40) / 40; return <g opacity={1 - t}>{[0, 1, 2].map((k) => <circle key={k} cx={bx + (k - 1) * 30 * (1 + t)} cy={by - 20 - t * 80 - k * 6} r={16 + t * 14} fill="#a47148" stroke="#6b4423" strokeWidth={3} />)}</g>; })()}
    </g>)}
    {face && <g transform="translate(0 -330)">
      {[-1, 1].map((k) => <path key={k} d={`M${k * 24} -96 Q${k * 66} -128 ${k * 118} -84 Q${k * 66} -108 ${k * 24} -82 Z`} fill="#4d9a57" stroke="#1f5e2c" strokeWidth={5} strokeLinejoin="round" transform={`translate(${k * 10} ${-6 + (mood === "surprised" ? -10 : 0)})`} />)}
      <Face s={1.5} mood={awake < 0.3 ? "sleepy" : m > 0 ? "happy" : mood} mouth={m} look={look} ink="#1e2a52" cheek="#f9a8d4" seed={5} eyes={awake} />
    </g>}
  </g></SVG>;
};

/* ============================== props ============================== */
/** Granny's big garden shovel; (x, y) = bottom of the blade, lean deg. */
export const Shovel: React.FC<{ x: number; y: number; s?: number; lean?: number; jig?: number }> = ({ x, y, s = 1, lean = 0, jig = 0 }) => { const f = useCurrentFrame(); return <SVG><g transform={`translate(${x + Math.sin(f * 2.3) * jig * 3} ${y}) scale(${s}) rotate(${lean})`}>
  <rect x={-9} y={-560} width={18} height={420} rx={8} fill="#b45309" stroke="#78350f" strokeWidth={5} />
  <path d="M-46 -600 H46 V-570 H-46 Z" fill="#92400e" stroke="#78350f" strokeWidth={5} rx={8} />
  <path d="M-70 -150 H70 Q74 -40 0 0 Q-74 -40 -70 -150 Z" fill="#94a3b8" stroke="#475569" strokeWidth={6} strokeLinejoin="round" />
  <path d="M-40 -130 Q-38 -70 -8 -40" stroke="white" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.7} />
</g></SVG>; };
/** Watering can; (x, y) = bottom centre; slosh = little drops jumping out (or pour when pour > 0). */
export const Can: React.FC<{ x: number; y: number; s?: number; slosh?: number; pour?: number; rot?: number }> = ({ x, y, s = 1, slosh = 0, pour = 0, rot = 0 }) => { const f = useCurrentFrame(); return <SVG><g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot + pour * 38})`}>
  <path d="M70 -100 L170 -180 L182 -168 L92 -70 Z" fill="#22c55e" stroke="#166534" strokeWidth={5} strokeLinejoin="round" />
  <ellipse cx={176} cy={-176} rx={20} ry={12} fill="#16a34a" stroke="#166534" strokeWidth={4} transform="rotate(-40 176 -176)" />
  <path d="M-80 0 L-70 -150 H80 L90 0 Z" fill="#4ade80" stroke="#166534" strokeWidth={6} strokeLinejoin="round" />
  <path d="M-40 -150 Q0 -230 40 -150" stroke="#166534" strokeWidth={14} fill="none" strokeLinecap="round" />
  <ellipse cx={0} cy={-150} rx={76} ry={14} fill="#3b82f6" stroke="#166534" strokeWidth={5} />
  {slosh > 0 && [0, 1, 2].map((i) => { const t = ((f / 14 + i / 3) % 1); return <circle key={i} cx={-30 + i * 30} cy={-160 - Math.sin(t * Math.PI) * 60} r={10} fill="#60a5fa" opacity={slosh * (1 - t * 0.5)} />; })}
  {pour > 0 && Array.from({ length: 8 }, (_, i) => { const t = ((f / 16 + i / 8) % 1); return <circle key={i} cx={190 + t * 40} cy={-176 + t * 220} r={8} fill="#60a5fa" opacity={pour} />; })}
</g></SVG>; };
/** Basket of garden rocks; (x, y) = bottom centre. */
export const Basket: React.FC<{ x: number; y: number; s?: number; lift?: number }> = ({ x, y, s = 1, lift = 0 }) => { const f = useCurrentFrame(); return <SVG><g transform={`translate(${x + Math.sin(f * 2.1) * lift * 3} ${y - lift * 10}) scale(${s})`}>
  {[[-50, -150, 44], [10, -168, 50], [60, -146, 40], [-10, -130, 42]].map(([rx, ry, r], i) => <ellipse key={i} cx={rx} cy={ry} rx={r} ry={r * 0.8} fill={["#9ca3af", "#a8a29e", "#78716c", "#d6d3d1"][i]} stroke="#57534e" strokeWidth={5} />)}
  <path d="M-110 -120 H110 L90 0 H-90 Z" fill="#d97706" stroke="#78350f" strokeWidth={6} strokeLinejoin="round" />
  {[-80, -40, 0, 40, 80].map((bx) => <path key={bx} d={`M${bx} -118 L${bx * 0.82} -2`} stroke="#92400e" strokeWidth={5} />)}
  <path d="M-104 -80 H104 M-98 -40 H98" stroke="#92400e" strokeWidth={5} />
</g></SVG>; };
/** The little apple tree: in its pot (planted = false) or in the ground (planted = true). (x, y) = ground point. grow 0..1 = extra leaves. */
export const AppleTree: React.FC<{ x: number; y: number; s?: number; planted?: boolean; happy?: number }> = ({ x, y, s = 1, planted, happy = 0 }) => { const f = useCurrentFrame(); const sw = Math.sin(f / 24) * 3; return <SVG><g transform={`translate(${x} ${y}) scale(${s})`}>
  {!planted && <g><path d="M-70 -120 H70 L54 0 H-54 Z" fill="#c2410c" stroke="#7c2d12" strokeWidth={6} strokeLinejoin="round" /><rect x={-80} y={-138} width={160} height={28} rx={10} fill="#ea580c" stroke="#7c2d12" strokeWidth={6} /></g>}
  {planted && <ellipse cx={0} cy={2} rx={110} ry={20} fill="#6b4423" stroke="#3f2713" strokeWidth={5} />}
  <g transform={`translate(0 ${planted ? 0 : -130}) rotate(${sw} 0 0)`}>
    <path d="M-8 0 Q-4 -100 -6 -200 H8 Q6 -100 10 0 Z" fill="#92400e" stroke="#5b2a0b" strokeWidth={4} />
    <path d="M0 -150 Q40 -170 60 -200" stroke="#92400e" strokeWidth={8} fill="none" strokeLinecap="round" />
    {[[0, -260, 80], [-60, -220, 56], [62, -214, 58], [-20, -300, 50], [36, -290, 50]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? "#22c55e" : "#4ade80"} stroke="#166534" strokeWidth={5} />)}
    {[[-40, -240], [30, -270], [60, -220], [-10, -210]].map(([ax, ay], i) => <circle key={i} cx={ax} cy={ay} r={11 + happy * 3} fill="#ef4444" stroke="#991b1b" strokeWidth={3} />)}
    {[[-70, -290], [80, -260], [-6, -330]].map(([bx, by], i) => <g key={i} transform={`translate(${bx} ${by})`}>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 7} cy={Math.sin((a * Math.PI) / 180) * 7} r={6} fill="#fce7f3" />)}<circle r={4} fill="#facc15" /></g>)}
  </g>
</g></SVG>; };
/** The planting hole; d 0..1 = how deep it is (a dirt pile grows beside it). */
export const Hole: React.FC<{ x: number; y: number; d?: number; s?: number; hard?: boolean }> = ({ x, y, d = 0, s = 1, hard }) => <SVG><g transform={`translate(${x} ${y}) scale(${s})`}>
  {hard && d <= 0 && <g>{[[-50, 0], [10, 6], [60, -4]].map(([cx, cy], i) => <path key={i} d={`M${cx - 30} ${cy} l20 -8 l14 10 l22 -6`} stroke="#78716c" strokeWidth={5} fill="none" strokeLinecap="round" />)}</g>}
  {d > 0 && <g>
    <path d={`M${170} 10 Q${210} ${-60 * d} ${260} ${-70 * d} Q${320} ${-60 * d} ${340} 10 Z`} fill="#8b5a2b" stroke="#5b3a1e" strokeWidth={5} />
    <ellipse cx={0} cy={0} rx={50 + 70 * d} ry={12 + 16 * d} fill="#3b2414" stroke="#6b4423" strokeWidth={6} />
    <ellipse cx={0} cy={-4 * d} rx={(50 + 70 * d) * 0.7} ry={(12 + 16 * d) * 0.5} fill="#1f130a" opacity={0.6} />
  </g>}
</g></SVG>;
/** Flying clods of dirt from (x, y) while active. */
export const Dirt: React.FC<{ x: number; y: number; on?: boolean; n?: number; spread?: number; dir?: number }> = ({ x, y, on = true, n = 10, spread = 1, dir = 1 }) => { const f = useCurrentFrame(); if (!on) return null; return <SVG>{Array.from({ length: n }, (_, i) => { const t = ((f / 22 + rnd(i) ) % 1); const vx = (rnd(i + 5) * 2 - 0.4) * 320 * spread * dir, vy = -(260 + rnd(i + 9) * 260) * spread; const px = x + vx * t, py = y + vy * t + 700 * t * t * spread; return <circle key={i} cx={px} cy={py} r={9 + rnd(i + 2) * 10} fill={i % 3 ? "#8b5a2b" : "#6b4423"} stroke="#3f2713" strokeWidth={2} opacity={1 - t * 0.4} />; })}</SVG>; };
/** A windmill far away (blades spin with the wind). */
export const Windmill: React.FC<{ x: number; y: number; s?: number; spin?: number }> = ({ x, y, s = 1, spin = 1 }) => { const f = useCurrentFrame(); return <SVG><g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-40 0 L-24 -220 H24 L40 0 Z" fill="#fef3c7" stroke="#92400e" strokeWidth={5} />
  <path d="M-34 -220 L0 -262 L34 -220 Z" fill="#dc2626" stroke="#7f1d1d" strokeWidth={5} strokeLinejoin="round" />
  <rect x={-12} y={-60} width={24} height={60} rx={10} fill="#92400e" />
  <g transform={`translate(0 -214) rotate(${f * 4 * spin})`}>{[0, 90, 180, 270].map((a) => <g key={a} transform={`rotate(${a})`}><rect x={-10} y={-150} width={20} height={150} fill="#b45309" /><rect x={10} y={-150} width={40} height={110} fill="#fff7ed" stroke="#92400e" strokeWidth={4} /></g>)}<circle r={14} fill="#78350f" /></g>
</g></SVG>; };
/** A little flower that pops up (grows with g 0..1). */
const Sprout: React.FC<{ x: number; y: number; g: number; c: string; s?: number }> = ({ x, y, g, c, s = 1 }) => g <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${s * g})`}>
  <path d="M0 0 V-60" stroke="#15803d" strokeWidth={7} /><path d="M0 -26 Q-24 -40 -30 -22 Q-16 -14 0 -26 Z" fill="#22c55e" />
  {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 14} cy={-70 + Math.sin((a * Math.PI) / 180) * 14} r={12} fill={c} stroke={c === "#ffffff" ? "#cbd5e1" : "none"} strokeWidth={2} />)}<circle cx={0} cy={-70} r={9} fill="#f59e0b" />
</g>;
/** Drops of rain falling on a point (Bobo's nose). */
const Drops: React.FC<{ x: number; y: number; at: number; n?: number }> = ({ x, y, at, n = 5 }) => { const f = useCurrentFrame(); if (f < at) return null; return <SVG>{Array.from({ length: n }, (_, i) => { const t = ((f - at) / 24 + i / n) % 1; return <path key={i} transform={`translate(${x + (i - n / 2) * 34} ${y - 260 + t * 260})`} d="M0 -16 Q10 0 0 9 Q-10 0 0 -16 Z" fill="#60a5fa" stroke="#1d4ed8" strokeWidth={2} opacity={1 - t * 0.3} />; })}</SVG>; };

/* ============================== skies and places ============================== */
export type Tm = "morn" | "grey" | "gold" | "dusk";
export const SKY: Record<Tm, string> = {
  morn: "linear-gradient(180deg, #38bdf8 0%, #7dd3fc 45%, #e0f2fe 80%, #fef9c3 100%)",
  grey: "linear-gradient(180deg, #94a3b8 0%, #b6c2d1 50%, #dbe3ec 100%)",
  gold: "linear-gradient(180deg, #60a5fa 0%, #93c5fd 35%, #fde68a 75%, #fdba74 100%)",
  dusk: "linear-gradient(180deg, #6d28d9 0%, #db2777 38%, #fb923c 68%, #fde047 100%)",
};
export const GRASS: Record<Tm, [string, string, string]> = { morn: ["#86d36f", "#5fba52", "#3f9a3f"], grey: ["#8fb58a", "#72a06f", "#588a57"], gold: ["#a8cf5e", "#86b84a", "#67993a"], dusk: ["#8a9a52", "#6e8446", "#556b3a"] };
export const SkyBg: React.FC<{ t: Tm; grey?: number }> = ({ t, grey = 0 }) => <>
  <div style={{ ...FULL, background: SKY[t] }} />
  {grey > 0 && <div style={{ ...FULL, background: SKY.grey, opacity: grey }} />}
</>;
const Puffs: React.FC<{ t: Tm; drift?: number; y0?: number }> = ({ t, drift = 0.15, y0 = 90 }) => { const f = useCurrentFrame(); const c = t === "dusk" ? "#fbcfe8" : t === "gold" ? "#fff7ed" : "white"; return <SVG>{[[200, y0, 1], [760, y0 + 60, 0.7], [1700, y0 + 20, 0.9]].map(([px, py, s], i) => { const xx = ((px + f * drift * (i + 1)) % 2200) - 140; return <g key={i} transform={`translate(${xx} ${py}) scale(${s})`} opacity={0.85}><ellipse cx={0} cy={0} rx={110} ry={40} fill={c} /><circle cx={-40} cy={-20} r={44} fill={c} /><circle cx={30} cy={-30} r={52} fill={c} /></g>; })}</SVG>; };
/** Rolling hills with the Big Blue Mountain far away on the horizon (mx = where it stands, 0 = hidden). */
const FarHills: React.FC<{ t: Tm; mx?: number; ms?: number; grey?: number }> = ({ t, mx = 260, ms = 0.24, grey = 0 }) => { const [a, b] = GRASS[t]; return <>
  {mx ? <Mountain x={mx} y={GY - 150} s={ms} face={false} doors={0} glow={t === "gold" ? 1 : 0} /> : null}
  <svg width={W} height={H} style={FULL}>
    <path d={`M-50 ${GY - 120} Q300 ${GY - 230} 700 ${GY - 150} Q1100 ${GY - 250} 1500 ${GY - 160} Q1760 ${GY - 210} 1970 ${GY - 150} V1080 H-50 Z`} fill={a} opacity={0.75} />
    <path d={`M-50 ${GY - 60} Q500 ${GY - 130} 1000 ${GY - 70} Q1500 ${GY - 120} 1970 ${GY - 60} V1080 H-50 Z`} fill={b} />
    <rect x={-50} y={GY - 10} width={2020} height={400} fill={GRASS[t][2]} />
    <path d={`M-50 ${GY - 10} Q960 ${GY - 40} 1970 ${GY - 10}`} fill={GRASS[t][2]} />
    {grey > 0 && <rect x={0} y={0} width={W} height={H} fill="#64748b" opacity={grey * 0.18} />}
  </svg>
</>; };

/* ---------- Granny's garden (morning / sunset) ---------- */
export const SPOT: P = [980, GY + 24];
export const Garden: React.FC<{ t?: "morn" | "dusk"; tree?: "pot" | "ground" | false; treeX?: number; hole?: number; hard?: boolean; shovel?: boolean; basket?: boolean; can?: boolean; sun?: boolean; children?: React.ReactNode; front?: React.ReactNode }> = ({ t = "morn", tree = "pot", treeX = 1120, hole = 0, hard, shovel = true, basket = true, can = true, sun = true, children, front }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill>
    <SkyBg t={t} />
    {sun && (t === "morn" ? <Sun x={1620} y={170} r={80} /> : <div style={{ position: "absolute", left: 1500, top: 470, width: 260, height: 260, borderRadius: "50%", background: "radial-gradient(circle, #fde047 0%, #fb923c 55%, rgba(251,146,60,0) 72%)" }} />)}
    <Puffs t={t} />
    <FarHills t={t} mx={300} ms={0.26} />
    <House x={1600} y={GY + 6} scale={1.15} color={t === "dusk" ? "#fcd9a5" : "#fde68a"} roof="#e11d48" light={t === "dusk"} />
    <Tree x={190} y={GY + 10} scale={1.15} kind="apple" />
    <svg width={W} height={H} style={FULL}>
      {[300, 380, 460, 540, 620].map((fx) => <g key={fx}><rect x={fx - 10} y={GY - 120} width={20} height={130} rx={6} fill="#fef3c7" stroke="#b45309" strokeWidth={4} /><path d={`M${fx - 10} ${GY - 120} L${fx} ${GY - 136} L${fx + 10} ${GY - 120}`} fill="#fef3c7" stroke="#b45309" strokeWidth={4} /></g>)}
      <rect x={290} y={GY - 96} width={340} height={14} fill="#fde68a" stroke="#b45309" strokeWidth={3} /><rect x={290} y={GY - 50} width={340} height={14} fill="#fde68a" stroke="#b45309" strokeWidth={3} />
      {Array.from({ length: 9 }, (_, i) => <Sprout key={i} x={1340 + i * 64 - (i % 2) * 20} y={GY + 30 + (i % 2) * 24} g={1} c={["#f472b6", "#facc15", "#a78bfa", "#ffffff"][i % 4]} s={0.9} />)}
      <path d={`M1430 ${GY + 60} Q1520 ${GY + 30} 1600 ${GY - 4}`} stroke="#e7c9a0" strokeWidth={40} fill="none" strokeLinecap="round" opacity={0.8} />
    </svg>
    {t === "dusk" && <div style={{ ...FULL, background: "linear-gradient(180deg, rgba(236,72,153,0.08), rgba(251,146,60,0.12))" }} />}
    <Hole x={SPOT[0]} y={SPOT[1]} d={hole} hard={hard} />
    {shovel && <Shovel x={700} y={GY + 20} s={0.9} lean={-8} />}
    {basket && <Basket x={1500} y={GY + 40} s={0.7} />}
    {can && <Can x={560} y={GY + 30} s={0.75} />}
    {tree && <AppleTree x={tree === "ground" ? SPOT[0] : treeX} y={tree === "ground" ? SPOT[1] : GY + 30} s={0.9} planted={tree === "ground"} />}
    {children}
    {front}
    {f < 0 && null}
  </AbsoluteFill>;
};

/* ---------- the sunny hilltop ---------- */
export const CREST = GY;
export const Hilltop: React.FC<{ t?: Tm; grey?: number; wind?: number; sun?: React.ComponentProps<typeof Sun> | false; children?: React.ReactNode; sky?: React.ReactNode; front?: React.ReactNode; mill?: number }> = ({ t = "morn", grey = 0, wind = 0, sun = { x: 1400, y: 250 }, children, sky, front, mill = 0 }) => {
  const [a, b, c] = GRASS[t];
  return <AbsoluteFill>
    <SkyBg t={t} grey={grey} />
    {sun && <Sun {...sun} dim={Math.max(sun.dim ?? 0, grey)} />}
    <Puffs t={t} y0={120} />
    {sky}
    <svg width={W} height={H} style={FULL}>
      <path d={`M-50 ${GY - 40} Q250 ${GY - 120} 520 ${GY - 60} Q820 ${GY - 140} 1120 ${GY - 70} Q1500 ${GY - 150} 1970 ${GY - 60} V1080 H-50 Z`} fill={a} opacity={0.6} />
      {[[160, GY - 70], [330, GY - 86], [1250, GY - 96], [1660, GY - 100], [1820, GY - 84]].map(([tx, ty], i) => <g key={i}><rect x={tx - 4} y={ty - 24} width={8} height={24} fill="#166534" /><circle cx={tx} cy={ty - 36} r={20} fill="#16a34a" /></g>)}
      {mill > 0 && null}
      <path d={`M-50 1080 V${GY + 70} Q420 ${GY - 30} 960 ${GY - 18} Q1500 ${GY - 30} 1970 ${GY + 70} V1080 Z`} fill={b} stroke={c} strokeWidth={6} />
      <path d={`M-50 1080 V${GY + 130} Q960 ${GY + 40} 1970 ${GY + 130} V1080 Z`} fill={c} opacity={0.5} />
      {[[540, GY + 14], [760, GY + 2], [1200, GY + 4], [1380, GY + 16]].map(([gx, gy], i) => <path key={i} d={`M${gx - 16} ${gy} q6 -26 12 -34 q2 20 6 34 q8 -22 18 -28 q-2 18 -4 28`} fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" />)}
      {grey > 0 && <rect x={0} y={0} width={W} height={H} fill="#64748b" opacity={grey * 0.16} />}
    </svg>
    {mill > 0 && <Windmill x={1620} y={GY - 88} s={0.6} spin={mill} />}
    {children}
    {wind > 0 && <div style={{ ...FULL, opacity: wind }}><Leaves n={14} y0={120} y1={760} /><Gusts /></div>}
    {front}
  </AbsoluteFill>;
};
const Gusts: React.FC<{ y0?: number }> = ({ y0 = 200 }) => { const f = useCurrentFrame(); return <SVG>{Array.from({ length: 7 }, (_, i) => { const xx = ((f * 26 + i * 380) % 2500) - 300, yy = y0 + i * 80; return <path key={i} d={`M${xx} ${yy} q90 -28 180 0 q70 20 140 -12 q30 -14 10 -34`} stroke="white" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.75} />; })}</SVG>; };

/* ---------- the trail (walking) ---------- */
export const Trail: React.FC<{ t?: Tm; scroll?: number; mx?: number; ms?: number; children?: React.ReactNode }> = ({ t = "morn", scroll = 0, mx = 0, ms = 0.3, children }) => {
  const [a, b, c] = GRASS[t];
  return <AbsoluteFill>
    <SkyBg t={t} />
    {t === "dusk" && <div style={{ position: "absolute", left: 1400, top: 430, width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, #fde047 0%, #fb923c 55%, rgba(251,146,60,0) 72%)" }} />}
    {t === "morn" && <Sun x={1650} y={170} r={80} />}
    {t === "gold" && <Sun x={1700} y={200} r={70} glow={0.8} />}
    <Puffs t={t} />
    {mx ? <Mountain x={mx} y={GY - 100} s={ms} face={ms > 0.36} awake={0.1} doors={0} glow={t === "gold" ? 1 : 0} /> : null}
    <svg width={W} height={H} style={FULL}>
      <path d={`M-50 ${GY - 90} Q400 ${GY - 180} 900 ${GY - 110} Q1400 ${GY - 190} 1970 ${GY - 100} V1080 H-50 Z`} fill={a} opacity={0.8} />
      <g transform={`translate(${-(scroll * 0.35) % 700} 0)`}>{Array.from({ length: 5 }, (_, i) => <g key={i}><rect x={i * 700 + 120 - 6} y={GY - 150} width={12} height={40} fill="#166534" /><circle cx={i * 700 + 120} cy={GY - 166} r={34} fill="#22c55e" stroke="#166534" strokeWidth={4} /></g>)}</g>
      <rect x={-50} y={GY - 40} width={2020} height={500} fill={b} />
      <path d={`M-50 ${GY + 10} Q960 ${GY - 20} 1970 ${GY + 10} L1970 ${GY + 60} Q960 ${GY + 30} -50 ${GY + 60} Z`} fill="#e7c9a0" stroke="#c9a57a" strokeWidth={4} />
      <g transform={`translate(${-(scroll % 480)} 0)`}>{Array.from({ length: 6 }, (_, i) => <g key={i}><Sprout x={i * 480 + 200} y={GY - 20} g={1} c={["#f472b6", "#facc15", "#a78bfa"][i % 3]} s={0.7} /><path d={`M${i * 480 + 380} ${GY + 90} q8 -30 14 -40 q4 24 8 40 q10 -26 22 -32`} fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" /></g>)}</g>
    </svg>
    {children}
  </AbsoluteFill>;
};

/* ---------- at the foot of the Big Blue Mountain (golden afternoon) ---------- */
export const MX = 820;
export const Foot: React.FC<{ mt?: Partial<React.ComponentProps<typeof Mountain>>; wind?: number; children?: React.ReactNode; front?: React.ReactNode; t?: Tm }> = ({ mt = {}, wind = 0, children, front, t = "gold" }) => {
  const [, b, c] = GRASS[t];
  return <AbsoluteFill>
    <SkyBg t={t} />
    <Sun x={1760} y={170} r={70} glow={0.7} />
    <Puffs t={t} y0={80} />
    <Mountain x={MX} y={GY - 10} s={1} glow={t === "gold" ? 1 : 0} {...mt} />
    <svg width={W} height={H} style={FULL}>
      <rect x={-50} y={GY - 14} width={2020} height={400} fill={b} />
      <path d={`M-50 ${GY - 14} Q960 ${GY - 34} 1970 ${GY - 14}`} fill={b} stroke={c} strokeWidth={5} />
      <path d={`M1100 1080 Q1300 ${GY + 60} 1970 ${GY + 10}`} stroke="#e7c9a0" strokeWidth={60} fill="none" opacity={0.85} />
    </svg>
    {children}
    {wind > 0 && <div style={{ ...FULL, opacity: wind }}><Leaves n={12} y0={120} y1={700} /><Gusts /></div>}
    {front}
  </AbsoluteFill>;
};
const bx = (i: number): P => [MX + BURROWS[i][0], GY - 10 + BURROWS[i][1]];

/* ============================== shot helpers ============================== */
export type Zm = [number, number, number, number] | false;
export const Z: React.FC<{ z: Zm; children: React.ReactNode }> = ({ z, children }) => z ? <Focus x={z[0]} y={z[1]} to={z[2]} tx={z[0]} ty={z[3]}>{children}</Focus> : <>{children}</>;
/** The big moment (hook + ending question): tiny Pip at the foot of huge Old Mountain, looking up; Bobo beside her. */
export const Tiny: React.FC<{ p?: number; bobo?: Who | false; pip?: Who; mt?: Partial<React.ComponentProps<typeof Mountain>> }> = ({ p = 0, bobo = {}, pip = {}, mt = {} }) => <Foot mt={{ awake: 1, look: [0.6, 0.6], mood: "happy", ...mt }}>
  <Pip x={1380} size={0.5 + 0.05 * p} mood="thinking" look={[-0.7, -0.9]} face="left" {...pip} />
  {bobo && <Bobo x={1640} size={0.58} mood="happy" pose="point" face="left" look={[-0.8, -0.6]} {...bobo} />}
</Foot>;

/* ============================== scenes ============================== */
// 0  Bobo: "Little explorers, have you ever felt too small to be strong?"
const S0 = () => { const { at, sec, frame, dur } = useLine(); return <>
  <Focus x={1200} y={500} to={1.12 - 0.12 * ease(frame, 0, dur)} tx={1100} ty={520}><Tiny p={ease(frame, 0, dur)} /></Focus>
  <Pop at={sec(0.05)}><T x={1480} y={130} size={80} bg="#2563eb" rotate={-2}>Little explorers...</T></Pop>
  <Pop at={at("small")}><T x={1500} y={300} size={104} color="#fde047" stroke rotate={2}>Too small</T></Pop>
  <Pop at={at("strong")}><T x={1500} y={450} size={92} color="#fca5a5" stroke rotate={-2}>to be strong?</T></Pop>
</>; };

// 1  greeting
const S1 = () => { const { at, sec, frame } = useLine(); return <>
  <Garden />
  <TitleSign x={1200} y={300} at={sec(0.05)} />
  <Bobo x={620} size={0.78} mood="excited" pose={frame >= at("ready") ? "cheer" : "wave"} look={[0.3, 0.2]} at={sec(0.05)} jump={at("begin")} />
  <T x={1200} y={640} size={66} bg="#2563eb" rotate={2} at={at("explorers")}>Hello, little explorers!</T>
  <Sparkles x={620} y={300} at={at("begin")} spread={300} count={10} color="#fef08a" />
</>; };

// 2  Bobo: "Today's story is a Panchatantra tale, about a little bunny on a very big search!"
const S2 = () => { const { at, frame } = useLine(); const bu = at("bunny"); const se = at("search"); return <>
  <Garden tree={false} basket={false}>
    <Bobo x={430} size={0.7} mood="excited" pose={frame >= bu ? "open" : "point"} look={[1, -0.2]} />
    <Pip x={820} size={0.6} at={bu} mood="excited" pose="wave" face="left" look={[-0.6, -0.2]} jump={se} />
  </Garden>
  <Pop at={at("panchatantra")}><T x={1300} y={120} size={84} bg="#b45309" rotate={-3}>A Panchatantra tale</T></Pop>
  <Pop at={se}><T x={1300} y={280} size={96} color="#fde68a" stroke rotate={2}>A very big search!</T></Pop>
  {frame >= se && [["sun", "#facc15"], ["cloud", "#e2e8f0"], ["search", "#38bdf8"]].map(([n, c], i) => <Pop key={n} at={se + 6 + i * 6}><Icon name={n} x={1120 + i * 180} y={460} size={130} color={c} /></Pop>)}
</>; };

// 3  "It was a bright spring morning on Hoppleberry Hill."
const S3 = () => { const { at, frame, dur } = useLine(); return <>
  <Focus x={960} y={560} to={1.2 - 0.2 * ease(frame, 0, dur)} tx={960} ty={540}><Garden /></Focus>
  <Sparkles x={1620} y={170} at={at("bright")} spread={200} count={8} color="#fef08a" />
  <Pop at={at("spring")}><T x={800} y={150} size={96} color="#fef9c3" stroke rotate={-2}>Spring morning!</T></Pop>
  <Pop at={at("hoppleberry")}><T x={800} y={310} size={76} bg="#16a34a" rotate={2}>Hoppleberry Hill</T></Pop>
</>; };

// 4  "Granny had a brand new apple tree, all ready to plant."
const S4 = () => { const { at } = useLine(); return <>
  <Z z={[1150, 520, 1.35, 520]}><Garden tree={false} shovel={false} can={false}>
    <AppleTree x={1000} y={GY + 30} s={0.95} />
    <Granny x={1300} mood="happy" pose="open" face="left" look={[-0.8, -0.2]} at={at("granny")} />
  </Garden></Z>
  <Pop at={at("apple")}><T x={560} y={130} size={100} color="#fca5a5" stroke rotate={-2}>A new apple tree!</T></Pop>
  <Sparkles x={1000} y={430} at={at("apple")} spread={200} count={8} color="#fef08a" />
  <Pop at={at("plant")}><T x={560} y={340} size={76} bg="#16a34a" rotate={2}>Ready to plant</T></Pop>
</>; };

// 5  Granny: "Who wants to help me plant it?"
const S5 = () => { const { at } = useLine(); return <>
  <Z z={[1150, 520, 1.5, 540]}><Garden tree={false} shovel={false} can={false}>
    <AppleTree x={980} y={GY + 30} s={0.95} />
    <Granny x={1300} mood="happy" pose="point" face="left" look={[-0.4, 0.1]} />
  </Garden></Z>
  <Pop at={at("help")}><T x={520} y={200} size={104} color="#fde047" stroke rotate={-2}>Who will help?</T></Pop>
  <Pop at={at("plant")}><Icon name="heart" x={520} y={400} size={120} color="#f472b6" /></Pop>
</>; };

// 6  Pip: "Me, me, me! I'll help!"
const S6 = () => { const { at, frame } = useLine(); return <>
  <Z z={[800, 520, 1.4, 540]}><Garden tree="pot">
    <Pip x={840} size={0.6} mood="excited" pose={frame % 24 < 12 ? "cheer" : "wave"} jump={at("me", 2)} look={[0.5, -0.3]} />
    <Granny x={1400} mood="happy" face="left" look={[-0.8, 0]} />
  </Garden></Z>
  <Bang at={at("me")} x={500} y={170} size={110}>Me!</Bang>
  <Bang at={at("me", 2)} x={760} y={150} size={120} rot={4}>Me!</Bang>
  <Bang at={at("me", 3)} x={1040} y={170} size={130}>ME!</Bang>
</>; };

// 7  "Bobo picked up the big watering can. Slosh, slosh!"
const S7 = () => { const { at, frame } = useLine(); const pk = at("picked"); const up = frame >= pk; return <>
  <Z z={[560, 560, 1.6, 560]}><Garden can={false}>
    <Bobo x={520} size={0.66} mood={frame >= at("slosh") ? "excited" : "happy"} pose="hold" look={[0.5, 0.3]} />
    <Can x={up ? 640 : 700} y={up ? GY - 170 - Math.sin(frame / 6) * 6 : GY + 30} s={0.75} slosh={frame >= at("slosh") ? 1 : 0} rot={up ? Math.sin(frame / 5) * 6 : 0} />
  </Garden></Z>
  <Pop at={at("watering")}><T x={1300} y={170} size={86} bg="#16a34a" rotate={-2}>The big watering can</T></Pop>
  <Bang at={at("slosh")} x={1300} y={340} size={120} color="#93c5fd">Slosh, slosh!</Bang>
</>; };

// 8  "Granny carried the little tree in its pot."
const S8 = () => { const { at, frame, dur } = useLine(); const p = ease(frame, 0, dur); return <>
  <Garden tree={false}>
    <Granny x={mix(1500, 1180, p)} walk={p < 0.98} mood="happy" pose="hold" face="left" look={[-0.6, 0.2]} />
    <AppleTree x={mix(1500, 1180, p) - 150} y={GY - 150 + Math.abs(Math.sin(frame / 7)) * -8} s={0.7} />
  </Garden>
  <Pop at={at("little")}><T x={600} y={180} size={92} color="#bbf7d0" stroke rotate={-2}>The little tree</T></Pop>
  <Pop at={at("pot")}><T x={600} y={340} size={80} bg="#c2410c" rotate={2}>in its pot</T></Pop>
</>; };

// 9  "Pip looked around. What could she carry?"
const S9 = () => { const { at, frame } = useLine(); const lk = at("looked"); return <>
  <Z z={[960, 520, 1.3, 540]}><Garden tree="pot" treeX={1250}>
    <Pip x={1000} size={0.58} mood="thinking" pose="think" look={frame >= lk ? [Math.sin(frame / 14), -0.1] : [0, 0]} />
  </Garden></Z>
  <Thought x={1000} y={180} w={360} h={220} at={at("what")} tail={[1000, 400]}><T x={180} y={110} size={150} color="#6366f1">?</T></Thought>
  <Pop at={at("carry")}><T x={1500} y={200} size={86} bg="#7c3aed" rotate={2}>What can I carry?</T></Pop>
</>; };

// 10  Pip: "I'll carry the big shovel!"
const S10 = () => { const { at, frame } = useLine(); const sh = at("shovel"); return <>
  <Z z={[760, 480, 1.55, 520]}><Garden tree="pot" treeX={1250}>
    <Pip x={900} size={0.56} mood="excited" pose={frame >= at("carry") ? "point" : "idle"} face="left" look={[-0.8, -0.6]} />
    {frame >= sh && <SVG><circle cx={700} cy={GY - 280} r={190 + Math.sin(frame / 5) * 8} fill="none" stroke="#fde047" strokeWidth={10} opacity={0.8} /></SVG>}
  </Garden></Z>
  <Pop at={sh}><T x={1380} y={200} size={110} color="#fde047" stroke rotate={-2}>The BIG shovel!</T></Pop>
</>; };

// 11  "She pulled, and she pulled. But the shovel didn't budge."
const S11 = () => { const { at, frame } = useLine(); const pu = at("pulled"); const bd = at("budge"); const tug = frame >= pu && frame < bd + 10 ? Math.sin(frame / 3) : 0; return <>
  <Z z={[720, 560, 1.75, 560]}><Garden tree="pot" treeX={1250} shovel={false}>
    <Shovel x={700} y={GY + 20} s={0.9} lean={-8 + tug * 1.5} jig={frame >= pu ? 1 : 0} />
    <Pip x={830 + tug * 8} size={0.56} mood={frame >= bd ? "worried" : "angry"} arms={[120, 120]} face="left" look={[-0.8, -0.4]} />
  </Garden></Z>
  <Bang at={pu} x={1300} y={180} size={110}>Pull!</Bang>
  <Bang at={at("pulled", 2)} x={1580} y={330} size={120} rot={4}>PULL!</Bang>
  <Pop at={bd}><T x={1350} y={520} size={80} bg="#475569" rotate={-2}>It didn't budge!</T></Pop>
</>; };

// 12  Pip: "Oof! It's too heavy!"
const S12 = () => { const { at, frame } = useLine(); const oo = at("oof"); const sit = frame >= oo ? ease(frame, oo, 10) : 0; return <>
  <Z z={[760, 560, 1.75, 560]}><Garden tree="pot" treeX={1250}>
    <Pip x={860 + sit * 30} y={GY + sit * 30} size={0.56} mood={frame >= oo ? "surprised" : "worried"} pose={frame >= at("heavy") ? "shrug" : "open"} face="left" look={[-0.8, -0.3]} />
  </Garden></Z>
  <Bang at={oo} x={1300} y={200} size={140}>OOF!</Bang>
  <Pop at={at("heavy")}><T x={1350} y={400} size={96} color="#fca5a5" stroke rotate={-2}>Too heavy!</T></Pop>
</>; };

// 13  "Then she tried the basket of rocks. Heave... nope!"
const S13 = () => { const { at, frame } = useLine(); const hv = at("heave"); const np = at("nope"); return <>
  <Z z={[1480, 560, 1.7, 560]}><Garden tree="pot" basket={false}>
    <Basket x={1500} y={GY + 40} s={0.75} lift={frame >= hv && frame < np ? 1 : 0} />
    <Pip x={1330} size={0.56} mood={frame >= np ? "sad" : frame >= hv ? "angry" : "thinking"} arms={frame >= hv && frame < np ? [120, 120] : undefined} pose={frame >= np ? "shrug" : "idle"} look={[0.8, 0.3]} />
  </Garden></Z>
  <Pop at={at("basket")}><T x={560} y={130} size={84} bg="#b45309" rotate={-2}>A basket of rocks</T></Pop>
  <Bang at={hv} x={560} y={340} size={110}>Heave...</Bang>
  <Bang at={np} x={560} y={500} size={120} color="#fca5a5" rot={4}>Nope!</Bang>
</>; };

// 14  "Pip's long ears drooped down, low and sad."
const S14 = () => { const { at, frame } = useLine(); const dr = at("drooped"); const tilt = frame >= dr ? 70 * ease(frame, dr, 30) : 0; return <>
  <Focus x={960} y={560} to={2.1} tx={960} ty={600}><Garden tree="pot" treeX={1250}>
    <Pip x={960} size={0.56} mood={frame >= dr ? "sad" : "worried"} earTilt={tilt} look={[0, 0.5]} />
  </Garden></Focus>
  <Pop at={at("ears")}><T x={440} y={200} size={90} color="#fbcfe8" stroke rotate={-2}>Droopy ears...</T></Pop>
  <Pop at={at("sad")}><T x={1480} y={200} size={90} bg="#475569" rotate={2}>Low and sad</T></Pop>
</>; };

// 15  Pip: "I'm too small. I'm not strong at all."
const S15 = () => { const { at, frame } = useLine(); return <>
  <Z z={[900, 520, 1.3, 540]}><Garden tree="pot" treeX={1320} shovel={false} can={false}>
    <Shovel x={700} y={GY + 20} s={0.9} lean={-8} />
    <Pip x={880} size={0.52} mood="sad" earTilt={60} look={[-0.6, -0.8]} face="left" />
    <Bobo x={1130} size={0.62} mood="worried" face="left" look={[-0.8, 0.3]} />
  </Garden></Z>
  <Pop at={at("small")}><T x={560} y={130} size={100} color="#fbcfe8" stroke rotate={-2}>Too small...</T></Pop>
  <Pop at={at("strong")}><T x={1440} y={200} size={84} bg="#475569" rotate={2}>Not strong at all</T></Pop>
  {frame < 0 && null}
</>; };

// 16  Pip: "I wish I was the strongest in the whole world!"
const S16 = () => { const { at } = useLine(); const st = at("strongest"); return <>
  <Z z={[900, 520, 1.5, 580]}><Garden tree="pot" treeX={1320}>
    <Pip x={900} size={0.56} mood="thinking" pose="think" earTilt={30} look={[0.5, -0.8]} />
  </Garden></Z>
  <Thought x={1380} y={280} w={560} h={360} at={at("wish")} tail={[1000, 470]}>
    <Character id="pip" x={280} y={330} size={0.38} mood="excited" pose="cheer" crown />
    <Icon name="star" x={120} y={90} size={80} color="#facc15" /><Icon name="star" x={440} y={90} size={80} color="#facc15" />
  </Thought>
  <Pop at={st}><T x={1380} y={560} size={84} color="#fde047" stroke rotate={-2}>The strongest!</T></Pop>
  <Sparkles x={1380} y={280} at={st} spread={280} count={10} color="#fef08a" />
</>; };

// 17  Granny: "The strongest in the whole world? Hmm. Who could that be?"
const S17 = () => { const { at } = useLine(); return <>
  <Z z={[1150, 500, 1.45, 540]}><Garden tree="pot" treeX={1000}>
    <Granny x={1300} mood="thinking" pose="think" face="left" look={[-0.4, -0.6]} />
    <Pip x={820} size={0.52} mood="thinking" look={[0.8, -0.4]} earTilt={20} />
  </Garden></Z>
  <Pop at={at("hmm")}><T x={560} y={130} size={110} color="#fde68a" stroke rotate={-2}>Hmm...</T></Pop>
  <Pop at={at("who")}><T x={560} y={350} size={90} bg="#7c3aed" rotate={2}>Who could it be?</T></Pop>
</>; };

// 18  Bobo: "I know! Let's go and find out! An explorer adventure!"
const S18 = () => { const { at, frame } = useLine(); const ex = at("explorer"); return <>
  <Z z={[700, 520, 1.35, 540]}><Garden tree="pot" treeX={1300}>
    <Bobo x={560} size={0.66} mood="excited" pose={frame >= ex ? "cheer" : frame >= at("know") ? "point" : "idle"} jump={ex} look={[0.5, -0.3]} />
    <Pip x={880} size={0.54} mood={frame >= at("find") ? "excited" : "thinking"} face="left" look={[-0.7, -0.2]} earTilt={frame >= at("find") ? 0 : 30} jump={ex + 8} />
  </Garden></Z>
  <Bang at={at("know")} x={1300} y={170} size={110}>I know!</Bang>
  <Pop at={ex}><T x={1350} y={360} size={86} bg="#2563eb" rotate={2}>An explorer adventure!</T></Pop>
  <Pop at={ex}><Icon name="search" x={1350} y={560} size={140} color="#facc15" /></Pop>
</>; };

// 19  Granny: "Stay on the path, you two. And be home by sunset."
const S19 = () => { const { at } = useLine(); return <>
  <Z z={[1100, 520, 1.3, 540]}><Garden tree="pot" treeX={900}>
    <Granny x={1250} mood="happy" pose="point" face="left" look={[-0.6, 0]} />
    <Bobo x={700} size={0.6} mood="happy" look={[0.7, -0.3]} />
    <Pip x={500} size={0.5} mood="happy" look={[0.8, -0.3]} />
  </Garden></Z>
  <Pop at={at("path")}><T x={1500} y={150} size={84} bg="#b45309" rotate={-2}>Stay on the path</T></Pop>
  <Pop at={at("sunset")}><T x={1500} y={300} size={84} color="#fed7aa" stroke rotate={2}>Home by sunset!</T></Pop>
</>; };

// 20  "So off they went, hop, hop, stomp, stomp, up the sunny hill."
const S20 = () => { const { at, frame } = useLine(); return <>
  <Trail t="morn" scroll={frame * 5} mx={420} ms={0.22}>
    <Bobo x={760} size={0.62} walk mood="happy" look={[0.5, 0]} />
    <Pip x={1060} size={0.52} walk mood="excited" look={[0.6, -0.1]} jump={frame % 30 === 0 ? frame : undefined} />
  </Trail>
  <Bang at={at("hop")} x={1200} y={200} size={96} color="#fbcfe8">Hop, hop!</Bang>
  <Bang at={at("stomp")} x={640} y={250} size={96} color="#fde68a" rot={4}>Stomp, stomp!</Bang>
  <Pop at={at("sunny")}><T x={960} y={420} size={76} bg="#16a34a" rotate={-2}>Up the sunny hill</T></Pop>
</>; };

// 21  "At the very top, the sun was shining, big and bright."
const S21 = () => { const { at, frame, dur } = useLine(); const sh = at("shining"); return <>
  <Focus x={1200} y={400} to={1.15 - 0.15 * ease(frame, 0, dur)} tx={1100} ty={440}><Hilltop sun={{ x: 1400, y: mix(420, 260, ease(frame, 0, sh + 10)), r: 150 }}>
    <Bobo x={720} size={0.6} mood="surprised" look={[1, -0.8]} />
    <Pip x={900} size={0.5} mood="excited" look={[1, -0.9]} />
  </Hilltop></Focus>
  <Pop at={at("top")}><T x={560} y={130} size={92} color="#fef9c3" stroke rotate={-2}>At the very top!</T></Pop>
  <Sparkles x={1400} y={260} at={sh} spread={280} count={10} color="#fef08a" />
  <Pop at={at("bright")}><T x={560} y={280} size={80} bg="#f59e0b" rotate={2}>Big and bright</T></Pop>
</>; };

// 22  Pip: "The sun must be the strongest! Look how it shines!"
const S22 = () => { const { at, frame } = useLine(); return <>
  <Hilltop>
    <Bobo x={640} size={0.6} mood="happy" look={[0.8, -0.6]} />
    <Pip x={880} size={0.52} mood="excited" pose={frame >= at("look") ? "point" : "cheer"} look={[1, -0.9]} />
  </Hilltop>
  <Pop at={at("strongest")}><T x={560} y={130} size={96} color="#fde047" stroke rotate={-2}>The sun?</T></Pop>
  <Pop at={at("shines")}><T x={560} y={280} size={84} bg="#f59e0b" rotate={2}>Look how it shines!</T></Pop>
</>; };

// 23  Bobo: "Shade your eyes, Pip. Never look right at the sun!"
const S23 = () => { const { at, frame } = useLine(); const sh = at("shade"); return <>
  <Z z={[760, 520, 1.45, 560]}><Hilltop sun={{ x: 1500, y: 200, r: 110 }}>
    <Bobo x={640} size={0.62} mood="happy" pose={frame >= sh ? "think" : "point"} look={[0.6, -0.5]} />
    <Pip x={900} size={0.52} mood={frame >= at("never") ? "surprised" : "happy"} pose={frame >= sh + 20 ? "think" : "idle"} face="left" look={[-0.6, 0]} />
  </Hilltop></Z>
  <Pop at={sh}><T x={1500} y={380} size={76} bg="#2563eb" rotate={-2}>Shade your eyes!</T></Pop>
  <Pop at={at("never")}><T x={1500} y={540} size={68} color="#fca5a5" stroke rotate={2}>Never look at the sun!</T></Pop>
</>; };

// 24  Pip: "Mister Sun, are you the strongest in the whole world?"
const S24 = () => { const { at, frame } = useLine(); return <>
  <Hilltop sun={{ x: 1400, y: 260, look: [-0.8, 0.7] }}>
    <Bobo x={620} size={0.6} mood="happy" pose="think" look={[0.8, -0.6]} />
    <Pip x={880} size={0.52} mood="happy" pose={frame >= at("strongest") ? "open" : "think"} look={[1, -0.9]} />
  </Hilltop>
  <Pop at={at("mister")}><T x={560} y={130} size={92} bg="#f59e0b" rotate={-2}>Mister Sun!</T></Pop>
  <Pop at={at("strongest")}><T x={650} y={280} size={70} color="#fde047" stroke rotate={2}>Are you the strongest?</T></Pop>
</>; };

// 25  Sun: "Good morning, little ones! I am very strong."
const S25 = () => { const { at } = useLine(); return <>
  <Focus x={1400} y={300} to={1.7} tx={1250} ty={420}><Hilltop sun={{ x: 1400, y: 260, look: [-0.7, 0.6] }}>
    <Pip x={880} size={0.52} mood="excited" look={[1, -0.9]} />
  </Hilltop></Focus>
  <Pop at={at("morning")}><T x={460} y={170} size={96} color="#fef9c3" stroke rotate={-2}>Good morning!</T></Pop>
  <Pop at={at("strong")}><T x={460} y={340} size={92} bg="#f59e0b" rotate={2}>Very strong!</T></Pop>
</>; };

// 26  Sun: "I warm the fields, and I help the flowers grow."
const S26 = () => { const { at, frame } = useLine(); const fl = at("flowers"); const gr = at("grow"); return <>
  <Hilltop sun={{ x: 1400, y: 240, look: [-0.4, 1] }}>
    <div style={{ ...FULL, background: "radial-gradient(ellipse at 50% 90%, rgba(254,240,138,0.45), rgba(254,240,138,0) 60%)", opacity: frame >= at("warm") ? ease(frame, at("warm"), 20) : 0 }} />
    <SVG>{Array.from({ length: 11 }, (_, i) => <Sprout key={i} x={200 + i * 150 + (i % 2) * 30} y={GY + 40 + (i % 3) * 20} g={frame >= fl ? ease(frame, fl + i * 3, 14) * (frame >= gr ? 1.2 : 1) : 0} c={["#f472b6", "#facc15", "#a78bfa", "#ffffff", "#fb7185"][i % 5]} s={1.1} />)}</SVG>
    <Pip x={880} size={0.5} mood={frame >= fl ? "excited" : "happy"} look={[0, 0.6]} />
  </Hilltop>
  <Pop at={at("warm")}><T x={560} y={130} size={92} color="#fed7aa" stroke rotate={-2}>Warm fields</T></Pop>
  <Pop at={fl}><T x={560} y={280} size={84} bg="#db2777" rotate={2}>Flowers grow!</T></Pop>
</>; };

// 27  Sun: "But there's someone stronger than me."
const S27 = () => { const { at, frame } = useLine(); return <>
  <Focus x={1400} y={300} to={1.5} tx={1250} ty={440}><Hilltop sun={{ x: 1400, y: 260, look: frame >= at("someone") ? [-1, -0.3] : [-0.6, 0.6] }}>
    <Pip x={880} size={0.52} mood="surprised" look={[1, -0.9]} />
  </Hilltop></Focus>
  <Pop at={at("someone")}><T x={460} y={170} size={100} color="#fde047" stroke rotate={-2}>Someone</T></Pop>
  <Pop at={at("stronger")}><T x={460} y={330} size={92} bg="#7c3aed" rotate={2}>stronger?</T></Pop>
</>; };

// 28  "Just then, a big fluffy cloud came floating by."
const S28 = () => { const { at, frame, dur } = useLine(); const p = ease(frame, 0, dur); return <>
  <Hilltop sun={{ x: 1400, y: 260, look: [-1, -0.2] }} sky={<CloudC x={mix(-300, 900, p)} y={250} s={0.85} look={[1, 0.2]} />}>
    <Bobo x={620} size={0.6} mood="surprised" look={[-0.4, -0.9]} />
    <Pip x={880} size={0.52} mood="surprised" look={[-0.6, -0.9]} />
  </Hilltop>
  <Pop at={at("fluffy")}><T x={1350} y={560} size={96} color="white" stroke rotate={-2}>A fluffy cloud!</T></Pop>
</>; };

// 29  "She drifted right in front of the sun. Everything went grey and cool."
const S29 = () => { const { at, frame } = useLine(); const dr = at("drifted"); const gr = at("grey"); const p = ease(frame, dr, Math.max(20, gr - dr)); const g = frame >= gr - 10 ? ease(frame, gr - 10, 24) : 0; return <>
  <Hilltop grey={g} sun={{ x: 1400, y: 260, look: [-1, 0] }} sky={<CloudC x={mix(900, 1380, p)} y={mix(250, 290, p)} s={0.9} look={[1, 0]} grey={g * 0.3} />}>
    <Bobo x={620} size={0.6} mood={frame >= gr ? "surprised" : "happy"} look={[1, -0.8]} arms={frame >= at("cool") ? [40, 40] : undefined} />
    <Pip x={880} size={0.52} mood={frame >= gr ? "surprised" : "happy"} look={[1, -0.9]} />
  </Hilltop>
  <Pop at={gr}><T x={560} y={130} size={100} color="#e2e8f0" stroke rotate={-2}>Grey...</T></Pop>
  <Pop at={at("cool")}><T x={560} y={280} size={92} bg="#64748b" rotate={2}>...and cool!</T></Pop>
</>; };

// 30  Pip: "Whoa! The cloud covered the sun!"
const S30 = () => { const { at } = useLine(); return <>
  <Z z={[900, 480, 1.4, 540]}><Hilltop grey={1} sun={{ x: 1400, y: 260, look: [-1, 0] }} sky={<CloudC x={1380} y={290} s={0.9} look={[-0.6, 0.5]} mood="proud" grey={0.3} />}>
    <Bobo x={620} size={0.6} mood="surprised" look={[1, -0.8]} />
    <Pip x={880} size={0.52} mood="surprised" pose="cover" look={[1, -0.9]} jump={at("whoa")} />
  </Hilltop></Z>
  <Bang at={at("whoa")} x={460} y={180} size={130}>WHOA!</Bang>
  <Pop at={at("covered")}><T x={520} y={360} size={80} bg="#64748b" rotate={2}>The sun is hiding!</T></Pop>
</>; };

// 31  Sun: "You see? Cloud can hide me, whenever she likes."
const S31 = () => { const { at, frame } = useLine(); const peek = frame >= at("see") ? ease(frame, at("see"), 20) : 0; return <>
  <Focus x={1380} y={300} to={1.5} tx={1200} ty={430}><Hilltop grey={1 - peek * 0.4} sun={{ x: 1400 + peek * 190, y: 260 - peek * 40, r: 150, look: [-1, 0.2] }} sky={<CloudC x={1340} y={300} s={0.9} look={[1, -0.3]} mood="proud" grey={0.3} />}>
    <Pip x={880} size={0.52} mood="surprised" look={[1, -0.9]} />
  </Hilltop></Focus>
  <Pop at={at("hide")}><T x={540} y={170} size={90} color="#e2e8f0" stroke rotate={-2}>Cloud can hide me!</T></Pop>
  <Pop at={at("likes")}><T x={460} y={330} size={80} bg="#64748b" rotate={2}>Whenever she likes</T></Pop>
</>; };

// 32  Pip: "Then Cloud must be the strongest!"
const S32 = () => { const { at } = useLine(); return <>
  <Hilltop grey={0.7} sun={{ x: 1590, y: 220, look: [-1, 0.3] }} sky={<CloudC x={1300} y={300} s={0.9} look={[-0.8, 0.6]} mood="happy" grey={0.2} />}>
    <Bobo x={620} size={0.6} mood="happy" look={[1, -0.8]} />
    <Pip x={880} size={0.52} mood="excited" pose="point" look={[1, -0.9]} />
  </Hilltop>
  <Pop at={at("cloud")}><T x={560} y={130} size={104} color="white" stroke rotate={-2}>Cloud?</T></Pop>
  <Pop at={at("strongest")}><T x={560} y={280} size={84} bg="#7c3aed" rotate={2}>The strongest!</T></Pop>
</>; };

// 33  Pip: "Miss Cloud! Are you the strongest in the whole world?"
const S33 = () => { const { at, frame } = useLine(); return <>
  <Hilltop grey={0.7} sun={{ x: 1590, y: 220, look: [-1, 0.3] }} sky={<CloudC x={1300} y={300} s={0.9} look={[-0.8, 0.7]} mood="happy" grey={0.2} />}>
    <Bobo x={620} size={0.6} mood="happy" pose="think" look={[1, -0.8]} />
    <Pip x={880} size={0.52} mood="happy" pose={frame >= at("strongest") ? "open" : "wave"} look={[1, -0.9]} />
  </Hilltop>
  <Pop at={at("miss")}><T x={560} y={130} size={96} bg="#64748b" rotate={-2}>Miss Cloud!</T></Pop>
  <Pop at={at("strongest")}><T x={650} y={280} size={70} color="#fde047" stroke rotate={2}>Are you the strongest?</T></Pop>
</>; };

// 34  Cloud: "Who, me? Well, I am quite strong. Puff, puff!"
const S34 = () => { const { at, frame } = useLine(); const pf = at("puff"); const puff = frame >= pf ? 0.6 + Math.abs(Math.sin((frame - pf) / 6)) * 0.4 : frame >= at("strong") ? 0.3 : 0; return <>
  <Focus x={1300} y={320} to={1.6} tx={1200} ty={420}><Hilltop grey={0.7} sun={{ x: 1590, y: 220, look: [-1, 0.3] }} sky={<CloudC x={1300} y={300} s={0.9} look={frame < at("well") ? [-1, 0] : [-0.6, 0.6]} mood={frame < at("well") ? "surprised" : "happy"} puff={puff} grey={0.2} />}>
    <Pip x={880} size={0.52} mood="happy" look={[1, -0.9]} />
  </Hilltop></Focus>
  <Pop at={at("who")}><T x={440} y={170} size={100} color="white" stroke rotate={-2}>Who, me?</T></Pop>
  <Bang at={pf} x={440} y={350} size={110} color="#e0f2fe">Puff, puff!</Bang>
</>; };

// 35  Cloud: "I can hide the sun, and I can make rain. Achoo!"
const S35 = () => { const { at, frame } = useLine(); const rn = at("rain"); const ac = at("achoo"); return <>
  <Hilltop grey={0.8} sun={{ x: 1590, y: 220, look: [-1, 0.3] }} sky={<CloudC x={1100} y={280} s={0.9} look={[-0.6, 0.7]} rain={frame >= rn ? 1 : 0} sneeze={ac} grey={0.25} />}>
    <Bobo x={880} size={0.6} mood={frame >= ac ? "surprised" : "happy"} look={[0.5, -0.9]} />
    <Pip x={620} size={0.52} mood="happy" look={[0.8, -0.9]} />
  </Hilltop>
  <Pop at={rn}><Icon name="drop" x={1600} y={420} size={130} color="#60a5fa" /></Pop>
  <Pop at={rn}><T x={1600} y={600} size={80} bg="#2563eb" rotate={2}>Rain!</T></Pop>
  <Bang at={ac} x={1500} y={170} size={140} color="#e0f2fe">ACHOO!</Bang>
</>; };

// 36  "A sprinkle of rain landed right on Bobo's nose. Pitter, pat!"
const S36 = () => { const { at, frame } = useLine(); const ns = at("nose"); return <>
  <Focus x={880} y={560} to={2.3} tx={960} ty={640}><Hilltop grey={0.8} sun={{ x: 1590, y: 220 }} sky={<CloudC x={1000} y={200} s={0.9} rain={1} look={[-0.2, 1]} mood="sorry" grey={0.25} />}>
    <Bobo x={880} size={0.6} mood={frame >= ns ? "surprised" : "happy"} look={[0, -1]} />
  </Hilltop></Focus>
  <Drops x={960} y={560} at={at("sprinkle")} n={4} />
  <Pop at={ns}><T x={420} y={200} size={90} color="#bfdbfe" stroke rotate={-2}>On his nose!</T></Pop>
  <Bang at={at("pitter")} x={1500} y={200} size={110} color="#93c5fd">Pitter, pat!</Bang>
</>; };

// 37  Bobo: "Hee hee! That tickles!"
const S37 = () => { const { at, frame } = useLine(); return <>
  <Focus x={880} y={560} to={2.1} tx={960} ty={640}><Hilltop grey={0.8} sun={{ x: 1590, y: 220 }} sky={<CloudC x={1000} y={200} s={0.9} look={[-0.2, 1]} mood="sorry" grey={0.25} />}>
    <Bobo x={880 + Math.sin(frame / 3) * 6} size={0.6} mood="excited" pose="cover" look={[0, 0]} />
  </Hilltop></Focus>
  <Bang at={at("hee")} x={420} y={220} size={120}>Hee hee!</Bang>
  <Pop at={at("tickles")}><T x={1500} y={220} size={96} bg="#db2777" rotate={2}>It tickles!</T></Pop>
</>; };

// 38  Cloud: "Oops, sorry! But there's someone stronger than me."
const S38 = () => { const { at, frame } = useLine(); return <>
  <Hilltop grey={0.8} sun={{ x: 1590, y: 220 }} sky={<CloudC x={1100} y={280} s={0.9} look={frame >= at("someone") ? [1, -0.2] : [-0.4, 0.8]} mood="sorry" tilt={-4} grey={0.25} />}>
    <Bobo x={880} size={0.6} mood="happy" look={[0.5, -0.9]} />
    <Pip x={620} size={0.52} mood={frame >= at("stronger") ? "surprised" : "happy"} look={[0.8, -0.9]} />
  </Hilltop>
  <Pop at={at("oops")}><T x={1550} y={430} size={96} color="white" stroke rotate={-2}>Oops, sorry!</T></Pop>
  <Pop at={at("stronger")}><T x={1550} y={600} size={80} bg="#7c3aed" rotate={2}>Someone stronger?</T></Pop>
</>; };

// 39  "Whoosh! A big wind came rushing over the hill."
const S39 = () => { const { at, frame } = useLine(); const wh = at("whoosh"); const p = frame >= wh ? ease(frame, wh, 40) : 0; return <>
  <Hilltop grey={0.8} wind={p} sun={{ x: 1590, y: 220 }} sky={<><CloudC x={1100} y={280} s={0.9} look={[-1, 0]} mood="surprised" grey={0.25} /><WindC x={mix(-300, 380, p)} y={300} s={0.9} blow={1} look={[1, 0]} /></>}>
    <Bobo x={880} size={0.6} mood="surprised" look={[-1, -0.6]} />
    <Pip x={1120} size={0.52} mood="surprised" look={[-1, -0.6]} earTilt={frame >= wh ? 40 + Math.sin(frame / 2) * 14 : 0} />
  </Hilltop>
  <Bang at={wh} x={1400} y={520} size={150} color="#e0f2fe">WHOOSH!</Bang>
  <Pop at={at("wind")}><T x={1400} y={690} size={84} bg="#0284c7" rotate={2}>A big wind!</T></Pop>
</>; };

// 40  "He blew the fluffy cloud away, far across the sky."
const S40 = () => { const { at, frame } = useLine(); const bl = at("blew"); const p = frame >= bl ? ease(frame, bl, 60) : 0; return <>
  <Hilltop grey={0.8 * (1 - p)} wind={1} sun={{ x: 1590, y: 220 }} sky={<><CloudC x={mix(1100, 2300, p)} y={mix(280, 180, p)} s={0.9 - 0.4 * p} tilt={p * 20} look={[-1, 0]} mood="happy" /><WindC x={380} y={300} s={0.9} mood="blow" blow={1} /></>}>
    <Bobo x={880} size={0.6} mood="surprised" look={[1, -0.8]} />
    <Pip x={1120} size={0.52} mood="surprised" look={[1, -0.8]} earTilt={40 + Math.sin(frame / 2) * 14} />
  </Hilltop>
  <Pop at={at("away")}><T x={1300} y={560} size={96} color="white" stroke rotate={-2}>Blown away!</T></Pop>
</>; };

// 41  Cloud: "Wheee! There I go again!"
const S41 = () => { const { at, frame, dur } = useLine(); const p = ease(frame, 0, dur); return <>
  <Hilltop wind={1} sun={{ x: 1400, y: 260, look: [1, -0.4] }} sky={<CloudC x={mix(1500, 1900, p)} y={mix(200, 140, p)} s={0.55} tilt={10 + Math.sin(frame / 5) * 10} look={[-1, 0.2]} mood="happy" />}>
    <Bobo x={700} size={0.6} mood="happy" pose="wave" look={[1, -0.8]} />
    <Pip x={960} size={0.52} mood="excited" pose="wave" look={[1, -0.9]} earTilt={40 + Math.sin(frame / 2) * 14} />
  </Hilltop>
  <Bang at={at("wheee")} x={1400} y={430} size={120} color="#e0f2fe">Wheee!</Bang>
  <Pop at={at("again")}><T x={1400} y={600} size={76} bg="#0284c7" rotate={2}>There I go again!</T></Pop>
</>; };

// 42  "The wind swirled around Pip and Bobo. Pip's ears flapped like flags!"
const S42 = () => { const { at, frame } = useLine(); const fl = at("flapped"); return <>
  <Focus x={900} y={560} to={1.7} tx={960} ty={600}><Hilltop wind={1} sun={{ x: 1400, y: 260 }} sky={<WindC x={1500} y={260} s={0.8} dir={-1} blow={0.8} />}>
    <SVG><g opacity={0.8}>{[0, 1, 2].map((i) => <ellipse key={i} cx={900} cy={GY - 160} rx={320 - i * 40} ry={110 - i * 14} fill="none" stroke="white" strokeWidth={7} strokeDasharray="60 40" strokeDashoffset={-frame * 6 * (i + 1)} />)}</g></SVG>
    <Bobo x={760} size={0.6} mood="excited" look={[Math.sin(frame / 8), -0.4]} />
    <Pip x={1040} size={0.52} mood="excited" look={[Math.cos(frame / 8), -0.4]} earTilt={frame >= fl ? 60 + Math.sin(frame / 1.6) * 28 : 30 + Math.sin(frame / 3) * 10} />
  </Hilltop></Focus>
  <Pop at={at("swirled")}><T x={420} y={200} size={90} color="#e0f2fe" stroke rotate={-2}>Swirl!</T></Pop>
  <Bang at={fl} x={1500} y={200} size={96} color="#fbcfe8" rot={4}>Flap, flap!</Bang>
</>; };

// 43  Pip: "Then Wind must be the strongest!"
const S43 = () => { const { at, frame } = useLine(); return <>
  <Hilltop wind={0.8} sun={{ x: 1400, y: 260 }} sky={<WindC x={1500} y={300} s={0.85} dir={-1} look={[-0.6, 0.6]} />}>
    <Bobo x={640} size={0.6} mood="happy" look={[1, -0.8]} />
    <Pip x={900} size={0.52} mood="excited" pose="point" look={[1, -0.8]} earTilt={30 + Math.sin(frame / 3) * 10} />
  </Hilltop>
  <Pop at={at("wind")}><T x={520} y={130} size={104} color="#e0f2fe" stroke rotate={-2}>Wind?</T></Pop>
  <Pop at={at("strongest")}><T x={520} y={280} size={84} bg="#0284c7" rotate={2}>The strongest!</T></Pop>
</>; };

// 44  Pip: "Mister Wind! Are you the strongest in the whole world?"
const S44 = () => { const { at, frame } = useLine(); return <>
  <Hilltop wind={0.8} sun={{ x: 1400, y: 260 }} sky={<WindC x={1500} y={300} s={0.85} dir={-1} look={[-0.6, 0.6]} />}>
    <Bobo x={640} size={0.6} mood="happy" pose="think" look={[1, -0.8]} />
    <Pip x={900} size={0.52} mood="happy" pose={frame >= at("strongest") ? "open" : "wave"} look={[1, -0.8]} earTilt={30 + Math.sin(frame / 3) * 10} />
  </Hilltop>
  <Pop at={at("mister")}><T x={520} y={130} size={92} bg="#0284c7" rotate={-2}>Mister Wind!</T></Pop>
  <Pop at={at("strongest")}><T x={650} y={280} size={70} color="#fde047" stroke rotate={2}>Are you the strongest?</T></Pop>
</>; };

// 45  Wind: "Whoo-hoo! I'm strong! I push the clouds and spin the windmills!"
const S45 = () => { const { at, frame } = useLine(); const sp = at("spin"); return <>
  <Hilltop wind={1} mill={frame >= sp ? 3 : 1} sun={{ x: 1100, y: 200, r: 110 }} sky={<><WindC x={700} y={300} s={0.85} look={[1, 0.2]} /><g />{frame >= at("push") && <CloudC x={mix(1100, 1500, ease(frame, at("push"), 40))} y={170} s={0.4} tilt={10} look={[-1, 0]} />}</>}>
    <Pip x={400} size={0.46} mood="excited" look={[1, -0.5]} earTilt={40 + Math.sin(frame / 2) * 14} />
  </Hilltop>
  <Bang at={at("whoo-hoo")} x={1250} y={460} size={120} color="#e0f2fe">Whoo-hoo!</Bang>
  <Pop at={at("push")}><T x={1250} y={620} size={76} bg="#0284c7" rotate={-2}>Push the clouds!</T></Pop>
  <Pop at={sp}><T x={1250} y={330} size={84} color="#fde68a" stroke rotate={2}>Spin, spin!</T></Pop>
</>; };

// 46  Wind: "But there's one I can never move. Old Mountain!"
const S46 = () => { const { at, frame } = useLine(); const om = at("old"); return <>
  <Hilltop wind={0.6} sun={{ x: 1650, y: 180, r: 100 }} sky={<><Mountain x={1380} y={GY - 110} s={0.32} face={false} doors={0} /><WindC x={600} y={300} s={0.8} mood={frame >= at("never") ? "sorry" : "happy"} look={[1, 0.4]} /></>}>
    <Bobo x={900} size={0.58} mood="surprised" look={[1, -0.3]} />
    <Pip x={1100} size={0.5} mood="surprised" look={[1, -0.4]} />
  </Hilltop>
  {frame >= om && <SVG><circle cx={1380} cy={GY - 240} r={210 + Math.sin(frame / 5) * 8} fill="none" stroke="#fde047" strokeWidth={9} opacity={0.8} /></SVG>}
  <Pop at={at("never")}><T x={560} y={560} size={80} bg="#475569" rotate={-2}>Can never move...</T></Pop>
  <Pop at={om}><T x={1380} y={170} size={96} color="#c7d2fe" stroke rotate={2}>Old Mountain!</T></Pop>
</>; };

// 47  Wind: "I blow, and blow, and he just stands there!"
const S47 = () => { const { at, frame } = useLine(); const b1 = at("blow"); return <>
  <Trail t="morn" mx={1250} ms={0.5}>
    <WindC x={430} y={330} s={0.8} mood={frame >= b1 ? "blow" : "happy"} blow={frame >= b1 ? 1 : 0} look={[1, 0.3]} />
    {frame >= b1 && <Leaves n={10} y0={200} y1={500} x0={500} w={700} />}
  </Trail>
  <Bang at={b1} x={700} y={620} size={96} color="#e0f2fe">Blow!</Bang>
  <Bang at={at("blow", 2)} x={900} y={150} size={110} color="#e0f2fe" rot={4}>BLOW!</Bang>
  <Pop at={at("stands")}><T x={1350} y={120} size={80} bg="#475569" rotate={2}>He just stands there!</T></Pop>
</>; };

// 48  "So Pip and Bobo followed the path, all the way to the Big Blue Mountain."
const S48 = () => { const { at, frame, dur } = useLine(); const p = ease(frame, 0, dur); return <>
  <Trail t="gold" scroll={frame * 4} mx={1350} ms={mix(0.36, 0.62, p)}>
    <Bobo x={560} size={0.6} walk mood="happy" look={[0.6, -0.2]} />
    <Pip x={820} size={0.5} walk mood="excited" look={[0.7, -0.3]} />
  </Trail>
  <Pop at={at("path")}><T x={560} y={130} size={84} bg="#b45309" rotate={-2}>Along the path</T></Pop>
  <Pop at={at("big")}><T x={560} y={280} size={84} color="#c7d2fe" stroke rotate={2}>The Big Blue Mountain</T></Pop>
</>; };

// 49  "The afternoon sun made the mountain glow golden."
const S49 = () => { const { at, frame, dur } = useLine(); const gl = at("glow"); return <>
  <Focus x={MX} y={400} to={1.18 - 0.18 * ease(frame, 0, dur)} tx={MX} ty={420}><Foot mt={{ awake: 0, glow: frame >= gl ? ease(frame, gl, 30) : 0.2 }} /></Focus>
  <Sparkles x={MX} y={250} at={gl} spread={500} count={12} color="#fde68a" />
  <Pop at={at("afternoon")}><T x={1560} y={360} size={80} bg="#d97706" rotate={-2}>Afternoon...</T></Pop>
  <Pop at={at("golden")}><T x={1560} y={520} size={100} color="#fde68a" stroke rotate={2}>Golden!</T></Pop>
</>; };

// 50  Pip: "Old Mountain must be the strongest of all!"
const S50 = () => { const { at } = useLine(); return <>
  <Foot mt={{ awake: 0 }}>
    <Bobo x={1620} size={0.58} mood="surprised" face="left" look={[-0.8, -0.8]} />
    <Pip x={1380} size={0.5} mood="excited" pose="point" face="left" look={[-0.7, -0.9]} />
  </Foot>
  <Pop at={at("mountain")}><T x={1560} y={160} size={92} color="#c7d2fe" stroke rotate={-2}>Old Mountain!</T></Pop>
  <Pop at={at("strongest")}><T x={1560} y={320} size={80} bg="#7c3aed" rotate={2}>Strongest of all?</T></Pop>
</>; };

// 51  Pip: "Old Mountain! Are you the strongest in the whole world?"
const S51 = () => { const { at, frame } = useLine(); const st = at("strongest"); return <>
  <Foot mt={{ awake: frame >= st ? ease(frame, st, 30) : 0, look: [0.6, 0.6] }}>
    <Bobo x={1620} size={0.58} mood="happy" pose="think" face="left" look={[-0.8, -0.8]} />
    <Pip x={1380} size={0.5} mood="happy" pose={frame >= st ? "open" : "wave"} face="left" look={[-0.7, -0.9]} />
  </Foot>
  <Pop at={at("old")}><T x={1560} y={160} size={84} bg="#4f46e5" rotate={-2}>Old Mountain!</T></Pop>
  <Pop at={st}><T x={1360} y={320} size={64} color="#fde047" stroke rotate={2}>Are you the strongest?</T></Pop>
</>; };

// 52  Mountain: "Hmmm. Hello, little bunny. I am big, and I am strong."
const S52 = () => { const { at } = useLine(); return <>
  <Focus x={MX} y={420} to={1.35} tx={760} ty={470}><Foot mt={{ look: [0.7, 0.6] }}>
    <Pip x={1380} size={0.5} mood="surprised" face="left" look={[-0.7, -0.9]} />
  </Foot></Focus>
  <Pop at={at("hmmm")}><T x={1560} y={160} size={100} color="#c7d2fe" stroke rotate={-2}>Hmmm...</T></Pop>
  <Pop at={at("big")}><T x={1560} y={310} size={92} bg="#4f46e5" rotate={2}>Big</T></Pop>
  <Pop at={at("strong")}><T x={1560} y={450} size={92} bg="#16a34a" rotate={-2}>and strong!</T></Pop>
</>; };

// 53  Mountain: "The wind blows and blows, but I never move."
const S53 = () => { const { at, frame } = useLine(); const nv = at("never"); return <>
  <Foot wind={1} mt={{ look: [-0.6, -0.2], mood: frame >= nv ? "proud" : "happy" }}>
    <WindC x={1620} y={300} s={0.6} dir={-1} mood="blow" blow={1} />
    <Pip x={1380} size={0.5} mood="surprised" face="left" look={[-0.7, -0.9]} earTilt={40 + Math.sin(frame / 2) * 14} />
  </Foot>
  <Bang at={at("blows")} x={1500} y={560} size={90} color="#e0f2fe">Whoosh!</Bang>
  <Pop at={nv}><T x={820} y={120} size={96} color="#fde047" stroke rotate={-2}>Never moves!</T></Pop>
</>; };

// 54  Mountain: "But there is someone even stronger than me."
const S54 = () => { const { at } = useLine(); return <>
  <Foot mt={{ look: [0.7, 0.6] }}>
    <Bobo x={1620} size={0.58} mood="surprised" face="left" look={[-0.8, -0.8]} />
    <Pip x={1380} size={0.5} mood="surprised" face="left" look={[-0.7, -0.9]} jump={at("stronger")} />
  </Foot>
  <Pop at={at("someone")}><T x={1560} y={160} size={92} color="#fde047" stroke rotate={-2}>Someone</T></Pop>
  <Pop at={at("stronger")}><T x={1560} y={310} size={84} bg="#7c3aed" rotate={2}>even stronger!</T></Pop>
</>; };

// 55  Pip: "Stronger than a mountain? Who?"
const S55 = () => { const { at } = useLine(); return <>
  <Focus x={1400} y={560} to={1.7} tx={1250} ty={600}><Foot mt={{ look: [0.7, 0.6] }}>
    <Bobo x={1620} size={0.58} mood="surprised" face="left" look={[-0.8, -0.2]} />
    <Pip x={1380} size={0.5} mood="surprised" pose="shrug" face="left" look={[-0.7, -0.9]} />
  </Foot></Focus>
  <Pop at={at("mountain")}><T x={620} y={180} size={72} color="white" stroke rotate={-2}>Stronger than a mountain?</T></Pop>
  <Pop at={at("who")}><T x={520} y={360} size={150} color="#fde047" stroke rotate={2}>WHO?</T></Pop>
</>; };

// 56  Mountain: "Look down at my feet. See those little round doors?"
const S56 = () => { const { at, frame } = useLine(); const dr = at("doors"); return <>
  <Foot mt={{ look: [0, 1], hi: frame >= dr ? 1 : 0 }}>
    <Bobo x={1660} size={0.56} mood="surprised" face="left" look={[-0.8, 0.4]} />
    <Pip x={1440} size={0.5} mood="thinking" face="left" look={[-0.8, 0.4]} />
  </Foot>
  <Pop at={at("look")}><T x={820} y={120} size={90} color="#c7d2fe" stroke rotate={-2}>Look down!</T></Pop>
  <Pop at={dr}><T x={1550} y={300} size={80} bg="#92400e" rotate={2}>Little round doors</T></Pop>
</>; };

// 57  "Pip looked. Little tunnels, all along the bottom of the mountain!"
const S57 = () => { const { at, frame } = useLine(); const tn = at("tunnels"); return <>
  <Focus x={MX} y={GY - 60} to={2} tx={960} ty={560}><Foot mt={{ look: [0, 1], hi: frame >= tn ? 0.8 : 0 }}>
    <Pip x={1150} size={0.5} mood="surprised" face="left" look={[-0.8, 0.3]} />
  </Foot></Focus>
  <Pop at={tn}><T x={960} y={160} size={110} color="#fde68a" stroke rotate={-2}>Little tunnels!</T></Pop>
</>; };

// 58  Mountain: "Tiny diggers made them. They dig right into me, and I can't stop them!"
const S58 = () => { const { at, frame } = useLine(); const dg = at("dig"); return <>
  <Foot mt={{ look: [0, 0.9], puffs: dg, mood: frame >= at("stop") ? "surprised" : "happy" }}>
    <Bobo x={1660} size={0.56} mood="surprised" face="left" look={[-0.8, 0.2]} />
    <Pip x={1440} size={0.5} mood="surprised" face="left" look={[-0.8, 0.2]} />
  </Foot>
  <Pop at={at("tiny")}><T x={820} y={120} size={92} color="#fde68a" stroke rotate={-2}>Tiny diggers!</T></Pop>
  <Bang at={dg} x={1560} y={280} size={100} color="#fed7aa">Dig, dig!</Bang>
  <Pop at={at("stop")}><T x={1560} y={440} size={72} bg="#475569" rotate={2}>He can't stop them!</T></Pop>
</>; };

// 59  Pip: "Tiny diggers? Who are they?"
const S59 = () => { const { at } = useLine(); return <>
  <Focus x={1300} y={560} to={1.5} tx={1250} ty={600}><Foot mt={{ look: [0.6, 0.7] }}>
    <Bobo x={1620} size={0.58} mood="thinking" face="left" look={[-0.8, 0.2]} />
    <Pip x={1380} size={0.5} mood="thinking" pose="think" face="left" look={[-0.8, 0.2]} />
  </Foot></Focus>
  <Pop at={at("tiny")}><T x={560} y={180} size={96} color="#fde68a" stroke rotate={-2}>Tiny diggers?</T></Pop>
  <Pop at={at("who")}><T x={560} y={350} size={90} bg="#7c3aed" rotate={2}>Who are they?</T></Pop>
</>; };

// 60  "Just then, a grey bunny popped out of a tunnel. It was Rocky!"
const S60 = () => { const { at, frame } = useLine(); const po = at("popped"); const [rx, ry] = bx(2); const up = frame >= po ? ease(frame, po, 14) : 0; return <>
  <Focus x={rx + 150} y={GY - 120} to={1.5} tx={960} ty={560}><Foot mt={{ look: [0.3, 1] }}>
    <div style={{ position: "absolute", left: rx - 70, top: ry - 160, width: 140, height: 160, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: -(rx - 70), top: -(ry - 160), width: W, height: H }}><Rocky x={rx} y={ry + 200 - up * 200} size={0.34} mood="excited" pose="wave" look={[0.7, -0.2]} /></div>
    </div>
    <Pip x={1400} size={0.5} mood={frame >= po ? "surprised" : "thinking"} face="left" look={[-0.8, 0.1]} jump={at("rocky")} />
    <Bobo x={1640} size={0.56} mood={frame >= po ? "surprised" : "thinking"} face="left" look={[-0.8, 0.1]} />
  </Foot></Focus>
  <Bang at={po} x={600} y={200} size={110}>POP!</Bang>
  <Pop at={at("rocky")}><T x={1100} y={150} size={104} color="#e5e7eb" stroke rotate={2}>It's Rocky!</T></Pop>
</>; };

// 61  Rocky: "Hi, Pip! Hi, Bobo! Do you like my burrow? I dug it myself!"
const S61 = () => { const { at, frame } = useLine(); const [rx, ry] = bx(2); const out = ease(frame, 0, 20); return <>
  <Focus x={rx + 250} y={GY - 150} to={1.45} tx={900} ty={540}><Foot mt={{ look: [0.3, 1] }}>
    <Rocky x={mix(rx, rx + 180, out)} y={GY + 2} size={0.46} mood="excited" pose={frame >= at("dug") ? "cheer" : frame >= at("burrow") ? "point" : "wave"} face={frame >= at("burrow") && frame < at("dug") ? "left" : "right"} look={[0.7, -0.2]} />
    <Pip x={1400} size={0.5} mood="excited" pose="wave" face="left" look={[-0.8, 0.1]} />
    <Bobo x={1640} size={0.56} mood="happy" face="left" look={[-0.8, 0.1]} />
  </Foot></Focus>
  <Pop at={at("burrow")}><T x={560} y={130} size={92} bg="#92400e" rotate={-2}>My burrow!</T></Pop>
  <Pop at={at("dug")}><T x={560} y={280} size={88} color="#fde68a" stroke rotate={2}>I dug it myself!</T></Pop>
</>; };

// 62  Mountain: "You see? Bunnies have the strongest digging paws of all."
const S62 = () => { const { at } = useLine(); const pw = at("paws"); return <>
  <Foot mt={{ look: [0.5, 0.9], mood: "proud" }}>
    <Rocky x={MX + 430} size={0.46} mood="excited" pose="cheer" look={[-0.4, -0.6]} />
    <Pip x={1400} size={0.5} mood="surprised" face="left" look={[-0.8, -0.6]} />
    <Bobo x={1640} size={0.56} mood="happy" face="left" look={[-0.8, -0.6]} />
  </Foot>
  <Pop at={at("bunnies")}><T x={820} y={120} size={96} color="#fbcfe8" stroke rotate={-2}>Bunnies!</T></Pop>
  <Pop at={pw}><T x={1340} y={230} size={70} bg="#16a34a" rotate={2}>The strongest digging paws!</T></Pop>
</>; };

// 63  "Pip looked at her own little paws. Her ears popped up tall."
const S63 = () => { const { at, frame } = useLine(); const pp = at("popped"); const tilt = frame >= pp ? 50 * (1 - ease(frame, pp, 12)) - 8 : 50; return <>
  <Focus x={1400} y={600} to={2.1} tx={960} ty={620}><Foot mt={{ look: [0.6, 0.8] }}>
    <Pip x={1400} size={0.5} mood={frame >= pp ? "excited" : "thinking"} arms={frame < pp ? [60, 60] : [150, 150]} face="left" look={frame < pp ? [0, 1] : [0, -0.3]} earTilt={tilt} jump={pp} />
  </Foot></Focus>
  <Pop at={at("paws")}><T x={440} y={200} size={90} color="#fbcfe8" stroke rotate={-2}>Little paws...</T></Pop>
  <Pop at={pp}><T x={1500} y={200} size={96} color="#fde047" stroke rotate={2}>Ears up!</T></Pop>
  <Sparkles x={960} y={420} at={pp} spread={260} count={8} color="#fef08a" />
</>; };

// 64  Pip: "I'm a bunny too! I can dig!"
const S64 = () => { const { at, frame } = useLine(); const dg = at("dig"); return <>
  <Focus x={1400} y={560} to={1.5} tx={1200} ty={600}><Foot mt={{ look: [0.6, 0.8], mood: "proud" }}>
    <Pip x={1380} size={0.5} mood="excited" pose={frame >= dg ? "cheer" : "point"} face="left" look={[-0.6, -0.4]} jump={dg} />
    <Rocky x={1130} size={0.46} mood="excited" pose="cheer" look={[0.8, -0.2]} />
  </Foot></Focus>
  <Pop at={at("bunny")}><T x={560} y={180} size={96} color="#fbcfe8" stroke rotate={-2}>I'm a bunny too!</T></Pop>
  <Bang at={dg} x={560} y={360} size={130}>I CAN DIG!</Bang>
</>; };

// 65  Mountain: "Everyone is strong in their own special way, little one."
const S65 = () => { const { at } = useLine(); const sp = at("special"); return <>
  <Foot mt={{ look: [0.6, 0.8], mood: "proud" }}>
    <Rocky x={1170} size={0.44} mood="happy" look={[-0.4, -0.6]} />
    <Pip x={1400} size={0.5} mood="happy" face="left" look={[-0.8, -0.7]} />
    <Bobo x={1640} size={0.56} mood="happy" face="left" look={[-0.8, -0.6]} />
  </Foot>
  <Pop at={at("everyone")}><T x={1450} y={150} size={84} bg="#db2777" rotate={-2}>Everyone is strong</T></Pop>
  <Pop at={sp}><T x={1450} y={310} size={88} color="#fde047" stroke rotate={2}>in a special way!</T></Pop>
  <Sparkles x={960} y={300} at={sp} spread={700} count={14} color="#fef08a" />
</>; };

// 66  Mountain: "The sun shines, the cloud rains, the wind blows, and I stand tall."
const Badge: React.FC<{ x: number; at: number; label: string; c: string; children: React.ReactNode }> = ({ x, at, label, c, children }) => <Pop at={at}>
  <div style={{ position: "absolute", left: x - 190, top: 110, width: 380, height: 470, borderRadius: 48, background: "rgba(255,255,255,0.88)", border: `9px solid ${c}`, boxShadow: "0 12px 0 rgba(30,27,75,0.18)" }} />
  <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H }}>{children}</div>
  <T x={x} y={520} size={62} color={c} stroke>{label}</T>
</Pop>;
const S66 = () => { const { at } = useLine(); return <>
  <Foot mt={{ look: [0, 0.6], mood: "proud" }} />
  <div style={{ ...FULL, background: "rgba(255,247,237,0.35)" }} />
  <Badge x={300} at={at("sun")} label="Shines!" c="#f59e0b"><Sun x={300} y={320} r={90} /></Badge>
  <Badge x={740} at={at("cloud")} label="Rains!" c="#3b82f6"><CloudC x={740} y={300} s={0.5} rain={1} /></Badge>
  <Badge x={1180} at={at("wind")} label="Blows!" c="#0ea5e9"><WindC x={1220} y={310} s={0.6} blow={1} /></Badge>
  <Badge x={1620} at={at("stand")} label="Stands tall!" c="#4f46e5"><Mountain x={1620} y={450} s={0.3} doors={0} /></Badge>
</>; };

// 67  Mountain: "And you? You can dig!"
const S67 = () => { const { at, frame } = useLine(); const dg = at("dig"); const digging = frame >= dg; return <>
  <Focus x={1300} y={600} to={1.6} tx={1100} ty={600}><Foot mt={{ look: [0.7, 0.8], mood: "proud" }}>
    <Dirt x={1300} y={GY} on={digging} n={10} spread={0.8} dir={-1} />
    <Pip x={1300} size={0.5} mood="excited" arms={digging ? [40 + Math.sin(frame / 2) * 40, 40 + Math.cos(frame / 2) * 40] : undefined} pose="point" face="left" look={[-0.6, digging ? 0.6 : -0.6]} />
  </Foot></Focus>
  <Pop at={at("you")}><T x={520} y={180} size={100} color="#fbcfe8" stroke rotate={-2}>And you?</T></Pop>
  <Bang at={dg} x={520} y={360} size={140}>DIG!</Bang>
</>; };

// 68  Pip: "Thank you, Old Mountain! Let's go home, Bobo!"
const S68 = () => { const { at, frame } = useLine(); return <>
  <Foot mt={{ look: [0.6, 0.8], mood: "happy" }}>
    <Rocky x={1130} size={0.44} mood="happy" pose="wave" look={[0.8, -0.2]} />
    <Pip x={1400} size={0.5} mood="excited" pose={frame < at("home") ? "wave" : "point"} face={frame < at("home") ? "left" : "right"} look={[-0.8, -0.7]} />
    <Bobo x={1640} size={0.56} mood="happy" face="left" pose="wave" look={[-0.8, -0.6]} />
  </Foot>
  <Pop at={at("thank")}><T x={1500} y={150} size={92} bg="#db2777" rotate={-2}>Thank you!</T></Pop>
  <Hearts x={900} y={400} at={at("thank")} count={6} />
  <Pop at={at("home")}><T x={1500} y={310} size={84} color="#fed7aa" stroke rotate={2}>Let's go home!</T></Pop>
</>; };

// 69  "They hurried home, as the sky turned pink and orange."
const S69 = () => { const { at, frame } = useLine(); return <>
  <Trail t="dusk" scroll={frame * 6}>
    <Bobo x={1060} size={0.6} walk mood="happy" look={[0.6, -0.2]} face="right" />
    <Pip x={1320} size={0.5} walk mood="excited" look={[0.7, -0.3]} />
  </Trail>
  <Pop at={at("hurried")}><T x={520} y={130} size={92} color="#fff7ed" stroke rotate={-2}>Hurry home!</T></Pop>
  <Pop at={at("pink")}><T x={520} y={280} size={80} bg="#db2777" rotate={2}>Pink and orange sky</T></Pop>
</>; };

// 70  "Granny was in the garden, next to the little apple tree."
const S70 = () => { const { at } = useLine(); return <>
  <Garden t="dusk" tree="pot" treeX={1120} hard>
    <Granny x={1380} mood="happy" look={[-0.8, 0.3]} face="left" at={at("granny")} />
  </Garden>
  <Pop at={at("granny")}><T x={560} y={130} size={92} color="#fff7ed" stroke rotate={-2}>Back at the garden</T></Pop>
  <Pop at={at("apple")}><T x={560} y={280} size={80} bg="#16a34a" rotate={2}>The little apple tree</T></Pop>
</>; };

// 71  Granny: "Oh dear. This ground is so hard!"
const S71 = () => { const { at, frame } = useLine(); const hd = at("hard"); const poke = frame >= hd && frame < hd + 24 ? Math.abs(Math.sin(((frame - hd) / 24) * Math.PI * 2)) : 0; return <>
  <Z z={[1100, 560, 1.5, 560]}><Garden t="dusk" tree="pot" treeX={1500} hard shovel={false}>
    <Shovel x={SPOT[0] + 40} y={SPOT[1] - 10 - poke * 30} s={0.78} lean={-14} />
    <Granny x={1230} mood={frame >= at("oh") ? "worried" : "happy"} arms={[70, 80]} face="left" look={[-0.6, 0.6]} />
  </Garden></Z>
  <Pop at={at("oh")}><T x={560} y={130} size={96} color="#fff7ed" stroke rotate={-2}>Oh dear!</T></Pop>
  <Bang at={hd} x={560} y={350} size={120} color="#d6d3d1" rot={4}>CLONK!</Bang>
  <Pop at={hd}><T x={560} y={520} size={76} bg="#57534e" rotate={-2}>So hard!</T></Pop>
</>; };

// 72  Pip: "Don't worry, Granny! I know someone strong enough!"
const S72 = () => { const { at, frame } = useLine(); const sm = at("someone"); return <>
  <Z z={[960, 560, 1.35, 560]}><Garden t="dusk" tree="pot" treeX={1500} hard>
    <Granny x={1250} mood="surprised" face="left" look={[-0.8, 0]} />
    <Pip x={780} size={0.52} mood="excited" pose={frame >= sm ? "cheer" : "wave"} jump={at("strong")} look={[0.8, -0.3]} />
    <Bobo x={520} size={0.58} mood="happy" look={[0.8, -0.2]} />
  </Garden></Z>
  <Pop at={at("worry")}><T x={1500} y={170} size={88} bg="#db2777" rotate={-2}>Don't worry!</T></Pop>
  <Pop at={at("strong")}><T x={1500} y={330} size={84} color="#fde047" stroke rotate={2}>Someone strong!</T></Pop>
</>; };

// 73  "Pip dug with her quick little paws. Dig, dig, dig!"
const S73 = () => { const { at, frame } = useLine(); const dg = at("dug"); const d = frame >= dg ? ease(frame, dg, 120) * 0.7 : 0; const on = frame >= dg; return <>
  <Focus x={SPOT[0]} y={GY - 40} to={1.9} tx={960} ty={620}><Garden t="dusk" tree="pot" treeX={1500} hole={d} shovel={false}>
    <Dirt x={SPOT[0]} y={SPOT[1] - 20} on={on} n={12} spread={0.9} />
    <Pip x={SPOT[0] - 150} y={GY + 24} size={0.5} mood="excited" arms={on ? [70 + Math.sin(frame / 1.8) * 45, 70 + Math.cos(frame / 1.8) * 45] : undefined} look={[0.6, 0.8]} />
  </Garden></Focus>
  <Bang at={at("dig")} x={400} y={200} size={110}>Dig!</Bang>
  <Bang at={at("dig", 2)} x={960} y={150} size={120} rot={4}>Dig!</Bang>
  <Bang at={at("dig", 3)} x={1520} y={200} size={130}>DIG!</Bang>
</>; };

// 74  "Dirt flew everywhere! Bobo giggled."
const S74 = () => { const { at, frame } = useLine(); return <>
  <Z z={[900, 560, 1.35, 580]}><Garden t="dusk" tree="pot" treeX={1500} hole={0.7 + ease(frame, 0, 60) * 0.2} shovel={false}>
    <Dirt x={SPOT[0]} y={SPOT[1] - 20} n={18} spread={1.2} />
    <Pip x={SPOT[0] - 150} y={GY + 24} size={0.5} mood="excited" arms={[70 + Math.sin(frame / 1.8) * 45, 70 + Math.cos(frame / 1.8) * 45]} look={[0.6, 0.8]} />
    <Bobo x={560} size={0.6} mood="excited" pose={frame >= at("giggled") ? "cover" : "open"} look={[0.8, 0]} />
  </Garden></Z>
  <Pop at={at("everywhere")}><T x={1500} y={170} size={92} color="#fed7aa" stroke rotate={-2}>Dirt everywhere!</T></Pop>
  <Bang at={at("giggled")} x={1500} y={340} size={100} color="#fde68a" rot={4}>Hee hee!</Bang>
</>; };

// 75  "And soon, there was a perfect hole for the apple tree."
const S75 = () => { const { at, frame } = useLine(); const pf = at("perfect"); return <>
  <Z z={[SPOT[0], GY - 40, 1.6, 600]}><Garden t="dusk" tree="pot" treeX={1380} hole={1} shovel={false}>
    <Pip x={SPOT[0] - 190} y={GY + 24} size={0.5} mood="excited" pose={frame >= pf ? "cheer" : "idle"} look={[0.7, 0.5]} jump={pf} />
  </Garden></Z>
  <Sparkles x={960} y={650} at={pf} spread={260} count={10} color="#fef08a" />
  <Pop at={pf}><T x={960} y={170} size={110} color="#fde047" stroke rotate={-2}>A perfect hole!</T></Pop>
</>; };

// 76  Granny: "Pip! You're so strong!"
const S76 = () => { const { at } = useLine(); return <>
  <Z z={[1000, 540, 1.35, 560]}><Garden t="dusk" tree="pot" treeX={1500} hole={1} shovel={false}>
    <Pip x={760} size={0.52} mood="excited" look={[0.8, -0.4]} />
    <Granny x={1200} mood="excited" pose="open" face="left" look={[-0.8, 0.2]} />
  </Garden></Z>
  <Hearts x={980} y={420} at={at("pip")} count={7} />
  <Pop at={at("strong")}><T x={980} y={170} size={110} color="#fde047" stroke rotate={-2}>So strong!</T></Pop>
</>; };

// 77  Pip: "I'm strong in my own special way!"
const S77 = () => { const { at, frame } = useLine(); const sp = at("special"); return <>
  <Focus x={760} y={560} to={1.8} tx={960} ty={620}><Garden t="dusk" tree="pot" treeX={1500} hole={1} shovel={false}>
    <Pip x={760} size={0.52} mood="excited" pose={frame >= sp ? "cheer" : "open"} jump={sp} look={[0, -0.3]} />
  </Garden></Focus>
  <Pop at={at("strong")}><T x={440} y={200} size={92} color="#fbcfe8" stroke rotate={-2}>I'm strong</T></Pop>
  <Pop at={sp}><T x={1480} y={200} size={92} bg="#db2777" rotate={2}>in my special way!</T></Pop>
  <Sparkles x={960} y={400} at={sp} spread={300} count={10} color="#fef08a" />
</>; };

// 78  "Together they planted the tree, and Bobo watered it. Slosh, slosh!"
const S78 = () => { const { at, frame } = useLine(); const wt = at("watered"); return <>
  <Z z={[1000, 540, 1.3, 560]}><Garden t="dusk" tree="ground" shovel={false} can={false}>
    <Pip x={800} size={0.52} mood="excited" look={[0.8, -0.2]} />
    <Granny x={1250} mood="happy" face="left" look={[-0.8, -0.2]} />
    <Bobo x={620} size={0.6} mood="happy" pose="hold" look={[0.7, 0.2]} />
    <Can x={700} y={GY - 200} s={0.7} pour={frame >= wt ? 1 : 0} />
  </Garden></Z>
  <Pop at={at("together")}><T x={1500} y={170} size={92} bg="#16a34a" rotate={-2}>Planted together!</T></Pop>
  <Bang at={at("slosh")} x={1500} y={340} size={110} color="#93c5fd" rot={4}>Slosh, slosh!</Bang>
</>; };

// 79  Bobo: "Everyone is strong in their own special way. So be proud of being you!"
const S79 = () => { const { at, frame } = useLine(); const pr = at("proud"); return <>
  <Garden t="dusk" tree="ground" shovel={false} can={false}>
    <Bobo x={520} size={0.66} mood="excited" pose={frame >= pr ? "cheer" : "open"} look={[0.6, -0.2]} />
    <Pip x={800} size={0.52} mood="excited" pose={frame >= pr ? "cheer" : "idle"} look={[-0.4, -0.3]} />
    <Granny x={1250} mood="happy" face="left" look={[-0.8, -0.2]} />
  </Garden>
  <Pop at={at("everyone")}><T x={1100} y={150} size={80} bg="#db2777" rotate={-2}>Everyone is strong in their own way!</T></Pop>
  <Pop at={pr}><T x={1100} y={320} size={120} color="#fde047" stroke rotate={2}>Be proud of YOU!</T></Pop>
  <Sparkles x={1100} y={320} at={pr} spread={420} count={12} color="#fef08a" />
</>; };

// 80  Bobo: "So, little explorers... what is YOUR special strength?"
const S80 = () => { const { at, frame, dur } = useLine(); return <>
  <Focus x={1200} y={500} to={1.12 - 0.12 * ease(frame, 0, dur)} tx={1100} ty={520}><Tiny p={1} pip={{ mood: "excited", pose: "cheer" }} bobo={{ mood: "happy", pose: "open" }} /></Focus>
  <Pop at={at("explorers")}><T x={1480} y={130} size={80} bg="#2563eb" rotate={-2}>Little explorers...</T></Pop>
  <Pop at={at("strength")}><T x={1480} y={300} size={92} color="#fde047" stroke rotate={2}>What's YOUR strength?</T></Pop>
</>; };

// 81  Bobo: "Bye-bye, little explorers! See you in the next story!"
const S81 = () => { const { at, sec } = useLine(); return <>
  <Garden t="dusk" tree="ground" shovel={false} can={false}>
    <Bobo x={480} size={0.66} mood="excited" pose="wave" look={[0.4, -0.1]} />
    <Pip x={760} size={0.52} mood="excited" pose="wave" look={[0, -0.2]} />
  </Garden>
  <TitleSign x={1250} y={250} scale={0.8} at={sec(0.05)} />
  <Pop at={at("bye-bye")}><T x={1250} y={500} size={96} bg="#db2777" rotate={-2}>Bye-bye!</T></Pop>
</>; };

/* ---------- YouTube thumbnail art (no text; fallback if the poster picture fails) ---------- */
const ThumbArt: React.FC = () => <Tiny p={1} bobo={false} pip={{ mood: "surprised", size: 0.62 }} />;

export default episode({
  id: "x17",
  timing,
  world: "story",
  wide: true,
  accent: "#2563eb",
  flags: {},
  thumb: { art: ThumbArt, title: "Who is the strongest?", sub: "You'll never guess!", side: "right", color: "#fde047",
    poster: { img: "thumbart/x17.png", sign: "Pip & the|*STRONGEST*|of All", hook: "Sun? Cloud?|Wind?|*WHO?*", tag: "A Panchatantra|Tale", signX: 1400, signY: 230, hookX: 1560, hookY: 700 } },
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27, S28, S29,
    S30, S31, S32, S33, S34, S35, S36, S37, S38, S39, S40, S41, S42, S43, S44, S45, S46, S47, S48, S49, S50, S51, S52, S53, S54, S55, S56, S57, S58, S59,
    S60, S61, S62, S63, S64, S65, S66, S67, S68, S69, S70, S71, S72, S73, S74, S75, S76, S77, S78, S79, S80, S81],
});
