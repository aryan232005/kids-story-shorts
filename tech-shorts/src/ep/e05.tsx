// e05: Tula and the Golden Acorn  (slow and careful: Fizz zooms around and misses everything, Tula looks closely,
// finds Pip's bunny footprints, and invites Fizz to look together).
// Place: a sunny forest with light beams (new for the channel), all by day. Style: storybook chapters.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import timing from "../timing/e05.json";
import {
  episode, useLine, Sky, Hills, Tree, Bush, Rock, Character, Icon, Txt, Bubble, Glyph, Sparkles, Hearts, Cloud,
  Move, Shake, Show, Float, Pop, ease, GROUND,
} from "../kit";

const GOLD = "#eab308";

/** Soft sunbeams slanting through the trees. */
const Beams: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {[[180, 150], [520, 120], [820, 170]].map(([x, w], i) => (
        <path key={x} d={`M${x} 0 L${x + w} 0 L${x + w + 260} ${GROUND} L${x + 200} ${GROUND} Z`} fill="#fef9c3" opacity={0.16 + 0.06 * Math.sin(f / 40 + i * 2)} />
      ))}
    </svg>
  );
};

/** Little fallen leaves scattered on the forest floor (decor). */
const FloorLeaves: React.FC = () => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
    {[[90, 1300, "#f59e0b", 20], [250, 1350, "#84cc16", -30], [470, 1290, "#ea580c", 50], [640, 1355, "#facc15", -10], [830, 1305, "#84cc16", 35], [990, 1345, "#f59e0b", -40]].map(([x, y, c, r]) => (
      <ellipse key={`${x}`} cx={x as number} cy={y as number} rx={22} ry={10} fill={c as string} opacity={0.8} transform={`rotate(${r} ${x} ${y})`} />
    ))}
  </svg>
);

/** The forest: big trees at the edges, small pines behind, sunbeams. */
const Forest: React.FC<{ leaves?: boolean }> = ({ leaves = true }) => (
  <>
    <Sky time="day" clouds={2} />
    <Hills time="day" far={false} />
    <Tree x={330} kind="pine" scale={0.7} y={GROUND - 140} />
    <Tree x={700} kind="round" scale={0.75} y={GROUND - 130} />
    <Tree x={40} kind="round" scale={1.4} />
    <Tree x={1050} kind="pine" scale={1.45} />
    <Beams />
    {leaves && <FloorLeaves />}
  </>
);

/** A hollow mossy log lying on the ground. Its open end (where the acorn hides) is on the LEFT, at about x - 205*scale. */
const MossyLog: React.FC<{ x: number; scale?: number; at?: number; glint?: number }> = ({ x, scale = 1, at, glint }) => {
  const f = useCurrentFrame(); const p = at === undefined ? 1 : ease(f, at, 14); if (p <= 0) return null;
  const w = 460 * scale, h = 220 * scale;
  return (
    <>
      <svg style={{ position: "absolute", left: x - w / 2, top: GROUND + 20 - h, overflow: "visible", opacity: Math.min(1, p * 2), transform: `scale(${0.6 + 0.4 * p})`, transformOrigin: "50% 100%" }} width={w} height={h} viewBox="0 0 460 220">
        <ellipse cx={240} cy={214} rx={220} ry={10} fill="rgba(30,41,59,0.18)" />
        <path d="M50 30 H420 Q456 30 456 120 Q456 210 420 210 H50 Z" fill="#92400e" stroke="#713f12" strokeWidth={6} />
        {[70, 110, 150].map((yy) => <path key={yy} d={`M90 ${yy} Q250 ${yy - 8} 420 ${yy}`} fill="none" stroke="#78350f" strokeWidth={4} opacity={0.5} />)}
        <path d="M60 36 Q120 6 190 30 Q250 2 320 28 Q380 6 430 40 Q400 54 360 44 Q300 60 240 44 Q170 62 110 46 Q80 56 60 36 Z" fill="#4d7c0f" />
        <path d="M80 34 Q130 18 180 32" fill="none" stroke="#84cc16" strokeWidth={8} strokeLinecap="round" />
        <ellipse cx={50} cy={120} rx={44} ry={90} fill="#b45309" stroke="#713f12" strokeWidth={6} />
        <ellipse cx={50} cy={120} rx={30} ry={68} fill="#d97706" />
        <ellipse cx={50} cy={120} rx={20} ry={50} fill="#3b2310" />
      </svg>
      {glint !== undefined && <Sparkles x={x - 205 * scale} y={GROUND + 20 - h / 2 - 10} at={glint} spread={50} count={4} color={GOLD} />}
    </>
  );
};

