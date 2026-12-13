// x02: Bobo the Story Explorer, Episode 2: "Bobo and the Little Friend Nobody Noticed"  (16:9 long video)
// Script by Aryan (Watermelon Kids). Words kept, except: Bobo's greeting added as line 0, "overalls" -> "hoodie" (his look),
// the shy new bunny is called Lulu (Mimi is the kitten), and "he said / asked / shouted" tags are dropped where the
// character's own voice already says the line. Lesson: be kind, include everyone, never let anyone feel alone.
// Frame 1920x1080, feet on GY = 800, captions own y 846-1046.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import timing from "../timing/x02.json";
import { episode, useLine, Character, Icon, Txt, Bubble, Glyph, Sparkles, Hearts, Bush, Move, Shake, Show, Pop, Float, ease } from "../kit";
import type { Mood, Pose } from "../kit";
import { World, Butterflies, Bird, TitleSign, Notes, Close } from "./x01";
import type { Time } from "./x01";

/** Text that may run wide in 16:9 (one line instead of wrapping). */
const T: React.FC<React.ComponentProps<typeof Txt>> = (p) => <Txt maxWidth={1760} {...p} />;
const FULL: React.CSSProperties = { position: "absolute", inset: 0 };
const W = 1920, GY = 800;
type Who = Partial<{ x: number; y: number; size: number; mood: Mood; pose: Pose; look: [number, number]; face: "left" | "right"; holding: string; walk: boolean; jump: number; at: number; out: number; arms: [number, number] }>;

const Bobo: React.FC<Who> = (p) => <Character id="bobo" x={700} y={GY} size={0.8} {...p} />;
const Lulu: React.FC<Who> = (p) => <Character id="lulu" x={1100} y={GY} size={0.62} {...p} />;
const Squirrel: React.FC<Who> = (p) => <Character id="squirrel" x={1300} y={GY} size={0.56} {...p} />;
const Deer: React.FC<Who> = (p) => <Character id="deer" x={1500} y={GY} size={0.62} {...p} />;

/* ============================== the playground ============================== */

/** Big shady tree on the left of the playground (Bobo sits under it). */
const BigTree: React.FC<{ x?: number }> = ({ x = 260 }) => (
  <svg width={W} height={1080} style={FULL}>
    <path d={`M${x - 46} ${GY + 6} Q${x - 30} ${GY - 200} ${x - 24} ${GY - 330} H${x + 24} Q${x + 30} ${GY - 200} ${x + 46} ${GY + 6} Z`} fill="#92400e" stroke="#78350f" strokeWidth={5} />
    <circle cx={x - 140} cy={GY - 400} r={150} fill="#15803d" /><circle cx={x + 150} cy={GY - 390} r={150} fill="#16a34a" />
    <circle cx={x} cy={GY - 470} r={190} fill="#22c55e" /><circle cx={x - 60} cy={GY - 540} r={90} fill="#4ade80" opacity={0.7} />
    {[[x - 120, GY - 420], [x + 90, GY - 480], [x + 170, GY - 360], [x - 20, GY - 380]].map(([ax, ay], i) => <circle key={i} cx={ax} cy={ay} r={13} fill="#ef4444" stroke="#991b1b" strokeWidth={3} />)}
  </svg>
);

/** Swings + slide on the right side. */
const Equipment: React.FC = () => {
  const f = useCurrentFrame();
  const sw = Math.sin(f / 22) * 18;
  return (
    <svg width={W} height={1080} style={FULL}>
      {/* swing set */}
      <path d={`M1230 ${GY + 6} L1290 ${GY - 330} L1350 ${GY + 6} M1560 ${GY + 6} L1620 ${GY - 330} L1680 ${GY + 6}`} stroke="#dc2626" strokeWidth={18} fill="none" strokeLinecap="round" />
      <rect x={1280} y={GY - 344} width={350} height={22} rx={10} fill="#ef4444" />
      {[1390, 1520].map((sx, i) => { const a = (i ? -sw : sw) * 0.6; return <g key={sx} transform={`rotate(${a} ${sx} ${GY - 330})`}><line x1={sx - 30} y1={GY - 330} x2={sx - 30} y2={GY - 120} stroke="#475569" strokeWidth={5} /><line x1={sx + 30} y1={GY - 330} x2={sx + 30} y2={GY - 120} stroke="#475569" strokeWidth={5} /><rect x={sx - 42} y={GY - 124} width={84} height={16} rx={6} fill={i ? "#3b82f6" : "#facc15"} /></g>; })}
      {/* slide */}
      <path d={`M1760 ${GY + 6} V${GY - 260} M1830 ${GY + 6} V${GY - 260}`} stroke="#2563eb" strokeWidth={14} />
      {[0, 1, 2, 3].map((k) => <line key={k} x1={1760} y1={GY - 40 - k * 60} x2={1830} y2={GY - 40 - k * 60} stroke="#2563eb" strokeWidth={10} />)}
      <path d={`M1760 ${GY - 260} Q1700 ${GY - 180} 1660 ${GY - 40} Q1650 ${GY} 1610 ${GY + 4} L1640 ${GY + 4} Q1680 ${GY - 30} 1700 ${GY - 120} Q1730 ${GY - 220} 1790 ${GY - 262} Z`} fill="#facc15" stroke="#ca8a04" strokeWidth={5} />
    </svg>
  );
};

const Playground: React.FC<{ time?: Time; bush?: boolean }> = ({ time = "day", bush = true }) => (
  <>
    <World time={time} />
    <Equipment />
    <BigTree />
    {bush && <LittleBush />}
  </>
);
/** The little bush Lulu hides behind (x 800). Drawn again on top of her to hide her. */
const LittleBush: React.FC<{ shake?: number }> = ({ shake = 0 }) => {
  const f = useCurrentFrame();
  return <div style={{ ...FULL, transform: `translateX(${Math.sin(f / 2) * 6 * shake}px)` }}><Bush x={820} y={GY + 10} scale={1.25} berries="#f472b6" /></div>;
};

/** A big striped beach ball. */
const BeachBall: React.FC<{ x: number; y: number; size?: number; spin?: number }> = ({ x, y, size = 110, spin = 0 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ position: "absolute", left: x - size / 2, top: y - size / 2, transform: `rotate(${spin}deg)` }}>
    <circle cx={50} cy={50} r={46} fill="white" stroke="#334155" strokeWidth={4} />
    {["#ef4444", "#facc15", "#3b82f6"].map((c, i) => <path key={c} d={`M50 50 L${50 + 46 * Math.cos((i * 120 * Math.PI) / 180)} ${50 + 46 * Math.sin((i * 120 * Math.PI) / 180)} A46 46 0 0 1 ${50 + 46 * Math.cos(((i * 120 + 60) * Math.PI) / 180)} ${50 + 46 * Math.sin(((i * 120 + 60) * Math.PI) / 180)} Z`} fill={c} />)}
    <circle cx={50} cy={50} r={8} fill="white" stroke="#334155" strokeWidth={3} />
  </svg>
);

