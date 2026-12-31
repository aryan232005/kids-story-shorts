// Turns an EpisodeDef (timing + one scene per line) into the finished Short:
// background stage, scenes synced to the voice, captions, progress/chapters overlays, voice + music.
import React, { useEffect, useState } from "react";
import { AbsoluteFill, Audio, Freeze, Sequence, continueRender, delayRender, interpolate, staticFile, useCurrentFrame, useVideoConfig, getStaticFiles } from "remotion";
import "@fontsource/rubik/500.css";
import "@fontsource/rubik/800.css";
import "@fontsource/rubik/900.css";
import { LineContext, Timing } from "./timing";
import { C, FONT, LookContext, col, makeLook, useLook } from "./theme";
import { Sky, Hills } from "./scenery";
import { CAST } from "./character";

export type EpisodeFlags = { neon?: boolean; progress?: boolean; chapters?: boolean; pastel?: boolean };
export type EpisodeDef = {
  id: string;
  timing: Timing;
  scenes: React.FC[];                       // exactly one per script line
  flags?: EpisodeFlags;
  accent?: string;                          // caption highlight + progress color
  chapters?: { from: number; title: string }[]; // line index where each chapter starts (used when flags.chapters)
  musicVolume?: number;                     // default 0.12
  world?: "story" | "box";                  // story = sky + hills default background (kids stories). box = paper grid.
  wide?: boolean;                           // 16:9 landscape (1920x1080) for long videos (Bobo the Story Explorer). Default = 9:16 Short.
  vfocus?: (number | [number, number, string?] | undefined)[]; // wide episodes, vertical cut, per line: x to centre on (default 960), or [x, scale, colour under the picture]
  /** Thumbnail (YouTube / Instagram cover): see src/kit/thumb.tsx and scripts/thumb.mjs. */
  thumb?: ThumbDef;
};
export type ThumbDef = {
  frame?: number;          // global frame of the video to freeze as the picture (pick one with no stickers on screen)
  art?: React.FC;          // OR: custom art drawn for the thumbnail (same frame size as the video; no useLine() inside)
  title: string;           // 2-5 big words, e.g. "Where is Little Deer?"
  sub?: string;            // optional small sticker, e.g. "Can you spot her?"
  side?: "left" | "right"; // wide thumbs: which side the title sits on (put the characters on the other side)
  color?: string;          // title colour (default: the episode accent)
  poster?: import("./poster").PosterDef; // the rich poster thumbnail (AI art in public/thumbart + wooden sign + hook burst); wins over frame/art
};
/** Frame size of an episode: 1080x1920 Short, or 1920x1080 when wide. */
export const dims = (def: { wide?: boolean }) => (def.wide ? { width: 1920, height: 1080 } : { width: 1080, height: 1920 });
export const episode = (d: EpisodeDef) => d;

const FPS = 60;
export const durationOf = (t: Timing) => Math.ceil((t.total + 0.4) * FPS);
const lineFrames = (t: Timing) => t.lines.map((l, i) => {
  const from = i === 0 ? 0 : Math.round(l.s * FPS);
  const to = i === t.lines.length - 1 ? durationOf(t) : Math.round(t.lines[i + 1].s * FPS);
  return { from, dur: Math.max(1, to - from) };
});

export function useFonts() {
  const [h] = useState(() => delayRender("fonts"));
  useEffect(() => {
    Promise.all(["500", "800", "900"].map((w) => document.fonts.load(`${w} 60px Rubik`))).catch(() => {}).finally(() => continueRender(h));
  }, [h]);
}

