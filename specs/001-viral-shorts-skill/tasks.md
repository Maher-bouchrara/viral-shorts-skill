---

description: "Task list for the Viral Shorts Skill"
---

# Tasks: Viral Shorts Skill

**Input**: Design documents from `/specs/001-viral-shorts-skill/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: no separate test suite was requested. Each story ends with a validation task
taken from [quickstart.md](quickstart.md), and the `*-check.mjs` / `gates.mjs` scripts act as
automatic checks.

**Organization**: grouped by user story. Story order follows the plan's build order, not
the raw priority: US5 (product profile) comes first because ideas and shorts need an
approved profile.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: can run in parallel (different files, no dependency on unfinished tasks)
- **[Story]**: user story from spec.md (US1–US5)
- `S/` = `skills/viral-shorts/`; `W/` = workspace
  `%USERPROFILE%\Documents\viral-shorts\ (override with env VIRAL_SHORTS_WORKSPACE)`

---

## Phase 1: Setup

**Purpose**: folders, shared assets, workspace

- [x] T001 Create `S/` with `references/`, `templates/project/`, `templates/blocks/`, `assets/sfx/`, `assets/music/`, `assets/avatars/`, `scripts/lib/`, and `n8n/` at repo root
- [x] T002 [P] Create `S/scripts/package.json` (`"type": "module"`, no dependencies) and `S/scripts/lib/workspace.mjs` (workspace path from env var `VIRAL_SHORTS_WORKSPACE`, else the default `W/`)
- [x] T003 [P] Copy the sound effects from `examples/netflix-hook/assets/sfx/` to `S/assets/sfx/` and list each file's origin and licence in `S/assets/sfx/SOURCES.md` (flag any with unknown licence for replacement)
- [x] T004 [P] Copy `bed40.mp3` to `S/assets/music/` and write its CC BY credit line in `S/assets/music/CREDITS.md`
- [x] T005 Create `W/` with `settings.json` holding the defaults in data-model.md `Settings.postsPerWeek`, `Settings.slots`, `Settings.timezone`, `Settings.uploadPost.user`, `Settings.uploadPost.monthlyLimit`, `Settings.n8n.postUrl`, `Settings.n8n.platformsUrl`, `Settings.n8n.tokenEnv`; an empty `history.jsonl`; and `products/`, `shorts/` folders

---

## Phase 2: Foundational (blocks all stories)

- [x] T006 Write `S/SKILL.md`: frontmatter (name `viral-shorts`, trigger description), the 8 steps from contracts/skill-commands.md, where it stops for approval, a short summary of the 7 constitution rules, and links to every reference file
- [x] T007 [P] Write `S/scripts/lib/schema.mjs`: validators for every entity in data-model.md (Settings, Product profile, Idea, Script, Short, History entry), including the allowed values of `Idea.hookType`, `Idea.theme`, `Idea.avatar`, `Script.engine`, `Script.voice.tool` and `Product profile.status`
- [x] T008 [P] Write `S/scripts/lib/state.mjs`: the Short state machine from data-model.md `Short` (state list) that refuses to skip `script-approved`, `frames-approved` or `Short.posting.approvedAt`
- [x] T009 [P] Write `S/references/brand-safety.md`: Principle II checks with ✅/❌ examples (blurred letter OK, real logo ❌, "Netflix staff leaked…" ❌, fact without source ❌)

**Checkpoint**: skill loads in Claude Code; validators and state machine run from the command line.

---

## Phase 3: User Story 5 – Add a product from what Maher already has (P2, built first)

**Goal**: an approved VamiGuard profile drafted from its repo.

**Independent Test**: quickstart Scenario 1.

- [x] T010 [US5] Write `S/references/product-profile.md`: how to study each source type (GitHub via `gh`, local folder, website via fetch/screenshot, README, images), what never to copy (secrets, `.env`, private data), how to list missing fields, approval step
- [x] T011 [P] [US5] Create `S/templates/profile.json` and `S/templates/profile.md` covering every field in data-model.md `Product profile` (`id`, `name`, `oneLiner`, `problem`, `audience`, `features`, `screens`, `colors`, `logo`, `voice`, `closingLines`, `cta`, `sources`, `status`)
- [x] T012 [US5] Write `S/scripts/profile-check.mjs`: validates a `profile.json` with `schema.mjs`, checks that `Product profile.logo` and `Product profile.screens` files exist, scans text fields for key- or token-like strings, prints missing fields as JSON
- [x] T013 [US5] Run the add-product step for VamiGuard from `<path to the product repo>` into `W/products/vamiguard/` (profile + real screens in `assets/`), run `profile-check.mjs`, and get Maher's approval (`status: approved`)

**Checkpoint**: VamiGuard profile approved.

---

## Phase 4: User Story 1 – Get hook ideas (P1)

**Goal**: 3 rule-compliant, non-repeating ideas per request.

**Independent Test**: quickstart Scenario 2.

- [x] T014 [US1] Write `S/references/ideas.md`: story shape (hook → fact/twist → bridge → product), the 5 hook types, an angle bank of at least 10 bridge angles beyond "AI paste", fact checking with a web search and source + year, the 3-idea table format, and the repeat rules (FR-002)
- [x] T015 [P] [US1] Write `S/scripts/history.mjs`: append and read `W/history.jsonl` with all data-model.md `History entry` fields, plus a `recent --n 5` command for the repeat check
- [x] T016 [US1] Write `S/scripts/idea-check.mjs`: validates `ideas.json` (exactly 3; `Idea.fact`/`Idea.source`/`Idea.year` present when a brand fact is used; no repeat of the last `Idea.angle`; no repeat of last `Idea.theme` + `Idea.hookType` together)
- [x] T017 [US1] Validate: ask for VamiGuard ideas, confirm `W/shorts/<slug>/ideas.json` passes `idea-check.mjs` and Maher picks one

**Checkpoint**: ideas work on their own.

---

## Phase 5: User Story 2 – Build a premium short (P1) 🎯 MVP

**Goal**: approved idea → approved script → reviewed frames → rendered short with copy.

**Independent Test**: quickstart Scenario 3.

- [x] T018 [US2] Write `S/references/script.md`: the beat table, timing rules, and the script-time questions (language EN/DE/FR/AR per data-model.md `Script.language`, voice tool Kokoro/HeyGen with cost shown and Kokoro limited to EN/FR, editing approach HyperFrames/alternative)
- [ ] T018a [P] [US2] Add Arabic support to `S/templates/project/`: Noto Sans Arabic in `assets/fonts/` with `@font-face`, `dir="rtl"` text styles for captions and kinetic words; render a 3 s Arabic test line to check shaping
- [x] T019 [US2] Write `S/scripts/script-check.mjs`: checks a `script.json` (data-model.md `Script.durationTarget`, `Script.beats`, `Beat.isProduct`): hook beat at 0 s, twist ends ≤ 2 s, first product beat ≥ 70% of duration, no gap > 3 s without motion, total ≤ 40 s
- [x] T020 [P] [US2] Write `S/references/themes.md`: dark cinematic, light UI, editorial paper, 3D scene, avatar; palette rules from the profile, type, backgrounds, motion habits; one example frame each
- [x] T021 [P] [US2] Write `S/references/motion.md`: punch-in, zoom-out, whip-pan, kinetic words, shapes, counters, cursor click, typing, glitch, with GSAP snippets taken from `examples/netflix-hook/`
- [x] T022 [P] [US2] Write `S/references/sound.md`: map of `S/assets/sfx/` to actions, peak placement one frame after the picture, rotation of takes, levels (−16…−14 LUFS, true peak ≤ −1 dBTP)
- [x] T023 [US2] Create `S/templates/project/` (index.html with profile colours as CSS variables, `hyperframes.json`, `package.json` pinned to `hyperframes@0.9.99`, camera wrapper with punch-ins)
- [x] T024 [P] [US2] Create `S/templates/blocks/brand-tease.html` from `examples/netflix-hook/compositions/hook.html` (brand letter, colour and text as variables)
- [x] T025 [P] [US2] Create `S/templates/blocks/ui-card.html` and `S/templates/blocks/counter.html` from `examples/netflix-hook/compositions/login.html`
- [x] T026 [P] [US2] Create `S/templates/blocks/kinetic-hook.html`, `chat-paste.html` and `glitch-out.html`
- [x] T027 [P] [US2] Create `S/templates/blocks/product-save.html` and `logo-outro.html`, using `Product profile.screens`, `Product profile.logo` and `Product profile.closingLines`
- [x] T028 [P] [US2] Create `S/templates/blocks/captions.html`: burned-in word-group captions from `transcript.json` in the theme's style; no subtitle file
- [x] T029 [US2] Write `S/scripts/new-short.mjs <product> <slug> <theme>`: copies the template and the chosen blocks into `W/shorts/<slug>/project/` and writes the profile's colours, logo and voice into it
- [x] T030 [US2] Write `S/scripts/gates.mjs <short-dir>`: runs `hyperframes check --json` and `hyperframes audio --json`, reads `script.json`, and writes data-model.md `Short.gates` (`checkErrors`, `lufs`, `truePeak`, `productStart`, `hookAtZero`, `safeZone`); exit 1 on any failure
- [x] T031 [US2] Add the build steps to `S/SKILL.md`: voice via `hyperframes tts` (Kokoro) or HeyGen via `/media-use` after asking, `transcribe` for timings, build from blocks, `snapshot` key frames for review, render, `gates.mjs`
- [x] T032 [US2] Write `S/references/copy.md`: title, description (music credits from `S/assets/music/CREDITS.md`) and hashtags per platform, LinkedIn in a professional tone; output to data-model.md `Short.copy`
- [x] T032a [US2] Create `S/templates/blocks/cover.html` (1080×1920 click-worthy cover: 2–5 huge words, curiosity gap, hook-brand palette per FR-028a, e.g. Netflix red/black, Facebook premium blue, Spotify green/black; no logos) and a hook-brand palette table in `S/references/themes.md` and add a cover step to `S/SKILL.md` (snapshot → `deliver/cover.jpg`, shown with the key frames)
- [x] T032b [US2] Write `S/scripts/deliver.mjs <slug>`: fills `W/ready/<slug>/` with exactly `video.mp4`, `thumbnail.jpg`, `caption.txt` per contracts/ready-folder.md, validated with `S/scripts/lib/caption.mjs` (parser done)
- [x] T033 [US2] Validate: build the first full VamiGuard short from the idea picked in T017; gates pass; Maher approves the render

**Checkpoint (MVP)**: a finished short can be made and posted by hand.

---

## Phase 6: User Story 4 – Keep the feed varied (P2)

**Goal**: every short is logged and the log is used.

**Independent Test**: quickstart Scenario 2 repeated after one logged short.

- [x] T034 [US4] Call `history.mjs` from `gates.mjs` (status `rendered`) and from `post.mjs` (status `scheduled` / `posted` / `failed`), filling `History entry.avatar` and `History entry.uploadsCounted`
- [ ] T035 [US4] Add a `report` command to `S/scripts/history.mjs`: last 10 shorts, theme/hook spread, and average retention with vs without avatar once Maher adds retention numbers (SC-008)

---

## Phase 7: User Story 3 – Post to chosen platforms (P2)

**Goal**: approved short scheduled publicly through n8n → Upload-Post.

**Independent Test**: quickstart Scenarios 4 and 5.

- [ ] T036 [P] [US3] Create `n8n/short-platforms.workflow.json` per contracts/n8n-webhooks.md (header-auth webhook → Upload-Post `GET /api/uploadposts/users/{user}` → connected list)
- [ ] T037 [P] [US3] Create `n8n/post-short.workflow.json` per contracts/n8n-webhooks.md (multipart webhook → Upload-Post `POST /api/upload` with per-platform fields, `privacyStatus=public`, `scheduled_date` + `timezone`, never `youtube_publish_at`)
- [ ] T038 [P] [US3] Write `n8n/README.md`: import steps, Upload-Post API key as an n8n Header Auth credential, webhook token credential, and how Maher sets the token env var on his PC himself
- [ ] T039 [P] [US3] Write `S/scripts/platforms.mjs` (calls the platforms webhook using the token from `Settings.n8n.tokenEnv`)
- [ ] T040 [P] [US3] Write `S/scripts/next-slot.mjs` (next free slot from `Settings.slots` and `Settings.timezone`, skipping slots already taken in history)
- [ ] T041 [P] [US3] Write `S/scripts/quota.mjs` (uploads this month counted per platform vs `Settings.uploadPost.monthlyLimit`, corrected by the last returned `usage`)
- [ ] T042 [US3] Write `S/scripts/post.mjs <short-dir>`: refuses without `Short.posting.approvedAt`, checks quota, sends multipart to `Settings.n8n.postUrl`, writes `Short.posting.jobId` and `Short.posting.results`, never re-posts a platform that already has a URL
- [ ] T043 [US3] Write `S/references/posting.md`: platform rubric with ✅/⚠️ per platform (LinkedIn professional check), the approval prompt, slot and quota messages
- [ ] T044 [US3] Import both workflows into n8n; Maher adds the Upload-Post key and webhook token in n8n and the env var on his PC (no keys in chat)
- [ ] T045 [US3] Validate: dry run against the webhook, then schedule the first approved VamiGuard short to YouTube and confirm it goes **public** at the slot

**Checkpoint**: full loop from idea to public YouTube post.

---

## Phase 8: Avatar theme (FR-019)

- [ ] T046 [P] Pick a CC0 3D character, save it in `S/assets/avatars/` with `LICENSE.md` (source URL + licence)
- [ ] T047 Create `S/templates/blocks/avatar-3d.html` (Three.js, head and mouth moved by the voice loudness envelope)
- [ ] T048 [P] Pick a CC0 cartoon mascot and create `S/templates/blocks/mascot.html` with the same lip-flap approach
- [ ] T049 Write `S/references/avatar.md` and make one avatar short to compare with non-avatar shorts

---

## Phase 9: Alternative editing approach (FR-026)

- [ ] T050 Write `S/references/engines.md`: when to propose another approach (e.g. "onetake"), how to check it is installed, and that HyperFrames stays the default

---

## Phase 10: Polish and publish

- [ ] T051 [P] Write repo `README.md`: what the skill does, the example video, install, workspace setup, n8n setup link
- [ ] T052 [P] Write `S/scripts/install.mjs`: links `S/` into `%USERPROFILE%\.claude\skills\viral-shorts` and creates `W/` from defaults if missing
- [ ] T053 Run all quickstart.md scenarios and note results in `specs/001-viral-shorts-skill/checklists/validation.md`
- [ ] T054 Scan the repo for secrets and private data before pushing
- [ ] T055 With Maher's OK: create the GitHub repo (owner and visibility chosen by Maher), rename `master` to `main`, push

---

## Dependencies & Execution Order

- Setup (T001–T005) → Foundational (T006–T009) → **US5** (T010–T013) → **US1** (T014–T017) → **US2** (T018–T033, MVP) → **US4** (T034–T035) → **US3** (T036–T045) → Avatar (T046–T049) → Engines (T050) → Polish (T051–T055).
- US3's n8n work (T036–T041) does not depend on US2 and can be done in parallel; only T045 needs a finished short.
- Avatar (Phase 8) needs the US2 template and blocks.

## Parallel examples

- Setup: T002, T003, T004 together.
- US2: T020–T022 (references) together; T024–T028 (blocks) together.
- US3: T036–T041 together.

## Implementation Strategy

1. Setup + Foundational + US5 → VamiGuard profile approved.
2. US1 + US2 → first VamiGuard short rendered (**MVP**, can be posted by hand).
3. US4 + US3 → logged and scheduled automatically to YouTube.
4. Avatar, alternative approach, polish, GitHub.

Work one task group at a time: announce, get OK, build, show for review.
