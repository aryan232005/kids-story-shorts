// e32: Little Deer and the Four Friends  (9:16 Short, daily run 2026-12-31; the long version is x16)
// PANCHATANTRA SERIES #11: The Four Friends (the crow, the mouse, the tortoise and the deer; Panchatantra Book 2), kid-safe.
// Hook (Question): "Can a crow, a mouse and a slow turtle save a stuck deer?"
// Kaalu the crow, Chutki the mouse and Tula the turtle meet every night at Lotus Lake. One night their new friend Little Deer
// doesn't come: Kaalu flies up and spots her tangled in an old berry net. Chutki rides on Kaalu's back and nibbles her free.
// Slow Tula arrives, slips in the soft mud and lands on her back (not hurt). Crow and mouse can't turn her, but Little Deer can:
// "Everybody, push with me!" One, two, three... flip! Lesson: real friends help each other; together we can do anything.
// Style: storybook chapters (progress bar + chapter labels; art kept below y=220). Places and props from x16, framed for 9:16
// with <Wide> (the wide 1920x1080 world scaled and cropped).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import timing from "../timing/e32.json";
import { episode, useLine, Character, Txt, Sparkles, Hearts, Shake, Pop, Icon, Mark, ease } from "../kit";
import { SVG } from "./x11";
import { Stuck, OnRock, Field, SkyFly, Kaalu, Chutki, Deer, Tula, Bobo, Rider, Net, UpTula, RollTula, Wait, Flip, Speed, SkyBg, Mud, BUSH, MUD, SPOT, RY, GY, OUTLINE, mix } from "./x16";
import type { Tm } from "./x16";

const T: React.FC<React.ComponentProps<typeof Txt>> = ({ stroke, ...p0 }) => { const p = { ...p0, size: Math.round((p0.size ?? 80) * 0.85) }; return stroke ? <div style={{ position: "absolute", inset: 0, filter: OUTLINE }}><Txt maxWidth={900} weight={900} {...p} /></div> : <Txt maxWidth={900} {...p} />; };
const Bang: React.FC<{ at: number; x: number; y: number; size?: number; color?: string; rot?: number; children: React.ReactNode }> = ({ at, x, y, size = 130, color = "#fde047", rot = -4, children }) =>
  <Pop at={at}><Shake at={at} amount={14}><T x={x} y={y} size={size} color={color} stroke rotate={rot}>{children}</T></Shake></Pop>;

const GRASS: Record<Tm, string> = { eve: "#447a3c", night: "#2a5544" };
/** Frame the wide (1920x1080) world for 9:16: wide point (cx, cy) lands at screen (540, sy), scale s. The sky above and the
 *  grass below the picture are filled so nothing is ever empty. */
const Wide: React.FC<{ cx?: number; cy?: number; sy?: number; s?: number; t?: Tm; children: React.ReactNode }> = ({ cx = 960, cy = GY, sy = 1300, s = 1.25, t = "night", children }) => {
  const left = 540 - cx * s, tp = sy - cy * s;
  return <AbsoluteFill>
    <SkyBg t={t} stars={t === "night" ? 60 : 10} />
    <div style={{ position: "absolute", left: 0, right: 0, top: tp + 1080 * s - 4, bottom: 0, background: GRASS[t] }} />
    <div style={{ position: "absolute", left, top: tp, width: 1920, height: 1080, transform: `scale(${s})`, transformOrigin: "0 0" }}>{children}</div>
  </AbsoluteFill>;
};

// 0  Bobo: "Can a crow, a mouse and a slow turtle save a stuck deer?"
const S0 = () => { const { at, sec, frame, dur } = useLine(); return <>
  <Wide cx={1320} cy={600} sy={1060} s={1.35}><Stuck p={0.35 + 0.4 * ease(frame, 0, dur)} bobo={false} /></Wide>
  <Pop at={sec(0.05)}><T x={540} y={285} size={94} color="#fde047" stroke rotate={-2}>Can they save her?</T></Pop>
  <Bang at={at("stuck")} x={760} y={1250} size={110} color="#fca5a5" rot={4}>STUCK!</Bang>
</>; };

