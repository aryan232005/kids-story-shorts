// e10: Fizz and the Christmas Sled  (teamwork: on a Christmas trip the sled gets stuck in deep snow; Fizz wants to run ahead
// alone to see the giant tree light up, stops after three steps, comes back, and they all pull together and arrive just in time).
// Places: a snowy forest path at sunset, the village square at night with the giant Christmas tree. Hook: Problem.
// Style: storybook bright. 1.5-minute episode (requested by Aryan).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import timing from "../timing/e10.json";
import {
  episode, useLine, Sky, Hills, House, Character, Icon, Txt, Bubble, Glyph, Arrow, Sparkles, Hearts, Mark,
  Move, Shake, Show, Pop, Float, ease, GROUND,
} from "../kit";
import type { Mood, Pose } from "../kit";

type Who = Partial<{ x: number; size: number; mood: Mood; pose: Pose; look: [number, number]; face: "left" | "right"; holding: string; walk: boolean; jump: number; at: number }>;

/** Gently falling snowflakes. */
const Snow: React.FC<{ at?: number; count?: number; speed?: number }> = ({ at = 0, count = 34, speed = 1 }) => {
  const f = useCurrentFrame(); const p = ease(f, at, 20); if (p <= 0) return null;
  return (
    <AbsoluteFill style={{ opacity: p, pointerEvents: "none" }}>
      {Array.from({ length: count }, (_, i) => {
        const r = 6 + (i % 4) * 3;
        const y = ((f * (1.3 + (i % 5) * 0.3) * speed + i * 173) % 1460) - 30;
        const x = ((i * 211) % 1080) + Math.sin(f / 30 + i) * 22;
        return <div key={i} style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: "50%", background: "white", opacity: 0.9, boxShadow: "0 0 6px #e0f2fe" }} />;
      })}
    </AbsoluteFill>
  );
};

/** Snow over the hills and the ground. night = bluer, darker snow. */
const SnowCover: React.FC<{ night?: boolean }> = ({ night }) => {
  const G = GROUND;
  const [far, near, ground] = night ? ["#94a3b8", "#cbd5e1", "#b6c6dc"] : ["#f1f5f9", "#f8fafc", "#e0f2fe"];
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <path d="M-50 1110 Q200 950 470 1070 Q760 930 1130 1050 V1920 H-50 Z" fill={far} opacity={0.9} />
      <path d={`M-50 ${G - 64} Q300 ${G - 174} 600 ${G - 74} Q860 ${G - 144} 1130 ${G - 84} V1920 H-50 Z`} fill={near} />
      <rect x={-50} y={G - 20} width={1180} height={700} fill={ground} />
      <path d={`M-50 ${G - 20} Q540 ${G - 50} 1130 ${G - 20} V${G + 10} H-50 Z`} fill={near} />
    </svg>
  );
};

/** A pine tree with snow on its tips. y = base of the trunk. */
const SnowPine: React.FC<{ x: number; y?: number; scale?: number; night?: boolean }> = ({ x, y = GROUND - 20, scale = 1, night }) => (
  <svg style={{ position: "absolute", left: x - 150 * scale, top: y - 400 * scale, overflow: "visible" }} width={300 * scale} height={400 * scale} viewBox="0 0 300 400">
    <rect x={135} y={320} width={30} height={80} fill="#78350f" />
    {[0, 1, 2].map((k) => (
      <g key={k}>
        <path d={`M150 ${20 + k * 90} L${40 - k * 10} ${170 + k * 90} H${260 + k * 10} Z`} fill={night ? ["#14532d", "#14532d", "#052e16"][k] : ["#15803d", "#166534", "#14532d"][k]} />
        <path d={`M150 ${20 + k * 90} L${118 - k * 8} ${62 + k * 90} H${182 + k * 8} Z`} fill="white" />
        <rect x={40 - k * 10} y={163 + k * 90} width={220 + k * 20} height={13} rx={6} fill="white" />
      </g>
    ))}
  </svg>
);