/** The friends busy playing on the right: deer running, squirrel jumping, Pip + Rocky tossing the beach ball. */
const BusyFriends: React.FC<{ stop?: number; look?: boolean }> = ({ stop = 1e9, look }) => {
  const f = useCurrentFrame();
  const t = Math.min(f, stop);
  const stopped = f >= stop;
  const deerX = 1150 + Math.sin(t / 30) * 130;
  const ballP = (t / 50) % 2, toss = ballP < 1 ? ballP : 2 - ballP;
  const bx = 1430 + (1700 - 1430) * toss, by = GY - 330 - Math.sin(toss * Math.PI) * 170;
  const lk = (x: number): [number, number] => (look ? [x > 900 ? -1 : 1, 0] : [0, 0]);
  return <>
    <Deer x={deerX} size={0.55} mood={stopped ? "surprised" : "excited"} walk={!stopped} face={Math.cos(t / 30) > 0 ? "right" : "left"} look={look ? [-1, 0] : [1, 0]} />
    <Squirrel x={1010} size={0.5} mood={stopped ? "surprised" : "excited"} jump={stopped ? undefined : t - (t % 30)} pose={stopped ? "idle" : "cheer"} look={lk(1010)} face={look ? "left" : "right"} />
    <Character id="pip" x={1430} y={GY} size={0.56} mood={stopped ? "surprised" : "excited"} pose={stopped ? "idle" : "cheer"} look={look ? [-1, 0] : [1, -0.6]} face={look ? "left" : "right"} />
    <Character id="rocky" x={1720} y={GY} size={0.58} mood={stopped ? "surprised" : "excited"} pose={stopped ? "idle" : "cheer"} face="left" look={[-1, -0.6]} />
    <BeachBall x={stopped ? 1575 : bx} y={stopped ? GY - 30 : by} spin={t * 4} />
  </>;
};

/** A ball flying along an arc from a to b, starting at local frame `at`. */
const Throw: React.FC<{ a: [number, number]; b: [number, number]; at: number; dur?: number; h?: number; beach?: boolean }> = ({ a, b, at, dur = 30, h = 220, beach }) => {
  const f = useCurrentFrame(); if (f < at) return null;
  const p = ease(f, at, dur), x = a[0] + (b[0] - a[0]) * p, y = a[1] + (b[1] - a[1]) * p - Math.sin(p * Math.PI) * h;
  if (p >= 1) return null;
  return beach ? <BeachBall x={x} y={y} spin={f * 8} /> : <Icon name="redball" x={x} y={y} size={90} color="#ef4444" rotate={f * 8} />;
};

/** Bobo sitting down (squashed a little), with an optional plop. */
const Sitting: React.FC<{ x: number; s?: number; children: React.ReactNode }> = ({ x, s = 1, children }) => (
  <div style={{ ...FULL, transformOrigin: `${x}px ${GY}px`, transform: `translateY(${16 * s}px) scale(${1 + 0.05 * s}, ${1 - 0.1 * s})` }}>{children}</div>
);

/** Small grey sad cloud. */
const SadCloud: React.FC<{ x: number; y: number; at?: number }> = ({ x, y, at = 0 }) => {
  const f = useCurrentFrame(); if (f < at) return null;
  return <Float amp={6}><svg width={220} height={170} viewBox="0 0 260 200" style={{ position: "absolute", left: x - 110, top: y - 85 }}><path d="M40 110 A40 40 0 0 1 50 40 A55 55 0 0 1 150 30 A45 45 0 0 1 225 65 A28 28 0 0 1 225 110 Z" fill="#94a3b8" />{[70, 120, 170].map((cx, i) => <path key={cx} d={`M${cx} ${130 + ((f / 2 + i * 10) % 50)} q 6 12 0 18 q -6 -6 0 -18 Z`} fill="#60a5fa" />)}</svg></Float>;
};

/** Watermelon slice (the channel's mascot fruit). */
const Melon: React.FC<{ x: number; y: number; size?: number; at?: number }> = ({ x, y, size = 200, at }) => (
  <Pop at={at}><svg width={size} height={size * 0.62} viewBox="0 0 100 62" style={{ position: "absolute", left: x - size / 2, top: y - size * 0.31 }}>
    <path d="M4 6 A46 46 0 0 0 96 6 Z" fill="#16a34a" /><path d="M10 6 A40 40 0 0 0 90 6 Z" fill="#bbf7d0" /><path d="M14 6 A36 36 0 0 0 86 6 Z" fill="#f43f5e" />
    {[[30, 16], [44, 26], [58, 20], [70, 12], [50, 12], [38, 34], [62, 32]].map(([sx, sy]) => <ellipse key={sx * sy} cx={sx} cy={sy} rx={2.4} ry={3.6} fill="#1e293b" />)}
  </svg></Pop>
);

/** A pill button for the outro. */
const Pill: React.FC<{ x: number; y: number; bg: string; icon?: string; at?: number; children: React.ReactNode }> = ({ x, y, bg, icon, at, children }) => (
  <Pop at={at}><div style={{ position: "absolute", left: x, top: y, transform: "translateX(-50%)", display: "flex", alignItems: "center", gap: 12, background: bg, borderRadius: 50, padding: "14px 34px", fontFamily: "Rubik", fontWeight: 900, fontSize: 60, color: "white", border: "6px solid white", boxShadow: "0 10px 0 rgba(0,0,0,0.15)", whiteSpace: "nowrap" }}>{icon && <Glyph name={icon} size={66} color={icon === "bell" ? "#facc15" : "white"} />}{children}</div></Pop>
);

/* ============================== scenes ============================== */

// 0  Bobo's greeting
const S0 = () => { const { at, sec, frame } = useLine(); return <>
  <World />
  <TitleSign at={sec(0.05)} />
  <Bobo x={560} size={0.9} mood="excited" pose={frame >= at("ready") ? "cheer" : "wave"} look={[0.2, 0.3]} at={sec(0.05)} jump={at("begin")} />
  <T x={1380} y={640} size={70} bg="#2563eb" rotate={2} at={at("explorers")}>Hello, little explorers!</T>
  <Sparkles x={560} y={300} at={at("begin")} spread={300} count={10} />
</>; };

// 1  "It was a beautiful sunny morning in the little forest."
const S1 = () => { const { at, sec } = useLine(); return <>
  <World scroll={100} />
  <T x={960} y={130} size={66} bg="#db2777" at={sec(0.05)}>Bobo and the Little Friend Nobody Noticed</T>
  <Sparkles x={1640} y={170} at={at("sunny")} spread={170} />
  <T x={600} y={420} size={84} bg="#f59e0b" rotate={-3} at={at("sunny")}>A sunny morning!</T>
</>; };

// 2  "Birds were singing, butterflies were dancing, and all the little animals were getting ready to play."
const S2 = () => { const { at } = useLine(); return <>
  <World scroll={300} />
  <Bird x={420} y={260} color="#60a5fa" at={at("birds")} flyFrom={[-100, 100]} /><Bird x={620} y={200} color="#facc15" at={at("birds") + 12} flyFrom={[-100, 60]} />
  <Notes x={520} y={220} at={at("singing")} />
  <Butterflies cx={1100} cy={330} at={at("butterflies")} n={5} spread={280} />
  <Squirrel x={1450} size={0.5} mood="happy" pose="cheer" at={at("animals")} look={[-0.5, -0.3]} jump={at("play")} />
  <Deer x={1680} size={0.55} mood="happy" at={at("animals") + 10} face="left" look={[-1, -0.2]} />
</>; };

// 3  "And guess who was getting ready too?"
const S3 = () => { const { at } = useLine(); return <>
  <World scroll={400} />
  <LittleBush shake={1} />
  <Pop at={at("guess")}><Icon name="question" x={820} y={420} size={220} color="#facc15" rotate={8} /></Pop>
  <T x={1300} y={300} size={90} color="#7c3aed" stroke rotate={-3} at={at("who")}>Guess who?</T>
</>; };

// 4  "Our little friend Bobo!"
const S4 = () => { const { at } = useLine(); return <>
  <World scroll={400} />
  <Bobo x={820} size={0.9} mood="excited" pose="cheer" at={at("our")} jump={at("bobo")} look={[0, 0.4]} />
  <Sparkles x={820} y={400} at={at("bobo")} spread={340} count={12} />
  <Show at={at("bobo")}><Shake at={at("bobo")} dur={18} amount={8}><T x={1380} y={300} size={140} color="#2563eb" stroke rotate={-4}>BOBO!</T></Shake></Show>
</>; };

