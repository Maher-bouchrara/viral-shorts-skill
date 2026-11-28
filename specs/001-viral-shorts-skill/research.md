# Research: Viral Shorts Skill

**Date**: 2026-11-27 | **Spec**: [spec.md](spec.md)

## R1. How the skill posts (n8n vs direct Upload-Post call)

- **Decision**: the skill calls one n8n webhook (`post-short`) with the video file and a JSON
  job; n8n calls the Upload-Post REST API with an HTTP Request node.
- **Rationale**: the Upload-Post API key stays in n8n credentials (constitution VII); the
  same webhook can later be called by an automatic Claude run (FR-025); the 200 MB payload
  limit is already set on the n8n server.
- **Alternatives**: the skill calls Upload-Post directly (puts the API key on the laptop,
  rejected); the existing community-node workflow (its scheduling fields are unconfirmed,
  kept only as the manual test).

## R2. Upload-Post API facts

Source: https://docs.upload-post.com/api/upload-video.md, /api/user-profiles.md,
/api/current-user.md, https://www.upload-post.com/pricing (checked 2026-11-27).

- Upload: `POST https://api.upload-post.com/api/upload`, header `Authorization: Apikey <key>`,
  fields `user`, `platform[]`, `video`, `title` (required for YouTube).
- Per platform: YouTube `privacyStatus`, `youtube_description`, `tags`; Instagram
  `media_type=REELS`, `share_to_feed`; LinkedIn `linkedin_description`, `visibility`;
  TikTok `tiktok_title`, `privacy_level`, `post_mode`.
- **Scheduling**: `scheduled_date` (ISO-8601, ≤ 365 days ahead) plus optional IANA `timezone`
  (e.g. `Europe/Berlin`); returns 202 with `job_id`.
- **Do NOT use** `youtube_publish_at`: it forces the video to private. Use Upload-Post's
  `scheduled_date` with `privacyStatus=public`.
- Connected platforms: `GET /api/uploadposts/users/{username}` → `social_accounts` per
  platform (empty/null = not connected).
- Results: sync 200 gives per-platform `success`, `url`, `post_id` or `error`; long or
  scheduled uploads return `request_id`/`job_id`, polled via
  `GET /api/uploadposts/status?request_id=…`. TikTok URLs can take ~3 minutes.
- Pricing: Free 10 uploads/month, 2 profiles, no TikTok; Basic $24/month ($16 yearly),
  unlimited uploads, TikTok included.
- **Unconfirmed**: whether one video to 2 platforms counts as 1 or 2 free uploads; no
  standalone upload-usage endpoint was found (usage appears in upload and 429 responses).
- **Decision**: the skill counts **1 upload per platform** in its own log (safe side) and
  corrects from the `usage` object returned by Upload-Post. At 2 shorts/week on YouTube only
  that is ~9/month, inside the free 10.

## R3. Scheduling slots

- **Decision**: the skill computes the next free slot (default Tue and Thu 18:00
  Europe/Berlin, from `settings.json`) and passes it as `scheduled_date` + `timezone`.
  Nothing waits on the laptop.
- **Alternatives**: an n8n cron that posts queued shorts (more moving parts, rejected for
  v1); posting immediately (Maher chose fixed slots).

## R4. Video engine

- **Decision**: HyperFrames (HTML + GSAP → MP4), the same engine as `reel-v4` and the
  `examples/netflix-hook` sample. CLI pinned to `hyperframes@0.9.99` per project; upgrade to
  0.9.102 is a separate decision.
- **Rationale**: deterministic renders, frame snapshots for review, `check` lint, built-in
  Kokoro voice (`tts`), transcription for captions, audio loudness measurement.
- **Alternatives**: Remotion (React, licence cost for companies), Canva/Higgsfield video
  (paid credits, less control).
- **Per-short override**: at script time the skill may propose another editing approach from
  the editing-master menu (e.g. "onetake", one continuous camera move) when it suits the
  idea, and switches only after Maher agrees. The exact install and limits of each
  alternative are checked when it is first used.

