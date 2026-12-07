// e08: Bobo and the Fuzzy Kiwi  (trying new things: Bobo finds a fuzzy brown kiwi in Tula's picnic basket, only wants honey,
// sees the bright green "little sun" inside, tries one teeny bite with a spoon, loves it, and they swap kiwi and honey).
// Place: a picnic blanket by the pond at sunset (new for the channel). Hook: Discovery. Style: storybook chapters.
import React from "react";
import { useCurrentFrame } from "remotion";
import timing from "../timing/e08.json";
import {
  episode, useLine, Sky, Hills, Tree, Pond, Rock, Flowers, Character, Icon, Txt, Bubble, Glyph, Mark, Sparkles, Hearts,
  Move, Shake, Show, Pop, Float, GROUND,
} from "../kit";
import type { Mood, Pose } from "../kit";

/** Red-and-white checked picnic blanket on the grass. */
const Blanket: React.FC = () => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
    <defs>
      <pattern id="e08check" width="70" height="70" patternUnits="userSpaceOnUse">
        <rect width="70" height="70" fill="#fecaca" />
        <rect width="35" height="35" fill="#ef4444" /><rect x="35" y="35" width="35" height="35" fill="#ef4444" />
        <rect x="35" width="35" height="35" fill="#f87171" opacity="0.6" />
      </pattern>
    </defs>
    <path d={`M200 ${GROUND - 40} H880 L960 ${GROUND + 90} H120 Z`} fill="url(#e08check)" stroke="#b91c1c" strokeWidth={6} strokeLinejoin="round" />
  </svg>
);

/** The picnic spot by the pond at sunset. */
const Picnic: React.FC<{ blanket?: boolean; sun?: boolean }> = ({ blanket = true, sun = true }) => (
  <>
    <Sky time="sunset" clouds={2} sun={sun} />
    <Hills time="sunset" />
    <Pond x={560} y={GROUND - 95} w={560} />
    <Tree x={70} scale={0.95} y={GROUND - 30} />
    <Rock x={990} y={GROUND - 20} scale={0.8} />
    <Flowers seed={11} count={6} y={GROUND + 100} />
    {blanket && <Blanket />}
  </>
);

/** A big sunny kiwi half that slowly turns. */
const KiwiSun: React.FC<{ x: number; y: number; size: number; at?: number; rays?: number }> = ({ x, y, size, at = 0, rays }) => {
  const f = useCurrentFrame();
  const r = size / 2;
  const show = rays !== undefined && f >= rays;
  const grow = show ? Math.min(1, (f - (rays as number)) / 18) : 0;
  return (
    <>
      {show && (
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <g transform={`rotate(${f * 0.4} ${x} ${y})`} opacity={grow}>
            {Array.from({ length: 12 }, (_, i) => (
              <path key={`t${i}`} d={`M${x - 24} ${y - r - 24} L${x} ${y - r - 24 - 90 * grow} L${x + 24} ${y - r - 24} Z`} fill="#fde047" stroke="#f59e0b" strokeWidth={4}
                strokeLinejoin="round" transform={`rotate(${i * 30} ${x} ${y})`} />
            ))}
          </g>
        </svg>
      )}
      <Icon name="kiwihalf" x={x} y={y} size={size} at={at} rotate={Math.sin(f / 50) * 6} />
    </>
  );
};

// The opening picture: Bobo peeks into the picnic basket; a fuzzy kiwi pokes out. Reused for the last line (loop).
const Opening: React.FC<{ at?: number; mood?: Mood; lookAtYou?: boolean; rise?: number }> = ({ at = 0, mood = "surprised", lookAtYou, rise = 0 }) => (
  <>
    <Picnic />
    <Character id="bobo" x={330} y={GROUND} size={1.05} mood={mood} pose="point" look={lookAtYou ? [0, 0.3] : [1, 0.7]} at={at} />
    <Move at={rise} dur={20} by={[0, -55]}><Icon name="kiwi" x={725} y={1010} size={190} color="#a16207" at={at} /></Move>
    <Icon name="hamper" x={720} y={1080} size={380} color="#d97706" at={at} />
  </>
);

// 0  HOOK (Discovery): "Bobo peeked into the picnic basket. Something fuzzy was inside!"
const S0 = () => {
  const { at, sec, frame } = useLine();
  return (
    <>
      <Opening at={sec(0.05)} rise={at("something")} mood={frame >= at("fuzzy") ? "surprised" : "neutral"} />
      <Txt x={720} y={700} size={84} bg="#d97706" at={at("basket")}>Picnic!</Txt>
      <Show at={at("fuzzy")}><Shake at={at("fuzzy")} dur={24} amount={10}><Txt x={680} y={430} size={130} color="#a16207" stroke rotate={-6}>Fuzzy?!</Txt></Shake></Show>
      <Sparkles x={725} y={950} at={at("fuzzy")} spread={190} />
    </>
  );
};

