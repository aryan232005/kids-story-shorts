// e04: Bobo and the Snowy Day Basket  (plan ahead: Bobo fills his basket, Fizz only plays, then the snow comes)
// Places: the apple orchard by day (opening + loop, sunset for "played too"), Fizz's house on a snowy morning (outside + inside).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import timing from "../timing/e04.json";
import {
  episode, useLine, Sky, Hills, Tree, House, Room, Flowers, Character, Icon, Txt, Bubble, Glyph, Sparkles, Hearts, Mark,
  Move, Shake, Show, ease, GROUND,
} from "../kit";
import type { Time } from "../kit";

const FIZZ_HOUSE = { color: "#fed7aa", roof: "#ea580c" }; // same colours as Fizz's house in e02

/** Gently falling snowflakes over the whole frame (or inside a box, for a window). */
const Snow: React.FC<{ at?: number; count?: number; box?: [number, number, number, number] }> = ({ at = 0, count = 46, box }) => {
  const f = useCurrentFrame(); const p = ease(f, at, 20); if (p <= 0) return null;
  const [bx, by, bw, bh] = box ?? [0, 0, 1080, 1400];
  return (
    <div style={{ position: "absolute", left: bx, top: by, width: bw, height: bh, overflow: "hidden", opacity: p, pointerEvents: "none" }}>
      {Array.from({ length: count }, (_, i) => {
        const r = 7 + (i % 4) * 3;
        const y = ((f * (1.4 + (i % 5) * 0.35) + i * 173) % (bh + 60)) - 30;
        const x = ((i * 211) % bw) + Math.sin(f / 30 + i) * 22;
        return <div key={i} style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: "50%", background: "white", opacity: 0.92, boxShadow: "0 0 6px #e0f2fe" }} />;
      })}
    </div>
  );
};

/** A white blanket of snow on the hills and grass (fades in from `at`). */
const SnowCover: React.FC<{ at?: number }> = ({ at }) => {
  const f = useCurrentFrame(); const p = at === undefined ? 1 : ease(f, at, 40);
  const G = GROUND;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: p }}>
      <path d={`M-50 1110 Q200 950 470 1070 Q760 930 1130 1050 V1920 H-50 Z`} fill="#f1f5f9" opacity={0.85} />
      <path d={`M-50 ${G - 64} Q300 ${G - 174} 600 ${G - 74} Q860 ${G - 144} 1130 ${G - 84} V1920 H-50 Z`} fill="#f8fafc" />
      <rect x={-50} y={G - 20} width={1180} height={700} fill="#e0f2fe" />
      <path d={`M-50 ${G - 20} Q540 ${G - 50} 1130 ${G - 20} V${G + 10} H-50 Z`} fill="#f8fafc" />
    </svg>
  );
};

/** Snow cap sitting on a round tree's crown (matches <Tree x scale y>). */
const TreeCap: React.FC<{ x: number; scale?: number; y?: number; at?: number }> = ({ x, scale = 1, y = GROUND - 20, at }) => {
  const f = useCurrentFrame(); const p = at === undefined ? 1 : ease(f, at, 40);
  const top = y - 420 * scale;
  return <svg style={{ position: "absolute", left: x - 160 * scale, top, opacity: p, overflow: "visible" }} width={320 * scale} height={200 * scale} viewBox="0 0 320 200">
    <path d="M58 104 Q70 40 160 34 Q250 40 262 104 Q240 92 220 104 Q196 88 172 102 Q150 86 128 102 Q104 88 84 104 Q70 94 58 104 Z" fill="white" stroke="#cbd5e1" strokeWidth={3} />
  </svg>;
};

/** The apple orchard: a big apple tree on the right, a smaller one on the left. snowy = the next morning. */
const Orchard: React.FC<{ time?: Time; snowy?: boolean; snowAt?: number }> = ({ time = "day", snowy, snowAt }) => (
  <>
    <Sky time={time} sun={!snowy} clouds={snowy ? 4 : 2} />
    {snowy && <AbsoluteFill style={{ background: "#e2e8f0", opacity: 0.35 }} />}
    <Hills time={time} />
    {snowy && <SnowCover at={snowAt} />}
    <Tree x={110} kind={snowy ? "round" : "apple"} scale={1.0} />
    <Tree x={850} kind={snowy ? "round" : "apple"} scale={1.6} />
    {snowy && <><TreeCap x={110} scale={1.0} at={snowAt} /><TreeCap x={850} scale={1.6} at={snowAt} /></>}
    {!snowy && <Flowers seed={6} count={5} />}
    {snowy && <Snow at={snowAt ?? 0} />}
  </>
);

