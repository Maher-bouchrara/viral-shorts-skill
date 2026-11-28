# Contract: Skill Steps

Each step can be called on its own (FR-025). It reads and writes only workspace files,
so a later automatic run can call the same steps.

| Step | Ask in chat | Reads | Writes | Stops for approval |
|---|---|---|---|---|
| `add-product` | "add product VamiGuard from <repo/link>" | sources | `products/<id>/profile.*` | profile |
| `ideas` | "ideas for the next VamiGuard short" | profile, history | `shorts/<slug>/ideas.json` | pick 1 of 3 |
| `script` | "script idea 2" | idea, profile | `script.md/json` | script + language (EN/DE/FR/AR) + voice tool (Kokoro / HeyGen) + editing approach (HyperFrames / alternative) |
| `build` | (after script OK) | script, profile, theme | `project/` | key frames |
| `render` | (after frames OK) | project | `renders/*.mp4`, gates in `short.json` | — |
| `copy` | (after render) | short, profile | `copy` in `short.json`, `deliver/` (video, cover, title, caption) | — |
| `post` | "post it" | short, settings | `posting` in `short.json`, history | platforms + slot |
| `log` | "show history" | history | — | — |

## Helper scripts (Node, `skills/viral-shorts/scripts/`)

| Script | Input | Output (stdout JSON) |
|---|---|---|
| `new-short.mjs <product> <slug> <theme>` | template + profile | project folder path |
| `gates.mjs <short-dir>` | rendered mp4, script | gate results; exit 1 if any fails |
| `next-slot.mjs` | settings, history | `{scheduledFor, timezone}` |
| `platforms.mjs` | settings, token env | `{connected: [...]}` via n8n |
| `post.mjs <short-dir>` | short.json, mp4 | n8n response; updates short + history |
| `quota.mjs` | history, settings | `{used, limit, remaining, resetsAt}` |
