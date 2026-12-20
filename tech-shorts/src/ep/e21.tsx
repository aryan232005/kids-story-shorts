// e21: Mimi and the Star Pond  (9:16 Short, daily run 2026-12-20; the long version is x05)
// "Have you ever had a big idea... that nobody heard?" Shooting Star Night, but a giant oak tree hides the sky. Rocky jumps
// (leaves), Pip stretches her ears (leaves), Bobo's binoculars show one giant leaf; everyone giggles. Mimi's small voice gets
// lost twice; her ears droop. She takes a big, deep breath: "Friends! I have an idea!" Everyone stops and listens: the meadow
// pond, no trees, and the water is a mirror for the sky. Stars up high, stars down low... zip! A shooting star in both.
// Place (new): Bobo's back garden at NIGHT + the meadow pond under the stars. Hook: Question. Style: storybook pastel.
// Lesson: your ideas matter, so say them out loud; good friends listen. Props imported from the long video (x05).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import timing from "../timing/e21.json";
import { episode, useLine, Character, Icon, Txt, Sparkles, Hearts, Shake, Show, Pop, Move, ease, GROUND } from "../kit";
import type { Mood, Pose } from "../kit";
import { StarField, Moon, ShootingStar, Binocs, Glow, BigLeaf, SleepyBird } from "./x05";
import type { P } from "./x05";
import { Sit } from "./x04";

const FULL: React.CSSProperties = { position: "absolute", inset: 0 };
const G = GROUND, W = 1080, H = 1920;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const rnd = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
type Who = Partial<{ x: number; y: number; size: number; mood: Mood; pose: Pose; look: P; face: "left" | "right"; holding: string; walk: boolean; jump: number; at: number; out: number; arms: [number, number]; earTilt: number }>;
const Mimi: React.FC<Who> = (p) => <Character id="mimi" x={780} y={G} size={0.8} {...p} />;
const Bobo: React.FC<Who> = (p) => <Character id="bobo" x={250} y={G} size={0.72} {...p} />;
const Pip: React.FC<Who> = (p) => <Character id="pip" x={470} y={G} size={0.66} {...p} />;
const Rocky: React.FC<Who> = (p) => <Character id="rocky" x={540} y={G} size={0.7} {...p} />;
const SKY = "linear-gradient(180deg, #0b1340 0%, #1e1b6b 55%, #3730a3 100%)";

/* ---------- the places (9:16) ---------- */
const CROWN9: [number, number, number][] = [[120, 260, 170], [300, 190, 190], [520, 220, 210], [740, 180, 190], [940, 250, 170], [200, 430, 170], [420, 450, 190], [660, 440, 190], [880, 450, 170], [540, 330, 200], [80, 560, 120], [1000, 560, 120]];
/** Bobo's back garden at night (9:16): stars peeking at the sides, the giant oak's crown over the top, a fence + gate (right). */
const Garden9: React.FC<{ gate?: number }> = ({ gate = 0 }) => {
  const f = useCurrentFrame(); const sw = Math.sin(f / 50) * 4;
  return <AbsoluteFill>
    <div style={{ ...FULL, background: SKY }} />
    <StarField x0={0} y0={170} w={W} h={900} n={60} seed={4} />
    <svg width={W} height={H} style={FULL}>
      <path d={`M-50 ${G - 130} Q300 ${G - 220} 560 ${G - 140} Q820 ${G - 200} 1130 ${G - 130} V${H} H-50 Z`} fill="#1f5135" />
      <path d={`M-50 ${G - 60} Q540 ${G - 90} 1130 ${G - 60} V${H} H-50 Z`} fill="#166534" />
      {Array.from({ length: 20 }, (_, i) => { const gx = rnd(i + 40) * W, gy = G - 40 + rnd(i + 70) * 110; return <path key={i} d={`M${gx - 9} ${gy} l5 -18 l5 13 l5 -16 l5 21`} fill="#15803d" stroke="#14532d" strokeWidth={2} />; })}
      {[860, 930, 1060].map((fx) => <rect key={fx} x={fx - 12} y={G - 150} width={24} height={150} rx={6} fill="#d6a46c" stroke="#78350f" strokeWidth={4} />)}
      <rect x={840} y={G - 110} width={110} height={16} fill="#d6a46c" stroke="#78350f" strokeWidth={4} />
      <g transform={`translate(950 0) scale(${1 - gate * 0.75} 1) translate(-950 0)`}><rect x={950} y={G - 140} width={100} height={130} rx={10} fill="none" stroke="#d6a46c" strokeWidth={12} /></g>
      <path d={`M470 ${G + 6} Q490 ${G - 300} 480 ${G - 520} L600 ${G - 520} Q590 ${G - 300} 620 ${G + 6} Z`} fill="#5b3a1e" stroke="#2e1a0b" strokeWidth={7} />
      <g transform={`translate(${sw} 0)`}>
        {CROWN9.map(([cx, cy, r], i) => <circle key={`d${i}`} cx={cx} cy={cy + 14} r={r} fill="#0f3d22" />)}
        {CROWN9.map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r - 6} fill={i % 3 === 0 ? "#166534" : i % 3 === 1 ? "#15803d" : "#14532d"} />)}
        {Array.from({ length: 34 }, (_, i) => { const [cx, cy, r] = CROWN9[i % CROWN9.length]; const a = rnd(i) * Math.PI * 2, d = rnd(i + 5) * r * 0.75; return <ellipse key={`l${i}`} cx={cx + Math.cos(a) * d} cy={cy + Math.sin(a) * d} rx={20} ry={11} transform={`rotate(${rnd(i + 2) * 180} ${cx + Math.cos(a) * d} ${cy + Math.sin(a) * d})`} fill="#22c55e" opacity={0.55} />; })}
      </g>
    </svg>
  </AbsoluteFill>;
};

