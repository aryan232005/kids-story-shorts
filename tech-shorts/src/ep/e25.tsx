// e25: Chutki and the Giant Elephants  (9:16 Short, daily run 2026-12-24; the long version is x09)
// PANCHATANTRA SERIES #4: "The Mice and the Elephants", kid-safe. Hook (Question): "Can a tiny mouse like me help a GIANT elephant?"
// Every morning the elephants stomp through Chutki's mouse village (squish! nobody hurt). She hops onto a big rock by the lake
// and politely asks them to take another path; Grandma Gajra says sorry. Chutki: "If you ever need help, we'll help you too."
// One day the elephants walk into a tangle of twisty vines; baby Gullu runs for Chutki; a crowd of mice nibbles them free.
// Gullu: "Tiny friends can be a big help!" Lesson: nobody is too small to help. Style: storybook bright.
// Places: the mouse village under the fig tree at pink dawn, the lake with the big rock, the bamboo grove on a golden afternoon.
// Props and characters from x09.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import timing from "../timing/e25.json";
import { episode, useLine, Character, Txt, Sparkles, Hearts, Shake, Show, Pop, Waves, ease, GROUND } from "../kit";
import { Chutki, Gajra, Gullu, Auntie, Bend, MouseHouse, Twigs, BigFoot, MiceCrowd, Vines, Spray, FigTree, RoundRock, SKY, headTop } from "./x09";

const FULL: React.CSSProperties = { position: "absolute", inset: 0 };
const G = GROUND, W = 1080, H = 1920;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const rnd = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

/* ---------- scenery (9:16) ---------- */
const Grass: React.FC<{ y?: number; c?: string; d?: string; n?: number; seed?: number; skip?: [number, number] }> = ({ y = G, c = "#22c55e", d = "#15803d", n = 16, seed = 40, skip }) => (
  <svg width={W} height={H} style={FULL}>{Array.from({ length: n }, (_, i) => { const gx = rnd(i + seed) * W, gy = y - 10 + rnd(i + seed + 30) * 70; return skip && gx > skip[0] && gx < skip[1] ? null : <path key={i} d={`M${gx - 9} ${gy} l5 -18 l5 13 l5 -16 l5 21`} fill={c} stroke={d} strokeWidth={2} />; })}</svg>
);
const Sun: React.FC<{ x: number; y: number; r?: number; c?: string }> = ({ x, y, r = 80, c = "#fde047" }) => (
  <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <circle cx={x} cy={y} r={r * 2.6} fill="#fef9c3" opacity={0.45} />
    <circle cx={x} cy={y} r={r} fill={c} stroke="#facc15" strokeWidth={6} />
  </svg>
);
const Ground: React.FC<{ c1: string; c2: string; path?: boolean }> = ({ c1, c2, path }) => (
  <svg width={W} height={H} style={FULL}>
    <path d={`M-50 ${G - 300} Q300 ${G - 380} 600 ${G - 320} Q860 ${G - 370} 1130 ${G - 310} V${H} H-50 Z`} fill={c1} />
    <rect x={-50} y={G - 60} width={1200} height={800} fill={c2} />
    {path && <path d={`M-50 ${G + 40} Q540 ${G + 10} 1130 ${G + 40}`} stroke="#e7d3a6" strokeWidth={50} fill="none" opacity={0.7} />}
  </svg>
);

/** The mouse village at pink dawn (mouse scale): the fig tree's trunk on the left, two little houses. */
const HX: [number, string][] = [[560, "#22c55e"], [880, "#84cc16"]];
const Village9: React.FC<{ squish?: number[]; twigs?: boolean; shake?: number }> = ({ squish = [], twigs, shake = 0 }) => {
  const f = useCurrentFrame(); const sh = shake ? Math.sin(f * 2.3) * 8 * shake : 0;
  return <AbsoluteFill style={{ transform: `translateX(${sh}px)` }}>
    <div style={{ ...FULL, background: SKY.dawn }} />
    <Sun x={820} y={G - 420} r={90} c="#fdba74" />
    <Ground c1="#8fbf80" c2="#74b366" path />
    <FigTree x={60} y={G} s={0.9} />
    {HX.map(([hx, rc], i) => <MouseHouse key={i} x={hx} y={G} s={0.85} roof={rc} squish={squish[i] ?? 0} />)}
    {twigs && HX.map(([hx], i) => (squish[i] ?? 0) > 0.5 ? <Twigs key={i} x={hx} y={G + 20} s={0.8} /> : null)}
    <Grass y={G + 50} n={10} skip={[400, 1080]} />
  </AbsoluteFill>;
};

