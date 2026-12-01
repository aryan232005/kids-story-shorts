# Kids Story Shorts Agent: Setup on Windows + Channel Launch

Two folders work together and **must sit side by side**:

```
C:\shorts\
  BitsLogicReelAutomation\   <- the agent: research, script, fact check, approval, upload, replies, analytics
  tech-shorts\               <- the video engine: voice, music, animated scenes, MP4 render
```

The original repo needed a private `tech-shorts` engine that was never published, so the one here is a
from-scratch replacement built to the same interface. It is set up for **animated stories for kids aged 6-10** with a recurring cast
(Pip the bunny, Bobo the bear, Fizz the fox, Mimi the cat, Tula the turtle), and already contains a finished
reference episode, **e01 "Pip and the Last Strawberry"** (a sharing lesson), which can be your first upload.

---

## Part 1: Install (one time, ~30 min)

1. **Node.js 22 LTS**: https://nodejs.org (tick "Add to PATH").
2. **Git**: https://git-scm.com/download/win (Claude Code uses Git Bash on Windows).
3. **Google Chrome** (the research agent drives it).
4. **Claude Code**: install it and sign in with your Claude account
   (https://docs.claude.com/en/docs/claude-code/setup). Check with `claude --version`.
   Every agent runs on your Claude plan; no API key needed.
5. Unzip both folders into `C:\shorts\` and install:

```powershell
cd C:\shorts\tech-shorts
npm install
cd ..\BitsLogicReelAutomation
npm install
copy .env.example .env
```

## Part 2: Make the first video by hand (proves the engine works)

```powershell
cd C:\shorts\tech-shorts
node scripts/make-voice.mjs e01          # first run downloads the Kokoro voice model (~90 MB)
node scripts/make-audio.mjs e01          # background music, generated from code (no copyright claims)
node scripts/sheet.mjs e01               # contact sheet -> out\review\e01.jpg (open it, look at every frame)
node scripts/render.mjs e01              # final video -> out\e01-pip-and-the-last-strawberry.mp4
```

- **If the voice step fails to download the model** (Hugging Face blocked on your network), use the Python
  fallback, which runs the same Kokoro model:
  ```powershell
  pip install kokoro-onnx soundfile
  mkdir models
  curl.exe -L -o models\kokoro-v1.0.int8.onnx https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.int8.onnx
  curl.exe -L -o models\voices-v1.0.bin https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
  node scripts/make-voice.mjs e01 --engine py
  ```
  To make the agent always use it, add `VOICE_ENGINE=py` to your environment (System Properties → Environment Variables).
- First render downloads a headless Chrome automatically. A 55 s Short takes roughly 3-10 min.
- `npm run studio` opens Remotion Studio: a live preview of every episode where you can scrub the timeline.
- **Voices:** the narrator is `af_heart`; each character has its own voice, speed and pitch in
  `tech-shorts\src\cast.json` (pitch above 1 = higher, younger-sounding). Listen to e01 and tune them there:
  that file *is* your cast. Whole video too fast/slow: `node scripts/make-voice.mjs e01 --speed 0.95`.
- **Your cast is your brand.** Kids come back for characters. You can rename them, recolor them or swap species
  (bunny, bear, fox, cat, turtle) in `cast.json`; the agent picks the cast up automatically.
- How scenes are built (and the full kit) is in `tech-shorts\HOW-THE-VIDEOS-ARE-MADE.txt`.

## Part 3: Create the channel

1. On YouTube: profile picture → **Settings → Add or manage your channel(s) → Create a channel**.
   That makes a *Brand Account* channel, which you can later hand to an editor without sharing your Gmail.
2. Pick the name + @handle, add a profile picture and banner, and write a one-line description
   ("Tiny animated stories with big hearts, for kids 6-10"). A frame of Pip makes a great profile picture:
   `npx remotion still src/index.ts e01-pip-and-the-last-strawberry out\pip.png --frame=250`.
3. **YouTube Studio → Settings → Channel → Feature eligibility**: verify your phone number.
4. **YouTube Studio → Settings → Channel → Advanced settings → Audience**: choose
   **"Yes, set this channel as made for kids."** This is a legal requirement (COPPA) for content aimed at children,
   not a choice. The agent also marks every upload as made for kids (`publish.madeForKids: true`).
5. Put the name in `config.json` → `"channel"`. Once you have ~5 Shorts up, also set `"myChannel": "@yourhandle"`
   so research tracks your own numbers.

## Part 4: Connect YouTube (uploads, replies, analytics)

1. https://console.cloud.google.com → New project.
2. **APIs & Services → Library**: enable **YouTube Data API v3** and **YouTube Analytics API**.
3. **Credentials → Create credentials → API key** → `.env` as `YT_API_KEY`.
4. **OAuth consent screen**: External, then add your Google account under **Test users**.
5. **Credentials → OAuth client ID → Desktop app** → `.env` as `YT_CLIENT_ID` and `YT_CLIENT_SECRET`.
6. `node agent.mjs login` and pick the **channel** (not your personal account) when asked.

> Uploads from an unaudited Google project are forced to **Private**. Until the free audit
> (https://support.google.com/youtube/contact/yt_api_form) passes, open YouTube Studio after each
> upload and set it to Public or Scheduled yourself. Without a YouTube login at all, the publish step
> drops the MP4 + a paste-ready title/description/tags file into `tech-shorts\out\upload-queue\`.

## Part 5: Telegram approval (optional, recommended)

1. In Telegram, message **@BotFather** → `/newbot` → copy the token into `.env` as `TELEGRAM_BOT_TOKEN`.
2. Send your new bot any message, then run `node agent.mjs telegram-id` and put the ID in `.env`.
3. Each morning you get the video with **Approve / Edit** buttons. Reply with a change ("make Pip
   bigger in the first scene") and it edits, re-renders and asks again.
   Without Telegram: `node agent.mjs approve e02`.
   For a kids channel, **watch every video fully before approving.** You're the last safety check.

## Part 6: Run the agent

```powershell
cd C:\shorts\BitsLogicReelAutomation
node agent.mjs status       # what's connected
node agent.mjs plan         # research -> fact-checked script only (cheap first test)
node agent.mjs run          # full pipeline: ... -> builds e02 in tech-shorts -> asks for approval
node agent.mjs dashboard    # live view at http://127.0.0.1:4777
node agent.mjs schedule     # Windows Task Scheduler: daily run 06:00 + tick every 30 min
```

The video step is the heavy one: Claude Code (Opus) writes the scenes, checks the contact sheet,
fixes problems, then renders. Expect 20-40 min and a big share of your Claude usage per video.
If a step fails: `node agent.mjs step video` re-runs just that step.

---

## Before you automate: what "made for kids" means for this channel

**What changes when videos are made for kids** (all automatic, set by YouTube):
- **No comments** and no notification bell, so the reply agent switches itself off. Growth comes from the Shorts feed and
  from parents searching, not from conversation.
- **No personalised ads**, which means lower earnings per view than a general channel.
- No end screens, cards, playlists saves or the miniplayer on those videos.
- Made-for-kids videos get recommended **next to other kids' videos**, which is the audience you want.

**Monetization bar** (from 1 Feb 2027 for new channels): 1,000 subscribers **plus** 20 million qualified Shorts
views in 90 days, **or** 8,000 long-form watch hours in a year. Kids' long-form (5-10 min story compilations of your
best Shorts) is a strong second route later. Long-form compilations aren't built yet; ask for that once you have about 10 episodes.

**Quality is judged harder for kids.** YouTube demonetizes kids' channels it sees as low-quality, and it doesn't pay
for mass-produced, template-looking videos. Kids' Shorts are where AI "slop" is worst, so reviewers look closely. To stay on the right side:
- keep `publish.requireApproval: true` and watch each video before approving it;
- 3-4 good stories a week beats a daily upload nobody checked;
- keep a consistent, original cast with real personalities (that's what separates a show from a content farm);
- vary places, moods and story shapes; the agent rotates styles and lessons, and you should still say no to repeats;
- never use famous characters, real brands, or "ask your parents to buy..." content.

**AI disclosure**: YouTube's "altered or synthetic content" label is for realistic content (real people, places,
events). Cartoon animal stories with a narrator voice generally don't need it.

## Where things live

| What | Where |
|---|---|
| Channel, niche, post time, voice, styles | `BitsLogicReelAutomation\config.json` |
| Every agent's prompt (edit freely) | `BitsLogicReelAutomation\prompts\*.md` |
| Hook bank, content map, lessons, run logs | `BitsLogicReelAutomation\data\` |
| The cast (names, looks, voices) | `tech-shorts\src\cast.json` |
| Scripts / scenes / timings | `tech-shorts\src\scripts.json`, `src\ep\eNN.tsx`, `src\timing\` |
| Finished videos and contact sheets | `tech-shorts\out\`, `tech-shorts\out\review\` |
