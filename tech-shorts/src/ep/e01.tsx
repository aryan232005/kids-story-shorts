// e01: Pip and the Last Strawberry  (REFERENCE STORY EPISODE: copy its patterns)
// One scene per script line. Characters talk automatically on their own lines ("Pip: ...").
// Every timing comes from at("word") so it stays synced to the voice.
import React from "react";
import timing from "../timing/e01.json";
import {
  episode, useLine, Backdrop, Character, Icon, Txt, Bubble, Glyph, Sparkles, Hearts, Bush, Tree,
  Move, Shake, Show, GROUND,
} from "../kit";

// The opening picture, reused in the last line so the loop is seamless.
const Opening: React.FC<{ at?: number; mood?: "surprised" | "excited" | "happy"; lookAtYou?: boolean }> = ({ at = 0, mood = "surprised", lookAtYou }) => (
  <>
    <Backdrop place="meadow" />
    <Character id="pip" x={380} y={GROUND} size={0.9} mood={mood} pose="point" look={lookAtYou ? [0, 0.3] : [1, 0.6]} at={at} />
    <Icon name="strawberry" x={760} y={GROUND - 90} size={230} color="#ef4444" at={at} />
    <Sparkles x={760} y={GROUND - 110} at={at} spread={170} />
  </>
);

// 0  HOOK: Pip and the strawberry are on screen from t=0.05.
const S0 = () => { const { sec } = useLine(); return <Opening at={sec(0.05)} />; };

// 1  "It's mine! All mine!" (Pip's own line, so Pip's mouth moves)
const S1 = () => {
  const { at } = useLine();
  return (
    <>
      <Backdrop place="meadow" />
      <Character id="pip" x={540} y={GROUND} size={1} mood="excited" pose="cheer" holding="strawberry" jump={at("all")} />
      <Sparkles x={540} y={820} at={at("mine")} spread={300} />
    </>
  );
};

// 2  A loud tummy rumble from off-screen.
const S2 = () => {
  const { at, frame } = useLine();
  return (
    <>
      <Backdrop place="meadow" />
      <Character id="pip" x={380} y={GROUND} size={0.9} mood={frame >= at("loud") ? "surprised" : "neutral"} pose="hold" holding="strawberry" look={[1, -0.2]} />
      <Show at={at("rumble")}>
        <Shake at={at("rumble")} dur={40} amount={10}><Txt x={680} y={600} size={88} color="#a16207" stroke rotate={-8} at={at("rumble")}>GRUMBLE!</Txt></Shake>
      </Show>
    </>
  );
};

// 3  Bobo walks in, hungry and a bit sad.
const S3 = () => {
  const { at } = useLine();
  return (
    <>
      <Backdrop place="meadow" />
      <Character id="pip" x={300} y={GROUND} size={0.82} mood="surprised" pose="hold" holding="strawberry" look={[1, -0.3]} />
      <Move at={at("bobo")} dur={40} by={[-380, 0]}>
        <Character id="bobo" x={1140} y={GROUND} size={1.05} mood="sad" face="left" walk />
      </Move>
      <Icon name="drop" x={860} y={700} size={70} color="sky" at={at("eaten")} />
    </>
  );
};

// 4  Bobo: "That strawberry looks so yummy." (Bobo talks; he dreams of it)
const S4 = () => {
  const { at } = useLine();
  return (
    <>
      <Backdrop place="meadow" />
      <Character id="pip" x={290} y={GROUND} size={0.82} mood="neutral" pose="hold" holding="strawberry" look={[1, -0.3]} />
      <Character id="bobo" x={760} y={GROUND} size={1.05} mood="happy" face="left" look={[-1, 0.4]} />
      <Bubble x={780} y={480} thought tail="down-left" at={at("strawberry")}><Glyph name="strawberry" size={120} color="#ef4444" /></Bubble>
    </>
  );
};

// 5  Pip: "If I share it, I'll only get half." (Pip thinks it over)
const S5 = () => {
  const { at } = useLine();
  return (
    <>
      <Backdrop place="meadow" />
      <Character id="pip" x={400} y={GROUND} size={1} mood="thinking" pose="think" holding="strawberry" look={[-0.5, -0.6]} />
      <Bubble x={720} y={520} thought tail="down-left" size={90} at={at("half")}>½ ?</Bubble>
    </>
  );
};

// 6  Pip looks at the strawberry... then at Bobo's sad face.
const S6 = () => {
  const { at, frame } = useLine();
  const atBobo = frame >= at("then");
  return (
    <>
      <Backdrop place="meadow" />
      <Character id="pip" x={300} y={GROUND} size={0.9} mood={atBobo ? "worried" : "neutral"} pose="hold" holding="strawberry" look={atBobo ? [1, -0.3] : [0.6, 1]} />
      <Character id="bobo" x={760} y={GROUND} size={1.05} mood="sad" face="left" look={[-1, 0.5]} />
    </>
  );
};

