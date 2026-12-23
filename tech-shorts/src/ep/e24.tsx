// e24: Jaggu the Blue Jackal  (9:16 Short, daily run 2026-12-23; the long version is x08)
// PANCHATANTRA SERIES #3: "The Blue Jackal", kid-safe. Hook (Question): "Who's that blue face in the puddle? Wait... is that me?"
// Jaggu bumps Granny's tub of blue dye and turns blue. Pip thinks he's from the sky, Jaggu fibs ("I am the Sky King!"): leafy crown,
// berries, a rock throne. But kings can't play chase or scratch an itchy ear, and he tells his jackal friends he's too busy. On the
// full-moon night his friends sing; he can't stay quiet: AH-WOOO! He tells the truth and says sorry; Pip: "We like the real you!"
// Lesson: being yourself is better than any crown. Style: storybook pastel. Places: the puddle, Granny's yard at noon, the
// clearing with the flat rock (day / moonlit night). Props from x08.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import timing from "../timing/e24.json";
import { episode, useLine, Character, Icon, Txt, Sparkles, Hearts, Shake, Show, Pop, Mark, Bush, Waves, ease, GROUND } from "../kit";
import { Jaggu, Tiku, Moti, Tub, Spill, Splash, Drips, WoolLine, FlatRock, ROCK_TOP, CrownProp, Puddle, Notes, BLUE } from "./x08";
import { Thought, StarField, Moon } from "./x05";

const FULL: React.CSSProperties = { position: "absolute", inset: 0 };
const G = GROUND, W = 1080, H = 1920;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const rnd = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const SKY = { day: "linear-gradient(180deg, #7dd3fc 0%, #bae6fd 55%, #fef9c3 100%)", noon: "linear-gradient(180deg, #38bdf8 0%, #7dd3fc 45%, #fef3c7 100%)", night: "linear-gradient(180deg, #0b1340 0%, #1e1b6b 55%, #3730a3 100%)" };

/* ---------- scenery (9:16) ---------- */
const Grass: React.FC<{ y?: number; c?: string; d?: string; n?: number; seed?: number; skip?: [number, number] }> = ({ y = G, c = "#22c55e", d = "#15803d", n = 16, seed = 40, skip }) => (
  <svg width={W} height={H} style={FULL}>{Array.from({ length: n }, (_, i) => { const gx = rnd(i + seed) * W, gy = y - 10 + rnd(i + seed + 30) * 70; return skip && gx > skip[0] && gx < skip[1] ? null : <path key={i} d={`M${gx - 9} ${gy} l5 -18 l5 13 l5 -16 l5 21`} fill={c} stroke={d} strokeWidth={2} />; })}</svg>
);
const RTree: React.FC<{ x: number; y?: number; s?: number; dark?: boolean }> = ({ x, y = G, s = 1, dark }) => (
  <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <rect x={x - 26 * s} y={y - 260 * s} width={52 * s} height={262 * s} rx={14 * s} fill={dark ? "#3b2a1a" : "#92400e"} />
    {[[0, -380, 170], [-120, -300, 120], [120, -300, 125], [-60, -470, 110], [70, -460, 115]].map(([dx, dy, r], i) => <circle key={i} cx={x + dx * s} cy={y + dy * s} r={r * s} fill={dark ? (i % 2 ? "#14532d" : "#166534") : (i % 2 ? "#22c55e" : "#16a34a")} />)}
  </svg>
);
const Sun: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 80 }) => {
  const f = useCurrentFrame();
  return <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <circle cx={x} cy={y} r={r * 2.6} fill="#fef9c3" opacity={0.45} />
    <g transform={`translate(${x} ${y}) rotate(${f * 0.4})`}>{Array.from({ length: 12 }, (_, i) => <line key={i} x1={r * 1.2} y1={0} x2={r * 1.55} y2={0} stroke="#fde047" strokeWidth={11} strokeLinecap="round" transform={`rotate(${i * 30})`} />)}</g>
    <circle cx={x} cy={y} r={r} fill="#fde047" stroke="#facc15" strokeWidth={6} />
  </svg>;
};

