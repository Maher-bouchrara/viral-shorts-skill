# Ideas (step 2)

Pitch exactly **3 ideas**. Each one must make a stranger stop scrolling in 1 second and still
be watching when the product appears.

## The story shape (every idea)

```text
HOOK (0–2 s)     famous name or moment + a mystery        "Netflix made billions… by stopping ONE thing."
TWIST (2–8 s)    the surprising true fact that pays it off "Password sharing. +29.5M subscribers."
BRIDGE (8–20 s)  "your world has the same problem"        "Your team isn't sharing passwords. They're sharing secrets."
PRODUCT (≥70%)   the product fixes it, shown as it works   red badge → Redact PII → <EMAIL_1>
ENDING           one short line people remember           "Share ideas. Not secrets."
```

## Story styles (asked at kickoff)

| Style | Shape | Example |
|---|---|---|
| **Famous hook** | famous brand/moment → twist → bridge → product | "Facebook knows who you know… you told it." |
| **Storytelling** | fictional character → problem builds → turn → product saves the day → ending | "Meet Sara. Monday, 9:02. She pastes the client contract into ChatGPT…" |
| **Use case** | real situation → step-by-step with the product's real screens → result | "Drafting a client email with AI, safely, in 3 steps." |

All three keep the rules: hook at frame 0, product after 70 % (for use case, show the
problem first), facts sourced, fictional people only.

When the user brings **their own idea**, keep their core, then add what's missing: a frame-0
hook, the twist, the bridge, the product beat and the ending line. Show it as one idea.

## Hook types (rotate them)

| Type | Pattern | Example |
|---|---|---|
| `brand-fact` | Famous company + surprising true number | "Spotify knows your year better than you do." |
| `pop-culture` | A moment everyone knows (show, game, meme), never its footage | "Red light, green light… one wrong move and you're out." |
| `what-if` | "Imagine…" scenario with fictional people | "Imagine your intern pasted the whole client list into ChatGPT." |
| `stat-shock` | One shocking public statistic | "X% of employees admit pasting company data into AI." |
| `myth-bust` | A thing everyone believes, then "actually…" | "Deleting the chat doesn't delete what you sent." |

## Bridge angles (never the same one twice in a row)

Generic patterns; turn each into the product's `problem` from the profile.

| Angle id | The bridge |
|---|---|
| `same-problem` | "They had this problem. So does your company." |
| `ai-paste` | Sensitive data pasted into an AI chat |
| `cant-undo` | Once sent, it can't be taken back |
| `hidden-habit` | Everyone does it, nobody notices |
| `one-click` | One careless click vs one smart click |
| `shared-accounts` | Things shared that shouldn't be (passwords, files, keys) |
| `file-upload` | A file uploaded with secrets inside |
| `shadow-it` | Tools used without IT knowing |
| `trust-test` | "Would you say this to a stranger? You just typed it to one." |
| `countdown` | Seconds from paste to leak |
| `insider` | A fictional new hire / intern / busy manager |
| `scale` | One mistake × every employee |

## Finding facts

1. Search the web for the fact (company report, major outlet). Keep the URL.
2. Use only facts you can confirm; note the year.
3. Prefer recent (last 3 years) and simple numbers.
4. In the idea, store `fact`, `source` (URL), `year`. On screen: "<Company>, <year>".
5. Check `references/brand-safety.md`: no implied wrongdoing by the real company.

## Picking theme and avatar

- Read `history.mjs recent`: do not repeat the last short's angle; do not repeat its theme and
  hook type together.
- Match the theme to the hook: dark cinematic for big brands and drama, light UI for product
  demos, editorial paper for facts and numbers, 3D scene for "wow" openings, avatar when a
  presenter talking to camera helps.
- Use `avatar: none` and `3d`/`mascot` in a mix, so their results can be compared later.
- Cover palette follows the hook brand (see `references/themes.md`).

## How to pitch (one message)

Show a table, then one line per idea saying why it would hold viewers:

| # | Hook (first 2 s) | Fact (source, year) | Bridge | Theme · avatar | Ending |
|---|---|---|---|---|---|
| 1 | … | … | `angle` | … | … |

Then save `shorts/<YYYY-MM-DD>-<slug>/ideas.json`:

```json
{ "product": "vamiguard", "chosen": null, "ideas": [
  { "hook": "...", "hookType": "brand-fact", "fact": "...", "source": "https://...", "year": 2023,
    "angle": "ai-paste", "theme": "dark-cinematic", "avatar": "none", "ending": "..." } ] }
```

Run `node scripts/idea-check.mjs <slug>`, fix what it reports, then ask the user to pick
1, 2 or 3 and set `"chosen"`.
