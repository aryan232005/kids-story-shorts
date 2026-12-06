// e07: Fizz and the Swing Turns  (taking turns: Fizz hogs the brand-new rope swing, "one more swing" becomes twenty,
// his friends drift off to play tag, swinging alone isn't fun, so he slows down, climbs off and gives Mimi a turn).
// Place: the meadow under a big oak with a rope swing (by day). Hook: Surprise. Style: storybook bright. Bonus episode.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import timing from "../timing/e07.json";
import {
  episode, useLine, Sky, Hills, Bush, Flowers, Rock, Character, Txt, Counter, Sparkles, Hearts,
  Move, Shake, Show, GROUND,
} from "../kit";
import type { Mood, Pose } from "../kit";

// The swing hangs from the oak's long branch. Pivot = where the ropes are tied.
const PX = 365, PY = 455, SEAT_Y = 1075, ROPE = 115; // ROPE = half distance between the two ropes

/** The meadow: sky, hills, flowers, a bush on the right. */
const Meadow: React.FC = () => (
  <>
    <Sky time="day" clouds={3} />
    <Hills time="day" />
    <Bush x={985} scale={0.9} berries="#ef4444" />
    <Flowers seed={7} count={8} />
  </>
);

/** The big oak with one long branch reaching right (the swing hangs from it). */
const Oak: React.FC = () => {
  const f = useCurrentFrame(); const sway = Math.sin(f / 40) * 1.2;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <path d={`M60 ${GROUND} Q90 700 100 330 H220 Q220 700 250 ${GROUND} Z`} fill="#92400e" stroke="#713f12" strokeWidth={6} />
      <path d="M130 620 Q140 800 120 1100 M190 520 Q200 780 215 1150" fill="none" stroke="#78350f" strokeWidth={6} opacity={0.5} />
      <path d={`M190 480 Q420 ${430 + sway} 640 ${420 + sway * 2} Q660 ${430 + sway * 2} 640 ${448 + sway * 2} Q420 ${468 + sway} 200 ${530}`} fill="#92400e" stroke="#713f12" strokeWidth={6} strokeLinejoin="round" />
      <g transform={`rotate(${sway * 0.4} 160 600)`}>
        <circle cx={150} cy={250} r={190} fill="#22c55e" />
        <circle cx={40} cy={360} r={120} fill="#16a34a" />
        <circle cx={290} cy={330} r={130} fill="#16a34a" />
        <circle cx={120} cy={170} r={80} fill="#4ade80" opacity={0.6} />
      </g>
      <circle cx={560} cy={395} r={70} fill="#22c55e" /><circle cx={640} cy={410} r={50} fill="#16a34a" /><circle cx={480} cy={410} r={46} fill="#16a34a" />
      <rect x={PX - ROPE - 14} y={PY - 14} width={28} height={22} rx={8} fill="#a16207" /><rect x={PX + ROPE - 14} y={PY - 14} width={28} height={22} rx={8} fill="#a16207" />
    </svg>
  );
};

/** Swing angle (degrees): amp(f) * sin. amp can change over time (slowing down). */
const swingAngle = (f: number, amp: number, period = 96) => amp * Math.sin((f / period) * Math.PI * 2);