// 1  "It was round and brown. And it was not honey."
const S1 = () => {
  const { at, frame } = useLine();
  return (
    <>
      <Picnic sun={false} />
      <Character id="bobo" x={240} y={GROUND} size={0.9} mood={frame >= at("not") ? "worried" : "surprised"} look={[1, -0.4]} />
      <Float amp={10} speed={0.6}><Icon name="kiwi" x={640} y={700} size={420} color="#a16207" at={0} /></Float>
      <Txt x={420} y={330} size={92} bg="#a16207" rotate={-5} at={at("round")}>round</Txt>
      <Txt x={820} y={330} size={92} bg="#78350f" rotate={5} at={at("brown")}>brown</Txt>
      <Icon name="honey" x={800} y={1080} size={210} color="#f59e0b" at={at("not")} />
      <Mark kind="cross" x={800} y={1080} size={170} at={at("honey")} />
    </>
  );
};

// 2  Bobo: "Tula, is this a fuzzy potato?"
const S2 = () => {
  const { at } = useLine();
  return (
    <>
      <Picnic />
      <Character id="bobo" x={300} y={GROUND} size={1.05} mood="thinking" pose="hold" holding="kiwi" look={[1, -0.1]} />
      <Character id="tula" x={790} y={GROUND} size={0.85} mood="happy" face="left" look={[-1, -0.3]} at={0} />
      <Bubble x={560} y={420} thought tail="down-left" size={100} at={at("potato")}>
        <span style={{ display: "flex", alignItems: "center", gap: 10 }}><Glyph name="potato" size={130} color="#d6a35c" />?</span>
      </Bubble>
    </>
  );
};

// 3  Tula: "It's a kiwi! It grows on a vine in my garden."
const S3 = () => {
  const { at, frame } = useLine();
  return (
    <>
      <Picnic />
      <Character id="bobo" x={290} y={GROUND} size={1.05} mood={frame >= at("kiwi") ? "surprised" : "thinking"} pose="hold" holding="kiwi" look={[1, -0.1]} />
      <Character id="tula" x={790} y={GROUND} size={0.85} mood="happy" pose="open" face="left" look={[-1, -0.3]} />
      <Show at={at("kiwi")}><Shake at={at("kiwi")} dur={18} amount={8}><Txt x={540} y={320} size={130} color="#65a30d" stroke>KIWI!</Txt></Shake></Show>
      <Bubble x={640} y={600} thought tail="down-right" at={at("vine")}><Glyph name="vine" size={230} /></Bubble>
    </>
  );
};

// 4  Bobo: "But I only eat honey. It looks too fuzzy!"
const S4 = () => {
  const { at, frame } = useLine();
  return (
    <>
      <Picnic />
      <Character id="bobo" x={310} y={GROUND} size={1.05} mood={frame >= at("fuzzy") ? "worried" : "thinking"} pose="hold" holding="honey" look={[1, 0.2]} />
      <Character id="tula" x={800} y={GROUND} size={0.85} mood="neutral" face="left" look={[-1, -0.3]} />
      <Icon name="kiwi" x={570} y={1170} size={150} color="#a16207" />
      <Txt x={560} y={320} size={96} bg="#f59e0b" at={at("honey")}>Only honey!</Txt>
      <Txt x={600} y={480} size={92} color="#a16207" stroke rotate={-4} at={at("fuzzy")}>Too fuzzy!</Txt>
    </>
  );
};

// 5  "Tula smiled and held up a kiwi, cut in half."
const S5 = () => {
  const { at, frame } = useLine();
  const half = at("half");
  return (
    <>
      <Picnic />
      <Character id="bobo" x={270} y={GROUND} size={1.0} mood={frame >= half ? "surprised" : "neutral"} look={[1, -0.3]} />
      <Character id="tula" x={800} y={GROUND} size={0.85} mood={frame >= at("smiled") ? "happy" : "neutral"} pose={frame >= at("held") ? "hold" : "idle"} face="left" look={[-1, -0.3]} />
      <Show at={at("held")} until={half}><Icon name="kiwi" x={560} y={620} size={300} color="#a16207" at={at("held")} /></Show>
      <Move at={half} dur={16} by={[-120, 0]} rotate={-12}><Icon name="kiwihalf" x={560} y={620} size={260} at={half} /></Move>
      <Move at={half} dur={16} by={[120, 0]} rotate={12}><Icon name="kiwihalf" x={560} y={620} size={260} at={half} /></Move>
      <Sparkles x={560} y={620} at={half} spread={260} />
    </>
  );
};