/** Granny's yard at hot noon (9:16): cottage corner, washing line with blue wool, the dye tub. */
const TX = 690;
const Yard9: React.FC<{ tip?: number; level?: number; spill?: number }> = ({ tip = 0, level = 1, spill = 0 }) => (
  <AbsoluteFill>
    <div style={{ ...FULL, background: SKY.noon }} />
    <Sun x={820} y={300} r={80} />
    <svg width={W} height={H} style={FULL}>
      <path d={`M-50 ${G - 260} Q540 ${G - 330} 1130 ${G - 260} V${H} H-50 Z`} fill="#86c07a" />
      <rect x={-50} y={G - 60} width={1200} height={800} fill="#8fcf72" />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${330 + i * 64} ${G - 140} V${G - 220} l14 -16 l14 16 V${G - 140} Z`} fill="#fef3c7" stroke="#b45309" strokeWidth={4} />)}
      <rect x={-60} y={G - 640} width={330} height={560} fill="#fef3c7" stroke="#92400e" strokeWidth={8} />
      <path d={`M-80 ${G - 630} L120 ${G - 800} L320 ${G - 630} Z`} fill="#f472b6" stroke="#9d174d" strokeWidth={8} strokeLinejoin="round" />
      <rect x={40} y={G - 560} width={130} height={110} rx={12} fill="#bae6fd" stroke="#92400e" strokeWidth={7} />
      <path d={`M150 ${G - 80} V${G - 280} A60 60 0 0 1 270 ${G - 280} V${G - 80} Z`} fill="#b45309" stroke="#78350f" strokeWidth={7} />
    </svg>
    <WoolLine x1={620} x2={1040} y={G - 560} post={G - 120} />
    <Spill x={TX - 220} y={G + 4} p={spill} w={460} />
    <Tub x={TX} y={G} s={0.9} tip={tip} level={level} />
    <Grass y={G + 30} n={12} skip={[TX - 420, TX + 180]} />
  </AbsoluteFill>
);

/** The forest clearing with the big flat rock (9:16), day or moonlit night. */
const RX = 540, KY = G - ROCK_TOP;
const Clearing9: React.FC<{ time?: "day" | "night"; moonY?: number }> = ({ time = "day", moonY = 420 }) => {
  const night = time === "night";
  return <AbsoluteFill>
    <div style={{ ...FULL, background: night ? SKY.night : SKY.day }} />
    {night && <><div style={{ position: "absolute", left: 0, top: 170 }}><StarField w={W} h={600} n={50} seed={5} /></div><Moon x={800} y={moonY} r={100} /></>}
    <svg width={W} height={H} style={FULL}>
      <path d={`M-50 ${G - 330} Q300 ${G - 420} 600 ${G - 350} Q860 ${G - 410} 1130 ${G - 340} V${H} H-50 Z`} fill={night ? "#1a3a2c" : "#4d9a58"} />
      <rect x={-50} y={G - 200} width={1200} height={900} fill={night ? "#25503b" : "#6dbb62"} />
      <ellipse cx={540} cy={G + 40} rx={620} ry={110} fill={night ? "#2c5c44" : "#86cf75"} />
    </svg>
    <RTree x={40} y={G - 170} s={0.9} dark={night} /><RTree x={1040} y={G - 170} s={0.95} dark={night} />
    <Bush x={170} y={G - 150} scale={0.8} berries={night ? "#be123c" : "#dc2626"} />
    <Bush x={910} y={G - 150} scale={0.75} berries="#7c3aed" />
    <FlatRock x={RX} y={G - 6} s={0.9} />
    <Grass c={night ? "#166534" : "#22c55e"} d={night ? "#0f3d23" : "#15803d"} skip={[RX - 240, RX + 240]} seed={70} />
  </AbsoluteFill>;
};
const Throne: React.FC<React.ComponentProps<typeof Jaggu>> = (p) => <Jaggu x={RX} y={KY + 12} size={0.78} blue={1} crown {...p} />;

/** The opening picture (also the last scene, for the loop): the puddle close-up with Jaggu's surprised blue face. */
const Opening: React.FC<{ children?: React.ReactNode; ripple?: number }> = ({ children, ripple = 0.3 }) => (
  <>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #a3d98f 0%, #6dbb62 100%)" }} />
    <Grass y={260} n={14} seed={5} /><Grass y={1260} n={14} seed={9} />
    <Puddle x={540} y={760} w={900} h={640} blue={1} ripple={ripple} sky={SKY.noon} />
    {children}
  </>
);

/* ---------- scenes ---------- */

// 0  Jaggu: "Who's that blue face in the puddle? Wait... is that me?"  (hook: Question)
const S0 = () => { const { at, sec } = useLine(); return (
  <Opening ripple={0.6}>
    <Txt x={540} y={290} size={92} bg="#2563eb" rotate={-3} at={sec(0.05)}>Who's that?</Txt>
    <Show at={at("me")}><Shake at={at("me")} dur={14}><Txt x={540} y={1250} size={100} color="#fde047" stroke rotate={2}>Is that ME?!</Txt></Shake></Show>
  </Opening>
); };

// 1  Bobo: "That's Jaggu the jackal, in a Panchatantra tale!"
const S1 = () => { const { at } = useLine(); return <>
  <Clearing9 />
  <Character id="bobo" x={280} y={G} size={0.8} mood="excited" pose="point" look={[1, -0.3]} jump={at("jaggu")} />
  <Jaggu x={790} y={G} size={0.72} mood="happy" pose="wave" look={[-0.5, 0]} face="left" blue={1} at={at("jaggu")} />
  <Pop at={at("jaggu")}><Txt x={790} y={560} size={100} color="#60a5fa" stroke rotate={-3}>Jaggu!</Txt></Pop>
  <Pop at={at("panchatantra")}><Txt x={540} y={320} size={80} bg="#b45309" rotate={2}>A Panchatantra tale</Txt></Pop>
  <Sparkles x={540} y={320} at={at("panchatantra")} spread={300} />
</>; };

// 2  "Jaggu bumped Granny's tub of blue dye. Splash!"
const S2 = () => { const { at, frame } = useLine(); const b = at("bumped"), sp = at("splash");
  const tip = frame >= sp ? ease(frame, sp, 14) * 70 : frame >= b ? Math.sin(Math.min(1, (frame - b) / 10) * Math.PI) * 8 : 0; const blue = ease(frame, sp + 4, 26); return <>
  <Yard9 tip={tip} level={1 - ease(frame, sp + 8, 26)} spill={ease(frame, sp + 10, 26)} />
  <Jaggu x={TX - 330} y={G} size={0.7} mood={frame >= b ? "surprised" : "excited"} pose={frame >= sp ? "cover" : "idle"} look={[1, 0.4]} blue={blue} />
  <Splash x={TX - 330} y={820} p={clamp01((frame - sp) / 34)} s={1} />
  <Drips x={TX - 330} y={820} o={frame >= sp + 20 ? 1 : 0} />
  <Pop at={b}><Txt x={540} y={330} size={84} bg="#92400e" rotate={-3}>Bump!</Txt></Pop>
  <Show at={sp}><Shake at={sp} dur={16}><Txt x={600} y={500} size={130} color="#60a5fa" stroke rotate={3}>SPLASH!</Txt></Shake></Show>
</>; };

// 3  "Now he was blue from his ears to his tail."
const S3 = () => { const { at } = useLine(); return <>
  <Yard9 tip={70} level={0} spill={1} />
  <Jaggu x={540} y={G} size={0.86} mood="worried" pose="shrug" look={[0, -0.2]} blue={1} />
  <Drips x={540} y={760} n={4} />
  <Pop at={at("ears")}><Txt x={300} y={330} size={84} bg="#2563eb" rotate={-3}>Blue ears!</Txt></Pop>
  <Pop at={at("tail")}><Txt x={720} y={500} size={84} bg="#2563eb" rotate={3}>Blue tail!</Txt></Pop>
</>; };

// 4  Pip: "Wow! A bright blue animal! Are you from the sky?"
const S4 = () => { const { at } = useLine(); return <>
  <Clearing9 />
  <Character id="pip" x={260} y={G} size={0.7} mood="excited" pose="point" look={[1, -0.2]} jump={at("wow")} />
  <Jaggu x={800} y={G} size={0.7} mood="worried" look={[-1, 0]} face="left" blue={1} />
  <Pop at={at("wow")}><Txt x={300} y={330} size={100} color="#fde047" stroke rotate={-4}>Wow!</Txt></Pop>
  <Thought x={720} y={420} w={420} h={260} at={at("sky")} tail={[300, 640]}><div style={{ ...FULL, background: SKY.day }} /><Icon name="cloud" x={210} y={130} size={160} color="#ffffff" /></Thought>
  <Pop at={at("sky")}><Txt x={540} y={680} size={76} bg="#0284c7" rotate={2}>From the sky?</Txt></Pop>
</>; };

// 5  Jaggu: "Yes! I am... the Sky King!"
const S5 = () => { const { at } = useLine(); const k = at("king"); return <>
  <Clearing9 />
  <Character id="pip" x={200} y={G} size={0.58} mood="surprised" look={[1, -0.3]} />
  <Character id="rocky" x={900} y={G} size={0.6} mood="surprised" look={[-1, -0.3]} face="left" />
  <Jaggu x={540} y={G} size={0.82} mood="excited" pose="cheer" look={[0, -0.2]} blue={1} jump={k} />
  <Sparkles x={540} y={620} at={k} spread={340} color="#93c5fd" count={10} />
  <Pop at={at("yes")}><Txt x={540} y={300} size={90} bg="#7c3aed" rotate={-3}>Yes! I am...</Txt></Pop>
  <Pop at={k}><Txt x={540} y={460} size={120} color="#60a5fa" stroke rotate={3}>THE SKY KING!</Txt></Pop>
</>; };

// 6  "The friends gave him a leafy crown, berries, and a rock throne."
const S6 = () => { const { at, frame } = useLine(); const c = at("crown"); return <>
  <Clearing9 />
  <Throne mood="excited" look={[0, 0.2]} crown={frame >= c + 18} />
  {frame >= c && frame < c + 18 && <CrownProp x={RX} y={mix(380, 560, ease(frame, c, 18))} s={0.9} />}
  <Character id="mimi" x={170} y={G} size={0.56} mood="happy" pose="cheer" look={[1, -0.4]} />
  <Character id="deer" x={920} y={G} size={0.56} mood="happy" pose="hold" holding="strawberry" look={[-1, -0.4]} face="left" />
  <Pop at={at("berries")}><Icon name="strawberry" x={760} y={G - 60} size={110} color="#ef4444" /></Pop>
  <Pop at={at("berries")}><Icon name="apple" x={330} y={G - 60} size={110} color="#ef4444" /></Pop>
  <Pop at={c}><Txt x={540} y={300} size={86} bg="#16a34a" rotate={-3}>A leafy crown!</Txt></Pop>
  <Pop at={at("throne")}><Txt x={540} y={1330} size={74} bg="#57534e" rotate={2}>A rock throne</Txt></Pop>
</>; };

// 7  "But kings can't play chase, or scratch an itchy ear!"
const S7 = () => { const { at, frame } = useLine(); const it = at("itchy"); const cx = -100 + ((frame * 8) % 1300); return <>
  <Clearing9 />
  <Character id="pip" x={cx} y={G} size={0.5} mood="excited" walk look={[1, 0]} />
  <Character id="rocky" x={cx - 180} y={G} size={0.52} mood="excited" walk look={[1, 0]} />
  <div style={{ ...FULL, transform: `rotate(${frame >= it ? Math.sin(frame / 2.5) * 4 : 0}deg)`, transformOrigin: `${RX}px ${KY}px` }}><Throne mood={frame >= it ? "worried" : "sad"} arms={[12, 12]} look={[Math.sin(frame / 20) * 0.7, 0]} /></div>
  <Pop at={at("chase")}><Txt x={300} y={300} size={86} bg="#16a34a" rotate={-3}>No chase!</Txt></Pop>
  <Show at={it}><Shake at={it} dur={12}><Txt x={760} y={460} size={96} color="#fda4af" stroke rotate={4}>Itchy!</Txt></Shake></Show>
</>; };

// 8  "He even told his jackal friends he was too busy to play."
const S8 = () => { const { at, frame } = useLine(); const r = ease(frame, at("play"), 50); return <>
  <Clearing9 />
  <Throne mood="neutral" pose="shrug" look={[1, -0.3]} />
  <Tiku x={mix(830, 1250, r)} y={G} size={0.56} mood="sad" look={[-1, -0.3]} face={r > 0 ? "right" : "left"} walk={r > 0 && r < 1} at={at("friends")} />
  <Moti x={mix(980, 1400, r)} y={G} size={0.54} mood="sad" look={[-1, -0.3]} face={r > 0 ? "right" : "left"} walk={r > 0 && r < 1} at={at("friends")} />
  <Pop at={at("busy")}><Txt x={540} y={320} size={96} bg="#64748b" rotate={-3}>Too busy...</Txt></Pop>
</>; };

// 9  "Then the full moon rose, and his friends sang. Ah-woo!"
const S9 = () => { const { at, frame, dur } = useLine(); const s = at("sang"); return <>
  <Clearing9 time="night" moonY={mix(900, 420, ease(frame, 0, s))} />
  <Throne mood="neutral" look={[1, -0.6]} />
  <Thought x={320} y={400} w={520} h={340} at={at("friends")} tail={[470, 720]}>
    <div style={{ ...FULL, background: SKY.night }} />
    <svg width={520} height={340} style={FULL}><path d="M0 340 V260 Q260 200 520 260 V340 Z" fill="#2f6b48" /></svg>
    <Character id="tiku" x={190} y={320} size={0.3} mood="excited" look={[0.6, -1]} talk={frame >= s} />
    <Character id="moti" x={340} y={320} size={0.29} mood="excited" look={[0.6, -1]} talk={frame >= s} scarf="#f472b6" />
  </Thought>
  <Pop at={at("moon")}><Txt x={830} y={570} size={70} color="#fef08a" stroke rotate={3}>Full moon!</Txt></Pop>
  <Pop at={s + Math.round(0.2 * 60)}><Txt x={540} y={1330} size={100} color="#fef08a" stroke rotate={-2}>Ah-woo!</Txt></Pop>
  {dur > 0 && <Notes x={330} y={380} at={s} n={3} spread={90} />}
</>; };

// 10  Jaggu: "Must stay quiet... but I miss them!"
const S10 = () => { const { at, frame } = useLine(); const m = at("miss"); return <>
  <Clearing9 time="night" />
  <Throne mood={frame >= m ? "sad" : "worried"} pose={frame >= m ? "idle" : "cover"} look={[1, -0.4]} />
  <Notes x={860} y={520} n={2} spread={90} />
  <Pop at={at("quiet")}><Txt x={330} y={330} size={96} bg="#312e81" rotate={-3}>Shhh...</Txt></Pop>
  <Pop at={m}><Txt x={700} y={480} size={86} color="#f9a8d4" stroke rotate={3}>I miss them!</Txt></Pop>
  <Hearts x={760} y={700} at={m} count={4} />
</>; };

// 11  "AH-WOOO! Jaggu sang to the moon!"
const S11 = () => { const { at, sec } = useLine(); const s = sec(0.05); return <>
  <Clearing9 time="night" moonY={380} />
  <Throne mood="excited" pose="cheer" look={[1, -1]} talk />
  <Waves x={RX + 60} y={KY - 300} at={s} color="#fef08a" size={640} />
  <Notes x={700} y={560} at={s} n={4} spread={110} />
  <Show at={s}><Shake at={s} dur={20}><Txt x={540} y={300} size={130} color="#fef08a" stroke rotate={-4}>AH-WOOO!</Txt></Shake></Show>
  <Pop at={at("moon")}><Txt x={540} y={1330} size={74} bg="#312e81" rotate={2}>To the moon!</Txt></Pop>
</>; };

// 12  Jaggu: "I'm not a king. I'm Jaggu. I'm sorry I pretended."
const S12 = () => { const { at } = useLine(); return <>
  <Clearing9 time="night" />
  <Jaggu x={RX} y={KY + 12} size={0.66} mood="sad" pose="hold" look={[0, 0.3]} blue={1} />
  <CrownProp x={RX + 170} y={KY + 20} s={0.55} rot={12} />
  <Character id="pip" x={160} y={G} size={0.54} mood="surprised" look={[1, -0.4]} />
  <Character id="deer" x={950} y={G} size={0.54} mood="surprised" look={[-1, -0.4]} face="left" />
  <Pop at={at("not")}><Txt x={540} y={300} size={84} bg="#b45309" rotate={-3}>Not a king...</Txt></Pop>
  <Pop at={at("sorry")}><Txt x={540} y={460} size={100} bg="#db2777" rotate={3}>I'm sorry</Txt></Pop>
</>; };

// 13  Pip: "That's okay, Jaggu. We like the real you!"
const S13 = () => { const { at, frame } = useLine(); const r = at("real"); return <>
  <Clearing9 time="night" />
  <Jaggu x={RX} y={KY + 12} size={0.66} mood={frame >= r ? "excited" : "happy"} look={[-1, 0]} blue={1} />
  <Character id="pip" x={190} y={G} size={0.62} mood="excited" pose="cheer" look={[1, -0.4]} jump={r} />
  <Tiku x={860} y={G} size={0.52} mood="excited" look={[-1, -0.3]} face="left" at={at("okay")} />
  <Moti x={990} y={G} size={0.5} mood="excited" look={[-1, -0.3]} face="left" at={at("okay")} />
  <Hearts x={540} y={700} at={at("okay")} count={6} />
  <Pop at={at("okay")}><Txt x={540} y={300} size={86} bg="#16a34a" rotate={-3}>That's okay!</Txt></Pop>
  <Pop at={r}><Txt x={540} y={460} size={110} color="#fde047" stroke rotate={3}>The real YOU!</Txt></Pop>
</>; };

// 14  Bobo: "Being yourself is better than any crown!"  (the lesson)
const S14 = () => { const { at } = useLine(); return <>
  <Clearing9 />
  <Character id="bobo" x={290} y={G} size={0.82} mood="excited" pose="cheer" look={[0.6, -0.2]} jump={at("yourself")} />
  <Jaggu x={810} y={G} size={0.7} mood="happy" pose="wave" look={[-1, 0]} face="left" blue={1} />
  <CrownProp x={540} y={G - 40} s={0.6} />
  <Txt x={540} y={300} size={92} bg="#db2777" rotate={-2} at={at("yourself")}>Be YOURSELF!</Txt>
  <Pop at={at("better")}><Txt x={540} y={460} size={80} bg="#7c3aed" rotate={2}>Better than</Txt></Pop>
  <Pop at={at("crown")}><Txt x={540} y={610} size={110} color="#fde047" stroke rotate={-2}>ANY CROWN!</Txt></Pop>
  <Sparkles x={540} y={500} at={at("crown")} spread={360} count={9} />
</>; };

// 15  Bobo: "Little explorers, what if YOU saw a blue face in a puddle?"  (back to the opening, for the loop)
const S15 = () => { const { at } = useLine(); return (
  <Opening ripple={0.6}>
    <Pop at={at("you")}><Txt x={540} y={290} size={96} bg="#7c3aed" rotate={-3}>And YOU?</Txt></Pop>
    <Pop at={at("puddle")}><Txt x={540} y={1250} size={76} bg="#2563eb" rotate={2}>A blue face?</Txt></Pop>
  </Opening>
); };

/* ---------- cover art (no text): Jaggu BIG, bright blue and surprised, dripping, the tipped tub and the blue splash behind ---------- */
const CoverArt: React.FC = () => <>
  <Yard9 tip={70} level={0} spill={1} />
  <div style={{ position: "absolute", left: 540 - 420, top: 380, width: 840, height: 840, borderRadius: "50%", background: "radial-gradient(circle, rgba(191,219,254,0.85) 0%, rgba(191,219,254,0) 70%)" }} />
  <Character id="jaggu" x={500} y={G + 40} size={1.12} mood="surprised" pose="shrug" look={[0.4, -0.5]} tint={BLUE} />
  <Drips x={500} y={600} w={500} n={9} />
  <Sparkles x={500} y={560} spread={300} color="#bfdbfe" count={8} />
</>;

export default episode({
  id: "e24",
  timing,
  world: "story",
  accent: "#60a5fa",
  flags: { pastel: true },
  thumb: { art: CoverArt, title: "Why is Jaggu BLUE?", sub: "Can he keep his secret?", color: "#60a5fa" },
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15],
});
