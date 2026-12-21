// e22: Kachu and the Flying Stick  (9:16 Short, daily run 2026-12-21; the long version is x06)
// PANCHATANTRA SERIES #1: "The Talkative Tortoise", kid-safe. Hook (Surprise): "Look up! Is that a turtle... flying?"
// Chatty Kachu's pond dries up; goose friends Hansa and Neela know a lake far away. Kachu's idea: they hold a stick, he holds
// on with his mouth. "Don't say a word!" "Easy-peasy!" Over the meadow, Rocky calls "Who thought of that?" and Kachu just
// has to answer: "It was my ideeeaaa!" Oops! Plop, into a soft haystack (he's okay). Next time he holds on tight, all the way
// to Lily Lake. Splash! Lesson: think before you speak; sometimes quiet is best. Style: storybook bright.
// Places: the morning meadow with a haystack (sky above), the little pond on a hot dry day, Lily Lake. Props from x06.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import timing from "../timing/e22.json";
import { episode, useLine, Character, Icon, Txt, Sparkles, Hearts, Shake, Show, Pop, Mark, ease, GROUND } from "../kit";
import type { Mood, Pose } from "../kit";
import { Stick, FlyGoose, Flyers, Hay, LilyPad, Dragonfly } from "./x06";
import type { P, Who } from "./x06";
import { vp } from "./x04";

const FULL: React.CSSProperties = { position: "absolute", inset: 0 };
const G = GROUND, W = 1080, H = 1920;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const rnd = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const C = (id: string, d: Partial<{ x: number; size: number; face: "left" | "right"; look: P }>) => (p: Who) =>
  <Character id={id} x={d.x ?? 540} y={G} size={d.size ?? 0.8} face={d.face} look={d.look} {...p} />;
const Kachu = C("kachu", { x: 540, size: 0.86 });
const Hansa = C("hansa", { x: 820, size: 0.72, face: "left", look: [-1, 0] });
const Neela = C("neela", { x: 260, size: 0.72, look: [1, 0] });
const Pip = C("pip", { x: 300, size: 0.8 });
const Rocky = C("rocky", { x: 560, size: 0.8 });
const Bobo = C("bobo", { x: 300, size: 0.84 });

/* ---------- the places (9:16) ---------- */
const SKYM = "linear-gradient(180deg, #60a5fa 0%, #93c5fd 45%, #fef9c3 75%)";
const SKYH = "linear-gradient(180deg, #7dd3fc 0%, #bae6fd 50%, #fef3c7 75%)";
const Puff: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <svg width={300 * s} height={130 * s} viewBox="0 0 300 130" style={{ position: "absolute", left: x - 150 * s, top: y - 65 * s }}>
    <path d="M40 118 A44 44 0 0 1 56 40 A62 62 0 0 1 170 26 A52 52 0 0 1 258 62 A32 32 0 0 1 256 118 Z" fill="white" opacity={0.95} />
  </svg>
);
const Grass: React.FC<{ n?: number; seed?: number; c?: string }> = ({ n = 18, seed = 0, c = "#22c55e" }) => (
  <svg width={W} height={H} style={FULL}>{Array.from({ length: n }, (_, i) => { const gx = rnd(i + seed) * W, gy = G - 20 + rnd(i + seed + 50) * 110; return <path key={i} d={`M${gx - 9} ${gy} l5 -18 l5 13 l5 -16 l5 21`} fill={c} stroke="#15803d" strokeWidth={2} />; })}</svg>
);

