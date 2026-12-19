// e20: Little Deer and the Butterfly Secret  (9:16 Short, daily run 2026-12-19; the long version is x04)
// "I wish I had a special something, just like my friends!" Rocky jumps, Bobo climbs a log, Fizz zooms. Little Deer tries:
// wobble... flump into the clover, slip off the log, twirly. "I'm just not good at anything." She sits by the pond, quiet and
// still. Rocky's bounce, Bobo's crunchy leaf and Fizz's zoom scare the butterflies away... then a blue butterfly lands on
// Little Deer's nose, then another and another. "Shh! Soft steps, slow breaths, stay very still." The butterflies stay.
// Place (new): Butterfly Hollow by the pond, late morning. Hook: Wish. Style: storybook chapters.
// Lesson: everyone has their own special something; yours is just right. Props imported from the long video (x04).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import timing from "../timing/e20.json";
import { episode, useLine, Character, Icon, Txt, Sparkles, Hearts, Sky, Hills, Tree, Shake, Show, Pop, Move, ease, GROUND } from "../kit";
import type { Mood, Pose } from "../kit";
import { Butterflies } from "./x01";
import { Bfly, Flier, FlyOff, Resting, Bloom, Stone, MossLog, CloverPile, Clover, Swirl, Leaf, Sit, vp, DEER_SPOTS, BCOL } from "./x04";
import type { P } from "./x04";

const FULL: React.CSSProperties = { position: "absolute", inset: 0 };
const G = GROUND, W = 1080, H = 1920;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
type Who = Partial<{ x: number; y: number; size: number; mood: Mood; pose: Pose; look: P; face: "left" | "right"; holding: string; walk: boolean; jump: number; at: number; out: number; arms: [number, number]; earTilt: number }>;
const Deer: React.FC<Who> = (p) => <Character id="deer" x={540} y={G} size={0.9} {...p} />;
const Bobo: React.FC<Who> = (p) => <Character id="bobo" x={300} y={G} size={0.8} {...p} />;
const Rocky: React.FC<Who> = (p) => <Character id="rocky" x={540} y={G} size={0.78} {...p} />;
const Fizz: React.FC<Who> = (p) => <Character id="fizz" x={780} y={G} size={0.78} {...p} />;

/* ---------- the place (9:16) ---------- */
const PURPLE9: P[] = [[110, 1110], [175, 1070], [240, 1115], [300, 1078], [355, 1122]];
const PINK9: P[] = [[600, 1110], [665, 1072], [730, 1116], [795, 1080], [850, 1124]];
const B_PURPLE9: P[] = PURPLE9.map(([x, y]) => [x, y - 16]);
const B_PINK9: P[] = PINK9.map(([x, y]) => [x, y - 16]);
const LOG9 = 330, DEER9 = 600;

/** Butterfly Hollow (9:16): sky, hills, a pond with the big stone on the right, the mossy log, purple + pink flowers. */
const Glade: React.FC<{ log?: boolean; purple?: boolean; pink?: boolean; wobble?: number; glow?: number }> = ({ log = true, purple = true, pink = true, wobble = 0, glow = 0 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ transform: wobble ? `rotate(${Math.sin(f / 6) * 3 * wobble}deg) scale(${1 + 0.07 * wobble})` : undefined, transformOrigin: "540px 1000px" }}>
      <Sky time="day" />
      <Hills time="day" />
      <Tree x={140} y={G - 150} scale={0.6} kind="blossom" />
      <Tree x={980} y={G - 160} scale={0.55} />
      <svg width={W} height={H} style={FULL}>
        <ellipse cx={880} cy={G - 70} rx={260} ry={42} fill="#38bdf8" stroke="#0ea5e9" strokeWidth={5} />
        <ellipse cx={870} cy={G - 74} rx={210} ry={26} fill="#7dd3fc" />
        {[0, 1].map((i) => { const t = ((f / 80) + i / 2) % 1; return <ellipse key={i} cx={930} cy={G - 72} rx={24 + t * 100} ry={5 + t * 15} fill="none" stroke="white" strokeWidth={2.5} opacity={1 - t} />; })}
        <ellipse cx={1010} cy={G - 80} rx={26} ry={8} fill="#22c55e" />
      </svg>
      {glow > 0 && <AbsoluteFill style={{ background: "radial-gradient(ellipse at 58% 52%, rgba(254,249,195,0.75) 0%, rgba(254,249,195,0) 42%)", opacity: glow }} />}
      <Stone x={900} y={G - 4} s={0.95} />
      {log && <MossLog x={LOG9} y={G - 6} len={250} />}
      {purple && <Bloom heads={PURPLE9} color="#a78bfa" ground={G - 10} />}
      {pink && <Bloom heads={PINK9} color="#f472b6" ground={G - 10} />}
    </AbsoluteFill>
  );
};

