# Themes, palettes and thumbnails

## Thumbnail rules (from the user's review of the first thumbnail)

1. **Premium type.** Headline in a tall condensed display face (`League Gothic`, bundled) set
   huge and bold, cinematic like a streaming title. Body and numbers in `Inter` 700–800.
2. **One accent colour, used once.** Background dark (or light) and calm; the accent goes on
   the single key phrase only ("1 THING"). Never a red card on a red background.
3. **Every line looks different.** Line 1 solid white, line 2 outline or lighter weight,
   line 3 the accent. Two adjacent lines never share colour and style.
4. **Stats are UI cards, not coloured boxes.** Dark glass card (white 8% fill, 18% border),
   a small coloured icon tile (green ↑ for growth, red ↓ for loss), big white number, grey label
   with the source year. The card must contrast with the background.
5. **2–5 huge words + one small subline** with the curiosity gap ("…and your team does it
   every day").
6. **Keep it inside 160–1330 px from the top** (the platform UI covers the rest). Background
   glow sits behind the accent, not at the edges.
7. **No real logo**; the brand name in our own type and colours is fine, but never its
   wordmark colour + shape together (e.g. NETFLIX in red condensed caps = their logo → use white).
8. **Brand hint in the background**: the brand's logo shape (Phosphor brand icon such as
   `spotify-logo-fill`, or the brand's letter, e.g. Netflix "N") huge behind the text in the
   brand colour, softened (blur ~18–24 px, opacity 0.3–0.55). It must be **clearly
   recognisable** (a plain blurred blob is not enough), but it stays in the background.
   When text has the same colour as the hint, give the text a dark edge (stroke + shadow)
   so it keeps full contrast.
9. **Maker logo**: if the profile has `maker.logo` (e.g. VamiSec for VamiGuard), place it
   small and centred at the top of the safe zone (~175 px from the top, ~46 px high) on every
   thumbnail, and as "by <logo>" under the product name in every outro.

Reference: `examples/netflix-full/cover/` (v2).

## Hook-brand palettes (cover and video)

| Hook brand | Background | Accent (once) | Notes |
|---|---|---|---|
| Netflix | near-black `#050506` | red `#E50914` | brand name in white, never red |
| Spotify | black `#0B0B0B` | green `#1ED760` | name in white |
| Facebook / Meta | deep navy `#0A1A3F` → `#0F2A66` | bright blue `#1877F2` | premium: gradient navy, white type |
| Instagram | black | warm gradient (pink → orange) on one word | never the camera icon |
| YouTube | black | red `#FF0033` | name in white |
| Apple | white `#F5F5F7` | black or one system colour | thin elegant type |
| none | product `paper` / `ink` | product `primary` | from the profile |

## Video themes

| Theme | Use for | Look |
|---|---|---|
| `dark-cinematic` | big brands, drama, hooks | near-black, soft glow behind the subject, condensed titles, film grain ≤ 4% |
| `light-ui` | product demos, chats, forms | off-white `#f4f4f5`, white cards with 3 px ink border, Inter |
| `editorial-paper` | facts, numbers, "Wrapped"-style cards | flat colour cards, huge numbers, bold sans |
| `3d-scene` | wow openings, objects | Three.js scene, one key light, depth of field |
| `avatar` | presenter talking to camera | 3D avatar or mascot over a theme background |

Rotate themes between shorts; switch theme inside a short when the story turns (hook → problem → product).