// 5  "Bobo was wearing his favourite blue hoodie and carrying his little red ball."
const S5 = () => { const { at } = useLine(); return <>
  <World scroll={400} />
  <Bobo x={760} size={0.95} mood="happy" pose="hold" holding="redball" look={[0.3, 0.3]} />
  <T x={1340} y={300} size={80} bg="#2563eb" rotate={-2} at={at("hoodie")}>Blue hoodie</T>
  <Pop at={at("ball")}><Icon name="redball" x={1340} y={520} size={170} color="#ef4444" /></Pop>
  <T x={1340} y={680} size={70} bg="#ef4444" at={at("ball")}>Red ball</T>
</>; };

// 6  "He was super excited!"
const S6 = () => { const { at, frame } = useLine(); const s = at("super"); return <>
  <World scroll={400} />
  <Bobo x={900} size={0.9} mood="excited" pose="cheer" holding="redball" jump={[s, s + 26, s + 52].filter((k) => k <= frame).pop()} />
  <Sparkles x={900} y={350} at={s} spread={320} count={10} />
  <T x={1450} y={300} size={100} color="#db2777" stroke rotate={4} at={at("excited")}>Super excited!</T>
</>; };

// 7  Bobo: "Today is going to be the BEST day ever!"
const S7 = () => { const { at } = useLine(); return <>
  <World scroll={400} />
  <Bobo x={760} size={0.95} mood="excited" pose="cheer" holding="redball" look={[0.3, -0.3]} jump={at("best")} />
  <Show at={at("best")}><Shake at={at("best")} dur={20} amount={10}><T x={1380} y={320} size={130} color="#f59e0b" stroke rotate={-4}>BEST DAY EVER!</T></Shake></Show>
  <Sparkles x={1380} y={320} at={at("best")} spread={340} />
</>; };

// 8  "He quickly ran towards the playground."  (the forest whooshes past)
const S8 = () => { const { at, frame } = useLine(); return <>
  <World scroll={400 + frame * 9} />
  <Bobo x={900} mood="excited" walk holding="redball" look={[1, 0]} />
  <svg width={W} height={1080} style={FULL}>{[0, 1, 2].map((i) => <line key={i} x1={620 - i * 30} y1={520 + i * 60} x2={760 - i * 30} y2={520 + i * 60} stroke="white" strokeWidth={10} strokeLinecap="round" opacity={0.8} />)}</svg>
  <T x={1480} y={300} size={86} bg="#16a34a" rotate={3} at={at("playground")}>To the playground!</T>
</>; };

// 9  "When Bobo reached the playground, he saw all his friends playing together."
const S9 = () => { const { at, frame } = useLine(); return <>
  <Playground />
  <BusyFriends />
  <Move at={0} dur={40} by={[260, 0]}><Bobo x={330} size={0.78} mood={frame >= at("friends") ? "excited" : "happy"} walk={frame < 40} holding="redball" look={[1, 0]} /></Move>
  <T x={1300} y={120} size={84} bg="#0ea5e9" at={at("playground")}>The playground!</T>
</>; };

// 10  "Some were running. Some were jumping."
const S10 = () => { const { at } = useLine(); return <>
  <Playground />
  <BusyFriends />
  <Bobo x={590} size={0.78} mood="happy" holding="redball" look={[1, 0]} />
  <T x={1150} y={180} size={80} bg="#f97316" rotate={-3} at={at("running")}>Running!</T>
  <T x={1550} y={130} size={80} bg="#8b5cf6" rotate={3} at={at("jumping")}>Jumping!</T>
</>; };

// 11  "And some were playing with a big colourful ball."
const S11 = () => { const { at } = useLine(); return <>
  <Playground />
  <BusyFriends />
  <Bobo x={590} size={0.78} mood="happy" holding="redball" look={[1, -0.3]} />
  <T x={1560} y={120} size={80} bg="#ef4444" rotate={3} at={at("ball")}>A big colourful ball!</T>
</>; };

// 12  "Bobo smiled and waved."
const S12 = () => { const { at } = useLine(); return <>
  <Playground />
  <BusyFriends />
  <Bobo x={590} size={0.82} mood="happy" pose={useCurrentFrame() >= at("waved") ? "wave" : "idle"} holding="redball" look={[1, 0]} />
</>; };

// 13  Bobo: "Hello, everyone! Can I play too?"
const S13 = () => { const { at } = useLine(); return <>
  <Playground />
  <BusyFriends />
  <Bobo x={590} size={0.82} mood="excited" pose="wave" holding="redball" look={[1, 0]} />
  <Bubble x={720} y={180} size={64} tail="down-left" at={at("hello")}>Can I play too?</Bubble>
</>; };

// 14  "But nobody heard him. They were all busy playing."
const S14 = () => { const { at, frame } = useLine(); return <>
  <Playground />
  <BusyFriends />
  <Bobo x={590} size={0.82} mood={frame >= at("nobody") ? "neutral" : "happy"} holding="redball" look={[1, 0]} />
  <T x={600} y={150} size={80} bg="#64748b" rotate={-3} at={at("nobody")}>Nobody heard...</T>
  <T x={1400} y={130} size={76} bg="#f59e0b" rotate={3} at={at("busy")}>So busy!</T>
</>; };

// 15  "Bobo tried again."
const S15 = () => { const { at } = useLine(); return <>
  <Playground />
  <BusyFriends />
  <Move at={at("tried")} dur={30} by={[90, 0]}><Bobo x={590} size={0.82} mood="neutral" holding="redball" look={[1, 0]} walk={useCurrentFrame() < at("tried") + 30} /></Move>
  <T x={640} y={150} size={80} bg="#0ea5e9" at={at("again")}>One more time...</T>
</>; };

// 16  Bobo: "Hey, friends! Can I join you?"
const S16 = () => { const { at } = useLine(); return <>
  <Playground />
  <BusyFriends />
  <Bobo x={680} size={0.84} mood="excited" pose="cheer" holding="redball" look={[1, -0.2]} jump={at("hey")} />
  <Bubble x={820} y={170} size={70} tail="down-left" at={at("hey")}>Can I join you?</Bubble>
</>; };

// 17  "Still, nobody noticed him."
const S17 = () => { const { at } = useLine(); return <>
  <Playground />
  <BusyFriends />
  <Bobo x={680} size={0.82} mood="worried" holding="redball" look={[1, 0]} />
  <T x={680} y={150} size={80} bg="#64748b" rotate={-2} at={at("nobody")}>Still nobody...</T>
</>; };

// 18  "His little smile slowly disappeared."  (close on Bobo)
const S18 = () => { const { at, frame } = useLine(); const d = at("disappeared"); return <>
  <Close to={1.9} cx={680} cy={420} dur={60}><Playground /><BusyFriends /><Bobo x={680} size={0.82} mood={frame >= d ? "sad" : frame >= at("slowly") ? "neutral" : "happy"} holding="redball" look={[0.6, 0.3]} /></Close>
</>; };

// 19  "He sat under a big tree and looked at the others."
const S19 = () => { const { at, frame } = useLine(); const s = ease(frame, at("sat"), 12); return <>
  <Playground />
  <BusyFriends />
  <Sitting x={360} s={s}><Bobo x={360} size={0.78} mood="sad" holding="redball" look={frame >= at("looked") ? [1, 0] : [0, 0.6]} /></Sitting>
  <T x={360} y={130} size={76} bg="#475569" at={at("tree")}>Under the big tree</T>
</>; };

// 20  Bobo: "Maybe they don't want to play with me."
const S20 = () => { const { at } = useLine(); return <>
  <Close to={1.6} cx={360} cy={480} dur={40}><Playground /><BusyFriends /><Sitting x={360}><Bobo x={360} size={0.78} mood="sad" holding="redball" look={[0.6, 0.6]} /></Sitting></Close>
  <SadCloud x={500} y={160} at={at("maybe")} />
  <Bubble x={1200} y={300} thought tail="down-left" size={62} at={at("play")}>Don't they want me?</Bubble>
</>; };