/** The lake with the big round rock (elephant scale). */
const RX9 = 250, RT9 = 150;
const Lake9: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill>
    <div style={{ ...FULL, background: SKY.day }} />
    <Sun x={860} y={330} r={70} />
    {[[260, 420, 1], [700, 620, 0.7]].map(([cx, cy, k]) => <svg key={cx} width={300 * k} height={130 * k} viewBox="0 0 300 130" style={{ position: "absolute", left: cx - 150 * k, top: cy - 65 * k, overflow: "visible" }}><path d="M40 118 A44 44 0 0 1 56 40 A62 62 0 0 1 170 26 A52 52 0 0 1 258 62 A32 32 0 0 1 256 118 Z" fill="white" opacity={0.95} transform={`translate(${Math.sin(f / 90 + cx) * 12} 0)`} /></svg>)}
    <svg width={W} height={H} style={FULL}>
      <path d={`M-50 ${G - 380} Q400 ${G - 460} 1130 ${G - 390} V${H} H-50 Z`} fill="#86c07a" />
      <path d={`M-50 ${G - 330} Q540 ${G - 370} 1130 ${G - 340} V${G - 40} Q540 ${G - 10} -50 ${G - 40} Z`} fill="#38bdf8" stroke="#0284c7" strokeWidth={6} />
      {Array.from({ length: 6 }, (_, i) => { const x = ((i * 200 + f * 1.5) % 1200) - 60; return <path key={i} d={`M${x} ${G - 280 + (i % 3) * 70} q26 -10 52 0`} stroke="white" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />; })}
      <rect x={-50} y={G - 40} width={1200} height={800} fill="#5aa654" />
    </svg>
    <RoundRock x={RX9} y={G} />
    <Grass y={G + 40} n={10} skip={[RX9 - 160, RX9 + 160]} />
  </AbsoluteFill>;
};

/** The bamboo grove on a golden afternoon. */
const Stalk: React.FC<{ x: number; h?: number; c?: string }> = ({ x, h = 1100, c = "#65a30d" }) => {
  const f = useCurrentFrame(); const sw = Math.sin(f / 40 + x) * 1.2;
  return <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <g transform={`rotate(${sw} ${x} ${G})`}>
      <rect x={x - 22} y={G - h} width={44} height={h} rx={14} fill={c} stroke="#3f6212" strokeWidth={4} />
      {Array.from({ length: Math.floor(h / 130) }, (_, i) => <rect key={i} x={x - 25} y={G - 130 * (i + 1)} width={50} height={10} rx={5} fill="#3f6212" />)}
      {[0.4, 0.65, 0.9].map((t, i) => <path key={i} d={`M${x} ${G - h * t} q${i % 2 ? 60 : -60} -30 ${i % 2 ? 120 : -120} -10 q${i % 2 ? -60 : 60} 20 ${i % 2 ? -120 : 120} 10 Z`} fill="#84cc16" stroke="#3f6212" strokeWidth={3} />)}
    </g>
  </svg>;
};
const Grove9: React.FC = () => (
  <AbsoluteFill>
    <div style={{ ...FULL, background: SKY.gold }} />
    <Sun x={800} y={420} r={90} c="#fcd34d" />
    <Ground c1="#a3a14a" c2="#6aa556" />
    {[40, 150, 1040].map((bx, i) => <Stalk key={bx} x={bx} h={1150 - i * 80} c={i % 2 ? "#4d7c0f" : "#65a30d"} />)}
    <Grass y={G + 40} n={12} c="#65a30d" d="#3f6212" seed={61} />
  </AbsoluteFill>
);

