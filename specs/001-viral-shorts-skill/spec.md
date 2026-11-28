# Feature Specification: Viral Shorts Skill

**Feature Branch**: `001-viral-shorts-skill`

**Created**: 2026-11-27

**Status**: Draft

**Input**: User description: "A skill that generates premium, high-end-edited shorts for YouTube
Shorts and Instagram Reels. Each short hooks with something very popular (Netflix, Spotify,
Facebook…), keeps the viewer attached with constant motion (zoom-ins, zoom-outs, shapes,
keyboard sounds, clicks), sometimes 3D or avatars, changing backgrounds and themes, and goes
indirectly to the product (VamiGuard for now, other products later) at the end. About 30
seconds, up to 40. Claude also brings the ideas for each short. Shorts are posted through the
existing n8n → Upload-Post flow."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Get hook ideas for the next short (Priority: P1)

Maher asks for the next short. The skill pitches 3 ideas, each with a famous hook, a
surprising true fact or twist, the bridge to the product's problem, a visual theme and a
one-line ending. Ideas avoid repeating the brand, angle or theme of recent shorts.

**Why this priority**: the idea decides whether a short goes viral; without good ideas the
rest has no value.

**Independent Test**: ask for ideas with only the product profile and the history log; check
that 3 distinct, rule-compliant ideas come back.

**Acceptance Scenarios**:

1. **Given** a product profile and an empty history, **When** Maher asks for ideas, **Then**
   3 ideas are shown, each naming a different famous brand or pop-culture hook, a different
   bridge angle and a different theme.
2. **Given** the last short used "Netflix + dark cinematic + ChatGPT paste", **When** Maher
   asks for ideas, **Then** no idea repeats that bridge angle, and none repeats both that
   theme and that hook type.
3. **Given** an idea uses a fact about a brand, **When** it is shown, **Then** the fact has
   a public source and year attached.

---

### User Story 2 - Turn the chosen idea into a finished premium short (Priority: P1)

Maher picks an idea. The skill writes a beat-by-beat script (time, on screen, voice, sound),
waits for approval, builds the short, shows key frames for review, and after approval
delivers a finished vertical video file plus title, description and hashtags.

**Why this priority**: the finished video is the core output of the skill.

**Independent Test**: pick one idea and follow the flow to a rendered file; check it against
the constitution's quality gates.

**Acceptance Scenarios**:

1. **Given** a chosen idea, **When** the script is produced, **Then** it fits 30 s (40 s
   maximum), the hook is on screen at frame 0, the twist lands by 2 s, and the product does
   not appear before the last 30%.
2. **Given** an approved script, **When** the short is built, **Then** something changes on
   screen at least every 3 s and every visible action has a matching sound.
3. **Given** a famous brand appears, **When** frames are reviewed, **Then** no real logo,
   intro or jingle is used, only a blurred or abstract hint and original sound.
4. **Given** Maher asks for changes at script or frame review, **When** the change is made,
   **Then** only the affected part changes and Maher reviews again before render.
5. **Given** a rendered short, **When** it is delivered, **Then** it comes with a title,
   description (including any music credit) and hashtags, and its loudness is in range.

---

### User Story 3 - Post the approved short to the chosen platforms (Priority: P2)

