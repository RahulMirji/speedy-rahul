# Shared assets and release folders

Both kits use the same local library. Set `S` to the resolved Speedy Rahul skill root and `E` to the editable episode. Use one persistent series root for both channels. Set `SPEEDY_RAHUL_ROOT` to its absolute path when working elsewhere. The installed skill uses the surrounding project when installed in its skills folder. A standalone checkout otherwise uses the working directory.

## Before every video, recut or thumbnail

For reusable props and assemblies, follow [components](components.md). Use the short batch index before opening source. Register a reviewed part with its research, fit, limitations and dependencies so either kit can pin it later. Never import private media into the public bundle.

1. List the required originals. Search `shared/catalog.json` before fetching, generating, installing or copying anything. Search related names and spellings. Look for the approved portrait, current brand marks, light and dark variants, fonts and license files, icons, music, effects, footage, 3D models, textures, motion components and runtime dependencies.
2. Inspect the existing candidate at delivery size. Check brand, date, polarity, transparency, resolution and usage rights. For a usable hit link that version. The catalog records content hashes. Different names can resolve to the same bytes. Relative links in the episode preserve existing media paths. `assets-manifest.json` pins every linked version.
3. On a genuine miss find the asset on the official website, brand kit, repository or licensed source. Check permission and attribution. Save it directly to `shared/assets/<kind>/` through the helper with its source URL and license note. Then link it. Do this once for both kits. Avoid hotlinks and per-episode downloads. Keep private portraits local. Use Rahul’s approved original for his creator card. For named subjects and organisations, follow [people and logos](people-and-logos.md). Preserve identity when composing thumbnails.
4. Use a distinct key for a newer version. Never overwrite a shared original, edit through a link or silently upgrade a past project. Save derivatives as new assets. A failed checksum, broken link or changed destination needs review. Keep raw takes, topic-specific working files, research, narration, editable scenes, shot timing and QA inside the episode.
5. Verify links before proof, rendering and handoff. Use a shared runtime for heavy dependencies. Install a missing compatible version once. For portable source delivery, resolve the selected dependencies into a separate portable archive only when requested. Check redistribution rights and exclude secrets.

```sh
python3 "$S/scripts/shared_assets.py" find meta
python3 "$S/scripts/shared_assets.py" use logos/meta.svg --project "$E" --as media/meta.svg
python3 "$S/scripts/shared_assets.py" use logos/example.svg --url "$OFFICIAL_SVG_URL" --license "$USAGE_NOTE" --project "$E" --as media/example.svg
python3 "$S/scripts/shared_assets.py" add fonts/example.woff2 --source "$LOCAL_FILE" --license "$USAGE_NOTE"
python3 "$S/scripts/shared_assets.py" verify --project "$E"
python3 "$S/scripts/shared_assets.py" audit
```

An exact key with `--url` hits the verified library before any network call. For unsupported types or files larger than 32 MiB, review in temporary storage and import with `--source`. Supply `--url` as provenance when appropriate. Executable code needs review before import. Unknown rights remain unknown. Keep downloaded or private assets, catalog data and release files out of the public skill repository.

## One upload folder per finished cut

- Use `exports/Instagram/<episode or revision>/` for Insta-Kit and `exports/YouTube/<episode or revision>/` for YouTube-Kit. Keep a distinct folder for every full revision, mobile version and alternate sound edit. Keep the editable project outside this tree.
- Prepare `caption.txt` or `description.txt`, timed `captions.srt` and the approved `thumbnail.png` or `thumbnail.jpg` beside the working movie or in its `public/` folder before packaging. Include requested title options, chapters, pinned comment and any promised viewer resources. Review the caption against this version. Keep an actual post caption separate from the spoken subtitles.
- The installed render command runs the [release helper](production.md#save-the-finished-video) after its technical checks. For custom builds, validate the working render first. Run the same helper once with the right kit, episode ID and pillar. The helper stages a self-contained folder, verifies checksums, then publishes it locally. Follow its printed path. A repeated identical package reuses its folder. A different package gets a new version. Never overwrite an existing release.
- Missing subtitles block packaging. When older material lacks artwork or post text, review the extracted frame or `caption-draft.txt` and tell Rahul what needs attention. Prefer approved copy and a designed cover for every new release. A proof, teaser, test render or incomplete build stays in the episode.
- Only retire a working `final.mp4` after confirming an independent, identical export and successful tracking. Keep `export-locations.json` for lookup. The standard render discards its own silent picture track and unchanged generated proof frames after success. Keep the proof sheets, timing index and manually edited images. Keep the original recordings, working sources, timing, script, mix and reusable ingredients. Never treat an unknown file as disposable.
- **Only Rahul deletes completed export folders after upload.** Never infer upload status, prune releases, recreate a removed folder during an audit, or auto-post. Deleting one release must leave every other edition, the library and the editable source intact. Link the verified movie and its folder in the handoff.
