// Motion wrappers. All "at" values are LOCAL frames from useLine() (use at("word") or sec(0.3)).
import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const ease = (frame: number, at: number, dur: number) =>
  interpolate(frame, [at, at + Math.max(1, dur)], [0, 1], { ...clamp, easing: Easing.bezier(0.33, 1, 0.68, 1) });
export const springIn = (frame: number, fps: number, at: number, stiff = 180) =>
  spring({ frame: frame - at, fps, config: { damping: 13, stiffness: stiff, mass: 0.7 } });

type Wrap = { children: React.ReactNode; at?: number };

/** Springs children in. from: "scale" | "up" | "down" | "left" | "right" | "fade". Hidden before `at`. */
export const Pop: React.FC<Wrap & { from?: "scale" | "up" | "down" | "left" | "right" | "fade"; dist?: number }> =
  ({ children, at = 0, from = "scale", dist = 160 }) => {
    const f = useCurrentFrame(); const { fps } = useVideoConfig();
    if (f < at) return null;
    const p = springIn(f, fps, at);
    const o = Math.min(1, (f - at) / 5);
    const off = (1 - p) * dist;
    const t = from === "scale" ? `scale(${0.3 + 0.7 * p})` : from === "up" ? `translateY(${off}px)` : from === "down" ? `translateY(${-off}px)`
      : from === "left" ? `translateX(${-off}px)` : from === "right" ? `translateX(${off}px)` : "";
    return <AbsoluteFill style={{ opacity: o, transform: t, transformOrigin: "center 700px" }}>{children}</AbsoluteFill>;
  };

/** Fades children in at `at`, or out if `out`. */
export const Fade: React.FC<Wrap & { dur?: number; out?: boolean }> = ({ children, at = 0, dur = 8, out }) => {
  const f = useCurrentFrame(); const p = ease(f, at, dur);
  return <AbsoluteFill style={{ opacity: out ? 1 - p : p }}>{children}</AbsoluteFill>;
};

/** Hide children until `at` (and optionally after `until`). Hard cut, no animation. */
export const Show: React.FC<Wrap & { until?: number }> = ({ children, at = 0, until = Infinity }) => {
  const f = useCurrentFrame();
  return f >= at && f < until ? <AbsoluteFill>{children}</AbsoluteFill> : null;
};

/** Translates children by `by` = [dx, dy] between at and at+dur. */
export const Move: React.FC<Wrap & { dur?: number; by: [number, number]; rotate?: number; scale?: number }> =
  ({ children, at = 0, dur = 20, by, rotate = 0, scale = 1 }) => {
    const f = useCurrentFrame(); const p = ease(f, at, dur);
    return <AbsoluteFill style={{ transform: `translate(${by[0] * p}px, ${by[1] * p}px) rotate(${rotate * p}deg) scale(${1 + (scale - 1) * p})`, transformOrigin: "center 700px" }}>{children}</AbsoluteFill>;
  };

/** Shakes children for `dur` frames starting at `at` (impact, "Clunk."). */
export const Shake: React.FC<Wrap & { dur?: number; amount?: number }> = ({ children, at = 0, dur = 12, amount = 16 }) => {
  const f = useCurrentFrame(); const k = f >= at && f < at + dur ? (1 - (f - at) / dur) * amount : 0;
  return <AbsoluteFill style={{ transform: `translate(${Math.sin(f * 2.3) * k}px, ${Math.cos(f * 3.1) * k * 0.6}px)` }}>{children}</AbsoluteFill>;
};

/** Gentle idle bob so nothing is ever frozen. */
export const Float: React.FC<Wrap & { amp?: number; speed?: number; phase?: number }> = ({ children, amp = 10, speed = 1, phase = 0 }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ transform: `translateY(${Math.sin(f / 22 * speed + phase) * amp}px)` }}>{children}</AbsoluteFill>;
};

/** Repeating heartbeat scale around point (x, y). */
export const Pulse: React.FC<Wrap & { x: number; y: number; amount?: number; period?: number }> = ({ children, at = 0, x, y, amount = 0.08, period = 30 }) => {
  const f = useCurrentFrame(); const t = f < at ? 0 : ((f - at) % period) / period;
  const s = 1 + amount * Math.max(0, Math.sin(t * Math.PI));
  return <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: `${x}px ${y}px` }}>{children}</AbsoluteFill>;
};

/** Zoom the whole scene toward (x, y) from `at`. */
export const Zoom: React.FC<Wrap & { x?: number; y?: number; to?: number; dur?: number }> = ({ children, at = 0, x = 540, y = 760, to = 1.6, dur = 24 }) => {
  const f = useCurrentFrame(); const p = ease(f, at, dur);
  return <AbsoluteFill style={{ transform: `scale(${1 + (to - 1) * p})`, transformOrigin: `${x}px ${y}px` }}>{children}</AbsoluteFill>;
};
