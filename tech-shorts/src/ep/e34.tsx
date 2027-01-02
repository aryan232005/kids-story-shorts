// e34: Munnu and the Jam Mystery  (9:16 Short, daily run 2027-01-02; the long version is x18)
// PANCHATANTRA SERIES #13: The Loyal Mongoose, kid-safe. Hook (Question): "Who made this big, jammy mess? Can you guess?"
// The film is 3D: src/ep3d/e34.ts. This file only holds the thumbnail and a plain flat stand-in.
import React from "react";
import { AbsoluteFill } from "remotion";
import timing from "../timing/e34.json";
import { episode, Character } from "../kit";

const Art: React.FC = () => <AbsoluteFill style={{ background: "linear-gradient(#ffe2b0 0 62%, #b98656 62%)" }}><Character id="bobo" x={540} y={1300} size={1.1} mood="thinking" pose="think" /></AbsoluteFill>;

export default episode({
  id: "e34",
  timing,
  world: "story",
  accent: "#d3122f",
  flags: {},
  thumb: { art: Art, title: "Who made this mess?", sub: "Follow the prints!", color: "#fde047",
    poster: { img: "thumbart/e34.png", sign: "Munnu & the|*JAM*|Mystery", hook: "Who made|this|*MESS?*", tag: "A Panchatantra|Tale", signY: 290, hookX: 700, hookY: 1640 } },
  scenes: timing.lines.map(() => Art),
});