const HAY9 = 820;
/** The morning meadow (9:16): big sky on top (room for the flyers), hills, flowers, the soft haystack (right). */
const Meadow9: React.FC<{ hay?: boolean; puff?: number; drift?: boolean }> = ({ hay = true, puff, drift = true }) => {
  const f = useCurrentFrame(); const dx = drift ? (f * 0.6) % 1400 : 0;
  return <AbsoluteFill>
    <div style={{ ...FULL, background: SKYM }} />
    <div style={{ position: "absolute", left: 80, top: 230, width: 170, height: 170, borderRadius: "50%", background: "radial-gradient(circle, #fffbeb 0%, #fde047 70%)", boxShadow: "0 0 80px 36px rgba(254,240,138,0.6)" }} />
    <Puff x={((700 - dx) % 1400 + 1400) % 1400 - 160} y={330} s={0.8} /><Puff x={((1200 - dx) % 1400 + 1400) % 1400 - 160} y={520} s={0.6} />
    <svg width={W} height={H} style={FULL}>
      <path d={`M-50 ${G - 260} Q300 ${G - 380} 600 ${G - 290} Q860 ${G - 360} 1130 ${G - 280} V${H} H-50 Z`} fill="#86c07a" />
      <path d={`M-50 ${G - 200} Q540 ${G - 250} 1130 ${G - 200} V${H} H-50 Z`} fill="#65b35f" />
      {[[150, G - 290], [930, G - 300]].map(([tx, ty], i) => <g key={i}><rect x={tx - 8} y={ty - 20} width={16} height={40} fill="#6b4423" /><circle cx={tx} cy={ty - 44} r={40} fill="#16a34a" /></g>)}
      {Array.from({ length: 12 }, (_, i) => { const x = rnd(i + 60) * W, y = G - 150 + rnd(i + 66) * 220; return <g key={`f${i}`}>{[0, 72, 144, 216, 288].map((an) => <circle key={an} cx={x + Math.cos(an * Math.PI / 180) * 8} cy={y + Math.sin(an * Math.PI / 180) * 8} r={7} fill={["#f9a8d4", "#fde047", "#c4b5fd", "#ffffff"][i % 4]} />)}<circle cx={x} cy={y} r={5} fill="#fb923c" /></g>; })}
    </svg>
    <Grass />
    {hay && <Hay x={HAY9} y={G + 10} s={0.8} puff={puff} />}
  </AbsoluteFill>;
};

const PC9: P = [600, G - 140];
/** The little pond on a hot, dry day (9:16). water 1..0.25, cracked mud as it shrinks. */
const Pond9: React.FC<{ water?: number }> = ({ water = 1 }) => {
  const f = useCurrentFrame(); const rx = 380 * (0.3 + 0.7 * water), ry = 70 * (0.4 + 0.6 * water);
  return <AbsoluteFill>
    <div style={{ ...FULL, background: SKYH }} />
    <svg width={460} height={460} viewBox="-230 -230 460 460" style={{ position: "absolute", left: 820 - 230, top: 360 - 230, overflow: "visible" }}>
      <circle r={150} fill="#fde68a" opacity={0.45} />
      <g transform={`rotate(${f * 0.4})`}>{Array.from({ length: 12 }, (_, i) => <path key={i} d="M-14 -120 L0 -175 L14 -120 Z" fill="#fb923c" transform={`rotate(${i * 30})`} />)}</g>
      <circle r={100} fill="#facc15" stroke="#f97316" strokeWidth={8} /><circle cx={-34} cy={-20} r={9} fill="#9a3412" /><circle cx={34} cy={-20} r={9} fill="#9a3412" />
      <path d="M-36 22 Q0 52 36 22" stroke="#9a3412" strokeWidth={8} fill="none" strokeLinecap="round" />
    </svg>
    <svg width={W} height={H} style={FULL}>
      <path d={`M-50 ${G - 300} Q300 ${G - 400} 600 ${G - 320} Q860 ${G - 380} 1130 ${G - 300} V${H} H-50 Z`} fill="#a3c45a" />
      <path d={`M-50 ${G - 260} Q540 ${G - 300} 1130 ${G - 260} V${H} H-50 Z`} fill="#bfd66a" />
      <ellipse cx={PC9[0]} cy={PC9[1]} rx={410} ry={80} fill="#c69c6d" stroke="#8b5e34" strokeWidth={6} />
      {water < 0.99 && Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2, cx = PC9[0] + Math.cos(a) * 380 * 0.6, cy = PC9[1] + Math.sin(a) * 70 * 0.6;
        return <path key={i} d={`M${cx} ${cy} l${Math.cos(a) * 50} ${Math.sin(a) * 12} l${12 - rnd(i) * 24} ${6 - rnd(i + 2) * 12} l${Math.cos(a) * 30} ${Math.sin(a) * 7}`} stroke="#8b5e34" strokeWidth={4} fill="none" opacity={clamp01((1 - water) * 2)} />; })}
      <ellipse cx={PC9[0]} cy={PC9[1]} rx={rx} ry={ry} fill="#38bdf8" stroke="#0284c7" strokeWidth={6} />
      <ellipse cx={PC9[0] - rx * 0.3} cy={PC9[1] - ry * 0.3} rx={rx * 0.35} ry={ry * 0.18} fill="#bae6fd" opacity={0.7} />
      {/* the old willow (left) */}
      <path d={`M90 ${G + 6} Q120 ${G - 260} 100 ${G - 470} L190 ${G - 470} Q180 ${G - 260} 220 ${G + 6} Z`} fill="#6b4423" stroke="#3b2412" strokeWidth={6} />
      {[[60, G - 540, 150], [200, G - 600, 170], [300, G - 520, 130]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? "#65a30d" : "#84cc16"} />)}
      {Array.from({ length: 12 }, (_, i) => { const sx = -20 + i * 34, sy = G - 560 + rnd(i) * 60, len = 220 + rnd(i + 4) * 120, sw = Math.sin(f / 30 + i * 0.6) * 14;
        return <path key={`s${i}`} d={`M${sx} ${sy} q${sw} ${len * 0.5} ${sw * 1.6} ${len}`} stroke={i % 2 ? "#65a30d" : "#84cc16"} strokeWidth={12} fill="none" strokeLinecap="round" />; })}
    </svg>
    <Grass c="#84cc16" seed={7} />
  </AbsoluteFill>;
};