// 21  "Just then, Bobo heard a tiny sound."
const S21 = () => { const { at, frame } = useLine(); return <>
  <Playground />
  <LittleBush shake={frame >= at("sound") ? 1 : 0} />
  <Sitting x={360}><Bobo x={360} size={0.78} mood={frame >= at("heard") ? "surprised" : "sad"} holding="redball" look={[1, 0.2]} /></Sitting>
  <Pop at={at("sound")}><Icon name="speaker" x={820} y={430} size={110} color="#94a3b8" /></Pop>
  <T x={820} y={300} size={76} bg="#8b5cf6" at={at("tiny")}>A tiny sound...</T>
</>; };

// 22  Lulu: "Sniff... sniff..."  (behind the bush)
const S22 = () => { const { at } = useLine(); return <>
  <Playground bush={false} />
  <Lulu x={840} y={GY + 40} size={0.55} mood="sad" face="left" look={[-0.2, 0.6]} />
  <LittleBush shake={1} />
  <Sitting x={360}><Bobo x={360} size={0.78} mood="surprised" holding="redball" look={[1, 0.2]} /></Sitting>
  <T x={760} y={380} size={80} color="#64748b" stroke rotate={-6} at={at("sniff", 1)}>sniff...</T>
  <T x={980} y={300} size={80} color="#64748b" stroke rotate={6} at={at("sniff", 2)}>sniff...</T>
</>; };

// 23  "He looked around."
const S23 = () => { const { at, frame } = useLine(); const l = at("looked"); const lk: [number, number] = frame < l ? [1, 0] : Math.floor((frame - l) / 25) % 2 ? [1, 0.2] : [-1, 0.2]; return <>
  <Playground />
  <Bobo x={420} size={0.8} mood="thinking" holding="redball" look={lk} />
  <Pop at={l}><Icon name="search" x={420} y={160} size={130} color="#0ea5e9" /></Pop>
</>; };

// 24  "Behind a little bush, he saw a small yellow rabbit sitting alone."
const S24 = () => { const { at } = useLine(); return <>
  <Playground bush={false} />
  <LittleBush />
  <Lulu x={1000} y={GY + 10} size={0.58} mood="sad" face="left" look={[0, 0.5]} at={at("rabbit")} />
  <Bobo x={420} size={0.8} mood="surprised" holding="redball" look={[1, 0.3]} />
  <T x={1000} y={250} size={76} bg="#ca8a04" rotate={3} at={at("rabbit")}>A little yellow bunny</T>
  <T x={1000} y={380} size={66} bg="#64748b" at={at("alone")}>all alone</T>
</>; };

/** Bobo and Lulu by the bush (the friendship scenes). */
const Pair: React.FC<{ bobo?: Who; lulu?: Who; time?: Time; dim?: boolean }> = ({ bobo = {}, lulu = {}, time }) => (
  <>
    <Playground time={time} bush={false} />
    <Bush x={1240} y={GY + 10} scale={1.25} berries="#f472b6" />
    <Bobo x={720} size={0.82} mood="happy" look={[1, 0.3]} holding="redball" {...bobo} />
    <Lulu x={1040} size={0.62} mood="happy" face="left" look={[-1, -0.3]} {...lulu} />
  </>
);

// 25  "Bobo walked closer."
const S25 = () => { const { at, frame } = useLine(); return <>
  <Playground bush={false} />
  <Bush x={1240} y={GY + 10} scale={1.25} berries="#f472b6" />
  <Lulu x={1040} size={0.6} mood="sad" face="left" look={[0, 0.5]} />
  <Move at={at("walked")} dur={45} by={[300, 0]}><Bobo x={420} size={0.82} mood="happy" walk={frame < at("walked") + 45} holding="redball" look={[1, 0.3]} /></Move>
</>; };

// 26  Bobo: "Hello! Why are you sitting here all alone?"
const S26 = () => { const { at } = useLine(); return <>
  <Pair bobo={{ pose: "wave", look: [1, 0.4] }} lulu={{ mood: "sad", look: [0, 0.5] }} />
  <Bubble x={720} y={150} size={60} tail="down-left" at={at("hello")}>Hello!</Bubble>
</>; };

// 27  "The little rabbit looked up."
const S27 = () => { const { at, frame } = useLine(); return <>
  <Pair bobo={{ look: [1, 0.4] }} lulu={{ mood: frame >= at("up") ? "surprised" : "sad", look: frame >= at("up") ? [-1, -0.6] : [0, 0.5] }} />
</>; };

// 28  Lulu: "My name is Lulu. I'm new here."
const S28 = () => { const { at } = useLine(); return <>
  <Pair bobo={{ look: [1, 0.4] }} lulu={{ mood: "neutral", pose: "wave", look: [-1, -0.4] }} />
  <T x={1040} y={240} size={110} color="#ca8a04" stroke rotate={-3} at={at("lulu")}>Lulu</T>
  <T x={1460} y={360} size={70} bg="#0ea5e9" rotate={3} at={at("new")}>New here!</T>
</>; };

// 29  Lulu: "I don't know anybody, and I'm too shy to ask them to play."
const S29 = () => { const { at } = useLine(); return <>
  <Pair bobo={{ mood: "worried", look: [1, 0.4] }} lulu={{ mood: "worried", pose: "cover", look: [-0.4, 0.4] }} />
  <T x={1460} y={300} size={80} bg="#a78bfa" rotate={3} at={at("shy")}>Too shy...</T>
</>; };

// 30  "Bobo understood exactly how she felt."
const S30 = () => { const { at } = useLine(); return <>
  <Pair bobo={{ mood: "thinking", pose: "think", look: [0.6, -0.6] }} lulu={{ mood: "sad" }} />
  <Bubble x={420} y={250} thought tail="down-right" at={at("understood")}><span style={{ display: "flex", gap: 14, alignItems: "center" }}><Glyph name="person" size={90} color="#c08457" /><Glyph name="heart" size={90} color="#f43f5e" /><Glyph name="person" size={90} color="#fde68a" /></span></Bubble>
  <T x={1460} y={250} size={70} bg="#ec4899" at={at("felt")}>Same feeling!</T>
</>; };

// 31  "He smiled gently."
const S31 = () => { const { at } = useLine(); return <>
  <Pair bobo={{ mood: "happy", look: [1, 0.4] }} lulu={{ mood: "neutral" }} />
  <Hearts x={760} y={380} at={at("smiled")} count={3} />
</>; };

// 32  Bobo: "I know how that feels. I was sitting alone too!"
const S32 = () => { const { at } = useLine(); return <>
  <Pair bobo={{ mood: "happy", pose: "open", look: [1, 0.4] }} lulu={{ mood: "neutral" }} />
  <T x={720} y={140} size={76} bg="#64748b" at={at("alone")}>Me too!</T>
</>; };

// 33  "Lulu looked surprised."   34  Lulu: "Really?"
const S33 = () => { const { at } = useLine(); return <Pair bobo={{ look: [1, 0.4] }} lulu={{ mood: "surprised", jump: at("surprised") }} />; };
const S34 = () => { const { at } = useLine(); return <>
  <Pair bobo={{ look: [1, 0.4] }} lulu={{ mood: "surprised", look: [-1, -0.5] }} />
  <T x={1100} y={240} size={110} color="#ca8a04" stroke rotate={4} at={at("really")}>Really?</T>
</>; };

// 35  Bobo: "Yes! But you know what? We can play together!"
const S35 = () => { const { at } = useLine(); return <>
  <Pair bobo={{ mood: "excited", pose: "cheer", jump: at("yes") }} lulu={{ mood: "surprised" }} />
  <T x={900} y={150} size={96} bg="#16a34a" at={at("together")}>Play together!</T>
  <Sparkles x={880} y={400} at={at("together")} spread={300} />
</>; };

