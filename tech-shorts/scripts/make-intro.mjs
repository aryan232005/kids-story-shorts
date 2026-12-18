// node scripts/make-intro.mjs  ->  assets/intro/intro.mp4  (1920x1080, 60 fps, 7 s, with jingle)
// Re-run only if src/brand/Intro.tsx or scripts/make-intro-audio.py change. scripts/add-intro.mjs then puts
// assets/intro/intro.mp4 in front of every long xNN video (render.mjs does that automatically).
import { join } from "node:path";
import { execFileSync } from "node:child_process";
import { mkdirSync, statSync } from "node:fs";
import { ROOT, bundleProject, browserExecutable } from "./lib.mjs";

execFileSync("python3", [join(ROOT, "scripts/make-intro-audio.py")], { stdio: "inherit" });
const { renderMedia, selectComposition } = await import("@remotion/renderer");
const serveUrl = await bundleProject();
const composition = await selectComposition({ serveUrl, id: "brand-intro", inputProps: {}, browserExecutable: browserExecutable() });
mkdirSync(join(ROOT, "assets/intro"), { recursive: true });
const out = join(ROOT, "assets/intro/intro.mp4");
await renderMedia({ serveUrl, composition, inputProps: {}, outputLocation: out, codec: "h264", crf: 18, audioCodec: "aac", audioBitrate: "192k",
  browserExecutable: browserExecutable(), timeoutInMilliseconds: 120000 });
console.log(`intro: ${out} (${(statSync(out).size / 1e6).toFixed(1)} MB, ${(composition.durationInFrames / 60).toFixed(1)} s)`);