const LC9: P = [540, G - 150];
/** Lily Lake (9:16). splash = local frame of a splash ripple. */
const Lake9: React.FC<{ splash?: number }> = ({ splash }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill>
    <div style={{ ...FULL, background: SKYM }} />
    <div style={{ position: "absolute", left: 800, top: 250, width: 170, height: 170, borderRadius: "50%", background: "radial-gradient(circle, #fffbeb 0%, #fde047 70%)", boxShadow: "0 0 80px 36px rgba(254,240,138,0.6)" }} />
    <Puff x={300} y={360} s={0.8} />
    <svg width={W} height={H} style={FULL}>
      <path d={`M-50 ${G - 330} Q300 ${G - 430} 600 ${G - 350} Q860 ${G - 410} 1130 ${G - 330} V${H} H-50 Z`} fill="#7dba73" />
      <path d={`M-50 ${G - 290} Q540 ${G - 320} 1130 ${G - 290} V${H} H-50 Z`} fill="#5fb760" />
      <ellipse cx={LC9[0]} cy={LC9[1] + 4} rx={540} ry={110} fill="#15803d" />
      <ellipse cx={LC9[0]} cy={LC9[1]} rx={520} ry={98} fill="#3b82f6" stroke="#1d4ed8" strokeWidth={6} />
      <ellipse cx={LC9[0] - 150} cy={LC9[1] - 30} rx={220} ry={20} fill="#93c5fd" opacity={0.6} />
      {splash !== undefined && f >= splash && [0, 1, 2].map((i) => { const t = clamp01((f - splash - i * 10) / 60); return t > 0 && t < 1 ? <ellipse key={i} cx={540} cy={LC9[1] + 20} rx={40 + t * 280} ry={8 + t * 40} fill="none" stroke="white" strokeWidth={5} opacity={1 - t} /> : null; })}
    </svg>
    {[[230, LC9[1] - 20, true], [870, LC9[1] - 10, false], [760, LC9[1] + 50, true]].map(([x, y, fl], i) => <LilyPad key={i} x={x as number} y={y as number} s={0.9} flower={fl as boolean} />)}
    <Grass seed={21} />
  </AbsoluteFill>;
};