After Maher approves the finished short, the skill lists the platforms connected in
Upload-Post, each with a one-line recommendation for this specific short (e.g. "LinkedIn ✅
professional angle" or "LinkedIn ⚠️ too clickbait for this audience"), and Maher picks. It
then sends the short with a title and description written for each chosen platform to the
existing n8n → Upload-Post flow, which posts it publicly, and reports back the post links.
For now only YouTube Shorts is connected, so YouTube is the only choice.

**Why this priority**: posting is already proven manually; automating it saves time but the
short has value even if posted by hand.

**Independent Test**: send one approved short through the flow and confirm a public post on
YouTube Shorts.

**Acceptance Scenarios**:

1. **Given** an approved short and only YouTube connected, **When** Maher is asked for
   platforms, **Then** only YouTube Shorts is offered, and after confirming, the short is
   posted publicly there with the generated title and description.
2. **Given** YouTube, Instagram, TikTok and LinkedIn are connected, **When** Maher is asked
   for platforms, **Then** all four are listed with a recommendation each, he can pick any of
   them, and the same vertical video file is used for all of them.
3. **Given** LinkedIn is picked, **When** the post is prepared, **Then** its title and
   description are written in a professional tone, separate from the YouTube text.
4. **Given** the monthly upload quota is used up, **When** posting is requested, **Then** the
   skill stops before sending and tells Maher how many uploads are left and when it resets.
5. **Given** posting fails on one platform, **When** the result comes back, **Then** Maher
   sees which platform failed and why, and the other platforms' posts are not duplicated on
   retry.
6. **Given** no approval for this specific short, **When** anything tries to post it,
   **Then** nothing is posted.

---

### User Story 4 - Keep the feed varied and track what was posted (Priority: P2)

Every finished short is recorded in a history log (date, brand hook, angle, theme, hook type,
platforms, links). The log feeds the idea step so the feed never looks repetitive.

**Why this priority**: variety is a core rule, and the log is what makes it checkable.

**Independent Test**: post two shorts, then ask for ideas and confirm the log was used.

**Acceptance Scenarios**:

1. **Given** a short is posted, **When** the log is opened, **Then** it shows that short with
   all fields filled.
2. **Given** a short was rendered but not posted, **When** the log is opened, **Then** it is
   marked as not posted.

---

### User Story 5 - Add a product from what Maher already has (Priority: P2)

Maher does not write a product profile by hand. He points the skill at whatever he has for
the product: a GitHub repository or local code folder, the website link, a README, pictures
or screenshots. The skill studies these (reading the code and docs, and running or opening
the product when it can), drafts the product profile (name, what it does, the problem it
solves, audience, key features, real screens, colours, logo, closing line, call to action),
and shows it to Maher to correct and approve. The same skill then pitches and builds shorts
for that product with no other changes. VamiGuard is the first profile; VamiLab or others
follow the same way.

**Why this priority**: the first VamiGuard short needs a profile, and Maher should not have
to describe a product he has already built.

**Independent Test**: give the skill one product's repository link and README, and check that
a complete, correct profile comes back for approval, then get 3 ideas from it.

**Acceptance Scenarios**:

1. **Given** a repository and README, **When** Maher asks to add the product, **Then** the
   skill drafts a full profile and lists anything it could not find (e.g. no logo file).
2. **Given** only a website link and pictures, **When** Maher asks to add the product,
   **Then** the skill drafts the profile from those and asks only for the missing fields.
3. **Given** a drafted profile, **When** Maher has not approved it, **Then** no ideas or
   shorts are made for that product.
4. **Given** an approved profile, **When** Maher asks for ideas for that product, **Then**
   the ideas bridge to that product's real problem and features, and the short uses its
   colours, logo, real screens and closing line.
5. **Given** the code or repository contains secrets (keys, passwords, private data),
   **When** the skill studies it, **Then** none of them are copied into the profile, the
   scripts or any video.

---

### Edge Cases

- A brand fact cannot be verified from a public source → the idea is dropped or rewritten
  without the fact.
- The chosen hook would need a real logo, clip or song to make sense → the idea is reworked
  or rejected (Principle II).
- The script runs longer than 40 s → the skill cuts beats before building, not after.
- Voice audio is longer than the planned beat → visuals are re-timed to the voice.
- A theme needs a paid service (e.g. AI avatar) → the cost is shown and approval asked; with
  no approval, a free theme is used instead.
- Upload-Post or n8n is unreachable → the finished file and texts are kept so posting can be
  retried later without rebuilding.
- The product profile is missing a field (e.g. logo) → the skill asks for it before building.

## Requirements *(mandatory)*

### Functional Requirements

**Ideas**

- **FR-001**: The skill MUST pitch exactly 3 ideas per request, each with: hook (famous
  brand or pop-culture moment), true fact or twist with source and year, bridge to the
  product's problem, visual theme, hook type and ending line.
- **FR-002**: The skill MUST read the history log before pitching and MUST NOT repeat the
  previous short's bridge angle, nor its theme together with its hook type.
- **FR-003**: Ideas MUST follow the brand rules: no implied wrongdoing by a real company,
  risk scenarios framed as "imagine" or with fictional people.

**Script and build**

- **FR-004**: For the chosen idea, the skill MUST produce a beat table (time, on screen,
  voice, sound) and wait for Maher's approval before building.
- **FR-005**: Shorts MUST be vertical 1080×1920, 30 fps, 30 s target, 40 s maximum.
- **FR-006**: Frame 0 MUST show the hook; the twist MUST land within 2 s; the product MUST
  NOT appear before the last 30% of the duration.
- **FR-007**: The skill MUST support at least these visual themes: dark cinematic, light UI,
  editorial paper, 3D scene, and avatar presenter.
- **FR-008**: The skill MUST provide a motion vocabulary used across shorts: punch-in,
  zoom-out, whip-pan, kinetic words, shapes, counters, cursor clicks and typing.
- **FR-009**: Every visible action MUST have a matching sound from a reusable sound library
  (typing, click, whoosh, pop, impact, original brand-like stings), rotating repeated takes.
- **FR-010**: For each short, the skill MUST ask which voice tool to use: the free local voice
  (default) or HeyGen's voice tool (Maher's free plan), showing any credit cost first. All
  speech MUST be captioned inside the video picture (burned in, styled with the theme); no
  separate subtitle file (e.g. SRT) is produced.