/** A small plain log (something Fizz zips past). */
const SmallLog: React.FC<{ x: number }> = ({ x }) => (
  <svg style={{ position: "absolute", left: x - 130, top: GROUND - 70, overflow: "visible" }} width={260} height={90} viewBox="0 0 260 90">
    <rect x={20} y={10} width={220} height={74} rx={30} fill="#a16207" stroke="#713f12" strokeWidth={5} />
    <ellipse cx={226} cy={47} rx={22} ry={37} fill="#fcd34d" stroke="#713f12" strokeWidth={5} /><ellipse cx={226} cy={47} rx={9} ry={16} fill="none" stroke="#b45309" strokeWidth={3} />
  </svg>
);

/** One set of bunny tracks: two long back feet side by side, two small front paws ahead. dir = degrees. */
const Print: React.FC<{ x: number; y: number; dir?: number; size?: number; color?: string; o?: number }> = ({ x, y, dir = 0, size = 1, color = "#78350f", o = 0.75 }) => (
  <svg style={{ position: "absolute", left: x - 40 * size, top: y - 30 * size, overflow: "visible", opacity: o, transform: `rotate(${dir}deg)` }} width={80 * size} height={60 * size} viewBox="0 0 80 60">
    <ellipse cx={18} cy={18} rx={16} ry={7} fill={color} /><ellipse cx={18} cy={42} rx={16} ry={7} fill={color} />
    <circle cx={50} cy={24} r={6} fill={color} /><circle cx={66} cy={34} r={6} fill={color} />
  </svg>
);

/** A trail of bunny prints from one point to another, each appearing in turn after `at`. */
const Trail: React.FC<{ from: [number, number]; to: [number, number]; n?: number; at?: number; stagger?: number; size?: number; glow?: number }> =
  ({ from, to, n = 5, at = 0, stagger = 8, size = 1, glow }) => {
    const f = useCurrentFrame();
    const dir = (Math.atan2(to[1] - from[1], to[0] - from[0]) * 180) / Math.PI;
    return <>{Array.from({ length: n }, (_, i) => {
      const t = n === 1 ? 0 : i / (n - 1); const a = at + i * stagger; if (f < a) return null;
      const o = Math.min(1, (f - a) / 8) * 0.8;
      return <Print key={i} x={from[0] + (to[0] - from[0]) * t} y={from[1] + (to[1] - from[1]) * t + (i % 2 ? 8 : -8)} dir={dir} size={size} o={o} />;
    })}{glow !== undefined && <Sparkles x={(from[0] + to[0]) / 2} y={(from[1] + to[1]) / 2 - 20} at={glow} spread={Math.abs(to[0] - from[0]) / 2} count={6} color={GOLD} />}</>;
  };

/** A big leaf lying on the ground that lifts up (peek!) at `lift`. Something can hide underneath (children). */
const BigLeaf: React.FC<{ x: number; y: number; lift?: number; color?: string; children?: React.ReactNode }> = ({ x, y, lift, color = "#65a30d", children }) => {
  const f = useCurrentFrame(); const p = lift === undefined ? 0 : ease(f, lift, 16);
  return (
    <>
      {p > 0.2 && children}
      <svg style={{ position: "absolute", left: x - 110, top: y - 60, overflow: "visible", transform: `rotate(${-62 * p}deg)`, transformOrigin: "10px 60px" }} width={220} height={120} viewBox="0 0 220 120">
        <path d="M10 60 Q80 -10 210 60 Q80 130 10 60 Z" fill={color} stroke="#3f6212" strokeWidth={5} strokeLinejoin="round" />
        <path d="M10 60 H200" stroke="#3f6212" strokeWidth={4} />
        {[50, 90, 130, 170].map((vx) => <path key={vx} d={`M${vx} 60 L${vx + 20} 38 M${vx} 60 L${vx + 20} 82`} stroke="#3f6212" strokeWidth={3} />)}
      </svg>
    </>
  );
};

