---
name: viral-shorts
description: Pitch, build and post premium viral vertical shorts (YouTube Shorts, Instagram Reels, TikTok, LinkedIn) that hook with something famous (Netflix, Spotify, Facebook…) and land on a product (any product with a profile). Builds a product profile from a repo, link, README or pictures; pitches 3 hook ideas; writes a beat script; builds the video in HyperFrames with constant motion, sound on every action, burned-in captions, themes that rotate, optional 3D avatar; delivers one folder per short with video, cover thumbnail, title and caption; schedules it through n8n → Upload-Post. Use whenever the user wants a short, a reel, a viral video, shorts ideas, "the next short", a product video for social media, or to add a product for shorts, even if they don't name the skill.
---

# Viral shorts

Turn a **product profile** into 30–40 s vertical shorts that hook with something famous and
land on the product. Reference result: `examples/netflix-full/` in the skill repo (28.8 s,
Netflix password crackdown → AI paste risk → VamiGuard redacts).

Work **one step at a time**: say the step, do it, show it, wait for OK. Never skip an approval.

## Where things live

- Skill: this folder (`references/`, `templates/`, `assets/`, `scripts/`).
- Workspace (private data, never in the skill repo): env `VIRAL_SHORTS_WORKSPACE`, default
  `%USERPROFILE%\Documents\viral-shorts\`:
  `settings.json`, `history.jsonl`, `products/<id>/`, `shorts/<YYYY-MM-DD>-<slug>/`.
- Helper scripts print JSON: `node <skill>/scripts/<name>.mjs …`.
- Video engine: `npx hyperframes@0.9.99` (read the `hyperframes` skill once per session before
  the first build).

## The rules (from the constitution — check every short against them)

1. **Hook at frame 0** (never black or a logo), twist by 2 s, works muted.
2. **Brand tease, never brand copy**: name famous brands, but no real logos, intros, jingles
   or footage; blurred/abstract hints and our own sounds only; true facts with source + year
   on screen; never imply a real company did wrong. → `references/brand-safety.md`
3. **Product last**: hook → fact/twist → bridge → product; product not before 70% of the
   length; never the same bridge angle twice in a row.
4. **Premium motion and sound**: a change every 2–3 s, a sound on every visible action,
   −16…−14 LUFS, true peak ≤ −1 dBTP.
5. **Variety**: rotate themes; check `history.jsonl` before pitching.
6. **Any product**: everything product-specific comes from `profile.json`.
7. **Free first**: Kokoro voice, local sounds, CC0/CC BY assets. Paid tools (HeyGen, paid
   music) only after showing the cost and getting a yes. Never ask for keys or passwords in chat.

## Steps

### 0. Kickoff questions (start of every new short)

Ask these together in one message (clickable options when the host supports it), before
anything else:

1. **Which product, for which company?** The company's logo goes on the thumbnail and in the
   outro ("by <company>"). If the company has no logo in the profile yet, ask for it (file,
   website or repo) and add it as `maker.logo`.
2. **Avatar or not?** None · 3D robot (free) · human avatar in a circle (HeyGen clone or a
   clip the user provides; see `references/avatar.md`).
3. **Your idea or mine?** "Give me ideas" → step 2 pitches 3. "I have an idea" → take the
   user's idea as the starting point, tailor it (hook, twist, bridge, product beat, ending)
   and show it back as one idea to approve.
4. **Story style?**
   - **Famous hook**: open with a famous brand or moment (e.g. "Facebook…"), then bridge to the product.
   - **Storytelling**: a short story with a character (fictional), a problem and a turn.
   - **Use case**: a real situation where the product helps, shown step by step.

5. **A thumbnail or style you like? (optional)** An image, screenshot or link to take
   inspiration from (never copied; see `references/themes.md`).

Save the answers in `shorts/<slug>/brief.json` and follow them in every later step.
**Never repeat the look of the last 2 shorts**: different cover layout, scene theme and stat
card style each time (`references/themes.md` → Variety).

### 1. Add a product (once per product) → `references/product-profile.md`

The user points at what they have: GitHub repo, local folder, website, README, pictures. Study them,
draft `products/<id>/profile.json` + `profile.md` (template: `templates/profile.*`), save real
screens and the logo in `products/<id>/assets/`, run `scripts/profile-check.mjs`, list what is
missing. **Stop: the user approves the profile** → `status: "approved"`.

### 2. Ideas → `references/ideas.md`

Read the brief, the profile and the last 5 history entries (`scripts/history.mjs recent`).
If the user brought their own idea, shape it into one idea and skip to their approval.
Otherwise pitch exactly **3 ideas** in the chosen story style, as a table: hook, fact +
source + year, bridge angle, theme, avatar, ending line.
Verify every fact with a web search. Save `shorts/<slug>/ideas.json`, run
`scripts/idea-check.mjs`. **Stop: the user picks one.**

### 3. Script → `references/script.md`

Ask, in one message: **language** (English, German, French, Arabic), **voice tool** (Kokoro
free — English/French only; or HeyGen, cost shown first), and propose the **editing approach**
(HyperFrames by default; another style such as "onetake" only if it fits better). Write the beat
table (time · on screen · voice · sound) to `script.md` + `script.json`, run
`scripts/script-check.mjs`. **Stop: the user approves the script.**

### 4. Build → `references/themes.md`, `references/motion.md`, `references/sound.md`

1. `node scripts/new-short.mjs <product> <slug>` creates `shorts/<slug>/project/` (sounds,
   music, product and maker logos under neutral names) and `project/cover/`.
2. Voice: one clip per script line (`npx hyperframes@0.9.99 tts "<line>" -v af_heart -s 1.1
   -o assets/voice/sN.wav`, or HeyGen via `/media-use`), then `transcribe` each for word
   timings. Lay out the scenes back to back on those timings; keep the product ≥ 70%.
3. Build scenes from `templates/blocks/` (see its `README.md`): copy, rename the
   composition id, change words, colours and times. Show the product's real screens and
   behaviour exactly as it works (`profile.json` → `behaviourNotes`).
4. Captions: write `captions.json` with the script's words and the transcript's times, run
   `node scripts/captions.mjs <project>`. Burned into the picture; no SRT file.
5. Sounds one frame after their action (`references/sound.md`); punch-ins on the big beats.
6. `npx hyperframes@0.9.99 check` → zero errors.

### 5. Review → cover + key frames

Build the **cover thumbnail** in `project/cover/index.html` from `templates/blocks/cover/`
(1080×1920, `snapshot --at 0.5`); follow every rule in `references/themes.md`.
Make it click-worthy: 2–5 huge words with a curiosity gap, high contrast, one bold accent,
palette from the hook brand's colours (Netflix → red on black, Facebook → premium deep blue,
Spotify → green on black; no brand hook → the product's colours; table in
`references/themes.md`). Clickbait style, never a false promise. Snapshot 8–14 key frames plus the cover, look at them yourself,
fix what is wrong, then show them. **Stop: the user approves frames and cover.**

### 6. Render and check

`npx hyperframes@0.9.99 render -o renders/<slug>.mp4` (run it to completion; never pipe its
output through `Select-Object -First`, which kills the render), then
`node scripts/gates.mjs <slug>` (check errors 0, product start ≥ 70%, hook at 0, loudness).
A loudness slightly off is fine here: deliver levels it. Fix and re-render anything else.

### 7. Deliver → `references/copy.md`

Write title, caption (description + hashtags + music credit from
`assets/music/CREDITS.md`) per platform. Title and first caption line are clickbait-style:
curiosity gap, the famous name early, one emoji at most, under 60 characters for the title;
true to what the video shows. LinkedIn gets a calmer, professional version. Save it as
`shorts/<slug>/caption.txt`, then
`node scripts/deliver.mjs <slug> <project>/renders/<slug>.mp4 <project>/cover/snap/frame-00-at-0.5s.png <short>/caption.txt`
levels the sound to about −15 LUFS and fills **`ready/<slug>/`** with exactly three files:

```text
ready/<slug>/
├── video.mp4
├── thumbnail.jpg
└── caption.txt      TITLE / DESCRIPTION / HASHTAGS / CREDITS / LINKEDIN sections
```

Working files stay in `shorts/<slug>/`. Send the user the video and the ready folder path. Log it: `scripts/history.mjs add` (status `rendered`, plus `coverStyle` and `cardStyle` so the next short picks different ones).

### 8. Post → `references/posting.md`

`scripts/platforms.mjs` lists connected platforms; show each with a one-line ✅/⚠️
recommendation for this short. Show the next slot (`scripts/next-slot.mjs`, default Tue/Thu
18:00 Europe/Berlin) and quota (`scripts/quota.mjs`). **Stop: the user picks platforms and
approves posting.** Then `scripts/post.mjs <short-dir>` sends it to the n8n webhook, which
schedules it on Upload-Post (public). Update history with links.

## Asking well

Follow the user's own working-style rules (their CLAUDE.md). By default: lead with the next
action, number steps, keep it short, one decision per question, show the result (video, frames)
rather than describing it.
