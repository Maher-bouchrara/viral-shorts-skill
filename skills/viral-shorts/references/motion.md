# Motion vocabulary

Something changes every 2–3 s. Use these, all proven in the reference shorts
(`templates/blocks/`). GSAP on a paused timeline; times are seconds from the scene start.

| Move | When | Snippet |
|---|---|---|
| **Punch-in** (camera) | on every big word, number, click | root `PUNCH = [[t, 1.05]]` → scale 1.05 in 0.07 s, back in 0.4 s |
| **Slam** (word or card) | the key word lands | `fromTo(el, {opacity:0, scale:2.2}, {opacity:1, scale:1, duration:0.18, ease:"power4.out"})` |
| **Shake** | after a slam, on errors | `to(el, {x:14, duration:0.03, yoyo:true, repeat:5, ease:"none"})` |
| **Whip-pan** | scene change | out: `to(root, {x:-1080, skewX:8, duration:0.14, ease:"power3.in"})`; in: from `x:1080, skewX:-8` |
| **Counter** | any number | tween an object `{v}` with `onUpdate` writing `toLocaleString("en-US")`; land it on the spoken number |
| **Card fly** | story cards, stats | in from `y:700, rotate:8` with `back.out(1.6)`; out to `x:±1000, rotate:±20` |
| **Glitch** | twist, leak | two colour ghosts (`#ff2d55`, `#00e5ff`, `mix-blend-mode: screen`) jittering ±18 px for 0.4 s |
| **Typing** | text arrives | `clipPath: inset(0 100% 0 0) → inset(0 0 0 0)` with `ease: steps(n)` |
| **Cursor click** | product demo | cursor glides 0.5 s with `power2.inOut`, scale 0.82 yoyo on the click, target scales 0.92 |
| **Morph** | value → placeholder | old text blur 8 px + fade, new chip `scale 1.6 → 1` with `back.out(2)` |
| **Push-in** | establishing shot | container scale 1 → 2.6 with `power3.in` into the next scene |

Rules: never animate `display`/`visibility` on a `.clip`; no `repeat: -1`; no random without a
seed; land every move on a voice word (from `transcribe`).