// 1  Bobo: "A Panchatantra tale: four friends at Lotus Lake!"
const S1 = () => { const { at } = useLine(); const fr = at("four"); return <>
  <Wide cx={900} s={1.0} sy={1250} t="eve"><OnRock zoom={false} t="eve" k={{ at: fr, mood: "happy", pose: "wave" }} c={{ at: fr + 6, mood: "happy", pose: "wave" }} u={{ at: fr + 12, mood: "happy" }} d={{ at: fr + 18, mood: "happy" }}>
    <Bobo x={520} size={0.58} mood="excited" pose="point" look={[1, -0.2]} />
  </OnRock></Wide>
  <Pop at={at("panchatantra")}><T x={540} y={300} size={96} bg="#b45309" rotate={-2}>A Panchatantra tale</T></Pop>
  <Pop at={fr}><T x={540} y={470} size={92} color="#fde68a" stroke rotate={2}>Four friends!</T></Pop>
  <Pop at={at("lotus")}><T x={540} y={620} size={80} bg="#db2777" rotate={-2}>Lotus Lake</T></Pop>
</>; };

// 2  "Kaalu the crow, Chutki the mouse and Tula the turtle met every night."
const S2 = () => { const { at } = useLine(); return <>
  <Wide cx={940} s={1.45} sy={1300}><OnRock zoom={false} t="night" k={{ at: at("kaalu"), mood: "happy", pose: "wave" }} c={{ at: at("chutki"), mood: "excited" }} u={{ at: at("tula"), mood: "happy" }} /></Wide>
  <Pop at={at("kaalu")}><T x={540} y={300} size={86} bg="#334155" rotate={-2}>Kaalu the crow</T></Pop>
  <Pop at={at("chutki")}><T x={540} y={440} size={86} bg="#be185d" rotate={2}>Chutki the mouse</T></Pop>
  <Pop at={at("tula")}><T x={540} y={580} size={86} bg="#15803d" rotate={-2}>Tula the turtle</T></Pop>
</>; };

// 3  "One night, their new friend Little Deer didn't come."
const S3 = () => { const { at, frame } = useLine(); const dc = at("didn't"); return <>
  <Wide cx={1060} s={1.6} sy={1300}><OnRock zoom={false} t="night" k={{ mood: frame >= dc ? "worried" : "neutral", look: [1, 0] }} c={{ mood: frame >= dc ? "worried" : "neutral", look: [1, -0.2] }} u={{ mood: frame >= dc ? "worried" : "neutral", face: "right", look: [1, 0] }}>
    {frame >= dc && <SVG><ellipse cx={SPOT.deer} cy={RY - 200} rx={110} ry={200} fill="none" stroke="#e0e7ff" strokeWidth={8} strokeDasharray="22 18" opacity={0.7} /></SVG>}
  </OnRock></Wide>
  <Pop at={at("deer")}><T x={540} y={320} size={92} color="#fed7aa" stroke rotate={-2}>Little Deer...?</T></Pop>
  <Pop at={dc}><T x={860} y={760} size={190} color="#fde047" stroke>?</T></Pop>
  <Pop at={dc}><T x={540} y={480} size={84} bg="#475569" rotate={2}>She didn't come!</T></Pop>
</>; };

// 4  "Kaalu flew up high. Caw! He spotted her by the bushes."
const S4 = () => { const { at, frame } = useLine(); const sp = at("spotted"); return <>
  <Wide cx={1060} cy={500} sy={950} s={1.25}><Field mud={false}>
    <Deer x={1380} y={GY + 10} size={0.52} mood="worried" face="left" look={[-0.4, 0.3]} />
    <Net x={1380} y={GY - 380} w={460} h={390} wob={0.6} />
    <Kaalu x={740 + Math.sin(frame / 20) * 30} y={400 + Math.sin(frame / 12) * 14} size={0.46} fly mood={frame >= sp ? "surprised" : "happy"} look={[1, 0.6]} />
    {frame >= sp && <SVG><circle cx={1380} cy={GY - 200} r={290 + Math.sin(frame / 5) * 12} fill="none" stroke="#fde047" strokeWidth={10} opacity={0.75} /></SVG>}
  </Field></Wide>
  <Pop at={at("high")}><T x={540} y={300} size={90} color="#e0e7ff" stroke rotate={-2}>Up high!</T></Pop>
  <Bang at={at("caw")} x={300} y={470} size={130}>CAW!</Bang>
  <Pop at={sp}><T x={720} y={1240} size={86} bg="#b45309" rotate={2}>There she is!</T></Pop>
</>; };

