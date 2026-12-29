// e30: Jaggu and the Mystery Boom  (9:16 Short, daily run 2026-12-29; the long version is x14)
// PANCHATANTRA SERIES #9: The Jackal and the Drum, kid-safe.
// Hook (Question): "Would YOU dare to peek at a mystery BOOM?"
// One windy evening Jaggu the jackal hears a BOOM in the woods and runs to his friends; every guess (a giant? a stompy
// elephant?) makes it feel bigger. Bobo: did anyone see it? Then let's find out, together (Granny comes with her lantern).
// Jaggu's knees wobble, but he takes one brave step, then another: something round and red under the old oak. Whoosh, a branch
// taps it: BOOM! Jaggu jumps... but looks again. It's the lost drum from the summer fair! That night he plays it under the
// stars. "When something seems scary, take a brave little look!" Style: storybook pastel.
// Places and props from x14, framed for 9:16 with <Wide> (the wide 1920x1080 world scaled and cropped, art in y 170..1380).
import React from "react";
import { AbsoluteFill } from "remotion";
import timing from "../timing/e30.json";
import { episode, useLine, Character, Txt, Sparkles, Hearts, Shake, Pop, Icon, Mark, ease } from "../kit";
import { Woods, Lane, SunsetMeadow, Gang, Trek, Party, GuessBubble, Fair, Jaggu, Drum, Bush, DRUM_X, DRUM_TOP, GY, tw, Mini, mouthOf } from "./x14";
import { Thought } from "./x05";
import { Boom, Notes } from "./x11";

const FULL: React.CSSProperties = { position: "absolute", inset: 0 };
const OUTLINE = "drop-shadow(0 0 2px #1e1b4b) drop-shadow(0 0 2px #1e1b4b) drop-shadow(0 5px 0 rgba(30,27,75,0.85))";
const T: React.FC<React.ComponentProps<typeof Txt>> = (p0) => { const p = { ...p0, size: Math.round((p0.size ?? 80) * 0.85) }; return p.stroke ? <div style={{ position: "absolute", inset: 0, filter: OUTLINE }}><Txt maxWidth={900} {...p} /></div> : <Txt maxWidth={900} {...p} />; };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Frame the wide (1920x1080) world for 9:16: wide point (cx, cy) lands at screen (540, sy), scale s. top / low = colours above / below the picture. */
const Wide: React.FC<{ cx?: number; cy?: number; sy?: number; s?: number; top?: string; low?: string; children: React.ReactNode }> = ({ cx = 960, cy = GY, sy = 1250, s = 1.1, top = "#c4a0e6", low = "#77a352", children }) => {
  const left = 540 - cx * s, tp = sy - cy * s;
  return <AbsoluteFill>
    <div style={{ ...FULL, background: `linear-gradient(180deg, ${top} 0%, ${top} 50%, ${low} 50%, ${low} 100%)` }} />
    <div style={{ position: "absolute", left, top: tp, width: 1920, height: 1080, transform: `scale(${s})`, transformOrigin: "0 0" }}>{children}</div>
  </AbsoluteFill>;
};
const DUSK_TOP = "#5363c2", DUSK_LOW = "#557d4a", EVE_TOP = "#7b8fe0", EVE_LOW = "#93b866", NIGHT_TOP = "#0b1340", NIGHT_LOW = "#2f6458";

/** Opening / closing shot: the dark woods, the branch taps the mystery shape (BOOM!), Jaggu peeks out of the bush. */
const Opening: React.FC<{ at0?: number; tap: number; children?: React.ReactNode }> = ({ at0, tap, children }) => { const { frame } = useLine(); const swing = frame < tap - 20 ? 0.2 : tw(frame, 0.2, 1, tap - 20, 18) - tw(frame, 0, 0.8, tap + 6, 20); return <>
  <Wide cx={1060} sy={1300} s={1.3} top={DUSK_TOP} low={DUSK_LOW}><Woods reveal={0} swing={swing} hits={[tap]} wind={1} bush={false} quake={frame >= tap && frame < tap + 20 ? 0.6 : 0}
    front={<><Jaggu x={820} y={GY + 30} size={0.5} mood={frame >= tap ? "surprised" : "worried"} earTilt={frame >= tap ? -12 : 10} look={[1, -0.2]} at={at0} jump={tap} /><Bush x={800} y={GY + 50} s={0.8} shake={0.4} /></>} />
    {frame >= tap && <Boom x={DRUM_X} y={DRUM_TOP[1] + 60} at={tap} s={0.9} c="#fde68a" />}</Wide>
  {children}
</>; };

