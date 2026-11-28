# Sound

Every visible action has a sound, placed one frame after the action. Music sits low under the
voice. Final mix: −16…−14 LUFS, true peak ≤ −1 dBTP (`scripts/deliver.mjs` levels it).

## Library (`assets/sfx/`, see `SOURCES.md` for licences)

| Action | File | Volume |
|---|---|---|
| Hook hit, big word slam, number lands | `impact-bass-1.mp3` | 0.25–0.3 |
| Scene cut, whip-pan, cards flying | `whoosh-short.mp3` | 0.6–0.8 |
| Badge, chip, card, icon lands | `pop.mp3` | 0.5–0.6 |
| Typing, counters ticking | `typing.mp3` | 0.3–0.55 |
| Cursor click | `click.mp3` | 0.8 |
| Error, blocked, red alert, glitch | `error.mp3` | 0.35–0.55 |
| Magic moment (swap, sparkle) | `sparkle.mp3` | 0.4–0.5 |
| Logo / ending | `chime.mp3` | 0.55 |

## Mixing

- Voice clips: volume 1, track 3, one `<audio>` per line (`data-duration` = clip length).
- Music: `assets/music/bed40.mp3`, volume 0.12, track 4, full length. Credit from `assets/music/CREDITS.md`.
- Effects: tracks 5–8, alternate tracks so overlapping sounds never share one.
- Impacts stay at ≤ 0.3: louder ones bury the voice (the first render measured −9.6 LUFS).
- After render: `scripts/gates.mjs` measures; `scripts/deliver.mjs` adds the gain to reach −15 LUFS.
