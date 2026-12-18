// node scripts/render.mjs eNN|xNN [--vertical] [--no-intro]   (long xNN videos get the channel intro in front: scripts/add-intro.mjs)  ->  out/eNN-<slug>.mp4  (1080x1920, 60 fps, H.264 + AAC)
import { join } from "node:path";
import { mkdirSync, statSync } from "node:fs";
import { ROOT, needEpisode, slugify, bundleProject, browserExecutable } from "./lib.mjs";

const ep = process.argv[2];
const s = needEpisode(ep);
const { renderMedia, selectComposition } = await import("@remotion/renderer");
const serveUrl = await bundleProject();
const vertical = process.argv.includes("--vertical"); // wide episode -> 9:16 cut, out/eNN-<slug>-vertical.mp4
const id = vertical ? `${ep}-vertical` : `${ep}-${slugify(s.slug)}`, inputProps = { ep };
const composition = await selectComposition({ serveUrl, id, inputProps, browserExecutable: browserExecutable() });
mkdirSync(join(ROOT, "out"), { recursive: true });
const outputLocation = join(ROOT, "out", `${ep}-${s.slug}${vertical ? "-vertical" : ""}.mp4`);
let last = -1;
await renderMedia({
  serveUrl, composition, inputProps, outputLocation, codec: "h264", crf: 20, audioCodec: "aac", audioBitrate: "192k",
  browserExecutable: browserExecutable(), timeoutInMilliseconds: 120000,
  onProgress: ({ progress }) => { const p = Math.floor(progress * 10); if (p !== last) { last = p; process.stdout.write(`${p * 10}% `); } },
});
console.log(`\nrender: ${outputLocation} (${(statSync(outputLocation).size / 1e6).toFixed(1)} MB, ${(composition.durationInFrames / 60).toFixed(1)} s)`);
if (/^x\d+$/.test(ep) && !vertical && !process.argv.includes("--no-intro")) {
  const { execFileSync } = await import("node:child_process");
  execFileSync(process.execPath, [join(ROOT, "scripts/add-intro.mjs"), ep], { stdio: "inherit" });
}