/** Opening (and closing, for the loop): Grandma Gajra tangled in the vines, tiny Chutki bravely in front. */
const Opening: React.FC<{ children?: React.ReactNode; jump?: number }> = ({ children, jump }) => <>
  <Grove9 />
  <Gajra x={680} y={G} size={0.98} mood="worried" look={[-0.8, 0.7]} face="left" />
  <Vines x0={330} x1={1120} y0={940} y1={1230} tight={0.6} n={7} w={W} h={H} seed={5} />
  <Chutki x={230} y={G} size={0.38} mood="excited" pose="cheer" look={[1, -1]} jump={jump} />
  {children}
</>;

/* ---------- scenes ---------- */

// 0  Chutki: "Can a tiny mouse like me help a GIANT elephant?"  (hook question)
const S0 = () => { const { at, sec, frame } = useLine(); return (
  <Opening jump={at("giant")}>
    <Txt x={540} y={290} size={92} bg="#7c3aed" rotate={-3} at={sec(0.05)}>Can a tiny mouse...</Txt>
    <Pop at={at("help")}><Txt x={540} y={450} size={104} color="#fde047" stroke rotate={3}>help a GIANT?</Txt></Pop>
    {frame >= at("mouse") && <Waves x={250} y={G - 120} color="#f9a8d4" size={280} />}
  </Opening>
); };

// 1  Bobo: "Meet Chutki, from a Panchatantra tale!"
const S1 = () => { const { at } = useLine(); return <>
  <Village9 />
  <Character id="bobo" x={330} y={G} size={0.82} mood="excited" pose="point" look={[1, 0.3]} />
  <Chutki x={780} y={G} size={0.48} mood="happy" pose="wave" look={[-0.6, -0.4]} face="left" at={at("chutki")} />
  <Pop at={at("chutki")}><Txt x={700} y={300} size={110} color="#f9a8d4" stroke rotate={3}>Chutki!</Txt></Pop>
  <Pop at={at("panchatantra")}><Txt x={540} y={470} size={86} bg="#b45309" rotate={-3}>Panchatantra</Txt></Pop>
</>; };

// 2  "Every morning, the elephants stomped through her village. Squish!"
const S2 = () => { const { at, frame } = useLine(); const st = at("stomped"), sq = at("squish");
  const d1 = frame < st - 6 ? 0 : ease(frame, st - 6, 8), d2 = frame < sq - 6 ? 0 : ease(frame, sq - 6, 8); return <>
  <Village9 squish={[ease(frame, st + 1, 6), ease(frame, sq + 1, 6)]} twigs shake={(frame >= st && frame < st + 14) || (frame >= sq && frame < sq + 14) ? 1 : 0} />
  {frame >= st - 6 && <BigFoot x={HX[0][0]} y={G + 10} down={d1} w={280} />}
  {frame >= sq - 6 && <BigFoot x={HX[1][0]} y={G + 10} down={d2} w={280} />}
  <Pop at={at("morning")}><Txt x={540} y={260} size={80} bg="#db2777" rotate={-3}>Every morning...</Txt></Pop>
  <Show at={st}><Shake at={st} dur={14}><Txt x={540} y={430} size={120} color="#fde047" stroke rotate={4}>STOMP!</Txt></Shake></Show>
  <Show at={sq}><Shake at={sq} dur={14}><Txt x={540} y={600} size={120} color="#fde047" stroke rotate={-4}>SQUISH!</Txt></Shake></Show>
</>; };

// 3  Chutki: "Our houses! I'll ask them to walk another way."
const S3 = () => { const { at, frame } = useLine(); return <>
  <Village9 squish={[1, 1]} twigs />
  <Chutki x={540} y={G} size={0.56} mood={frame >= at("ask") ? "excited" : "sad"} pose={frame >= at("ask") ? "point" : "cover"} look={[0.6, -0.4]} jump={at("ask")} />
  <Pop at={at("houses")}><Txt x={540} y={280} size={100} color="#fde047" stroke rotate={-3}>Our houses!</Txt></Pop>
  <Pop at={at("ask")}><Txt x={540} y={450} size={80} bg="#16a34a" rotate={3}>I'll ask them!</Txt></Pop>
</>; };

