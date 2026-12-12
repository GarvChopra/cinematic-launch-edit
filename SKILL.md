---
name: cinematic-launch-edit
description: Upgrade an existing product demo video into a polished, cinematic launch video using Remotion (React + TypeScript). Adds smart zooms, click effects, explanatory motion graphics, an intro/outro and a generated music bed, while keeping the original footage and narration fully intact. Use when the user has a screen-recorded demo and wants it to look like a professional launch video.
---

# Cinematic Launch Edit

Take a finished demo recording and make it look like a professional launch video. The original footage is the star. You only add polish around it.

## Ground rules

1. **Footage is untouched.** Keep every frame of the source, in order, at normal speed. Do not trim, speed up, mute or re-time the narration.
2. **Only add time at the edges.** A short intro (about 4 to 5 seconds) and a short outro (about 5 seconds) are allowed. They must never cover source frames. The intro ends by dissolving into the source's first frame, and the outro begins from its last frame.
3. **Keep the technical format.** Same resolution, aspect ratio and frame rate as the source.
4. **No invented content.** Product names, numbers, claims and UI shown in graphics must come from the video itself. Read figures at full resolution before quoting them.
5. **Fit the product.** Icons and visuals must match what the product actually does. If a user's example does not fit, pick a better one and mention it in one line.
6. **Be honest about status.** Give realistic render-time estimates first. Never say a render is done or verified until you have checked the output file.

## Workflow

### 1. Inspect the source
- Run `ffprobe` on every stream (video and audio). Note start offsets; if video starts after audio, include that offset in the timeline so the last frames are not dropped.
- Work out what the audio contains: narration only, narration plus music, or other. Check quiet gaps with a spectrogram or level meter.
- Generate a timestamped transcript offline (for example with `sherpa-onnx` and a small Whisper model plus a VAD model). Estimate per-word timing within each line.
- Create review material: a contact sheet (`ffmpeg -vf fps=1/3,tile=...`), a list of scene-change times (stream frame differences instead of loading all frames into memory), and gridded frames for picking normalized coordinates.
- List what already exists in the video (captions, badges, cursor, title or end cards) so you do not duplicate it. Measure the screen-recording area in pixels.
- Locate the real cursor and verify clicks: a click counts only if the UI visibly changes a few frames afterwards.
- Mark blank pages, loading states and page changes as scene cuts. Never run a zoom or anchored overlay across a scene cut.

### 2. Plan the edit
Write the plan as data, not as code (see `examples/edit-config.ts`). Each effect has a start time in source seconds, a target in normalized coordinates (0 to 1), and a short note explaining why.

Effect types to choose from:
- **Smart zoom**: scale into the screen-recording area only (not the captions), up to about 1.8x, eased in and out, clamped so the view never leaves the frame.
- **Click ripple**: placed on the real cursor at verified clicks only.
- **Transition**: only at genuine section changes (blur-zoom, push, slight 3D tilt).
- **Explanatory graphic**: appears on the spoken word it explains, for example a scan sweep over an analyzed image, data-flow arcs, map pin drops, status steps ticking off, counters rising to on-screen numbers, sequential highlights, a small logic card for complex rules.
- **Progress tracker**: optional, in empty letterbox space, advancing with the narration.

Styling: reuse the video's own palette and a similar typeface, dark translucent cards with one accent colour, restrained easing, short labels that name visible things only. Never let labels hide important UI and never stack spotlight dimming.

### 3. Intro and outro
- **Intro**: logo reveal (take the logo from the video itself), subtle particles in the brand colours, one short subtitle drawn from the footage, then a scale-through dissolve into the first source frame.
- **Outro**: logo lockup with a tagline from the footage, with real UI screenshots floating behind it, rising out of the last source frame.

### 4. Audio
- Keep the original narration at unity gain.
- Generate an original music bed and sound effects procedurally (numpy/scipy) so there are no licensing issues: soft pad plus arpeggio, with the 1 to 4 kHz speech band reduced by about 4 dB.
- Duck music under speech using transcript regions (about 0.3 s attack, 0.8 s release). Fade music out before any sting. Keep gentle music under the outro.
- Sound effects: click, confirm chime, whoosh (only where the source has no sound), pop, tick, scan, impact.

### 5. Build
- Remotion with TypeScript. Keep all effects in one editable `edit-config.ts` with typed entries.
- Add a `npm run check` validator that fails on: zooms crossing scene cuts, times outside the video, invalid boxes, ramps longer than their duration, missing assets, and any mismatch of fps, resolution or frame count against the source (verified with `ffprobe`).

### 6. Render and verify
- Export one file, `cinematic-launch.mp4`, unless more versions are requested.
- Verify: duration equals intro + source + outro, audio is in sync, no source frame is covered, and fps and resolution match.
- Report what was added in a short list, and note any assumptions.

## Quality checklist
- [ ] Source footage complete and unaltered
- [ ] Every number or claim in graphics appears in the video
- [ ] No effect crosses a scene cut
- [ ] Clicks match real UI changes
- [ ] Music ducks under speech; narration level unchanged
- [ ] Output matches source fps and resolution
