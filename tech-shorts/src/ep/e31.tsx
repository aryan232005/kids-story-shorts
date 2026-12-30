// e31: Bandu and the Wooden Wedge  (9:16 Short, daily run 2026-12-30; the long version is x15)
// PANCHATANTRA SERIES #10: The Monkey and the Wedge, kid-safe.
// Hook (Question): "Would YOU touch something that isn't yours... if nobody was looking?"
// Uncle Thoku the beaver is building a seesaw and taps a wedge into a log to keep the crack open. Off to lunch: "Bandu, please
// don't touch anything!" But Bandu the monkey loves touching everything: "Just one little touch. Nobody will know!" Plop, blue
// paint on his nose; crash, blocks everywhere. Then he sits on the log and wiggles the wedge: POP! CLACK! His tail is stuck (it
// doesn't hurt one bit). Bobo runs for Uncle Thoku, who taps in a new wedge; out slips the tail. "I'm sorry. Next time, I'll
// ask first!" "Thank you for being honest." Lesson: if it isn't yours, ask before you touch. Style: storybook bright.
// Places and props from x15, framed for 9:16 with <Wide> (the wide 1920x1080 world scaled and cropped, art in y 170..1380).
import React from "react";
import { AbsoluteFill } from "remotion";
import timing from "../timing/e31.json";
import { episode, useLine, Character, Txt, Sparkles, Hearts, Shake, Pop, Icon, Mark, ease } from "../kit";
import { Shop, PathWay, Playground, OnLog, Fix, Talk, Two, Ride, PlayThumb, ThokuMallet, Bandu, Thoku, Wedge, TailIn, LogFront, SIT, LOG, BLUE, GY, OUTLINE, tw, Mini } from "./x15";
import { Thought } from "./x05";
import { SVG } from "./x11";

const FULL: React.CSSProperties = { position: "absolute", inset: 0 };
const T: React.FC<React.ComponentProps<typeof Txt>> = ({ stroke, ...p0 }) => { const p = { ...p0, size: Math.round((p0.size ?? 80) * 0.85) }; return stroke ? <div style={{ position: "absolute", inset: 0, filter: OUTLINE }}><Txt maxWidth={900} weight={900} {...p} /></div> : <Txt maxWidth={900} {...p} />; };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Frame the wide (1920x1080) world for 9:16: wide point (cx, cy) lands at screen (540, sy), scale s. top / low = colours above / below the picture. */
const Wide: React.FC<{ cx?: number; cy?: number; sy?: number; s?: number; top?: string; low?: string; children: React.ReactNode }> = ({ cx = 960, cy = GY, sy = 1300, s = 1.25, top = "#5ec2f2", low = "#7cc45a", children }) => {
  const left = 540 - cx * s, tp = sy - cy * s;
  return <AbsoluteFill>
    <div style={{ ...FULL, background: `linear-gradient(180deg, ${top} 0%, ${top} 50%, ${low} 50%, ${low} 100%)` }} />
    <div style={{ position: "absolute", left, top: tp, width: 1920, height: 1080, transform: `scale(${s})`, transformOrigin: "0 0" }}>{children}</div>
  </AbsoluteFill>;
};
const AFT_TOP = "#60a5fa", AFT_LOW = "#92bd55";

/** Opening / closing shot: Bandu on the log, hand on the wedge; he peeks left and right... POP! (pop = local frame). */
const Opening: React.FC<{ at0?: number; pop: number; children?: React.ReactNode }> = ({ at0, pop, children }) => { const { frame } = useLine(); const popped = frame >= pop; const wig = !popped ? Math.sin(frame / 2.5) * 9 : 0; const wy = popped ? tw(frame, 0, 280, pop, 16) : 0; return <>
  <Wide cx={1400} cy={600} sy={980} s={1.55}><OnLog shop={{ open: popped ? 1 - ease(frame, pop, 5) : 1, wedge: popped ? 1 - ease(frame, pop + 12, 8) : 1, wy, wrot: popped ? (frame - pop) * 14 : wig, logShake: popped && frame < pop + 18 ? 0.8 : 0 }}
    b={{ arms: [16, popped ? 150 : 51], mood: popped ? "surprised" : "thinking", look: popped ? [0.4, -1] : [Math.sin(frame / 9) > 0 ? -1 : 1, 0], at: at0, jump: popped ? pop : undefined }} /></Wide>
  {children}
</>; };