/** Close-up bringing (x, y) toward (tx, ty) at scale `to` (never showing past the frame). */
const Focus: React.FC<{ x: number; y: number; to: number; tx?: number; ty?: number; at?: number; dur?: number; children: React.ReactNode }> = ({ x, y, to, tx = 540, ty = 820, at = 0, dur = 1, children }) => {
  const f = useCurrentFrame(); const e = ease(f, at, dur); const s = 1 + (to - 1) * e;
  const cl = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
  const dx = cl(x + (tx - x) * e, W - (W - x) * s, x * s), dy = cl(y + (ty - y) * e, H - (H - y) * s, y * s);
  return <AbsoluteFill style={{ transform: `translate(${dx - x}px, ${dy - y}px) scale(${s})`, transformOrigin: `${x}px ${y}px` }}>{children}</AbsoluteFill>;
};

/** Orange speed streaks behind someone zooming. */
const Streaks: React.FC<{ x: number; y: number; dir?: number }> = ({ x, y, dir = 1 }) => {
  const f = useCurrentFrame();
  return <svg width={W} height={H} style={FULL}>{[0, 1, 2, 3].map((i) => <line key={i} x1={x - dir * (80 + i * 10)} y1={y - 110 + i * 55} x2={x - dir * (280 + ((f * 13 + i * 40) % 80))} y2={y - 110 + i * 55} stroke="#fb923c" strokeWidth={13 - i * 2} strokeLinecap="round" opacity={0.75} />)}</svg>;
};

/** Thought bubble holding a glowing star (the wish). */
const WishBubble: React.FC<{ x: number; y: number; at?: number }> = ({ x, y, at = 0 }) => {
  const f = useCurrentFrame(); if (f < at) return null; const p = clamp01((f - at) / 10);
  return <div style={{ ...FULL, opacity: p }}>
    {[0, 1].map((k) => <div key={k} style={{ position: "absolute", left: x - 140 + k * 60, top: y + 190 + k * 70, width: 46 - k * 14, height: 46 - k * 14, borderRadius: "50%", background: "white", border: "6px solid #cbd5e1" }} />)}
    <div style={{ position: "absolute", left: x - 200, top: y - 150, width: 400, height: 300, borderRadius: 150, background: "white", border: "8px solid #cbd5e1", transform: `scale(${0.7 + 0.3 * p})` }} />
    <Icon name="star" x={x} y={y} size={190} color="#facc15" rotate={Math.sin(f / 18) * 8} />
    <Sparkles x={x} y={y} spread={130} />
  </div>;
};

/** The opening picture (also the last scene, for the loop): Little Deer wishing in Butterfly Hollow. */
const Opening: React.FC<{ mood?: Mood; children?: React.ReactNode }> = ({ mood = "sad", children }) => {
  const { sec } = useLine();
  return <>
    <Glade />
    <Bfly x={720} y={1060} c="#60a5fa" s={0.9} rest />
    <Deer x={370} size={1} mood={mood} look={[0.7, -0.5]} at={sec(0.02)} />
    <WishBubble x={770} y={650} at={sec(0.05)} />
    {children}
  </>;
};