// 5  Little Deer: "Help! I'm all tangled in this old net!"
const S5 = () => { const { at, frame } = useLine(); return <>
  <Wide cx={1380} cy={560} sy={980} s={1.7}><Field mud={false} bush={0.6}>
    <Deer x={1380} y={GY + 10} size={0.62} mood="worried" face="left" look={[Math.sin(frame / 8) * 0.6, 0.6]} />
    <Net x={1380} y={GY - 450} w={540} h={470} wob={1.8} />
  </Field></Wide>
  <Pop at={at("help")}><T x={540} y={290} size={120} color="#fca5a5" stroke rotate={-2}>Help!</T></Pop>
  <Pop at={at("tangled")}><T x={540} y={450} size={90} bg="#475569" rotate={2}>All tangled!</T></Pop>
</>; };

// 6  "Chutki rode on Kaalu's back. Whoosh!"
const S6 = () => { const { at, frame } = useLine(); return <>
  <Wide cx={900} cy={540} sy={900} s={1.3}><SkyFly scroll={frame * 12}>
    <Rider x={900} y={640 + Math.sin(frame / 12) * 20} s={1.3} c={{ mood: "excited", look: [0.4, 0.2] }} />
    <Speed x={860} y={480} />
  </SkyFly></Wide>
  <Pop at={at("chutki")}><T x={540} y={300} size={90} bg="#be185d" rotate={-2}>Chutki rides along!</T></Pop>
  <Bang at={at("whoosh")} x={540} y={1200} size={150}>WHOOSH!</Bang>
</>; };

// 7  "Nibble, nibble, snip! Little Deer was free!"
const S7 = () => { const { at, frame } = useLine(); const fr = at("free"); const cut = ease(frame, 0, fr - 4); const p = ease(frame, fr, 20); return <>
  <Wide cx={1240} cy={560} sy={1000} s={1.45}><Field mud={false}>
    <Net x={BUSH[0] - 20} y={GY - 450} w={540} h={470} cut={cut} />
    <Kaalu x={860} mood="excited" pose={frame >= fr ? "cheer" : "idle"} look={[1, 0]} />
    <Chutki x={frame >= fr ? 1060 : 1110 + Math.sin(frame / 6) * 30} y={GY} size={0.3} talk={frame < fr} mood="excited" pose={frame >= fr ? "cheer" : "hold"} look={[1, -0.3]} jump={fr + 4} />
    <Deer x={mix(BUSH[0] - 20, 1300, p)} y={GY + 10} size={0.62} mood={frame >= fr ? "excited" : "happy"} face="left" look={[-0.6, 0.3]} jump={fr} />
  </Field></Wide>
  <Bang at={at("snip")} x={300} y={300} size={130}>SNIP!</Bang>
  <Pop at={at("nibble")}><T x={700} y={460} size={80} color="#fbcfe8" stroke rotate={3}>Nibble, nibble!</T></Pop>
  <Sparkles x={620} y={800} at={fr} spread={300} count={12} color="#fef08a" />
  <Bang at={fr} x={540} y={640} size={150} rot={3}>FREE!</Bang>
</>; };

