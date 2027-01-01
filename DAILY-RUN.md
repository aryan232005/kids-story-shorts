# Daily story run (cloud)

Every day you make ONE new animated kids' story (ages 6-10) for Aryan's channel **Hoppleberry Hill**
(tagline: "Tiny stories with big hearts"; the cast lives in the meadow-town of Hoppleberry Hill) and deliver it as
**two finished videos, two thumbnails and two sets of captions** (Aryan's standing request, from 2026-12-18):

| | SHORT (`eNN`) | LONG (`xNN`, series "Bobo the Story Explorer") |
|---|---|---|
| Frame | 9:16 vertical, 1080x1920 (YouTube Shorts + Instagram Reels) | 16:9 landscape, 1920x1080 (normal YouTube video) |
| Length | 45-60 s, never 60 s or more (target 45-57 s) | about 5 min (4:30-5:30) |
| Script | 12-16 lines, 110-150 words; line 0 = hook question | 66-96 lines, 620-780 words; line 0 = Bobo's hook question, line 1 = greeting |
| Thumbnail | 1080x1920 cover (`out/thumbs/eNN-thumb.jpg`) | 1280x720 (`out/thumbs/xNN-thumb.jpg`) |
| Captions | `channel/metadata/eNN.txt` (YouTube + Instagram) | `channel/metadata/xNN.txt` (YouTube + Instagram) |
| History | `channel/history.json` | `channel/explorer-history.json` |

Both videos tell the SAME story on the same day: the long one is the full, rich version; the Short is its own tight
retelling with its own hook (written for 9:16, not a cut of the long video). Captions and thumbnails must be different
for each video (no copy-paste between them, and none reused from earlier days).

This repo is the whole studio. Work in `tech-shorts/` (paths below are relative to it). Be the writer, the safety reviewer,
the animator and the editor. Quality bar: something a parent would happily show their kid, and that doesn't look like
yesterday's videos. The whole run takes about 3-4 hours (the long render alone is ~50 min on this 2-core machine), so keep moving.

## THE 3D LOOK (Aryan's standing request, from 2026-12-31: applies to EVERY video)
Aryan wants the daily videos in full 3D-cartoon quality with real movement (soft rounded characters, walking, blinking,
talking mouths, light and shadow, moving camera, blurred background), with **the same characters as before**. So the picture
of both videos is made with the 3D kit: read `tech-shorts/HOW-TO-3D.md` first, and `src/ep3d/e32.ts` as the example.
What changes in the steps below (everything else, script, voice, music, thumbnails, captions, history, stays the same):
- Step 0 (cloud): also `apt-get install -y libegl1 libegl-mesa0 libgl1-mesa-dri` (faster 3D drawing).
- Steps 4 and 5: write `src/ep3d/xNN.ts` (`wide: true`) and `src/ep3d/eNN.ts` instead of the flat scenes, and register them in
  `src/ep3d/index.ts`. Both films can share one world and props. In `src/ep/` keep only a small `eNN.tsx` / `xNN.tsx` with the
  `thumb` (the thumbnail tool reads it).
- Contact sheets: `scripts/sheet3d.mjs`. Renders: `scripts/render3d.mjs` (24 fps, output ends in `-3d.mp4`; the long one adds
  the channel intro itself). One render at a time.
  Full size takes about 67 min for the long one and 10 min for the Short (4-core cloud machine). Then make the lighter copy with
  matched volume, see HOW-TO-3D.md, and send that one.
- New animals: add them to `src/cast.json` AND to `src/kit3d/toon.ts`.
- If the 3D film can't be finished in time, make the video the flat way described below and say so in the delivery message.

## THE QUESTION HOOK (Aryan's standing rule, from 2026-12-23: applies to EVERY video)
EVERY video (Short AND long) starts with a hook: its very first line is a **question** asked straight to the viewer, so they
stop scrolling and want to see what happens. Best: a question about the story's moral value or a "what would YOU do...?"
about the story's big moment ("What would YOU do if you suddenly turned bright blue?"). Titles, thumbnails and captions must
spark curiosity the same way (a question or a teaser that makes people want to watch), never just a plain label. Examples:
honesty -> "Have you ever told a fib to look cool?"; be yourself -> "Would you pretend to be someone else to feel special?";
patience -> "Can you wait when you really, really want something?"; sharing -> "Would you share your very last cookie?"
- Short `eNN`, line 0: the moral question (one short line, under 4 s; a character or Bobo may ask it), and the picture shows
  the story's key moment at once (A6). The last line asks the viewer a matching question that loops back to it.
- Long `xNN`: line 0 = Bobo's hook question to the little explorers ("Little explorers, have you ever...?" /
  "...what would YOU do if...?"), right after the channel intro; line 1 = Bobo's greeting; line 2 introduces the tale.
  The ending question (before goodbye) returns to it. Line 0's scene shows the story's key moment at once.