// 4  "She hopped onto a big rock and squeaked her loudest."
const S4 = () => { const { at, frame } = useLine(); const t = ease(frame, at("hopped"), 22); return <>
  <Lake9 />
  <Gajra x={780} y={G} size={1.05} mood="happy" look={[0.4, -0.5]} />
  <Spray x={780} y={G - 420} dir={1} s={0.6} />
  <Chutki x={mix(520, RX9, t)} y={mix(G, G - RT9, t) - Math.sin(t * Math.PI) * 120} size={0.38} mood="excited" pose={frame >= at("squeaked") ? "cheer" : "idle"} look={[1, -0.6]} />
  {frame >= at("squeaked") && <Waves x={RX9} y={G - RT9 - 130} color="#f9a8d4" size={360} />}
  <Pop at={at("hopped")}><Txt x={300} y={420} size={96} color="#fde047" stroke rotate={-4}>Hop!</Txt></Pop>
  <Pop at={at("loudest")}><Txt x={560} y={280} size={80} bg="#db2777" rotate={3}>Squeak! Squeak!</Txt></Pop>
</>; };

// 5  Chutki: "Please, could you take another path?"
const S5 = () => { const { at, frame } = useLine(); const b = ease(frame, 0, 40); return <>
  <Lake9 />
  <Bend x={760} y={G} bend={b}><Gajra x={760} y={G} size={1.05} mood="happy" look={[-1, 0.6]} face="left" /></Bend>
  <Chutki x={RX9} y={G - RT9} size={0.4} mood="happy" pose="hold" look={[1, -0.4]} />
  <Pop at={at("please")}><Txt x={540} y={290} size={110} color="#fde047" stroke rotate={-3}>Please?</Txt></Pop>
  <Pop at={at("path")}><Txt x={540} y={450} size={80} bg="#16a34a" rotate={3}>Another path</Txt></Pop>
  <Hearts x={RX9 + 60} y={640} at={at("please")} count={3} />
</>; };

// 6  Gajra: "Oh dear, we never saw your houses! We're so sorry."
const S6 = () => { const { at } = useLine(); return <>
  <Lake9 />
  <Bend x={760} y={G} bend={0.9}><Gajra x={760} y={G} size={1.05} mood="sad" look={[-1, 0.6]} face="left" earTilt={-10} /></Bend>
  <Chutki x={RX9} y={G - RT9} size={0.4} mood="surprised" look={[1, -0.4]} />
  <Pop at={at("never")}><Txt x={540} y={280} size={80} bg="#64748b" rotate={-3}>We never saw!</Txt></Pop>
  <Pop at={at("sorry")}><Txt x={540} y={440} size={116} color="#f9a8d4" stroke rotate={3}>So sorry!</Txt></Pop>
  <Hearts x={430} y={680} at={at("sorry")} count={4} />
</>; };

// 7  Chutki: "Thank you! If you ever need help, we'll help you too."
const S7 = () => { const { at } = useLine(); return <>
  <Lake9 />
  <Bend x={760} y={G} bend={0.6}><Gajra x={760} y={G} size={1.05} mood="happy" look={[-1, 0.5]} face="left" /></Bend>
  <Chutki x={RX9} y={G - RT9} size={0.42} mood="excited" pose="cheer" look={[1, -0.4]} jump={at("thank")} />
  <Pop at={at("thank")}><Txt x={540} y={270} size={100} color="#fde047" stroke rotate={-3}>Thank you!</Txt></Pop>
  <Pop at={at("help", 2)}><Txt x={540} y={430} size={76} bg="#db2777" rotate={3}>We'll help you too!</Txt></Pop>
</>; };

// 8  "One day, the elephants walked into a tangle of twisty vines."
const S8 = () => { const { at, frame } = useLine(); const dx = mix(-420, 0, ease(frame, 0, at("tangle") + 20)); return <>
  <Grove9 />
  <div style={{ ...FULL, transform: `translateX(${dx}px)` }}><Gajra x={680} y={G} size={0.98} walk={frame < at("tangle") + 20} mood={frame >= at("tangle") ? "surprised" : "happy"} look={[1, 0]} /></div>
  <Vines x0={330} x1={1120} y0={940} y1={1230} n={7} w={W} h={H} seed={5} o={ease(frame, at("tangle") - 10, 20)} />
  <Pop at={at("one")}><Txt x={540} y={260} size={80} bg="#ea580c" rotate={-3}>One day...</Txt></Pop>
  <Pop at={at("twisty")}><Txt x={540} y={420} size={96} color="#bbf7d0" stroke rotate={3}>Twisty vines!</Txt></Pop>
</>; };