/** Speed lines trailing behind a runner (dir = +1 running right, -1 running left). */
const SpeedLines: React.FC<{ x: number; y: number; dir?: number }> = ({ x, y, dir = 1 }) => {
  const f = useCurrentFrame();
  return (
    <svg style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }} width={1080} height={1920}>
      {[0, 1, 2, 3].map((i) => {
        const len = 120 + ((f * 7 + i * 40) % 80), yy = y - 220 + i * 90, x0 = x - dir * 230;
        return <line key={i} x1={x0} y1={yy} x2={x0 - dir * len} y2={yy} stroke="white" strokeWidth={12} strokeLinecap="round" opacity={0.85} />;
      })}
    </svg>
  );
};

/** Fizz running along a path of [frame, x] keys; faces the way he runs, speed lines while moving fast. */
const FizzRun: React.FC<{ keys: [number, number][]; size?: number; mood?: "excited" | "happy" | "neutral"; look?: [number, number] }> = ({ keys, size = 0.85, mood = "excited", look = [1, -0.1] }) => {
  const f = useCurrentFrame();
  const fr = keys.map((k) => k[0]), xs = keys.map((k) => k[1]);
  const xAt = (t: number) => interpolate(t, fr, xs, { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const x = xAt(f), v = xAt(f + 1) - xAt(f - 1);
  const dir = v < -0.5 ? -1 : 1, moving = Math.abs(v) > 0.5;
  return (
    <>
      {moving && Math.abs(v) > 12 && <SpeedLines x={x} y={GROUND - 60} dir={dir} />}
      <Character id="fizz" x={x} y={GROUND} size={size} mood={mood} face={dir < 0 ? "left" : "right"} look={dir < 0 ? [-look[0], look[1]] : look} walk={moving} />
    </>
  );
};

/** Little puff of breath (huff, puff). */
const Puff: React.FC<{ x: number; y: number; at: number }> = ({ x, y, at }) => {
  const f = useCurrentFrame(); if (f < at) return null; const p = ease(f, at, 30);
  return <div style={{ position: "absolute", left: 0, top: 0, opacity: 1 - p * 0.7, transform: `translate(${p * 60}px, ${-p * 50}px)` }}><Cloud x={x} y={y} scale={0.38 + 0.25 * p} /></div>;
};

// The opening picture: Fizz boasting, Tula smiling. Reused in the last line so the loop is seamless.
const Opening: React.FC<{ at: number; youLook?: boolean; cheerAt?: number }> = ({ at, youLook, cheerAt = Infinity }) => {
  const f = useCurrentFrame();
  return (
    <>
      <Forest />
      <Character id="tula" x={790} y={GROUND} size={0.85} mood="happy" face="left" look={youLook ? [0, 0.2] : [-1, -0.1]} at={at} />
      <Character id="fizz" x={330} y={GROUND} size={0.95} mood="excited" pose={youLook ? "wave" : f >= cheerAt ? "cheer" : "point"} look={youLook ? [0, 0.2] : [1, -0.2]} jump={cheerAt === Infinity ? undefined : cheerAt} at={at} />
    </>
  );
};

// 0  HOOK (Challenge). Fizz: "I'll find the golden acorn first! Just watch me!"
const S0 = () => {
  const { at, sec } = useLine();
  return (
    <>
      <Opening at={sec(0.02)} cheerAt={at("watch")} />
      <Bubble x={430} y={360} thought tail="down-left" at={sec(0.05)}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}><Glyph name="goldacorn" size={170} /><span style={{ fontSize: 130, color: GOLD }}>?</span></div>
      </Bubble>
      <Sparkles x={430} y={360} at={at("golden")} spread={230} color={GOLD} />
      <Txt x={790} y={560} size={84} bg="#f97316" rotate={-4} at={at("first")}>Me first!</Txt>
    </>
  );
};

// 1  "It was treasure hunt day! Pip hid a golden acorn in the forest."
const S1 = () => {
  const { at, sec, frame } = useLine();
  const hid = at("hid");
  return (
    <>
      <Forest />
      <Txt x={540} y={300} size={88} bg={GOLD} at={at("treasure")}>Treasure hunt!</Txt>
      <Character id="pip" x={420} y={GROUND} size={0.9} mood={frame >= hid ? "happy" : "excited"} pose={frame >= hid ? "wave" : "cheer"} look={frame >= hid ? [1, -0.2] : [1, -0.3]} at={sec(0.05)} />
      <Move at={hid} dur={28} by={[150, 480]} scale={0.3}>
        <Float amp={12}><Icon name="goldacorn" x={730} y={640} size={210} at={sec(0.05)} out={hid + 24} /></Float>
      </Move>
      <Sparkles x={730} y={640} at={sec(0.1)} spread={170} color={GOLD} />
      <Bush x={860} scale={1.1} />
      <Txt x={720} y={560} size={96} color="#db2777" stroke rotate={6} at={at("forest")}>Shh!</Txt>
    </>
  );
};

// 2  Pip: "Ready, set... go!"
const S2 = () => {
  const { at, frame } = useLine();
  const go = at("go");
  return (
    <>
      <Forest />
      <Character id="fizz" x={220} y={GROUND} size={0.82} mood="excited" look={[1, -0.1]} jump={go} />
      <Character id="tula" x={860} y={GROUND} size={0.78} mood="happy" face="left" look={[-1, -0.1]} />
      <Character id="pip" x={540} y={GROUND} size={0.82} mood="excited" pose={frame >= go ? "cheer" : "wave"} look={[0, 0]} jump={go + 4} />
      <Txt x={540} y={330} size={96} bg="#ef4444" at={at("ready")} out={at("set")}>READY...</Txt>
      <Txt x={540} y={330} size={96} bg="#f59e0b" at={at("set")} out={go}>SET...</Txt>
      <Show at={go}><Shake at={go} dur={22} amount={12}><Txt x={540} y={330} size={160} color="#16a34a" stroke>GO!</Txt></Shake></Show>
    </>
  );
};

// 3  "Zoom! Fizz dashed off, fast as the wind."
const S3 = () => {
  const { at, sec, frame } = useLine();
  const dash = at("dashed");
  return (
    <>
      <Forest />
      <Character id="tula" x={250} y={GROUND} size={0.85} mood={frame >= at("wind") ? "happy" : "surprised"} look={[1, -0.1]} />
      <FizzRun keys={[[0, 560], [dash, 600], [dash + 45, 1350]]} size={0.9} />
      <Show at={sec(0.05)}><Shake at={sec(0.05)} dur={26} amount={12}><Txt x={620} y={380} size={140} color="#f97316" stroke rotate={-8}>ZOOM!</Txt></Shake></Show>
      {[0, 1, 2, 3, 4].map((i) => (
        <Move key={i} at={at("wind") - 10 + i * 4} dur={40} by={[900, -120 + i * 30]} rotate={360}>
          <svg style={{ position: "absolute", left: 300 + i * 70, top: 900 + (i % 3) * 90 }} width={60} height={30} viewBox="0 0 60 30"><ellipse cx={30} cy={15} rx={28} ry={12} fill={["#f59e0b", "#84cc16", "#ea580c"][i % 3]} /></svg>
        </Move>
      ))}
      <Txt x={540} y={560} size={80} bg="#0ea5e9" at={at("wind")}>Whoosh!</Txt>
    </>
  );
};

// 4  Tula: "I'll go slow, and look closely."
const S4 = () => {
  const { at } = useLine();
  return (
    <>
      <Forest />
      <Character id="tula" x={400} y={GROUND} size={1.0} mood="happy" pose="hold" holding="search" look={[1, 0]} />
      <Txt x={400} y={330} size={92} bg="#16a34a" at={at("slow")}>Go slow...</Txt>
      <Float amp={14}><Icon name="search" x={790} y={820} size={260} color="#0ea5e9" at={at("look")} rotate={-12} /></Float>
      <Txt x={760} y={560} size={76} color="#0369a1" stroke at={at("closely")}>Look closely!</Txt>
    </>
  );
};

// 5  "Fizz zipped past rocks and logs. Zip! Zip! Zip!"
const S5 = () => {
  const { at } = useLine();
  const z1 = at("zip", 1), z2 = at("zip", 2), z3 = at("zip", 3);
  return (
    <>
      <Forest />
      <Rock x={250} scale={1.1} />
      <SmallLog x={830} />
      <FizzRun keys={[[0, -160], [at("rocks"), 250], [at("logs"), 830], [z1, 1300], [z1 + 1, 1300], [z2, -200], [z2 + 1, -200], [z3, 540]]} size={0.85} />
      <Txt x={250} y={1000} size={64} bg="#64748b" at={at("rocks")} out={z1}>rock</Txt>
      <Txt x={830} y={1080} size={64} bg="#a16207" at={at("logs")} out={z1}>log</Txt>
      {[z1, z2, z3].map((z, k) => <Show key={k} at={z}><Shake at={z} dur={14} amount={10}><Txt x={230 + k * 300} y={360 + (k % 2) * 110} size={110} color="#f97316" stroke rotate={k % 2 ? 8 : -8}>ZIP!</Txt></Shake></Show>)}
    </>
  );
};

// 6  "But he was so fast, he didn't see a thing."  (the bunny prints are right there under his feet)
const S6 = () => {
  const { at, dur } = useLine();
  return (
    <>
      <Forest leaves={false} />
      <Trail from={[200, 1335]} to={[880, 1305]} n={6} at={0} stagger={0} size={1.35} glow={at("see")} />
      <FizzRun keys={[[0, 120], [dur, 860]]} size={0.85} look={[1, -0.4]} />
      <Txt x={540} y={340} size={96} bg="#f97316" at={at("fast")}>Too fast!</Txt>
      <Show at={at("thing")}><Pop at={at("thing")}><Txt x={540} y={520} size={130} color="#7c3aed" stroke>?</Txt></Pop></Show>
    </>
  );
};

// 7  "Tula went step by step, peeking under every leaf."
const S7 = () => {
  const { at, dur } = useLine();
  return (
    <>
      <Forest leaves={false} />
      <BigLeaf x={560} y={1300} lift={at("peeking")} color="#65a30d"><Rock x={600} y={1320} scale={0.35} /></BigLeaf>
      <BigLeaf x={760} y={1330} lift={at("under")} color="#ca8a04"><Icon name="flower" x={800} y={1300} size={80} color="#f472b6" /></BigLeaf>
      <BigLeaf x={880} y={1280} lift={at("leaf")} color="#84cc16"><Print x={930} y={1290} size={1.1} /></BigLeaf>
      <Move at={0} dur={dur} by={[170, 0]}>
        <Character id="tula" x={230} y={GROUND} size={0.9} mood="thinking" pose="hold" holding="search" look={[1, 0.7]} walk />
      </Move>
      <Txt x={250} y={330} size={84} bg="#16a34a" at={at("step", 1)}>Step...</Txt>
      <Txt x={540} y={330} size={84} bg="#16a34a" at={at("by")}>by...</Txt>
      <Txt x={800} y={330} size={84} bg="#16a34a" at={at("step", 2)}>step!</Txt>
      <Txt x={720} y={520} size={76} color="#3f6212" stroke at={at("peeking")}>Peek!</Txt>
    </>
  );
};

// 8  Tula: "Look! Tiny bunny footprints!"
const S8 = () => {
  const { at, frame } = useLine();
  return (
    <>
      <Forest leaves={false} />
      <Trail from={[450, 1340]} to={[900, 1300]} n={5} at={at("tiny")} stagger={6} size={1.25} glow={at("footprints")} />
      <Character id="tula" x={270} y={GROUND} size={0.9} mood={frame >= at("footprints") ? "excited" : "surprised"} pose="point" look={[1, 0.7]} jump={at("look")} />
      <Bubble x={690} y={620} at={at("bunny")} tail="down-left">
        <div style={{ width: 230, height: 170, position: "relative" }}><Print x={115} y={85} size={2.6} o={0.9} /></div>
      </Bubble>
      <Txt x={620} y={330} size={92} bg="#a16207" at={at("footprints")}>Footprints!</Txt>
    </>
  );
};

// 9  "The footprints led to a big mossy log."
const S9 = () => {
  const { at, frame } = useLine();
  const logAt = at("big");
  return (
    <>
      <Forest leaves={false} />
      <MossyLog x={700} at={logAt} glint={at("log") + 10} />
      <Trail from={[170, 1335]} to={[450, 1320]} n={5} at={at("led")} stagger={7} size={1.2} />
      <Character id="tula" x={250} y={GROUND} size={0.85} mood={frame >= at("log") ? "excited" : "thinking"} look={[1, 0.2]} />
      <Txt x={640} y={420} size={92} bg="#4d7c0f" at={at("mossy")}>Mossy log!</Txt>
    </>
  );
};

// 10  "Fizz zoomed back, huffing and puffing."
const S10 = () => {
  const { at } = useLine();
  const z = at("zoomed");
  return (
    <>
      <Forest leaves={false} />
      <MossyLog x={820} />
      <Character id="tula" x={520} y={GROUND} size={0.82} mood="surprised" face="left" look={[-1, -0.1]} />
      <FizzRun keys={[[0, -200], [z, -160], [z + 30, 210]]} size={0.88} mood="neutral" />
      <Puff x={250} y={700} at={at("huffing")} />
      <Puff x={250} y={700} at={at("puffing")} />
      <Show at={at("huffing")}><Shake at={at("huffing")} dur={14}><Txt x={250} y={420} size={90} color="#0284c7" stroke rotate={-8}>HUFF!</Txt></Shake></Show>
      <Show at={at("puffing")}><Shake at={at("puffing")} dur={14}><Txt x={520} y={520} size={90} color="#0284c7" stroke rotate={8}>PUFF!</Txt></Shake></Show>
    </>
  );
};

// 11  Fizz: "I'm the fastest. But I can't find it anywhere!"
const S11 = () => {
  const { at, frame } = useLine();
  const sad = frame >= at("but");
  return (
    <>
      <Forest leaves={false} />
      <Character id="tula" x={790} y={GROUND} size={0.85} mood={sad ? "worried" : "happy"} face="left" look={[-1, -0.1]} />
      <Character id="fizz" x={320} y={GROUND} size={0.95} mood={sad ? "sad" : "excited"} pose={sad ? "shrug" : "cheer"} look={[0.4, 0.4]} />
      <Txt x={320} y={330} size={88} bg="#f97316" at={at("fastest")} out={at("but")}>Fastest!</Txt>
      <Bubble x={400} y={360} thought tail="down-left" at={at("find")}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}><Glyph name="goldacorn" size={150} /><span style={{ fontSize: 120, color: "#7c3aed" }}>?</span></div>
      </Bubble>
    </>
  );
};