const PC9: P = [540, 1030];
const PRX9 = 380, PRY9 = 66;
const refl9 = ([x, y]: P): P => [PC9[0] + (x - PC9[0]) * 0.8, PC9[1] + PRY9 * 0.9 - clamp01((y - 170) / 700) * PRY9 * 1.75];
/** The meadow pond at night (9:16): huge starry sky, moon, pond mirroring the stars. shoot = local frames of shooting stars. */
const Pond9: React.FC<{ shoot?: number[] }> = ({ shoot = [] }) => {
  const f = useCurrentFrame();
  const SS: [P, P][] = [[[1000, 260], [380, 640]], [[860, 200], [300, 460]]];
  return <AbsoluteFill>
    <div style={{ ...FULL, background: SKY }} />
    <StarField x0={0} y0={170} w={W} h={900} n={110} seed={12} size={1.1} />
    <Moon x={200} y={330} r={70} />
    {shoot.map((a, i) => <ShootingStar key={i} from={SS[i % 2][0]} to={SS[i % 2][1]} at={a} width={12} />)}
    <svg width={W} height={H} style={FULL}>
      <path d={`M-50 ${G - 330} Q300 ${G - 420} 600 ${G - 340} Q860 ${G - 400} 1130 ${G - 330} V${H} H-50 Z`} fill="#1f4d3a" />
      <path d={`M-50 ${G - 300} Q540 ${G - 330} 1130 ${G - 300} V${H} H-50 Z`} fill="#166534" />
      <defs><clipPath id="pond9"><ellipse cx={PC9[0]} cy={PC9[1]} rx={PRX9 - 8} ry={PRY9 - 6} /></clipPath></defs>
      <ellipse cx={PC9[0]} cy={PC9[1] + 4} rx={PRX9 + 12} ry={PRY9 + 10} fill="#14532d" />
      <ellipse cx={PC9[0]} cy={PC9[1]} rx={PRX9} ry={PRY9} fill="#252080" stroke="#312e81" strokeWidth={6} />
      <g clipPath="url(#pond9)">
        {Array.from({ length: 80 }, (_, i) => { const sx = rnd(i * 3 + 12) * W, sy = 170 + rnd(i * 7 + 25) * 900; const [rx, ry] = refl9([sx, sy]); const tw = 0.4 + 0.6 * Math.abs(Math.sin(f / 16 + i)); return <ellipse key={i} cx={rx + Math.sin(f / 20 + i) * 2} cy={ry} rx={i % 6 === 0 ? 10 : 5.5} ry={i % 6 === 0 ? 5 : 3} fill="#fef9c3" opacity={0.3 + tw * 0.7} />; })}
        <ellipse cx={refl9([200, 330])[0]} cy={refl9([200, 330])[1]} rx={46} ry={8} fill="#fef9c3" opacity={0.6} />
      </g>
      {Array.from({ length: 18 }, (_, i) => { const gx = rnd(i + 140) * W, gy = G - 10 + rnd(i + 170) * 70; return <path key={i} d={`M${gx - 9} ${gy} l5 -18 l5 13 l5 -16 l5 21`} fill="#15803d" stroke="#14532d" strokeWidth={2} />; })}
    </svg>
    <div style={{ ...FULL, clipPath: `ellipse(${PRX9 - 8}px ${PRY9 - 6}px at ${PC9[0]}px ${PC9[1]}px)` }}>
      {shoot.map((a, i) => <ShootingStar key={i} from={SS[i % 2][0]} to={SS[i % 2][1]} at={a} width={7} map={refl9} opacity={0.85} />)}
    </div>
  </AbsoluteFill>;
};

