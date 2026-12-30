# Working notes: generalise the facecam template (delete when done)

Goal: any new webcam take gets the HyperProbe edit (webcam views + motion graphics) from data,
not from hand-edited code. HyperProbe must reproduce byte for byte from the template.

## Layout
- engine/      copied flat into every episode, never edited per episode
  lib.js (helpers, cue(), at() time expressions, Typing rule, scene registry)
  compositor.js (views, morphs, per-shot face anchors from SCORE.face, sounds, riser, punch,
                 routing scenes from SCENES, handoff fade, pops/tickers, blur, vignette, cover)
  overlay.js (captions, lockup from EDIT.brand, handle, CALLOUTS, CTA pill from EDIT.cta)
  score.py (build_score generalised: reads edit.json; writes SCORE incl. face anchors + EDIT)
  gen_code.mjs (code/*.ext + code/lines.json -> code.js), render.cjs, audio.py, index.html,
  film.css, package.json, face_center.py (copy of tools/)
- components/  VSCode, Terminal (codex flavour), IPhone, Plate, LinkBand, Drawing, LogoPop, Callout
- examples/hyperprobe/ edit.json, scenes.js, code/charge.ts, code/lines.json
- facecam.py   new | example | score | stills | render | archive | retranscribe

## Exactness rules
- Port JS expressions verbatim (CUE.x + .16 stays cue('x') + .16), same evaluation order.
- DOM creation order of scenes: VS, PHONE, BRAND(+LINK in #top), DIAG, CODEX; pops VS then Codex.
- Typing strokes collected globally, flushed once (seed 7).
- Compare: stills (many timestamps) + sfx.json vs episode code rendered in the same session.

## Status
- [x] engine/lib.js
- [x] components (editor, terminal, phone, plate, link, drawing+Board, pops)
- [ ] examples/hyperprobe
- [ ] compositor + overlay
- [ ] score.py
- [ ] reproduce check
- [ ] facecam.py pipeline + new-take smoke test
- [ ] docs, tests

## Reference
/private/tmp/fcref: episode code, 257 stills in ref1 and ref2. Chrome noise between runs: 26 stills, max diff 5, 0 px over 8.
Accept a template still if it matches ref1 or ref2 or stays within that noise.