## R5. Voice, captions and music

- Voice: asked per short. Default `hyperframes tts` (Kokoro-82M, local, free), voice
  `af_heart` from the product profile. Option: HeyGen voice via the `/media-use` skill on
  Maher's free HeyGen plan; credit cost shown before generating. Either way, word timings from
  `hyperframes transcribe` drive beat timing and captions.
- Languages (asked per short): the local Kokoro voice covers English (`af_heart`) and
  French (`ff_siwis`) only. German and Arabic need HeyGen voices (free plan, cost shown
  first). Arabic text uses right-to-left layout and an Arabic font loaded with `@font-face`
  (e.g. Noto Sans Arabic), since HyperFrames' bundled fonts have no Arabic. Transcription for
  caption timing is checked per language on first use.
- Captions: burned into the video picture as word-group captions in the theme's style
  (yellow active word, bold type). No SRT or other sidecar file.
- Music: free CC BY tracks (Kevin MacLeod "Inspired" already used); each track has a credit
  line stored next to it and copied into descriptions. Paid music only opt-in.

## R6. 3D avatar and cartoon mascot (free)

- **Decision**: 3D avatar rendered with Three.js inside HyperFrames (already proven in
  `reel-v4`) using a free CC0 character model (e.g. Quaternius or Kenney character packs,
  chosen during implementation and checked for CC0). Mouth and head motion are driven from
  the voice loudness envelope (`hyperframes audio --json`). Cartoon mascot: a CC0 2D
  character or Lottie animation, same lip-flap approach.
- **Rationale**: free, same character every time, no per-video cost (constitution VII).
- **Alternatives**: HeyGen/Higgsfield AI human avatars (paid per video; offered opt-in with
  cost shown).
- **Rule**: no hand-drawn character art; real licensed assets only.

## R7. Brand hints without logos

- **Decision**: a reusable "brand tease" block: the brand's first letter or a simple shape in
  the brand colour, blurred ≥ 20 px, plus an original two-note sting from the sound library.
  Facts carry an on-screen source line.
- Proven in the 6 s Netflix sample.

## R8. Product profile from sources

- **Decision**: the skill reads what Maher points to (GitHub repo via `gh`, local folder,
  website via fetch or browser screenshot, README, images), drafts `profile.md` + `profile.json`,
  lists missing fields, and waits for approval. Real product screens are captured with
  `hyperframes capture <url>` or browser screenshots.
- Secrets: the skill never copies `.env`, key files or values that look like keys/tokens;
  screenshots are taken from demo data only.

## R9. Skill packaging

- **Decision**: a Claude Code skill folder `skills/viral-shorts/` (SKILL.md + references +
  templates + scripts), installed by copying or linking into `~/.claude/skills/`. Helper
  scripts are Node.js `.mjs` (Node is already required by HyperFrames; cross-platform for a
  later automatic run).
- **Workspace** (profiles, shorts, history, settings) lives outside the skill repo, default
  `%USERPROFILE%\Documents\viral-shorts\ (override with env VIRAL_SHORTS_WORKSPACE)`, so the skill can be
  published without private data.

## R9b. Cover thumbnail

- **Decision**: the cover is its own small HyperFrames composition (`cover.html`, 1080×1920,
  one frame) built from the short's hook text, theme and colours, exported with
  `hyperframes snapshot --at 0` and saved as `deliver/cover.jpg`.
- Upload-Post: Instagram takes `cover_url`; LinkedIn takes `thumbnail`. A custom YouTube
  Shorts thumbnail through Upload-Post is **unconfirmed**; the file is always in the delivery
  folder so it can be set by hand in YouTube Studio.

## R10. Platform recommendations

- **Decision**: the skill rates each connected platform per short with a fixed rubric:
  YouTube Shorts / Instagram Reels / TikTok → fit for curiosity hooks; LinkedIn → ✅ only if
  the hook is a credible business fact and the tone is professional, ⚠️ otherwise. LinkedIn
  copy is written separately.
