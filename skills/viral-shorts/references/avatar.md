# Avatars

Two kinds, chosen per short (log `avatar` in history so results can be compared).

## Human presenter (HeyGen clone or any talking-head clip) — default style: the circle

The user's rule: never cut the person out (cut-outs show missing pixels, shattered edges and
awkward shoulders). Show the face inside a clean circle instead.

1. **Crop a face square from the original clip, no upscaling**: e.g. `crop=660:660:x:y`
   around the face, `fps=30`, `-crf 12`. Keep the native pixels so it stays sharp.
2. **Circle**: a 660 px circle (`border-radius: 50%; overflow: hidden`) with the `<video>`
   inside (`object-fit: cover`), centred around y ≈ 1000; a thin ring around it
   (`border: 10px solid <accent>` plus a soft glow), and a small name pill under it
   (`● NAME · MAKER`).
3. **Premium in/out — iris dissolve**: in = `clipPath: circle(0%) → circle(50%)` plus opacity,
   0.8 s `power3.out`; ring scales 0.7 → 1. Out = the reverse, 0.6 s `power3.in`, just before the
   end card. Nothing else flashy on the face.
4. **Layout over time (the user's choice): the animation is the focus.**
   - Intro (hook line, ~1.6 s): the circle opens **big in the middle**, hook text above it.
   - Then the whole presenter group (circle + ring) **glides to the top and shrinks**
     (`scale 0.52, y −590`, 0.6 s `power3.inOut`); the name pill fades.
   - **The product animation plays below** the small circle: captions just under the
     circle (`captions.json` top ≈ 585), then the scene (e.g. AI chat → paste → secrets turn
     red → product badge catches them → click → placeholders → sent safely) between ~690 and
     1310 px.
   - Ending line in the animation area, the circle closes, end card.
   Nothing ever covers the face. Reference: `examples/avatar-heygen/`.
5. Recorded voices are often quiet: `deliver.mjs` normalises with loudnorm to about −15 LUFS.
6. Free HeyGen plans watermark the picture and block downloads; screen recordings keep the
   watermark. For posts, use a paid export. Never commit the person's face or recordings to git.

Reference: `examples/avatar-heygen/` (circle version).

## 3D presenter (free)

`assets/avatars/robot-expressive.glb` (CC0) rendered with Three.js; clips Wave, Yes, No,
ThumbsUp, Dance… and face morphs (Surprised, Angry, Sad), driven by timeline time.
Reference: `examples/avatar-demo/`.