// 12  Tula: "Come, Fizz. Let's look together, slowly."  (the kind turn: Tula shares the clue instead of winning alone)
const S12 = () => {
  const { at, frame } = useLine();
  const tog = at("together");
  return (
    <>
      <Forest leaves={false} />
      <MossyLog x={860} glint={0} />
      <Character id="fizz" x={190} y={GROUND} size={0.82} mood={frame >= tog ? "happy" : "sad"} look={[1, -0.1]} />
      <Character id="tula" x={545} y={GROUND} size={0.82} mood="happy" pose={frame >= tog ? "open" : "wave"} face="left" look={[-1, -0.1]} />
      <Hearts x={360} y={760} at={tog} count={4} />
      <Txt x={420} y={340} size={96} bg="#16a34a" at={tog}>Together!</Txt>
      <Txt x={780} y={520} size={76} color="#15803d" stroke at={at("slowly")}>slowly...</Txt>
    </>
  );
};

/** The log seen from its open end: a big round hollow, close up. */
const LogEnd: React.FC<{ x?: number; y?: number; r?: number }> = ({ x = 540, y = 1040, r = 230 }) => (
  <svg style={{ position: "absolute", left: x - r - 40, top: y - r - 50, overflow: "visible" }} width={(r + 40) * 2} height={(r + 50) * 2} viewBox={`${-r - 40} ${-r - 50} ${(r + 40) * 2} ${(r + 50) * 2}`}>
    <ellipse cx={0} cy={r + 30} rx={r + 30} ry={22} fill="rgba(30,41,59,0.2)" />
    <circle cx={0} cy={0} r={r} fill="#b45309" stroke="#713f12" strokeWidth={10} />
    <circle cx={0} cy={0} r={r * 0.82} fill="#d97706" />
    <circle cx={0} cy={0} r={r * 0.66} fill="none" stroke="#b45309" strokeWidth={6} />
    <circle cx={0} cy={0} r={r * 0.58} fill="#3b2310" />
    <path d={`M${-r * 0.95} ${-r * 0.3} Q${-r * 0.7} ${-r * 1.15} 0 ${-r * 1.08} Q${r * 0.7} ${-r * 1.15} ${r * 0.95} ${-r * 0.3} Q${r * 0.7} ${-r * 0.55} ${r * 0.4} ${-r * 0.75} Q0 ${-r * 0.62} ${-r * 0.4} ${-r * 0.75} Q${-r * 0.7} ${-r * 0.55} ${-r * 0.95} ${-r * 0.3} Z`} fill="#4d7c0f" />
  </svg>
);

