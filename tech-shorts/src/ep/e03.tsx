// e03: Mimi and the Moon Song  (bravery: shy Mimi sings when Pip gets the hiccups)
// Places: Mimi's room at sunset (opening + loop), the pond at night (the Moon Party).
import React from "react";
import { useCurrentFrame } from "remotion";
import timing from "../timing/e03.json";
import {
  episode, useLine, Room, Sky, Hills, Tree, Pond, Rock, Character, Icon, Txt, Bubble, Glyph, Sparkles, Hearts,
  Move, Shake, Show, ease, GROUND,
} from "../kit";

const NOTE_COLORS = ["#a78bfa", "#f472b6", "#38bdf8", "#facc15", "#34d399"];

/** Music notes drifting up and fading (singing, humming). */
const Notes: React.FC<{ x: number; y: number; at?: number; count?: number; spread?: number; rise?: number; size?: number }> =
  ({ x, y, at = 0, count = 5, spread = 160, rise = 360, size = 90 }) => {
    const f = useCurrentFrame(); if (f < at) return null;
    return <>{Array.from({ length: count }, (_, i) => {
      const t = ((f - at) / 80 + i / count) % 1;
      const nx = x + Math.sin(t * 5 + i * 2) * spread * 0.5 + (i - (count - 1) / 2) * (spread / count);
      const ny = y - t * rise;
      return <div key={i} style={{ position: "absolute", left: nx - size / 2, top: ny - size / 2, opacity: Math.sin(t * Math.PI), transform: `rotate(${Math.sin(t * 6 + i) * 14}deg)`, lineHeight: 0 }}>
        <Glyph name="note" size={size} color={NOTE_COLORS[i % NOTE_COLORS.length]} />
      </div>;
    })}</>;
  };

/** A big, softly glowing full moon. */
const BigMoon: React.FC<{ x?: number; y?: number; r?: number; at?: number }> = ({ x = 800, y = 380, r = 120, at }) => {
  const f = useCurrentFrame(); const p = at === undefined ? 1 : ease(f, at, 24); if (p <= 0) return null;
  const glow = 60 + Math.sin(f / 20) * 14;
  return <div style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: "50%", opacity: p, transform: `scale(${0.6 + 0.4 * p})`,
    background: "radial-gradient(circle at 40% 38%, #fffbeb 0%, #fef3c7 60%, #fde68a 100%)", boxShadow: `0 0 ${glow}px ${glow / 2}px #fef08a88` }}>
    <div style={{ position: "absolute", left: r * 0.45, top: r * 0.9, width: r * 0.32, height: r * 0.32, borderRadius: "50%", background: "#fde68a", opacity: 0.7 }} />
    <div style={{ position: "absolute", left: r * 1.15, top: r * 0.5, width: r * 0.22, height: r * 0.22, borderRadius: "50%", background: "#fde68a", opacity: 0.7 }} />
  </div>;
};

/** A string of paper lanterns across the top-left of the sky. */
const LANTERN_SPOTS: [number, number, string][] = [[110, 262, "#f472b6"], [240, 298, "#facc15"], [370, 312, "#2dd4bf"], [500, 298, "#a78bfa"], [620, 268, "#fb923c"]];
const Lanterns: React.FC<{ at?: number }> = ({ at }) => {
  const f = useCurrentFrame();
  return <>
    <svg width={1080} height={600} style={{ position: "absolute", left: 0, top: 0 }}><path d="M0 200 Q340 300 690 210" fill="none" stroke="#e2e8f0" strokeWidth={4} opacity={0.8} /></svg>
    {LANTERN_SPOTS.map(([lx, ly, c], i) => (
      <Icon key={i} name="lantern" x={lx} y={ly} size={110} color={c} at={at === undefined ? undefined : at + i * 4} rotate={Math.sin(f / 25 + i) * 6}
        style={{ filter: `drop-shadow(0 0 ${18 + Math.sin(f / 14 + i) * 6}px ${c})` }} />
    ))}
  </>;
};