// 0  Bobo: "Would YOU dare to peek at a mystery BOOM?"
const S0 = () => { const { at, sec } = useLine(); return <Opening at0={sec(0.05)} tap={at("boom") - 8}>
  <T x={540} y={260} size={100} bg="#7c3aed" rotate={-2} at={sec(0.05)}>Would YOU peek?</T>
  <Pop at={at("boom")}><Shake at={at("boom")} amount={14}><T x={600} y={430} size={170} color="#fde047" stroke rotate={3}>BOOM!</T></Shake></Pop>
</Opening>; };

// 1  Bobo: "A Panchatantra tale: a jackal, the woods, and a mystery sound!"
const S1 = () => { const { at, frame } = useLine(); return <>
  <Wide cx={930} s={1.3} sy={1320} top={EVE_TOP} low={EVE_LOW}><SunsetMeadow blanket={false} basket={false} wind={0.4}>
    <Character id="bobo" x={690} y={GY} size={0.56} mood="excited" pose="point" look={[1, -0.2]} />
    <Jaggu x={960} size={0.5} at={at("jackal")} mood="happy" pose="wave" look={[1, 0]} />
    <Drum x={1250} y={GY} s={0.55} dark={1} hits={[at("sound")]} />
  </SunsetMeadow></Wide>
  <Pop at={at("panchatantra")}><T x={540} y={260} size={96} bg="#b45309" rotate={-2}>A Panchatantra tale</T></Pop>
  <Pop at={at("jackal")}><T x={330} y={420} size={80} bg="#c2410c" rotate={-3}>a jackal</T></Pop>
  <Pop at={at("woods")}><T x={760} y={540} size={80} bg="#166534" rotate={2}>the woods</T></Pop>
  {frame >= at("mystery") && <Icon name="question" x={850} y={760} size={140} color="#fde047" at={at("mystery")} rotate={Math.sin(frame / 8) * 10} />}
  <Pop at={at("sound")}><T x={540} y={660} size={84} color="#fbcfe8" stroke rotate={-2}>a mystery sound!</T></Pop>
</>; };

// 2  "One windy evening, Jaggu the jackal skipped past the woods. BOOM!"
const S2 = () => { const { at, frame, dur } = useLine(); const p = ease(frame, 0, at("boom")); const hit = frame >= at("boom"); return <>
  <Wide cx={900} s={1.4} sy={1320} top={EVE_TOP} low={EVE_LOW}><Shake at={at("boom")} amount={hit ? 8 : 0} dur={30}><Lane scroll={p * 300} boom={hit ? 1 : 0} wind={1.2}>
    <Jaggu x={hit ? 900 : mix(640, 900, p)} y={GY + 20} size={0.55} walk={!hit} mood={hit ? "surprised" : "happy"} earTilt={hit ? -12 : 0} look={[1, -0.2]} jump={hit ? at("boom") : Math.floor(frame / 22) * 22} />
  </Lane></Shake></Wide>
  <Pop at={at("windy")}><T x={540} y={260} size={92} bg="#7c3aed" rotate={-2}>One windy evening...</T></Pop>
  <Pop at={at("skipped")}><T x={540} y={410} size={84} bg="#c2410c" rotate={2}>Skip, skip!</T></Pop>
  {hit && <Boom x={760} y={820} at={at("boom")} s={0.9} c="#fde68a" />}
  <Pop at={at("boom")}><Shake at={at("boom")} amount={14}><T x={720} y={600} size={170} color="#fde047" stroke rotate={-4}>BOOM!</T></Shake></Pop>
</>; };