/** Friends sitting on the near bank, looking at the pond. */
const Bank9: React.FC<{ mimi?: Who; pip?: Who; bobo?: Who; rocky?: Who }> = ({ mimi = {}, pip = {}, bobo = {}, rocky = {} }) => <>
  <Character id="tula" x={900} y={G - 300} size={0.3} mood="happy" look={[-1, 0.2]} face="left" />
  <Glow x={70} y={G - 60} r={180} />
  <Icon name="lantern" x={60} y={G - 40} size={90} color="#fbbf24" />
  <Sit x={170} y={G + 40}><Bobo x={170} y={G + 40} size={0.52} mood="happy" look={[0.6, -0.6]} {...bobo} /></Sit>
  <Sit x={340} y={G + 50}><Mimi x={340} y={G + 50} size={0.54} mood="happy" look={[0.6, -0.6]} {...mimi} /></Sit>
  <Sit x={750} y={G + 50}><Pip x={750} y={G + 50} size={0.5} mood="happy" look={[-0.6, -0.6]} face="left" {...pip} /></Sit>
  <Sit x={920} y={G + 40}><Rocky x={920} y={G + 40} size={0.52} mood="happy" look={[-0.6, -0.6]} face="left" {...rocky} /></Sit>
</>;

/** Close-up bringing (x, y) toward (tx, ty) at scale `to` (never showing past the frame). */
const Focus: React.FC<{ x: number; y: number; to: number; tx?: number; ty?: number; at?: number; dur?: number; children: React.ReactNode }> = ({ x, y, to, tx = 540, ty = 820, at = 0, dur = 1, children }) => {
  const f = useCurrentFrame(); const e = ease(f, at, dur); const s = 1 + (to - 1) * e;
  const cl = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
  const dx = cl(x + (tx - x) * e, W - (W - x) * s, x * s), dy = cl(y + (ty - y) * e, H - (H - y) * s, y * s);
  return <AbsoluteFill style={{ transform: `translate(${dx - x}px, ${dy - y}px) scale(${s})`, transformOrigin: `${x}px ${y}px` }}>{children}</AbsoluteFill>;
};

/** Mimi's idea bulb in a thought bubble (size s 0..1 shrinks it). */
const IdeaBubble: React.FC<{ x: number; y: number; at?: number; s?: number; q?: boolean }> = ({ x, y, at = 0, s = 1, q }) => {
  const f = useCurrentFrame(); if (f < at) return null; const p = clamp01((f - at) / 10);
  return <div style={{ ...FULL, opacity: p }}>
    {[0, 1].map((k) => <div key={k} style={{ position: "absolute", left: x - 150 + k * 50, top: y + 160 + k * 60, width: 44 - k * 14, height: 44 - k * 14, borderRadius: "50%", background: "#eef2ff", border: "6px solid #c7d2fe" }} />)}
    <div style={{ position: "absolute", left: x - 190, top: y - 150, width: 380, height: 300, borderRadius: 150, background: "#eef2ff", border: "8px solid #c7d2fe", transform: `scale(${0.7 + 0.3 * p})` }} />
    <Icon name="bulb" x={x} y={y} size={190 * s} color="#facc15" rotate={Math.sin(f / 18) * 6} />
    {q && <Icon name="question" x={x + 110} y={y - 70} size={80} color="#a78bfa" rotate={14} />}
  </div>;
};