/* ---------- scenes ---------- */

// 0  Little Deer: "I wish I had a special something, just like my friends!"  (hook: Wish)
const S0 = () => { const { at, sec } = useLine(); return (
  <Opening>
    <Txt x={540} y={300} size={110} bg="#7c3aed" rotate={-3} at={sec(0.05)}>I wish...</Txt>
    <Pop at={at("friends")}><Txt x={540} y={440} size={66} color="#db2777" stroke rotate={2}>...like my friends!</Txt></Pop>
  </Opening>
); };

// 1  "Rocky jumped high. Bobo climbed a log. Fizz zoomed fast."
const S1 = () => { const { at, frame } = useLine(); const c = ease(frame, at("climbed"), 30), z = at("zoomed"); const fz = ease(frame, z, 30); return <>
  <Glade />
  <Bobo x={LOG9 - 160 + c * 160} y={G - c * 84} size={0.66} mood="excited" pose={c > 0 ? "cheer" : "idle"} look={[1, -0.2]} />
  <Rocky x={660} size={0.62} mood="excited" pose="cheer" look={[-0.3, -0.4]} jump={at("jumped")} />
  {frame >= z && frame < z + 40 && <Streaks x={620 + fz * 300} y={G - 180} />}
  <Fizz x={frame >= z ? 620 + fz * 300 : 880} size={0.62} mood="excited" look={[1, 0]} face={frame >= z ? "right" : "left"} />
  <Pop at={at("jumped")}><Txt x={660} y={330} size={90} bg="#64748b" rotate={3}>Jump!</Txt></Pop>
  <Pop at={at("climbed")}><Txt x={300} y={480} size={90} bg="#2563eb" rotate={-3}>Climb!</Txt></Pop>
  <Pop at={z}><Txt x={780} y={620} size={90} bg="#ea580c" rotate={3}>Zoom!</Txt></Pop>
</>; };

// 2  "So Little Deer tried to jump. Wobble, wobble... flump! Into the clover."
const S2 = () => { const { at, frame } = useLine(); const fl = at("flump"); const fall = ease(frame, fl - 10, 14); const wob = frame >= at("wobble") && frame < fl ? Math.sin(frame / 3) * 14 : 0; return <>
  <Glade />
  <CloverPile x={690} y={G + 40} s={1} puff={fl} />
  <div style={{ ...FULL, transformOrigin: `420px ${G}px`, transform: `translate(${fall * 250}px, ${fall * 14}px) rotate(${wob + fall * 18}deg)` }}>
    <Deer x={420} size={0.88} mood={frame >= fl ? "surprised" : frame >= at("wobble") ? "worried" : "excited"} pose={frame < at("wobble") ? "cheer" : "idle"} arms={frame >= at("wobble") ? [110 + wob * 3, 110 - wob * 3] : undefined} jump={at("jump")} />
  </div>
  <Pop at={at("jump")}><Txt x={540} y={300} size={84} bg="#64748b" rotate={-3}>Jump?</Txt></Pop>
  <Show at={at("wobble")} until={fl}><Txt x={540} y={470} size={80} color="#a855f7" stroke rotate={3}>Wobble, wobble...</Txt></Show>
  <Show at={fl}><Shake at={fl} dur={16}><Txt x={540} y={470} size={120} color="#16a34a" stroke rotate={-4}>Flump!</Txt></Shake></Show>
</>; };

