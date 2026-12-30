# One request through delivery

This page describes Insta-Kit. Build every new shot in [the real look](insta-look.md), with [3D shots](insta-3d.md) for the product opening, loop, physical mechanisms and [real-world scenes](insta-3d.md#physical-scenes). Before rendering, audit the source, including custom renders, for generic substitutes such as invented UI, cartoon art or a glowing box standing in for hardware. Verify [real portraits, original marks and human actions](people-and-logos.md) at storyboard and final review. For a regular YouTube upload use [the landscape workflow](../kits/youtube-kit/references/production.md). Shared dependencies, licensed assets and TTS setup apply to both.

For a requested full Reel, carry the selected topic or approved script through picture and sound. Keep topic-only, study, caption and script-only requests at the requested scope. For a script review, write directly in chat unless Rahul asks for files. Use the production scaffold for a build. The renderer cannot research or direct the film for you.

## Start an episode

Check the [series ledger](series.md) first. Choose one primary pillar and preserve a stable episode ID on recuts. For topic-to-video builds, run init below, then start from the [EP-01 worked source](../assets/example/ep01-tiktok/README.md). For Rahul’s own footage, skip init and start from [the facecam worked source](../assets/facecam/README.md). Use [the 3D recipe](studio.md) only when a physical object that needs depth is the subject. It prepares the same episode and plan as init. Run only one initializer. For a custom scene use the freeform path below.

Locate this skill by its SKILL.md. Its scripts resolve their real location through symlinks. In Rahul’s project prefer a fresh numbered folder under videos/. Keep earlier releases intact. Set S to the skill root and E to the new absolute episode path. The examples below use shell variables.

```sh
S="$HOME/.codex/skills/speedy-rahul"
E="$PWD/videos/NN.episode-name"
python3 "$S/scripts/produce.py" init "$E" --app "Topic or product"
```

Use Python 3.9+ with NumPy, a current Node runtime, local Chromium or Chrome, puppeteer-core, FFmpeg with libx264 and FFprobe. The renderer looks for workspace or episode packages and an existing local npm tool cache. If needed set PUPPETEER_CORE to the installed module directory and CHROME_BIN to the browser executable. Install missing local dependencies within the episode when appropriate. For local voice shaping use praat-parselmouth in the active Python environment or the isolated cache under ~/.cache/speedy-rahul/ followed by the current Python cache tag. Check availability on a new host. Install Pillow to sample reference footage with study.py. Blender is useful when the shot needs real camera depth, deformation or physical contact. Rendering uses local files. Keep web research separate from scene execution.

1. Verify the evidence using [research.md](research.md). Apply [story.md](story.md) and review the closest [episode](episodes.md). Save sources.md and the approved media. Use [direction.md](direction.md) for working screens and [portrait.md](portrait.md) for camera, 3D or source footage.
2. Read the copied AGENTS.md. Fill plan.json, including a performance object per thought from [voice.md](voice.md). Design the shots from the ending evidence back to the opening. Consult [the worked plan](../assets/example/plan.json) for cue syntax. Run the script step for a natural read-through. Review accuracy, narrative, pronunciations and numbers before synthesis. For script-only requests stop here.
3. Run voice. Complete draw.js with the actual timings. Use the decoded native words for action cues and the claim notes to decide what objects to draw. Each paragraph is synthesized continuously, preserving prosody across caption changes. If an episode needs different paragraph breaks, maintain natural phrasing before splitting.

```sh
python3 "$S/scripts/produce.py" script "$E"
python3 "$S/scripts/produce.py" voice "$E"
python3 "$S/scripts/produce.py" proof "$E"
python3 "$S/scripts/produce.py" render "$E" --jobs 2
```

These are checkpoints in the agent's work. Inspect proof/sheet-*.jpg and the relevant full-resolution frames **before** rendering. Fix missing states, occlusion and timing in draw.js or plan.json. Run proof again before release. Keep episode edits in the new folder. Re-run voice when spoken text changes. Preserve a previously approved final by using a fresh versioned folder for revisions.

## Voice and sound

- A facecam take never runs the voice step. Rahul’s recording is the narration. Follow [facecam Reels](facecam.md) for its cleanup chain and mix.
- Follow [Cartesia-only voice direction](voice.md) for every generated line, including previews. The shared helper requires Rahul’s private `assets/series-voice.json` profile. Supply `CARTESIA_API_KEY` or `VOICE_API` through the environment or trusted series `.env`. Keep all private settings out of logs, source control and exports.
- Use Sonic 3.6 at 1.20× during synthesis with a directed emotion for each thought. Never override the speaker or speed up recorded speech. If recording is blocked, report it and leave narration pending. Review the manifest, segments, native marks and audible mix before animating. Use `align` for an approved source take. Never run `voice` over that take.
- Reruns reuse exact matching paragraph takes. Check provider errors and cached takes before retrying. Do not loop on billing or authentication failures. For a supplied take, place its final WAV at voice/narration.wav and the matching word list at voice/words.json. Each entry needs word, start and end in absolute seconds. Use the align step in place of voice. Recalculate times if editing the WAV.
- Compile narration, captions, animations and SFX against one clock. The compiler checks ordered phrase coverage and produces captions.srt, score.json and score.js. Check repeated words, app pronunciations, numerals, names and contractions manually. Verify both the sample rate and the audible result.
- Plan the opening sound with the first visible action. Let its rhythm build anticipation, then give contact and release distinct sounds. For example, the ATM rollers count individual notes, the motor brakes as the bundle emerges and the paper snaps when the hand pulls it away. Keep the first words clear on a phone speaker. When an action crosses the replay, continue its sound at the same speed and phase.
- Design foley that tells the story. Use a dry tap on contact, a short restrained transfer, an error with a different contour, a row lock or match, a result chime, and physical detail specific to the app. A metro ticket, chat bubble and file upload need different sounds. Use custom local recordings or cleared effects for distinctive events. The included generator is deterministic. Keep breaths and quiet moments. Avoid a whoosh on every caption. Keep the voice and short action sounds clear. Skip background music and continuous ambience unless Rahul requests them. No copied reference audio.
- The bundled renderer generates sfx.wav and mix.wav, measures narration, levels the mix, renders picture.mp4 and muxes final.mp4. It verifies dimensions, codecs, duration, frame count, decodability and encoded loudness. Aim near −16 LUFS with true peak below −1 dBTP. If the mix buries speech, reduce specific effects. Do not normalize a bad balance louder. Listen to the final encode through available playback or audio review tools.

## Release checks

Apply [the physical proof checks](physical-direction.md#proof-before-reuse-and-release) to all new and changed 3D assets. Confirm the [component inventory](components.md), pinned versions and proof strip. Review where each changed value remains readable. Fix any failed check before release.

For an animated assembly or mechanism, review the [moving proof and source frames](mechanism-shots.md#review-the-moving-shot) before making the master. Compare the packaged thumbnail with the selected artwork at grid size. For a cover-only revision, deliver the separate artwork and previews and preserve the released folder.

- Follow the [vignette checks](portrait.md#vignette-checks) on all portrait cuts. Confirm one pass per frame during rendering and verify both edges in the encoded MP4. The archive command performs the encoded check before creating an Instagram release.
- Run the [layout check](insta-look.md#layout-check-nothing-overlaps) before the full render, with `node render.cjs "$PWD" layout 3` in the EP-01 template. An overlap or free text under 40 px blocks release. Check the opening labels against the 3D stack by eye.
- Measure the encoded cut against the reference as described in [review against the reference](insta-look.md#review-against-the-reference). Compare its colourfulness, strongly coloured share and still half-seconds with the EP-01 values. Find and fix any shot whose colour is well above the approved cut and is not real UI, a real photo or a state accent.

- Check the [cut and reading hold](direction.md#cut-on-action-and-hold-the-result) on the encoded film. Compare the frames either side of each fast handoff, then play at normal speed muted. If the eye has to search, align the subject or widen the shot. If the result disappears too soon, reclaim frames from the approach. Listen again in mono for contact, the spoken cue and clear numbers.
- Inspect every added label, changing counter, status, legend, invitation and reveal at phone size through its entrance, hold and exit. Reject pills, boxed data, badges, separators and floating UI bars around editorial text. Restore the same information as [unboxed type](portrait.md#data-and-lower-thirds) before release. The system objects in [the real look](insta-look.md) are part of the scene: data panels, name plates, wire tokens, the Chrome source window and the progress bar. Check alignment, contrast, readability and a clear view of the evidence. Preserve the approved spoken-word outline, actual product UI and shared creator cards.

- Compare a bright 3D shot and a dark 3D or UI shot with the [caption and vignette reference](portrait.md#captions-and-vignette). Check Plus Jakarta Sans 500 and 800, the 72 px and 82 px sizes, both handles, unshaded foreground labels and a clear center. Look for a doubled gradient on pre-rendered clips and keep the edge shading continuous at the loop.
- Check the spoken follow beat against the actual midpoint. Verify the compact sheet centred at y = 960, the 16 px blur behind it, the real photo, blue Follow through contact with the mouse click, grey ✓ Following at frame +3 and clean exit. Reject goal footers and placeholder avatars. Keep the mechanism visible and leave the ending clear. The HTML starter shows the interaction for a beat marked `"follow":true` with `hit` on the spoken word. Other renderers should use the same cue.
- Review the last three seconds directly into the first three, twice. The standard renderer creates `proof/loop.mp4` from the finished encode. For a custom renderer run `python3 "$S/scripts/loop_preview.py" "$E/final.mp4"`. Listen for a natural sentence, no forced pause, repeated syllable, doubled sound or level jump. Check adjacent motion, light, framing, captions and branding with sound off. Correct any giveaway and recheck. A preview file by itself does not verify the join.
- Inspect the opening, last frame, each contact and its adjacent frames, each transition midpoint, fastest transfer, peak focus, failure, recovery, recap and CTA. proof/index.json maps sheet positions to original frames. Open individual JPEGs at full size and check a phone-sized contact sheet. Inspect the encoded film as well. Watch for flash frames between samples. Add episode-specific invariants for counts, winning request, money, time order and duplicate outcomes.
- The renderer checks marked geometry every frame. A clean report cannot detect a wrong concept, two overlapping siblings, a semantically empty frame or a poor likeness. Compare originals and reconstructed UI side by side. Inspect every phone corner, status bar, centered button label and the profile CTA. Check that the scene never claims success ahead of the system. Play the lesson silently, then with sound.
- Rerender if an action is hard to trace or if a claim cannot be supported. Read qc.json and portrait.json and review captions.srt. The portrait scan runs on every render through produce.py. For a custom Blender, Canvas or alternate pipeline, run `python3 "$S/scripts/portrait.py" "$E/final.mp4"` yourself. Investigate highlighted frames before release. The report flags possible bars, flashes and holds for human inspection. Verify the delivered path and check the actual file after copying. Deliver final.mp4, script.md, captions.srt, sources.md and the editable folder. State any material limitations such as a modeled subsystem or missing playback verification. No publication by default.

## Save the finished video

Use the [shared library and release workflow](shared-library.md). Before rendering, prepare the thumbnail and post copy. The installed render command verifies each release and packages the movie with its captions and artwork under `exports/Instagram/` or `exports/YouTube/`. Each completed edit gets a separate folder. Only Rahul removes a release after upload. Preserve editable sources. Rehearsals and previews stay outside exports.

For a custom renderer, a standalone episode script, a direct FFmpeg edit or an older project, run the installed helper after validating the finished file. Use the final master path even if you also made an export with a different name.

```sh
S="$HOME/.codex/skills/speedy-rahul"
python3 "$S/scripts/archive_video.py" "$E/final.mp4"
```

The helper uses SPEEDY_RAHUL_ROOT, then this repository when shared/ or videos/ sits beside SKILL.md, then the original series project when installed there, or the working directory on a portable checkout. A master also updates private series history. Use the printed release path after packaging. Keep series.id and series.pillar in plan.json or add `--episode-id 18 --pillar dev` with the correct values for a custom release. Confirm `python3 "$S/scripts/series.py" status` after archiving. A generic `final.mp4` takes its name from the episode folder. Nested cuts keep their variant names. The helper verifies the copy using SHA-256, reuses an identical copy and gives changed versions a new suffix. Confirm the printed file exists and link it as the finished video. Correct copy errors before delivery.

When you also deliver a full mobile encode or a separate sound edit, use the same command with `--section mobile` or `--section sfx` and the corresponding file path. Keep proof clips, hooks, replay checks, rehearsal excerpts, picture-only tracks and project files outside the library.

## Local releases and revisions

For a complete release, retain the numbered editable episode, source notes, raw takes, dry voice, effects, mix, timing and original supplied media. Keep the finished upload materials together in the verified folder. Keep proof sheets and opening previews inside the episode. Ensure any requested editable archive includes its renderer, source assets and reproduction steps. Test the archive and exclude secrets, unrelated media and redundant scratch files. Keep the work local.

If a shot needs a separate renderer, keep the same timing contract. The latest Astra episode illustrates pre-rendered Blender assets and frame-indexed Canvas compositing. The starter supports HTML and exact-frame imagery. Do not claim the HTML helper makes a 3D scene on its own. Treat supplied media as local inputs. Verify any cut, crop and final handoff on the exported encode.

## Local rehearsal

For a known test, run `python3 "$S/scripts/produce.py" example "$E"` on an unused folder instead of init. Then run proof and render. This uses the local Blinkit v2 project’s authorized, previously recorded 50.05–63.79 s excerpt, original assets, and fresh animations and foley. It makes no provider call. It is a test of the renderer, word alignment, sound and export. Do not use it as a substitute for a new, researched episode. The rehearsal reads that excerpt from the prior local project or, in a standalone checkout, from the private copy in assets/example/rehearsal.