// 8  "Then slow Tula arrived. Step... by... step. Squelch!"
const S8 = () => { const { at, frame } = useLine(); const sq = at("squelch"); const p = ease(frame, 0, Math.max(20, sq)); return <>
  <Wide cx={660} cy={650} sy={1150} s={1.8}><Wait zoom={false} splat={sq} look={[-1, 0.3]}>
    <Tula x={mix(300, MUD.x - 20, p)} y={GY + 4 + p * 10} size={0.48} walk={p < 1} mood={frame >= sq ? "surprised" : "happy"} look={[1, 0.3]} />
  </Wait></Wide>
  <Pop at={at("tula")}><T x={540} y={300} size={96} color="#bbf7d0" stroke rotate={-2}>Slow Tula!</T></Pop>
  {[1, 2].map((k) => <Pop key={k} at={at("step", k)}><T x={300 + k * 200} y={460 + (k % 2) * 40} size={74} bg="#15803d" rotate={k % 2 ? -3 : 3}>Step...</T></Pop>)}
  <Bang at={sq} x={540} y={640} size={140} color="#d6a35c">SQUELCH!</Bang>
</>; };

// 9  "She slipped in the soft mud, and landed on her back. Plop!"
const S9 = () => { const { at, frame } = useLine(); const sl = at("slipped"), la = at("landed"); const r = frame >= sl ? Math.min(150, ease(frame, sl, Math.max(10, la - sl)) * 150) : 0; return <>
  <Wide cx={860} cy={700} sy={1150} s={2.0}><Wait zoom={false} look={[-1, 0.5]}>
    {frame < la ? <RollTula x={MUD.x - 20 + r * 0.25} y={GY + 14} size={0.48} rot={r} mood="surprised" look={[0, -0.6]} arms={[130, 130]} />
      : <UpTula x={MUD.x + 20} y={GY + 30} s={0.8} mood="surprised" />}
    {frame >= la && <Mud splat={la} />}
  </Wait></Wide>
  <Pop at={sl}><T x={540} y={300} size={100} color="#e0e7ff" stroke rotate={-2}>Whoops!</T></Pop>
  <Bang at={at("plop")} x={540} y={640} size={150} color="#d6a35c">PLOP!</Bang>
</>; };

// 10  Tula: "Oh dear! I can't turn over!"
const S10 = () => { const { at } = useLine(); return <>
  <Wide cx={870} cy={700} sy={1080} s={2.3}><Wait zoom={false} look={[-1, 0.5]}><UpTula x={MUD.x + 20} y={GY + 30} s={0.8} mood="worried" wig={1.8} /></Wait></Wide>
  <Pop at={at("dear")}><T x={540} y={300} size={110} color="#fca5a5" stroke rotate={-2}>Oh dear!</T></Pop>
  <Pop at={at("turn")}><T x={540} y={1240} size={88} bg="#475569" rotate={2}>Upside down!</T></Pop>
</>; };

// 11  Little Deer: "I can help! Everybody, push with me!"
const S11 = () => { const { at, frame } = useLine(); const pu = at("push"); const b = ease(frame, pu - 10, 24); return <>
  <Wide cx={1010} cy={650} sy={1150} s={1.2}><Flip zoom={false} k={{ x: MUD.x - 140, mood: frame >= pu ? "excited" : "sad", pose: frame >= pu ? "open" : "idle", look: [1, 0.4] }} c={{ x: MUD.x - 60, face: "right", mood: frame >= pu ? "excited" : "sad", look: [1, 0.2] }}
    d={{ x: mix(1290, 1180, b), mood: "excited", pose: frame < pu ? "cheer" : "idle", jump: at("help"), look: [-1, b > 0.5 ? 1 : 0.2] }} dLean={b * 24} up={{ mood: "surprised", wig: 0.8 }} /></Wide>
  <Pop at={at("help")}><Icon name="bulb" x={860} y={430} size={150} color="#facc15" /></Pop>
  <Pop at={at("help")}><T x={540} y={300} size={110} color="#fde047" stroke rotate={-2}>I can help!</T></Pop>
  <Pop at={pu}><T x={540} y={640} size={90} bg="#7c3aed" rotate={2}>Push with me!</T></Pop>
</>; };

