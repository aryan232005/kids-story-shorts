# Master prompt: the daily Hoppleberry Hill story in Claude Code

Everything the daily story needs is in this repo: the video engine (`tech-shorts/`), the runbook (`DAILY-RUN.md`), the cast,
the story history, the channel intro and the poster-thumbnail kit. Claude Code only needs the repo and one prompt.

There are three ways to run it. Pick one, and **run only one of them per day** (two at once would make two stories; the
history check stops a second run only after the first one has pushed).

| Way | Where it runs | Best for |
|---|---|---|
| A. `/daily-story` in Claude Code on your PC | your Windows PC | running it yourself, watching it work |
| B. `run-daily-story.bat` from Windows Task Scheduler | your PC, unattended | a daily run while the PC is on |
| C. A scheduled task in Claude Code on the web | Anthropic's cloud | a daily run with the PC off (how it runs today) |

---

## One-time setup on your PC (for A and B)

1. Install, and tick "Add to PATH" where asked:
   - **Git for Windows**: https://git-scm.com/download/win (Claude Code uses Git Bash)
   - **Node.js 22 LTS**: https://nodejs.org
   - **Python 3.11+**: https://www.python.org/downloads/ (check `python --version`)
   - **ffmpeg + ffprobe**: `winget install Gyan.FFmpeg` (check `ffprobe -version`; needed to add the intro and to verify videos)
   - **Claude Code**: in PowerShell `irm https://claude.ai/install.ps1 | iex`, then run `claude` once and sign in.
2. Get the repo: `git clone https://github.com/aryan232005/kids-story-shorts.git C:\shorts\kids-story-shorts`
   (Git asks you to sign in to GitHub once, so Claude can push).
3. Optional, for the poster thumbnails (the 3D pictures): connect Figma to Claude Code once:
   `claude mcp add --transport http figma https://mcp.figma.com/mcp`, then start `claude` and type `/mcp` to sign in.
   Without Figma, the runbook falls back to the code-drawn thumbnails and says so.
4. Test: `cd C:\shorts\kids-story-shorts`, start `claude`, type `/daily-story`. The first run also installs the engine
   (`npm ci`, the Kokoro voice model, about 5 minutes). A whole run takes about 3-4 hours (the long render alone is ~1 hour).

### Permissions
Claude Code asks before it runs commands. In way A you approve them as they come (or choose "don't ask again" for the
safe ones: `node scripts/...`, `npm ...`, `npx ...`, `python ...`, `ffmpeg/ffprobe ...`, `git add/commit/push/pull`).
For way B nobody is there to approve, so commands you have not allowed beforehand are refused and the run stops early.
Set your project's allowed commands yourself in Claude Code (`/permissions`, or the docs:
https://code.claude.com/docs/en/permissions) before you schedule it. Keep force-push and deletions out of the allowed list.