- **FR-027**: For each short, the skill MUST ask the language: English, German, French or
  Arabic. Voice, captions, on-screen text, title, description and hashtags are all in that
  language. Arabic is laid out right-to-left with a font that supports Arabic. If the free
  local voice has no voice for the language, the skill says so and offers HeyGen.
- **FR-026**: HyperFrames is the default video tool, but the skill MUST be able to use another
  editing approach for a short when it fits better (e.g. a "onetake" continuous-camera style
  from the editing-master menu), proposing it at script time and asking Maher before
  switching.
- **FR-011**: Brand hints MUST be blurred or abstract shapes and colours; real logos, intros,
  jingles, footage and characters MUST NOT be used.
- **FR-012**: Before render, the skill MUST show key frames to Maher and wait for approval.
- **FR-013**: The rendered short MUST pass the quality gates: zero build errors, words inside
  the platform safe zone, loudness −16 to −14 LUFS, true peak ≤ −1 dBTP.
- **FR-014**: Each short MUST ship with a title, description (including music credits) and
  hashtags, tailored per platform where they differ.
- **FR-028**: Each short MUST produce a cover thumbnail: a 1080×1920 image designed for the
  short (hook text large and readable, the short's theme and colours, no real brand logos),
  shown to Maher with the key frames for approval.
- **FR-028a**: Cover, title and caption MUST be written and designed to be click-worthy:
  a curiosity gap ("Netflix made billions by stopping ONE thing…"), 2–5 huge words, high
  contrast, one bold accent colour, punchy first line. The colour palette follows the hook
  brand's colours without using its logo (e.g. Netflix → red on black, Facebook → premium deep
  blue, Spotify → green on black); with no brand hook, the product's own colours. They MUST
  stay true: no claim the video does not deliver (Principle II).
- **FR-029**: Each finished short MUST have one ready folder (`ready/<slug>/`) holding exactly
  three files and nothing else: `video.mp4`, `thumbnail.jpg`, and `caption.txt` (title on the
  first line, then description, hashtags and credits; per-platform sections inside the same
  file where they differ). Working files (project, voice, scripts) stay in `shorts/<slug>/`.

**Posting**

- **FR-015**: The skill MUST post only after Maher approves that specific short.
- **FR-016**: Posting MUST go through the existing n8n → Upload-Post flow, publicly, and MUST
  return the post links.
- **FR-016a**: For each short, the skill MUST list the platforms connected in Upload-Post,
  each with a one-line recommendation for that short, and post only to the platforms Maher
  picks. All platforms (YouTube Shorts, Instagram Reels, TikTok, LinkedIn) use the same
  vertical video file; titles, descriptions and hashtags are written per platform (LinkedIn
  in a professional tone). v1 starts with YouTube Shorts only.
- **FR-025**: v1 runs with Maher approving each step, but every step (ideas, script, build,
  review, render, post, log) MUST be callable on its own with its inputs saved to files, so a
  later version can run the whole flow automatically on a schedule. The automatic mode itself
  is out of scope for v1.
- **FR-017**: The skill MUST check the remaining monthly upload quota before posting and stop
  if it would be exceeded.
