# Implementation Plan: Viral Shorts Skill

**Branch**: `001-viral-shorts-skill` | **Date**: 2026-11-27 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/001-viral-shorts-skill/spec.md`

## Summary

A Claude Code skill that turns a product profile into premium 30–40 s vertical shorts:
it pitches 3 hook ideas, writes a beat script, builds the short in HyperFrames from reusable
themes, motion and sound blocks, renders and checks it against the constitution's gates,
writes per-platform copy, and schedules it through one n8n webhook that calls Upload-Post.
Every step reads and writes workspace files so a later automatic run can reuse it.

## Technical Context

**Language/Version**: Markdown skill instructions; HTML/CSS + GSAP 3.15 (+ Three.js 0.147)
for videos; Node.js 20+ `.mjs` helper scripts; n8n workflow JSON.

**Primary Dependencies**: HyperFrames CLI 0.9.99 (render, check, snapshot, tts Kokoro,
transcribe, audio), n8n (self-hosted, `https://n8n.vamisec.com`), Upload-Post REST API.
Optional per short, after asking Maher: HeyGen voice (free plan, via `/media-use`) and an
alternative editing approach such as "onetake".

**Storage**: JSON / JSONL / Markdown files in the workspace folder (see
[data-model.md](data-model.md)).

**Testing**: `hyperframes check` (lint), `gates.mjs` (constitution gates on the rendered file),
dry runs of `post.mjs` against a test webhook, [quickstart.md](quickstart.md) scenarios.

**Target Platform**: Windows 11 laptop running Claude Code (cross-platform scripts for a later
automatic run); n8n on the Ubuntu VM.

**Project Type**: Claude Code skill (instructions + templates + helper scripts) plus n8n
workflows.

**Performance Goals**: render ≤ 2 min per 30 s short; under 10 min of Maher's active time per
short (SC-001).

**Constraints**: free tools by default; API keys never on the laptop or in chat;
1080×1920 30 fps; ≤ 40 s; 10 uploads/month on the free plan.

**Scale/Scope**: 1 user, 2 shorts/week, 1 product at start (VamiGuard), 5 themes, ~10 scene
blocks.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | How the design complies | Status |
|---|---|---|
| I. Hook in first second | Script validation: first beat at 0 s is the hook, twist ≤ 2 s; `gates.mjs` checks frame 0 | ✅ |
| II. Brand tease, never copy | "brand tease" block (blurred shape + original sting); fact source line required; brand-safety reference checked at idea and frame review | ✅ |
| III. Indirect story, product last | `isProduct` beats must start ≥ 70%; angle repeat check against history | ✅ |
| IV. Premium motion and sound | motion + sound libraries; ≤ 3 s gap rule in script validation; LUFS/peak gate | ✅ |
| V. Variety | 5 themes; history log; ideas step rejects repeats | ✅ |
| VI. Brand-agnostic | all product data from `profile.json`; templates read colours/logo/voice from it | ✅ |
| VII. Free and local first | HyperFrames + Kokoro + CC0/CC BY assets; keys only in n8n; paid avatars opt-in | ✅ |
| Workflow gates | approvals stored in state (`script-approved`, `frames-approved`, `posting.approvedAt`) | ✅ |

Post-design re-check: ✅ no violations.

## Project Structure

### Documentation (this feature)

```text
specs/001-viral-shorts-skill/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── skill-commands.md
│   └── n8n-webhooks.md
└── tasks.md            # next step (/speckit-tasks)
```

### Source Code (repository root)

```text
skills/viral-shorts/
├── SKILL.md                      # entry: the 8 steps, rules, when to stop for approval
├── references/
│   ├── ideas.md                  # hook formula, hook types, angle bank, idea table
│   ├── script.md                 # beat table format and timing rules
│   ├── brand-safety.md           # Principle II checks and examples
│   ├── motion.md                 # punch-in, zoom-out, whip-pan, kinetic type, counters
│   ├── sound.md                  # sound library map, placement, levels
│   ├── themes.md                 # the 5 themes: palette, type, backgrounds, habits
│   ├── avatar.md                 # 3D avatar + mascot, lip motion from voice
│   ├── product-profile.md        # how to study sources and draft a profile
│   └── posting.md                # platform rubric, per-platform copy, scheduling, quota
├── templates/
│   ├── project/                  # HyperFrames starter (index.html, hyperframes.json)
│   └── blocks/                   # brand-tease, kinetic-hook, ui-card, counter,
│                                 # chat-paste, glitch-out, product-save, logo-outro,
│                                 # avatar-3d, captions
├── assets/
│   ├── sfx/                      # typing, click, whoosh×3, pop×2, impact×2, stings
│   ├── music/                    # CC BY tracks + CREDITS.md
│   └── avatars/                  # CC0 3D character + mascot, with licence notes
└── scripts/                      # new-short, gates, next-slot, platforms, post, quota (.mjs)

n8n/
├── short-platforms.workflow.json
├── post-short.workflow.json
└── README.md                     # import + credential setup steps

examples/
└── netflix-hook/                 # the 6 s reference sample (exists)
```

**Structure Decision**: one skill folder plus n8n workflow exports. The workspace with
profiles, shorts and history lives outside the repo (default
`%USERPROFILE%\Documents\viral-shorts\ (override with env VIRAL_SHORTS_WORKSPACE)`) so the skill repository can be
pushed to GitHub without private data.

## Build order (input for /speckit-tasks)

1. Skill skeleton + SKILL.md + workspace settings (no video yet).
2. Product profile step → VamiGuard profile (US5), needed before any real short.
3. Ideas step + history log (US1, US4).
4. Templates, blocks, themes, sound library, gates → first full VamiGuard short (US2).
5. n8n webhooks + post / quota / slot scripts → first scheduled public YouTube post (US3).
6. 3D avatar + mascot theme.
7. Install guide, README, push to GitHub.

## Complexity Tracking

Not needed: no constitution violations.
