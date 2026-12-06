// e06: Pip and the Sunflower Boot  (saying sorry: Pip's bouncy ball knocks over Mimi's sunflower pot. Pip wants to hide,
// takes a big breath, owns up, says sorry, and helps fix it: they replant the sunflower in Pip's old red rain boot).
// Place: Mimi's garden (new for the channel), by day; the lesson at sunset. Hook: Question. Style: storybook pastel.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import timing from "../timing/e06.json";
import {
  episode, useLine, Backdrop, Bush, Character, Icon, Txt, Bubble, Glyph, Sparkles, Hearts, Cloud,
  Move, Shake, Show, Float, Pop, ease, GROUND,
} from "../kit";
import type { Mood, Pose, Time } from "../kit";

const SUN = "#f59e0b";
const POT_Y = GROUND + 50; // the flower pot stands a little in front of the characters
const BUSH_X = 860;
const PX = 669; // the pot's spot: lying down it reaches from x ~55 to ~600

/** A sunflower drawn in any SVG's own units. (bx, by) = bottom of the stem, h = stem length, k = flower size 0..1. */
const plantG = (bx: number, by: number, h: number, k = 1, roots = false) => {
  const top = by - h, ly = by - h * 0.45;
  return (
    <g>
      {roots && <g stroke="#78350f" strokeWidth={5} strokeLinecap="round" fill="none"><path d={`M${bx} ${by} q-14 18 -26 22 M${bx} ${by} q4 22 -4 34 M${bx} ${by} q16 14 26 18`} /><circle cx={bx} cy={by + 6} r={20} fill="#7c4a1e" stroke="none" /></g>}
      <path d={`M${bx} ${by} V${top}`} stroke="#16a34a" strokeWidth={11} strokeLinecap="round" />
      {h > 70 && <>
        <path d={`M${bx} ${ly} Q${bx - 50} ${ly - 46} ${bx - 78} ${ly - 14} Q${bx - 44} ${ly + 12} ${bx} ${ly} Z`} fill="#22c55e" stroke="#15803d" strokeWidth={3} />
        <path d={`M${bx} ${ly - 34} Q${bx + 50} ${ly - 80} ${bx + 78} ${ly - 48} Q${bx + 44} ${ly - 22} ${bx} ${ly - 34} Z`} fill="#22c55e" stroke="#15803d" strokeWidth={3} />
      </>}
      {k > 0.02 && <g transform={`translate(${bx} ${top}) scale(${k})`}>
        {Array.from({ length: 14 }, (_, i) => <ellipse key={i} cx={0} cy={-40} rx={14} ry={30} fill="#facc15" stroke="#ca8a04" strokeWidth={3} transform={`rotate(${(i * 360) / 14})`} />)}
        <circle r={32} fill="#78350f" stroke="#451a03" strokeWidth={4} />
        {[[-10, -8], [8, -12], [12, 8], [-6, 12], [0, 0]].map(([dx, dy]) => <circle key={`${dx}${dy}`} cx={dx} cy={dy} r={4} fill="#a16207" />)}
      </g>}
    </g>
  );
};

/** Mimi's favourite flower pot (terracotta with a pink heart) with her sunflower in it.
 *  (x, y) = bottom centre of the pot. tilt: degrees, it falls to the LEFT around its bottom-left corner (-90 = lying down).
 *  crack 0..1 splits it in two, spill 0..1 shows soil on the ground, grow 0..1 = from a seed to a full sunflower. */