/** The opening picture (also the last scene, for the loop): Mimi under the giant oak with her big idea. */
const Opening: React.FC<{ mood?: Mood; children?: React.ReactNode }> = ({ mood = "thinking", children }) => {
  const { sec } = useLine();
  return <>
    <Garden9 />
    <Mimi x={360} size={1} mood={mood} pose="think" look={[0.7, -0.5]} at={sec(0.02)} />
    <IdeaBubble x={770} y={760} at={sec(0.05)} q />
    {children}
  </>;
};

/* ---------- scenes ---------- */

// 0  Mimi: "Have you ever had a big idea... that nobody heard?"  (hook: Question)
const S0 = () => { const { at, sec } = useLine(); return (
  <Opening>
    <Txt x={540} y={300} size={110} bg="#7c3aed" rotate={-3} at={sec(0.05)}>A big idea...</Txt>
    <Pop at={at("nobody")}><Txt x={540} y={440} size={70} color="#fde047" stroke rotate={2}>...that nobody heard?</Txt></Pop>
  </Opening>
); };

// 1  "It was Shooting Star Night, but a giant oak tree hid the sky."
const S1 = () => { const { at, frame } = useLine(); return <>
  <Garden9 />
  <Bobo x={230} mood={frame >= at("hid") ? "worried" : "excited"} look={[0.3, -1]} />
  <Pip x={430} mood={frame >= at("hid") ? "worried" : "excited"} look={[0.3, -1]} />
  <Rocky x={640} mood={frame >= at("hid") ? "worried" : "excited"} look={[-0.3, -1]} face="left" />
  <Mimi x={850} size={0.68} mood={frame >= at("hid") ? "worried" : "happy"} look={[-0.3, -1]} face="left" />
  <Pop at={at("shooting")}><Txt x={540} y={330} size={84} bg="#1d4ed8" rotate={-3}>Shooting Star Night!</Txt></Pop>
  <Pop at={at("giant")}><Txt x={540} y={480} size={84} color="#fde047" stroke rotate={3}>But a giant tree!</Txt></Pop>
</>; };

// 2  "Rocky jumped. Boing! Boing! All he saw was leaves."
const S2 = () => { const { at, frame } = useLine(); const b = [at("boing"), at("boing", 2)];
  const y = b.reduce((acc, s, i) => acc + (frame >= s && frame < s + 30 ? -Math.sin(((frame - s) / 30) * Math.PI) * (220 + i * 160) : 0), 0) + (frame >= at("jumped") && frame < b[0] ? -Math.sin(clamp01((frame - at("jumped")) / 24) * Math.PI) * 120 : 0); return <>
  <Garden9 />
  <SleepyBird x={760} y={640} s={1} />
  <div style={{ ...FULL, transform: `translateY(${y}px)` }}><Rocky x={540} size={0.8} mood="excited" pose="cheer" look={[0, -0.8]} earTilt={20} /></div>
  {b.map((s, i) => <Show key={i} at={s}><Shake at={s} dur={14}><Txt x={i ? 820 : 260} y={i ? 860 : 780} size={100} color="#cbd5e1" stroke rotate={i * 8 - 4}>Boing!</Txt></Shake></Show>)}
  <Pop at={at("leaves")}><Txt x={540} y={300} size={84} bg="#15803d" rotate={-2}>Just leaves!</Txt></Pop>
</>; };

// 3  Mimi: "Um... I know a place..."  (tiny voice)
const S3 = () => { const { at } = useLine(); return <>
  <Garden9 />
  <Rocky x={300} size={0.7} mood="excited" look={[0, -0.8]} jump={at("know")} />
  <Mimi x={760} size={0.86} mood="thinking" pose="open" look={[-1, 0]} face="left" />
  <Pop at={at("um")}><Txt x={760} y={430} size={64} bg="#6366f1" rotate={3}>um...</Txt></Pop>
  <Pop at={at("place")}><Txt x={680} y={540} size={64} bg="#a78bfa" rotate={-2}>I know a place...</Txt></Pop>
</>; };

