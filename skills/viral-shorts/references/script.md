# Script (step 3)

## Ask first (one message)

1. **Language**: English, German, French or Arabic.
2. **Voice tool**: Kokoro (free, local; English `af_heart`, French `ff_siwis`) or HeyGen
   (needed for German and Arabic; show the credit cost first).
3. **Editing approach**: HyperFrames (default) or another style such as "onetake" when the idea
   is one continuous journey. Propose, don't switch without a yes.

## Beat table

Write `shorts/<slug>/script.md` for the user and `script.json` for the checker.

| # | Time | Role | On screen | Voice | Sound | Motion |
|---|---|---|---|---|---|---|
| 1 | 0–2.5 | hook | … | … | … | … |

Roles in order: `hook` → `twist` → `bridge` → `product` → `ending`.

## Timing rules (checked by `scripts/script-check.mjs`)

- Total 30 s target, 40 s maximum.
- Beat 1 is the `hook`, starts at 0 s and ends by 3 s; frame 0 already shows it.
- The first `product` beat starts at ≥ 70% of the total.
- Beats are back to back (no holes, no overlaps).
- Any beat longer than 3 s lists at least one motion per 3 s (punch-in, whip, counter, cards…).
- Voice: about 2.7 words per second at Kokoro speed 1.1; a beat's voice must fit its length.
- Every number on screen has a source line (Principle II).

## Voice writing

- Short sentences, spoken rhythm, one idea per line.
- The famous name in the first 3 words.
- Numbers said the way people say them ("two hundred million").
- End on the closing line from the profile.

## Avatar script (HeyGen or any AI presenter)

When an avatar reads the voice, also hand over `avatar-script.txt` with **only the words the
presenter says**: no titles, scene or section labels, speaker names, stage directions,
camera, B-roll, music or on-screen-text notes, no markdown or bullets. Plain paragraphs,
written to sound natural spoken aloud. The beat table stays internal.

## script.json

```json
{ "durationTarget": 30, "language": "en", "engine": "hyperframes",
  "voice": { "tool": "kokoro", "id": "af_heart" },
  "beats": [ { "start": 0, "end": 2.5, "role": "hook", "onScreen": "...", "voice": "...",
               "sounds": ["impact"], "motion": ["counter"], "isProduct": false } ] }
```
