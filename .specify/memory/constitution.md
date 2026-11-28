<!--
Sync Impact Report
- Version change: template → 1.0.0 (first ratified version)
- Principles added: I. Hook in the First Second; II. Brand Tease, Never Brand Copy;
  III. Indirect Story, Product Last; IV. Premium Motion and Sound; V. Variety by Design;
  VI. Brand-Agnostic Skill; VII. Free and Local First
- Sections added: Format and Platform Constraints; Workflow and Quality Gates; Governance
- Removed sections: none
- Templates: plan/spec/tasks templates read this file at runtime; no template edits needed
- Deferred TODOs: none
-->

# Viral Shorts Skill Constitution

## Core Principles

### I. Hook in the First Second

- Frame 0 MUST already show the hook: a famous name, a bold line or a striking image.
  It MUST NOT be black, blank or a logo sting.
- The question, twist or tension MUST land within the first 2 seconds.
- The hook MUST work muted: the picture and on-screen text carry it without sound.

Rationale: viewers decide in about one second whether to swipe; frame 0 is also the thumbnail.

### II. Brand Tease, Never Brand Copy (NON-NEGOTIABLE)

- Famous brands (Netflix, Spotify, Facebook…) MAY be named in voice and text.
- Their real logos, intros, jingles, characters and footage MUST NOT be used. A brand is
  suggested only through colour, a blurred or abstract shape, and our own sound inspired by
  (never edited from) the original.
- Every fact about a brand MUST be true and public, and MUST show its source and year on
  screen (e.g. "Netflix, 2023").
- A short MUST NOT claim or imply that a real company or its staff leaked data, broke a law
  or did anything wrong. Risk scenarios use "imagine", "a company like" or fictional people.

Rationale: keeps every short safe from copyright, trademark and defamation claims while
keeping the attention of a famous name.

### III. Indirect Story, Product Last

- Story shape: famous hook → surprising true fact or twist → bridge to a relatable problem →
  the product as the payoff.
- The product MUST NOT appear before the last ~30% of the short.
- The bridge MUST vary. "An employee pastes data into ChatGPT" is one angle among many and
  MUST NOT be used in two shorts in a row.
- Each short ends with one short, memorable line (e.g. "Share ideas. Not secrets.").

Rationale: curiosity keeps people watching; an ad in the first seconds makes them swipe.

### IV. Premium Motion and Sound

- Something MUST change on screen at least every 2–3 seconds: a cut, punch-in, zoom-out,
  whip-pan, kinetic word, shape or counter.
- Every visible action MUST have a sound (typing, click, whoosh, pop, impact), placed on the
  frame of the action. Repeated sounds rotate between takes.
- Final mix MUST measure −16 to −14 LUFS with true peak at or below −1 dBTP.
- Text MUST be readable: at least 28 px, at most about 5 words per line for a claim.

Rationale: "premium" means constant, deliberate motion and sound, not decoration.

### V. Variety by Design

- Each short picks one visual theme from a rotating set: dark cinematic, light UI, editorial
  paper, 3D (Three.js), avatar presenter, and themes added later.
- Two shorts in a row MUST NOT share both the same theme and the same hook type.
- A log of past shorts (brand, angle, theme, hook type) MUST be kept and checked before a
  new idea is pitched.

Rationale: a feed of identical-looking shorts reads as a template and loses reach.

### VI. Brand-Agnostic Skill

- The promoted product (VamiGuard first), its colours, logo, voice, closing line and call to
  action MUST come from a product profile, never be hard-coded in the skill.
- Adding a second product MUST need only a new profile, not skill changes.

Rationale: the skill is built for VamiGuard now and reused for other products later.

### VII. Free and Local First

- Default tools: HyperFrames (HTML → video), local Kokoro voice, local sound library,
  Three.js for 3D, n8n plus Upload-Post for posting.
- Paid services (HeyGen or Higgsfield avatars, paid music, paid upload plans) are opt-in only,
  and the cost MUST be shown and approved before each use.
- API keys and passwords MUST NOT be pasted into chat or stored in the repo; they live in
  n8n credentials or local environment variables.

Rationale: the first version runs on Enterprise Claude and self-hosted n8n with no new cost.

## Format and Platform Constraints

- Canvas: 1080×1920, 30 fps, MP4 (H.264 + AAC).
- Length: 30 seconds target; 40 seconds maximum, only when the retention tricks justify it.
- Platforms: YouTube Shorts first, then Instagram Reels. TikTok later. LinkedIn is out of
  scope for now.
- Safe zone: words and the product stay between 168 px and 1330 px from the top and clear of
  the right-hand action rail; below 1330 px only decoration.
- Speech MUST be captioned on screen (many viewers watch muted).
- Language: chosen per short: English, German, French or Arabic (right-to-left).
- Music MUST be licensed for reuse; any required credit (e.g. CC BY) MUST be in the
  description.
- Every short ships with a title, description (including credits) and hashtags.

## Workflow and Quality Gates

1. **Pitch**: Claude proposes 3 hook ideas (different brands, angles and themes); the user picks one.
2. **Script**: beat-by-beat table (time, on screen, voice, sound) approved by the user.
3. **Build**: HyperFrames project; `hyperframes check` MUST report zero errors.
4. **Review**: key frames shown to the user before render; the user approves.
5. **Render and measure**: loudness and peaks measured on the rendered file.
6. **Post**: through the n8n → Upload-Post workflow, only after the user approves that
   specific short. Monthly upload quota (free plan: 10) is checked before posting.
7. **Log**: the short is added to the history log (Principle V).

Work proceeds one step at a time: announce the step, wait for OK, then do it.

## Governance

- This constitution overrides other practices for this skill. Specs, plans and tasks MUST
  comply; any deviation is written down with its reason in the plan.
- Amendments are proposed in chat, approved by the user (Maher), and recorded here with a
  version bump.
- Versioning: MAJOR for removed or redefined principles, MINOR for new principles or sections,
  PATCH for wording fixes.
- Every new short is checked against Principles I–V before render.

**Version**: 1.1.0 | **Ratified**: 2026-11-27 | **Last Amended**: 2026-11-27