/** Outside Fizz's little house, covered in snow. Door is at about x=313. */
const FizzOutside: React.FC = () => (
  <>
    <Sky time="day" sun={false} clouds={4} />
    <AbsoluteFill style={{ background: "#e2e8f0", opacity: 0.35 }} />
    <Hills time="day" />
    <SnowCover />
    <Tree x={930} kind="pine" scale={1.2} />
    <House x={300} scale={1.1} color={FIZZ_HOUSE.color} roof={FIZZ_HOUSE.roof} />
    {/* snow on the roof, drawn in the house's own coordinates */}
    <svg style={{ position: "absolute", left: 300 - 180 * 1.1, top: GROUND - 10 - 380 * 1.1, overflow: "visible" }} width={360 * 1.1} height={380 * 1.1} viewBox="0 0 360 380">
      <path d="M12 178 L180 30 L348 178 Q330 192 312 180 Q290 194 270 176 L180 98 L92 176 Q70 194 50 180 Q30 192 12 178 Z" fill="white" stroke="#cbd5e1" strokeWidth={3} />
      <rect x={246} y={50} width={42} height={16} rx={8} fill="white" />
    </svg>
    <Snow />
  </>
);

/** Fizz's cupboard. open = doors swung wide; full = apples on the shelves. */
const Cupboard: React.FC<{ x?: number; open?: boolean; full?: boolean }> = ({ x = 790, open, full }) => {
  const w = 300, h = 400, top = GROUND - 40 - h, left = x - w / 2;
  return (
    <svg style={{ position: "absolute", left: left - 120, top, overflow: "visible" }} width={w + 240} height={h} viewBox={`0 0 ${w + 240} ${h}`}>
      <rect x={120} y={0} width={w} height={h} rx={14} fill="#b45309" stroke="#78350f" strokeWidth={6} />
      <rect x={140} y={20} width={w - 40} height={h - 40} rx={8} fill={open ? "#fef3c7" : "#d97706"} />
      {open && [130, 250].map((sy) => <rect key={sy} x={140} y={sy} width={w - 40} height={14} fill="#92400e" />)}
      {open && full && [[200, 112], [270, 112], [340, 112], [230, 232], [310, 232]].map(([ax, ay]) => <circle key={ax + ay} cx={ax} cy={ay} r={20} fill="#ef4444" stroke="#991b1b" strokeWidth={3} />)}
      {open
        ? <><path d={`M120 6 L30 40 V${h - 40} L120 ${h - 6} Z`} fill="#d97706" stroke="#78350f" strokeWidth={5} /><path d={`M${120 + w} 6 L${210 + w} 40 V${h - 40} L${120 + w} ${h - 6} Z`} fill="#d97706" stroke="#78350f" strokeWidth={5} /></>
        : <><path d={`M${120 + w / 2} 20 V${h - 20}`} stroke="#78350f" strokeWidth={5} /><circle cx={120 + w / 2 - 22} cy={h / 2} r={10} fill="#facc15" /><circle cx={120 + w / 2 + 22} cy={h / 2} r={10} fill="#facc15" /></>}
    </svg>
  );
};

/** Inside Fizz's cosy house: snow falling past the window. */
const FizzRoom: React.FC<{ cupboard?: "closed" | "empty" | "none" }> = ({ cupboard = "none" }) => (
  <>
    <Room time="day" wall="#ffedd5" />
    <Snow box={[658, 348, 264, 264]} count={14} />
    {cupboard !== "none" && <Cupboard open={cupboard === "empty"} />}
  </>
);

/** A ball bouncing in place (y = floor of the bounce). */
const BouncyBall: React.FC<{ x: number; y: number; at?: number; height?: number; size?: number; speed?: number }> = ({ x, y, at = 0, height = 260, size = 130, speed = 9 }) => {
  const f = useCurrentFrame(); if (f < at) return null;
  const by = y - Math.abs(Math.sin((f - at) / speed)) * height;
  return <Icon name="ball" x={x} y={by} size={size} color="#3b82f6" rotate={(f * 6) % 360} />;
};

// The opening picture: an apple drops from the big tree into Bobo's paws. Reused in the last line (loop).
const Opening: React.FC<{ at: number; youLook?: boolean; happyAt?: number }> = ({ at, youLook, happyAt = Infinity }) => {
  const f = useCurrentFrame();
  const landed = youLook || f >= at + 22;
  return (
    <>
      <Orchard />
      <Character id="bobo" x={400} y={GROUND} size={1.05} mood={youLook ? "happy" : f >= happyAt ? "excited" : landed ? "surprised" : "neutral"} pose="open"
        look={youLook ? [0, 0.3] : landed ? [0.2, 0.9] : [0.8, -0.8]} at={at} />
      {youLook
        ? <Icon name="apple" x={400} y={1070} size={210} color="#ef4444" />
        : <Move at={at} dur={22} by={[-230, 400]} rotate={-30}><Icon name="apple" x={630} y={670} size={210} color="#ef4444" at={at} /></Move>}
    </>
  );
};