// 3  "She tried to climb. Slip! Her hooves slid right down."
const S3 = () => { const { at, frame } = useLine(); const up = ease(frame, at("climb"), 20), s = ease(frame, at("slip"), 16); return <>
  <Focus x={LOG9 + 120} y={G - 200} to={1.35} ty={900}>
    <Glade />
    <div style={{ ...FULL, transform: `translate(${-up * 70 + s * 110}px, ${-up * 60 + s * 60}px) rotate(${-up * 8 + s * 8}deg)`, transformOrigin: `${LOG9 + 250}px ${G}px` }}>
      <Deer x={LOG9 + 250} size={0.82} mood={s > 0.3 ? "surprised" : "thinking"} arms={s > 0.3 ? [130, 130] : undefined} look={[-0.6, 0.2]} face="left" />
    </div>
  </Focus>
  <Pop at={at("climb")}><Txt x={540} y={320} size={84} bg="#2563eb" rotate={-3}>Climb?</Txt></Pop>
  <Show at={at("slip")}><Shake at={at("slip")} dur={16}><Txt x={540} y={490} size={130} color="#ef4444" stroke rotate={4}>Slip!</Txt></Shake></Show>
</>; };

// 4  "She tried to zoom. Around and around... Whoa, twirly!"
const S4 = () => { const { at, frame } = useLine(); const t = Math.max(0, frame - at("zoom")) / 14; const w = ease(frame, at("whoa") - 10, 20); const dx = 540 + Math.cos(t) * 270 * (1 - w), dir = -Math.sin(t) >= 0 ? 1 : -1; return <>
  <Glade wobble={w * 0.8 + (frame >= at("around") ? 0.3 : 0)} />
  <Deer x={dx} y={G + Math.sin(t) * 26 * (1 - w)} size={0.8} walk={w < 0.5} mood={w > 0.5 ? "surprised" : "excited"} arms={w > 0.5 ? [120, 120] : undefined} look={[dir, 0]} face={dir > 0 ? "right" : "left"} />
  {frame >= at("around") && <Swirl x={dx} y={G - 620} s={1} />}
  <Pop at={at("around")}><Txt x={540} y={320} size={84} color="#a855f7" stroke rotate={-3}>Around and around...</Txt></Pop>
  <Pop at={at("twirly")}><Txt x={540} y={480} size={120} color="#7c3aed" stroke rotate={4}>Twirly!</Txt></Pop>
</>; };

// 5  Little Deer: "I'm just not good at anything."
const S5 = () => { const { at } = useLine(); return <>
  <Focus x={540} y={G - 300} to={1.3} ty={950}>
    <Glade />
    <Sit x={540} y={G}><Deer x={540} size={0.9} mood="sad" look={[0, 0.5]} earTilt={35} /></Sit>
  </Focus>
  <Pop at={at("good")}><Txt x={540} y={330} size={76} bg="#64748b" rotate={-2}>Not good at anything...</Txt></Pop>
</>; };

// 6  "She sat by the pond, quiet and still."
const S6 = () => { const { at } = useLine(); return <>
  <Glade glow={0.8} />
  <Sit x={DEER9} y={G}><Deer x={DEER9} size={0.86} mood="neutral" look={[-0.3, 0.3]} face="left" /></Sit>
  <Pop at={at("pond")}><Txt x={540} y={320} size={84} bg="#0ea5e9" rotate={-3}>By the pond</Txt></Pop>
  <Pop at={at("quiet")}><Txt x={540} y={470} size={84} color="#0284c7" stroke rotate={3}>Quiet and still...</Txt></Pop>
</>; };

// 7  "Then her friends spotted butterflies on the flowers!"
const S7 = () => { const { at } = useLine(); return <>
  <Glade log={false} />
  <Resting spots={B_PURPLE9} s={0.85} />
  <Bobo x={540} size={0.72} mood="excited" pose="point" holding="search" look={[-1, -0.2]} face="left" />
  <Rocky x={740} size={0.66} mood="excited" look={[-1, -0.2]} face="left" />
  <Fizz x={920} size={0.66} mood="excited" look={[-1, -0.2]} face="left" />
  <Pop at={at("butterflies")}><Txt x={540} y={330} size={96} bg="#7c3aed" rotate={-3}>Butterflies!</Txt></Pop>
  <Sparkles x={230} y={1080} at={at("flowers")} spread={170} />
</>; };