## A. Run it yourself
```
cd C:\shorts\kids-story-shorts
claude
/daily-story
```
The finished files land in `tech-shorts\out\daily\<date>\`: both MP4s, both thumbnails, both caption files and a README.

## B. Every day with Windows Task Scheduler
1. Task Scheduler > Create Task. General: "Run only when user is logged on".
2. Triggers: Daily, **9:30 AM** India time (a run takes 3-4 h, so it's ready around 1-2 PM).
3. Actions: Start a program: `C:\shorts\kids-story-shorts\run-daily-story.bat`, Start in: `C:\shorts\kids-story-shorts`.
4. Conditions: untick "Start the task only if the computer is on AC power"; tick "Wake the computer to run this task".
5. Settings: "Stop the task if it runs longer than" 8 hours.
The log of each run is saved in `logs\daily-story-<date>.json`. Keep the PC on and awake until the run finishes.

## C. Every day in the cloud (Claude Code on the web)
At https://claude.ai/code/routines (or `/schedule` in Claude Code) create a scheduled task on this repo, daily at
`CRON_TZ=Asia/Kolkata 33 9 * * *`, with the cloud prompt below.

---

## The master prompt
The same text lives in `.claude/commands/daily-story.md` (that's what `/daily-story` runs). To run it anywhere else, paste
everything between the lines.

---
Make today's animated kids' story for Aryan's YouTube channel **Hoppleberry Hill** (stories for kids aged 6-10 with a
recurring cast: Pip the bunny, Bobo the bear (Bobo the Story Explorer, in every video), Fizz the fox, Mimi the cat, Tula
the turtle, Rocky the rabbit, Little Deer, plus the Panchatantra characters in `tech-shorts/src/cast.json`).

From 2026-12-21 every daily story is part of the **PANCHATANTRA SERIES**: a kid-safe retelling of a Panchatantra tale (or,
when no fitting one is left, another classic moral tale such as Hitopadesha, Jataka or Aesop) told with the Hoppleberry
Hill cast. New animal characters (crow, monkey, crocodile, lion, geese, jackal...) may be created when a tale needs them.
Never repeat a tale already in history; always soften cruel or scary endings (nobody is eaten, hurt or mocked). See
DAILY-RUN.md step 1 for the series rules. Aryan wants one finished, interesting story every day, ready around 2 PM India
time, delivered as:
- a SHORT: 9:16 vertical, 1080x1920, 45-60 seconds (never 60 s or more), for YouTube Shorts and Instagram Reels;
- a LONG video: 16:9 landscape, 1920x1080, about 5 minutes, same story told in full ("Bobo the Story Explorer" series),
  always starting with Aryan's channel intro (the Watermelon Kids intro in tech-shorts/assets/intro/, added automatically
  by scripts/render.mjs), then the full story;
- a thumbnail for each (Short cover 1080x1920, long 1280x720), each different;
- unique captions for each video for YouTube (title, description, tags, made for kids) AND Instagram.

HOOK RULE (Aryan, from 2026-12-23): EVERY video must start with a hook: its very first line is a QUESTION to the viewer that
makes them curious (about the story's moral value or its big moment, e.g. "What would YOU do if you suddenly turned bright
blue?"). Short: line 0. Long video: line 0 = Bobo's hook question right after the channel intro, then Bobo's greeting as
line 1. Titles, thumbnails and captions (YouTube title, first description line, Instagram hook line) must also spark
curiosity with a question or teaser so viewers want to watch, without giving away the ending. Follow "THE QUESTION HOOK"
section in DAILY-RUN.md.

1. Get the studio repo `aryan232005/kids-story-shorts` (cloud: attach it and clone it with a long timeout; on the PC: it is
   the current folder, run `git pull`).
2. Open DAILY-RUN.md at the repo root and follow it exactly from step 0 to step 8 (on the PC, also its section "Running
   locally in Claude Code"; always its "Lessons from earlier runs"). It is the full runbook: setup, the question-hook rule,
   picking today's Panchatantra tale, both scripts, kid-safety review, voices (use --engine py), music, scenes, frame
   checks, renders (the long render runs in the background, ~50-70 min, and adds the intro), thumbnails
   (scripts/thumb.mjs), captions, history, commit + push, delivery.
3. Before writing anything, check tech-shorts/channel/history.json and channel/explorer-history.json (Asia/Kolkata date):
   if both today's Short and today's long video already exist, do not make more; just say which ones they are and stop.
   If only one exists, make the missing one for the same story.
   Every video is a 3D cartoon (from 2026-12-31): follow "THE 3D LOOK" in DAILY-RUN.md and tech-shorts/HOW-TO-3D.md.
   The characters stay exactly the same; only the picture quality and the movement are new.
4. Quality matters more than speed: the story must not look or feel like the previous days (different lesson, main
   character, setting/time of day and hook question wording than the last two). Check the contact sheets and thumbnails
   properly and fix problems before rendering. Never use famous or licensed characters (or look-alikes in AI pictures),
   brands, real people, or anything unsafe or scary for young kids.
5. Verify before delivering: with ffprobe, the Short is 1080x1920 and under 60 s, the long video is 1920x1080 and about 5
   minutes, both with audio; and look at a frame at 1 s of the long video to confirm it opens with the Watermelon Kids
   intro (the Short has no intro).
6. Deliver: both MP4s (tech-shorts/out/eNN-<slug>.mp4 and tech-shorts/out/xNN-<slug>.mp4), both thumbnails
   (tech-shorts/out/thumbs/) and both metadata files (tech-shorts/channel/metadata/eNN.txt and xNN.txt). Cloud: send them
   with SendUserFile plus one SendUserMessage. PC: copy them into tech-shorts/out/daily/<YYYY-MM-DD>/ with a README.txt.
   The message/README gives the title, the hook questions, the Panchatantra tale it retells, the lesson, the cast (and any
   new character), which file is the Short and which is the long video, whether Figma AI credits were used, and a
   reminder: watch both fully before uploading and set Audience to "Made for kids" on YouTube. Do not upload anywhere.
7. If something breaks and you cannot finish, commit and push whatever is done, deliver whatever is finished (for example
   the Short with its thumbnail and captions), and say exactly which step failed and why.
---