/** Rope swing, optionally with a rider "sitting" on it (seat drawn in front of their lap, feet dangling). */
const Swing: React.FC<{ angle: number; rider?: string; mood?: Mood; pose?: Pose; look?: [number, number]; riderSize?: number; jump?: number }> =
  ({ angle, rider, mood = "excited", pose = "hold", look = [0.5, 0], riderSize = 0.78, jump }) => (
    <AbsoluteFill style={{ transform: `rotate(${angle}deg)`, transformOrigin: `${PX}px ${PY}px` }}>
      {rider && <Character id={rider} x={PX} y={SEAT_Y + 48 * riderSize} size={riderSize} mood={mood} pose={pose} look={look} jump={jump} face="right" />}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        {[-1, 1].map((s) => <line key={s} x1={PX + s * ROPE} y1={PY} x2={PX + s * ROPE} y2={SEAT_Y} stroke="#a16207" strokeWidth={10} strokeLinecap="round" />)}
        {[-1, 1].map((s) => <line key={`k${s}`} x1={PX + s * ROPE} y1={PY} x2={PX + s * ROPE} y2={SEAT_Y} stroke="#fde68a" strokeWidth={3} strokeDasharray="10 14" />)}
        <rect x={PX - ROPE - 30} y={SEAT_Y - 14} width={ROPE * 2 + 60} height={30} rx={10} fill="#dc2626" stroke="#7f1d1d" strokeWidth={5} />
        <rect x={PX - ROPE - 20} y={SEAT_Y - 10} width={ROPE * 2 + 40} height={8} rx={4} fill="#f87171" />
      </svg>
    </AbsoluteFill>
  );