/** The Moon Party by the pond, at night. */
const Party: React.FC<{ lanternsAt?: number; moonAt?: number }> = ({ lanternsAt, moonAt }) => (
  <>
    <Sky time="night" sun={false} clouds={2} />
    <BigMoon at={moonAt} />
    <Hills time="night" />
    <Tree x={60} scale={0.9} sway />
    <Pond x={540} y={GROUND + 190} w={760} />
    <Rock x={980} scale={0.9} />
    <Lanterns at={lanternsAt} />
  </>
);

/** Mimi's cosy room at sunset, a pale moon rising in the window. */
const MimiRoom: React.FC = () => (
  <>
    <Room time="sunset" wall="#e9d5ff" />
    <Icon name="moon" x={865} y={420} size={110} color="#fef9c3" rotate={-10} />
  </>
);

// The opening picture, reused in the last line for the loop.
const Opening: React.FC<{ at: number; youLook?: boolean }> = ({ at, youLook }) => (
  <>
    <MimiRoom />
    <Character id="mimi" x={380} y={GROUND} size={0.95} mood={youLook ? "happy" : "excited"} pose="hold" look={youLook ? [0, 0.3] : [1, -0.5]} at={at} />
    {!youLook && <Bubble x={420} y={360} thought tail="down-left" at={at}>
      <div style={{ display: "flex", gap: 10, alignItems: "center" }}><Glyph name="note" size={120} color="#a78bfa" /><Glyph name="moon" size={110} color="#facc15" /><Glyph name="note" size={100} color="#f472b6" /></div>
    </Bubble>}
  </>
);

// 0  HOOK (Wish): Mimi dreams of singing at the Moon Party.
const S0 = () => { const { sec, at } = useLine(); return <><Opening at={sec(0.05)} /><Sparkles x={790} y={480} at={at("moon")} spread={200} /></>; };

// 1  But Mimi was shy. Her voice was as soft as a whisper.
const S1 = () => {
  const { at, frame } = useLine();
  const whisper = frame >= at("whisper");
  return (
    <>
      <MimiRoom />
      <Character id="mimi" x={460} y={GROUND} size={1.0} mood={frame >= at("shy") ? "worried" : "neutral"} pose={whisper ? "idle" : "cover"} look={[0.2, 0.8]} />
      <Txt x={460} y={330} size={84} bg="purple" at={at("shy")}>so shy...</Txt>
      <Show at={at("whisper")}><Txt x={760} y={720} size={66} color="#7c3aed" weight={700}>la la...</Txt></Show>
      <Notes x={720} y={820} at={at("whisper")} count={2} size={60} rise={160} spread={80} />
    </>
  );
};

// 2  That night, everyone met by the pond under the big moon.
const S2 = () => {
  const { at, sec } = useLine();
  return (
    <>
      <Party lanternsAt={sec(0.1)} moonAt={at("moon")} />
      <Move at={at("everyone")} dur={50} by={[300, 0]}>
        <Character id="tula" x={-80} y={GROUND} size={0.72} mood="happy" walk />
      </Move>
      <Move at={at("everyone") + 6} dur={50} by={[-700, 0]}>
        <Character id="pip" x={1250} y={GROUND} size={0.7} mood="excited" face="left" walk />
      </Move>
      <Move at={at("everyone") + 12} dur={50} by={[-300, 0]}>
        <Character id="mimi" x={1180} y={GROUND} size={0.68} mood="neutral" face="left" walk />
      </Move>
      <Txt x={420} y={470} size={80} bg="#4338ca" at={sec(0.1)}>The Moon Party!</Txt>
    </>
  );
};

// 3  Pip was going to sing the Moon Song. Then... Hic!
const S3 = () => {
  const { at, frame } = useLine();
  const hic = frame >= at("hic");
  return (
    <>
      <Party />
      <Shake at={at("hic")} dur={24} amount={14}>
        <Character id="pip" x={540} y={GROUND} size={0.95} mood={hic ? "surprised" : "happy"} pose={hic ? "cover" : "open"} look={[0, -0.3]} jump={at("hic")} />
      </Shake>
      {!hic && <Notes x={540} y={620} at={at("sing")} count={3} size={80} rise={200} />}
      <Show at={at("hic")}><Shake at={at("hic")} dur={30} amount={12}><Txt x={780} y={560} size={120} color="#db2777" stroke rotate={10}>HIC!</Txt></Shake></Show>
    </>
  );
};

