# Cinematic Launch Edit

An agent skill that turns an existing product demo recording into a polished, cinematic launch video using [Remotion](https://www.remotion.dev/).

It adds smart zooms, click ripples, explanatory motion graphics, an intro and outro, and an original generated music bed, while keeping your original footage and narration completely intact.

![Before and After: Cinematic Launch Edit](examples/before-after/preview.gif)

Watch the full-resolution videos: [before.mp4](examples/before-after/before.mp4) | [after.mp4](examples/before-after/after.mp4)

## What it does
- Inspects the source video (streams, transcript, scene changes, real clicks)
- Plans effects as editable data (`edit-config.ts`)
- Builds the edit in Remotion + TypeScript
- Generates original music and sound effects (no licensing issues)
- Validates and renders a single `cinematic-launch.mp4`

## Principles
- Never shorten or alter the original footage or narration
- Intro and outro only extend the video at the edges
- Never invent product names, claims or numbers
- Same resolution, aspect ratio and frame rate as the source

## Install
Clone the repository or copy this folder into your agent's skills directory, for example:

```bash
# Clone into Claude Code personal skills
git clone https://github.com/GarvChopra/cinematic-launch-edit.git ~/.claude/skills/cinematic-launch-edit

# or copy per project
cp -r cinematic-launch-edit .claude/skills/
```

## Use
Give your agent a demo video and ask, for example:

> Turn this demo into a cinematic launch video. Keep all the footage and narration.

## Requirements
- Node.js 18+
- `ffmpeg` and `ffprobe`
- Python 3 with `numpy` and `scipy` (for generated audio)
- Optional: `sherpa-onnx` for offline transcripts

## Repo layout
```
SKILL.md      skill instructions for the agent
README.md     this file
LICENSE       MIT
examples/     sample edit-config.ts and before/after clips
```

## Contributing
Issues and pull requests are welcome. Please add before/after examples when proposing new effects.

## Contributors
- [GarvChopra](https://github.com/GarvChopra).
- [Shashwat Shukla](https://github.com/shoyo-shashwat).

## License
MIT. See [LICENSE](LICENSE) .