// 36  "Lulu's face lit up."
const S36 = () => { const { at } = useLine(); return <>
  <Pair bobo={{ mood: "happy" }} lulu={{ mood: "excited", pose: "cheer", jump: at("lit") }} />
  <div style={{ position: "absolute", left: 1040 - 260, top: 360 - 260, width: 520, height: 520, borderRadius: "50%", background: "radial-gradient(circle,#fef9c3cc,transparent 65%)", opacity: ease(useCurrentFrame(), at("lit"), 20) }} />
  <Sparkles x={1040} y={420} at={at("lit")} spread={220} count={10} />
</>; };

// 37  Lulu: "Really? You want to be my friend?"
const S37 = () => { const { at } = useLine(); return <>
  <Pair bobo={{ mood: "happy" }} lulu={{ mood: "excited", look: [-1, -0.5] }} />
  <Bubble x={1300} y={230} thought tail="down-left" at={at("friend")}><Glyph name="heart" size={120} color="#f43f5e" /></Bubble>
</>; };

// 38  Bobo: "Of course!"
const S38 = () => { const { at } = useLine(); return <>
  <Pair bobo={{ mood: "excited", pose: "cheer", jump: at("course") }} lulu={{ mood: "excited", jump: at("course") + 10 }} />
  <Show at={at("of")}><Shake at={at("of")} dur={16} amount={8}><T x={880} y={180} size={130} color="#db2777" stroke rotate={-3}>Of course!</T></Shake></Show>
  <Hearts x={880} y={450} at={at("course")} count={6} />
</>; };

// 39  "Bobo took out his little red ball."
const S39 = () => { const { at } = useLine(); return <>
  <Pair bobo={{ pose: "point", look: [1, 0], mood: "excited" }} lulu={{ mood: "happy" }} />
  <Pop at={at("ball")}><Icon name="redball" x={880} y={300} size={170} color="#ef4444" /></Pop>
  <Sparkles x={880} y={300} at={at("ball")} spread={150} />
</>; };

// 40  Bobo: "Let's play catch!"
const S40 = () => { const { at } = useLine(); return <>
  <Pair bobo={{ pose: "cheer", mood: "excited" }} lulu={{ mood: "excited" }} />
  <T x={880} y={170} size={110} bg="#ef4444" rotate={-3} at={at("catch")}>Let's play catch!</T>
</>; };

/** The catch game, wider apart. */
const Catch: React.FC<{ bobo?: Who; lulu?: Who }> = ({ bobo = {}, lulu = {} }) => (
  <>
    <Playground bush={false} />
    <Bobo x={560} size={0.82} mood="happy" look={[1, -0.2]} {...bobo} />
    <Lulu x={1300} size={0.62} mood="happy" face="left" look={[-1, -0.4]} {...lulu} />
  </>
);

// 41  "He gently threw the ball towards Lulu."
const S41 = () => { const { at, frame } = useLine(); const t = at("threw"); return <>
  <Catch bobo={{ pose: frame >= t ? "point" : "hold", holding: frame < t ? "redball" : undefined }} lulu={{ arms: [120, 120], mood: "excited" }} />
  <Throw a={[780, 520]} b={[1240, 560]} at={t} dur={50} />
</>; };

// 42  "Lulu caught it!"
const S42 = () => { const { at } = useLine(); return <>
  <Catch lulu={{ pose: "cheer", holding: "redball", mood: "excited", jump: at("caught") }} bobo={{ pose: "cheer", mood: "excited" }} />
  <T x={1300} y={200} size={100} color="#16a34a" stroke rotate={4} at={at("caught")}>Caught it!</T>
  <Sparkles x={1300} y={480} at={at("caught")} spread={200} />
</>; };

// 43  "Then she threw it back. Bobo caught it!"
const S43 = () => { const { at, frame } = useLine(); const t = at("threw"), c = at("caught"); return <>
  <Catch lulu={{ pose: frame >= t ? "point" : "hold", holding: frame < t ? "redball" : undefined }} bobo={{ arms: frame < c ? [120, 120] : undefined, pose: frame >= c ? "cheer" : "idle", holding: frame >= c ? "redball" : undefined, mood: "excited", jump: c }} />
  <Throw a={[1180, 540]} b={[680, 520]} at={t} dur={Math.max(20, c - t)} />
  <T x={560} y={200} size={100} color="#16a34a" stroke rotate={-4} at={c}>Caught it!</T>
</>; };

// 44  "They laughed and laughed."
const S44 = () => { const { at, frame } = useLine(); const w = Math.sin(frame / 3) * 4; return <>
  <Catch bobo={{ mood: "excited", pose: "cover", holding: "redball" }} lulu={{ mood: "excited", pose: "cover" }} />
  <div style={{ ...FULL, transform: `rotate(${w * 0.2}deg)` }} />
  <Show at={at("laughed")}><Shake at={at("laughed")} dur={60} amount={6}><T x={560} y={200} size={96} color="#c08457" stroke rotate={-5}>Ha ha!</T></Shake></Show>
  <Show at={at("laughed", 2)}><Shake at={at("laughed", 2)} dur={60} amount={6}><T x={1300} y={240} size={96} color="#ca8a04" stroke rotate={5}>Hee hee!</T></Shake></Show>
</>; };

// 45  "Soon, Bobo had another idea."
const S45 = () => { const { at } = useLine(); return <>
  <Pair bobo={{ mood: "thinking", pose: "think", look: [0.4, -0.7] }} lulu={{ mood: "happy" }} />
  <Pop at={at("idea")}><Icon name="bulb" x={720} y={140} size={170} color="#facc15" /></Pop>
  <Sparkles x={720} y={140} at={at("idea")} spread={150} />
</>; };

// 46  Bobo: "Why don't we invite everyone to play together?"
const S46 = () => { const { at } = useLine(); return <>
  <Playground />
  <BusyFriends />
  <Bobo x={420} size={0.8} mood="excited" pose="point" look={[1, -0.2]} />
  <Lulu x={190} size={0.56} mood="happy" look={[1, -0.4]} />
  <T x={700} y={140} size={84} bg="#16a34a" at={at("everyone")}>Invite everyone!</T>
</>; };

// 47  "Lulu looked nervous."   48  Lulu: "What if nobody comes?"
const S47 = () => { return <Pair bobo={{ mood: "happy", holding: undefined }} lulu={{ mood: "worried", pose: "cover", look: [0.3, 0.4] }} />; };
const S48 = () => { const { at } = useLine(); return <>
  <Pair bobo={{ mood: "neutral", holding: undefined }} lulu={{ mood: "worried", look: [-1, -0.4] }} />
  <Bubble x={1380} y={240} thought tail="down-left" size={60} at={at("nobody")}>Nobody comes?</Bubble>
</>; };

// 49  "Bobo held her little paw."
const S49 = () => { const { at, frame } = useLine(); const h = frame >= at("held"); return <>
  <Playground bush={false} />
  <Bobo x={820} size={0.82} mood="happy" look={[1, 0.3]} arms={h ? [16, 62] : undefined} />
  <Lulu x={1080} size={0.62} mood={h ? "happy" : "worried"} face="left" look={[-1, -0.4]} arms={h ? [16, 70] : undefined} />
  <Hearts x={960} y={520} at={at("paw")} count={4} />
</>; };

// 50  Bobo: "That's okay. At least we'll try!"
const S50 = () => { const { at } = useLine(); return <>
  <Playground bush={false} />
  <Bobo x={820} size={0.82} mood="happy" look={[1, 0.3]} arms={[16, 62]} />
  <Lulu x={1080} size={0.62} mood="happy" face="left" look={[-1, -0.4]} arms={[16, 70]} />
  <T x={960} y={170} size={100} bg="#f59e0b" at={at("try")}>Let's try!</T>
</>; };