// 0  Bobo: "Would YOU touch something that isn't yours... if nobody was looking?"
const S0 = () => { const { at, sec } = useLine(); return <Opening at0={sec(0.05)} pop={at("looking", 1, "e") + 2}>
  <T x={540} y={250} size={104} bg="#7c3aed" rotate={-2} at={sec(0.05)}>Would YOU touch it?</T>
  <Pop at={at("nobody")}><T x={540} y={420} size={80} bg="#475569" rotate={2}>Nobody looking...</T></Pop>
  <Pop at={at("looking", 1, "e") + 2}><Shake at={at("looking", 1, "e") + 2} amount={14}><T x={760} y={600} size={160} color="#fde047" stroke rotate={4}>POP!</T></Shake></Pop>
</Opening>; };

// 1  Bobo: "A Panchatantra tale: a curious monkey and a wooden wedge!"
const S1 = () => { const { at, frame } = useLine(); return <>
  <Wide cx={900} s={1.3} sy={1330}><Shop>
    <Character id="bobo" x={640} y={GY} size={0.56} mood="excited" pose="point" look={[1, -0.2]} />
    <Bandu x={1000} size={0.52} at={at("monkey")} mood="happy" pose="wave" look={[-1, 0]} face="left" />
  </Shop></Wide>
  <Pop at={at("panchatantra")}><T x={540} y={230} size={96} bg="#b45309" rotate={-2}>A Panchatantra tale</T></Pop>
  <Pop at={at("monkey")}><T x={420} y={420} size={80} bg="#c2410c" rotate={-3}>a curious monkey</T></Pop>
  {frame >= at("wedge") && <SVG><g transform={`rotate(${Math.sin(frame / 8) * 8} 800 640)`}><Wedge x={800} y={740} s={1.6} /></g></SVG>}
  <Pop at={at("wedge")}><T x={760} y={560} size={80} bg="#ca8a04" rotate={2}>a wooden wedge!</T></Pop>
</>; };

// 2  "Uncle Thoku the beaver was building a seesaw."
const S2 = () => { const { at, frame } = useLine(); return <>
  <Wide cx={760} s={1.45} sy={1340}><Shop><Thoku x={760} face="right" mood="excited" pose="open" look={[1, -0.5]} /></Shop></Wide>
  <Pop at={at("thoku")}><T x={540} y={250} size={96} color="#fdba74" stroke rotate={-2}>Uncle Thoku</T></Pop>
  <Pop at={at("beaver")}><T x={540} y={380} size={72} bg="#92400e" rotate={2}>the beaver</T></Pop>
  <Thought x={720} y={640} w={500} h={320} at={at("seesaw") - 4} tail={[600, 820]}><Mini w={500} cy={560}><PlayThumb ang={Math.sin(frame / 14) * 10} /></Mini></Thought>
</>; };

// 3  "He tapped a wedge into a log, to keep the crack open."
const S3 = () => { const { at, frame } = useLine(); const tk = at("tapped") + 10; const wy = tw(frame, 70, 0, tk - 10, 12); return <>
  <Wide cx={1560} cy={640} sy={1080} s={1.6}><Shop open={frame >= tk ? 1 : 0.1} wedge={frame >= at("wedge") - 6 ? 1 : 0} wy={wy}><ThokuMallet tap={[tk]} mood="thinking" look={[-1, 0.4]} /></Shop></Wide>
  <Pop at={at("wedge")}><T x={540} y={250} size={92} bg="#ca8a04" rotate={-2}>A little wedge</T></Pop>
  <Pop at={tk}><Shake at={tk} amount={12}><T x={400} y={420} size={130} color="#fde047" stroke rotate={-4}>TOK!</T></Shake></Pop>
  <Pop at={at("open")}><T x={600} y={590} size={84} color="#86efac" stroke rotate={2}>Crack open!</T></Pop>
</>; };

// 4  Thoku: "Bandu, I'm going for lunch. Please don't touch anything!"
const S4 = () => { const { at, frame } = useLine(); return <>
  <Wide cx={1320} s={1.45} sy={1340}><Two shop={{ sawUp: true }} b={{ mood: "neutral", look: [1, -0.2] }} t={{ x: 1560, mood: "neutral", pose: frame >= at("touch") ? "point" : "open", look: [-1, 0] }} /></Wide>
  <Pop at={at("lunch")}><T x={540} y={260} size={88} color="#fde68a" stroke rotate={-2}>Lunch time!</T></Pop>
  <Pop at={at("touch")}><T x={540} y={420} size={100} bg="#dc2626" rotate={2}>Please don't touch!</T></Pop>
</>; };