// 8  "Rocky bounced. Bobo crunched a leaf. Fizz zoomed. Whoosh! Gone!"
const S8 = () => { const { at, frame } = useLine(); const cr = at("crunched"), z = at("zoomed"), wh = at("whoosh"); const p = ease(frame, wh, 60); return <>
  <Glade log={false} />
  {p < 1 && (frame < wh ? <Resting spots={B_PURPLE9} s={0.85} /> : <FlyOff spots={B_PURPLE9} p={p} s={0.85} dir={1} top={150} />)}
  <Leaf x={560} y={G + 6} s={0.9} crunch={cr} />
  <Bobo x={560} size={0.68} mood={frame >= cr ? "surprised" : "thinking"} look={[-1, 0]} face="left" />
  <Rocky x={360} size={0.62} mood="excited" look={[-1, -0.3]} face="left" jump={at("bounced")} />
  {frame >= z && frame < z + 40 && <Streaks x={820} y={G - 170} dir={-1} />}
  <Fizz x={frame >= z ? 820 - ease(frame, z, 30) * 120 : 880} size={0.62} mood="excited" look={[-1, 0]} face="left" />
  <Show at={at("bounced")} until={cr}><Pop at={at("bounced")}><Txt x={540} y={330} size={100} color="#64748b" stroke rotate={-4}>Boing!</Txt></Pop></Show>
  <Show at={cr} until={z}><Shake at={cr} dur={14}><Txt x={540} y={330} size={100} color="#b45309" stroke rotate={3}>Crunch!</Txt></Shake></Show>
  <Show at={z} until={wh}><Pop at={z}><Txt x={540} y={330} size={100} color="#f97316" stroke rotate={-3}>Zoom!</Txt></Pop></Show>
  <Show at={wh}><Shake at={wh} dur={14}><Txt x={540} y={330} size={110} color="#0ea5e9" stroke rotate={4}>Whoosh!</Txt></Shake></Show>
  <Pop at={at("gone")}><Txt x={540} y={500} size={84} bg="#64748b" rotate={-2}>Gone!</Txt></Pop>
</>; };

// The sitting Little Deer by the pond, and where butterflies rest on her.
const DS = 0.9;
const spot = (k: number): P => { const [vx, vy] = DEER_SPOTS[k]; return vp(DEER9, G, DS, "left", vx, vy, 1); };
const NOSE9 = vp(DEER9, G, DS, "left", 100, 124, 1);
const SPOTS9: P[] = DEER_SPOTS.map((_, k) => (k === 0 ? [NOSE9[0], NOSE9[1] - 16] : spot(k)) as P);
const COLS = ["#60a5fa", "#facc15", "#fb7185", "#a78bfa", "#fb923c", "#34d399", "#f472b6", "#60a5fa", "#facc15"];
const SitDeer: React.FC<{ mood?: Mood; look?: P }> = ({ mood = "neutral", look = [-0.3, 0.2] }) => <Sit x={DEER9} y={G}><Deer x={DEER9} size={DS} mood={mood} look={look} face="left" /></Sit>;

// 9  "But by the pond, a blue butterfly landed on Little Deer's nose."  (close-up)
const S9 = () => { const { at, frame } = useLine(); const p = ease(frame, at("blue"), Math.max(20, at("nose") - at("blue"))); return <>
  <Focus x={NOSE9[0]} y={NOSE9[1] + 60} to={1.9} ty={800}>
    <Glade glow={0.8} />
    <SitDeer mood={p >= 1 ? "surprised" : "neutral"} look={[0, -0.4 - p * 0.4]} />
    <Flier from={[NOSE9[0] - 300, NOSE9[1] - 380]} to={SPOTS9[0]} p={p} c="#60a5fa" s={0.66} seed={2} />
  </Focus>
  <Pop at={at("nose")}><Txt x={540} y={300} size={96} bg="#3b82f6" rotate={-3}>On her nose!</Txt></Pop>
</>; };