/** A character running between x positions along [frame, x] keys, facing the way they go. */
const Runner: React.FC<{ id: string; keys: [number, number][]; size?: number; mood?: Mood; pose?: Pose }> = ({ id, keys, size = 0.8, mood = "excited", pose }) => {
  const f = useCurrentFrame();
  const xAt = (t: number) => interpolate(t, keys.map((k) => k[0]), keys.map((k) => k[1]), { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const v = xAt(f + 1) - xAt(f - 1);
  return <Character id={id} x={xAt(f)} y={GROUND} size={size} mood={mood} pose={pose} walk={Math.abs(v) > 0.3} face={v < -0.3 ? "left" : "right"} look={[v < -0.3 ? -1 : 1, 0]} />;
};

// The opening picture: the brand-new empty swing swaying under the oak. Reused for the last line (loop).
const Opening: React.FC<{ amp?: number }> = ({ amp = 10 }) => {
  const f = useCurrentFrame();
  return (
    <>
      <Meadow />
      <Oak />
      <Swing angle={swingAngle(f, amp, 110)} />
    </>
  );
};

// 0  HOOK (Surprise): "Whee! A brand-new swing hung from the big oak tree!"
const S0 = () => {
  const { at, sec } = useLine();
  return (
    <>
      <Opening amp={12} />
      <Show at={sec(0.05)}><Shake at={sec(0.05)} dur={24} amount={10}><Txt x={760} y={300} size={140} color="#db2777" stroke rotate={8}>WHEE!</Txt></Shake></Show>
      <Txt x={760} y={720} size={96} bg="#dc2626" rotate={-6} at={at("swing")}>New swing!</Txt>
      <Sparkles x={PX} y={SEAT_Y - 60} at={at("swing")} spread={220} />
      <Txt x={790} y={930} size={72} bg="#92400e" at={at("oak")}>big oak</Txt>
    </>
  );
};

// 1  "Fizz got there first. He swung back and forth, back and forth."
const S1 = () => {
  const { at, sec, frame } = useLine();
  const words = [at("back", 1), at("forth", 1), at("back", 2), at("forth", 2)];
  return (
    <>
      <Meadow />
      <Oak />
      <Swing angle={swingAngle(frame, frame < at("swung") ? 6 : 14, 90)} rider="fizz" mood="excited" pose="hold" look={[0.6, -0.2]} />
      <Txt x={790} y={330} size={92} bg="#f97316" at={sec(0.05)} >First!</Txt>
      {words.map((w, k) => <Txt key={k} x={k % 2 ? 840 : 680} y={560 + k * 110} size={76} color={k % 2 ? "#0284c7" : "#f97316"} stroke rotate={k % 2 ? 6 : -6} at={w}>{k % 2 ? "forth!" : "back..."}</Txt>)}
    </>
  );
};

// 2  "Mimi and Bobo came to wait for a turn."
const S2 = () => {
  const { at, frame } = useLine();
  return (
    <>
      <Meadow />
      <Oak />
      <Swing angle={swingAngle(frame, 12, 90)} rider="fizz" mood="excited" look={[0.6, -0.2]} />
      <Move at={at("mimi") - 6} dur={40} by={[-400, 0]}><Character id="mimi" x={1140} y={GROUND} size={0.8} mood="happy" face="left" walk={frame < at("mimi") + 34} look={[-1, -0.3]} /></Move>
      <Move at={at("bobo") - 6} dur={44} by={[-280, 0]}><Character id="bobo" x={1220} y={GROUND} size={0.95} mood="happy" face="left" walk={frame < at("bobo") + 38} look={[-1, -0.3]} /></Move>
      <Txt x={790} y={330} size={92} bg="#7c3aed" at={at("wait")}>Wait...</Txt>
    </>
  );
};

// 3  Mimi: "Can I have a turn, Fizz?"
const S3 = () => {
  const { at, frame } = useLine();
  return (
    <>
      <Meadow />
      <Oak />
      <Swing angle={swingAngle(frame, 12, 90)} rider="fizz" mood="happy" look={[1, 0.2]} />
      <Character id="bobo" x={925} y={GROUND} size={0.82} mood="happy" face="left" look={[-1, -0.3]} />
      <Character id="mimi" x={735} y={GROUND} size={0.8} mood="happy" pose="open" face="left" look={[-1, -0.6]} />
      <Txt x={760} y={360} size={92} bg="#f59e0b" at={at("turn")}>My turn?</Txt>
    </>
  );
};

// 4  Fizz: "Not yet! Just one more swing!"
const S4 = () => {
  const { at, frame } = useLine();
  return (
    <>
      <Meadow />
      <Oak />
      <Swing angle={swingAngle(frame, 12, 84)} rider="fizz" mood="excited" pose="hold" look={[0.6, -0.3]} />
      <Character id="bobo" x={925} y={GROUND} size={0.82} mood="neutral" face="left" look={[-1, -0.3]} />
      <Character id="mimi" x={735} y={GROUND} size={0.8} mood={frame >= at("not") + 10 ? "sad" : "happy"} face="left" look={[-1, -0.6]} />
      <Txt x={760} y={330} size={100} bg="#f97316" at={at("not")}>Not yet!</Txt>
      <Txt x={760} y={500} size={84} color="#ea580c" stroke at={at("one")}>1 more!</Txt>
    </>
  );
};

// 5  "One more swing became ten more swings. Then twenty!"
const S5 = () => {
  const { at, sec, frame } = useLine();
  const ten = at("ten"), tw = at("twenty");
  return (
    <>
      <Meadow />
      <Oak />
      <Swing angle={swingAngle(frame, 12, 70)} rider="fizz" mood="excited" pose="hold" look={[0.6, -0.3]} />
      <Character id="mimi" x={740} y={GROUND} size={0.78} mood="worried" face="left" look={[-1, -0.6]} />
      <Character id="bobo" x={925} y={GROUND} size={0.82} mood="worried" face="left" look={[-1, -0.3]} />
      {frame < tw
        ? <Counter x={760} y={420} from={1} to={10} at={sec(0.1)} dur={Math.max(10, ten - sec(0.1))} size={200} color="#f97316" />
        : <Shake at={tw} dur={18} amount={10}><Counter x={760} y={420} from={10} to={20} at={tw} dur={24} size={220} color="#dc2626" /></Shake>}
      <Txt x={760} y={590} size={72} bg="#f97316" at={sec(0.1)}>swings!</Txt>
    </>
  );
};

// 6  "Mimi sat down on a rock. Bobo started to yawn."
const S6 = () => {
  const { at, frame } = useLine();
  const sat = frame >= at("sat");
  return (
    <>
      <Meadow />
      <Oak />
      <Swing angle={swingAngle(frame, 12, 84)} rider="fizz" mood="happy" look={[0.6, -0.3]} />
      <Rock x={720} scale={1.2} />
      <Character id="mimi" x={720} y={sat ? GROUND - 70 : GROUND} size={0.75} mood="sad" face="left" look={[-0.6, 0.4]} />
      <Character id="bobo" x={925} y={GROUND} size={0.82} mood={frame >= at("yawn") ? "sleepy" : "neutral"} face="left" pose={frame >= at("yawn") ? "think" : "idle"} look={[-1, 0]} />
      <Show at={at("yawn")}><Shake at={at("yawn")} dur={20} amount={6}><Txt x={820} y={420} size={110} color="#7c3aed" stroke rotate={-6}>YAWN!</Txt></Shake></Show>
    </>
  );
};

// 7  "Soon, Fizz looked around. He was swinging all alone."
const S7 = () => {
  const { at, frame, dur } = useLine();
  const looked = at("looked"), alone = at("alone");
  const amp = interpolate(frame, [0, dur], [14, 8], { extrapolateRight: "clamp" });
  const lookX = frame < looked ? 0.6 : Math.sin((frame - looked) / 12) > 0 ? 1 : -1;
  return (
    <>
      <Meadow />
      <Oak />
      <Swing angle={swingAngle(frame, amp, 96)} rider="fizz" mood={frame >= alone ? "sad" : frame >= looked ? "surprised" : "happy"} look={[lookX, 0]} />
      <Txt x={780} y={330} size={84} bg="#0ea5e9" at={looked}>Where did...?</Txt>
      <Txt x={760} y={560} size={96} color="#475569" stroke at={alone}>All alone...</Txt>
    </>
  );
};

// 8  "Mimi and Bobo were playing tag together."  (across the meadow, having fun)
const S8 = () => {
  const { at, dur } = useLine();
  const t = at("tag");
  return (
    <>
      <Meadow />
      <Runner id="mimi" size={0.78} keys={[[0, 560], [t, 680], [t + 50, 860], [dur, 780]]} />
      <Runner id="bobo" size={0.92} keys={[[0, 140], [t, 230], [t + 60, 450], [dur, 400]]} />
      <Show at={t}><Shake at={t} dur={18} amount={10}><Txt x={540} y={330} size={130} color="#16a34a" stroke rotate={-6}>TAG!</Txt></Shake></Show>
      <Txt x={540} y={500} size={80} bg="#16a34a" at={at("together")}>You're it!</Txt>
      <Sparkles x={540} y={800} at={at("together")} spread={300} />
    </>
  );
};

// 9  Fizz: "Swinging by myself isn't fun at all."
const S9 = () => {
  const { at, frame } = useLine();
  return (
    <>
      <Meadow />
      <Oak />
      <Swing angle={swingAngle(frame, 5, 120)} rider="fizz" mood="sad" pose="idle" look={[0.4, 0.6]} />
      <Txt x={780} y={360} size={92} bg="#64748b" at={at("fun")}>Not fun...</Txt>
      <Txt x={780} y={560} size={76} color="#475569" stroke at={at("myself")}>by myself</Txt>
    </>
  );
};

// 10  "So Fizz slowed down, climbed off, and ran over."  (slow, stop, THEN climb off: safe swinging)
const S10 = () => {
  const { at, frame } = useLine();
  const slow = at("slowed"), off = at("climbed"), ran = at("ran");
  const amp = interpolate(frame, [0, slow, off - 4], [10, 10, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <Meadow />
      <Oak />
      <Swing angle={frame < off ? swingAngle(frame, amp, 96) : 0} rider={frame < off ? "fizz" : undefined} mood="thinking" look={[0.6, 0.3]} />
      {frame >= off && <Runner id="fizz" size={0.8} mood="excited" keys={[[off, PX], [ran, PX + 40], [ran + 45, 860]]} />}
      <Txt x={790} y={330} size={84} bg="#0ea5e9" at={slow} out={off}>Slow... stop.</Txt>
      <Txt x={790} y={330} size={84} bg="#16a34a" at={off}>Climb off!</Txt>
    </>
  );
};

// 11  Fizz: "Mimi, your turn! I'll push gently!"
const S11 = () => {
  const { at, frame } = useLine();
  return (
    <>
      <Meadow />
      <Oak />
      <Swing angle={0} />
      <Character id="fizz" x={840} y={GROUND} size={0.85} mood="happy" pose="open" face="left" look={[-1, 0.1]} />
      <Character id="mimi" x={540} y={GROUND} size={0.78} mood={frame >= at("turn") ? "excited" : "surprised"} pose={frame >= at("turn") ? "cheer" : "idle"} look={[0.8, -0.2]} jump={at("turn")} />
      <Txt x={700} y={330} size={100} bg="#16a34a" at={at("your")}>Your turn!</Txt>
      <Hearts x={700} y={800} at={at("push")} count={4} />
    </>
  );
};

// 12  "Whee! Mimi swung and giggled. Then Bobo, then Fizz again!"  (everyone gets a go)
const S12 = () => {
  const { at, sec, frame } = useLine();
  const b = at("bobo"), z = at("fizz");
  const rider = frame >= z ? "fizz" : frame >= b ? "bobo" : "mimi";
  const standers = ["mimi", "bobo", "fizz"].filter((id) => id !== rider);
  return (
    <>
      <Meadow />
      <Oak />
      <Swing angle={swingAngle(frame, 12, 90)} rider={rider} riderSize={rider === "bobo" ? 0.82 : 0.76} mood="excited" look={[0.6, -0.2]} />
      {standers.map((id, k) => <Character key={id} id={id} x={k ? 930 : 720} y={GROUND} size={id === "bobo" ? 0.82 : 0.78} mood="excited" pose="cheer" face="left" look={[-1, -0.4]} />)}
      <Show at={sec(0.05)}><Shake at={sec(0.05)} dur={20} amount={8}><Txt x={790} y={300} size={120} color="#db2777" stroke rotate={6}>WHEE!</Txt></Shake></Show>
      <Txt x={790} y={460} size={80} bg="#f59e0b" at={at("giggled")} out={b}>Hee hee!</Txt>
      <Txt x={790} y={460} size={80} bg="#c08457" at={b} out={z}>Bobo's turn!</Txt>
      <Txt x={790} y={460} size={80} bg="#f97316" at={z}>Fizz's turn!</Txt>
      <Sparkles x={PX} y={SEAT_Y - 120} at={b} spread={200} />
    </>
  );
};

// 13  The lesson: "When we take turns, everybody gets to play!"
const S13 = () => {
  const { at, frame } = useLine();
  return (
    <>
      <Meadow />
      <Oak />
      <Swing angle={swingAngle(frame, 10, 110)} rider="mimi" riderSize={0.72} mood="happy" look={[0.8, 0]} />
      <Character id="fizz" x={735} y={GROUND} size={0.8} mood="happy" pose="cheer" face="left" look={[-1, -0.2]} jump={at("everybody")} />
      <Character id="bobo" x={925} y={GROUND} size={0.82} mood="happy" pose="cheer" face="left" look={[-1, -0.2]} jump={at("everybody") + 6} />
      <Txt x={760} y={330} size={96} bg="#db2777" at={at("take")}>Take turns</Txt>
      <Txt x={720} y={500} size={96} color="#db2777" stroke at={at("everybody")}>ALL PLAY!</Txt>
      <Hearts x={600} y={820} at={at("play")} count={5} />
    </>
  );
};

// 14  Question to the viewer, back at the empty swing (loops into "Whee! A brand-new swing...").
const S14 = () => {
  const { at } = useLine();
  return (
    <>
      <Opening amp={12} />
      <Txt x={760} y={330} size={92} bg="#7c3aed" at={at("you")}>And YOU?</Txt>
      <Txt x={700} y={540} size={90} color="#7c3aed" stroke at={at("next")}>Who's next?</Txt>
    </>
  );
};

export default episode({
  id: "e07",
  timing,
  world: "story",
  accent: "#dc2626",
  flags: {},
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14],
});
