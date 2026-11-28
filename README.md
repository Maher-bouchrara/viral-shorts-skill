<div align="center">

# 🎬 Viral Shorts Skill

**Turn any product into premium, viral-style vertical shorts.**
Idea → script → video → thumbnail → caption, ready to post.

YouTube Shorts · Instagram Reels · TikTok · LinkedIn

</div>

## Examples

<table>
<tr>
<td align="center" width="50%">
<a href="docs/media/netflix-short.mp4"><img src="docs/media/netflix-preview.gif" width="260" alt="Netflix hook short" /></a><br />
<b>Famous hook</b> · 29 s<br />
<sub>"Netflix made billions by stopping ONE thing…" → AI data leaks → the product saves it</sub><br />
<a href="docs/media/netflix-short.mp4">▶ Watch full video</a>
</td>
<td align="center" width="50%">
<a href="docs/media/avatar-presenter-short.mp4"><img src="docs/media/avatar-preview.gif" width="260" alt="Avatar presenter short" /></a><br />
<b>AI avatar presenter</b> · 19 s<br />
<sub>Presenter opens big, glides to the top, the product demo plays below</sub><br />
<a href="docs/media/avatar-presenter-short.mp4">▶ Watch full video</a>
</td>
</tr>
</table>

<p align="center">
<img src="docs/media/netflix-thumbnail.jpg" width="160" alt="Thumbnail example" />
&nbsp;&nbsp;
<img src="docs/media/spotify-thumbnail.jpg" width="160" alt="Thumbnail example" />
<br /><sub>Generated thumbnails</sub>
</p>

## What you get

One folder per short, ready to post by hand or by automation:

```text
ready/<date>-<name>/
├── video.mp4        1080×1920 · 20–40 s · captions burned in · music + sound effects
├── thumbnail.jpg    click-worthy cover
└── caption.txt      TITLE · DESCRIPTION · HASHTAGS · CREDITS (+ LINKEDIN version)
```

## How it works

The skill asks first, then works step by step and stops for your OK.

| Step | What happens |
|---|---|
| **1. Kickoff** | Which product and company (its logo goes in) · avatar or not · your idea or mine · story style: *famous hook*, *storytelling* or *use case* |
| **2. Product** | Learns your product once from a repo, folder, website, README or pictures |
| **3. Ideas** | 3 ideas with a famous hook and a checked fact (source + year), or your idea tailored |
| **4. Script** | Beat-by-beat script · language (EN, DE, FR, AR) · voice · editing style |
| **5. Build** | Kinetic headlines, punch-ins, whip-pans, counters, glass stat cards, product demo, sound on every action |
| **6. Check** | Hook at frame 0 · product after 70 % · loudness −16…−14 LUFS · no errors |
| **7. Deliver** | Video + thumbnail + caption in the ready folder |

## Avatars

| Option | Cost | How |
|---|---|---|
| **None** | Free | Text, UI and motion carry the story |
| **3D robot** | Free (CC0) | Built-in character with wave, nod, thumbs-up, dance and facial expressions |
| **Human AI avatar** | HeyGen plan | Create your digital twin or pick an avatar in [HeyGen](https://www.heygen.com), generate the talking clip from the script, export the MP4 and give it to the skill |
| **Your own clip** | Free | Film yourself on the phone (vertical, good light) |

Human avatars are shown **in a clean circle**, never cut out: the circle opens big in the
middle, glides to the top, and the product animation plays below.

> HeyGen's free plan watermarks videos and doesn't allow downloads. A screen recording works
> for tests; use a paid export for real posts.

## Voiceover

| Option | Languages | Cost |
|---|---|---|
| **Kokoro** (local, default) | English (`af_heart`), French (`ff_siwis`) | Free, runs on your PC |
| **HeyGen voices / voice clone** | Many, incl. German and Arabic | HeyGen plan |
| **The avatar's own voice** | Any | Comes with the HeyGen clip or your recording |

Captions are generated from the real voice timing, written with the script's exact words,
and burned into the video with the spoken word highlighted.

## Music and sound

- Music: "Inspired" by Kevin MacLeod (CC BY 4.0); the credit goes into `caption.txt`.
- Sound effects: HyperFrames' bundled Pixabay sounds (typing, click, whoosh, pop, impact…),
  fetched automatically at setup.

## Brand safety

Famous brands are named and hinted (blurred logo shape, brand colours) but never copied: no
real logos, intros or jingles. Every fact shows its source. Real companies are never accused
of anything; people in scenarios are fictional.

## Install

Needs [Claude Code](https://claude.com/claude-code), Node.js 20+ and ffmpeg.
Video rendering uses [HyperFrames](https://hyperframes.heygen.com) through `npx`.

```bash
git clone https://github.com/Maher-bouchrara/viral-shorts-skill.git
ln -s "$PWD/viral-shorts-skill/skills/viral-shorts" ~/.claude/skills/viral-shorts
```

On Windows:

```powershell
New-Item -ItemType Junction -Path "$env:USERPROFILE\.claude\skills\viral-shorts" -Target "<repo>\skills\viral-shorts"
```

Your profiles, shorts and ready folders live in `~/Documents/viral-shorts/`
(override with `VIRAL_SHORTS_WORKSPACE`).

## Use

In Claude Code, just say:

```text
make a new short
```

or `add my product from https://github.com/me/my-app` · `give me 3 short ideas for my-app`.

## Roadmap

- Scheduled posting to YouTube, Instagram, TikTok and LinkedIn through n8n + Upload-Post
- Fully automatic weekly shorts

## Credits

Music by Kevin MacLeod (CC BY 4.0) · Sound effects from Pixabay via HyperFrames ·
3D robot "RobotExpressive" by Tomás Laulhé, modified by Don McCurdy (CC0) ·
Icons by [Phosphor](https://phosphoricons.com) (MIT) · Built with [GitHub Spec Kit](https://github.com/github/spec-kit).