// 7  A big breath, and the strawberry breaks in two.
const S7 = () => {
  const { at } = useLine();
  return (
    <>
      <Backdrop place="meadow" />
      <Character id="pip" x={540} y={GROUND} size={1} mood="neutral" pose="open" look={[0, 0.6]} />
      <Move at={at("two")} dur={14} by={[-130, 0]} rotate={-20}><Icon name="strawberry" x={540} y={430} size={220} color="#ef4444" style={{ clipPath: "inset(0 50% 0 0)" }} /></Move>
      <Move at={at("two")} dur={14} by={[130, 0]} rotate={20}><Icon name="strawberry" x={540} y={430} size={220} color="#ef4444" style={{ clipPath: "inset(0 0 0 50%)" }} /></Move>
      <Sparkles x={540} y={430} at={at("two")} spread={220} />
      <Txt x={420} y={250} size={76} at={at("breath")} color="#0369a1">deep breath...</Txt>
    </>
  );
};

// 8  Pip: "Here, Bobo! Half for you!"
const S8 = () => {
  const { at, frame } = useLine();
  return (
    <>
      <Backdrop place="meadow" />
      <Character id="pip" x={300} y={GROUND} size={0.9} mood="happy" pose="point" holding="strawberry" look={[1, -0.3]} />
      <Character id="bobo" x={760} y={GROUND} size={1.05} mood={frame >= at("half") ? "surprised" : "neutral"} face="left" look={[-1, 0.3]} />
      <Move at={at("half")} dur={24} by={[380, -40]}><Icon name="strawberry" x={420} y={1000} size={110} color="#ef4444" at={at("half")} /></Move>
    </>
  );
};

// 9  Bobo beams.
const S9 = () => {
  const { at } = useLine();
  return (
    <>
      <Backdrop place="meadow" />
      <Character id="pip" x={300} y={GROUND} size={0.9} mood="happy" pose="hold" holding="strawberry" look={[1, -0.3]} />
      <Character id="bobo" x={760} y={GROUND} size={1.1} mood="excited" pose="hold" holding="strawberry" face="left" jump={at("smiled")} />
      <Hearts x={760} y={640} at={at("glowed")} />
      <Sparkles x={760} y={720} at={at("glowed")} spread={260} />
    </>
  );
};

// 10  Bobo: "Want to see my secret berry bush?"
const S10 = () => {
  const { at, frame } = useLine();
  return (
    <>
      <Backdrop place="meadow" />
      <Tree x={980} scale={1.3} />
      <Character id="pip" x={250} y={GROUND} size={0.9} mood={frame >= at("secret") ? "excited" : "surprised"} look={[1, -0.3]} />
      <Character id="bobo" x={630} y={GROUND} size={1.05} mood="happy" pose="point" face="right" look={[1, -0.2]} />
      <Icon name="question" x={870} y={420} size={140} color="yellow" at={at("secret")} />
    </>
  );
};

// 11  The reveal: a bush covered in strawberries.
const S11 = () => {
  const { at } = useLine();
  return (
    <>
      <Backdrop place="meadow" />
      <Tree x={110} scale={1.2} />
      <Bush x={560} y={GROUND - 120} scale={2.6} berries="#ef4444" at={at("bush")} />
      <Sparkles x={560} y={900} at={at("covered")} spread={340} count={10} />
      <Character id="pip" x={230} y={GROUND + 40} size={0.72} mood="excited" pose="cheer" jump={at("strawberries")} />
      <Character id="bobo" x={860} y={GROUND + 40} size={0.82} mood="excited" pose="cheer" face="left" />
    </>
  );
};

// 12  The lesson.
const S12 = () => {
  const { at } = useLine();
  return (
    <>
      <Backdrop place="meadow" time="sunset" />
      <Bush x={540} y={GROUND - 40} scale={1.2} berries="#ef4444" />
      <Character id="pip" x={330} y={GROUND} size={0.9} mood="happy" holding="strawberry" pose="hold" look={[0, 0.2]} />
      <Character id="bobo" x={760} y={GROUND} size={1.05} mood="happy" holding="strawberry" pose="hold" face="left" look={[0, 0.2]} />
      <Txt x={540} y={380} size={84} bg="pink" at={at("sharing")}>Sharing makes it</Txt>
      <Txt x={540} y={520} size={130} color="#db2777" stroke at={at("bigger")}>BIGGER!</Txt>
      <Hearts x={540} y={880} at={at("bigger")} count={6} />
    </>
  );
};

// 13  Question to the viewer, landing back on the opening picture (seamless loop).
const S13 = () => { const { at, sec } = useLine(); return <>
  <Opening at={sec(0.05)} mood="happy" lookAtYou />
  <Icon name="question" x={900} y={560} size={150} color="yellow" at={at("you")} rotate={10} />
</>; };

export default episode({
  id: "e01",
  timing,
  world: "story",
  accent: "#facc15",
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13],
  chapters: [{ from: 0, title: "Once upon a time" }, { from: 2, title: "Uh-oh!" }, { from: 11, title: "The lesson" }],
});
