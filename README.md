# Viral Shorts Skill

A Claude Code skill that turns any product into premium, viral-style vertical shorts
(YouTube Shorts, Instagram Reels, TikTok, LinkedIn).

Every short hooks with something famous (Netflix, Spotify, Facebook…), keeps people watching
with constant motion and sound, and lands on your product at the end. You get one folder per
short with exactly what you need to post it:

```text
ready/<date>-<slug>/
├── video.mp4        1080×1920, 30–40 s, burned-in captions, music and sound effects
├── thumbnail.jpg    click-worthy cover
└── caption.txt      TITLE / DESCRIPTION / HASHTAGS / CREDITS (+ LINKEDIN)
```

## What it does

1. **Learns your product** from what you already have: a GitHub repo, a folder, a website,
   a README or pictures. You approve the profile once.
2. **Pitches 3 ideas** with a famous hook, a checked fact (source + year) and a twist that
   bridges to your product. It never repeats the angle of your last short.
3. **Writes the script** and asks the language (English, German, French, Arabic), the voice
   (free local Kokoro or HeyGen) and the style.
4. **Builds the video** in [HyperFrames](https://hyperframes.heygen.com): kinetic headlines,
   punch-ins, whip-pans, counters, glass stat cards, chat demos, captions with the active
   word highlighted, a sound on every action. Optional presenter: a free 3D robot, or a
   human avatar in a circle that opens big in the middle and then glides to the top while
   the product animation plays below.
5. **Checks quality** (hook at frame 0, product after 70 %, loudness −16…−14 LUFS, no errors)
   and fills the ready folder.

Brand-safe by design: famous brands are named and hinted (blurred logo shape, brand colours)
but never copied; every fact shows its source; no real company is accused of anything.

## Install

Requirements: [Claude Code](https://claude.com/claude-code), Node.js 20+, ffmpeg.
HyperFrames runs through `npx` (pinned to `hyperframes@0.9.99`).

```bash
git clone https://github.com/Maher-bouchrara/viral-shorts-skill.git
```

Link or copy the skill folder into your Claude skills:

```powershell
New-Item -ItemType Junction -Path "$env:USERPROFILE\.claude\skills\viral-shorts" -Target "<repo>\skills\viral-shorts"
```

```bash
ln -s "<repo>/skills/viral-shorts" ~/.claude/skills/viral-shorts
```

Your private data (product profiles, shorts, history, ready folders) lives outside the repo in
`~/Documents/viral-shorts/` (override with `VIRAL_SHORTS_WORKSPACE`).

## Use

Open Claude Code and say, for example:

- "add my product from https://github.com/me/my-app"
- "make the next short for my-app"
- "give me 3 short ideas for my-app"

The skill stops for your OK at each step: profile, idea, script, frames and thumbnail.

## Repo layout

```text
skills/viral-shorts/     the skill: SKILL.md, references/, templates/ (14 scene blocks + covers), scripts/, assets/
examples/                reference projects (Netflix hook, full short, 3D avatar, human-avatar presenter)
specs/                   the specification, plan and tasks (built with GitHub spec-kit)
```

Examples need your own logos in `assets/brand/` (company brand files are not included) and
the sound effects (`node skills/viral-shorts/scripts/fetch-sfx.mjs <example>/assets/sfx`).

## Credits

- Music: "Inspired" by Kevin MacLeod (incompetech.com), CC BY 4.0. Credit it in every post that uses it.
- Sound effects: HyperFrames' bundled Pixabay sounds (Pixabay Content License), fetched at
  setup, not redistributed here.
- 3D robot: RobotExpressive by Tomás Laulhé, modified by Don McCurdy, CC0 1.0.
- Icons: [Phosphor Icons](https://phosphoricons.com) (MIT).
