// node scripts/thumb.mjs eNN|xNN  ->  out/thumbs/<ep>-thumb.jpg
//   wide 16:9 episode -> 1280x720 (YouTube thumbnail, kept under 2 MB)
//   9:16 Short        -> 1080x1920 (YouTube Shorts / Instagram Reels cover)
// The picture + title come from `thumb: {...}` in src/ep/<ep>.tsx (see src/kit/thumb.tsx).
import { join } from "node:path";
import { mkdirSync, statSync } from "node:fs";
import { ROOT, needEpisode, bundleProject, browserExecutable } from "./lib.mjs";

const ep = process.argv[2];
needEpisode(ep);
const { renderStill, selectComposition } = await import("@remotion/renderer");
const serveUrl = await bundleProject();
let composition = await selectComposition({ serveUrl, id: `thumb-${ep}`, inputProps: { ep }, browserExecutable: browserExecutable() });
const frame = Math.min(composition.durationInFrames - 1, composition.defaultProps?.frame ?? 0); // thumb.frame from the episode
const inputProps = { ep, frame };
const wide = composition.width > composition.height;
mkdirSync(join(ROOT, "out/thumbs"), { recursive: true });
const output = join(ROOT, "out/thumbs", `${ep}-thumb.jpg`);
await renderStill({ serveUrl, composition, inputProps, output, frame, imageFormat: "jpeg", jpegQuality: 90, scale: wide ? 2 / 3 : 1,
  browserExecutable: browserExecutable(), timeoutInMilliseconds: 180000 });
const mb = statSync(output).size / 1e6;
console.log(`thumb: ${output} (${Math.round(composition.width * (wide ? 2 / 3 : 1))}x${Math.round(composition.height * (wide ? 2 / 3 : 1))}, ${mb.toFixed(2)} MB)${mb > 2 ? "  WARNING: over YouTube's 2 MB limit" : ""}`);