// 0  HOOK (Surprise): "Plop! A shiny red apple dropped right into Bobo's paws!"
const S0 = () => {
  const { at, sec, frame } = useLine();
  return (
    <>
      <Opening at={sec(0.05)} happyAt={at("paws")} />
      <Show at={sec(0.3)}><Shake at={sec(0.3)} dur={26} amount={12}><Txt x={720} y={420} size={130} color="#dc2626" stroke rotate={8}>PLOP!</Txt></Shake></Show>
      <Sparkles x={400} y={1050} at={at("shiny")} spread={200} />
      {frame >= at("paws") && <Txt x={330} y={300} size={80} bg="#c08457" at={at("paws")}>Got it!</Txt>}
    </>
  );
};

// 1  Bobo: "Apples! Just in time to fill my basket for winter."
const S1 = () => {
  const { at } = useLine();
  return (
    <>
      <Orchard />
      <Character id="bobo" x={360} y={GROUND} size={1.0} mood="excited" pose="hold" holding="apple" look={[1, 0.3]} jump={at("apples")} />
      <Icon name="basket" x={760} y={1130} size={300} color="#d97706" at={at("basket")} />
      <Bubble x={560} y={330} thought tail="down-left" at={at("winter")}><Glyph name="snowflake" size={150} color="#38bdf8" /></Bubble>
    </>
  );
};

// 2  Fizz zoomed by, bouncing a big blue ball.
const S2 = () => {
  const { at, frame } = useLine();
  const zoom = at("zoomed");
  return (
    <>
      <Orchard />
      <Character id="bobo" x={290} y={GROUND} size={0.95} mood={frame >= zoom ? "surprised" : "happy"} pose="hold" holding="basket" look={frame >= zoom ? [1, -0.1] : [0.3, 0.3]} />
      <Move at={zoom} dur={36} by={[-480, 0]}>
        <Character id="fizz" x={1240} y={GROUND} size={0.9} mood="excited" face="left" walk />
        <BouncyBall x={1090} y={1170} at={zoom} />
      </Move>
      <Show at={zoom}><Shake at={zoom} dur={20} amount={10}><Txt x={620} y={420} size={120} color="#f97316" stroke rotate={-8}>ZOOM!</Txt></Shake></Show>
      <Txt x={420} y={640} size={80} bg="#3b82f6" at={at("ball")}>bounce!</Txt>
    </>
  );
};

// 3  Fizz: "Baskets are boring, Bobo! Come and play!"
const S3 = () => {
  const { at } = useLine();
  return (
    <>
      <Orchard />
      <Character id="bobo" x={290} y={GROUND} size={0.95} mood="neutral" pose="hold" holding="basket" look={[1, -0.1]} />
      <Character id="fizz" x={770} y={GROUND} size={0.92} mood="excited" pose={"wave"} face="left" look={[-1, 0]} jump={at("play")} />
      <BouncyBall x={540} y={1240} height={240} size={110} />
      <Txt x={560} y={380} size={92} bg="#f97316" at={at("come")}>Come play!</Txt>
    </>
  );
};

// 4  Bobo: "I'll play soon. First, I'm saving snacks for snowy days."
const S4 = () => {
  const { at } = useLine();
  return (
    <>
      <Orchard />
      <Character id="fizz" x={830} y={GROUND} size={0.8} mood="neutral" face="left" pose="shrug" look={[-1, -0.2]} />
      <Character id="bobo" x={380} y={GROUND} size={1.05} mood="happy" pose="hold" holding="basket" look={[1, -0.1]} />
      <Txt x={420} y={300} size={88} bg="#16a34a" at={at("first")}>Save first!</Txt>
      <Bubble x={720} y={520} thought tail="down-left" at={at("snowy")}>
        <div style={{ display: "flex", gap: 14, alignItems: "center" }}><Glyph name="apple" size={110} color="#ef4444" /><Glyph name="snowflake" size={110} color="#38bdf8" /></div>
      </Bubble>
    </>
  );
};