// 9  Gajra: "Pull! Oh no, the more we pull, the tighter they get!"
const S9 = () => { const { at, frame } = useLine(); const lean = frame >= at("pull") ? Math.sin(Math.min(1, (frame - at("pull")) / 24) * Math.PI) * 6 : 0; return <>
  <Grove9 />
  <div style={{ ...FULL, transform: `rotate(${lean}deg)`, transformOrigin: `680px ${G}px` }}><Gajra x={680} y={G} size={0.98} mood="worried" pose="cheer" look={[-0.6, -0.2]} face="left" /></div>
  <Vines x0={330} x1={1120} y0={940} y1={1230} n={8} w={W} h={H} seed={5} tight={0.5 + 0.5 * ease(frame, at("tighter"), 20)} />
  <Show at={at("pull")}><Shake at={at("pull")} dur={14}><Txt x={360} y={300} size={120} color="#fde047" stroke rotate={-5}>PULL!</Txt></Shake></Show>
  <Pop at={at("tighter")}><Txt x={540} y={470} size={96} bg="#dc2626" rotate={3}>Tighter!</Txt></Pop>
</>; };

// 10  "Baby Gullu ran to get Chutki. Thump, thump, thump!"
const S10 = () => { const { at, frame, dur } = useLine(); const x = mix(1250, -200, ease(frame, 0, dur)); const th = [at("thump"), at("thump", 2), at("thump", 3)]; return <>
  <Village9 />
  <Gullu x={x} y={G + 110} size={1.05} walk mood="excited" look={[-1, 0]} face="left" />
  <Pop at={at("gullu")}><Txt x={540} y={260} size={92} color="#93c5fd" stroke rotate={-3}>Baby Gullu!</Txt></Pop>
  {th.map((t, i) => <Show key={i} at={t}><Txt x={260 + i * 270} y={430 + (i % 2) * 90} size={76} color="#fde68a" stroke rotate={i % 2 ? 6 : -6}>Thump!</Txt></Show>)}
</>; };

// 11  Chutki: "Everyone, come quick! Nibble, nibble, nibble!"
const S11 = () => { const { at, frame } = useLine(); return <>
  <Grove9 />
  <Gajra x={720} y={G} size={0.95} mood="worried" look={[-1, 0.6]} face="left" />
  <Vines x0={330} x1={1120} y0={940} y1={1230} n={8} w={W} h={H} seed={5} tight={1} />
  {frame >= at("everyone") && <MiceCrowd n={14} x0={340} x1={1040} y={G + 30} s={0.5} rows={3} dx={-mix(400, 0, ease(frame, at("everyone"), 40))} />}
  <Chutki x={210} y={G} size={0.32} mood="excited" pose="cheer" look={[1, -0.6]} jump={at("everyone")} />
  <Pop at={at("everyone")}><Txt x={540} y={280} size={100} color="#fde047" stroke rotate={-3}>Everyone!</Txt></Pop>
  <Show at={at("nibble")}><Txt x={540} y={440} size={92} bg="#7c3aed" rotate={3}>Nibble, nibble!</Txt></Show>
</>; };

// 12  "Snip! Snap! One by one, the elephants stepped free!"
const S12 = () => { const { at, frame } = useLine(); const c = frame < at("snip") ? 0 : frame < at("snap") ? 0.2 : mix(0.35, 1, ease(frame, at("snap"), at("free") - at("snap"))); const fr = ease(frame, at("stepped"), 30); return <>
  <Grove9 />
  <div style={{ ...FULL, transform: `translateX(${-fr * 140}px)` }}><Gajra x={720} y={G} size={0.95} mood={fr > 0 ? "excited" : "happy"} look={[-0.6, 0]} face="left" jump={at("free")} /></div>
  <Vines x0={330} x1={1120} y0={940} y1={1230} n={8} w={W} h={H} seed={5} tight={1} cut={c} />
  <MiceCrowd n={12} x0={320} x1={1040} y={G + 30} s={0.5} rows={3} />
  <Show at={at("snip")}><Shake at={at("snip")} dur={12}><Txt x={300} y={280} size={110} color="#fde047" stroke rotate={-5}>SNIP!</Txt></Shake></Show>
  <Show at={at("snap")}><Shake at={at("snap")} dur={12}><Txt x={780} y={360} size={110} color="#fde047" stroke rotate={5}>SNAP!</Txt></Shake></Show>
  <Pop at={at("free")}><Txt x={540} y={540} size={110} bg="#16a34a" rotate={-3}>FREE!</Txt></Pop>
  <Sparkles x={600} y={800} at={at("free")} spread={340} count={9} />
</>; };