// 5  "But Bandu the monkey loved touching everything."
const S5 = () => { const { at, frame } = useLine(); const p = ease(frame, at("touching") - 20, 30); return <>
  <Wide cx={560} s={1.4} sy={1330}><Shop sawUp potGlow={frame >= at("touching") ? 1 : 0}><Bandu x={mix(860, 640, p)} size={0.48} face="left" walk={p > 0 && p < 1} mood="excited" pose={frame >= at("touching") ? "point" : "idle"} look={[1, 0.3]} /></Shop></Wide>
  <Pop at={at("bandu")}><T x={540} y={250} size={96} color="#fdba74" stroke rotate={-2}>Bandu!</T></Pop>
  <Pop at={at("touching")}><T x={540} y={410} size={92} bg="#c026d3" rotate={2}>Touch everything!</T></Pop>
  <Sparkles x={420} y={860} at={at("touching")} spread={200} count={8} color="#fef08a" />
</>; };

// 6  Bandu: "Just one little touch. Nobody will know!"
const S6 = () => { const { at, frame } = useLine(); const nb = at("nobody"); return <>
  <Wide cx={560} cy={560} sy={1040} s={2.0}><Shop sawUp potGlow={0.6}><Bandu x={640} size={0.48} face="left" mood={frame >= nb ? "thinking" : "excited"} pose={frame >= nb ? "idle" : "point"} look={frame >= nb ? [Math.sin(frame / 8) > 0 ? -1 : 1, 0] : [1, 0.4]} /></Shop></Wide>
  <Pop at={at("one")}><T x={540} y={250} size={96} bg="#c026d3" rotate={-2}>Just one touch...</T></Pop>
  <Pop at={nb}><T x={540} y={410} size={88} color="#e2e8f0" stroke rotate={2}>Nobody will know!</T></Pop>
</>; };

// 7  "Plop! Blue paint on his nose! Crash! Blocks everywhere!"
const S7 = () => { const { at, frame } = useLine(); const pl = at("plop"), cr = at("crash"); const t = Math.min(1, Math.max(0, (frame - pl) / 12)); const crashed = frame >= cr; const fl = ease(frame, cr - 6, 36); return <>
  <Wide cx={crashed ? 700 : 520} cy={600} sy={1080} s={1.5}><Shake at={cr} amount={crashed ? 8 : 0} dur={24}><Shop sawUp wobble={frame < pl + 4 ? 1 : 0} fall={fl} pulled={crashed ? 1 : 0}>
    <Bandu x={crashed ? 600 : 640} size={0.48} face={crashed ? "right" : "left"} mood={crashed ? "surprised" : t >= 1 ? "surprised" : "excited"} pose={crashed ? "cover" : "point"} look={crashed ? [1, -0.4] : [0, 0.6]} paint={t >= 1 ? BLUE : undefined} />
    {!crashed && t > 0 && t < 1 && <SVG><ellipse cx={mix(410, 640, t)} cy={mix(540, 470, t) - Math.sin(t * Math.PI) * 120} rx={22} ry={18} fill={BLUE} stroke="#1e3a8a" strokeWidth={3} /></SVG>}
  </Shop></Shake></Wide>
  {frame < cr && <Pop at={pl}><Shake at={pl} amount={12}><T x={300} y={260} size={130} color="#93c5fd" stroke rotate={-4}>PLOP!</T></Shake></Pop>}
  {frame < cr && <Pop at={at("nose")}><T x={560} y={420} size={80} bg="#2563eb" rotate={2}>Blue nose!</T></Pop>}
  <Pop at={cr}><Shake at={cr} amount={14}><T x={760} y={260} size={130} color="#fca5a5" stroke rotate={4}>CRASH!</T></Shake></Pop>
  <Pop at={at("everywhere")}><T x={540} y={580} size={80} bg="#b45309" rotate={-2}>Blocks everywhere!</T></Pop>
</>; };