const SunPot: React.FC<{ x: number; y?: number; s?: number; tilt?: number; crack?: number; spill?: number; grow?: number }> =
  ({ x, y = POT_Y, s = 1.25, tilt = 0, crack = 0, spill = 0, grow = 1 }) => {
    const id = `pot${Math.round(x)}x${Math.round(y)}`;
    const body = (
      <>
        <path d="M80 392 L220 392 L206 510 L94 510 Z" fill="#ea7a4b" stroke="#9a3412" strokeWidth={6} strokeLinejoin="round" />
        <path d="M150 474 C128 458 120 446 120 436 A14 14 0 0 1 150 430 A14 14 0 0 1 180 436 C180 446 172 458 150 474 Z" fill="#f472b6" stroke="#be185d" strokeWidth={3} />
        <rect x={62} y={350} width={176} height={44} rx={12} fill="#f08a5d" stroke="#9a3412" strokeWidth={6} />
        <ellipse cx={150} cy={354} rx={74} ry={10} fill="#5b3412" />
      </>
    );
    const h = 20 + 190 * grow, k = Math.max(0, Math.min(1, (grow - 0.35) / 0.65));
    return (
      <svg style={{ position: "absolute", left: x - 150 * s, top: y - 510 * s, overflow: "visible" }} width={300 * s} height={520 * s} viewBox="0 0 300 520">
        <defs>
          <clipPath id={`${id}a`}><polygon points="-60,-400 360,-400 360,440 230,440 200,462 170,436 140,464 110,438 80,460 -60,448" /></clipPath>
          <clipPath id={`${id}b`}><polygon points="-60,448 80,460 110,438 140,464 170,436 200,462 230,440 360,440 360,640 -60,640" /></clipPath>
        </defs>
        {spill > 0 && <g opacity={spill}>
          <path d="M-110 514 Q-96 470 -50 474 Q-10 462 20 486 Q40 496 46 514 Z" fill="#7c4a1e" />
          {[[-80, 500], [-30, 492], [10, 504], [-60, 486]].map(([cx, cy]) => <circle key={cx} cx={cx} cy={cy} r={7} fill="#5b3412" />)}
        </g>}
        <g transform={`rotate(${tilt} 95 510)`}>
          {grow < 0.12 && <g><ellipse cx={150} cy={346} rx={14} ry={9} fill="#a16207" stroke="#713f12" strokeWidth={3} /></g>}
          {grow >= 0.08 && plantG(150, 372, h, k)}
          <g clipPath={`url(#${id}a)`} transform={`translate(0 ${-6 * crack}) rotate(${-4 * crack} 150 380)`}>{body}</g>
          <g clipPath={`url(#${id}b)`} transform={`translate(0 ${40 * crack}) rotate(${10 * crack} 150 480)`}>{body}</g>
        </g>
      </svg>
    );
  };

/** A sunflower on its own (out of the pot), in world pixels. Rotates around the bottom of its stem (-90 = lying, head to the left). */
const Plant: React.FC<{ bx: number; by: number; rot?: number; h?: number; k?: number }> = ({ bx, by, rot = 0, h = 250, k = 1 }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none" }}>
    <g transform={`rotate(${rot} ${bx} ${by})`}>{plantG(bx, by, h, k, true)}</g>
  </svg>
);

/** Pip's old red rain boot used as a flower pot. (x, y) = bottom centre. children = what grows out of it (drawn between back and front).
 *  The opening's centre is at  x - 25*s, y - 340*s . fill 0..1 = soil inside. */
const BootPlanter: React.FC<{ x?: number; y?: number; s?: number; fill?: number; children?: React.ReactNode }> = ({ x = 540, y = GROUND + 40, s = 1, fill = 1, children }) => {
  const box = { position: "absolute" as const, left: x - 150 * s, top: y - 400 * s, overflow: "visible" as const };
  return (
    <>
      <svg style={box} width={300 * s} height={400 * s} viewBox="0 0 300 400">
        <ellipse cx={150} cy={392} rx={150} ry={12} fill="rgba(30,41,59,0.18)" />
        <ellipse cx={125} cy={60} rx={70} ry={16} fill="#450a0a" />
      </svg>
      {children}
      <svg style={box} width={300 * s} height={400 * s} viewBox="0 0 300 400">
        <path d="M60 62 H190 V250 Q192 270 215 276 L262 288 Q292 298 290 336 V356 H56 Q52 230 60 62 Z" fill="#ef4444" stroke="#991b1b" strokeWidth={6} strokeLinejoin="round" />
        <rect x={50} y={350} width={246} height={30} rx={12} fill="#7f1d1d" />
        <path d="M86 110 V280" stroke="white" strokeWidth={14} strokeLinecap="round" opacity={0.35} />
        <circle cx={240} cy={310} r={10} fill="white" opacity={0.35} />
        <rect x={50} y={46} width={150} height={34} rx={12} fill="#fca5a5" stroke="#991b1b" strokeWidth={5} />
        {fill > 0 && <path d={`M66 58 Q125 ${58 - 26 * fill} 184 58 Q125 72 66 58 Z`} fill="#7c4a1e" opacity={Math.min(1, fill * 2)} />}
      </svg>
    </>
  );
};