// 4  "Pip stretched her long ears up high. Still just leaves!"
const S4 = () => { const { at, frame } = useLine(); const t = ease(frame, at("stretched"), 40); const still = frame >= at("still"); return <>
  <Garden9 />
  <div style={{ ...FULL, transformOrigin: `540px ${G}px`, transform: `scale(${1 - t * 0.06}, ${1 + t * 0.22})` }}>
    <Pip x={540} size={0.84} mood={still ? "sad" : "thinking"} pose={still ? "shrug" : "cheer"} look={[0, -1]} earTilt={still ? 30 : -12} />
  </div>
  <Pop at={at("ears")}><Txt x={540} y={300} size={90} color="#f9a8d4" stroke rotate={-3}>Stretch!</Txt></Pop>
  <Pop at={at("still")}><Txt x={540} y={430} size={80} bg="#15803d" rotate={2}>Still just leaves!</Txt></Pop>
</>; };

// 5  "Bobo tried his binoculars. A giant leaf! Everyone giggled."  (binocular view, then giggles)
const S5 = () => { const { at, frame } = useLine(); const lf = at("giant"), gg = at("giggled"); return <>
  {frame < lf || frame >= gg ? <>
    <Garden9 />
    {frame < lf ? <>
      <Bobo x={540} size={0.86} mood="thinking" pose="cheer" arms={[150, 150]} look={[0.2, -1]} />
      <Binocs x={560} y={G - 520} s={0.8} rot={-12} />
    </> : <>
      <Bobo x={300} mood="excited" look={[1, 0]} />
      <Pip x={520} mood="excited" look={[1, 0]} />
      <Rocky x={740} mood="excited" pose="cheer" look={[-1, 0]} face="left" />
      <Txt x={540} y={470} size={110} color="#fde047" stroke rotate={-3}>Hee hee!</Txt>
    </>}
  </> : <>
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #166534 0%, #0f3d22 70%)" }} />
    <BigLeaf x={540} y={800} s={1.2} rot={-24 + Math.sin(frame / 30) * 4} />
    <svg width={W} height={H} style={FULL}><defs><mask id="bino9"><rect width={W} height={H} fill="white" /><circle cx={360} cy={800} r={300} fill="black" /><circle cx={720} cy={800} r={300} fill="black" /></mask></defs><rect width={W} height={H} fill="#0f172a" mask="url(#bino9)" /></svg>
    <Txt x={540} y={360} size={96} bg="#15803d" rotate={-3}>A giant leaf!</Txt>
  </>}
  <Pop at={at("binoculars")}><Txt x={540} y={260} size={72} bg="#ca8a04" rotate={2}>Binoculars!</Txt></Pop>
</>; };

// 6  Mimi: "Excuse me... maybe we could..."  (others still giggling, looking away)
const S6 = () => { const { at } = useLine(); return <>
  <Garden9 />
  <Bobo x={200} size={0.62} mood="excited" look={[-1, 0]} face="left" />
  <Rocky x={400} size={0.6} mood="excited" pose="cheer" look={[-1, -0.2]} face="left" />
  <Mimi x={780} size={0.86} mood="thinking" pose="open" look={[-1, 0]} face="left" />
  <Pop at={at("excuse")}><Txt x={720} y={430} size={64} bg="#6366f1" rotate={3}>excuse me...</Txt></Pop>
  <Pop at={at("maybe")}><Txt x={640} y={540} size={64} bg="#a78bfa" rotate={-2}>maybe we could...</Txt></Pop>
</>; };

// 7  "Nobody heard Mimi's tiny voice. Her ears drooped."  (close-up)
const S7 = () => { const { at, frame } = useLine(); const d = ease(frame, at("drooped"), 30); return <>
  <Focus x={540} y={G - 300} to={1.35} ty={980}>
    <Garden9 />
    <Mimi x={540} size={0.9} mood="sad" look={[0, 0.5]} earTilt={d * 45} />
  </Focus>
  <Pop at={at("nobody")}><Txt x={540} y={320} size={84} bg="#475569" rotate={-3}>Nobody heard...</Txt></Pop>
  <Pop at={at("drooped")}><Txt x={540} y={470} size={76} color="#c7d2fe" stroke rotate={2}>Droopy ears</Txt></Pop>
</>; };