/** Close-up of the flyers in the sky (9:16), pushed in on Kachu. */
const SkyClose: React.FC<{ kachu?: Who; kdrop?: number; puff?: number; krot?: number }> = ({ kachu = {}, kdrop = 0, puff = 0, krot = 0 }) => {
  const f = useCurrentFrame();
  return <>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #8b5cf6 0%, #f472b6 30%, #fb923c 60%, #fde68a 80%)" }} />
    <Puff x={((900 - f * 3) % 1400 + 1400) % 1400 - 160} y={420} s={1} /><Puff x={((300 - f * 3) % 1400 + 1400) % 1400 - 160} y={1200} s={0.8} />
    <AbsoluteFill style={{ transform: "scale(1.6)", transformOrigin: "540px 700px" }}><Flyers x={540} y={640} s={0.62} kdrop={kdrop} krot={krot} kachu={kachu} /></AbsoluteFill>
    {puff > 0 && [-1, 1].map((k) => <div key={k} style={{ position: "absolute", left: 540 + k * 100 - 26 * puff, top: 935 - 20 * puff, width: 52 * puff, height: 40 * puff, borderRadius: "50%", background: "#fb7185", opacity: 0.55 }} />)}
  </>;
};

/** The opening picture (also the last scene, for the loop): Pip and Rocky look up at the flying turtle. */
const Opening: React.FC<{ children?: React.ReactNode; bobo?: boolean }> = ({ children, bobo }) => {
  const { sec } = useLine(); const f = useCurrentFrame();
  return <>
    <Meadow9 />
    <Flyers x={640 + Math.sin(f / 60) * 16} y={575} s={0.85} kachu={{ mood: "excited" }} />
    <Pip x={bobo ? 170 : 210} size={bobo ? 0.68 : 0.76} mood="excited" pose="point" look={[0.6, -1]} at={sec(0.02)} />
    {bobo ? <Bobo x={400} size={0.8} mood="excited" pose="open" look={[0.6, -0.2]} /> : <Rocky x={420} size={0.72} mood="surprised" look={[0.4, -1]} />}
    {children}
  </>;
};

/* ---------- scenes ---------- */

// 0  Pip: "Look up! Is that a turtle... flying?"  (hook: Surprise)
const S0 = () => { const { at, sec } = useLine(); return (
  <Opening>
    <Txt x={540} y={235} size={100} bg="#0e7490" rotate={-3} at={sec(0.05)}>Look up!</Txt>
    <Pop at={at("flying")}><Txt x={540} y={370} size={72} bg="#db2777" rotate={2}>A flying turtle?!</Txt></Pop>
  </Opening>
); };

// 1  Bobo: "Yes! It's Kachu, in a Panchatantra tale. Here's how it happened!"
const S1 = () => { const { at } = useLine(); return <>
  <Meadow9 hay={false} />
  <Bobo x={300} size={0.9} mood="excited" pose="point" look={[1, -0.3]} jump={at("yes")} />
  <Character id="kachu" x={790} y={G} size={0.7} mood="excited" pose="wave" at={at("kachu")} look={[-0.5, 0]} face="left" />
  <Pop at={at("kachu")}><Txt x={790} y={560} size={100} color="#a3e635" stroke rotate={-3}>Kachu!</Txt></Pop>
  <Pop at={at("panchatantra")}><Txt x={540} y={300} size={84} bg="#b45309" rotate={2}>A Panchatantra tale</Txt></Pop>
  <Sparkles x={540} y={300} at={at("panchatantra")} spread={300} />
</>; };

// 2  "Kachu the turtle loved to talk. But his little pond was drying up!"
const S2 = () => { const { at, frame } = useLine(); const w = 1 - ease(frame, at("drying"), 70) * 0.75; const talk = frame < at("but"); return <>
  <Pond9 water={w} />
  <Kachu x={600} size={0.84} mood={talk ? "excited" : "worried"} pose={talk ? "open" : "cover"} look={talk ? [0, -0.4] : [0, 0.6]} talk={talk} />
  <Show at={at("talk")} until={at("but")}><Dragonfly x={260} y={600} s={1.2} /></Show>
  <Pop at={at("talk")}><Txt x={540} y={300} size={84} bg="#0e7490" rotate={-3}>Chatter chatter!</Txt></Pop>
  <Pop at={at("drying")}><Txt x={540} y={460} size={84} bg="#ea580c" rotate={3}>Drying up!</Txt></Pop>
</>; };