// 3  Jaggu: "Eek! Something big is in there!"
const S3 = () => { const { at } = useLine(); return <>
  <Wide cx={900} cy={600} sy={1000} s={2.0} top={EVE_TOP} low={EVE_LOW}><Lane scroll={300} wind={0.6}><Shake at={0} amount={2} dur={600}><Jaggu x={900} y={GY + 20} size={0.55} mood="worried" pose="cover" earTilt={-12} look={[1, -0.2]} /></Shake></Lane></Wide>
  <Pop at={at("eek")}><T x={540} y={270} size={130} color="#fde047" stroke rotate={-4}>EEK!</T></Pop>
  <Pop at={at("big")}><T x={540} y={440} size={88} bg="#b91c1c" rotate={2}>Something BIG?</T></Pop>
</>; };

// 4  "He ran to his friends. Was it a giant? A stompy elephant?"
const S4 = () => { const { at } = useLine(); return <>
  <Wide cx={1115} s={1.4} sy={1330} top={EVE_TOP} low={EVE_LOW}><Gang j={{ mood: "worried", pose: "open", earTilt: -8, look: [-1, -0.2] }} p={{ mood: "worried", look: [1, 0] }} m={{ mood: "worried", look: [1, 0] }} r={{ mood: "worried", look: [1, 0], face: "right" }} /></Wide>
  <Pop at={at("friends")}><T x={540} y={240} size={84} bg="#2563eb" rotate={-2}>To his friends!</T></Pop>
  <GuessBubble kind="giant" x={280} y={560} at={at("giant") - 4} tail={[420, 860]} w={380} h={426} />
  <GuessBubble kind="elephant" x={800} y={560} at={at("elephant") - 4} tail={[700, 860]} w={380} h={426} />
  <Pop at={at("giant")}><T x={280} y={830} size={72} color="#c4b5fd" stroke rotate={-3}>A giant?</T></Pop>
  <Pop at={at("elephant")}><T x={800} y={830} size={72} color="#e2e8f0" stroke rotate={3}>An elephant?</T></Pop>
</>; };

// 5  "With every guess, the BOOM felt bigger and scarier."
const S5 = () => { const { at, frame, dur } = useLine(); const g = ease(frame, at("bigger") - 20, Math.max(30, dur - at("bigger") + 10)); return <>
  <Wide cx={1115} s={1.4} sy={1330} top={EVE_TOP} low={EVE_LOW}><Gang j={{ mood: "worried", earTilt: -10, look: [-1, -0.5] }} p={{ mood: "worried", look: [0.4, -0.8] }} m={{ mood: "worried", look: [0.4, -0.8] }} r={{ mood: "worried", look: [-0.4, -0.8] }} /></Wide>
  <div style={{ ...FULL, transform: `scale(${0.5 + g * 0.7})`, transformOrigin: "540px 520px" }}><Shake at={0} amount={1 + g * 3} dur={900}><T x={540} y={520} size={170} color="#fde047" stroke rotate={-3}>BOOM?</T></Shake></div>
  <Pop at={at("guess")}><T x={540} y={240} size={80} bg="#7c3aed" rotate={-2}>Every guess...</T></Pop>
</>; };

// 6  Bobo: "Did anyone see it? No? Then let's find out, together!"
const S6 = () => { const { at, frame } = useLine(); const tog = frame >= at("together"); return <>
  <Wide cx={1240} s={1.1} sy={1320} top={EVE_TOP} low={EVE_LOW}><Gang j={{ mood: tog ? "happy" : "worried", look: [1, 0], face: "right" }} p={{ mood: tog ? "excited" : "thinking", pose: tog ? "cheer" : "idle", look: [1, 0] }} m={{ mood: "neutral", look: [1, 0] }} r={{ mood: tog ? "excited" : "thinking", look: [1, 0], face: "right" }} b={{ mood: "excited", pose: tog ? "cheer" : "point", look: [-1, -0.2] }} g={false} /></Wide>
  <Pop at={at("see")}><Icon name="search" x={170} y={420} size={130} color="#2563eb" rotate={Math.sin(frame / 10) * 8} /></Pop>
  <Pop at={at("see")}><T x={600} y={260} size={88} bg="#2563eb" rotate={-2}>Did anyone SEE it?</T></Pop>
  <Pop at={at("no")}><T x={600} y={410} size={92} color="#fde68a" stroke rotate={2}>No?</T></Pop>
  <Pop at={at("together")}><T x={540} y={610} size={130} color="#fde047" stroke rotate={-2}>TOGETHER!</T></Pop>
  {tog && <Hearts x={540} y={700} at={at("together")} count={5} />}
</>; };