// 51  "Together, they walked towards the other animals."
const S51 = () => { const { at, frame } = useLine(); return <>
  <Playground />
  <BusyFriends />
  <Move at={at("walked") - 10} dur={70} by={[330, 0]}>
    <Bobo x={170} size={0.78} mood="happy" walk={frame < at("walked") + 60} look={[1, 0]} />
    <Lulu x={380} size={0.58} mood="neutral" walk={frame < at("walked") + 60} look={[1, 0]} />
  </Move>
  <T x={500} y={140} size={84} bg="#0ea5e9" at={at("together")}>Together!</T>
</>; };

/** Bobo + Lulu facing the (stopped) friends. */
const Ask: React.FC<{ stop?: number; bobo?: Who; lulu?: Who }> = ({ stop = -1000, bobo = {}, lulu = {} }) => (
  <>
    <Playground />
    <BusyFriends stop={stop} look />
    <Bobo x={500} size={0.8} mood="happy" look={[1, -0.1]} {...bobo} />
    <Lulu x={710} size={0.58} mood="neutral" look={[1, -0.2]} {...lulu} />
  </>
);

// 52  Bobo: "Would you all like to play a new game with us?"
const S52 = () => { const { at } = useLine(); return <>
  <Ask stop={1e9} bobo={{ pose: "open", mood: "excited" }} />
  <Bubble x={560} y={170} size={60} tail="down-left" at={at("game")}>A new game?</Bubble>
</>; };

// 53  "The little animals stopped playing."
const S53 = () => { const { at } = useLine(); return <>
  <Ask stop={at("stopped")} />
  <Show at={at("stopped")}><T x={1400} y={150} size={96} color="#64748b" stroke rotate={3}>Stop!</T></Show>
</>; };

// 54  Squirrel: "What game?"
const S54 = () => { const { at } = useLine(); return <>
  <Ask />
  <T x={1010} y={300} size={90} bg="#b45309" rotate={-3} at={at("what")}>What game?</T>
</>; };

// 55  "Bobo smiled."
const S55 = () => { const { at } = useLine(); return <><Ask bobo={{ mood: "excited", holding: "redball", pose: "hold" }} /><Sparkles x={500} y={300} at={at("smiled")} spread={160} /></>; };

// 56  Bobo: "It's called the Friendship Ball! Everyone gets a turn, and nobody is left out!"
const S56 = () => { const { at } = useLine(); return <>
  <Ask bobo={{ mood: "excited", holding: "redball", pose: "cheer" }} lulu={{ mood: "happy" }} />
  <Pop at={at("friendship")}><Icon name="redball" x={960} y={180} size={150} color="#ef4444" /></Pop>
  <Hearts x={960} y={260} at={at("friendship")} count={5} />
  <T x={960} y={360} size={84} bg="#ec4899" at={at("friendship")}>Friendship Ball!</T>
  <T x={1500} y={150} size={66} bg="#16a34a" rotate={3} at={at("turn")}>Everyone gets a turn</T>
</>; };

// 57  Squirrel: "That sounds fun!"
const S57 = () => { const { at } = useLine(); return <>
  <Playground />
  <BusyFriends stop={-1000} look />
  <Squirrel x={1010} size={0.5} mood="excited" pose="cheer" jump={at("fun")} face="left" look={[-1, 0]} />
  <Bobo x={500} size={0.8} mood="excited" holding="redball" look={[1, -0.1]} />
  <Lulu x={710} size={0.58} mood="happy" look={[1, -0.2]} />
  <T x={1010} y={280} size={90} color="#b45309" stroke rotate={4} at={at("fun")}>Sounds fun!</T>
</>; };

/** Everyone in a circle for the Friendship Ball. Positions: [bobo, lulu, squirrel, deer, pip, rocky]. */
const RING: Record<string, [number, number, number]> = { bobo: [520, GY, 0.74], lulu: [760, GY + 30, 0.55], squirrel: [1020, GY + 30, 0.5], deer: [1270, GY + 30, 0.55], pip: [1500, GY + 10, 0.55], rocky: [1720, GY, 0.58] };
const Ring: React.FC<{ time?: Time; who?: Partial<Record<string, Who>>; gather?: number }> = ({ time, who = {}, gather = 1 }) => (
  <>
    <Playground time={time} />
    {Object.entries(RING).map(([id, [x, y, s]], i) => {
      const from = id === "bobo" || id === "lulu" ? x : x + 260;
      const xx = from + (x - from) * gather;
      const face = i > 2 ? "left" : "right";
      return <Character key={id} id={id} x={xx} y={y} size={s} mood="happy" face={face} look={[face === "left" ? -1 : 1, -0.2]} {...(who[id] ?? {})} />;
    })}
  </>
);
const TOP: Record<string, [number, number]> = { bobo: [620, 420], lulu: [820, 560], squirrel: [1060, 590], deer: [1300, 560], pip: [1520, 560], rocky: [1720, 540] };

// 58  "And suddenly, everyone gathered around."
const S58 = () => { const { at, frame } = useLine(); return <>
  <Ring gather={ease(frame, at("gathered") - 10, 40)} />
  <T x={960} y={150} size={90} bg="#f59e0b" at={at("everyone")}>Everyone came!</T>
</>; };

// 59  "The game began."
const S59 = () => { const { at } = useLine(); return <>
  <Ring who={{ bobo: { holding: "redball", pose: "hold", mood: "excited" } }} />
  <T x={960} y={150} size={100} bg="#ef4444" at={at("game")}>Friendship Ball!</T>
  <Sparkles x={960} y={150} at={at("began")} spread={340} />
</>; };

/** One pass of the ball between two ring members. */
const Pass: React.FC<{ from: string; to: string; who?: Partial<Record<string, Who>>; label?: string }> = ({ from, to, who = {}, label }) => {
  const { at, frame, dur } = useLine();
  const t = Math.min(at(from === "bobo" ? "bobo" : from === "lulu" ? "lulu" : "squirrel"), dur - 40);
  const landed = frame >= t + 40;
  const W2: Partial<Record<string, Who>> = { ...who, [from]: { ...(who[from] ?? {}), pose: frame < t ? "hold" : "point", holding: frame < t ? "redball" : undefined }, [to]: { ...(who[to] ?? {}), holding: landed ? "redball" : undefined, pose: landed ? "cheer" : "idle", mood: "excited", jump: landed ? t + 40 : undefined } };
  return <>
    <Ring who={W2} />
    <Throw a={TOP[from]} b={TOP[to]} at={t} dur={40} h={200} />
    {label && <T x={TOP[to][0]} y={220} size={80} bg="#16a34a" at={t + 40}>{label}</T>}
  </>;
};

// 60 Bobo -> Lulu, 61 Lulu -> squirrel, 62 squirrel -> deer
const S60 = () => <Pass from="bobo" to="lulu" label="Lulu!" />;
const S61 = () => <Pass from="lulu" to="squirrel" label="Squirrel!" />;
const S62 = () => <Pass from="squirrel" to="deer" label="Little Deer!" />;

// 63  "Everyone got a turn."  (the ball zips around the circle)
const S63 = () => { const { at, frame } = useLine(); const order = ["deer", "pip", "rocky", "bobo"]; const st = at("everyone");
  const k = Math.min(order.length - 2, Math.max(0, Math.floor((frame - st) / 28)));
  return <>
    <Ring who={{ pip: { mood: "excited" }, rocky: { mood: "excited" } }} />
    {frame >= st && <Throw a={TOP[order[k]]} b={TOP[order[k + 1]]} at={st + k * 28} dur={28} h={160} />}
    {["deer", "pip", "rocky"].map((id, i) => <Pop key={id} at={st + (i + 1) * 28}><Icon name="star" x={TOP[id][0]} y={TOP[id][1] - 200} size={80} color="#facc15" /></Pop>)}
    <T x={960} y={140} size={96} bg="#16a34a" at={at("turn")}>Everyone got a turn!</T>
  </>;
};