// 3  "His goose friends, Hansa and Neela, knew a big lake far away."
const S3 = () => { const { at } = useLine(); return <>
  <Pond9 water={0.25} />
  <Neela x={220} size={0.66} at={at("hansa")} pose="point" look={[1, -0.6]} />
  <Kachu x={540} size={0.66} mood="surprised" look={[0, -0.8]} />
  <Hansa x={860} size={0.66} at={at("hansa") + 6} look={[-1, -0.6]} />
  <Pop at={at("lake")}><div style={{ position: "absolute", left: 150, top: 230, width: 780, height: 400, borderRadius: 60, overflow: "hidden", border: "10px solid #c7d2fe", background: SKYM }}>
    <svg width={780} height={400} style={FULL}><path d="M0 220 Q240 110 470 200 Q640 130 780 200 V400 H0 Z" fill="#7dba73" /><ellipse cx={390} cy={310} rx={320} ry={54} fill="#3b82f6" stroke="#1d4ed8" strokeWidth={5} /></svg>
    <LilyPad x={280} y={320} s={0.6} flower /><LilyPad x={500} y={300} s={0.5} />
  </div></Pop>
  <Pop at={at("far")}><Txt x={540} y={720} size={80} color="#60a5fa" stroke rotate={-2}>A lake far away!</Txt></Pop>
</>; };

// 4  Kachu: "Idea! You hold a stick, and I'll hold on with my mouth!"  (Kachu's plan)
const S4 = () => { const { at, frame } = useLine(); const st = frame >= at("stick"), mo = frame >= at("mouth"); return <>
  <Pond9 water={0.25} />
  <Kachu x={540} size={0.6} mood="excited" pose="point" look={[0, -1]} />
  <Pop at={at("idea")}><Icon name="bulb" x={880} y={760} size={150} color="#facc15" /></Pop>
  <div style={{ position: "absolute", left: 110, top: 230, width: 860, height: 470, borderRadius: 60, overflow: "hidden", border: "10px solid #c7d2fe", background: "linear-gradient(180deg, #f472b6 0%, #fde68a 100%)", opacity: st ? 1 : 0 }}>
    <div style={{ position: "relative", width: 860, height: 470 }}>
      <Stick x1={220} y1={200} x2={640} y2={200} w={12} />
      <FlyGoose id="neela" bx={230} by={200} s={0.62} /><FlyGoose id="hansa" bx={640} by={200} s={0.62} phase={1} />
      {mo && <><Character id="kachu" x={430} y={200 + 349 * 0.34} size={0.34} pose="open" arms={[60, 60]} mood="happy" /><Stick x1={220} y1={200} x2={640} y2={200} w={12} /></>}
    </div>
  </div>
  <Pop at={at("idea")}><Txt x={540} y={760} size={96} bg="#7c3aed" rotate={-3}>Idea!</Txt></Pop>
</>; };

// 5  Hansa: "Clever! But don't say a word, or you'll let go!"
const S5 = () => { const { at } = useLine(); return <>
  <Pond9 water={0.25} />
  <Kachu x={330} size={0.8} mood="surprised" look={[1, -0.2]} />
  <Hansa x={800} size={0.8} pose="point" mood="thinking" />
  <Pop at={at("clever")}><Txt x={540} y={280} size={90} bg="#16a34a" rotate={-3}>Clever!</Txt></Pop>
  <Pop at={at("word")}><Icon name="chat" x={540} y={520} size={170} color="#0e7490" /></Pop>
  <Mark kind="cross" x={540} y={520} size={240} at={at("word") + 8} />
  <Pop at={at("go")}><Txt x={540} y={720} size={76} color="#fde047" stroke rotate={2}>Not one word!</Txt></Pop>
</>; };