// 8  "He sat on the log and wiggled the wedge. POP!"
const S8 = () => { const { at, frame } = useLine(); const pop = at("pop"); const popped = frame >= pop; const wig = frame >= at("wiggled") && !popped ? Math.sin(frame / 2.5) * 10 : 0; return <>
  <Wide cx={1380} cy={600} sy={1000} s={1.55}><OnLog shop={{ sawUp: true, fall: 1, wrot: popped ? (frame - pop) * 12 : wig, wy: popped ? tw(frame, 0, 300, pop, 16) : 0, wedge: frame < pop + 28 ? 1 : 0 }} b={{ mood: popped ? "surprised" : "excited", arms: [16, popped ? 150 : 51], look: popped ? [0.4, -1] : [1, 0.4] }} /></Wide>
  <Pop at={at("sat")}><T x={540} y={250} size={88} bg="#92400e" rotate={-2}>On the log...</T></Pop>
  <Pop at={at("wiggled")}><T x={480} y={400} size={92} color="#fde68a" stroke rotate={2}>Wiggle, wiggle!</T></Pop>
  <Pop at={pop}><Shake at={pop} amount={14}><T x={760} y={560} size={160} color="#fde047" stroke rotate={4}>POP!</T></Shake></Pop>
</>; };

// 9  "CLACK! The log snapped shut, right on his tail. Stuck!"
const S9 = () => { const { at, frame } = useLine(); const cl = at("clack"); return <>
  <Shake at={cl} amount={12} dur={24}><Wide cx={1320} cy={600} sy={1000} s={1.55}><OnLog shop={{ sawUp: true, fall: 1, open: 0, wedge: 0, logShake: frame < cl + 16 ? 1 : 0 }} b={{ mood: frame >= at("stuck") ? "worried" : "surprised", look: [-0.6, 0.5], jump: cl }} />
    {frame >= at("tail") && <SVG><circle cx={1252} cy={615} r={56 + Math.sin(frame / 5) * 6} fill="none" stroke="#fde047" strokeWidth={9} /></SVG>}</Wide></Shake>
  <Pop at={cl}><Shake at={cl} amount={14}><T x={540} y={260} size={150} color="#fca5a5" stroke rotate={-3}>CLACK!</T></Shake></Pop>
  <Pop at={at("tail")}><T x={540} y={430} size={84} bg="#7c2d12" rotate={2}>On his tail!</T></Pop>
  <Pop at={at("stuck")}><T x={540} y={580} size={110} color="#fde68a" stroke rotate={-2}>STUCK!</T></Pop>
</>; };

// 10  "It didn't hurt one bit! Bobo ran for Uncle Thoku."
const S10 = () => { const { at, frame, dur } = useLine(); const r0 = at("bobo"); const p = ease(frame, r0, dur - r0); return <>
  {frame < r0
    ? <Wide cx={1350} cy={560} sy={1000} s={1.8}><OnLog shop={{ sawUp: true, fall: 1, open: 0, wedge: 0 }} b={{ mood: "neutral", look: [-0.6, 0.4] }} /></Wide>
    : <Wide cx={mix(700, 1150, p)} s={1.3} sy={1330}><PathWay scroll={p * 120}><Character id="bobo" x={mix(500, 1250, p)} y={GY} size={0.52} walk mood="excited" look={[1, 0]} /></PathWay></Wide>}
  <Pop at={at("hurt")}><T x={480} y={260} size={100} bg="#16a34a" rotate={-2}>No ouch!</T></Pop>
  <Mark kind="check" x={830} y={260} size={110} at={at("bit")} />
  <Pop at={r0}><T x={540} y={430} size={84} color="#93c5fd" stroke rotate={2}>Bobo runs for help!</T></Pop>
</>; };

// 11  "Uncle Thoku tapped in a new wedge. Out slipped Bandu's tail!"
const S11 = () => { const { at, frame } = useLine(); const tk = at("tapped") + 6; const op = ease(frame, at("out") - 10, 20); const out = frame >= at("slipped"); const k = out ? 1 - ease(frame, at("slipped"), 18) : 1; return <>
  <Wide cx={1380} cy={620} sy={1040} s={1.45}><Fix t={{ tap: [tk, tk + 22] }} shop={{ wedge: frame >= at("new") - 10 ? 1 : 0, wy: tw(frame, 60, 0, tk, 26), open: op }} tip={[mix(1252, 1330, 1 - k), mix(622, 560, 1 - k)]} b={{ mood: out ? "excited" : "neutral", look: [-0.6, 0.4] }} />
    {out && <Sparkles x={1300} y={560} at={at("slipped")} spread={150} count={10} color="#fef08a" />}</Wide>
  <Pop at={tk}><Shake at={tk} amount={12}><T x={420} y={260} size={110} color="#fde047" stroke rotate={-4}>Tok, tok!</T></Shake></Pop>
  <Pop at={at("tail")}><T x={540} y={430} size={92} bg="#c2410c" rotate={2}>The tail is free!</T></Pop>
</>; };