// 6  "Inside was bright green, like a little sun with tiny seeds!"
const S6 = () => {
  const { at, sec } = useLine();
  return (
    <>
      <Picnic />
      <KiwiSun x={540} y={760} size={560} at={sec(0.05)} rays={at("sun")} />
      <Txt x={540} y={300} size={100} bg="#65a30d" at={at("green")}>Bright green!</Txt>
      <Txt x={540} y={1240} size={88} bg="#1c1917" at={at("seeds")}>tiny seeds</Txt>
      <Sparkles x={540} y={760} at={at("sun")} spread={330} count={9} />
    </>
  );
};

// 7  "Bobo wasn't sure. New things can feel a little scary."  (unsure, not frightened)
const S7 = () => {
  const { at } = useLine();
  return (
    <>
      <Picnic />
      <Character id="bobo" x={330} y={GROUND} size={1.05} mood="worried" pose="think" look={[0.7, 0.4]} />
      <Character id="tula" x={830} y={GROUND} size={0.8} mood="happy" face="left" look={[-1, -0.3]} />
      <Icon name="kiwihalf" x={620} y={1170} size={170} />
      <Bubble x={690} y={560} thought tail="down-left" size={110} at={at("sure")}>Hmm...</Bubble>
      <Txt x={560} y={320} size={84} bg="#7c3aed" at={at("new")}>Something new?</Txt>
    </>
  );
};

// 8  Tula: "Try one tiny bite. If you don't like it, that's okay."
const S8 = () => {
  const { at } = useLine();
  return (
    <>
      <Picnic />
      <Character id="bobo" x={290} y={GROUND} size={1.05} mood="neutral" look={[1, -0.1]} />
      <Character id="tula" x={790} y={GROUND} size={0.85} mood="happy" pose="hold" holding="spoon" face="left" look={[-1, -0.3]} />
      <Txt x={540} y={320} size={96} bg="#65a30d" at={at("tiny")}>One tiny bite</Txt>
      <Txt x={560} y={490} size={100} color="#db2777" stroke at={at("okay")}>That's okay!</Txt>
      <Hearts x={640} y={760} at={at("okay")} count={4} />
    </>
  );
};

// 9  "So Bobo scooped the teeniest, tiniest bite with a spoon."
const S9 = () => {
  const { at, frame } = useLine();
  const sc = at("scooped"), up = at("bite");
  return (
    <>
      <Picnic />
      <Character id="bobo" x={250} y={GROUND} size={1.0} mood={frame >= up + 20 ? "happy" : "thinking"} look={frame >= up ? [1, -0.2] : [1, 0.5]} />
      <Icon name="kiwihalf" x={700} y={960} size={380} />
      <Move at={sc} dur={20} by={[-170, 230]}>
        <Move at={up} dur={26} by={[-465, 125]}>
          <Icon name="spoon" x={870} y={620} size={260} color="#cbd5e1" />
          <Show at={sc + 20}><Pop at={sc + 20}><div style={{ position: "absolute", left: 870 - 26, top: 562 - 22, width: 52, height: 44, borderRadius: "50%", background: "#84cc16", border: "4px solid #4d7c0f" }} /></Pop></Show>
        </Move>
      </Move>
      <Txt x={640} y={330} size={92} bg="#65a30d" at={at("teeniest")}>teeny tiny!</Txt>
    </>
  );
};

// 10  "Munch, munch... Sweet! A little tangy! Bobo's eyes went wide."  (the turn)
const S10 = () => {
  const { at, frame } = useLine();
  const sweet = at("sweet"), wide = at("wide");
  const mood: Mood = frame >= wide ? "surprised" : frame >= sweet ? "excited" : "happy";
  return (
    <>
      <Picnic />
      <Character id="bobo" x={540} y={GROUND} size={1.1} mood={mood} pose={frame >= wide ? "open" : "idle"} look={[0, 0.2]} jump={wide} />
      <Show at={at("munch", 1)} until={wide}><Shake at={at("munch", 1)} dur={16} amount={8}><Txt x={215} y={540} size={80} color="#a16207" stroke rotate={-8}>MUNCH!</Txt></Shake></Show>
      <Show at={at("munch", 2)} until={wide}><Shake at={at("munch", 2)} dur={16} amount={8}><Txt x={865} y={540} size={80} color="#a16207" stroke rotate={8}>MUNCH!</Txt></Shake></Show>
      <Txt x={300} y={330} size={100} bg="#db2777" rotate={-6} at={sweet}>Sweet!</Txt>
      <Txt x={790} y={330} size={100} bg="#65a30d" rotate={6} at={at("tangy")}>Tangy!</Txt>
      <Sparkles x={540} y={640} at={wide} spread={300} count={9} />
    </>
  );
};