// 10  "Then another, and another, all over her back!"
const S10 = () => { const { at, frame } = useLine(); const p = ease(frame, 0, Math.max(30, at("back"))); return <>
  <Focus x={DEER9} y={G - 300} to={1.25} ty={1000}>
    <Glade glow={1} />
    <SitDeer mood="excited" look={[0, -0.3]} />
    <Bfly x={SPOTS9[0][0]} y={SPOTS9[0][1]} c="#60a5fa" s={0.66} rest />
    {SPOTS9.slice(1).map((sp, i) => <Flier key={i} from={[sp[0] + (i % 2 ? 600 : -600), sp[1] - 500 - i * 30]} to={sp} p={clamp01(p * 1.3 - i * 0.08)} c={COLS[i + 1]} s={0.66} seed={i} />)}
  </Focus>
  <Pop at={at("another")}><Txt x={540} y={300} size={90} bg="#db2777" rotate={-3}>Another!</Txt></Pop>
  <Pop at={at("back")}><Txt x={540} y={440} size={96} color="#7c3aed" stroke rotate={3}>So many!</Txt></Pop>
</>; };

// 11  Little Deer: "Shh! Soft steps, slow breaths, stay very still."
const S11 = () => { const { at } = useLine(); return <>
  <Glade glow={1} />
  <SitDeer mood="happy" look={[-0.8, -0.3]} />
  <Resting spots={SPOTS9} s={0.66} colors={COLS} />
  <Pop at={at("shh")}><Txt x={300} y={300} size={110} color="#0ea5e9" stroke rotate={-4}>Shh!</Txt></Pop>
  <Pop at={at("soft")}><Txt x={540} y={450} size={74} bg="#16a34a" rotate={-2}>Soft steps</Txt></Pop>
  <Pop at={at("slow")}><Txt x={540} y={570} size={74} bg="#0ea5e9" rotate={2}>Slow breaths</Txt></Pop>
  <Pop at={at("still")}><Txt x={540} y={690} size={74} bg="#7c3aed" rotate={-2}>Stay very still</Txt></Pop>
</>; };

// 12  "Her friends tiptoed close. The butterflies stayed!"
const S12 = () => { const { at, frame } = useLine(); const p = ease(frame, at("tiptoed"), Math.max(20, at("butterflies") - at("tiptoed"))); const BOBO_PAW = vp(330, G, 0.62, "right", 150, 226, 1); return <>
  <Glade glow={1} log={false} />
  <SitDeer mood="happy" look={[-1, 0]} />
  <Resting spots={SPOTS9} s={0.66} colors={COLS} />
  {p < 1
    ? <div style={{ ...FULL, transform: `translateX(${-200 + p * 200}px)` }}>
        <Bobo x={330} y={G - Math.abs(Math.sin(frame / 10)) * 20} size={0.62} mood="thinking" pose="think" look={[1, 0.3]} />
        <Rocky x={160} y={G - Math.abs(Math.sin(frame / 10 + 1)) * 20} size={0.58} mood="thinking" look={[1, 0.3]} />
      </div>
    : <><Sit x={330} y={G}><Bobo x={330} size={0.62} mood="excited" look={[0.6, 0.6]} /></Sit><Sit x={160} y={G}><Rocky x={160} size={0.58} mood="excited" look={[1, 0]} /></Sit>
        <Flier from={[BOBO_PAW[0] - 200, BOBO_PAW[1] - 400]} to={[BOBO_PAW[0], BOBO_PAW[1] - 20]} p={ease(frame, at("stayed") - 30, 40)} c="#34d399" s={0.66} seed={1} /></>}
  <Pop at={at("tiptoed")}><Txt x={540} y={300} size={90} bg="#16a34a" rotate={-3}>Tiptoe...</Txt></Pop>
  <Pop at={at("stayed")}><Txt x={540} y={450} size={96} color="#db2777" stroke rotate={3}>They stayed!</Txt></Pop>
</>; };