/** Pip behind the garden bush. rise 0 = only the ears peek out, 1 = standing up tall behind it. */
const BushPip: React.FC<{ rise?: number; mood?: Mood; pose?: Pose; look?: [number, number]; holding?: string; at?: number; face?: "left" | "right" }> =
  ({ rise = 0, mood = "worried", pose = "idle", look = [-1, 0.2], holding, at, face = "left" }) => (
    <>
      <AbsoluteFill style={{ clipPath: `inset(0px 0px ${1920 - GROUND - 6}px 0px)` }}>
        <Character id="pip" x={BUSH_X} y={GROUND + (1 - rise) * 300} size={0.85} mood={mood} pose={pose} look={look} holding={holding} face={face} at={at} />
      </AbsoluteFill>
      <Bush x={BUSH_X} y={GROUND + 30} scale={1.8} />
    </>
  );

const Garden: React.FC<{ time?: Time }> = ({ time = "day" }) => <Backdrop place="garden" time={time} />;

/** The bouncy ball flying out from behind the bush, BONK into the pot, bouncing away. f0 = local frame it starts. */
const BALL_F = [0, 9, 22, 34, 46];
const ballPos = (t: number) => ({
  x: interpolate(t, BALL_F, [900, 720, 790, 820, 830], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
  y: interpolate(t, BALL_F, [820, 960, 1200, 1130, 1205], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
});

// 0  HOOK (Question): "Bonk! Oh no... who knocked over Mimi's flower pot?"
const S0 = () => {
  const { at, frame } = useLine();
  const hit = 9;
  const b = ballPos(frame);
  const tip = ease(frame, hit, 20);
  return (
    <>
      <Garden />
      <BushPip rise={0.02} mood="surprised" look={[-1, 0.3]} />
      <SunPot x={PX} tilt={-90 * tip + Math.sin(tip * Math.PI) * 6} />
      <Icon name="ball" x={b.x} y={b.y} size={150} color="#3b82f6" rotate={frame * 9} />
      <Show at={hit}><Shake at={hit} dur={24} amount={12}><Txt x={420} y={560} size={140} color="#2563eb" stroke rotate={-8}>BONK!</Txt></Shake></Show>
      <Txt x={540} y={330} size={110} bg="#8b5cf6" at={at("who")}>Who?</Txt>
      <Show at={at("pot")}><Pop at={at("pot")}><Txt x={900} y={760} size={120} color="#7c3aed" stroke>?</Txt></Pop></Show>
    </>
  );
};

// 1  "It was Pip's bouncy ball. Crack! The pot split in two."  (Pip pops up from behind the bush)
const S1 = () => {
  const { at, frame } = useLine();
  const rise = ease(frame, at("pips"), 14), cr = at("crack");
  return (
    <>
      <Garden />
      <BushPip rise={rise} mood={frame >= cr ? "surprised" : "worried"} pose={frame >= cr ? "cover" : "idle"} look={[-1, 0.5]} />
      <SunPot x={PX} tilt={-90} crack={ease(frame, cr, 10)} spill={ease(frame, cr, 14)} />
      <Icon name="ball" x={830} y={1205} size={150} color="#3b82f6" />
      <Sparkles x={830} y={1190} at={at("ball")} spread={110} count={5} color="#3b82f6" />
      <Txt x={540} y={330} size={84} bg="#3b82f6" at={at("ball")}>Pip's ball!</Txt>
      <Show at={cr}><Shake at={cr} dur={22} amount={12}><Txt x={380} y={640} size={140} color="#dc2626" stroke rotate={-6}>CRACK!</Txt></Shake></Show>
    </>
  );
};

// 2  "Inside was Mimi's sunflower. She grew it from one tiny seed."  (then a soft memory: Mimi growing it)
const S2 = () => {
  const { at, dur, frame } = useLine();
  const mem = at("she"), grew = at("grew");
  const grow = interpolate(frame, [grew, dur - 12], [0.02, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <Show until={mem}>
        <Garden />
        <Bush x={BUSH_X} y={GROUND + 30} scale={1.8} />
        <SunPot x={PX} tilt={-90} crack={1} spill={1} />
        <Sparkles x={170} y={1230} at={at("sunflower")} spread={140} color={SUN} />
        <Txt x={540} y={420} size={88} bg={SUN} at={at("sunflower")}>Mimi's sunflower</Txt>
      </Show>
      <Show at={mem}>
        <Garden />
        <AbsoluteFill style={{ background: "#fef3c7", opacity: 0.4 }} />
        <Cloud x={70} y={250} scale={0.7} color="#fde68a" />
        <Character id="mimi" x={300} y={GROUND} size={0.9} mood={grow > 0.9 ? "excited" : "happy"} pose={grow > 0.9 ? "cheer" : "open"} look={[1, 0.3]} />
        <SunPot x={720} grow={grow} s={1.15} />
        <Sparkles x={720} y={1180} at={at("seed")} spread={120} color={SUN} count={6} />
        <Txt x={540} y={330} size={84} bg="#f472b6" at={mem}>Before...</Txt>
        <Txt x={700} y={500} size={84} bg="#a16207" at={at("tiny")}>tiny seed</Txt>
      </Show>
    </>
  );
};

// 3  Pip: "Uh-oh. Mimi loves that sunflower."
const S3 = () => {
  const { at, sec } = useLine();
  return (
    <>
      <Garden />
      <BushPip rise={1} mood="worried" pose="cover" look={[-1, 0.6]} />
      <SunPot x={PX} tilt={-90} crack={1} spill={1} />
      <Txt x={300} y={330} size={120} color="#7c3aed" stroke rotate={-6} at={sec(0.05)}>Uh-oh!</Txt>
      <Bubble x={520} y={580} thought tail="down-right" at={at("loves")}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}><Glyph name="heart" size={150} color="#f43f5e" /><Glyph name="sunflower" size={200} color="#facc15" /></div>
      </Bubble>
    </>
  );
};

// 4  "Pip wanted to hop away and hide."  (Pip ducks behind the bush... but only the ears hide)
const S4 = () => {
  const { at, frame } = useLine();
  const duck = ease(frame, at("hide"), 12);
  return (
    <>
      <Garden />
      <BushPip rise={1 - duck * 0.75} mood="worried" look={[-1, 0.1]} />
      <SunPot x={PX} tilt={-90} crack={1} spill={1} />
      <Show at={at("hop")}><Shake at={at("hop")} dur={30} amount={6}><Txt x={430} y={380} size={110} bg="#64748b">Hide...?</Txt></Shake></Show>
      <Float amp={8}><Icon name="drop" x={720} y={720} size={80} color="#38bdf8" at={at("wanted")} /></Float>
    </>
  );
};

// 5  Mimi: "Oh no! My sunflower! Who did this?"  (Pip still peeking from behind the bush)
const S5 = () => {
  const { at, frame } = useLine();
  return (
    <>
      <Garden />
      <Move at={0} dur={18} by={[200, 0]}>
        <Character id="mimi" x={150} y={GROUND} size={0.9} mood={frame >= at("sunflower") ? "sad" : "surprised"} pose={frame >= at("who") ? "open" : "cover"} look={[0.2, 0.9]} />
      </Move>
      <BushPip rise={0.25} mood="worried" look={[-1, 0.2]} />
      <SunPot x={PX} tilt={-90} crack={1} spill={1} />
      <Txt x={500} y={360} size={92} bg="#8b5cf6" at={at("who")}>Who did this?</Txt>
    </>
  );
};

// 6  "Pip's tummy felt wobbly. But Pip took a big breath."
const S6 = () => {
  const { at, frame } = useLine();
  const br = at("breath");
  const wob = frame >= at("wobbly") && frame < br ? Math.sin(frame / 2.2) * 6 : 0;
  const breathe = 1 + 0.06 * Math.sin(Math.min(1, ease(frame, br, 30)) * Math.PI);
  return (
    <>
      <Garden />
      <AbsoluteFill style={{ transform: `translateX(${wob}px) scale(${breathe})`, transformOrigin: "540px 1250px" }}>
        <Character id="pip" x={540} y={GROUND} size={1.05} mood={frame >= br ? "neutral" : "worried"} pose={frame >= br ? "open" : "hold"} look={frame >= br ? [0, -0.4] : [0, 0.6]} />
      </AbsoluteFill>
      <Show at={at("tummy")} until={br}>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          {[0, 1].map((i) => <path key={i} d={`M${370 + i * 280} ${1010 + Math.sin(frame / 3 + i) * 10} q20 -24 40 0 t40 0`} fill="none" stroke="#a855f7" strokeWidth={8} strokeLinecap="round" />)}
        </svg>
      </Show>
      <Txt x={540} y={360} size={96} color="#a855f7" stroke rotate={Math.sin(frame / 4) * 5} at={at("wobbly")} out={br}>wobbly...</Txt>
      <Txt x={540} y={360} size={90} bg="#0ea5e9" at={br}>Big breath...</Txt>
      <Show at={br}><Cloud x={700} y={560} scale={0.45 + 0.3 * ease(frame, br, 30)} color="#e0f2fe" /></Show>
    </>
  );
};

// 7  Pip: "It was me, Mimi. My ball hit your pot. I'm so sorry."
const S7 = () => {
  const { at, frame } = useLine();
  const sorry = at("sorry");
  return (
    <>
      <Garden />
      <Character id="pip" x={300} y={GROUND} size={0.9} mood={frame >= sorry ? "sad" : "worried"} pose="hold" holding="ball" look={[1, -0.2]} />
      <Character id="mimi" x={770} y={GROUND} size={0.9} mood={frame >= at("me") ? "surprised" : "sad"} face="left" look={[-1, 0]} />
      <Txt x={300} y={400} size={84} bg="#64748b" at={at("me")} out={sorry}>It was me.</Txt>
      <Txt x={540} y={380} size={104} bg="#ec4899" at={sorry}>I'm so sorry.</Txt>
    </>
  );
};

// 8  Mimi: "It was my favorite pot..."
const S8 = () => {
  const { at } = useLine();
  return (
    <>
      <Garden />
      <Character id="pip" x={230} y={GROUND} size={0.85} mood="sad" look={[1, -0.1]} />
      <Character id="mimi" x={790} y={GROUND} size={0.9} mood="sad" face="left" look={[-0.4, 0.9]} />
      <SunPot x={PX} tilt={-90} crack={1} spill={1} />
      <Bubble x={720} y={520} thought tail="down-right" at={at("favorite")}><Glyph name="heart" size={130} color="#f472b6" /></Bubble>
      <Move at={at("pot") + 6} dur={40} by={[0, 120]}><Icon name="drop" x={760} y={820} size={46} color="#38bdf8" at={at("pot")} out={at("pot") + 40} /></Move>
    </>
  );
};

// 9  Pip: "Wait! I can help fix it. I have an idea!"
const S9 = () => {
  const { at, sec, frame } = useLine();
  const idea = at("idea");
  return (
    <>
      <Garden />
      <Character id="pip" x={320} y={GROUND} size={0.92} mood={frame >= idea ? "excited" : "happy"} pose={frame >= idea ? "cheer" : "point"} look={[1, -0.3]} jump={idea} />
      <Character id="mimi" x={780} y={GROUND} size={0.88} mood={frame >= at("help") ? "surprised" : "sad"} face="left" look={[-1, 0]} />
      <Txt x={320} y={330} size={110} color="#16a34a" stroke rotate={-6} at={sec(0.05)}>Wait!</Txt>
      <Txt x={640} y={470} size={88} bg="#16a34a" at={at("help")}>Help fix it!</Txt>
      <Pop at={idea}><Icon name="bulb" x={320} y={640} size={170} color="#facc15" /></Pop>
      <Sparkles x={320} y={640} at={idea} spread={130} />
    </>
  );
};

// 10  "Pip hopped home and came back with an old red rain boot."
const S10 = () => {
  const { at, frame } = useLine();
  const out = at("hopped"), back = at("came");
  const goneX = interpolate(frame, [out, out + 26], [600, 1300], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const backX = interpolate(frame, [back, back + 26], [1300, 680], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const returning = frame >= back;
  return (
    <>
      <Garden />
      <Character id="mimi" x={260} y={GROUND} size={0.88} mood={frame >= at("boot") ? "surprised" : "thinking"} look={[1, -0.1]} />
      {returning
        ? <Character id="pip" x={backX} y={GROUND} size={0.9} mood="excited" pose="hold" holding="boot" face="left" look={[-1, 0]} walk={frame < back + 26} />
        : <Character id="pip" x={goneX} y={GROUND} size={0.9} mood="happy" face="right" walk jump={out} />}
      <Txt x={760} y={380} size={92} bg="#f59e0b" at={out} out={back}>Hop, hop!</Txt>
      <Pop at={at("boot")}><Icon name="boot" x={470} y={640} size={280} color="#ef4444" rotate={-8} /></Pop>
      <Sparkles x={470} y={640} at={at("boot")} spread={170} />
      <Txt x={540} y={360} size={92} bg="#ef4444" at={at("rain")}>Rain boot!</Txt>
    </>
  );
};

// 11  "Together, they filled the boot with soil and tucked the sunflower in."
const S11 = () => {
  const { at, frame } = useLine();
  const fill = ease(frame, at("filled"), Math.max(12, at("soil") + 16 - at("filled")));
  const t = ease(frame, at("tucked"), 26);
  const bx = interpolate(t, [0, 1], [560, 509]), by = interpolate(t, [0, 1], [1330, 877]), rot = interpolate(t, [0, 1], [-90, 0]);
  return (
    <>
      <Garden />
      <Character id="pip" x={190} y={GROUND} size={0.85} mood="happy" pose="hold" look={[1, 0.2]} />
      <Character id="mimi" x={890} y={GROUND} size={0.85} mood="happy" pose="hold" face="left" look={[-1, 0.2]} />
      <BootPlanter x={540} s={1.25} fill={fill}>
        <Plant bx={bx} by={by} rot={rot} h={300} k={1.2} />
      </BootPlanter>
      {[0, 1, 2, 3, 4].map((i) => (
        <Move key={i} at={at("filled") + i * 5} dur={18} by={[0, 150]}>
          <svg style={{ position: "absolute", left: 460 + i * 30, top: 640, opacity: frame >= at("filled") + i * 5 && frame < at("soil") + 20 ? 1 : 0 }} width={24} height={24}><circle cx={12} cy={12} r={11} fill="#7c4a1e" /></svg>
        </Move>
      ))}
      <Txt x={540} y={330} size={100} bg="#16a34a" at={0}>Together!</Txt>
      <Sparkles x={509} y={580} at={at("sunflower")} spread={220} color={SUN} />
    </>
  );
};

/** The finished sunflower boot (used in 12 and 13). */
const SunBoot: React.FC<{ x?: number; y?: number; s?: number }> = ({ x = 540, y = GROUND + 40, s = 1.25 }) => (
  <BootPlanter x={x} y={y} s={s}>
    <Float amp={4}><Plant bx={x - 25 * s} by={y - 330 * s} h={240 * s} k={0.96 * s} /></Float>
  </BootPlanter>
);

// 12  Mimi: "A sunflower in a boot! It's the best pot ever! Thank you, Pip!"
const S12 = () => {
  const { at, frame } = useLine();
  const best = at("best");
  return (
    <>
      <Garden />
      <SunBoot />
      <Character id="pip" x={190} y={GROUND} size={0.85} mood={frame >= at("thank") ? "excited" : "happy"} look={[1, -0.1]} />
      <Character id="mimi" x={890} y={GROUND} size={0.88} mood="excited" pose={frame >= best ? "cheer" : "open"} face="left" look={[-1, -0.2]} jump={best} />
      <Txt x={540} y={330} size={96} bg={SUN} at={best}>Best pot ever!</Txt>
      <Sparkles x={509} y={600} at={at("boot")} spread={240} color={SUN} />
      <Hearts x={540} y={1000} at={at("thank")} count={6} />
    </>
  );
};

// 13  The lesson: "Saying sorry is good. Helping fix it is even better!"  (garden at sunset)
const S13 = () => {
  const { at } = useLine();
  return (
    <>
      <Garden time="sunset" />
      <SunBoot s={1.05} y={GROUND + 30} />
      <Character id="pip" x={210} y={GROUND} size={0.85} mood="happy" pose="hold" look={[1, -0.1]} />
      <Character id="mimi" x={870} y={GROUND} size={0.85} mood="happy" pose="hold" face="left" look={[-1, -0.1]} />
      <Txt x={540} y={290} size={92} bg="#ec4899" at={at("sorry")}>Say sorry...</Txt>
      <Txt x={540} y={440} size={120} color="#db2777" stroke at={at("helping")}>HELP FIX IT!</Txt>
      <Hearts x={540} y={880} at={at("better")} count={6} />
      <Sparkles x={540} y={420} at={at("better")} spread={380} color={SUN} />
    </>
  );
};

// 14  Question to the viewer, back at the opening picture: the pot is whole again, Pip pops up with the ball,
//     then ducks behind the bush (loops into "Bonk!").
const S14 = () => {
  const { at, sec, frame } = useLine();
  const duck = ease(frame, at("knocked"), 18);
  return (
    <>
      <Garden />
      <BushPip rise={Math.max(0.02, 1 - duck)} mood={duck > 0.5 ? "surprised" : "happy"} pose={duck > 0.3 ? "hold" : "wave"} holding="ball" look={duck > 0.3 ? [-1, 0.3] : [0, 0.3]} />
      <SunPot x={PX} />
      <Txt x={540} y={330} size={110} bg="#8b5cf6" at={sec(0.05)}>And YOU?</Txt>
    </>
  );
};

export default episode({
  id: "e06",
  timing,
  world: "story",
  accent: SUN,
  flags: { pastel: true },
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14],
});