/** The friends in the woods, framed for 9:16. */
const stepX = (n: number) => 700 + n * 120;
// 7  "Jaggu's knees wobbled. But he took one brave step. Then another."
const S7 = () => { const { at, frame } = useLine(); const n = ease(frame, at("step") - 6, 14) + ease(frame, at("another") - 4, 14); const wob = frame < at("step") - 6 ? Math.sin(frame / 2.2) * 3 : 0; return <>
  <Wide cx={650} s={1.2} sy={1300} top={DUSK_TOP} low={DUSK_LOW}><Trek wood={{ wiggle: 0.5, glow: 0.2 }} j={{ x: stepX(n), mood: n > 0.5 ? "neutral" : "worried", look: [1, 0.2], walk: n > 0.05 && Math.abs(n - Math.round(n)) > 0.05, arms: wob ? [16 + wob * 4, 16 - wob * 4] : undefined }} b={{ x: 570, mood: "happy", look: [1, 0] }} p={false} r={{ x: 440, mood: "happy", look: [1, 0], face: "right" }} m={false} g={{ x: 310 }} /></Wide>
  <Pop at={at("wobbled")}><Shake at={at("wobbled")} amount={6} dur={60}><T x={540} y={260} size={92} color="#fde68a" stroke rotate={-3}>Wobble, wobble...</T></Shake></Pop>
  <Pop at={at("brave")}><T x={540} y={420} size={92} bg="#db2777" rotate={2}>One brave step!</T></Pop>
  <Pop at={at("another")}><T x={720} y={560} size={92} color="#fde047" stroke rotate={-2}>Another!</T></Pop>
</>; };

// 8  "Under the old oak sat something round and red."
const S8 = () => { const { at, frame } = useLine(); const rv = ease(frame, at("round"), 30) * 0.45 + ease(frame, at("red"), 30) * 0.25; return <>
  <Wide cx={1250} cy={620} sy={1050} s={1.55} top={DUSK_TOP} low={DUSK_LOW}><Woods reveal={rv} glow={0.6} wiggle={0.3} bush={false} wind={0.4} /></Wide>
  <Pop at={at("oak")}><T x={540} y={250} size={88} bg="#166534" rotate={-2}>Under the old oak...</T></Pop>
  <Pop at={at("round")}><T x={300} y={420} size={100} color="#fde68a" stroke rotate={-3}>Round...</T></Pop>
  <Pop at={at("red")}><T x={780} y={420} size={100} color="#fca5a5" stroke rotate={3}>...and red!</T></Pop>
  {frame >= at("something") && <Icon name="question" x={540} y={600} size={130} color="#fde047" at={at("something")} rotate={Math.sin(frame / 8) * 10} />}
</>; };

// 9  "Whoosh! A branch swung down. Tap! BOOM! Jaggu jumped!"
const S9 = () => { const { at, frame } = useLine(); const tap = at("tap"); const sw = frame < tap ? tw(frame, 0.1, 1, at("swung") - 6, Math.max(10, tap - at("swung") + 6)) : tw(frame, 1, 0.4, tap + 6, 24); const hit = at("boom") - 4; const j = at("jumped"); const up = frame >= j ? Math.sin(Math.min(1, (frame - j) / 36) * Math.PI) * 160 : 0; return <>
  <Wide cx={1060} cy={620} sy={1080} s={1.2} top={DUSK_TOP} low={DUSK_LOW}><Woods reveal={0.7} glow={0.5} swing={sw} hits={[tap, hit]} bush={false} wind={frame >= at("whoosh") ? 1.8 : 0.5} quake={frame >= hit && frame < hit + 20 ? 0.5 : 0}>
    <Jaggu x={1000} y={GY - up} size={0.46} mood={frame >= hit ? "surprised" : "neutral"} pose={up > 10 ? "cheer" : "idle"} earTilt={frame >= hit ? -14 : 8} look={[1, -0.4]} />
  </Woods>{frame >= hit && <Boom x={DRUM_X} y={DRUM_TOP[1] + 60} at={hit} s={0.8} c="#fde68a" />}</Wide>
  <Pop at={at("whoosh")}><T x={540} y={250} size={110} color="#bae6fd" stroke rotate={-4}>WHOOSH!</T></Pop>
  <Pop at={at("tap")}><T x={300} y={420} size={100} color="#fdba74" stroke rotate={-3}>TAP!</T></Pop>
  <Pop at={at("boom")}><Shake at={at("boom")} amount={14}><T x={720} y={430} size={150} color="#fde047" stroke rotate={3}>BOOM!</T></Shake></Pop>
</>; };