// 5  Fizz played all day. Bobo picked, and picked, and picked.
const S5 = () => {
  const { at } = useLine();
  const picks = [1, 2, 3].map((k) => at("picked", k));
  return (
    <>
      <Orchard />
      <Character id="fizz" x={210} y={GROUND} size={0.78} mood="excited" pose="cheer" jump={at("played")} />
      <BouncyBall x={380} y={1240} height={300} size={110} speed={8} />
      {picks.map((p, k) => (
        <Move key={k} at={p} dur={18} by={[-170 + k * 40, 430]}>
          <Icon name="apple" x={720 - k * 40} y={700} size={110} color="#ef4444" at={p - 4} />
        </Move>
      ))}
      <Character id="bobo" x={790} y={GROUND} size={0.9} mood="happy" pose="cheer" face="left" look={[0.5, -1]} />
      <Icon name="basket" x={560} y={1150} size={260} color="#d97706" />
      <Txt x={260} y={300} size={84} bg="#f97316" at={at("all")}>All day!</Txt>
      {picks.map((p, k) => <Txt key={k} x={620 + k * 110} y={420 + k * 90} size={70} color="#16a34a" stroke at={p}>pick!</Txt>)}
    </>
  );
};

// 6  When his basket was full, Bobo played too. Hooray!  (sunset: the day is ending)
const S6 = () => {
  const { at, sec } = useLine();
  return (
    <>
      <Orchard time="sunset" />
      <Icon name="basket" x={540} y={1150} size={300} color="#d97706" />
      <Sparkles x={540} y={1080} at={at("full")} spread={200} />
      <Txt x={540} y={330} size={84} bg="#16a34a" at={at("full")}>Full!</Txt>
      <Character id="bobo" x={250} y={GROUND} size={0.92} mood="excited" pose="cheer" look={[1, -0.6]} at={sec(0.05)} jump={at("hooray")} />
      <Character id="fizz" x={830} y={GROUND} size={0.84} mood="excited" pose="cheer" face="left" look={[-1, -0.6]} jump={at("hooray") + 6} />
      <Show at={at("played")}><BouncyBall x={540} y={760} height={220} size={120} speed={10} /></Show>
      <Show at={at("hooray")}><Txt x={540} y={480} size={120} color="#db2777" stroke rotate={-5}>HOORAY!</Txt></Show>
    </>
  );
};

// 7  The next morning, soft white snow covered the whole orchard.
const S7 = () => {
  const { at, sec } = useLine();
  return (
    <>
      <Orchard snowy snowAt={at("snow")} />
      <Txt x={540} y={330} size={84} bg="#0ea5e9" at={sec(0.05)}>Next morning...</Txt>
      <Move at={at("snow")} dur={240} by={[0, 120]} rotate={40}><Icon name="snowflake" x={540} y={700} size={300} color="#38bdf8" at={at("snow")} /></Move>
      <Txt x={540} y={1000} size={110} color="#0284c7" stroke at={at("covered")}>SNOW!</Txt>
    </>
  );
};

// 8  Grumble! Fizz was hungry, but his cupboard was empty.
const S8 = () => {
  const { at, sec, frame } = useLine();
  const open = frame >= at("cupboard");
  return (
    <>
      <FizzRoom cupboard={open ? "empty" : "closed"} />
      <Character id="fizz" x={320} y={GROUND} size={0.95} mood={frame >= at("hungry") ? "worried" : "surprised"} pose="hold" look={open ? [1, -0.1] : [0, 0.8]} />
      <Show at={sec(0.05)}><Shake at={sec(0.05)} dur={36} amount={10}><Txt x={330} y={420} size={110} color="#a16207" stroke rotate={-8}>GRUMBLE!</Txt></Shake></Show>
      <Txt x={790} y={1020} size={80} bg="#64748b" at={at("empty")}>Empty!</Txt>
    </>
  );
};

// 9  Fizz: "Oh no. I didn't save any snacks at all."
const S9 = () => {
  const { at } = useLine();
  return (
    <>
      <FizzRoom cupboard="empty" />
      <Character id="fizz" x={380} y={GROUND} size={1.0} mood="sad" pose="shrug" look={[0.4, 0.6]} />
      <Bubble x={420} y={330} thought tail="down-left" at={at("save")}>
        <div style={{ position: "relative", display: "flex", gap: 10 }}><Glyph name="apple" size={120} color="#ef4444" /><Glyph name="apple" size={120} color="#ef4444" /></div>
      </Bubble>
      <Mark kind="cross" x={420} y={330} size={190} at={at("snacks")} />
    </>
  );
};

