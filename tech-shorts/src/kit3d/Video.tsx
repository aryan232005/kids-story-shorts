// Remotion wrapper for a 3D film: the 3D picture, titles, word-by-word captions, voice and music.
import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill, Audio, getStaticFiles, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Freeze } from "remotion";
import { Captions, useFonts } from "../kit/Episode";
import { FONT } from "../kit/theme";
import { Movie, type Movie3D } from "./movie";

/** 24 = the cinema and cartoon frame rate. */
export const FPS3D = 24;
export const movieFrames = (m: Movie3D) => Math.ceil((m.timing.total + 0.4) * FPS3D);
const hasFile = (p: string) => { try { return getStaticFiles().some((f) => f.name === p); } catch { return true; } };

const Picture: React.FC<{ def: Movie3D; t: number; res: number }> = ({ def, t, res }) => {
  const { width, height } = useVideoConfig(); const ref = useRef<HTMLCanvasElement>(null); const movie = useRef<Movie | null>(null);
  useLayoutEffect(() => { movie.current ??= new Movie(def, width, height, ref.current!, res); movie.current.frame(t); movie.current.film.renderer.getContext().finish(); }, [def, t, width, height, res]);
  return <canvas ref={ref} width={width} height={height} style={{ width, height, display: "block" }} />;
};

const Titles: React.FC<{ def: Movie3D }> = ({ def }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const now = f / fps;
  return <>{(def.titles ?? []).map((q, i) => {
    const l = def.timing.lines[q.line], a = (q.line ? l.s : 0) + q.from, b = q.to === undefined ? def.timing.total + 1 : (q.line ? l.s : 0) + q.to; if (now < a || now > b) return null;
    const p = spring({ frame: (now - a) * fps, fps, config: { damping: 11, stiffness: 150 } }), o = interpolate(now, [b - 0.18, b], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const s: React.CSSProperties = q.plaque ? { background: "linear-gradient(180deg,#b7793f,#8a5427)", color: "#fff3d6", border: "7px solid #5d3516", borderRadius: 34, padding: "16px 46px", fontSize: q.size ?? (def.wide ? 60 : 66), boxShadow: "0 12px 26px rgba(0,0,0,.35), inset 0 4px 0 rgba(255,255,255,.25)" }
      : { color: "#ffe14d", WebkitTextStroke: "18px #14204d", paintOrder: "stroke fill", fontSize: q.size ?? (def.wide ? 92 : 100), filter: "drop-shadow(0 8px 0 rgba(10,16,50,.45))" };
    return <div key={i} style={{ position: "absolute", top: q.top ?? (def.wide ? 60 : 165), left: 0, right: 0, display: "flex", justifyContent: "center", opacity: o }}><div style={{ fontFamily: FONT, fontWeight: 900, lineHeight: 1.05, textAlign: "center", maxWidth: def.wide ? 1500 : 1000, transform: `scale(${0.4 + 0.6 * p}) rotate(${(1 - p) * -8 - 1.5}deg)`, ...s }}>{q.text}</div></div>;
  })}</>;
};

export const MovieVideo: React.FC<{ def: Movie3D; captions?: boolean; at?: number[]; res?: number }> = ({ def, captions = true, at, res = 1 }) => {
  useFonts(); const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = at?.length ? at[f] : f / fps; const music = `music/${def.id}.wav`;
  const over = <><Titles def={def} />{captions && <Captions t={def.timing} accent={def.accent ?? "#ffe14d"} wide={def.wide} />}</>;
  return <AbsoluteFill style={{ background: "#0b1558" }}>
    <Picture def={def} t={t} res={res} />
    {at?.length ? <Freeze frame={Math.round(t * fps)}>{over}</Freeze> : over}
    {!!at?.length && <div style={{ position: "absolute", left: 0, top: 0, background: "#000a", color: "#fff", font: `700 ${def.wide ? 56 : 44}px sans-serif`, padding: "6px 18px" }}>{`L${Math.max(0, def.timing.lines.filter((l) => t >= l.s).length - 1)} · ${t.toFixed(1)}s`}</div>}
    {!at?.length && hasFile(def.timing.voice) && <Audio src={staticFile(def.timing.voice)} />}
    {!at?.length && hasFile(music) && <Audio src={staticFile(music)} volume={def.musicVolume ?? 0.12} />}
  </AbsoluteFill>;
};