// 6  Kachu: "Me? Quiet? Easy-peasy! I promise!"
const S6 = () => { const { at, frame } = useLine(); return <>
  <Pond9 water={0.25} />
  <Kachu x={540} size={0.92} mood="excited" pose={frame >= at("promise") ? "cheer" : "point"} look={[0, 0.2]} jump={at("easy-peasy")} />
  <Pop at={at("me")}><Txt x={260} y={300} size={84} bg="#0e7490" rotate={-4}>Me?</Txt></Pop>
  <Pop at={at("quiet")}><Txt x={800} y={300} size={84} bg="#64748b" rotate={4}>Quiet?</Txt></Pop>
  <Pop at={at("easy-peasy")}><Txt x={540} y={470} size={96} bg="#16a34a" rotate={-2}>Easy-peasy!</Txt></Pop>
</>; };

// 7  "Chomp! Flap, flap! Up they flew, over the meadow."
const S7 = () => { const { at, frame } = useLine(); const up = ease(frame, at("up"), 80); return <>
  <Meadow9 />
  <Flyers x={480} y={950 - up * 420} s={0.66} flap={frame >= at("flap") ? 1 : 0.1} bob={frame >= at("flap")} kachu={{ mood: "excited" }} />
  <Show at={at("chomp")}><Shake at={at("chomp")} dur={12}><Txt x={540} y={280} size={110} color="#fde047" stroke rotate={-3}>CHOMP!</Txt></Shake></Show>
  <Pop at={at("flap")}><Txt x={540} y={420} size={90} color="#a5f3fc" stroke rotate={3}>Flap, flap!</Txt></Pop>
</>; };

// 8  Rocky: "Wow! Who thought of that clever idea?"
const S8 = () => { const { at } = useLine(); return <>
  <Meadow9 />
  <Flyers x={620} y={480} s={0.6} kachu={{ mood: "excited", look: [-0.5, 1] }} />
  <Pip x={230} size={0.7} mood="excited" look={[0.6, -1]} />
  <Rocky x={480} size={0.84} mood="excited" pose="cheer" look={[0.6, -1]} jump={at("wow")} />
  <Pop at={at("who")}><Txt x={540} y={260} size={84} bg="#475569" rotate={-3}>Who thought of that?</Txt></Pop>
</>; };

// 9  "Kachu felt so proud. He just had to answer."
const S9 = () => { const { at, frame } = useLine(); const wig = frame >= at("answer") ? Math.sin(frame / 3) * 6 : 0; return <>
  <SkyClose kachu={{ mood: "excited", look: [0, 1] }} puff={0.5 + ease(frame, at("proud"), 30) * 0.5} krot={wig} />
  <Pop at={at("proud")}><Txt x={540} y={280} size={110} bg="#ca8a04" rotate={-3}>So proud!</Txt></Pop>
  <Sparkles x={540} y={900} at={at("proud")} spread={260} />
  <Pop at={at("answer")}><Txt x={540} y={1250} size={76} bg="#7c3aed" rotate={2}>Must... answer...</Txt></Pop>
</>; };

// 10  Kachu: "It was my ideeeaaa...!"
const S10 = () => { const { at, frame, dur } = useLine(); return <>
  <SkyClose kachu={{ mood: "excited", look: [0, 1] }} kdrop={ease(frame, dur - 20, 20) * 60} />
  <Pop at={at("ideeeaaa")}><Txt x={540} y={300} size={110} bg="#0e7490" rotate={4}>MY IDEA!</Txt></Pop>
</>; };

