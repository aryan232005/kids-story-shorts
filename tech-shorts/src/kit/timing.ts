// Timing written by scripts/make-voice.mjs, and the useLine() hook every scene uses.
import { createContext, useContext } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";

export type Word = { shown: string; spoken: string; s: number; e: number }; // seconds, absolute
export type Line = { i: number; s: number; e: number; shown: string; spoken: string; words: Word[]; speaker?: string };
export type Timing = { episode: string; fps: number; total: number; voice: string; silent?: boolean; lines: Line[] };

export const norm = (w: string) => w.toLowerCase().replace(/[^a-z0-9]+/g, "");

type LineCtx = { line: Line; from: number; dur: number };
export const LineContext = createContext<LineCtx | null>(null);

/**
 * Inside a scene: everything is in LOCAL frames (0 = the moment this line starts).
 *   const { frame, dur, at, sec } = useLine();
 *   at("bridge")        -> local frame where the word "bridge" starts being spoken
 *   at("the", 2)        -> 2nd "the" in the line
 *   at("bridge", 1, "e")-> where it ends
 *   sec(0.4)            -> 0.4 s in frames
 * at() throws if the word is not in the line, so a typo fails tsc-free but loudly at render/sheet time.
 */
export function useLine() {
  const ctx = useContext(LineContext);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (!ctx) throw new Error("useLine() used outside a scene");
  const { line, from, dur } = ctx;
  const at = (word: string, nth = 1, edge: "s" | "e" = "s") => {
    const target = norm(word.split(/\s+/)[0]);
    let seen = 0;
    for (const w of line.words) {
      if (norm(w.shown) === target || norm(w.spoken) === target || norm(w.spoken.split(/\s+/)[0]) === target) {
        if (++seen === nth) return Math.max(0, Math.round(w[edge] * fps) - from);
      }
    }
    throw new Error(`at("${word}"${nth > 1 ? ", " + nth : ""}): not found in line ${line.i}: "${line.shown}"`);
  };
  const sec = (s: number) => Math.round(s * fps);
  return { frame, dur, fps, line, at, sec, progress: Math.min(1, frame / dur) };
}