// 12  Bandu: "I'm sorry. Next time, I'll ask first!"
const S12 = () => { const { at, frame } = useLine(); return <>
  <Wide cx={1400} cy={620} sy={1080} s={1.6}><Talk kids={false} b={{ x: 1230, mood: frame >= at("ask") ? "happy" : "sad", pose: frame >= at("ask") ? "wave" : "idle", look: [1, frame >= at("ask") ? -0.2 : 0.5] }} t={{ x: 1600, mood: "happy" }} /></Wide>
  <Pop at={at("sorry")}><T x={540} y={250} size={110} color="#c7d2fe" stroke rotate={-2}>"I'm sorry."</T></Pop>
  <Pop at={at("ask")}><T x={540} y={420} size={100} bg="#16a34a" rotate={2}>I'll ask first!</T></Pop>
</>; };

// 13  Thoku: "Thank you for being honest. Come and see how it works!"
const S13 = () => { const { at, frame } = useLine(); return <>
  <Wide cx={1400} cy={620} sy={1080} s={1.6}><Talk kids={false} b={{ x: 1230, mood: "excited", look: [1, -0.2], jump: at("come") }} t={{ x: 1600, mood: "excited", pose: frame >= at("come") ? "point" : "open" }} /></Wide>
  <Hearts x={540} y={700} at={at("honest")} />
  <Pop at={at("honest")}><T x={540} y={250} size={92} bg="#db2777" rotate={-2}>Thank you for being honest!</T></Pop>
  <Pop at={at("come")}><T x={540} y={440} size={88} color="#fde047" stroke rotate={2}>Come and see!</T></Pop>
</>; };

// 14  Bobo: "If it isn't yours, ask before you touch!"
const S14 = () => { const { at, frame } = useLine(); const ang = Math.sin(frame / 16) * 10; return <>
  <Wide cx={920} s={0.9} sy={1330} top={AFT_TOP} low={AFT_LOW}><Playground><Ride ang={ang} x={1080} len={680} l={{ size: 0.36 }} r={{ size: 0.38 }} /><Character id="bobo" x={520} y={GY} size={0.6} mood="excited" pose={frame >= at("ask") ? "cheer" : "open"} look={[0.4, -0.2]} /></Playground></Wide>
  <Pop at={at("isn't")}><T x={540} y={250} size={84} bg="#475569" rotate={-2}>Not yours?</T></Pop>
  <Pop at={at("ask")}><T x={540} y={420} size={110} bg="#db2777" rotate={2}>Ask before you touch!</T></Pop>
  {frame >= at("ask") && <Sparkles x={540} y={420} at={at("ask")} spread={360} color="#fde047" count={10} />}
</>; };

// 15  Bobo: "So... would YOU touch something that isn't yours?"  (loops back to line 0)
const S15 = () => { const { at, dur } = useLine(); return <Opening pop={dur + 100}>
  <Pop at={at("would")}><T x={540} y={250} size={104} bg="#7c3aed" rotate={-2}>Would YOU touch it?</T></Pop>
  <Pop at={at("yours")}><T x={540} y={420} size={84} color="#86efac" stroke rotate={2}>Or ask first?</T></Pop>
</Opening>; };

/* ---------- Short cover (no text; fallback if the poster picture fails): Bandu BIG with his blue nose, hand on the wedge ---------- */
const CoverArt: React.FC = () => <>
  <Wide cx={1400} cy={600} sy={1100} s={2.1}><Shop sawUp fall={1}><TailIn /><Bandu x={SIT[0]} y={SIT[1]} size={0.5} noTail paint={BLUE} mood="excited" arms={[16, 51]} look={[1, 0.3]} /><LogFront /></Shop></Wide>
</>;

export default episode({
  id: "e31",
  timing,
  world: "story",
  accent: "#3b82f6",
  flags: {},
  thumb: { art: CoverArt, title: "Would YOU touch it?", sub: "Nobody's looking...", color: "#fde047",
    poster: { img: "thumbart/e31.png", sign: "Bandu & the|Wooden *WEDGE*", hook: "Would YOU|*PULL IT?*", tag: "A Panchatantra|Tale", hookX: 460, hookY: 1580 } },
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15],
});