// 11  "Oops! He let go! Plop! Right into a soft haystack."
const S11 = () => { const { at, frame } = useLine(); const pl = at("plop"), og = at("oops"); const p = clamp01((frame - og) / Math.max(1, pl - og)); return <>
  <Meadow9 puff={pl} />
  <FlyGoose id="neela" bx={300} by={330} s={0.55} /><FlyGoose id="hansa" bx={560} by={326} s={0.55} phase={1} />
  <Stick x1={300} y1={330} x2={560} y2={326} w={10} />
  {frame < pl && <div style={{ ...FULL, transform: `rotate(${frame * 6}deg)`, transformOrigin: `${430 + p * (HAY9 - 430)}px ${500 + p * 400}px` }}>
    <Character id="kachu" x={430 + p * (HAY9 - 430)} y={500 + p * 400 + 110} size={0.34} mood="surprised" arms={[150, 150]} />
  </div>}
  {frame >= pl && <svg width={W} height={H} style={FULL}><ellipse cx={HAY9 - 20} cy={G - 120} rx={40} ry={20} fill="#0e7490" stroke="#164e63" strokeWidth={4} /><path d={`M${HAY9 - 52} ${G - 128} l-22 -34 M${HAY9 + 10} ${G - 128} l22 -34`} stroke="#a3e635" strokeWidth={14} strokeLinecap="round" /></svg>}
  <Show at={og}><Shake at={og} dur={12}><Txt x={300} y={560} size={110} color="#fde047" stroke rotate={-4}>OOPS!</Txt></Shake></Show>
  <Show at={pl}><Shake at={pl} dur={14}><Txt x={HAY9 - 120} y={760} size={120} color="#fde047" stroke rotate={3}>PLOP!</Txt></Shake></Show>
  <Pop at={at("soft")}><Txt x={360} y={1000} size={80} bg="#ca8a04" rotate={-2}>Soft hay!</Txt></Pop>
</>; };

// 12  Kachu: "I'm okay! Next time, I'll stay quiet."
const S12 = () => { const { at } = useLine(); const [nx, ny] = vp(660, G, 0.8, "left", 100, 112); return <>
  <Meadow9 hay={false} />
  <Hay x={HAY9 + 120} y={G + 10} s={0.6} />
  <Pip x={190} size={0.66} mood="happy" look={[1, -0.2]} />
  <Rocky x={380} size={0.68} mood="happy" look={[1, -0.2]} />
  <Character id="kachu" x={660} y={G} size={0.8} mood="excited" pose="cheer" look={[-1, 0]} face="left" jump={at("okay")} />
  <svg width={W} height={H} style={FULL}><path d={`M${nx - 30} ${ny - 6} l60 -14 M${nx - 20} ${ny + 6} l46 10 M${nx + 4} ${ny - 18} l14 34`} stroke="#eab308" strokeWidth={7} strokeLinecap="round" /></svg>
  <Pop at={at("okay")}><Txt x={540} y={280} size={100} bg="#16a34a" rotate={-3}>I'm okay!</Txt></Pop>
  <Pop at={at("quiet")}><Txt x={540} y={430} size={76} bg="#7c3aed" rotate={2}>Next time: quiet!</Txt></Pop>
</>; };

// 13  "This time, Kachu held on tight, all the way to Lily Lake. Splash!"
const S13 = () => { const { at, frame } = useLine(); const sp = at("splash"), lk = at("lily"); return <>
  {frame < lk ? <>
    <SkyClose kachu={{ mood: "happy", look: [0, 1] }} />
    <Pop at={at("tight")}><Txt x={540} y={280} size={96} bg="#16a34a" rotate={-3}>Hold on tight!</Txt></Pop>
  </> : <>
    <Lake9 splash={sp} />
    <Character id="neela" x={200} y={G} size={0.6} look={[1, 0]} mood="excited" />
    <Character id="hansa" x={880} y={G} size={0.6} face="left" look={[-1, 0]} mood="excited" />
    <div style={{ ...FULL, clipPath: frame >= sp ? `inset(0 0 ${H - (LC9[1] + 40)}px 0)` : undefined }}>
      <Character id="kachu" x={540} y={frame >= sp ? LC9[1] + 150 : G - ease(frame, lk, 20) * 60} size={0.66} mood="excited" pose="cheer" look={[0, 0]} />
    </div>
    <Pop at={lk}><Txt x={540} y={300} size={100} bg="#db2777" rotate={-3}>Lily Lake!</Txt></Pop>
    <Show at={sp}><Shake at={sp} dur={14}><Txt x={540} y={460} size={130} color="#fde047" stroke rotate={3}>SPLASH!</Txt></Shake></Show>
  </>}
</>; };