// 10  Knock, knock! It was Bobo, with his big basket.
const S10 = () => {
  const { at, frame } = useLine();
  const k1 = at("knock", 1), k2 = at("knock", 2), door = at("bobo");
  return (
    <>
      <FizzOutside />
      <Character id="bobo" x={660} y={GROUND} size={1.0} mood="happy" pose="hold" holding="basket" face="left" look={[-1, 0]} />
      <Show at={k1}><Shake at={k1} dur={14} amount={12}><Txt x={360} y={560} size={96} color="#7c2d12" stroke rotate={-10}>KNOCK!</Txt></Shake></Show>
      <Show at={k2}><Shake at={k2} dur={14} amount={12}><Txt x={560} y={420} size={96} color="#7c2d12" stroke rotate={8}>KNOCK!</Txt></Shake></Show>
      <Character id="fizz" x={300} y={GROUND} size={0.78} mood={frame >= at("basket") ? "excited" : "surprised"} look={[1, -0.3]} at={door} />
      <Sparkles x={720} y={1050} at={at("basket")} spread={170} />
    </>
  );
};

// 11  Bobo: "There's plenty for two. Let's share!"
const S11 = () => {
  const { at, frame } = useLine();
  const t = at("two"), got = frame >= t + 18;
  return (
    <>
      <FizzRoom />
      <Character id="fizz" x={280} y={GROUND} size={0.9} mood="excited" pose={got ? "hold" : "idle"} holding={got ? "apple" : undefined} look={[1, -0.2]} jump={t + 16} />
      <Character id="bobo" x={790} y={GROUND} size={1.05} mood="happy" pose={got ? "hold" : "open"} holding={got ? "apple" : undefined} face="left" look={[-1, 0]} />
      <Icon name="basket" x={540} y={1160} size={260} color="#d97706" />
      <Show at={t} until={t + 18}><Move at={t} dur={16} by={[-40, -200]}><Icon name="apple" x={540} y={1060} size={120} color="#ef4444" at={t} /></Move></Show>
      <Show at={t} until={t + 18}><Move at={t} dur={16} by={[40, -200]}><Icon name="apple" x={540} y={1060} size={120} color="#ef4444" at={t} /></Move></Show>
      <Txt x={540} y={420} size={92} bg="#ef4444" at={t}>One for you!</Txt>
      <Hearts x={540} y={760} at={at("share")} count={5} />
    </>
  );
};

// 12  Fizz: "Thank you, Bobo! Next time, I'll plan ahead too."
const S12 = () => {
  const { at } = useLine();
  return (
    <>
      <FizzRoom />
      <Character id="fizz" x={310} y={GROUND} size={0.95} mood="excited" pose="hold" holding="apple" look={[1, -0.3]} jump={at("thank")} />
      <Character id="bobo" x={790} y={GROUND} size={1.05} mood="happy" pose="hold" holding="apple" face="left" look={[-1, 0.1]} />
      <Hearts x={310} y={760} at={at("thank")} count={3} />
      <Bubble x={380} y={330} thought tail="down-left" at={at("plan")}>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}><Glyph name="basket" size={130} color="#d97706" /><Glyph name="snowflake" size={100} color="#38bdf8" /></div>
      </Bubble>
    </>
  );
};

// 13  The lesson: "Plan a little today, for a happy tomorrow."  (back out in the snowy orchard)
const S13 = () => {
  const { at } = useLine();
  return (
    <>
      <Orchard snowy />
      <Character id="bobo" x={290} y={GROUND} size={0.92} mood="happy" pose="hold" holding="apple" look={[0.5, 0.3]} />
      <Character id="fizz" x={790} y={GROUND} size={0.86} mood="happy" pose="hold" holding="apple" face="left" look={[-0.5, 0.3]} />
      <Icon name="basket" x={540} y={1170} size={220} color="#d97706" />
      <Txt x={540} y={420} size={84} bg="#16a34a" at={at("plan")}>Plan a little today</Txt>
      <Txt x={540} y={590} size={80} maxWidth={1000} color="#db2777" stroke at={at("happy")}>HAPPY TOMORROW!</Txt>
      <Sparkles x={540} y={500} at={at("happy")} spread={380} />
    </>
  );
};

// 14  Question to the viewer, back in the orchard with the apple (loops into "Plop!").
const S14 = () => {
  const { at, sec } = useLine();
  return (
    <>
      <Opening at={sec(0.05)} youLook />
      <Bubble x={720} y={420} thought tail="down-left" at={at("save")}>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}><Glyph name="basket" size={120} color="#d97706" /><span style={{ fontSize: 130 }}>?</span></div>
      </Bubble>
      <Txt x={330} y={290} size={84} bg="#c08457" at={at("you")}>And YOU?</Txt>
    </>
  );
};

export default episode({
  id: "e04",
  timing,
  world: "story",
  accent: "#ef4444",
  flags: {},
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14],
});
