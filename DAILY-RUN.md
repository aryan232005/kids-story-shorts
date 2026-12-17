# Daily story run (cloud)

You are making ONE new animated kids' story video (ages 6-10) for Aryan's channel **Hoppleberry Hill**
(tagline: "Tiny stories with big hearts"; the cast lives in the meadow-town of Hoppleberry Hill), from start to finished MP4.
This repo is the whole studio. Work in `tech-shorts/` (paths below are relative to it). Be the writer, the safety reviewer, the animator and the editor.
Quality bar: something a parent would happily show their kid, and that doesn't look like yesterday's video.

## FORMAT (Aryan's standing request, from 2026-12-17): every daily video is 16:9 LANDSCAPE, 1920x1080
- Build every daily `eNN` episode with `episode({ ..., wide: true })` -> 1920x1080, 60 fps. Never make a 9:16 (1080x1920) daily again.
- Wide layout (Part A8b of the guide): feet stand on `GY = 800`; art lives in y 60..830 and x 80..1840; captions own y 846-1046;
  the kit's Backdrop/Hills/Room/Rain are only 1080 wide, so draw full-width scenery in the episode or reuse the wide `World`,
  `Butterflies`, `Bird`, `Notes` from `src/ep/x01.tsx` (see how `src/ep/x02.tsx` imports them). Use `<Txt maxWidth={1760}>`
  so short labels stay on one line; text 56-110 px. Spread characters across the width (e.g. x 600 / 1000 / 1350, size 0.6-0.8).
- Study `src/ep/x02.tsx` (wide) in addition to e01 and the newest eNN before writing scenes.
- Length stays 40-58 s (12-16 lines) unless Aryan asks otherwise. Contact sheet and render work the same; check
  `out/eNN-<slug>.mp4` is 1920x1080 with ffprobe before delivering.
- A 16:9 video is not a YouTube Short (Shorts must be vertical or square): it uploads as a normal video, so do NOT put
  `#shorts` in the metadata and don't call it a Short in the title/description.

## 0. Setup (about 3 min)
```bash
cd tech-shorts
ONNXRUNTIME_NODE_INSTALL_CUDA=skip ONNXRUNTIME_NODE_INSTALL=skip npm ci --no-audit --no-fund
pip install --break-system-packages -q kokoro-onnx soundfile
mkdir -p models
curl -sL -o models/kokoro-v1.0.int8.onnx https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.int8.onnx
curl -sL -o models/voices-v1.0.bin https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
export REMOTION_BROWSER=$(command -v google-chrome || command -v chromium || true)
```
Read `HOW-THE-VIDEOS-ARE-MADE.txt` (all of it), `src/cast.json`, `src/ep/e01.tsx`, the two newest `src/ep/eNN.tsx`
and `src/ep/x02.tsx` (the 16:9 layout every daily now uses).

## 1. Pick today's story
- Read `channel/history.json` (everything made) and `channel/ideas.json`.
- Next episode number = highest eNN in `src/scripts.json` + 1. Ignore `xNN` entries: those are the 16:9 "Bobo the Story Explorer"
  long videos (made on request, tracked in `channel/explorer-history.json`), not daily Shorts.
- Bobo is now "Bobo the Story Explorer" in every video: baby bear in a blue hoodie + yellow backpack (drawn automatically),
  curious, funny, kind and adventurous, calls viewers "little explorers". Rocky (grey rabbit) is also in the cast now.
- Choose: an unused idea, or a fresh premise you invent. Rules: a different lesson than the last 2 episodes; a different
  main character than yesterday; at least one place or time of day (sunset/night/room) not used in the last 2 episodes;
  a different opening hook type than yesterday (Discovery / Problem / Wish / Surprise / Question / Challenge).
- Optional, max 3 web searches: look for popular kids' story Shorts themes for inspiration. Never copy a story,
  characters or names from them, and never use known/licensed characters.

## 2. Write the script
Follow `../BitsLogicReelAutomation/prompts/script.md` exactly (fill in the cast from `src/cast.json`;
100-150 words, 12-16 lines, "Name: ..." for dialogue). Choose a kebab-case slug and a title with the main character's name.

## 3. Kid-safety review (do it honestly, as a separate pass)
Re-read the script against `../BitsLogicReelAutomation/prompts/factcheck.md`. Fix every major issue, then check again.
Web-search any real-world fact (e.g. what turtles eat). If you can't make it clearly safe, pick another story.

## 4. Build
Add the episode to `src/scripts.json` as `{ "slug", "title", "lesson", "lines" }`, then:
```bash
node scripts/make-voice.mjs eNN --engine py      # 40-58 s target; adjust --speed 0.85-1.0 if needed
# add eNN to MOODS in scripts/make-audio.mjs (fitting kids mood, NEW seed), then:
node scripts/make-audio.mjs eNN
```
Write `src/ep/eNN.tsx` (world: "story", wide: true, one scene per line, Part A + A8b + Part C of the guide), register it in
`src/ep/index.ts`, run `npx tsc --noEmit` until clean.
Pick a style, rotating vs. history: storybook bright `{}` / storybook pastel `{ pastel: true }` / storybook chapters
`{ progress: true, chapters: true }`.

## 5. Check every frame
`node scripts/sheet.mjs eNN 36`, then open `out/review/eNN.jpg` and look at every cell. Fix anything empty, cut off,
overlapping, off-model, scary, or not matching its line (rule A10, C3, C6). Repeat until clean (max 4 rounds). Then render
a couple of single frames full size with `npx remotion still ...` to check faces and text up close.

## 6. Render and package
```bash
node scripts/render.mjs eNN        # ~8-10 min
```
Write `channel/metadata/eNN.txt` in the same format as `channel/metadata/e02.txt`, following `../BitsLogicReelAutomation/prompts/caption.md` (TITLE, DESCRIPTION,
TAGS, and "Audience: Made for kids"), but without `#shorts` (16:9 videos are regular videos, not Shorts).
Add `"format": "16:9, 1920x1080"` to the history.json entry. Append the episode to `channel/history.json`; mark the idea used in `ideas.json`.

## 7. Save and deliver
- `git add -A && git commit -m "eNN: <title>"` and `git push` (the MP4 is not committed; out/ is ignored).
- Send Aryan the MP4 and the metadata file with SendUserFile, plus one short message: title, lesson, cast, and
  "Watch it fully before uploading. Set Audience: Made for kids."
- If anything failed and you could not finish, still push what you have and tell him exactly where it stopped.