// 10  "But this time, Jaggu didn't run. He looked again."
const S10 = () => { const { at, frame } = useLine(); return <>
  <Wide cx={1080} cy={600} sy={1080} s={1.45} top={DUSK_TOP} low={DUSK_LOW}><Woods reveal={0.8} glow={0.6} swing={0.3 + Math.max(0, Math.sin(frame / 12)) * 0.5} bush={false} wind={0.6}>
    <Jaggu x={1000} y={GY} size={0.46} mood={frame >= at("looked") ? "thinking" : "worried"} look={[1, -0.2]} earTilt={frame >= at("looked") ? 0 : -8} />
  </Woods></Wide>
  <Pop at={at("run")}><T x={540} y={250} size={92} bg="#16a34a" rotate={-2}>No running away!</T></Pop>
  <Pop at={at("looked")}><Icon name="eye" x={300} y={470} size={150} color="#2563eb" /></Pop>
  <Pop at={at("again")}><T x={680} y={460} size={92} color="#bfdbfe" stroke rotate={2}>Look again...</T></Pop>
</>; };

// 11  Jaggu: "It's not a giant. It's a DRUM!"
const S11 = () => { const { at, frame } = useLine(); const d = frame >= at("drum"); return <>
  <Wide cx={1170} cy={600} sy={1080} s={1.5} top={DUSK_TOP} low={DUSK_LOW}><Woods reveal={1} glow={0.8} swing={0.25} bush={false} wind={0.3} wiggle={0} hits={d ? [at("drum") + 6] : []}>
    <Jaggu x={1000} y={GY} size={0.46} mood={d ? "excited" : "happy"} pose={d ? "cheer" : "open"} look={[-0.4, -0.3]} jump={at("drum")} />
  </Woods></Wide>
  <Pop at={at("giant")}><T x={540} y={260} size={92} color="#c4b5fd" stroke rotate={-3}>Not a giant...</T></Pop>
  <Mark kind="cross" x={880} y={250} size={150} at={at("giant") + 8} />
  <Pop at={at("drum")}><Shake at={at("drum")} amount={10}><T x={540} y={450} size={170} color="#fde047" stroke rotate={3}>A DRUM!</T></Shake></Pop>
  {d && <Sparkles x={540} y={900} at={at("drum")} spread={300} color="#fde047" count={12} />}
</>; };

// 12  Bobo: "The lost drum from the summer fair!"
const S12 = () => { const { at } = useLine(); return <>
  <Wide cx={940} cy={600} sy={1100} s={1.3} top={DUSK_TOP} low={DUSK_LOW}><Trek wood={{ reveal: 1, glow: 0.7, swing: 0.25, wiggle: 0 }} j={{ x: 1060, mood: "happy", look: [-1, 0], face: "left" }} b={{ x: 820, mood: "excited", pose: "point", look: [1, -0.2] }} p={false} r={{ x: 660, mood: "happy", look: [1, 0], face: "right" }} m={false} g={false} /></Wide>
  <Thought x={540} y={480} w={760} h={430} at={at("summer") - 6} tail={[640, 820]}><Mini w={760}><Fair /></Mini></Thought>
  <Pop at={at("lost")}><T x={540} y={220} size={92} color="#fde047" stroke rotate={-2}>The lost drum!</T></Pop>
  <Pop at={at("fair")}><T x={540} y={740} size={80} bg="#2563eb" rotate={2}>The summer fair!</T></Pop>
</>; };