/** The snowy forest path at sunset. scroll = trees slide left (walking). nightAt = sky fades to a starry night. */
const Path: React.FC<{ scroll?: number; nightAt?: number }> = ({ scroll = 0, nightAt }) => {
  const f = useCurrentFrame();
  const night = nightAt === undefined ? 0 : ease(f, nightAt, 50);
  const off = (x0: number, span = 1400) => ((((x0 - f * scroll) % span) + span) % span) - 200;
  return (
    <>
      <Sky time="sunset" clouds={2} />
      {night > 0 && <AbsoluteFill style={{ opacity: night }}><Sky time="night" clouds={0} /></AbsoluteFill>}
      <Hills time="sunset" />
      <SnowCover />
      <SnowPine x={scroll ? off(500) : 300} y={GROUND - 160} scale={0.5} />
      <SnowPine x={scroll ? off(1150) : 770} y={GROUND - 150} scale={0.55} />
      <SnowPine x={scroll ? off(160) : 60} scale={1.1} />
      <SnowPine x={scroll ? off(900) : 1010} scale={1.0} />
      {night > 0 && <AbsoluteFill style={{ background: "#1e1b4b", opacity: night * 0.28 }} />}
      <Snow count={28} />
    </>
  );
};

const LIGHT = ["#ef4444", "#facc15", "#3b82f6"];