// 4  Pip: "Oh no! Hic! I can't sing with the hiccups! Hic!"
const S4 = () => {
  const { at, frame } = useLine();
  const h1 = at("hic", 1), h2 = at("hic", 2);
  return (
    <>
      <Party />
      <Character id="pip" x={540} y={GROUND} size={1.0} mood="worried" pose="cover" look={[0, 0.2]} jump={frame >= h2 ? h2 : h1} />
      <Show at={h1}><Shake at={h1} dur={24} amount={12}><Txt x={250} y={560} size={110} color="#db2777" stroke rotate={-10}>HIC!</Txt></Shake></Show>
      <Show at={h2}><Shake at={h2} dur={24} amount={12}><Txt x={820} y={520} size={110} color="#db2777" stroke rotate={10}>HIC!</Txt></Shake></Show>
    </>
  );
};

// 5  Everyone looked around. Who else knew the Moon Song?
const S5 = () => {
  const { at, frame } = useLine();
  const t = frame / 20;
  const lookAround: [number, number] = [Math.sin(t), -0.2];
  return (
    <>
      <Party />
      <Character id="tula" x={230} y={GROUND} size={0.72} mood="thinking" look={lookAround} />
      <Character id="pip" x={540} y={GROUND} size={0.72} mood="worried" pose="shrug" look={[Math.sin(t + 2), -0.1]} />
      <Character id="mimi" x={850} y={GROUND} size={0.66} mood="neutral" face="left" look={[Math.sin(t + 4), -0.1]} />
      <Bubble x={540} y={470} at={at("who")}>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}><Glyph name="note" size={150} color="#a78bfa" /><span style={{ fontSize: 150 }}>?</span></div>
      </Bubble>
    </>
  );
};

// 6  Mimi knew every word. But her paws were shaking.
const S6 = () => {
  const { at, frame } = useLine();
  const shaking = frame >= at("shaking");
  return (
    <>
      <Party />
      <Shake at={at("shaking")} dur={200} amount={5}>
        <Character id="mimi" x={540} y={GROUND} size={1.05} mood={shaking ? "worried" : "thinking"} pose={shaking ? "cover" : "think"} look={shaking ? [0, 0.5] : [-0.5, -0.6]} />
      </Shake>
      <Bubble x={560} y={330} thought tail="down-left" at={at("knew")} out={at("shaking")}>
        <div style={{ display: "flex", gap: 6 }}>{["#a78bfa", "#f472b6", "#38bdf8"].map((c) => <Glyph key={c} name="note" size={90} color={c} />)}</div>
      </Bubble>
      <Show at={at("shaking")}><Txt x={540} y={360} size={84} bg="#64748b">wobble wobble</Txt></Show>
    </>
  );
};

// 7  Tula: "A small voice is still a voice, little one. Give it a try."
const S7 = () => {
  const { at, frame } = useLine();
  const tried = frame >= at("try");
  return (
    <>
      <Party />
      <Character id="tula" x={300} y={GROUND} size={0.92} mood="happy" pose="open" look={[1, 0.2]} />
      <Character id="mimi" x={780} y={GROUND} size={0.78} mood={tried ? "happy" : "worried"} face="left" look={[-1, -0.1]} />
      <Hearts x={540} y={820} at={at("little")} count={4} />
      <Txt x={540} y={480} size={84} bg="teal" at={at("try")}>Give it a try!</Txt>
    </>
  );
};

// 8  Mimi took a big breath, and began to sing. Soft and sweet.
const S8 = () => {
  const { at, frame } = useLine();
  const singing = frame >= at("sing");
  return (
    <>
      <Party />
      <Character id="mimi" x={540} y={GROUND} size={1.0} mood={singing ? "happy" : "neutral"} pose="open" look={[0, -0.5]} talk={singing} />
      <Show until={at("sing")}><Txt x={540} y={520} size={80} color="#e0e7ff">big breath...</Txt></Show>
      <Notes x={540} y={700} at={at("sing")} count={4} size={90} rise={380} spread={300} />
      <Sparkles x={540} y={560} at={at("sweet")} spread={260} color="#fde68a" />
    </>
  );
};