- **FR-018**: Posting frequency MUST be 2 shorts per week, staying within the free upload
  quota; the frequency MUST be a setting so it can rise if a paid plan is bought.
- **FR-019**: The avatar presenter theme MUST use a 3D avatar first and MAY use a cartoon
  mascot, both built without paid services. Shorts with and without an avatar MUST both be
  produced and tagged in the history log so their results can be compared before deciding.
- **FR-020**: Approved shorts MUST be scheduled for fixed posting slots (default: Tuesday and
  Thursday at 18:00, Europe/Berlin), and the slots MUST be a setting. An approved short takes
  the next free slot.

**Reuse and records**

- **FR-021**: All product-specific content (name, problem, colours, logo, voice, closing
  line, call to action) MUST come from a product profile; adding a product MUST NOT need
  skill changes.
- **FR-021a**: The skill MUST draft a product profile from sources Maher gives (a GitHub
  repository or code folder, website link, README, pictures or screenshots), list fields it
  could not fill, and use the profile only after Maher approves it.
- **FR-021b**: When studying a product, the skill MUST NOT copy secrets or private data from
  the sources into the profile, scripts or videos.
- **FR-022**: Every finished short MUST be added to the history log with date, product,
  brand hook, angle, theme, hook type, avatar (none / 3D / mascot), duration, platforms,
  post links and status.
- **FR-023**: Each finished short MUST be kept as an editable project so it can be changed
  and re-rendered later.
- **FR-024**: No API keys or passwords MUST appear in chat, the skill files or the repo.

### Key Entities

- **Product profile**: the product being promoted: name, problem it solves, audience,
  colours, logo, voice, closing line, call to action, posting accounts.
- **Idea**: one pitched concept: hook, fact and source, bridge angle, theme, hook type,
  ending line.
- **Script**: the approved beat table for one idea: timed beats with on-screen content,
  voice line and sound.
- **Short**: the built project and rendered video, with title, description, hashtags and
  quality-gate results.
- **Theme**: a reusable visual style (backgrounds, type, colours, motion habits).
- **Sound library**: reusable effects and original stings, with several takes each.
- **History log entry**: the record of one short (fields in FR-022).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: From "give me ideas" to a rendered, approved short takes under 60 minutes of
  Maher's time, of which under 10 minutes is his active input.
- **SC-002**: 100% of posted shorts pass all constitution quality gates (hook at frame 0,
  product in last 30%, no real logos, loudness in range).
- **SC-003**: In any 5 consecutive shorts, at least 3 different themes and 4 different
  brand hooks are used.
- **SC-004**: An approved short is live on every chosen platform within 10 minutes of its
  scheduled slot, with zero manual upload steps.
- **SC-008**: After 8 shorts (4 weeks), the history log shows average retention for shorts
  with an avatar versus without, so the avatar decision can be made on data.
- **SC-005**: After 4 weeks, average view duration is at least 60% of the short's length
  (retention), measured in each platform's analytics.
- **SC-006**: Adding a product from its repository, link or README takes under 15 minutes of
  Maher's time, and the drafted profile needs at most 3 corrections.
- **SC-007**: The first version runs with no new paid subscriptions (paid features are opt-in).

## Assumptions

- Maher (the only user for now) runs the skill from Claude Code on his Windows machine.
- The existing n8n instance and Upload-Post `default` profile are used. Only YouTube is
  connected for now; Instagram and TikTok are added in Upload-Post later, and the skill picks
  them up without changes.
- Maher gives the skill read access to product sources (GitHub repositories, local folders,
  links); VamiGuard's own repository is the first source.
- The Upload-Post free plan (10 uploads/month) applies until Maher decides to upgrade;
  whether one short to two platforms counts as one or two uploads is checked during planning.
- v1 supports English, German, French and Arabic, chosen per short.
- TikTok and LinkedIn are offered once connected in Upload-Post (same vertical file,
  LinkedIn's vertical video feed). Square or landscape versions are a later feature.
- A fully automatic mode (Claude running the flow on a schedule without Maher) is a later
  feature; v1 is designed so it can be added.
- Music is the existing CC BY track or other free, licensed tracks; credits go in the
  description.
- The 6-second Netflix sample in `examples/netflix-hook/` is the reference for style and
  quality.
- The skill is published to a GitHub repository after it is built (repository owner and
  visibility decided at that point).