// 12  "One, two, three... flip! Tula was the right way up!"
const S12 = () => { const { at, frame } = useLine(); const fl = at("flip"); const sq = frame < fl ? 0 : ease(frame, fl, 8); const flipped = frame >= fl + 8; return <>
  <Wide cx={1010} cy={650} sy={1150} s={1.2}><Flip zoom={false} k={{ x: MUD.x - 140, mood: "excited", pose: flipped ? "cheer" : "open", look: [1, 0.4] }} c={{ x: MUD.x - 60, face: "right", mood: "excited", pose: flipped ? "cheer" : "open" }} d={{ x: 1180, mood: "excited", look: [-1, flipped ? 0.2 : 1], pose: flipped ? "cheer" : "idle" }} dLean={flipped ? 0 : 24}
    up={flipped ? false : { mood: "surprised", wig: 0.5, tilt: frame >= at("three") ? Math.min(30, ease(frame, at("three"), 20) * 24) : 0, squash: sq }}>
    {flipped && <Tula x={MUD.x + 20} y={GY + 30} size={0.48} mood="excited" pose="cheer" at={fl + 8} jump={fl + 10} look={[0, -0.3]} />}
  </Flip></Wide>
  {(["one", "two", "three"] as const).map((w, i) => <Pop key={w} at={at(w)}><T x={300 + i * 240} y={330 + (i % 2) * 40} size={160} color="#fde047" stroke>{String(i + 1)}</T></Pop>)}
  <Bang at={fl} x={540} y={540} size={160}>FLIP!</Bang>
  <Sparkles x={540} y={800} at={fl + 8} spread={300} count={12} color="#fef08a" />
  <Pop at={at("right")}><T x={540} y={720} size={88} bg="#16a34a" rotate={2}>Right way up!</T></Pop>
</>; };

// 13  Bobo: "Real friends help each other. Together, we can do anything!"
const S13 = () => { const { at, frame } = useLine(); const tg = at("together"); return <>
  <Wide cx={880} s={1.0} sy={1250}><OnRock zoom={false} t="night" flies={1} d={{ mood: "happy", pose: frame >= tg ? "cheer" : "idle" }} k={{ mood: "happy", pose: frame >= tg ? "cheer" : "idle" }} c={{ mood: "happy", pose: frame >= tg ? "cheer" : "idle" }} u={{ mood: "happy" }}>
    <Bobo x={520} size={0.6} mood="excited" pose={frame >= tg ? "cheer" : "open"} look={[0.6, -0.2]} />
  </OnRock></Wide>
  <Pop at={at("real")}><T x={540} y={310} size={92} bg="#db2777" rotate={-2}>Real friends help each other</T></Pop>
  <Pop at={tg}><T x={540} y={540} size={140} color="#fde047" stroke rotate={2}>TOGETHER!</T></Pop>
  <Sparkles x={540} y={540} at={tg} spread={380} count={12} color="#fef08a" />
</>; };

// 14  Bobo: "So... if YOUR friend got stuck, how would you help?"  (loops back to line 0)
const S14 = () => { const { at, frame, dur } = useLine(); return <>
  <Wide cx={1320} cy={600} sy={1060} s={1.35}><Stuck p={0.35 * ease(frame, 0, dur)} bobo={false} /></Wide>
  <Pop at={at("stuck")}><T x={540} y={285} size={94} color="#fde047" stroke rotate={-2}>How would YOU help?</T></Pop>
</>; };

/* ---------- Short cover (no text; fallback if the poster picture fails) ---------- */
const CoverArt: React.FC = () => <Wide cx={1380} cy={560} sy={1100} s={1.7}><Stuck p={0.8} bobo={false} /></Wide>;

export default episode({
  id: "e32",
  timing,
  world: "story",
  accent: "#7c3aed",
  flags: { progress: true, chapters: true },
  chapters: [{ from: 0, title: "Lotus Lake" }, { from: 4, title: "The old net" }, { from: 8, title: "Upside down!" }, { from: 13, title: "Together" }],
  thumb: { art: CoverArt, title: "Can tiny friends help?", sub: "Watch what happens!", color: "#fde047",
    poster: { img: "thumbart/e32.png", sign: "Little Deer &|the Four *FRIENDS*", hook: "Can they|flip her|*OVER?*", tag: "A Panchatantra|Tale", hookY: 800 } },
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14],
});