// 8  "Then Mimi took a big, deep breath."
const S8 = () => { const { at, frame } = useLine(); const br = Math.sin(clamp01((frame - at("big") + 10) / 70) * Math.PI); return <>
  <Garden9 />
  <div style={{ ...FULL, transformOrigin: `540px ${G}px`, transform: `scale(${1 + br * 0.06}, ${1 + br * 0.1})` }}><Mimi x={540} size={0.92} mood="thinking" arms={[40 + br * 40, 40 + br * 40]} look={[0, -0.3]} /></div>
  <Pop at={at("breath")}><Txt x={540} y={420} size={96} bg="#0284c7" rotate={-3}>Breathe in...</Txt></Pop>
</>; };

// 9  Mimi: "Friends! I have an idea!"  (loud!)
const S9 = () => { const { at } = useLine(); return <>
  <Garden9 />
  <Mimi x={540} size={0.96} mood="excited" pose="cheer" look={[0, -0.2]} jump={at("idea")} />
  <Show at={at("friends")}><Shake at={at("friends")} dur={14}><Txt x={540} y={360} size={130} color="#fde047" stroke rotate={-3}>FRIENDS!</Txt></Shake></Show>
  <Pop at={at("idea")}><Txt x={540} y={520} size={96} bg="#7c3aed" rotate={2}>I have an idea!</Txt></Pop>
  <Sparkles x={540} y={900} at={at("idea")} spread={300} />
</>; };

// 10  "Everyone stopped and listened."  (cupping ears)
const S10 = () => { const { at } = useLine(); return <>
  <Garden9 />
  <Bobo x={200} size={0.64} mood="surprised" pose="think" look={[1, 0]} />
  <Pip x={390} size={0.6} mood="surprised" pose="think" look={[1, 0]} />
  <Rocky x={580} size={0.62} mood="surprised" pose="think" look={[1, 0]} />
  <Mimi x={840} size={0.76} mood="excited" look={[-1, 0]} face="left" />
  <Pop at={at("stopped")}><Txt x={540} y={380} size={96} bg="#dc2626" rotate={-3}>Stop...</Txt></Pop>
  <Pop at={at("listened")}><Txt x={540} y={530} size={96} color="#fde047" stroke rotate={3}>...and listen!</Txt></Pop>
  <Hearts x={840} y={850} at={at("listened")} count={3} />
</>; };

// 11  Mimi: "The meadow pond! No trees, and the water is a mirror for the sky!"  (Mimi's picture: sky above, mirror below)
const S11 = () => { const { at, frame } = useLine(); const m = ease(frame, at("mirror"), 40); return <>
  <Garden9 />
  <Mimi x={540} size={0.6} mood="excited" pose="open" look={[0, -0.8]} />
  <Pop at={at("pond")}><div style={{ position: "absolute", left: 110, top: 270, width: 860, height: 480, borderRadius: 60, overflow: "hidden", border: "10px solid #c7d2fe", background: "#0b1340" }}>
    <div style={{ position: "relative", width: 860, height: 480 }}>
      <div style={{ ...FULL, height: 240, background: SKY }} />
      <StarField x0={20} y0={10} w={820} h={215} n={26} seed={18} />
      <div style={{ position: "absolute", left: 0, top: 240, width: 860, height: 240, background: "#252080", transform: "scaleY(-1)", opacity: m }}>
        <div style={{ position: "relative", width: 860, height: 240 }}><StarField x0={20} y0={10} w={820} h={215} n={26} seed={18} color="#fde68a" /></div>
      </div>
      <div style={{ position: "absolute", left: 0, top: 236, width: 860, height: 8, background: "#a5b4fc", opacity: 0.7 }} />
    </div>
  </div></Pop>
  <Pop at={at("trees")}><Txt x={540} y={210} size={72} bg="#15803d" rotate={-2}>No trees!</Txt></Pop>
  <Pop at={at("mirror")}><Txt x={540} y={790} size={76} color="#fde047" stroke rotate={2}>A mirror for the sky!</Txt></Pop>
</>; };

