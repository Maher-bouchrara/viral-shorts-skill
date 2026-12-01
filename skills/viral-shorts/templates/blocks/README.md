# Scene blocks

Proven scenes from the two reference shorts. Copy a block into `project/compositions/`,
rename its `data-composition-id` and `window.__timelines["…"]` key to match its host in
`index.html`, then change text, colours and timings to the new script. Times inside a block
are local (0 = scene start). Keep the motion and sound habits; change the words.

| Block | From | What it does | Typical role |
|---|---|---|---|
| `brand-letter-hook.html` | Netflix | Blurred brand letter, kinetic words land on the voice, impact slam | hook |
| `brand-counter-hook.html` | Spotify | Brand name (solid + outline), logo shape blurred behind, counter rolls to a big number, source line | hook |
| `ui-card-blocked.html` | Netflix | Sign-in card, typing dots, cursor click, BLOCKED stamp, counter with source | twist |
| `story-cards.html` | Spotify | Three big story cards fly in and out (Wrapped-style, own design) | twist |
| `night-office-zoom.html` | Netflix | Night office, "YOUR COMPANY?" words, camera pushes into a laptop | bridge |
| `chat-paste.html` | Netflix | Generic AI chat: typing, paste, secret values turn red, keyword slam, cursor sends | bridge |
| `stat-stack.html` | Spotify | Glitch title + "imagine" tag, glass stat cards slam in, everything turns red | bridge |
| `stat-editorial.html` | Spotify | Paper theme, "IT'S REAL." pill, huge % counter, 1-in-5 people icons, source | bridge |
| `glitch-leak.html` | Netflix | RGB glitch, data chips fly off screen, "YOU CAN'T TAKE IT BACK", ✕ rows | bridge |
| `product-save-rewind.html` | Netflix | Rewind label, then product flags + redacts (badge, Redact PII, placeholders) | product |
| `product-save.html` | Spotify | Same product demo without rewind, condensed headline | product |
| `logo-outro.html` | both | 3D logo, two-line ending, product name, "by <maker logo>" | ending |
| `cover/cover-stat-card.html` | Netflix | Thumbnail: brand letter hint, 3 solid headline lines, giant number in title font + white label strip, maker logo | thumbnail |
| `cover/cover-brand-logo.html` | Spotify | Thumbnail: brand logo-shape hint, 3 headline lines, glass card with icon tile | thumbnail |

The product blocks show VamiGuard's real behaviour (badge → Redact PII → `<EMAIL_1>`); for
another product, rebuild that scene from the product's real screens and behaviour
(`profile.json` → `features`, `screens`, `behaviourNotes`).

Captions are not a block: write `captions.json` and run `scripts/captions.mjs`.