// 13  Gullu: "Wow! Tiny friends can be a big help!"
const S13 = () => { const { at } = useLine(); return <>
  <Grove9 />
  <Gajra x={820} y={G} size={0.85} mood="happy" look={[-1, 0.2]} face="left" />
  <Gullu x={430} y={G} size={0.7} mood="excited" pose="cheer" look={[0, -0.5]} jump={at("wow")} />
  <Chutki x={430} y={headTop(G, 0.7) + 12} size={0.22} mood="excited" pose="cheer" look={[0.4, -0.3]} />
  <Pop at={at("wow")}><Txt x={540} y={270} size={110} color="#fde047" stroke rotate={-3}>Wow!</Txt></Pop>
  <Pop at={at("tiny")}><Txt x={540} y={420} size={78} bg="#db2777" rotate={3}>Tiny friends...</Txt></Pop>
  <Pop at={at("big")}><Txt x={700} y={560} size={92} bg="#16a34a" rotate={-3}>...BIG help!</Txt></Pop>
  <Hearts x={640} y={760} at={at("help")} count={5} />
</>; };

// 14  Bobo: "Nobody is too small to help!"  (the lesson)
const S14 = () => { const { at } = useLine(); return <>
  <Village9 />
  <Character id="bobo" x={290} y={G} size={0.82} mood="excited" pose="cheer" look={[0.6, -0.2]} jump={at("help")} />
  <Chutki x={800} y={G} size={0.5} mood="excited" pose="wave" look={[-1, -0.3]} face="left" />
  <Txt x={540} y={290} size={90} bg="#db2777" rotate={-2} at={at("nobody")}>Nobody is</Txt>
  <Pop at={at("small")}><Txt x={540} y={440} size={96} bg="#7c3aed" rotate={2}>too small</Txt></Pop>
  <Pop at={at("help")}><Txt x={540} y={610} size={120} color="#fde047" stroke rotate={-2}>to HELP!</Txt></Pop>
  <Sparkles x={540} y={500} at={at("help")} spread={360} count={9} />
</>; };

// 15  Bobo: "Little explorers, could YOU be a tiny helper today?"  (back to the opening, for the loop)
const S15 = () => { const { at } = useLine(); return (
  <Opening>
    <Pop at={at("you")}><Txt x={540} y={290} size={100} bg="#7c3aed" rotate={-3}>Could YOU...</Txt></Pop>
    <Pop at={at("helper")}><Txt x={540} y={450} size={96} color="#fde047" stroke rotate={3}>be a tiny helper?</Txt></Pop>
  </Opening>
); };

/* ---------- cover art (no text): Chutki BIG on the rock, cheering, with Grandma Gajra bending down to listen ---------- */
const CoverArt: React.FC = () => <>
  <Lake9 />
  <div style={{ position: "absolute", left: 300 - 460, top: 320, width: 920, height: 920, borderRadius: "50%", background: "radial-gradient(circle, rgba(254,249,195,0.9) 0%, rgba(254,249,195,0) 70%)" }} />
  <Character id="gajra" x={800} y={G + 330} size={1.4} mood="surprised" look={[-1, -0.2]} face="left" />
  <RoundRock x={300} y={G + 40} s={1.25} />
  <Character id="chutki" x={300} y={G + 40 - 150 * 1.25} size={0.8} mood="excited" pose="cheer" look={[1, -0.4]} />
  <Sparkles x={300} y={640} spread={240} count={7} />
</>;

export default episode({
  id: "e25",
  timing,
  world: "story",
  accent: "#f9a8d4",
  flags: {},
  thumb: { art: CoverArt, title: "Can TINY help BIG?", sub: "Watch what she does!", color: "#fde047" },
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15],
});