/** The giant Christmas tree. Bulbs light up per colour (red, gold, blue) at the given frames; star at starAt. */
const BigTree: React.FC<{ x?: number; base?: number; scale?: number; lit?: number; red?: number; gold?: number; blue?: number; star?: number }> =
  ({ x = 540, base = GROUND - 30, scale = 1, lit = Infinity, red = Infinity, gold = Infinity, blue = Infinity, star = Infinity }) => {
    const f = useCurrentFrame();
    const H = 860 * scale, W = 600 * scale, y0 = base - H;
    const on = [red, gold, blue];
    const green = f >= lit ? ["#16a34a", "#15803d", "#166534", "#14532d"] : ["#14532d", "#14532d", "#052e16", "#052e16"];
    const starOn = f >= star;
    return (
      <>
        {starOn && <div style={{ position: "absolute", left: x - 150 * scale, top: y0 - 150 * scale, width: 300 * scale, height: 300 * scale, borderRadius: "50%",
          background: "radial-gradient(circle, #fef08acc 0%, #fde04755 40%, transparent 70%)", transform: `scale(${1 + Math.sin(f / 10) * 0.06})` }} />}
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <rect x={x - 35 * scale} y={base - 90 * scale} width={70 * scale} height={90 * scale} fill="#78350f" />
          {[0, 1, 2, 3].map((k) => {
            const t = y0 + k * 0.2 * H, b = y0 + (0.3 + k * 0.2) * H, w = W * Math.min(0.5, 0.22 + k * 0.1);
            const n = 4 + k * 2;
            return (
              <g key={k}>
                <path d={`M${x} ${t} L${x - w} ${b} H${x + w} Z`} fill={green[k]} />
                <path d={`M${x} ${t} L${x - 26 * scale - k * 6 * scale} ${t + 40 * scale} H${x + 26 * scale + k * 6 * scale} Z`} fill="white" opacity={0.9} />
                <rect x={x - w} y={b - 10 * scale} width={2 * w} height={12 * scale} rx={6 * scale} fill="white" opacity={0.85} />
                {Array.from({ length: n }, (_, i) => {
                  const u = n === 1 ? 0.5 : i / (n - 1);
                  const bx = x - w * 0.8 + u * w * 1.6;
                  const by = b - 34 * scale + Math.sin(u * Math.PI) * 10 * scale - (1 - Math.abs(u - 0.5) * 2) * 0;
                  const ci = (i + k) % 3; const isOn = f >= on[ci];
                  const tw = 0.6 + 0.4 * Math.sin(f / 7 + i * 1.7 + k);
                  return (
                    <g key={i}>
                      {isOn && <circle cx={bx} cy={by} r={26 * scale} fill={LIGHT[ci]} opacity={0.35 * tw} />}
                      <circle cx={bx} cy={by} r={12 * scale} fill={isOn ? LIGHT[ci] : "#334155"} stroke={isOn ? "white" : "#1e293b"} strokeWidth={2.5 * scale} />
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>
        <Icon name="star" x={x} y={y0 - 6 * scale} size={140 * scale} color={starOn ? "#facc15" : "#a8a29e"} rotate={starOn ? Math.sin(f / 15) * 5 : 0} />
      </>
    );
  };

/** The village square at night: snowy houses with warm windows, the giant tree in the middle. */
const Village: React.FC<{ tree?: React.ComponentProps<typeof BigTree> }> = ({ tree = {} }) => (
  <>
    <Sky time="night" clouds={0} />
    <Hills time="night" />
    <SnowCover night />
    <House x={130} scale={0.75} light color="#fde68a" roof="#b91c1c" />
    <House x={950} scale={0.7} light color="#bfdbfe" roof="#7c3aed" />
    <BigTree scale={0.82} {...tree} />
    <Snow count={22} speed={0.7} />
  </>
);

const SX = 430; // sled centre
/** The wooden sled, Tula riding with a pile of presents. stuck = deep snow drift over the runners. */
const Sled: React.FC<{ stuck?: boolean; tula?: Who; gifts?: boolean; giftsAt?: number; shake?: number }> = ({ stuck, tula, gifts = true, giftsAt = 0, shake }) => {
  const G = GROUND, x = SX;
  const f = useCurrentFrame();
  const dx = shake !== undefined && f >= shake && f < shake + 24 ? Math.sin((f - shake) * 1.6) * 6 : 0;
  return (
    <AbsoluteFill style={{ transform: `translateX(${dx}px)` }}>
      {gifts && <>
        <Icon name="gift" x={x + 95} y={G - 158} size={120} color="#ef4444" at={giftsAt} />
        <Icon name="gift" x={x + 105} y={G - 250} size={86} color="#22c55e" at={giftsAt + 6} />
        <Icon name="gift" x={x + 170} y={G - 140} size={74} color="#a855f7" at={giftsAt + 12} />
      </>}
      {tula && <Character id="tula" x={x - 80} y={G - 96} size={0.6} mood="happy" look={[0.4, 0]} {...tula} />}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {[-150, -20, 110].map((s) => <rect key={s} x={x + s - 7} y={G - 72} width={14} height={58} fill="#92400e" />)}
        <path d={`M${x - 205} ${G - 15} H${x + 170} Q${x + 232} ${G - 15} ${x + 226} ${G - 72}`} fill="none" stroke="#7c2d12" strokeWidth={12} strokeLinecap="round" />
        <rect x={x - 205} y={G - 102} width={400} height={34} rx={10} fill="#b45309" stroke="#7c2d12" strokeWidth={6} />
        <path d={`M${x - 150} ${G - 96} V${G - 74} M${x - 50} ${G - 96} V${G - 74} M${x + 50} ${G - 96} V${G - 74} M${x + 150} ${G - 96} V${G - 74}`} stroke="#7c2d12" strokeWidth={4} opacity={0.6} />
        {stuck && <>
          <path d={`M${x - 290} ${G + 20} Q${x - 260} ${G - 70} ${x - 120} ${G - 62} Q${x} ${G - 90} ${x + 120} ${G - 64} Q${x + 230} ${G - 130} ${x + 320} ${G - 40} Q${x + 340} ${G + 10} ${x + 300} ${G + 24} Z`} fill="white" stroke="#7dd3fc" strokeWidth={6} strokeLinejoin="round" />
          <path d={`M${x - 220} ${G - 30} Q${x - 120} ${G - 46} ${x - 20} ${G - 34} M${x + 170} ${G - 70} Q${x + 240} ${G - 96} ${x + 290} ${G - 46}`} fill="none" stroke="#bae6fd" strokeWidth={8} strokeLinecap="round" />
        </>}
      </svg>
    </AbsoluteFill>
  );
};

/** Rope from the front of the sled to a puller's hands. */
const Rope: React.FC<{ to?: [number, number] }> = ({ to = [770, 1010] }) => {
  const ax = SX + 226, ay = GROUND - 72;
  return <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
    <path d={`M${ax} ${ay} Q${(ax + to[0]) / 2} ${Math.max(ay, to[1]) + 30} ${to[0]} ${to[1]}`} fill="none" stroke="#a16207" strokeWidth={8} strokeLinecap="round" />
  </svg>;
};

/** The stuck-sled picture: Pip pushes at the back, Bobo pulls the rope at the front, Tula rides. Fizz optional (pulling too). */
const Team: React.FC<{ stuck?: boolean; bobo?: Who; pip?: Who; tula?: Who; fizz?: Who | false; shake?: number }> = ({ stuck = true, bobo = {}, pip = {}, tula = {}, fizz = false, shake }) => (
  <>
    <Sled stuck={stuck} tula={tula} shake={shake} />
    <Character id="pip" x={120} y={GROUND} size={0.66} mood="worried" pose="open" look={[1, 0]} {...pip} />
    <Rope />
    <Character id="bobo" x={850} y={GROUND} size={0.86} mood="worried" pose="hold" look={[1, -0.1]} {...bobo} />
    {fizz && <Character id="fizz" x={660} y={GROUND} size={0.7} mood="happy" pose="hold" look={[1, -0.1]} {...fizz} />}
  </>
);

// The opening picture (also the last line's picture, for a seamless loop).
const Opening: React.FC<{ mood?: Mood }> = ({ mood = "worried" }) => (
  <>
    <Path />
    <Team bobo={{ mood }} pip={{ mood }} tula={{ mood: mood === "worried" ? "surprised" : "happy" }} />
  </>
);

// 0  HOOK (Problem): "Oh no! The sled was stuck in the deep, deep snow!"
const S0 = () => {
  const { at, sec } = useLine();
  return (
    <>
      <Opening />
      <Show at={sec(0.05)}><Shake at={sec(0.05)} dur={24} amount={8}><Txt x={330} y={330} size={120} color="#dc2626" stroke rotate={-6}>Oh no!</Txt></Shake></Show>
      <Txt x={700} y={520} size={110} bg="#0ea5e9" rotate={5} at={at("stuck")}>STUCK!</Txt>
      <Sparkles x={720} y={1180} at={at("deep", 1)} color="white" spread={160} />
    </>
  );
};

// 1  "Fizz, Bobo, Pip and Tula were on a Christmas trip."
const S1 = () => {
  const { at } = useLine();
  const cast: [string, number, number, string][] = [["fizz", 190, 0.78, "fizz"], ["bobo", 420, 0.85, "bobo"], ["pip", 650, 0.72, "pip"], ["tula", 860, 0.62, "tula"]];
  return (
    <>
      <Path />
      {cast.map(([id, x, s, w]) => <Character key={id} id={id} x={x} y={GROUND} size={s} mood="excited" pose="wave" look={[0, 0.2]} at={at(w) - 4} jump={at(w)} />)}
      <Txt x={540} y={330} size={100} bg="#dc2626" at={at("christmas")}>Christmas trip!</Txt>
      <Sparkles x={540} y={330} at={at("trip")} spread={300} />
    </>
  );
};

// 2  "They were going to the village to see the giant Christmas tree."
const S2 = () => {
  const { at } = useLine();
  return (
    <>
      <Path />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><rect x={800} y={880} width={26} height={GROUND - 870} fill="#78350f" /></svg>
      <Txt x={815} y={870} size={72} bg="#92400e" at={at("village")}>Village →</Txt>
      <Character id="fizz" x={250} y={GROUND} size={0.85} mood="excited" pose="point" look={[1, -0.3]} />
      <Character id="pip" x={510} y={GROUND} size={0.72} mood="happy" look={[1, -0.3]} />
      <Bubble x={470} y={430} thought tail="down-left" at={at("giant")}><Glyph name="xmastree" size={230} /></Bubble>
    </>
  );
};

// 3  "Tula rode on the sled with a pile of presents."
const S3 = () => {
  const { at } = useLine();
  return (
    <>
      <Path />
      <Sled tula={{ at: at("tula") - 4, mood: "happy", look: [0.4, -0.2], jump: at("rode") }} giftsAt={at("presents")} />
      <Txt x={540} y={400} size={96} bg="#16a34a" at={at("rode")}>Tula's ride!</Txt>
      <Txt x={660} y={600} size={84} color="#dc2626" stroke rotate={6} at={at("presents")}>Presents!</Txt>
      <Sparkles x={600} y={1060} at={at("presents")} spread={170} />
    </>
  );
};

// 4  Fizz: "Hurry! The tree lights up tonight. We can't be late!"
const S4 = () => {
  const { at, sec } = useLine();
  return (
    <>
      <Path />
      <Character id="fizz" x={330} y={GROUND} size={0.95} mood="excited" pose="point" look={[1, -0.2]} />
      <Show at={sec(0.02)}><Shake at={sec(0.02)} dur={22} amount={8}><Txt x={330} y={330} size={120} color="#ea580c" stroke rotate={-6}>HURRY!</Txt></Shake></Show>
      <Txt x={780} y={500} size={84} bg="#7c3aed" at={at("tonight")}>Tonight!</Txt>
      <Icon name="clock" x={780} y={760} size={240} color="#0ea5e9" at={at("late")} />
    </>
  );
};

// 5  "Bobo pulled the rope. Pip pushed. Heave, heave!"
const S5 = () => {
  const { at, frame } = useLine();
  const pull = at("pulled"), push = at("pushed"), h1 = at("heave", 1), h2 = at("heave", 2);
  return (
    <>
      <Path />
      <Team shake={h1} bobo={{ mood: frame >= pull ? "worried" : "neutral", look: [1, -0.4] }} pip={{ mood: frame >= push ? "worried" : "neutral" }} tula={{ mood: "neutral" }} />
      <Txt x={810} y={560} size={80} bg="#c08457" at={pull} out={h1}>Pull!</Txt>
      <Txt x={200} y={640} size={80} bg="#ec4899" at={push} out={h1}>Push!</Txt>
      <Show at={h1}><Shake at={h1} dur={20} amount={10}><Txt x={330} y={360} size={110} color="#b45309" stroke rotate={-6}>HEAVE!</Txt></Shake></Show>
      <Show at={h2}><Shake at={h2} dur={20} amount={10}><Txt x={760} y={460} size={110} color="#b45309" stroke rotate={6}>HEAVE!</Txt></Shake></Show>
    </>
  );
};

// 6  "But the sled didn't move. Not one tiny bit."
const S6 = () => {
  const { at, frame } = useLine();
  return (
    <>
      <Path />
      <Team bobo={{ mood: frame >= at("not") ? "sad" : "worried" }} pip={{ mood: frame >= at("not") ? "sad" : "worried" }} tula={{ mood: "worried" }} />
      <Mark kind="cross" x={720} y={1160} size={170} at={at("move")} />
      <Txt x={540} y={360} size={92} bg="#64748b" at={at("not")}>Not one bit!</Txt>
    </>
  );
};

// 7  Fizz: "I'm the fastest. I'll run ahead and see the lights first!"
const S7 = () => {
  const { at, frame } = useLine();
  return (
    <>
      <Path />
      <Character id="fizz" x={340} y={GROUND} size={0.95} mood="excited" pose={frame >= at("run") ? "point" : "cheer"} look={[1, -0.2]} />
      <Txt x={340} y={330} size={104} bg="#ea580c" rotate={-5} at={at("fastest")}>Fastest!</Txt>
      <Arrow from={[600, 1080]} to={[930, 1080]} at={at("ahead")} color="#ea580c" width={14} dashed />
      <Bubble x={720} y={560} thought tail="down-left" at={at("lights")}><Glyph name="xmastree" size={190} /></Bubble>
    </>
  );
};

// 8  "Fizz took three quick steps. Then he stopped and looked back."
const S8 = () => {
  const { at, frame } = useLine();
  const go = at("took"), stop = at("stopped"), back = at("looked");
  const p = Math.min(1, Math.max(0, (frame - go) / Math.max(1, stop - go)));
  const x = 300 + p * 330;
  const steps = [0.33, 0.66, 1];
  return (
    <>
      <Path />
      {steps.map((s, k) => p >= s && <svg key={k} width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><ellipse cx={300 + s * 330 - 70} cy={GROUND + 30 + (k % 2) * 16} rx={20} ry={9} fill="#94a3b8" /></svg>)}
      <Character id="fizz" x={x} y={GROUND} size={0.9} mood={frame >= back ? "thinking" : "excited"} walk={frame >= go && frame < stop} face={frame >= back ? "left" : "right"} look={frame >= back ? [-1, 0] : [1, 0]} />
      <Txt x={540} y={360} size={88} color="#ea580c" stroke at={at("three")}>1, 2, 3...</Txt>
      <Bubble x={420} y={560} thought tail="down-right" size={110} at={back}>...?</Bubble>
    </>
  );
};

// 9  "Bobo was puffing. Pip's ears drooped. And Tula was getting chilly."
const S9 = () => {
  const { at, frame } = useLine();
  const puff = at("puffing"), ears = at("ears"), chill = at("chilly");
  return (
    <>
      <Path />
      <Team bobo={{ mood: frame >= puff ? "sleepy" : "worried", pose: "idle" }} pip={{ mood: frame >= ears ? "sad" : "worried", pose: "idle" }}
        tula={{ mood: frame >= chill ? "worried" : "neutral" }} shake={chill} />
      <Txt x={820} y={560} size={80} color="#475569" stroke at={puff}>puff, puff</Txt>
      <Txt x={190} y={640} size={80} bg="#ec4899" at={ears}>droopy...</Txt>
      <Show at={chill}><Shake at={chill} dur={30} amount={8}><Txt x={470} y={420} size={100} color="#0ea5e9" stroke>Brrr!</Txt></Shake></Show>
    </>
  );
};

// 10  Fizz: "Seeing the lights won't be fun without my friends."
const S10 = () => {
  const { at } = useLine();
  return (
    <>
      <Path />
      <Character id="fizz" x={540} y={GROUND} size={0.95} mood="sad" face="left" look={[-0.6, 0.3]} />
      <Txt x={540} y={330} size={96} bg="#64748b" at={at("fun")}>Not fun...</Txt>
      <Bubble x={420} y={520} thought tail="down-right" at={at("friends")}><Glyph name="heart" size={150} color="#f43f5e" /></Bubble>
    </>
  );
};

// 11  "So Fizz ran back and grabbed the rope too."
const S11 = () => {
  const { at, frame } = useLine();
  const ran = at("ran"), grab = at("grabbed");
  const p = Math.min(1, Math.max(0, (frame - ran) / Math.max(1, grab - ran)));
  return (
    <>
      <Path />
      <Team fizz={{ x: 1150 - p * 490, mood: "excited", walk: p > 0 && p < 1, face: frame >= grab ? "right" : "left", look: frame >= grab ? [1, -0.1] : [-1, 0], pose: frame >= grab ? "hold" : "idle" }}
        bobo={{ mood: frame >= grab ? "happy" : "surprised", look: [-1, 0] }} pip={{ mood: "surprised", pose: "idle" }} tula={{ mood: "happy" }} />
      <Txt x={660} y={560} size={92} bg="#ea580c" at={grab}>Grab!</Txt>
    </>
  );
};

// 12  Fizz: "Let's all pull together. Ready? One, two, three!"
const S12 = () => {
  const { at } = useLine();
  const nums: [string, number][] = [["1", 300], ["2", 540], ["3", 780]];
  const ws = [at("one"), at("two"), at("three")];
  return (
    <>
      <Path />
      <Team fizz={{ mood: "excited" }} bobo={{ mood: "happy" }} pip={{ mood: "happy" }} tula={{ mood: "excited" }} />
      <Txt x={540} y={540} size={84} bg="#16a34a" at={at("together")}>All together!</Txt>
      {nums.map(([n, x], k) => <Pop key={n} at={ws[k]}><Txt x={x} y={340} size={150} color="#7c3aed" stroke>{n}</Txt></Pop>)}
    </>
  );
};

// 13  "Heave-ho! Whoosh! The sled slid free and zipped across the snow!"
const S13 = () => {
  const { at, sec, frame } = useLine();
  const free = at("free"), w = at("whoosh");
  const go = ease(frame, free, 40) * 170;
  return (
    <>
      <Path />
      <AbsoluteFill style={{ transform: `translateX(${go}px)` }}>
        <Team stuck={frame < free} fizz={{ mood: "excited" }} bobo={{ mood: "excited" }} pip={{ mood: "excited" }} tula={{ mood: frame >= free ? "excited" : "happy" }} />
      </AbsoluteFill>
      {frame >= free && <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>{[0, 1, 2].map((k) => <path key={k} d={`M${40 + k * 20} ${1060 + k * 60} H${190 + k * 20}`} stroke="white" strokeWidth={10} strokeLinecap="round" opacity={0.85} />)}</svg>}
      <Txt x={330} y={340} size={100} color="#b45309" stroke rotate={-6} at={sec(0.02)} out={w}>Heave-ho!</Txt>
      <Show at={w}><Shake at={w} dur={24} amount={10}><Txt x={540} y={360} size={130} color="#0ea5e9" stroke rotate={-4}>WHOOSH!</Txt></Shake></Show>
      <Sparkles x={720} y={1180} at={free} color="white" spread={220} count={9} />
    </>
  );
};

// 14  "They pulled together, singing a jolly song all the way down the path."
const S14 = () => {
  const { at } = useLine();
  return (
    <>
      <Path scroll={3} />
      <Team stuck={false} fizz={{ mood: "happy", walk: true }} bobo={{ mood: "happy", walk: true }} pip={{ mood: "happy", walk: true, pose: "idle" }} tula={{ mood: "happy" }} />
      {[[300, 0], [560, 10], [820, 20]].map(([x, d]) => (
        <Float key={x} amp={16} speed={1.2}><Icon name="note" x={x} y={560} size={110} color={x === 560 ? "#db2777" : "#7c3aed"} at={at("singing") + d} /></Float>
      ))}
      <Txt x={540} y={360} size={96} bg="#db2777" at={at("jolly")}>La la la!</Txt>
    </>
  );
};

// 15  "The sky turned dark and starry. Then they saw the village!"
const S15 = () => {
  const { at, frame } = useLine();
  const v = at("village");
  return (
    <>
      <Path nightAt={at("dark")} />
      <House x={700} y={GROUND - 190} scale={0.42} light color="#fde68a" roof="#b91c1c" />
      <House x={860} y={GROUND - 200} scale={0.38} light color="#bfdbfe" roof="#7c3aed" />
      {frame >= v && <Icon name="xmastree" x={780} y={GROUND - 330} size={170} at={v} />}
      <Character id="fizz" x={170} y={GROUND} size={0.75} mood={frame >= v ? "excited" : "happy"} look={[1, -0.3]} />
      <Character id="pip" x={330} y={GROUND} size={0.62} mood={frame >= v ? "excited" : "happy"} look={[1, -0.3]} />
      <Character id="bobo" x={500} y={GROUND} size={0.78} mood={frame >= v ? "excited" : "happy"} look={[1, -0.3]} />
      <Txt x={540} y={340} size={92} bg="#4338ca" at={at("starry")}>Starry night</Txt>
      <Txt x={760} y={560} size={92} bg="#dc2626" at={v}>The village!</Txt>
    </>
  );
};

/** The four friends in a row in front of the tree, looking up. */
const Row: React.FC<{ fizz?: Who; pip?: Who; tula?: Who; bobo?: Who }> = ({ fizz = {}, pip = {}, tula = {}, bobo = {} }) => (
  <>
    <Character id="fizz" x={165} y={GROUND} size={0.7} mood="happy" look={[0.3, -0.8]} {...fizz} />
    <Character id="pip" x={340} y={GROUND} size={0.6} mood="happy" look={[0.6, -0.8]} {...pip} />
    <Character id="tula" x={735} y={GROUND} size={0.56} mood="happy" face="left" look={[-0.6, -0.8]} {...tula} />
    <Character id="bobo" x={880} y={GROUND} size={0.72} mood="happy" face="left" look={[-0.3, -0.8]} {...bobo} />
  </>
);

// 16  "Everyone in the square was counting. Three... two... one!"
const S16 = () => {
  const { at } = useLine();
  const ws: [string, number, number][] = [["3", at("three"), at("two")], ["2", at("two"), at("one")], ["1", at("one"), Infinity]];
  return (
    <>
      <Village />
      <Row fizz={{ mood: "excited" }} pip={{ mood: "excited" }} tula={{ mood: "excited" }} bobo={{ mood: "excited" }} />
      <Txt x={540} y={300} size={88} bg="#4338ca" at={at("counting")}>Counting...</Txt>
      {ws.map(([n, a, b]) => <Show key={n} at={a} until={b}><Pop at={a}><Txt x={200} y={560} size={180} color="#facc15" stroke>{n}</Txt></Pop></Show>)}
    </>
  );
};

// 17  "Click! The giant tree lit up! Red, gold and twinkly blue!"
const S17 = () => {
  const { at, sec, frame } = useLine();
  const lit = at("lit");
  return (
    <>
      <Village tree={{ lit, star: lit, red: at("red"), gold: at("gold"), blue: at("blue") }} />
      <Row fizz={{ mood: frame >= lit ? "excited" : "surprised" }} pip={{ mood: frame >= lit ? "excited" : "surprised", jump: lit }} tula={{ mood: frame >= lit ? "excited" : "surprised" }} bobo={{ mood: frame >= lit ? "excited" : "surprised", jump: lit + 6 }} />
      <Show at={sec(0.02)}><Shake at={sec(0.02)} dur={20} amount={8}><Txt x={210} y={380} size={110} color="#facc15" stroke rotate={-8}>CLICK!</Txt></Shake></Show>
      <Sparkles x={540} y={380} at={lit} spread={260} count={9} />
    </>
  );
};

const LIT = { lit: 0, star: 0, red: 0, gold: 0, blue: 0 };

// 18  Bobo: "Ooh! It's so sparkly! Look at the shiny star on top!"
const S18 = () => {
  const { at, sec } = useLine();
  return (
    <>
      <Village tree={{ ...LIT, x: 720, scale: 0.78 }} />
      <Character id="bobo" x={290} y={GROUND} size={1.0} mood="excited" pose="point" look={[1, -0.8]} />
      <Show at={sec(0.02)}><Shake at={sec(0.02)} dur={20} amount={8}><Txt x={290} y={380} size={120} color="#facc15" stroke rotate={-6}>Ooh!</Txt></Shake></Show>
      <Sparkles x={720} y={800} at={at("sparkly")} spread={260} count={9} />
      <Txt x={720} y={330} size={84} bg="#ca8a04" at={at("star")}>Shiny star!</Txt>
      <Sparkles x={720} y={560} at={at("star")} spread={140} />
    </>
  );
};

// 19  Pip: "And we got here just in time, all together!"
const S19 = () => {
  const { at } = useLine();
  return (
    <>
      <Village tree={LIT} />
      <Row pip={{ mood: "excited", pose: "cheer", size: 0.72, jump: at("time"), look: [0, 0.2] }} fizz={{ mood: "excited", look: [1, 0] }} tula={{ look: [-1, 0] }} bobo={{ look: [-1, 0] }} />
      <Txt x={540} y={320} size={96} bg="#16a34a" at={at("time")}>Just in time!</Txt>
      <Hearts x={540} y={820} at={at("together")} count={6} />
    </>
  );
};

// 20  "Tula gave each friend a present from the sled. Cozy, warm mittens!"
const S20 = () => {
  const { at, frame } = useLine();
  const g = at("present"), m = at("mittens");
  const mit = frame >= m ? "mitten" : undefined;
  return (
    <>
      <Village tree={LIT} />
      <Row fizz={{ holding: mit, pose: mit ? "hold" : "idle", look: [1, 0], mood: mit ? "excited" : "happy" }} pip={{ holding: mit, pose: mit ? "hold" : "idle", look: [1, 0], mood: mit ? "excited" : "happy" }}
        tula={{ pose: "open", look: [-1, 0] }} bobo={{ holding: mit, pose: mit ? "hold" : "idle", look: [-1, 0], mood: mit ? "excited" : "happy" }} />
      {[[165, 0], [340, 6], [880, 12]].map(([x, d]) => <Show key={x} at={g + d} until={m}><Pop at={g + d}><Icon name="gift" x={x} y={640} size={130} color="#ef4444" /></Pop></Show>)}
      {[165, 340, 880].map((x) => <Show key={x} at={m}><Pop at={m}><Icon name="mitten" x={x} y={640} size={140} color="#ef4444" /></Pop></Show>)}
      <Txt x={540} y={320} size={96} bg="#dc2626" at={m}>Cozy mittens!</Txt>
    </>
  );
};

// 21  Fizz: "Thank you, Tula! Pulling together was the best part."
const S21 = () => {
  const { at } = useLine();
  return (
    <>
      <Village tree={LIT} />
      <Character id="fizz" x={330} y={GROUND} size={0.95} mood="happy" pose="open" holding="mitten" look={[1, 0]} />
      <Character id="tula" x={760} y={GROUND} size={0.8} mood="happy" face="left" look={[-1, -0.2]} />
      <Txt x={540} y={290} size={96} bg="#ea580c" at={at("thank")}>Thank you!</Txt>
      <Hearts x={560} y={760} at={at("tula")} count={5} />
      <Txt x={330} y={440} size={92} color="#facc15" stroke rotate={-5} at={at("together")}>Together!</Txt>
    </>
  );
};

// 22  The lesson: "When we pull together, we get there together!"
const S22 = () => {
  const { at } = useLine();
  return (
    <>
      <Village tree={LIT} />
      <Row fizz={{ mood: "excited", pose: "cheer", look: [0, 0.2], holding: "mitten" }} pip={{ mood: "excited", pose: "cheer", look: [0, 0.2], jump: at("get") }}
        tula={{ mood: "excited", look: [0, 0.2] }} bobo={{ mood: "excited", pose: "cheer", look: [0, 0.2], jump: at("get") + 6 }} />
      <Txt x={540} y={240} size={92} bg="#db2777" at={at("pull")}>Pull together</Txt>
      <Txt x={540} y={390} size={110} color="#facc15" stroke at={at("get")}>GET THERE!</Txt>
      <Hearts x={540} y={760} at={at("together", 2)} count={6} />
    </>
  );
};

// 23  Question to the viewer, back at the stuck sled (loops into "Oh no! The sled was stuck...").
const S23 = () => {
  const { at } = useLine();
  return (
    <>
      <Opening mood="happy" />
      <Txt x={540} y={360} size={100} bg="#7c3aed" at={at("you")}>And YOU?</Txt>
      <Txt x={560} y={540} size={84} color="#7c3aed" stroke at={at("bring")}>Who comes along?</Txt>
    </>
  );
};

export default episode({
  id: "e10",
  timing,
  world: "story",
  accent: "#dc2626",
  flags: {},
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23],
});