// 12  "Stars up high, stars down low... then zip! A shooting star!"  (at the pond)
const S12 = () => { const { at, frame } = useLine(); const z = at("zip"); return <>
  <Pond9 shoot={[z]} />
  <Bank9 mimi={{ mood: frame >= z ? "excited" : "happy", look: frame >= at("low") ? [0.6, 0.3] : [0.4, -1] }} pip={{ mood: frame >= z ? "surprised" : "happy", look: frame >= at("low") ? [-0.6, 0.3] : [-0.4, -1] }} bobo={{ look: frame >= at("low") ? [0.6, 0.3] : [0.4, -1] }} rocky={{ mood: frame >= z ? "surprised" : "happy", look: frame >= at("low") ? [-0.6, 0.3] : [-0.4, -1] }} />
  <Pop at={at("high")}><Txt x={640} y={260} size={72} bg="#1d4ed8" rotate={-2}>Stars up high...</Txt></Pop>
  <Pop at={at("low")}><Txt x={540} y={850} size={68} bg="#4338ca" rotate={2}>...stars down low!</Txt></Pop>
  <Show at={z}><Shake at={z} dur={14}><Txt x={330} y={480} size={130} color="#fde047" stroke rotate={-4}>ZIP!</Txt></Shake></Show>
</>; };

// 13  Pip: "Mimi, your idea was the best!"
const S13 = () => { const { at } = useLine(); return <>
  <Pond9 shoot={[30]} />
  <Bank9 pip={{ mood: "excited", pose: "cheer", look: [-1, 0], face: "left" }} mimi={{ mood: "excited", look: [1, 0] }} bobo={{ look: [1, 0], mood: "excited" }} rocky={{ look: [-1, 0], mood: "excited" }} />
  <Pop at={at("idea")}><Txt x={540} y={560} size={84} bg="#db2777" rotate={-3}>Your idea...</Txt></Pop>
  <Pop at={at("best")}><Txt x={540} y={710} size={110} color="#fde047" stroke rotate={3}>...the best!</Txt></Pop>
  <Hearts x={450} y={1000} at={at("best")} count={4} />
</>; };

// 14  Bobo: "Your ideas matter, so say them out loud! Good friends listen."  (the lesson)
const S14 = () => { const { at } = useLine(); return <>
  <Pond9 />
  <Glow x={210} y={G - 330} r={220} />
  <Bobo x={300} size={0.84} mood="excited" pose="cheer" look={[0.4, -0.2]} holding="lantern" jump={at("loud")} />
  <Mimi x={780} size={0.74} mood="excited" pose="cheer" look={[-1, -0.2]} face="left" />
  <Txt x={540} y={290} size={80} bg="#db2777" rotate={-2} at={at("ideas")}>Your ideas matter!</Txt>
  <Pop at={at("loud")}><Txt x={540} y={440} size={96} color="#fde047" stroke rotate={2}>Say them out loud!</Txt></Pop>
  <Pop at={at("listen")}><Txt x={540} y={600} size={72} bg="#2563eb" rotate={-2}>Good friends listen</Txt></Pop>
  <Sparkles x={540} y={440} at={at("loud")} spread={360} count={9} />
</>; };

// 15  Bobo: "Little explorers, what big idea will YOU share today?"  (back to the opening picture, for the loop)
const S15 = () => { const { at } = useLine(); return (
  <Opening mood="excited">
    <Bobo x={830} size={0.62} mood="excited" pose="point" look={[-1, 0]} face="left" />
    <Pop at={at("you")}><Txt x={540} y={300} size={110} bg="#7c3aed" rotate={-3}>And YOU?</Txt></Pop>
    <Pop at={at("share")}><Txt x={540} y={440} size={72} color="#fde047" stroke rotate={2}>What will you share?</Txt></Pop>
  </Opening>
); };

/* ---------- cover art (no text): Mimi calling out loud under the giant oak, her friends listening ---------- */
const CoverArt: React.FC = () => <>
  <Garden9 />
  <Sparkles x={560} y={760} spread={300} color="#fef08a" />
  <Character id="pip" x={170} y={G} size={0.6} mood="surprised" pose="think" look={[1, -0.2]} />
  <Character id="rocky" x={930} y={G} size={0.62} mood="surprised" pose="think" look={[-1, -0.2]} face="left" />
  <Character id="mimi" x={540} y={G + 80} size={1.25} mood="excited" pose="cheer" look={[0, -0.3]} />
</>;

export default episode({
  id: "e21",
  timing,
  world: "story",
  accent: "#a78bfa",
  flags: { pastel: true },
  thumb: { art: CoverArt, title: "Can you hear Mimi?", sub: "A tiny voice, a big idea", color: "#facc15" },
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15],
});
