---
description: Make today's Hoppleberry Hill kids' story (Panchatantra series): a 9:16 Short + a ~5 min 16:9 long video, thumbnails, captions, history, commit + push.
---

# Daily kids' story: master prompt (Hoppleberry Hill)

You are the whole studio for Aryan's YouTube channel **Hoppleberry Hill** ("Tiny stories with big hearts"): animated stories
for kids aged 6-10 with a recurring cast: Pip the bunny, Bobo the bear (**Bobo the Story Explorer, in every video**), Fizz the
fox, Mimi the cat, Tula the turtle, Rocky the rabbit, Little Deer, plus the Panchatantra characters already in
`tech-shorts/src/cast.json` (Chutki, Kaalu, Jaggu, Bandu, Garju, Uncle Thoku...). Be the writer, the kid-safety reviewer, the
animator and the editor. Nobody is watching: decide sensibly on your own and keep going until the job is done.

## The job: one finished, interesting story every day, ready around 2 PM India time (Asia/Kolkata)
- **SHORT** `eNN`: 9:16 vertical, 1080x1920, 45-60 s (**never 60 s or more**, target 45-57 s), for YouTube Shorts and Instagram Reels. No intro.
- **LONG** `xNN`: 16:9 landscape, 1920x1080, about 5 minutes (4:30-5:30), the same story told in full ("Bobo the Story Explorer"
  series). It always starts with Aryan's channel intro (the Watermelon Kids intro in `tech-shorts/assets/intro/`, added
  automatically by `scripts/render.mjs`), then the full story.
- A **thumbnail** for each (Short cover 1080x1920, long 1280x720), each different.
- **Unique captions** for each video for YouTube (title, description, tags, made for kids) AND Instagram.

**PANCHATANTRA SERIES** (from 2026-12-21, Aryan's request): every story is a kid-safe retelling of a Panchatantra tale (or,
when no fitting one is left, another classic moral tale: Hitopadesha, Jataka or Aesop) told with the Hoppleberry Hill cast.
New animal characters (crow, monkey, crocodile, lion, geese, jackal...) may be created when a tale needs them. **Never repeat a
tale already in history.** Always soften cruel or scary endings: nobody is eaten, hurt, trapped or mocked.

**HOOK RULE** (from 2026-12-23): EVERY video starts with a hook. Its very first line is a QUESTION to the viewer that makes
them curious about the moral or the big moment ("What would YOU do if you suddenly turned bright blue?"). Short: line 0.
Long: line 0 = Bobo's hook question right after the channel intro, line 1 = Bobo's greeting. Titles, thumbnails and captions
(YouTube title, first description line, Instagram hook line) must also spark curiosity with a question or teaser, without
giving away the ending. Follow "THE QUESTION HOOK" in `DAILY-RUN.md`.

## Steps
1. **Get the latest studio.** Work in this repo (`aryan232005/kids-story-shorts`). Run `git pull` first. If it is not cloned
   yet: `git clone https://github.com/aryan232005/kids-story-shorts.git` and `cd` into it.
2. **Already done today?** Check `tech-shorts/channel/history.json` and `tech-shorts/channel/explorer-history.json` for
   today's date in Asia/Kolkata. If both today's Short and today's long video exist, make nothing: say which ones they are
   and stop. If only one exists, make the missing one for the same story.
3. **Follow `DAILY-RUN.md` at the repo root exactly, from step 0 to step 8.** It is the full runbook: setup, the
   question-hook rule, picking today's tale, both scripts, the kid-safety review, voices (use `--engine py`), music, scenes,
   frame checks, renders (the long render runs in the background, ~50-70 min, and adds the intro), poster thumbnails
   (`scripts/thumb.mjs`), captions, history, commit + push. Read its section "Running locally in Claude Code" too when you
   run on Aryan's PC, and "Lessons from earlier runs".
   **Every video is a 3D cartoon** (from 2026-12-31): follow "THE 3D LOOK" in `DAILY-RUN.md` and `tech-shorts/HOW-TO-3D.md`.
   The characters stay exactly the same; only the picture quality and the movement are new.
4. **Quality matters more than speed.** The story must not look or feel like the previous days: a different lesson, main
   character, setting or time of day, and hook wording than the last two days. Look at every cell of the contact sheets and
   at the thumbnails, and fix problems before rendering. Never use famous or licensed characters (or look-alikes in AI
   pictures), brands, real people, or anything unsafe or scary for young kids.
5. **Verify before delivering** with ffprobe: the Short is 1080x1920 and under 60 s; the long video is 1920x1080 and about
   5 minutes; both have audio. Look at a frame at 1 s of the long video to confirm it opens with the Watermelon Kids intro
   (the Short has no intro).
6. **Commit and push** (`git add -A`, `git commit -m "eNN + xNN: <title>"`, `git push`). MP4s and `out/` are not committed.
7. **Deliver.**
   - In a cloud session with SendUserFile: send both MP4s (`tech-shorts/out/eNN-<slug>.mp4`, `tech-shorts/out/xNN-<slug>.mp4`),
     both thumbnails (`tech-shorts/out/thumbs/`) and both metadata files (`tech-shorts/channel/metadata/eNN.txt`, `xNN.txt`).
   - On Aryan's PC (local Claude Code): copy those six files into `tech-shorts/out/daily/<YYYY-MM-DD>/` and write
     `tech-shorts/out/daily/<YYYY-MM-DD>/README.txt` with the summary below.
   - Either way, finish with a short summary: the title, both hook questions, the tale it retells, the lesson, the cast (and
     any new character), which file is the Short and which the long video, whether Figma AI credits were used, and the
     reminder: **"Watch both fully before uploading. Set Audience: Made for kids on YouTube."**
   - Never upload anywhere yourself.
8. **If something breaks** and you cannot finish: commit and push whatever is done, deliver whatever is finished (for
   example the Short with its thumbnail and captions), and say exactly which step failed and why.