// 64  "Even the animals who were usually too shy to join started smiling and laughing."
const S64 = () => { const { at, frame } = useLine(); const sm = frame >= at("smiling"); return <>
  <Ring who={{ deer: { mood: sm ? "excited" : "worried", jump: at("laughing") }, lulu: { mood: sm ? "excited" : "neutral" } }} />
  <Hearts x={1270} y={500} at={at("smiling")} count={5} />
  <T x={1270} y={180} size={80} bg="#a78bfa" at={at("shy")}>Even the shy ones!</T>
</>; };

// 65  "Lulu was no longer hiding behind the bush."
const S65 = () => { const { at } = useLine(); return <>
  <Ring who={{ lulu: { mood: "excited", pose: "cheer", jump: at("longer") } }} />
  <Pop at={at("bush")}><Icon name="heart" x={820} y={330} size={110} color="#f43f5e" /></Pop>
  <T x={820} y={180} size={80} bg="#ca8a04" at={at("hiding")}>No more hiding!</T>
</>; };

// 66  "She was laughing louder than anyone!"
const S66 = () => { const { at, frame } = useLine(); const l = at("laughing"); return <>
  <Ring who={{ lulu: { mood: "excited", pose: "cover", jump: [l, l + 24, l + 48].filter((k) => k <= frame).pop() }, bobo: { mood: "excited" } }} />
  <Show at={l}><Shake at={l} dur={60} amount={8}><T x={820} y={240} size={120} color="#ca8a04" stroke rotate={-4}>HA HA HA!</T></Shake></Show>
</>; };

/** Close two-shot for the hug lines. */
const Two: React.FC<{ bobo?: Who; lulu?: Who; time?: Time }> = ({ bobo = {}, lulu = {}, time }) => (
  <>
    <Playground time={time} bush={false} />
    <Bobo x={800} size={0.9} mood="happy" look={[1, 0.3]} {...bobo} />
    <Lulu x={1090} size={0.7} mood="happy" face="left" look={[-1, -0.4]} {...lulu} />
  </>
);

// 67  Bobo: "See? Sometimes all we need is one friend to help us feel brave!"
const S67 = () => { const { at } = useLine(); return <>
  <Two bobo={{ pose: "open" }} />
  <T x={940} y={150} size={80} bg="#ec4899" at={at("one")}>One friend</T>
  <T x={940} y={290} size={96} color="#16a34a" stroke at={at("brave")}>= BRAVE!</T>
</>; };

// 68  "Lulu hugged Bobo."
const S68 = () => { const { at, frame } = useLine(); const h = frame >= at("hugged"); return <>
  <Playground bush={false} />
  <Bobo x={860} size={0.9} mood="happy" look={[1, 0.4]} arms={h ? [16, 100] : undefined} />
  <Lulu x={h ? 1010 : 1090} size={0.7} mood={h ? "excited" : "happy"} face="left" look={[-1, -0.4]} arms={h ? [110, 110] : undefined} />
  <Hearts x={940} y={400} at={at("hugged")} count={7} />
  <T x={940} y={140} size={96} bg="#ec4899" at={at("hugged")}>Big hug!</T>
</>; };

// 69  Lulu: "Thank you for being my first friend!"   70  Bobo: "And thank you for being mine!"
const S69 = () => { const { at } = useLine(); return <><Two lulu={{ pose: "cheer", mood: "excited" }} /><T x={1200} y={170} size={80} bg="#ca8a04" at={at("first")}>My first friend!</T><Hearts x={1090} y={400} at={at("friend")} count={4} /></>; };
const S70 = () => { const { at } = useLine(); return <><Two bobo={{ pose: "cheer", mood: "excited" }} /><T x={700} y={170} size={80} bg="#2563eb" at={at("mine")}>And mine!</T><Hearts x={800} y={400} at={at("mine")} count={4} /></>; };

/** Sunset: everybody sitting together under the big tree. */
const Sunset: React.FC<{ bobo?: Who; lulu?: Who; cheer?: number }> = ({ bobo = {}, lulu = {}, cheer }) => (
  <>
    <Playground time="sunset" />
    <Sitting x={960}>
      <Character id="deer" x={130} y={GY} size={0.5} mood="happy" look={[1, -0.2]} jump={cheer} pose={cheer !== undefined ? "cheer" : "idle"} />
      <Character id="squirrel" x={1000} y={GY} size={0.46} mood="happy" face="left" look={[-1, -0.2]} jump={cheer !== undefined ? cheer + 6 : undefined} pose={cheer !== undefined ? "cheer" : "idle"} />
      <Character id="pip" x={1180} y={GY} size={0.5} mood="happy" face="left" look={[-1, -0.2]} jump={cheer !== undefined ? cheer + 12 : undefined} pose={cheer !== undefined ? "cheer" : "idle"} />
      <Character id="rocky" x={1360} y={GY} size={0.52} mood="happy" face="left" look={[-1, -0.2]} jump={cheer !== undefined ? cheer + 18 : undefined} pose={cheer !== undefined ? "cheer" : "idle"} />
      <Bobo x={460} size={0.76} mood="happy" look={[1, -0.1]} {...bobo} />
      <Lulu x={700} size={0.58} mood="happy" face="left" look={[-1, -0.3]} {...lulu} />
    </Sitting>
  </>
);

// 71  "As the sun began to set, all the little animals sat together under the big tree."
const S71 = () => { const { at } = useLine(); return <><Sunset /><T x={1300} y={150} size={80} bg="#f97316" at={at("sun")}>Sunset time</T></>; };
// 72  "Lulu whispered to Bobo:"
const S72 = () => { const { at } = useLine(); return <><Sunset lulu={{ look: [-1, 0] }} /><T x={600} y={220} size={70} color="#94a3b8" stroke rotate={-4} at={at("whispered")}>psst...</T></>; };
// 73  Lulu: "Today, I thought nobody would want to play with me."
const S73 = () => { const { at } = useLine(); return <><Sunset lulu={{ mood: "neutral" }} /><Bubble x={1000} y={200} thought tail="down-left" size={56} at={at("nobody")}>Nobody wants me...</Bubble></>; };
// 74  Bobo: "I thought the same thing this morning."
const S74 = () => { const { at } = useLine(); return <><Sunset bobo={{ mood: "neutral", pose: "shrug" }} /><T x={460} y={160} size={76} bg="#64748b" at={at("same")}>Me too!</T></>; };
// 75  "They both giggled."
const S75 = () => { const { at } = useLine(); return <><Sunset bobo={{ mood: "excited", pose: "cover" }} lulu={{ mood: "excited", pose: "cover" }} /><Show at={at("giggled")}><Shake at={at("giggled")} dur={50} amount={6}><T x={580} y={220} size={96} color="#db2777" stroke>hee hee!</T></Shake></Show></>; };
// 76  Lulu: "But look at us now! We have so many friends!"
const S76 = () => { const { at } = useLine(); return <><Sunset lulu={{ mood: "excited", pose: "cheer", jump: at("friends") }} /><T x={1000} y={170} size={90} bg="#ec4899" at={at("friends")}>So many friends!</T><Hearts x={900} y={500} at={at("friends")} count={6} /></>; };
// 77  "The little animals cheered."
const S77 = () => { const { at } = useLine(); return <><Sunset cheer={at("cheered")} bobo={{ pose: "cheer", jump: at("cheered") }} lulu={{ pose: "cheer", jump: at("cheered") + 4 }} /><T x={960} y={170} size={120} color="#f59e0b" stroke at={at("cheered")}>HOORAY!</T><Sparkles x={960} y={350} at={at("cheered")} spread={500} count={14} /></>; };