// 14  Bobo: "Think before you speak. Sometimes, quiet is best!"  (the lesson)
const S14 = () => { const { at } = useLine(); return <>
  <Lake9 />
  <div style={{ ...FULL, clipPath: `inset(0 0 ${H - (LC9[1] + 40)}px 0)` }}><Character id="kachu" x={760} y={LC9[1] + 150} size={0.62} mood="excited" pose="wave" look={[-0.6, 0]} face="left" /></div>
  <Bobo x={300} size={0.86} mood="excited" pose="cheer" look={[0.4, -0.2]} jump={at("speak")} />
  <Txt x={540} y={280} size={84} bg="#db2777" rotate={-2} at={at("think")}>Think before</Txt>
  <Pop at={at("speak")}><Txt x={540} y={420} size={110} color="#fde047" stroke rotate={2}>you speak!</Txt></Pop>
  <Pop at={at("best")}><Txt x={540} y={580} size={76} bg="#2563eb" rotate={-2}>Quiet is best!</Txt></Pop>
  <Sparkles x={540} y={420} at={at("speak")} spread={360} count={9} />
</>; };

// 15  Bobo: "Little explorers, could YOU stay quiet all the way?"  (back to the opening picture, for the loop)
const S15 = () => { const { at } = useLine(); return (
  <Opening bobo>
    <Pop at={at("you")}><Txt x={540} y={235} size={100} bg="#7c3aed" rotate={-3}>And YOU?</Txt></Pop>
    <Pop at={at("quiet")}><Txt x={540} y={370} size={68} bg="#0e7490" rotate={2}>Could you stay quiet?</Txt></Pop>
  </Opening>
); };

/* ---------- cover art (no text): Kachu BIG, popping out of the soft haystack with straw on his nose; the geese circle above ---------- */
const CoverArt: React.FC = () => { const [nx, ny] = vp(560, G + 40, 1.25, "right", 100, 112); return <>
  <Meadow9 hay={false} drift={false} />
  <FlyGoose id="neela" bx={330} by={520} s={0.7} /><FlyGoose id="hansa" bx={760} by={510} s={0.7} phase={1.2} />
  <Stick x1={330} y1={520} x2={760} y2={510} w={12} />
  <Character id="kachu" x={560} y={G + 40} size={1.25} mood="excited" pose="cheer" look={[0, -0.2]} />
  <svg width={W} height={H} style={FULL}><path d={`M${nx - 50} ${ny - 10} l100 -24 M${nx - 34} ${ny + 10} l78 16 M${nx + 6} ${ny - 30} l24 56`} stroke="#eab308" strokeWidth={11} strokeLinecap="round" /></svg>
  <svg width={W} height={H} style={FULL}><path d={`M40 ${G + 110} Q60 ${G - 150} 300 ${G - 200} Q540 ${G - 260} 780 ${G - 200} Q1020 ${G - 150} 1040 ${G + 110} Z`} fill="#facc15" stroke="#a16207" strokeWidth={8} />
    {Array.from({ length: 22 }, (_, i) => { const px = 100 + rnd(i + 3) * 880, py = G - 150 + rnd(i + 9) * 220; return <path key={i} d={`M${px} ${py} q${10 - rnd(i) * 20} -24 ${-6 + rnd(i + 1) * 12} -46`} stroke={i % 2 ? "#ca8a04" : "#fde047"} strokeWidth={7} fill="none" strokeLinecap="round" />; })}</svg>
  <Sparkles x={560} y={700} spread={380} color="#fef08a" count={9} />
</>; };

export default episode({
  id: "e22",
  timing,
  world: "story",
  accent: "#22d3ee",
  flags: {},
  thumb: { art: CoverArt, title: "Oops! Kachu let go!", sub: "Can he stay quiet?", color: "#a3e635" },
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15],
});