- Thumbnails: `title` = a curiosity question in 2-6 big words, ending with "?" (e.g. "Would YOU fib to be king?",
  "Why is Jaggu BLUE?"); `sub` = a short teaser (e.g. "What happens next?"). Short cover and long thumbnail ask different questions.
- Captions: the YouTube TITLE is a curiosity question with the main character's name (e.g. "Would YOU Pretend to Be a King? |
  Jaggu the Blue Jackal"); the DESCRIPTION's first line and the INSTAGRAM CAPTION's hook line are curiosity questions too,
  followed by a teaser that doesn't give away the ending (different wording in each file). The question is for kids and parents to think about, never "comment below" for children.
- Questions are gentle and kind: never shaming ("Are you a liar?"), always something a 6-year-old can answer in their head.
- History: record the line-0 question as `"hook": "Question: <the question>"`.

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
Read `HOW-THE-VIDEOS-ARE-MADE.txt` (all of it), `src/cast.json`, `src/ep/e01.tsx`, the newest 9:16 Short (`src/ep/e17.tsx`
or newer non-wide eNN), `src/ep/x01.tsx` + `src/ep/x02.tsx` (the 16:9 long-video layout) and `src/kit/thumb.tsx`.

## 1. Pick today's story
**From 2026-12-21: the Panchatantra series (Aryan's request, 2026-12-20).** Every daily story is a retelling of a
Panchatantra tale (or, when a fitting one is used up, another classic public-domain moral tale such as Hitopadesha,
Jataka or Aesop), told with the Hoppleberry Hill cast. Bobo the Story Explorer is in every video and introduces the tale
("Today's story is a Panchatantra tale..."). Keep the tale's moral and story shape; give it our gentle Hoppleberry
Hill setting.
- New characters are welcome when the tale needs them (a crow, a monkey, a crocodile, a lion, a tortoise, geese,
  a jackal...): add them to `src/cast.json` (name, species, color, a fitting Kokoro voice, pitch, speed, personality).
  If `src/kit/character.tsx` has no drawing for that species, add one in the same style (a simple shape set, like the
  existing species) and check it in a still before using it. Reuse a new character in later tales when it fits.
- Kid-safe retelling: many original tales end with someone being eaten, killed or tricked cruelly. Always change
  those endings (the lion gets lost and wanders away / learns a lesson, nobody is hurt, no one is laughed at). No
  hunting, traps that hurt, or scary chases longer than one line.
- Track the series: each history entry gets `"series": "Panchatantra"` and `"tale": "<traditional tale name>"`;
  never repeat a tale already in history. Titles can name the tale, e.g. "The Monkey and the Crocodile | Panchatantra".
- The variety rules below (lesson, main character, place/time, hook wording) still apply.

- Read `channel/history.json`, `channel/explorer-history.json` and `channel/ideas.json`.
- Numbers: Short = highest `eNN` in `src/scripts.json` + 1; long = highest `xNN` + 1.
- Bobo is "Bobo the Story Explorer" in every video: baby bear in a blue hoodie + yellow backpack (drawn automatically),
  curious, funny, kind and adventurous, calls viewers "little explorers". Rocky (grey rabbit) and Little Deer are in the cast too.
- Choose: an unused idea, or a fresh premise you invent. Rules (vs. the last 2 days): a different lesson; a different
  main character than yesterday; at least one place or time of day (sunset/night/room) not used in the last 2 days;
  the hook is ALWAYS a curiosity question (see "THE QUESTION HOOK" above), worded differently from the last 2 days.
- The premise must be rich enough for 5 minutes: a want, 2-3 tries or obstacles, a feeling, a turn, a warm ending.
- Optional, max 3 web searches for inspiration. Never copy a story, characters or names, never use known/licensed characters.

## 2. Write both scripts
- SHORT `eNN`: follow `../BitsLogicReelAutomation/prompts/script.md` exactly (cast from `src/cast.json`; 110-150 words,
  12-16 lines, "Name: ..." for dialogue). Title with the main character's name, kebab-case slug.
- LONG `xNN`: same story, same rules for words, kindness and safety as script.md, plus (66-96 lines with the hook):
  - Line 0 is always Bobo's hook QUESTION to the little explorers (see THE QUESTION HOOK above).
  - Line 1 is Bobo's greeting: "Bobo: Hello, my little explorers! Bobo is back with another magical story. Are you ready? Let's begin!"
  - Line 2 introduces the tale.
  - 65-95 lines, 620-760 words (~5 min at the kids' pace). Short lines (max ~14 words), about half narration, half dialogue.
  - Shape: greeting -> scene-setting (place, time, who) -> the want/problem -> 2-3 tries, each a little different, with
    feelings -> the turn -> the happy ending -> Bobo says the lesson in one warm sentence -> Bobo asks the little explorers
    one gentle question -> a short goodbye ("Bye-bye, little explorers! See you in the next story!").
  - Its own title (can extend the Short's, e.g. "Pip and the Lantern Promise | Full Story"), its own slug.
  - Read `src/scripts.json` -> `x01` and `x02` for the tone and pacing.

## 3. Kid-safety review (do it honestly, as a separate pass, for BOTH scripts)
Re-read each script against `../BitsLogicReelAutomation/prompts/factcheck.md`. Fix every major issue, then check again.
Web-search any real-world fact (e.g. what turtles eat). If you can't make it clearly safe, pick another story.

## 4. Build the LONG video first (`xNN`, 16:9)
Add it to `src/scripts.json` as `{ "slug", "title", "lesson", "lines" }`, then:
```bash
node scripts/make-voice.mjs xNN --engine py      # target 270-330 s; adjust --speed 0.85-1.0 if needed
# add xNN to MOODS in scripts/make-audio.mjs (fitting kids mood, NEW seed), then:
node scripts/make-audio.mjs xNN
```
Write `src/ep/xNN.tsx`: `episode({ id, timing, world: "story", wide: true, scenes, thumb })`, one scene per line.
- Wide layout (guide A8b): feet on `GY = 800`; art in y 60..830 and x 80..1840; captions own y 846-1046. The kit's
  Backdrop/Hills/Room/Rain are only 1080 wide: draw full-width scenery or reuse `World`, `Butterflies`, `Bird`, `Notes`, `Close`
  from `src/ep/x01.tsx` (see how `x02.tsx` imports them). `<Txt maxWidth={1760}>`, text 56-110 px, characters size 0.55-0.85.
- 80+ scenes: build a few parameterised scene helpers (a "Talk" shot, a "Walk" shot, a close-up) plus special scenes for the
  big moments, so every line still SHOWS what it says (C3) and something moves every ~1.5 s. Vary shots: wide / two-shot / close-up.
- Put props you'll reuse in the Short (the story's hero object, a special tree, a sign...) as exported components in
  `src/ep/xNN.tsx` drawn around their own x, y, scale, so `eNN.tsx` can import them.
Register in `src/ep/index.ts`, `npx tsc --noEmit` until clean.
Check: `node scripts/sheet.mjs xNN 72`, open `out/review/xNN.jpg`, look at every cell, fix (A10, C3, C6), max 4 rounds;
then a few full-size stills (`npx remotion still src/index.ts xNN-<slug> out/review/f.png --frame=<n>`).
Start the render IN THE BACKGROUND (it takes ~50 min; a foreground command would time out):
```bash
nohup node scripts/render.mjs xNN > out/render-xNN.log 2>&1 &
```
render.mjs then puts the channel intro `assets/intro/intro.mp4` (7 s animated "Watermelon Kids" intro, tagline "Stories for kids · Let's have fun and learn!" on screen and spoken, with its own
jingle, made by `node scripts/make-intro.mjs` from `src/brand/Intro.tsx`) in front of the long video automatically
(log line `intro: added ...`). Every long video must start with it; the Short never gets it. Don't re-make or change the
intro unless Aryan asks. If he sends his own intro video, save it as `assets/intro/intro.mp4` (replacing ours).

## 5. Build the SHORT while the long one renders (`eNN`, 9:16)
Add it to `src/scripts.json`, `node scripts/make-voice.mjs eNN --engine py` (45-57 s; it must stay under 60 s),
add `eNN` to MOODS (same mood family as xNN is fine, NEW seed), `node scripts/make-audio.mjs eNN`.
Write `src/ep/eNN.tsx` the classic 9:16 way (world: "story", NOT wide; Part A + Part C of the guide; art y 170-1380,
captions below; first and last scene alike for the loop), importing the long video's props where it helps.
Style, rotating vs. history: storybook bright `{}` / pastel `{ pastel: true }` / chapters `{ progress: true, chapters: true }`.
Register, `npx tsc --noEmit`, `node scripts/sheet.mjs eNN 36`, check every cell, fix, full-size stills.
When `out/render-xNN.log` shows `render:` (check with `tail -c 300 out/render-xNN.log`), render the Short:
`node scripts/render.mjs eNN` (~10 min). Don't run both renders at once (2 cores).

## 6. Thumbnails (one per video, each different): POSTER STYLE (Aryan's standing request, from 2026-12-29)
Aryan wants every daily thumbnail in the quality of his reference (rich, cinematic 3D-cartoon picture, title on a carved
wooden sign, a small "A Panchatantra Tale" plaque, the HOOK question in a yellow brush-stroke burst with the last word big
and red), with a UNIQUE hook caption every day. Example: `src/ep/x14.tsx` / `src/ep/e30.tsx` `thumb.poster`, drawn by
`src/kit/poster.tsx`. The picture comes from an image model; the words are always drawn by our code (crisp, spelled right).
1. Picture, with the Figma connector (paid Figma AI credits, 2 images a day). The file "Hoppleberry Hill thumbnails" already
   exists: fileKey `ddgpdb1ptCi72vsdUOhWiu` (plan `team::1708365409841667458`). Call `create_session` on it first, then
   `generate_image` twice (default model):
   - long `xNN`: width 1792, height 1024; Short `eNN`: width 1024, height 1792; different pictures (e.g. long = the cast and
     the hero prop at the big moment; Short = a close-up of the main character's strong emotion with the prop behind).
   - Prompt pattern: "Original 3D animated children's storybook illustration, soft cute rounded characters, warm cinematic
     lighting, vibrant saturated colors, YouTube kids thumbnail quality. Absolutely NO text, no letters, no words, no logos,
     no signs." + the place and time of day + each character described like OUR cast (Bobo = cute baby brown bear in a blue
     hoodie and yellow backpack; Pip = small pink bunny; Mimi = small yellow kitten; Rocky = small grey rabbit; Tula = green
     turtle; Little Deer = spotted fawn; Jaggu = tan jackal cub with very big pink-lined pointy ears and a bushy tail; Granny =
     grandma bear with round glasses and a pink shawl; new characters as in cast.json) + the hero prop + "Keep the top third
     of the image (and, for 16:9, the upper right) as soft blurry background with no characters, so text can be placed there
     later. Friendly, not scary, for kids aged 6-10."
   - Download: curl to figma.com is BLOCKED here. Instead call `get_screenshot` with the returned nodeId, maxDimension 1920,
     enableBase64Response true, _save_result_to_file true: the full-size PNG is saved and its path is printed
     (".../tool-results/mcp-Figma-blob-....png"). Copy it to `public/thumbart/xNN.png` / `public/thumbart/eNN.png`.
   - Look at it: no text or letters, nothing scary, no famous/licensed character look-alikes, characters recognisable as
     ours. If not, generate again (max 2 more tries).
2. Words: `thumb: { title, sub, ..., poster: { img: "thumbart/xNN.png", sign: "<Name> & the|<Title words> *<KEY WORD>*",
   hook: "<hook question in 2-3 short lines>|...|*<LAST WORD?>*", tag: "A Panchatantra|Tale" } }` ("|" = new line, "*word*" =
   red). The hook is a curiosity question (THE QUESTION HOOK rules), 2-6 words, NEW wording every day, and different on the
   long thumb and the Short cover (e.g. long "What's hiding|in the|*WOODS?*", Short "Would YOU|*PEEK?*"). Never give away the
   ending. Optional nudges: signX/signY/hookX/hookY (frame px); hookSide "left" when the picture's free space is on the left.
3. `node scripts/thumb.mjs xNN` (1280x720) and `node scripts/thumb.mjs eNN` (1080x1920). Open both: nothing cut off at the
   edges, words not covering faces or the hero prop, readable at ~300 px wide. Fix with the nudges and re-render.
- Fallback (Figma not connected, out of credits, or the image fails twice): keep the code-drawn thumbnail (`art` = a small
  component drawn for the thumbnail: main character BIG with a strong emotion, the hero prop, no text in the art; `title` =
  the hook question, `sub` = a teaser, `side` for wide) and tell Aryan in the delivery message that the poster picture
  could not be made today and why.
- Commit the two PNGs in `public/thumbart/` with the episode. In the delivery message, mention that Figma AI credits were used.

## 7. Captions (YouTube + Instagram, unique for each video)
Write `channel/metadata/eNN.txt` (Short) and `channel/metadata/xNN.txt` (long) in this format, following
`../BitsLogicReelAutomation/prompts/caption.md` for the YouTube part:
```
TITLE
<under 55 characters (long: under 70): the moral question + the main character's name, one emoji max>

DESCRIPTION
<line 1: the moral question to parents and kids; line 2: a tease of the story>
Lesson: <for parents>
<hashtags: Short -> 3-5 incl. #shorts #kidsstories ; long -> 3-5 incl. #kidsstories #bedtimestory, NO #shorts>

TAGS
<8-12 search phrases parents type, comma separated, ending with Hoppleberry Hill>

AUDIENCE
Yes, it's made for kids

INSTAGRAM CAPTION
<written for parents: a hook line that asks the moral question, 2-3 short lines about the story, "Lesson: ...", a soft call to action for parents
 (e.g. "Save this for story time 💛"), then 6-10 hashtags (e.g. #kidsstories #storytime #bedtimestories #moralstories
 #animatedstory #parentingtips + 2-3 story-specific). Under 2,200 characters. Never ask children to comment, follow or DM.>
```
The Short and the long captions must be written separately (different hook, wording and hashtags), and differ from earlier days.

## 8. History, save, deliver
- `channel/history.json` += `{ episode: "eNN", date, title, lesson, cast, hook, places, style, music, format: "9:16, 1080x1920", long: "xNN" }`
- `channel/explorer-history.json` += `{ episode: "xNN", date, series: "Bobo the Story Explorer", format: "16:9, m:ss", title, lesson, cast, places, music, short: "eNN", script: "daily run" }`
- Mark the idea used in `ideas.json` (or add it as used).
- Verify with ffprobe: `out/eNN-<slug>.mp4` is 1080x1920 and < 60 s; `out/xNN-<slug>.mp4` is 1920x1080, ~5 min and starts with the intro; both have audio.
- `git add -A && git commit -m "eNN + xNN: <title>"` and `git push` (MP4s and thumbnails are not committed; out/ is ignored).
- Send Aryan with SendUserFile: both MP4s, both thumbnails, both metadata files. Then one short SendUserMessage: the title,
  the lesson, the cast, which file is the Short and which the long video, and
  "Watch both fully before uploading. Set Audience: Made for kids on YouTube."
- If anything failed and you could not finish, still push what you have, deliver whatever is finished (e.g. the Short
  with its thumbnail and captions), and tell him exactly which step stopped and why.

## Running locally in Claude Code (Aryan's Windows PC)
The same steps 0-8 apply; these are the differences from the cloud run (started with `/daily-story` or `run-daily-story.bat`,
see `MASTER-PROMPT.md`):
- The repo is the current folder: `git pull` first. Shell = Git Bash, so the bash commands in this runbook work as written.
  Python is `python` (not `python3`); `make-voice.mjs --engine py` already picks the right one.
- Step 0: `npm ci` and the Kokoro model only once (skip them when `tech-shorts/node_modules` and `tech-shorts/models/*.onnx`
  already exist). Use `pip install --user kokoro-onnx soundfile` (no `--break-system-packages` on Windows). Leave
  `REMOTION_BROWSER` unset: Remotion downloads its own headless Chrome on the first render. ffmpeg and ffprobe must be on PATH
  (render.mjs uses them to add the intro).
- Step 4/5 renders: start the long render with `nohup node scripts/render.mjs xNN > out/render-xNN.log 2>&1 &` and poll
  `tail -c 300 out/render-xNN.log` every ~10 minutes with `sleep 540` (a single command must stay under the Bash timeout).
- Step 6 thumbnails: Figma is the `figma` MCP server connected in Claude Code. If its tools are missing or not signed in,
  use the code-drawn fallback thumbnail and say so in the README. The `get_screenshot` file path trick works the same;
  on the PC a direct download of the image URL also works.
- Step 8 delivery: there is no SendUserFile. Copy both MP4s, both thumbnails and both metadata files into
  `tech-shorts/out/daily/<YYYY-MM-DD>/` and write `README.txt` there with the summary (title, hook questions, tale, lesson,
  cast/new character, which file is the Short and which the long video, Figma credits used or not, "Watch both fully
  before uploading. Set Audience: Made for kids on YouTube."). Also print that summary as the final answer.
- Never upload, never force-push. If a command is refused by the permission settings, don't look for another way to run
  it: finish what you can, push, and name the refused step in the README.

## Lessons from earlier runs (read every time)
- Pronunciation: check new or odd names with `node scripts/phonemes.mjs "Name"` before the voice. Tula must be written
  `[Toola|Tula]` in narration lines (otherwise Kokoro says "chuh-la"); the speaker label `Tula:` stays as it is.
- Long voice length: the default speed gave ~269 s for 761 words; `--speed 0.86` gave 284 s. Aim for 270-330 s.
- Make shots big: in wide scenes the characters (size 0.3-0.6) look tiny with lots of empty sky. Use a gentle camera zoom
  (Focus to ~1.3 around the action) for group shots and 1.6-2.2 for close-ups, and check that nothing is cut at the edges.
- In 9:16 shots framed from the wide world (the `<Wide>` helper): lowering `cx` moves the picture RIGHT. Keep text away
  from faces: hook/sound words go in the sky (y 280-650), never on top of characters, and below the chapter label (y > 220).
- A character drawn dark (the crow) needs a light rim at night (`filter: drop-shadow(...)`) to read on a dark sky.
- AI poster pictures: reject look-alikes of famous movie characters (e.g. a big-eyed spotted fawn that looks like a
  famous movie deer). Ask for an original "chubby round plush-toy style" design instead. Then check that the sign, plaque and hook
  burst cover no character (nudge signX/signY/hookX/hookY or split the sign into 3 lines).
- The Short's cover hook must match its picture (e.g. picture of the turtle flip -> "Can they flip her OVER?").