// 9  Then Pip's hiccups joined in. Hic! Hic! Like a tiny drum!
const S9 = () => {
  const { at, frame } = useLine();
  const h1 = at("hic", 1), h2 = at("hic", 2);
  return (
    <>
      <Party />
      <Character id="pip" x={290} y={GROUND} size={0.82} mood="excited" pose="cheer" look={[1, -0.2]} jump={frame >= h2 ? h2 : h1} />
      <Character id="mimi" x={780} y={GROUND} size={0.8} mood="happy" pose="open" face="left" look={[-1, -0.2]} talk />
      <Notes x={780} y={650} count={3} size={80} rise={260} spread={160} />
      <Show at={h1}><Txt x={220} y={520} size={100} color="#db2777" stroke rotate={-10}>HIC!</Txt></Show>
      <Show at={h2}><Txt x={430} y={420} size={100} color="#db2777" stroke rotate={8}>HIC!</Txt></Show>
      <Shake at={at("drum")} dur={30} amount={8}><Icon name="drum" x={540} y={760} size={270} color="#ef4444" at={at("drum")} /></Shake>
    </>
  );
};

// 10  Tula hummed along. Soon the whole night was full of music.
const S10 = () => {
  const { at } = useLine();
  return (
    <>
      <Party />
      <Character id="tula" x={210} y={GROUND} size={0.74} mood="happy" pose="open" look={[1, -0.2]} talk />
      <Character id="mimi" x={540} y={GROUND} size={0.74} mood="excited" pose="open" look={[0, -0.4]} talk />
      <Character id="pip" x={860} y={GROUND} size={0.72} mood="excited" pose="cheer" face="left" look={[-1, -0.2]} />
      <Notes x={260} y={620} count={2} size={70} rise={240} spread={100} />
      <Notes x={540} y={640} at={at("whole")} count={9} size={100} rise={420} spread={820} />
      <Sparkles x={540} y={500} at={at("music")} spread={360} count={10} color="#fde68a" />
    </>
  );
};

// 11  Mimi: "I did it! My voice was small, but I was brave!"
const S11 = () => {
  const { at } = useLine();
  return (
    <>
      <Party />
      <Character id="tula" x={210} y={GROUND} size={0.7} mood="happy" look={[1, -0.2]} />
      <Character id="pip" x={870} y={GROUND} size={0.7} mood="happy" pose="cheer" face="left" look={[-1, -0.2]} />
      <Character id="mimi" x={540} y={GROUND} size={0.92} mood="excited" pose="cheer" jump={at("did")} />
      <Sparkles x={540} y={620} at={at("did")} spread={300} />
      <Hearts x={540} y={760} at={at("brave")} count={5} />
    </>
  );
};

// 12  The lesson.
const S12 = () => {
  const { at } = useLine();
  return (
    <>
      <Party />
      <Character id="tula" x={230} y={GROUND} size={0.64} mood="happy" look={[0.6, 0.3]} />
      <Character id="mimi" x={540} y={GROUND} size={0.68} mood="happy" pose="hold" look={[0, 0.3]} />
      <Character id="pip" x={850} y={GROUND} size={0.64} mood="happy" face="left" look={[-0.6, 0.3]} />
      <Txt x={540} y={575} size={84} bg="pink" at={at("scared")}>Feeling scared?</Txt>
      <Txt x={540} y={720} size={112} color="#db2777" stroke at={at("trying")}>TRY ANYWAY!</Txt>
      <Sparkles x={540} y={660} at={at("trying")} spread={360} />
    </>
  );
};

// 13  The question, back in Mimi's room (loops into "I wish I could sing...").
const S13 = () => {
  const { at, sec } = useLine();
  return (
    <>
      <Opening at={sec(0.05)} youLook />
      <Icon name="question" x={640} y={420} size={160} color="yellow" at={at("you")} rotate={10} />
      <Txt x={380} y={300} size={84} bg="purple" at={at("brave")}>Your turn!</Txt>
    </>
  );
};

export default episode({
  id: "e03",
  timing,
  world: "story",
  accent: "#a78bfa",
  flags: { pastel: true },
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13],
});