// 13  "They peeked in together. The golden acorn! Hooray!"
const S13 = () => {
  const { at, sec, frame } = useLine();
  const g = at("golden"), h = at("hooray");
  return (
    <>
      <Forest leaves={false} />
      <LogEnd />
      <Move at={g} dur={24} by={[0, -330]} scale={1.5}>
        <Icon name="goldacorn" x={540} y={1050} size={190} at={g} />
      </Move>
      <Sparkles x={540} y={760} at={g + 10} spread={260} color={GOLD} count={9} />
      <Character id="fizz" x={200} y={GROUND} size={0.85} mood={frame >= g ? "excited" : "surprised"} pose={frame >= h ? "cheer" : "idle"} look={frame >= g ? [1, -0.6] : [1, 0.2]} jump={h} at={sec(0.02)} />
      <Character id="tula" x={880} y={GROUND} size={0.8} mood={frame >= g ? "excited" : "surprised"} pose={frame >= h ? "cheer" : "idle"} face="left" look={frame >= g ? [-1, -0.6] : [-1, 0.2]} jump={h + 6} at={sec(0.02)} />
      <Txt x={540} y={330} size={84} bg="#0ea5e9" at={sec(0.05)} out={g}>Peek...</Txt>
      <Show at={h}><Shake at={h} dur={22} amount={10}><Txt x={540} y={340} size={130} color="#db2777" stroke rotate={-4}>HOORAY!</Txt></Shake></Show>
    </>
  );
};

