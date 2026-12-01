// e02: Fizz and the Kite Joke  (honesty, "boy who cried wolf" retold)
import React from "react";
import { interpolate } from "remotion";
import timing from "../timing/e02.json";
import {
  episode, useLine, Sky, Hills, Tree, House, Flowers, Character, Icon, Txt, Bubble, Glyph, Sparkles, Hearts, Waves, Arrow, Traveler,
  Move, Shake, Show, GROUND,
} from "../kit";
import type { Time } from "../kit";

const KITE: [number, number] = [820, 780]; // where the kite sits in the big tree

// The yard by Fizz's house, with the big tree on the right.
const Yard: React.FC<{ time?: Time; kiteInTree?: boolean }> = ({ time = "day", kiteInTree }) => (
  <>
    <Sky time={time} />
    <Hills time={time} />
    <House x={170} scale={0.62} color="#fed7aa" roof="#ea580c" />
    <Tree x={860} scale={1.35} />
    <Flowers seed={4} count={7} />
    {kiteInTree && <Icon name="kite" x={KITE[0]} y={KITE[1]} size={230} color="#14b8a6" rotate={-24} />}
  </>
);

// 0  HOOK: Fizz shouting at the tree, on screen from t=0.05.
const Opening: React.FC<{ at: number; mood?: "worried" | "happy" }> = ({ at, mood = "worried" }) => (
  <>
    <Yard />
    {/* the "stuck" kite is really hiding behind Fizz: a little clue for sharp-eyed kids */}
    <Icon name="kite" x={250} y={1010} size={150} color="#14b8a6" rotate={-25} at={at} />
    <Character id="fizz" x={420} y={GROUND} size={0.95} mood={mood} pose="point" look={[1, -0.6]} at={at} />
  </>
);
const S0 = () => { const { sec } = useLine(); return <><Opening at={sec(0.05)} /><Waves x={480} y={720} at={sec(0.1)} color="#f97316" size={260} /></>; };

// 1  Pip and Bobo come running.
const S1 = () => {
  const { at } = useLine();
  return (
    <>
      <Yard />
      <Character id="fizz" x={850} y={GROUND} size={0.8} mood="worried" pose="point" face="left" look={[-1, -0.6]} />
      <Move at={0} dur={at("fast", 1, "e")} by={[480, 0]}>
        <Character id="pip" x={-290} y={GROUND} size={0.72} mood="worried" walk />
        <Character id="bobo" x={30} y={GROUND} size={0.85} mood="worried" walk />
      </Move>
    </>
  );
};

// 2  "Ha ha! Just kidding!" Fizz pulls the kite from behind his back.
const S2 = () => {
  const { at, frame } = useLine();
  const reveal = frame >= at("kite");
  return (
    <>
      <Yard />
      <Character id="pip" x={190} y={GROUND} size={0.72} mood={reveal ? "surprised" : "worried"} look={[1, -0.2]} />
      <Character id="bobo" x={500} y={GROUND} size={0.85} mood={reveal ? "surprised" : "worried"} look={[1, 0]} />
      <Character id="fizz" x={840} y={GROUND} size={0.82} mood="excited" pose={reveal ? "cheer" : "idle"} holding={reveal ? "kite" : undefined} face="left" jump={at("kidding")} />
      <Txt x={800} y={420} size={90} color="#ea580c" stroke rotate={8} at={at("ha")}>HA HA!</Txt>
    </>
  );
};

// 3  Pip frowns: not funny.
const S3 = () => {
  const { at } = useLine();
  return (
    <>
      <Yard />
      <Character id="bobo" x={760} y={GROUND} size={1.0} mood="sad" face="left" look={[-1, 0.3]} />
      <Character id="pip" x={400} y={GROUND + 60} size={1.15} mood="angry" pose="idle" look={[0, 0.2]} />
      <Txt x={400} y={330} size={84} bg="red" at={at("funny")}>Not funny!</Txt>
    </>
  );
};

// 4  The next day, Fizz shouts again.
const S4 = () => {
  const { at, sec } = useLine();
  return (
    <>
      <Yard />
      <Txt x={540} y={300} size={70} bg="purple" at={sec(0.05)}>The next day...</Txt>
      <Character id="fizz" x={540} y={GROUND} size={1.0} mood="worried" pose="cover" look={[0, -0.4]} />
      <Waves x={540} y={700} at={at("shouted")} color="#f97316" size={420} />
    </>
  );
};

