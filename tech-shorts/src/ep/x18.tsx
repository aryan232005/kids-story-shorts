// x18: Munnu and the Jam Mystery | Panchatantra Full Story  (16:9 long video, daily run 2027-01-02; the Short is e34)
// PANCHATANTRA SERIES #13: The Loyal Mongoose (Panchatantra Book 5), told kindly: a goose's egg to guard, a wobbly jam pot, red JAM paw prints,
// and a friend who is blamed too quickly. Nobody is hurt, nothing breaks, Bobo says sorry and the egg hatches.
// The film is 3D: src/ep3d/x18.ts (places and props: src/ep3d/jam.ts, src/kit3d/kitchen.ts). This file only holds the thumbnail and a plain flat stand-in.
import React from "react";
import { AbsoluteFill } from "remotion";
import timing from "../timing/x18.json";
import { episode, Character } from "../kit";

const Art: React.FC = () => <AbsoluteFill style={{ background: "linear-gradient(#ffe2b0 0 62%, #b98656 62%)" }}><Character id="bobo" x={760} y={800} size={0.9} mood="surprised" pose="open" /></AbsoluteFill>;

export default episode({
  id: "x18",
  timing,
  world: "story",
  wide: true,
  accent: "#d3122f",
  flags: {},
  thumb: { art: Art, title: "Did he REALLY do it?", sub: "Look closely!", side: "right", color: "#fde047",
    poster: { img: "thumbart/x18.png", sign: "Munnu & the|*JAM*|Mystery", hook: "Did he|REALLY|*DO IT?*", tag: "A Panchatantra|Tale", signX: 1430, signY: 230, hookX: 1590, hookY: 690 } },
  scenes: timing.lines.map(() => Art),
});