// 11  Bobo: "Yum! It tastes like sunshine! Can I have more, please?"
const S11 = () => {
  const { at, sec, frame } = useLine();
  const pose: Pose = frame >= at("more") ? "open" : "cheer";
  return (
    <>
      <Picnic />
      <Character id="bobo" x={320} y={GROUND} size={1.05} mood="excited" pose={pose} look={[1, -0.1]} jump={at("yum") + 2} />
      <Character id="tula" x={810} y={GROUND} size={0.85} mood="happy" face="left" look={[-1, -0.3]} />
      <Show at={sec(0.02)} until={at("more")}><Shake at={sec(0.02)} dur={20} amount={8}><Txt x={330} y={330} size={130} color="#db2777" stroke rotate={-6}>YUM!</Txt></Shake></Show>
      <Bubble x={690} y={520} thought tail="down-left" at={at("sunshine")}><Glyph name="sun" size={150} color="#facc15" /></Bubble>
      <Txt x={540} y={330} size={96} bg="#f59e0b" at={at("more")}>More, please!</Txt>
    </>
  );
};

// 12  "Tula shared her kiwis. Bobo shared his honey. Best picnic ever!"
const S12 = () => {
  const { at, frame } = useLine();
  const k = at("kiwis"), h = at("honey"), best = at("best");
  return (
    <>
      <Picnic />
      <Character id="bobo" x={290} y={GROUND} size={1.05} mood={frame >= best ? "excited" : "happy"} pose={frame >= best ? "cheer" : "idle"} look={[1, -0.1]} jump={best} />
      <Character id="tula" x={800} y={GROUND} size={0.85} mood={frame >= best ? "excited" : "happy"} pose={frame >= best ? "cheer" : "idle"} face="left" look={[-1, -0.3]} jump={best + 6} />
      <Move at={k} dur={30} by={[-310, 0]}><Icon name="kiwihalf" x={700} y={1000} size={170} at={k - 4} /></Move>
      <Move at={h} dur={30} by={[300, 0]}><Icon name="honey" x={390} y={1050} size={170} color="#f59e0b" at={h - 4} /></Move>
      <Txt x={540} y={330} size={100} bg="#db2777" at={best}>Best picnic ever!</Txt>
      <Hearts x={540} y={620} at={best} count={6} />
    </>
  );
};

// 13  The lesson: "One tiny taste might turn into a brand-new favorite!"
const S13 = () => {
  const { at } = useLine();
  return (
    <>
      <Picnic />
      <Character id="bobo" x={300} y={GROUND} size={1.05} mood="happy" pose="hold" holding="kiwi" look={[0.3, 0.2]} />
      <Character id="tula" x={800} y={GROUND} size={0.85} mood="happy" pose="hold" holding="honey" face="left" look={[-0.3, 0.2]} />
      <Txt x={540} y={340} size={92} bg="#db2777" at={at("taste")}>One tiny taste</Txt>
      <Txt x={540} y={500} size={110} color="#65a30d" stroke at={at("favorite")}>NEW FAVORITE!</Txt>
      <Hearts x={540} y={760} at={at("favorite")} count={6} />
    </>
  );
};

// 14  Question to the viewer, back at the basket (loops into "Bobo peeked into the picnic basket...").
const S14 = () => {
  const { at, sec } = useLine();
  return (
    <>
      <Opening at={sec(0.05)} mood="happy" lookAtYou />
      <Txt x={700} y={380} size={100} bg="#7c3aed" at={at("you")}>And YOU?</Txt>
      <Txt x={700} y={560} size={84} color="#7c3aed" stroke at={at("bite")}>One tiny bite!</Txt>
    </>
  );
};

export default episode({
  id: "e08",
  timing,
  world: "story",
  accent: "#84cc16",
  flags: { progress: true, chapters: true },
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14],
  chapters: [{ from: 0, title: "Something fuzzy" }, { from: 5, title: "Look inside!" }, { from: 9, title: "One tiny bite" }],
});