// 5  "My kite is REALLY stuck this time!" (it isn't: he's hiding it)
const S5 = () => {
  const { at } = useLine();
  return (
    <>
      <Yard />
      <Character id="fizz" x={480} y={GROUND} size={1.0} mood="worried" pose="point" look={[1, -0.6]} />
      <Icon name="kite" x={260} y={1110} size={120} color="#14b8a6" rotate={-30} at={at("really")} />
      <Txt x={250} y={960} size={52} bg="ink" at={at("really")}>psst... here!</Txt>
    </>
  );
};

// 6  Bobo drops his honey and runs... and Fizz laughs again.
const S6 = () => {
  const { at, frame } = useLine();
  const laugh = frame >= at("laughed");
  return (
    <>
      <Yard />
      <Move at={at("dropped")} dur={16} by={[0, 230]} rotate={60}><Icon name="honey" x={330} y={900} size={130} color="#f59e0b" /></Move>
      <Move at={at("ran")} dur={30} by={[220, 0]}><Character id="bobo" x={300} y={GROUND} size={1.0} mood={laugh ? "sad" : "worried"} walk={!laugh} /></Move>
      <Character id="fizz" x={800} y={GROUND} size={0.9} mood={laugh ? "excited" : "worried"} pose={laugh ? "cheer" : "point"} holding={laugh ? "kite" : undefined} face="left" jump={at("laughed")} />
      <Show at={at("laughed")}><Txt x={800} y={430} size={80} color="#ea580c" stroke>HA HA!</Txt></Show>
    </>
  );
};

// 7  A windy afternoon. Whoosh!
const S7 = () => {
  const { at, sec } = useLine();
  return (
    <>
      <Yard time="sunset" />
      {[520, 640, 760].map((y, k) => <Arrow key={y} from={[60, y]} to={[1020, y - 40]} at={at("windy") + k * 6} dur={20} color="#ffffff" width={10} bend={-50} dashed flow head={false} />)}
      <Shake at={at("whoosh")} dur={30} amount={10}>
        <Character id="fizz" x={420} y={GROUND} size={0.95} mood="surprised" pose="hold" holding="kite" look={[1, -0.4]} />
      </Shake>
      <Txt x={600} y={420} size={110} color="#0ea5e9" stroke rotate={-6} at={at("whoosh")}>WHOOSH!</Txt>
      <Txt x={540} y={270} size={56} bg="ink" at={sec(0.1)}>one windy afternoon</Txt>
    </>
  );
};

// 8  The kite flies up, up... and gets stuck in the big tree.
const S8 = () => {
  const { at, frame } = useLine();
  const stuck = frame >= at("stuck");
  return (
    <>
      <Yard time="sunset" kiteInTree={stuck} />
      {!stuck && <Traveler path={[[520, 1000], [560, 640], [700, 460], [KITE[0], KITE[1]]]} at={at("flew")} dur={at("stuck") - at("flew")} size={170} color="#14b8a6" icon="kite" />}
      <Character id="fizz" x={380} y={GROUND} size={0.95} mood={stuck ? "sad" : "surprised"} pose={stuck ? "idle" : "open"} look={[1, -1]} />
      <Txt x={560} y={400} size={90} color="#0f766e" stroke at={at("up")} out={at("stuck")}>up, up...</Txt>
    </>
  );
};

// 9  "Help! Please! It's true this time!" (it really is)
const S9 = () => {
  const { at } = useLine();
  return (
    <>
      <Yard time="sunset" kiteInTree />
      <Character id="fizz" x={430} y={GROUND} size={1.0} mood="worried" pose="cover" look={[0.4, -0.5]} />
      <Waves x={430} y={700} at={0} color="#f97316" size={380} />
      <Txt x={460} y={330} size={76} bg="green" at={at("true")}>It's TRUE!</Txt>
    </>
  );
};

// 10  Nobody came: Pip and Bobo think it's another joke.
const S10 = () => {
  const { at } = useLine();
  return (
    <>
      <Sky time="sunset" />
      <Hills time="sunset" />
      <House x={330} scale={0.95} color="#bfdbfe" roof="#8b5cf6" light />
      <Character id="pip" x={170} y={GROUND + 40} size={0.68} mood="neutral" pose="shrug" />
      <Character id="bobo" x={560} y={GROUND + 40} size={0.8} mood="neutral" pose="shrug" face="left" />
      <Bubble x={360} y={420} thought tail="down-left" size={60} at={at("joke")}>another joke?</Bubble>
      <Character id="fizz" x={900} y={GROUND - 60} size={0.5} mood="sad" pose="cover" />
      <Txt x={720} y={980} size={46} color="#7c2d12" at={at("nobody")}>help...</Txt>
    </>
  );
};