// 78  "And from that day onwards, whenever a new little animal came to the playground, Bobo and Lulu were always the first ones to say:"
const S78 = () => { const { at, frame } = useLine(); return <>
  <Playground />
  <Bobo x={520} size={0.82} mood="happy" look={[1, 0]} />
  <Lulu x={760} size={0.6} mood="happy" look={[1, -0.2]} />
  <Move at={at("new") - 10} dur={60} by={[-380, 0]}><Character id="tula" x={1700} y={GY} size={0.6} mood="worried" face="left" walk={frame < at("new") + 50} look={[-1, 0]} /></Move>
  <T x={1300} y={150} size={80} bg="#16a34a" at={at("new")}>A new friend!</T>
  <T x={640} y={150} size={70} bg="#f59e0b" at={at("first")}>Always first!</T>
</>; };

// 79  Bobo: "Hello! Come and play with us!"
const S79 = () => { const { at, frame } = useLine(); return <>
  <Playground />
  <Bobo x={520} size={0.82} mood="excited" pose="wave" look={[1, 0]} />
  <Lulu x={760} size={0.6} mood="excited" pose="wave" look={[1, -0.2]} />
  <Character id="tula" x={1320} y={GY} size={0.6} mood={frame >= at("play") ? "excited" : "surprised"} face="left" look={[-1, 0]} jump={at("play")} />
  <Bubble x={720} y={170} size={64} tail="down-left" at={at("hello")}>Come and play!</Bubble>
  <Hearts x={1320} y={430} at={at("play")} count={5} />
</>; };

/** The lesson frame: everyone together in the sun. */
const Lesson: React.FC<{ children?: React.ReactNode; time?: Time }> = ({ children, time }) => (
  <>
    <Ring time={time} who={{ bobo: { mood: "happy", look: [0.2, 0.4] }, lulu: { mood: "happy", look: [0, 0.4] } }} />
    <div style={{ ...FULL, background: "rgba(255,255,255,0.22)" }} />
    {children}
  </>
);

// 80  "And that, little friends, is how Bobo discovered something very special."
const S80 = () => { const { at } = useLine(); return <Lesson><Sparkles x={620} y={350} at={at("special")} spread={260} count={10} /><T x={960} y={160} size={90} bg="#7c3aed" at={at("special")}>Something special</T></Lesson>; };
// 81  "You don't need to have lots of friends to make someone happy."
const S81 = () => { const { at } = useLine(); return <Lesson><Pop at={at("happy")}><Icon name="heart" x={960} y={250} size={200} color="#f43f5e" /></Pop><T x={960} y={440} size={70} bg="#ec4899" at={at("someone")}>Make someone happy</T></Lesson>; };
// 82  "Sometimes, just one kind hello can change someone's entire day."
const S82 = () => { const { at } = useLine(); return <Lesson><Bubble x={960} y={220} size={90} tail="none" at={at("hello")}>Hello!</Bubble><Pop at={at("day")}><Icon name="sun" x={1300} y={200} size={160} color="#facc15" /></Pop></Lesson>; };
// 83  "Remember, little friends... Be kind."   84 "Include everyone."   85 "And never let anyone feel alone."
const S83 = () => { const { at } = useLine(); return <Lesson><T x={960} y={200} size={130} bg="#ec4899" at={at("kind")}>Be kind</T><Hearts x={960} y={400} at={at("kind")} count={5} /></Lesson>; };
const S84 = () => { const { at } = useLine(); return <Lesson><T x={960} y={200} size={120} bg="#16a34a" at={at("include")}>Include everyone</T></Lesson>; };
const S85 = () => { const { at } = useLine(); return <Lesson><T x={960} y={200} size={100} bg="#0ea5e9" at={at("never")}>Nobody feels alone</T></Lesson>; };
// 86  "Because the best playground is the one where EVERYONE belongs!"
const S86 = () => { const { at } = useLine(); return <Lesson>
  <T x={960} y={130} size={84} bg="#f59e0b" at={at("playground")}>The best playground</T>
  <Show at={at("everyone")}><Shake at={at("everyone")} dur={20} amount={8}><T x={960} y={290} size={120} color="#db2777" stroke>EVERYONE BELONGS!</T></Shake></Show>
  <Sparkles x={960} y={290} at={at("belongs")} spread={460} count={14} />
</Lesson>; };
// 87  "The end."
const S87 = () => { const { at } = useLine(); return <Lesson time="sunset"><T x={960} y={200} size={150} color="#ea580c" stroke at={at("end")}>The End</T></Lesson>; };

// 88  "Thank you for watching Watermelon Kids!"
const S88 = () => { const { at } = useLine(); return <>
  <World time="sunset" />
  <Melon x={960} y={240} size={320} at={at("watermelon")} />
  <T x={960} y={450} size={110} color="#16a34a" stroke at={at("watermelon")}>Watermelon Kids</T>
  <Bobo x={250} size={0.85} mood="excited" pose="wave" look={[0.5, 0.2]} />
  <Lulu x={1690} size={0.65} mood="excited" pose="wave" face="left" look={[-0.5, 0.2]} />
</>; };

// 89  "If you enjoyed Bobo's adventure, don't forget to LIKE, SHARE and SUBSCRIBE."
const S89 = () => { const { at } = useLine(); return <>
  <World time="sunset" />
  <Melon x={960} y={180} size={240} />
  <Pill x={620} y={380} bg="#f43f5e" icon="heart" at={at("like")}>Like</Pill>
  <Pill x={960} y={380} bg="#16a34a" icon="chat" at={at("share")}>Share</Pill>
  <Pill x={1340} y={380} bg="#2563eb" icon="bell" at={at("subscribe")}>Subscribe</Pill>
  <Bobo x={300} size={0.75} mood="excited" pose="wave" look={[0.5, 0.2]} />
  <Lulu x={1680} size={0.6} mood="excited" pose="cheer" face="left" look={[-0.5, 0.2]} />
</>; };

// 90  Bobo: "See you in our next magical story!"
const S90 = () => { const { at } = useLine(); return <>
  <World time="sunset" />
  <TitleSign x={1380} y={330} />
  <Bobo x={560} size={0.9} mood="excited" pose="wave" look={[0.2, 0.3]} jump={at("next")} />
  <Sparkles x={1380} y={330} at={at("magical")} spread={380} count={10} />
</>; };

// 91  "Little Stories, Big Lessons, Endless Smiles!"
const S91 = () => { const { at } = useLine(); return <>
  <Ring time="sunset" who={{ bobo: { pose: "wave", mood: "excited", look: [0.2, 0.4] }, lulu: { pose: "wave", mood: "excited", look: [0, 0.4] } }} />
  <Melon x={960} y={120} size={180} />
  <T x={420} y={300} size={72} bg="#2563eb" rotate={-3} at={at("stories")}>Little Stories</T>
  <T x={960} y={300} size={72} bg="#16a34a" at={at("lessons")}>Big Lessons</T>
  <T x={1500} y={300} size={72} bg="#ec4899" rotate={3} at={at("smiles")}>Endless Smiles!</T>
</>; };

export default episode({
  id: "x02",
  timing,
  world: "story",
  wide: true,
  accent: "#facc15",
  flags: {},
  musicVolume: 0.1,
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27, S28, S29,
    S30, S31, S32, S33, S34, S35, S36, S37, S38, S39, S40, S41, S42, S43, S44, S45, S46, S47, S48, S49, S50, S51, S52, S53, S54, S55, S56, S57, S58, S59,
    S60, S61, S62, S63, S64, S65, S66, S67, S68, S69, S70, S71, S72, S73, S74, S75, S76, S77, S78, S79, S80, S81, S82, S83, S84, S85, S86, S87, S88, S89,
    S90, S91],
});