// 13  Bobo: "You're the best at being gentle, Little Deer!"
const S13 = () => { const { at } = useLine(); return <>
  <Glade glow={1} log={false} />
  <SitDeer mood="excited" look={[-1, -0.2]} />
  <Resting spots={SPOTS9} s={0.66} colors={COLS} />
  <Bobo x={260} size={0.76} mood="excited" pose="point" look={[1, -0.2]} />
  <Pop at={at("best")}><Txt x={540} y={320} size={84} bg="#2563eb" rotate={-3}>The best at</Txt></Pop>
  <Pop at={at("gentle")}><Txt x={540} y={460} size={120} color="#db2777" stroke rotate={3}>gentle!</Txt></Pop>
  <Hearts x={DEER9} y={760} at={at("gentle")} count={4} />
</>; };

// 14  "Everyone has their own special something. Yours is just right!"  (the lesson)
const S14 = () => { const { at } = useLine(); return <>
  <Glade glow={0.6} />
  <Deer x={680} size={0.86} mood="excited" pose="cheer" look={[-0.3, -0.3]} face="left" jump={at("right")} />
  <Bobo x={260} size={0.72} mood="excited" pose="cheer" look={[1, -0.3]} jump={at("right") + 8} />
  <Resting spots={[[100, 44], [166, 76], [34, 76], [52, 176], [148, 178], [100, 214]].map(([vx, vy]) => vp(680, G, 0.86, "left", vx, vy) as P)} s={0.66} colors={COLS} />
  <Butterflies cx={300} cy={760} n={3} spread={160} />
  <Txt x={540} y={300} size={70} bg="#db2777" rotate={-2} maxWidth={900} at={at("everyone")}>Everyone has their own special something.</Txt>
  <Pop at={at("yours")}><Txt x={540} y={500} size={104} color="#7c3aed" stroke rotate={2} maxWidth={940}>Yours is just right!</Txt></Pop>
  <Sparkles x={540} y={500} at={at("right")} spread={360} count={10} />
</>; };

// 15  Bobo asks the little explorers, back on the opening picture (loops into "I wish...").
const S15 = () => { const { at, frame } = useLine(); return (
  <Opening mood="happy">
    <Bobo x={830} size={0.6} mood="excited" pose={frame >= at("your") ? "point" : "wave"} look={[-0.2, 0.3]} face="left" />
    <Pop at={at("your")}><Txt x={540} y={300} size={110} bg="#7c3aed" rotate={-3}>And YOU?</Txt></Pop>
    <Pop at={at("special")}><Txt x={540} y={440} size={66} color="#db2777" stroke rotate={2}>Your special something?</Txt></Pop>
  </Opening>
); };

/* ---------- Short cover art (no text): close-up of Little Deer, a blue butterfly on her nose ---------- */
const CoverArt: React.FC = () => {
  const x = 540, y = 1380, size = 1.45;
  const nose = vp(x, y, size, "left", 100, 124);
  return <>
    <Glade glow={1} log={false} purple={false} />
    <Bloom heads={[[120, 1120], [190, 1060], [260, 1130], [860, 1120], [930, 1070], [990, 1140]]} color="#f472b6" ground={1390} r={30} />
    <Character id="deer" x={x} y={y} size={size} mood="surprised" look={[0, -0.9]} face="left" />
    <Bfly x={nose[0]} y={nose[1] - 22} c="#60a5fa" s={1.15} rest />
    <Bfly x={220} y={760} c="#facc15" s={0.9} seed={2} />
    <Bfly x={880} y={700} c="#fb923c" s={0.8} seed={4} />
  </>;
};

export default episode({
  id: "e20",
  timing,
  world: "story",
  accent: "#f472b6",
  flags: { progress: true, chapters: true },
  chapters: [{ from: 0, title: "A little wish" }, { from: 2, title: "Try, try, try" }, { from: 7, title: "Butterflies!" }, { from: 14, title: "Just right" }],
  thumb: { art: CoverArt, title: "Shh... don't move!", sub: "A butterfly secret", color: "#facc15" },
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15],
});
