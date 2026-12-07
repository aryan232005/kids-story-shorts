// e08: Bobo and the Fuzzy Kiwi, 1.5-minute version  (trying new things: Bobo finds a fuzzy brown kiwi in Tula's picnic basket, only wants honey,
// sees the bright green "little sun" inside, tries one teeny bite with a spoon, loves it, then passes "one tiny bite" on to Pip; they all share kiwi and honey).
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

// L0  HOOK (Discovery): "Bobo peeked into the picnic basket. Something fuzzy was inside!"
const L0 = () => {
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

// L1  "It was round and brown. And it was not honey."
const L1 = () => {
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

// L2  Bobo: "Tula, is this a fuzzy potato?"
const L2 = () => {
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

// L3  Tula: "It's a kiwi! It grows on a vine in my garden."
const L3 = () => {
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

// L5  Bobo: "But I only eat honey. It looks too fuzzy!"
const L5 = () => {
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

// L7  "Tula smiled and held up a kiwi, cut in half."
const L7 = () => {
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

// L8  "Inside was bright green, like a little sun with tiny seeds!"
const L8 = () => {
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

// L10  "Bobo wasn't sure. New things can feel a little scary."  (unsure, not frightened)
const L10 = () => {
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

// L12  Tula: "Try one tiny bite. If you don't like it, that's okay."
const L12 = () => {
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

// L14  "So Bobo scooped the teeniest, tiniest bite with a spoon."
const L14 = () => {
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

// L16  "Munch, munch... Sweet! A little tangy! Bobo's eyes went wide."  (the turn)
const L16 = () => {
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

// L17  Bobo: "Yum! It tastes like sunshine! Can I have more, please?"
const L17 = () => {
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

// L25  Question to the viewer, back at the basket (loops into "Bobo peeked into the picnic basket...").
const L25 = () => {
  const { at, sec } = useLine();
  return (
    <>
      <Opening at={sec(0.05)} mood="happy" lookAtYou />
      <Txt x={700} y={380} size={100} bg="#7c3aed" at={at("you")}>And YOU?</Txt>
      <Txt x={700} y={560} size={84} color="#7c3aed" stroke at={at("bite")}>One tiny bite!</Txt>
    </>
  );
};

// L4  "Bobo sniffed it. Sniff, sniff. He rolled it on the blanket. Roll, roll."
const L4 = () => {
  const { at, frame } = useLine();
  const rolled = at("rolled");
  return (
    <>
      <Picnic />
      <Character id="tula" x={870} y={GROUND} size={0.78} mood="happy" face="left" look={[-1, 0.2]} />
      <Character id="bobo" x={320} y={GROUND} size={1.05} mood={frame >= rolled ? "happy" : "thinking"} pose={frame < rolled ? "hold" : "point"} holding={frame < rolled ? "kiwi" : undefined} look={frame < rolled ? [0.4, 0.3] : [1, 0.6]} />
      <Show at={at("sniff", 1)} until={rolled}><Shake at={at("sniff", 1)} dur={30} amount={6}><Txt x={640} y={420} size={96} color="#7c3aed" stroke rotate={-6}>sniff, sniff!</Txt></Shake></Show>
      {frame >= rolled && <Move at={rolled} dur={70} by={[290, 0]} rotate={360}><Icon name="kiwi" x={460} y={1180} size={150} color="#a16207" /></Move>}
      <Txt x={640} y={420} size={96} color="#a16207" stroke rotate={4} at={at("roll", 1)}>roll, roll!</Txt>
    </>
  );
};

// L6  Bobo: "Honey is golden and sweet. This is just brown and fuzzy."
const L6 = () => {
  const { at, frame } = useLine();
  return (
    <>
      <Picnic />
      <Character id="bobo" x={540} y={GROUND} size={0.85} mood={frame >= at("just") ? "thinking" : "happy"} pose={frame >= at("fuzzy") ? "shrug" : "idle"} look={frame >= at("this") ? [1, -0.6] : [-1, -0.6]} />
      <Icon name="honey" x={250} y={520} size={260} color="#f59e0b" at={at("honey")} />
      <Sparkles x={250} y={520} at={at("golden")} spread={170} />
      <Txt x={250} y={300} size={92} bg="#f59e0b" at={at("golden")}>golden</Txt>
      <Icon name="kiwi" x={830} y={520} size={240} color="#a16207" at={at("this")} />
      <Txt x={830} y={300} size={92} bg="#a16207" at={at("fuzzy")}>fuzzy</Txt>
    </>
  );
};

// L9  Bobo: "Whoa! It's green inside? Like a secret!"
const L9 = () => {
  const { at, sec, frame } = useLine();
  return (
    <>
      <Picnic />
      <Character id="bobo" x={290} y={GROUND} size={1.05} mood={frame >= at("secret") ? "excited" : "surprised"} pose="open" look={[1, -0.2]} jump={sec(0.05)} />
      <KiwiSun x={740} y={650} size={330} />
      <Sparkles x={740} y={650} at={at("green")} spread={230} />
      <Show at={sec(0.02)} until={at("secret")}><Shake at={sec(0.02)} dur={22} amount={8}><Txt x={300} y={330} size={130} color="#db2777" stroke rotate={-6}>WHOA!</Txt></Shake></Show>
      <Txt x={760} y={330} size={92} bg="#7c3aed" rotate={4} at={at("secret")}>A secret!</Txt>
    </>
  );
};

// L11  Bobo: "What if it tastes yucky?"  (a little worried, close-up)
const L11 = () => {
  const { at } = useLine();
  return (
    <>
      <Picnic />
      <Character id="bobo" x={380} y={GROUND} size={1.2} mood="worried" pose="think" look={[1, -0.3]} />
      <Icon name="drop" x={600} y={560} size={70} color="#38bdf8" at={at("yucky")} />
      <Bubble x={780} y={420} thought tail="down-left" size={100} at={at("tastes")}>Yucky?</Bubble>
      <Icon name="kiwihalf" x={790} y={1160} size={170} />
    </>
  );
};

// L13  Tula: "Lots of yummy things looked strange to me at first."
const L13 = () => {
  const { at } = useLine();
  return (
    <>
      <Picnic />
      <Character id="bobo" x={250} y={GROUND} size={0.95} mood="thinking" look={[1, -0.1]} />
      <Character id="tula" x={760} y={GROUND} size={0.95} mood="happy" pose="open" face="left" look={[-1, -0.3]} />
      <Shake at={at("strange")} dur={30} amount={6}>
        <Bubble x={600} y={470} thought tail="down-right" at={at("yummy")}>
          <span style={{ display: "flex", alignItems: "center", gap: 14 }}><Glyph name="carrot" size={110} color="#f97316" /><Glyph name="strawberry" size={110} color="#ef4444" /><Glyph name="apple" size={110} color="#ef4444" /></span>
        </Bubble>
      </Shake>
      <Txt x={560} y={250} size={84} bg="#65a30d" at={at("first")}>at first...</Txt>
    </>
  );
};

// L15  "He closed his eyes. One, two, three... Chomp!"
const L15 = () => {
  const { at, frame } = useLine();
  const closed = at("closed"), chomp = at("chomp");
  const mood: Mood = frame >= chomp + 20 ? "happy" : frame >= closed ? "sleepy" : "worried";
  const nums: [string, number, number][] = [["1", at("one"), 300], ["2", at("two"), 540], ["3", at("three"), 780]];
  return (
    <>
      <Picnic />
      <Character id="bobo" x={540} y={GROUND} size={1.15} mood={mood} look={[0, 0.3]} />
      <Show until={chomp}><Icon name="spoon" x={525} y={935} size={260} color="#cbd5e1" />
        <div style={{ position: "absolute", left: 525 - 26, top: 873 - 22, width: 52, height: 44, borderRadius: "50%", background: "#84cc16", border: "4px solid #4d7c0f" }} /></Show>
      {nums.map(([n, t, x]) => <Show key={n} at={t} until={chomp}><Pop at={t}><Txt x={x} y={330} size={140} color="#7c3aed" stroke>{n}</Txt></Pop></Show>)}
      <Show at={chomp}><Shake at={chomp} dur={24} amount={10}><Txt x={540} y={330} size={140} color="#db2777" stroke rotate={-5}>CHOMP!</Txt></Shake></Show>
    </>
  );
};

// L18  "Just then, Pip came hopping over to the picnic."
const L18 = () => {
  const { at, frame } = useLine();
  const hop = at("hopping");
  const hopY = frame >= at("came") ? -Math.abs(Math.sin((frame - at("came")) / 9)) * 50 : 0;
  return (
    <>
      <Picnic />
      <Character id="bobo" x={240} y={GROUND} size={0.95} mood={frame >= hop ? "excited" : "happy"} pose="hold" holding="kiwi" look={[1, -0.1]} />
      <Move at={at("came")} dur={Math.max(30, at("picnic") - at("came") + 10)} by={[-660, 0]}>
        <Character id="pip" x={1220} y={GROUND + hopY} size={0.8} mood="excited" face="left" look={[-1, 0]} />
      </Move>
      <Character id="tula" x={860} y={GROUND} size={0.75} mood="happy" face="left" look={[-1, -0.1]} />
      <Txt x={560} y={330} size={100} color="#db2777" stroke rotate={-5} at={hop}>Hop! Hop!</Txt>
    </>
  );
};

/** The three friends on the blanket (Pip has joined). */
const Trio: React.FC<{ bobo?: Partial<React.ComponentProps<typeof Character>>; pip?: Partial<React.ComponentProps<typeof Character>>; tula?: Partial<React.ComponentProps<typeof Character>> }> = ({ bobo = {}, pip = {}, tula = {} }) => (
  <>
    <Character id="bobo" x={225} y={GROUND} size={0.95} mood="happy" look={[1, -0.1]} {...bobo} />
    <Character id="tula" x={855} y={GROUND} size={0.75} mood="happy" face="left" look={[-1, -0.1]} {...tula} />
    <Character id="pip" x={545} y={GROUND} size={0.8} mood="happy" look={[-1, 0]} {...pip} />
  </>
);

// L19  Pip: "Ooh, a picnic! But what's that fuzzy brown thing?"
const L19 = () => {
  const { at, sec, frame } = useLine();
  return (
    <>
      <Picnic />
      <Trio bobo={{ pose: "hold", holding: "kiwi", look: [1, 0] }} pip={{ mood: frame >= at("what's") ? "thinking" : "excited", pose: frame >= at("thing") ? "point" : "cheer", face: "left", look: [-1, 0.2] }} />
      <Show at={sec(0.02)}><Shake at={sec(0.02)} dur={20} amount={8}><Txt x={560} y={330} size={120} color="#db2777" stroke rotate={-5}>Ooh!</Txt></Shake></Show>
      <Icon name="question" x={400} y={640} size={140} color="yellow" at={at("fuzzy")} rotate={-10} />
    </>
  );
};

// L20  Bobo: "It's a kiwi! Try one tiny bite. If you don't like it, that's okay."  (Bobo passes the lesson on)
const L20 = () => {
  const { at, frame } = useLine();
  return (
    <>
      <Picnic />
      <Trio bobo={{ mood: "happy", pose: "hold", holding: "spoon", look: [1, 0.1] }} pip={{ mood: frame >= at("okay") ? "happy" : "surprised", face: "left", look: [-1, -0.2] }} tula={{ mood: "excited", look: [-1, -0.1] }} />
      <Txt x={540} y={330} size={96} bg="#65a30d" at={at("tiny")}>One tiny bite</Txt>
      <Txt x={540} y={490} size={100} color="#db2777" stroke at={at("okay")}>That's okay!</Txt>
      <Sparkles x={855} y={900} at={at("okay")} spread={150} />
    </>
  );
};

// L21  "Pip took a tiny bite. Pip's ears popped straight up!"
const L21 = () => {
  const { at, frame } = useLine();
  const pop = at("popped");
  return (
    <>
      <Picnic />
      <Character id="bobo" x={200} y={GROUND} size={0.85} mood="happy" look={[1, -0.1]} />
      <Character id="pip" x={560} y={GROUND} size={1.05} mood={frame >= pop ? "surprised" : "neutral"} pose="hold" holding="kiwihalf" look={[0, 0.3]} jump={pop} />
      <Txt x={560} y={330} size={96} color="#65a30d" stroke at={at("bite")} out={pop}>nibble...</Txt>
      <Show at={pop}><Shake at={pop} dur={24} amount={10}><Txt x={560} y={330} size={140} color="#db2777" stroke>POP!</Txt></Shake></Show>
      <Sparkles x={560} y={560} at={pop} spread={260} count={9} />
    </>
  );
};

// L22  Pip: "Yummy! It's sweet and tangy, like a sunny day!"
const L22 = () => {
  const { at, sec } = useLine();
  return (
    <>
      <Picnic />
      <Trio bobo={{ mood: "excited", pose: "cheer" }} pip={{ mood: "excited", pose: "cheer", jump: sec(0.05) }} tula={{ mood: "excited" }} />
      <Show at={sec(0.02)}><Shake at={sec(0.02)} dur={22} amount={8}><Txt x={540} y={320} size={130} color="#db2777" stroke rotate={-5}>YUMMY!</Txt></Shake></Show>
      <Txt x={330} y={500} size={88} bg="#db2777" rotate={-6} at={at("sweet")}>Sweet!</Txt>
      <Txt x={760} y={500} size={88} bg="#65a30d" rotate={6} at={at("tangy")}>Tangy!</Txt>
      <Hearts x={545} y={700} at={at("sunny")} count={5} />
    </>
  );
};

// L23  "Tula shared her kiwis. Bobo shared his honey. Best picnic ever!"
const L23 = () => {
  const { at, frame } = useLine();
  const k = at("kiwis"), h = at("honey"), best = at("best");
  const cheer = frame >= best;
  return (
    <>
      <Picnic />
      <Icon name="kiwihalf" x={650} y={1190} size={130} at={k} />
      <Icon name="kiwihalf" x={740} y={1200} size={110} at={k + 4} />
      <Icon name="honey" x={420} y={1180} size={150} color="#f59e0b" at={h} />
      <Trio bobo={{ mood: cheer ? "excited" : "happy", pose: cheer ? "cheer" : "hold", holding: cheer ? undefined : frame >= k ? "kiwihalf" : undefined, jump: best }}
        pip={{ mood: cheer ? "excited" : "happy", pose: cheer ? "cheer" : "hold", holding: cheer ? undefined : "kiwihalf", look: [0, 0.2], jump: best + 4 }}
        tula={{ mood: cheer ? "excited" : "happy", pose: frame >= h && !cheer ? "hold" : cheer ? "cheer" : "idle", holding: frame >= h && !cheer ? "honey" : undefined, jump: best + 8 }} />
      <Sparkles x={690} y={1150} at={k} spread={120} />
      <Txt x={540} y={330} size={100} bg="#db2777" at={best}>Best picnic ever!</Txt>
      <Hearts x={540} y={620} at={best} count={6} />
    </>
  );
};

// L24  The lesson: "One tiny taste might turn into a brand-new favorite!"
const L24 = () => {
  const { at } = useLine();
  return (
    <>
      <Picnic />
      <Trio bobo={{ pose: "hold", holding: "kiwihalf", look: [0.3, 0.2] }} pip={{ pose: "hold", holding: "kiwihalf", look: [0, 0.3] }} tula={{ pose: "hold", holding: "honey", look: [-0.3, 0.2] }} />
      <Txt x={540} y={340} size={92} bg="#db2777" at={at("taste")}>One tiny taste</Txt>
      <Txt x={540} y={500} size={110} color="#65a30d" stroke at={at("favorite")}>NEW FAVORITE!</Txt>
      <Hearts x={540} y={760} at={at("favorite")} count={6} />
    </>
  );
};

export default episode({
  id: "e08",
  timing,
  world: "story",
  accent: "#84cc16",
  flags: { progress: true, chapters: true },
  scenes: [L0, L1, L2, L3, L4, L5, L6, L7, L8, L9, L10, L11, L12, L13, L14, L15, L16, L17, L18, L19, L20, L21, L22, L23, L24, L25],
  chapters: [{ from: 0, title: "Something fuzzy" }, { from: 7, title: "Look inside!" }, { from: 14, title: "One tiny bite" }, { from: 18, title: "Pip's turn!" }],
});