// 13  "That night, Jaggu played it under the stars. Boom, ba-boom!"
const S13 = () => { const { at, frame } = useLine(); const h = [at("played"), at("played") + 28, at("boom") - 3, at("ba-boom") - 3, at("ba-boom") + 12]; const pat = h.some((t) => frame >= t - 6 && frame < t + 4); return <>
  <Wide cx={960} s={1.3} sy={1330} top={NIGHT_TOP} low={NIGHT_LOW}><Party hits={h} dance={frame >= at("boom")} j={{ arms: pat ? [16, 70] : [16, 110], mood: "excited" }} /></Wide>
  <Notes x={560} y={700} n={6} c="#fde047" spread={200} />
  <Pop at={at("night")}><T x={540} y={240} size={92} bg="#4338ca" rotate={-2}>That night...</T></Pop>
  <Pop at={at("stars")}><T x={540} y={390} size={84} color="#fef9c3" stroke rotate={2}>Under the stars!</T></Pop>
  <Pop at={at("ba-boom")}><Shake at={at("ba-boom")} amount={12}><T x={560} y={550} size={130} color="#fdba74" stroke rotate={-3}>Ba-BOOM!</T></Shake></Pop>
</>; };

// 14  Bobo: "When something seems scary, take a brave little look!"
const S14 = () => { const { at, frame } = useLine(); return <>
  <Wide cx={760} s={1.35} sy={1330} top={NIGHT_TOP} low={NIGHT_LOW}><Party b={{ mood: "excited", pose: frame >= at("look") ? "cheer" : "open", look: [0.3, -0.2] }} j={{ mood: "excited", face: "left", look: [-1, 0] }} /></Wide>
  <Pop at={at("scary")}><T x={540} y={250} size={88} bg="#475569" rotate={-2}>Something scary?</T></Pop>
  <Pop at={at("brave")}><T x={540} y={420} size={104} bg="#db2777" rotate={2}>Take a brave</T></Pop>
  <Pop at={at("look")}><T x={540} y={570} size={130} color="#fde047" stroke rotate={-2}>little LOOK!</T></Pop>
  {frame >= at("brave") && <Sparkles x={540} y={480} at={at("brave")} spread={360} color="#fde047" count={10} />}
</>; };

// 15  Bobo: "So... would YOU dare to peek at a mystery BOOM?"  (loops back to line 0)
const S15 = () => { const { at } = useLine(); return <Opening tap={at("boom") - 8}>
  <Pop at={at("would")}><T x={540} y={260} size={100} bg="#7c3aed" rotate={-2}>Would YOU peek?</T></Pop>
  <Pop at={at("boom")}><Shake at={at("boom")} amount={14}><T x={600} y={430} size={170} color="#fde047" stroke rotate={3}>BOOM!</T></Shake></Pop>
</Opening>; };

/* ---------- Short cover (no text): Jaggu BIG, ears up, peeking from a bush at the glowing mystery drum with a BOOM ring ---------- */
const CoverArt: React.FC = () => <>
  <Wide cx={1180} cy={620} sy={640} s={1.4} top={DUSK_TOP} low={DUSK_LOW}><Woods reveal={0.35} glow={0.7} swing={0.95} bush={false} wind={0.4} wiggle={0.2} hits={[-4]} /></Wide>
  <svg width={1080} height={1920} style={FULL}>{[0, 1, 2].map((k) => <ellipse key={k} cx={694} cy={640} rx={170 + k * 100} ry={(170 + k * 100) * 0.42} fill="none" stroke="#fde68a" strokeWidth={18 - k * 4} opacity={0.85 - k * 0.22} />)}</svg>
  <Character id="jaggu" x={300} y={1500} size={1.0} mood="surprised" earTilt={-14} look={[1, -0.6]} />
  <Bush x={300} y={1580} s={1.35} />
</>;

export default episode({
  id: "e30",
  timing,
  world: "story",
  accent: "#f472b6",
  flags: { pastel: true },
  thumb: { art: CoverArt, title: "Would YOU peek?", sub: "What's in the woods?", color: "#fde047",
    poster: { img: "thumbart/e30.png", sign: "Jaggu & the|Mystery *BOOM*", hook: "Would YOU|*PEEK?*", tag: "A Panchatantra|Tale" } },
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15],
});