// 14  The lesson: "Fast is fun, but going slow helps you see more."  (Pip, who hid the acorn, joins in)
const S14 = () => {
  const { at, sec } = useLine();
  return (
    <>
      <Forest />
      <Character id="pip" x={540} y={GROUND} size={0.7} mood="excited" pose="cheer" look={[0, 0]} at={sec(0.05)} />
      <Character id="fizz" x={210} y={GROUND} size={0.85} mood="happy" pose="hold" holding="goldacorn" look={[0.4, 0]} />
      <Character id="tula" x={870} y={GROUND} size={0.8} mood="happy" face="left" look={[-0.4, 0]} />
      <Txt x={540} y={300} size={76} bg="#f97316" at={at("fast")}>Fast is fun!</Txt>
      <Txt x={540} y={430} size={88} bg="#db2777" at={at("slow")}>Go slow...</Txt>
      <Txt x={540} y={575} size={120} color="#db2777" stroke at={at("see")}>SEE MORE!</Txt>
      <Sparkles x={540} y={500} at={at("see")} spread={380} color={GOLD} />
    </>
  );
};

// 15  Question to the viewer, back at the opening picture (loops into "I'll find the golden acorn first!").
const S15 = () => {
  const { at, sec } = useLine();
  return (
    <>
      <Opening at={sec(0.02)} youLook />
      <Txt x={540} y={290} size={84} bg="#7c3aed" at={at("you")}>And YOU?</Txt>
      <Txt x={320} y={450} size={80} bg="#f97316" rotate={-4} at={at("zoom")}>Zoom?</Txt>
      <Txt x={740} y={560} size={70} bg="#16a34a" rotate={4} at={at("look")}>Look closely?</Txt>
    </>
  );
};

export default episode({
  id: "e05",
  timing,
  world: "story",
  accent: GOLD,
  flags: { progress: true, chapters: true },
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15],
  chapters: [{ from: 0, title: "The hunt" }, { from: 5, title: "Fast or slow?" }, { from: 13, title: "Found it!" }],
});
