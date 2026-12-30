# Facecam · worked source

For new edits follow the [split screen default](../../references/facecam.md#split-screen-default). Keep Rahul naturally centred below the demo with a fixed crop per shot and use iOS for every phone. The three-view timeline and comment pill here reproduce the older HyperProbe edit.

This folder is the HyperProbe facecam edit, kept as the template for [facecam Reels](../../references/facecam.md). Rahul approved the style on `exports/Instagram/hyperprobe-claude - v2`. This source renders the revision that centres every shot on his measured face, `exports/Instagram/hyperprobe-claude`. Rahul’s take, the frames and the voice files are not included. Copy these files into a fresh episode, link the shared assets and replace the HyperProbe scenes.

Two checks back the template:

- **Score:** `build_score.py` rebuilds `score.json`, `captions.srt` and `voice/words.json` byte for byte from the episode’s recording.
- **Picture and sound:** the template writes the same 182 sound cues as the episode build, and its test stills match the episode’s renders.

## Files

| File | Keep or replace | Role |
| --- | --- | --- |
| `film.js` | Keep the core, replace the scenes | The compositor. The core is the 0.62 s morph, one measured face anchor per shot (`FACE_X`), GEOM for the three views, the closing punch-in, the transition sounds, the 1 s riser, the reveal blur, one vignette per frame and the overlay call. The HyperProbe part is the scene routing, logo pops, the VS Code sounds and money sounds. Comments mark both. |
| `overlay.js` | Keep, edit the brand | The Queen of Clubs top captions, the handle, the product lockup and the comment CTA pill. Replace `total()`, the ₹ moment. |
| `lib.js` | Keep | Easing, including `morphEase`, plus `typed()`, the cue table, the SFX list, Codicon and Seti tables, the macOS pointer and `HP_PATHS`. `HP_PATHS` holds the HyperProbe mark, so replace it with the new product’s official mark. |
| `build_score.py` | Replace the tables | It reads whisper DTW words, snaps them to speech onsets and writes `score.json`, `score.js`, `captions.srt` and `voice/words.json`. Replace `fix`, `modes`, `B` and the cue names. |
| `audio.py` | Keep | The voice cleanup chain and cue-linked effects, mixed to −16 LUFS. It writes `voice/narration.wav`, `sfx.wav` and `mix.wav`. |
| `cover.cjs` | Keep | The shared renderer selects the episode’s webcam frame or the verified portrait for [Headroom covers](../../references/mechanism-shots.md#portrait-cover) and the optional [three-line layout](../../references/facecam-cover.md). |
| `render.cjs` | Keep | The frame-exact Chrome renderer, with `still`, `sfx`, `render`, `poses` and `cover` modes. |
| `webcam.cjs` | Keep | The pose picker and selected-frame Vision masks. Run from the installed skill so the tools and portrait resolve. |
| `index.html`, `film.css` | Keep, extend | The layer order: stage, scenes, logo pops, face, vignette, overlay canvas, then the top band. Also the fonts, the cream stage, window chrome and the VS Code and terminal styles. |
| `codex.js` | Scene; keep the typing | Codex CLI 0.180.0 in a macOS terminal. `stroke()` and `flushStrokes()` implement the one-keystroke-per-character rule. |
| `vscode.js` | Scene | VS Code Dark Modern with the HyperProbe extension: logs, redeploy with the ✕ stamp, the snapshot menu and form, and the hits. |
| `phone.js` | Scene | The iPhone 18 Pro Max checkout and two bank SMS debits. |
| `brand.js` | Scene; reuse the layout | The cream product plate (app tile, wordmark, “Backed by” and the YC logo) and the HyperProbe ⇄ Codex link band. |
| `diagram.js` | Scene | The front-on timeout and retry diagram in the real look. |
| `gen_code.mjs`, `package.json` | Replace the snippets | Shiki with VS Code’s grammars writes `code.js`. |
| `assets.tsv` | Keep, extend | Shared library keys. `core` is what the kept code needs. `hyperprobe` is what the worked scenes add. |
| `tools/probe_take.py` | Tool | Decides whether a supplied video is a facecam take. |
| `tools/matte.swift` | Tool | Apple Vision person mattes, built once into `~/.cache/speedy-rahul/matte`. They supply the head top. |
| `tools/faces.swift` | Tool | Apple Vision face landmarks for each frame, built once into `~/.cache/speedy-rahul/faces`. |
| `tools/face_center.py` | Tool | Turns the landmarks into one face anchor per shot (`FACE_X`, `PUNCH_X`) and the mattes into FOCUS.fy and the S py. |

## Start a new facecam episode

You need FFmpeg, Node with the skill’s `puppeteer-core`, Chrome, `whisper-cli` with `ggml-small.en.bin`, `swiftc`, and Python 3.9+ with NumPy and Pillow.

```sh
S="$HOME/.codex/skills/speedy-rahul"     # the skill root, holding SKILL.md
TAKE="/path/to/Rahul's take.mp4"
E="$PWD/videos/<subject>-claude"
```

1. Probe the take and confirm with Rahul that it is his.

   ```sh
   python3 "$S/assets/facecam/tools/probe_take.py" "$TAKE"
   ```

2. Create the episode, copy the template and link the take. Keep the original file where it is.

   ```sh
   mkdir -p "$E/media/face" "$E/voice" && cd "$E"
   cp "$S"/assets/facecam/{index.html,film.css,lib.js,film.js,overlay.js,codex.js,vscode.js,phone.js,brand.js,diagram.js,render.cjs,cover.cjs,audio.py,build_score.py,gen_code.mjs,package.json} .
   ln -s "$TAKE" media/facecam.mp4
   ```

   Rename the package in `package.json` and the page title in `index.html`.

3. Extract frames at 30 fps from 00000 and the two audio files. Both streams must start at 0. Check with `ffprobe -show_entries stream=codec_type,start_time`.

   ```sh
   ffmpeg -nostdin -i media/facecam.mp4 -map 0:v:0 -vf fps=30 -start_number 0 -q:v 2 media/face/%05d.jpg < /dev/null
   ffmpeg -nostdin -i media/facecam.mp4 -map 0:a:0 -c:a pcm_s24le voice/take48k.wav < /dev/null
   ffmpeg -nostdin -i media/facecam.mp4 -map 0:a:0 -ac 1 -ar 16000 -c:a pcm_s16le voice/take16k.wav < /dev/null
   ```

   For a landscape take, add `crop=ih*9/16:ih:X:0,scale=1080:1920:flags=lanczos` after `fps=30`, with X centred on his face.

4. Transcribe with DTW word times. DTW needs `-nfa`. Put product names in the prompt.

   ```sh
   whisper-cli -m ~/.cache/hyperframes/whisper/models/ggml-small.en.bin -f voice/take16k.wav \
     -ojf -of voice/whisper-dtw -dtw small.en -nfa -bs 5 -np --prompt "Product, tool and people names"
   ```

   If one stretch comes out mumbled, cut it from `take16k.wav` with `-ss`. Transcribe it the same way to `voice/tailclip.json` and set `TAIL_AT` in `build_score.py` to where the clip starts. HyperProbe needed this for the last 4.5 s.

5. Mark the script with the view legend. In `build_score.py`, write these tables:
   - `modes`: cut points inside his pauses
   - `B`: caption beats with his exact words and a focus phrase each
   - `fix`: display spellings
   - the cue names the scenes hang on

   Then run it and read the printed beats against the recording.

   ```sh
   python3 build_score.py
   ```

6. Measure his face in every shot. He moves between shots, so each shot gets its own anchor. Pass `--punch` with the time of a closing punch-in, if there is one.

   ```sh
   T="$HOME/.cache/speedy-rahul"; mkdir -p "$T"
   [ -x "$T/faces" ] || swiftc -O "$S/assets/facecam/tools/faces.swift" -o "$T/faces"
   [ -x "$T/matte" ] || swiftc -O "$S/assets/facecam/tools/matte.swift" -o "$T/matte"
   N=$(find media/face -name '*.jpg' | wc -l | tr -d ' ')
   "$T/faces" media/face 0 $((N - 1)) 2 > faces.jsonl
   "$T/matte" media/face mattes 0 $((N - 1)) 10
   python3 "$S/assets/facecam/tools/face_center.py" . --punch 84.96
   ```

   Paste the printed `FACE_X`, `PUNCH_X` and `FOCUS` into `film.js`, and the S py into GEOM.S. Keep GEOM.C.

7. Link the shared assets. The loop below links the `core` set. Link your scenes’ logos and sounds with `shared_assets.py use` as well. To reproduce HyperProbe exactly, remove `[ "$group" = core ] &&` so the loop links both sets.

   ```sh
   grep -v '^#' "$S/assets/facecam/assets.tsv" | while IFS=$'\t' read -r group rel key; do
     [ "$group" = core ] && python3 "$S/scripts/shared_assets.py" use "$key" --project "$E" --as "$rel"
   done
   python3 "$S/scripts/shared_assets.py" verify --project "$E"
   ```

8. Replace the scenes with the new take’s demo:
   - **Scene modules:** delete the HyperProbe modules you don’t need, their `<script>` tags and their names in `draw()`. Then route each `modes` scene name in the scene block of `film.js`.
   - **Code:** write the snippets in `gen_code.mjs`, then run `npm install && node gen_code.mjs`.
   - **Brand:** put the new product’s mark in `HP_PATHS` and its name in `lockup()`. Set the comment word in `debugBar()`.
   - **Fonts:** the font list at the end of `film.js` and the `@font-face` rules must match the linked fonts. A missing file fails the render.

9. Check stills at every view change and peak moment at phone size. They are written to `tests/<seconds>.jpg`.

   ```sh
   export SPEEDY_RAHUL_SKILL="$S"
   node render.cjs "$E" still 1 3.2 8 30 63.3 88
   ```

10. Render, mix and mux. For a cover alone, follow the [portrait cover guide](../../references/mechanism-shots.md#portrait-cover) directly.

    ```sh
    node render.cjs "$E" sfx          # sfx.json from every scene's cues
    node render.cjs "$E" render 3     # picture.mp4 from three browsers
    python3 audio.py                  # voice cleanup, effects, −16 LUFS
    ffmpeg -nostdin -y -i picture.mp4 -i mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -ar 48000 \
      -movflags +faststart -shortest final.mp4 < /dev/null
    ```

    **Cover.** Choose a fresh pose with `node "$S/assets/facecam/render.cjs" "$E" poses`. Use it in the [Headroom template](../../references/mechanism-shots.md#portrait-cover) with the installed renderer. Check the real chair outline against the original, including both sides and the hoodie junction. Review the master and both crops.

11. Check the encode:

    ```sh
    python3 "$S/scripts/check_vignette.py" final.mp4
    python3 "$S/scripts/portrait.py" final.mp4
    python3 "$S/scripts/loop_preview.py" final.mp4
    ```

    Measure his face in the encode too. Every full-width shot should land within a few pixels of centre. The HyperProbe revision measured a median 0.6 px, against 23 px right for v2.

    ```sh
    python3 "$S/assets/facecam/tools/face_center.py" . --check final.mp4
    ```

    Then listen to the whole mix and watch it muted at phone size. Step through each terminal scene at full size. Chrome’s GPU raster sometimes draws one glyph as a small grey block in a single capture. That happened in 2 of about 200 test stills. Render the still or the movie again if a frame shows one.

12. Release it as an extra. Write `caption.txt`, naming any example data, and `sources.md`. In `plan.json`, set `series` to `{"id": "<slug>", "pillar": "extra", "tag": null}`. Then archive:

    ```sh
    python3 "$S/scripts/archive_video.py" "$E/final.mp4" --no-frame-cover --episode-id <slug> --pillar extra --title "<Product> · <hook>"
    ```

    The archive packages the movie, `captions.srt` and `caption.txt` under `exports/Instagram/`. It includes `cover.jpg` as `thumbnail.jpg` when provided. The flag prevents extraction of a fallback frame when the cover is absent. Every changed cut gets a new folder.

## Fixed errors to avoid

- **“expected one top and bottom vignette, found 2”:** set `window.ready` only after the first `seekFrame` has drawn. `film.js` does this.
- **`KeyError` from `build_score.py`:** a cue token must be a bare spoken word, without quotes.
- **A stalled background FFmpeg:** use `-nostdin` and `< /dev/null`.
- **`-vsync` errors on FFmpeg 9:** use `-fps_mode passthrough`.