// 11  Fizz walks to his friends, feeling very small.
const S11 = () => {
  const { at, dur, frame } = useLine();
  const shrink = interpolate(frame, [0, dur], [0.85, 0.65], { extrapolateRight: "clamp" });
  return (
    <>
      <Sky time="sunset" />
      <Hills time="sunset" />
      <House x={200} scale={0.8} color="#bfdbfe" roof="#8b5cf6" light />
      <Character id="pip" x={180} y={GROUND + 50} size={0.7} mood="neutral" face="right" look={[1, 0]} />
      <Move at={0} dur={dur} by={[-360, 0]}><Character id="fizz" x={900} y={GROUND} size={shrink} mood="sad" face="left" walk look={[-1, 0.6]} /></Move>
      <Txt x={540} y={360} size={70} color="#7c2d12" at={at("small")}>feeling very small</Txt>
    </>
  );
};

// 12  "I'm sorry I tricked you. I'll only tell the truth."
const S12 = () => {
  const { at, frame } = useLine();
  const forgiven = frame >= at("truth");
  return (
    <>
      <Sky time="sunset" />
      <Hills time="sunset" />
      <Character id="pip" x={190} y={GROUND} size={0.72} mood={forgiven ? "happy" : "neutral"} look={[1, 0]} />
      <Character id="bobo" x={500} y={GROUND} size={0.85} mood={forgiven ? "happy" : "neutral"} look={[1, 0]} />
      <Character id="fizz" x={850} y={GROUND} size={0.8} mood="worried" pose="open" face="left" look={[-1, 0.2]} />
      <Hearts x={500} y={760} at={at("truth")} count={4} />
    </>
  );
};

// 13  Bobo stands on his tiptoes and pulls the kite down.
const S13 = () => {
  const { at, frame } = useLine();
  const got = frame >= at("down");
  return (
    <>
      <Yard time="sunset" kiteInTree={!got} />
      <Move at={at("tiptoes")} dur={12} by={[0, -40]}>
        <Character id="bobo" x={740} y={GROUND} size={1.05} mood="happy" pose="cheer" holding={got ? "kite" : undefined} look={[0.4, -1]} />
      </Move>
      <Character id="fizz" x={300} y={GROUND} size={0.85} mood={got ? "excited" : "surprised"} pose={got ? "cheer" : "idle"} look={[1, -0.5]} jump={at("down")} />
      <Sparkles x={760} y={640} at={at("down")} spread={220} />
    </>
  );
};

// 14  The lesson.
const S14 = () => {
  const { at } = useLine();
  return (
    <>
      <Yard time="sunset" />
      <Character id="pip" x={190} y={GROUND} size={0.7} mood="happy" look={[0, 0.2]} />
      <Character id="fizz" x={520} y={GROUND} size={0.8} mood="happy" pose="hold" holding="kite" look={[0, 0.2]} />
      <Character id="bobo" x={860} y={GROUND} size={0.82} mood="happy" face="left" look={[0, 0.2]} />
      <Txt x={540} y={280} size={76} bg="green" at={at("truth")}>Tell the truth</Txt>
      <Txt x={540} y={470} size={100} color="#16a34a" stroke at={at("believe")}>{"FRIENDS\nBELIEVE YOU!"}</Txt>
      <Sparkles x={540} y={700} at={at("believe")} spread={320} />
    </>
  );
};

// 15  The question, back on the opening picture (loops into "Help! Help!").
const S15 = () => {
  const { at, sec } = useLine();
  return (
    <>
      <Opening at={sec(0.05)} mood="happy" />
      <Icon name="question" x={560} y={430} size={150} color="yellow" at={at("believe")} rotate={-10} />
    </>
  );
};

export default episode({
  id: "e02",
  timing,
  world: "story",
  accent: "#fb923c",
  flags: { progress: true, chapters: true },
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15],
  chapters: [{ from: 0, title: "The joke" }, { from: 7, title: "Uh-oh!" }, { from: 12, title: "The lesson" }],
});
