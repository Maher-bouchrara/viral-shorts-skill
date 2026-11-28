# Data Model: Viral Shorts Skill

All data is files in the **workspace** (default
`%USERPROFILE%\Documents\viral-shorts\ (override with env VIRAL_SHORTS_WORKSPACE)`). No database.

```text
<workspace>/
├── settings.json                 # Settings
├── history.jsonl                 # one History entry per line
├── products/<product-id>/
│   ├── profile.json              # Product profile (machine)
│   ├── profile.md                # Product profile (human review)
│   └── assets/                   # logo, real screens
├── ready/<YYYY-MM-DD>-<slug>/    # what the user sees: exactly 3 files (FR-029)
│   ├── video.mp4
│   ├── thumbnail.jpg             # 1080×1920 click-worthy cover (FR-028)
│   └── caption.txt               # title (line 1), description, hashtags, credits; per-platform sections
└── shorts/<YYYY-MM-DD>-<slug>/   # working files, hidden from the user's view
    ├── ideas.json                # the 3 pitched Ideas (+ which was chosen)
    ├── script.md                 # Script (beat table) for review
    ├── script.json               # Script (machine)
    ├── project/                  # HyperFrames project (editable, incl. cover/)
    └── short.json                # Short: render result, gates, copy, posting
```

## Settings (`settings.json`)

| Field | Type | Rule |
|---|---|---|
| `postsPerWeek` | int | default 2 |
| `slots` | list of `{day, time}` | default Tue 18:00, Thu 18:00 |
| `timezone` | IANA name | default `Europe/Berlin` |
| `uploadPost.user` | string | default `default` |
| `uploadPost.monthlyLimit` | int or null | 10 on free plan, null = unlimited |
| `n8n.postUrl` | URL | `https://n8n.vamisec.com/webhook/post-short` |
| `n8n.platformsUrl` | URL | `https://n8n.vamisec.com/webhook/short-platforms` |
| `n8n.tokenEnv` | string | name of env var holding the webhook token (never the token) |

## Product profile (`profile.json`)

| Field | Rule |
|---|---|
| `id`, `name` | required, `id` kebab-case |
| `oneLiner` | what it does, ≤ 15 words |
| `problem` | the pain it removes, used as the bridge target |
| `audience` | who buys / uses it |
| `features[]` | 3–6 real features |
| `screens[]` | paths to real screenshots in `assets/` |
| `colors` | `primary`, `accent`, `ink`, `paper` hex |
| `logo` | path in `assets/` |
| `voice` | Kokoro voice id, default `af_heart` |
| `closingLines[]` | 1–3 end lines, e.g. "Share ideas. Not secrets." |
| `cta` | text + URL |
| `sources[]` | what the profile was built from (repo, link, README) |
| `status` | `draft` → `approved` (only `approved` can be used) |

## Idea (`ideas.json` entries)

| Field | Rule |
|---|---|
| `hook` | famous brand / pop-culture moment |
| `hookType` | `brand-fact`, `pop-culture`, `what-if`, `stat-shock`, `myth-bust` |
| `fact` + `source` + `year` | required when a brand fact is used |
| `angle` | bridge angle id (e.g. `ai-paste`, `shadow-it`, `shared-accounts`) |
| `theme` | `dark-cinematic`, `light-ui`, `editorial-paper`, `3d-scene`, `avatar` |
| `avatar` | `none`, `3d`, `mascot` |
| `ending` | closing line |
| `checks` | results of repeat check vs history (FR-002) and brand rules (FR-003) |

## Script (`script.json`)

- `durationTarget` (s, ≤ 40), `engine` (`hyperframes` default, or an approved alternative
  such as `onetake`), `language` (`en`, `de`, `fr`, `ar`), `voice`
  (`{tool: "kokoro" | "heygen", id}`; Kokoro only for `en`/`fr`), `beats[]`.
- Captions are part of the video picture; no subtitle file is written.
- Beat: `start`, `end`, `onScreen`, `voice`, `sounds[]`, `motion[]`, `isProduct` (bool).
- Validation: first beat starts at 0 with the hook; a twist beat ends ≤ 2 s; first
  `isProduct` beat starts ≥ 70% of duration; no gap > 3 s without a motion or cut.

## Short (`short.json`) and state

```text
idea-picked → scripted → script-approved → built → frames-approved → rendered
            → copy-ready → scheduled → posted | failed
```

- `gates`: `checkErrors` (must be 0), `lufs` (−16…−14), `truePeak` (≤ −1),
  `productStart`, `hookAtZero`, `safeZone`.
- `copy[platform]`: `title`, `description` (with music credit), `hashtags[]`.
- `posting`: `platforms[]`, `recommendations{platform: "✅/⚠️ reason"}`, `scheduledFor`,
  `jobId`, `results{platform: {url, postId, error}}`.
- No state can skip an approval (`script-approved`, `frames-approved`, and a per-short post
  approval stored as `posting.approvedAt`).

## History entry (`history.jsonl`)

`date, product, slug, hook, hookType, angle, theme, avatar, duration, platforms[], urls{},
status (rendered | scheduled | posted | failed), uploadsCounted`