/** Background: warm paper with an isometric grid, or a dark neon grid. Drifts slowly. */
export const Stage: React.FC = () => {
  const look = useLook(); const f = useCurrentFrame(); const off = (f * 0.4) % 80;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 38%, ${look.bg} 0%, ${look.bg} 45%, ${look.bg2} 100%)` }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <pattern id="iso" width="80" height="46.19" patternUnits="userSpaceOnUse" patternTransform={`translate(${off} ${off * 0.577})`}>
            <path d="M0 0 L80 46.19 M80 0 L0 46.19" stroke={look.grid} strokeWidth={look.neon ? 2 : 2.5} />
          </pattern>
          <radialGradient id="fade" cx="50%" cy="40%" r="65%"><stop offset="0%" stopColor="white" stopOpacity="1" /><stop offset="100%" stopColor="white" stopOpacity="0" /></radialGradient>
          <mask id="m"><rect width="1080" height="1920" fill="url(#fade)" /></mask>
        </defs>
        <rect width="1080" height="1920" fill="url(#iso)" mask="url(#m)" />
      </svg>
    </AbsoluteFill>
  );
};

/** Word-by-word captions in chunks of ~3 words, current word highlighted. Lives at y 1400-1600. */
export const Captions: React.FC<{ t: Timing; accent: string; wide?: boolean; frame?: number; labelTop?: number }> = ({ t, accent, wide, frame, labelTop }) => {
  const cf = useCurrentFrame(); const { fps } = useVideoConfig(); const now = (frame ?? cf) / fps; const look = useLook(); // any frame rate (3D films: 24)
  const li = Math.max(0, t.lines.findIndex((l, i) => now < (t.lines[i + 1]?.s ?? Infinity)));
  const line = t.lines[li]; if (!line) return null;
  const chunks: typeof line.words[] = []; let cur: typeof line.words = [];
  for (const w of line.words) {
    cur.push(w);
    const chars = cur.map((x) => x.shown).join(" ").length;
    if (cur.length >= (wide ? 5 : 3) || chars > (wide ? 30 : 15) || /[.,!?;:]$/.test(w.shown)) { chunks.push(cur); cur = []; }
  }
  if (cur.length) chunks.push(cur);
  let ci = chunks.findIndex((c) => now < c[c.length - 1].e + 0.02); if (ci < 0) ci = chunks.length - 1;
  const chunk = chunks[ci]; if (!chunk) return null;
  const since = (now - chunk[0].s) * FPS;
  const pop = interpolate(since, [0, 5], [0.86, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const who = line.speaker && line.speaker !== "narrator" ? CAST[line.speaker] : undefined;
  return (
    <>
    {who && <div style={{ position: "absolute", top: labelTop ?? (wide ? 846 : 1372), left: 0, width: wide ? 1920 : 1080, display: "flex", justifyContent: "center" }}>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: wide ? 38 : 46, color: "white", background: who.color, border: "6px solid #0f172a", borderRadius: 40, padding: "4px 30px",
        WebkitTextStroke: "8px #0f172a", paintOrder: "stroke fill" }}>{who.name}</div>
    </div>}
    <div style={wide
      ? { position: "absolute", left: 160, width: 1600, top: 896, height: 150, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pop})` }
      : { position: "absolute", left: 90, width: 860, top: 1420, height: 190, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pop})` }}>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: wide ? 66 : 88, lineHeight: 1.12, display: "flex", flexWrap: "wrap", justifyContent: "center", columnGap: wide ? 26 : 34, color: "white", WebkitTextStroke: wide ? "11px #0f172a" : "14px #0f172a", paintOrder: "stroke fill",
        filter: look.neon ? "drop-shadow(0 0 12px rgba(0,0,0,0.9))" : "drop-shadow(0 8px 0 rgba(15,23,42,0.35))" }}>
        {chunk.map((w, i) => {
          const active = now >= w.s && now < w.e + 0.05;
          return <span key={i} style={{ color: active ? col(accent) : "white", display: "inline-block", transform: active ? "scale(1.08)" : undefined }}>{w.shown}</span>;
        })}
      </div>
    </div>
    </>
  );
};

const Progress: React.FC<{ total: number; accent: string }> = ({ total, accent }) => {
  const f = useCurrentFrame();
  return <div style={{ position: "absolute", left: 0, top: 0, height: 12, width: `${(f / total) * 100}%`, background: col(accent), boxShadow: `0 0 16px ${col(accent)}` }} />;
};

const Chapters: React.FC<{ def: EpisodeDef; frames: { from: number }[] }> = ({ def, frames }) => {
  const f = useCurrentFrame(); const look = useLook();
  const n = def.timing.lines.length;
  const ch = def.chapters?.length ? def.chapters : def.world === "story"
    ? [{ from: 0, title: "Once upon a time" }, { from: Math.floor(n * 0.3), title: "Uh-oh!" }, { from: Math.floor(n * 0.75), title: "The lesson" }]
    : [{ from: 0, title: "The problem" }, { from: Math.floor(def.timing.lines.length * 0.25), title: "How it works" }, { from: Math.floor(def.timing.lines.length * 0.6), title: "The twist" }];
  let k = 0; ch.forEach((c, i) => { if (f >= (frames[c.from]?.from ?? 0)) k = i; });
  const since = f - (frames[ch[k].from]?.from ?? 0);
  const p = interpolate(since, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", top: 70, left: 0, width: 1080, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
      <div style={{ display: "flex", gap: 12 }}>{ch.map((_, i) => <div key={i} style={{ width: 70, height: 12, borderRadius: 6, background: i <= k ? col(def.accent ?? C.sky) : look.neon ? "#26306a" : "#d6cdbb" }} />)}</div>
      <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 44, color: look.sub, letterSpacing: 2, textTransform: "uppercase", opacity: p, transform: `translateY(${(1 - p) * 20}px)` }}>{ch[k].title}</div>
    </div>
  );
};

const MissingScene: React.FC<{ i: number }> = ({ i }) => (
  <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
    <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 90, color: "#ef4444" }}>MISSING SCENE {i}</div>
  </AbsoluteFill>
);

/** The visual body (no audio). Used by the video and the contact sheet. */
export const EpisodeBody: React.FC<{ def: EpisodeDef; captions?: boolean; overlays?: boolean }> = ({ def, captions = true, overlays = true }) => {
  useFonts();
  const { timing: t, flags = {} } = def; const accent = def.accent ?? (flags.neon ? "#22d3ee" : C.yellow);
  const look = makeLook(!!flags.neon, accent); const frames = lineFrames(t);
  return (
    <LookContext.Provider value={look}>
      <AbsoluteFill style={{ overflow: "hidden" }}>
        {def.world === "story" ? (def.wide ? <Sky /> : <><Sky /><Hills /></>) : <Stage />}
        {t.lines.map((line, i) => {
          const Scene = def.scenes[i]; const { from, dur } = frames[i];
          return (
            <Sequence key={i} from={from} durationInFrames={dur} name={`L${i}: ${line.shown.slice(0, 40)}`}>
              <LineContext.Provider value={{ line, from, dur }}>
                <SceneCamera dur={dur} pastel={flags.pastel} wide={def.wide}>{Scene ? <Scene /> : <MissingScene i={i} />}</SceneCamera>
              </LineContext.Provider>
            </Sequence>
          );
        })}
        {overlays && flags.chapters && <Chapters def={def} frames={frames} />}
        {overlays && flags.progress && <Progress total={durationOf(t)} accent={accent} />}
        {captions && <Captions t={t} accent={accent} wide={def.wide} />}
      </AbsoluteFill>
    </LookContext.Provider>
  );
};

/** Slow push-in on every scene so the frame is never static. */
const SceneCamera: React.FC<{ dur: number; pastel?: boolean; wide?: boolean; children: React.ReactNode }> = ({ dur, pastel, wide, children }) => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, dur], [1, 1.035], { extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: wide ? "960px 470px" : "540px 760px", filter: pastel ? "saturate(0.72) brightness(1.06) contrast(0.94)" : undefined }}>{children}</AbsoluteFill>;
};

const hasFile = (p: string) => { try { return getStaticFiles().some((f) => f.name === p); } catch { return true; } };

/** The full Short: body + voice + music. */
export const EpisodeVideo: React.FC<{ def: EpisodeDef }> = ({ def }) => {
  const music = `music/${def.id}.wav`;
  return (
    <AbsoluteFill>
      <EpisodeBody def={def} />
      {hasFile(def.timing.voice) && <Audio src={staticFile(def.timing.voice)} />}
      {hasFile(music) && <Audio src={staticFile(music)} volume={def.musicVolume ?? 0.12} />}
    </AbsoluteFill>
  );
};

/**
 * Vertical (9:16, 1080x1920) cut of a WIDE episode: the 16:9 picture (no captions) big in the middle,
 * the title on top, phone-size captions below. Same voice + music. Pan per line with def.vfocus.
 */
export const VERTICAL_SCALE = 0.72;
export const VerticalVideo: React.FC<{ def: EpisodeDef; title: string }> = ({ def, title }) => {
  useFonts();
  const f = useCurrentFrame(); const frames = lineFrames(def.timing);
  const accent = def.accent ?? C.yellow; const look = makeLook(false, accent);
  let li = 0; frames.forEach((fr, i) => { if (f >= fr.from) li = i; });
  const vf = def.vfocus?.[li]; const [cx, S, under] = Array.isArray(vf) ? [vf[0], vf[1], vf[2]] : [vf ?? 960, VERTICAL_SCALE, undefined];
  const PW = 1920 * S, PH = 1080 * VERTICAL_SCALE, TOP = 320;
  const left = Math.min(0, Math.max(1080 - PW, 540 - cx * S));
  const music = `music/${def.id}.wav`;
  return (
    <LookContext.Provider value={look}>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, #fdf2f8 0%, #f5f3ff 45%, #ede9fe 100%)", overflow: "hidden" }}>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.5 }}>
          {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(i * 263) % 1080} cy={(i * 467) % 1920} r={6 + (i % 4) * 3} fill={i % 3 ? "#f9a8d4" : "#c4b5fd"} opacity={0.5} />)}
        </svg>
        <div style={{ position: "absolute", top: 50, left: 0, width: 1080, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
          <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 40, color: "white", background: "#7c3aed", borderRadius: 40, padding: "6px 30px", letterSpacing: 1 }}>Hoppleberry Hill</div>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 78, lineHeight: 1.05, textAlign: "center", maxWidth: 980, color: col(accent), WebkitTextStroke: "12px #1e1b4b", paintOrder: "stroke fill" }}>{title}</div>
        </div>
        <div style={{ position: "absolute", left: 0, top: TOP, width: 1080, height: PH, overflow: "hidden", background: under ?? "#1e2a55", boxShadow: "0 18px 40px rgba(30,27,75,0.25)", borderTop: "8px solid white", borderBottom: "8px solid white", boxSizing: "content-box" }}>
          <div style={{ position: "absolute", left, top: 0, width: 1920, height: 1080, transform: `scale(${S})`, transformOrigin: "0 0" }}>
            <EpisodeBody def={def} captions={false} />
          </div>
        </div>
        <div style={{ position: "absolute", inset: 0, top: TOP + PH + 70 - 1372 }}><Captions t={def.timing} accent={accent} /></div>
      </AbsoluteFill>
      {hasFile(def.timing.voice) && <Audio src={staticFile(def.timing.voice)} />}
      {hasFile(music) && <Audio src={staticFile(music)} volume={def.musicVolume ?? 0.12} />}
    </LookContext.Provider>
  );
};

/** Contact sheet: `count` frames of the episode in a grid, labelled with line number and time. */
export const SHEET = { cols: 6, cellW: 300, cellH: 533, label: 44 };
const cellOf = (wide?: boolean) => (wide ? { cols: 6, cellW: 400, cellH: 225 } : SHEET);
export const sheetSize = (count: number, wide?: boolean) => { const c = cellOf(wide); return { width: c.cols * c.cellW, height: Math.ceil(count / c.cols) * (c.cellH + SHEET.label) }; };
export function sheetFrames(def: EpisodeDef, count: number) {
  const fr = lineFrames(def.timing); const out: number[] = [];
  const per = Math.max(1, Math.floor(count / fr.length));
  fr.forEach(({ from, dur }) => { for (let k = 0; k < per; k++) out.push(from + Math.round(dur * (per === 1 ? 0.6 : 0.2 + (0.7 * k) / (per - 1)))); });
  const total = durationOf(def.timing);
  for (let k = 0; out.length < count; k++) out.push(Math.round(((k + 0.5) / count) * total));
  return out.slice(0, count).sort((a, b) => a - b);
}
export const Sheet: React.FC<{ def: EpisodeDef; count: number }> = ({ def, count }) => {
  const frames = sheetFrames(def, count); const fr = lineFrames(def.timing);
  const { width, height } = useVideoConfig();
  const cell = { ...SHEET, ...cellOf(def.wide) }; const d = dims(def);
  return (
    <AbsoluteFill style={{ background: "#111", width, height }}>
      {frames.map((f, k) => {
        const li = fr.findIndex((x) => f >= x.from && f < x.from + x.dur);
        return (
          <div key={k} style={{ position: "absolute", left: (k % cell.cols) * cell.cellW, top: Math.floor(k / cell.cols) * (cell.cellH + SHEET.label), width: cell.cellW, height: cell.cellH + SHEET.label }}>
            <div style={{ height: SHEET.label, color: "white", fontFamily: "monospace", fontSize: 24, padding: "8px 10px", boxSizing: "border-box", background: li % 2 ? "#222" : "#333" }}>
              L{li} · {(f / FPS).toFixed(1)}s
            </div>
            <div style={{ width: d.width, height: d.height, transform: `scale(${cell.cellW / d.width})`, transformOrigin: "0 0", position: "relative", overflow: "hidden" }}>
              <Freeze frame={f}><EpisodeBody def={def} /></Freeze>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
