# Direct the entire portrait frame

Build new Insta-Kit shots in [the real look](insta-look.md), with [3D shots](insta-3d.md) for the product opening, loop, physical mechanisms and [real-world scenes](insta-3d.md#physical-scenes). Legacy source cropping below applies to research, older cuts and rendered 3D sequences.

## Design the opening as one event

Pair the first spoken claim with a physical action already underway. Show the premise at frame zero. Give the eye one large silhouette and a short legible phrase. Ask what the image tells someone watching silently and what the voice adds with eyes closed. Let the caption emphasize the important word in sync. A surprising prop works when its action leads directly to the subject, such as a crushed metal head followed by a pile of shredded paper. Do not repeat the same stunt across topics.

For a 3D hook, block a model with actual depth and separate moving parts. Preview the opening, anticipation, contact, deformation, debris, recovery and handoff at low resolution. Check the hand against the outline and the neck against the background. Repose or widen before adding detail. Use bevels, varied roughness, recessed joints, realistic scale cues, rim separation and contact shadows. Use focus to guide the eye. Let light come from a source. Keep a logo readable on its material and let it share the motion. Give the camera acceleration and braking, gravity to debris and a visible consequence to every impact. Show the scene from changing viewpoints when that reveals depth. Reserve glows, shake and flashes for actual events.

Use Blender or an equivalent 3D renderer when physical realism is important. Render deterministic local numbered frames. Cache them in the episode. Test the highest-motion frame at delivery resolution and inspect neighboring frames for flicker, masking and blur. A material or focus change is usually more useful than another cut. A flat picture stretched to look three-dimensional cannot carry a camera orbit. Keep fictional imagery distinct from original experiment footage.

## Convert landscape material into a portrait story

1. Probe the actual source dimensions, rotation, duration, frame rate, audio and variable timestamps. Study a contact sheet. Log source frame or time, event, subject bounds, target voice cue and credit. A supplied clip may be an edited demonstration. Preserve its attribution and the difference between original observations, commentary and animation.
2. For a single subject fill 1080 × 1920 with an aspect-preserving crop. A 1920 × 1080 source initially shows 607.5 × 1080 source pixels. Choose a center from the hand, moving object or text, then track it with a few eased keyframes. Reset at source cuts. Preserve lead room and allow reading time. Extra zoom trades resolution for attention. Check the phone-size result.
3. If two important regions cannot fit, switch to two independent tracked crops stacked vertically. Position the handwritten and printed address, intact and torn page, or cause and result so the eye can compare them without searching. Keep the key evidence around y=410–1650 when practical. The entire composition remains 9:16. Avoid an untouched 16:9 strip, blurred duplicate filler, stretched content, repeated rows or a blank lower third.
4. In a macro shot preserve the actual marks, damage, spacing and units. Rotate a loose fragment when needed to read it. Never rotate the phone or reconstruct missing text and present it as original evidence. If the source is too soft, use a separate readable annotation and retain the source underneath. Carry the creator credit into the new frame when reframing removes the original.
5. Keep the bold handle upper right. Use the [caption and vignette settings](#captions-and-vignette) for every scene. Check long words, descenders, punctuation, the brightest frame and the darkest frame at phone size.
6. During the mid-story invitation, use the shared creator-cards.js Instagram profile.
   - **Card:** hide the duplicate handle and keep the episode tag. Use the real portrait.
   - **Press:** press blue Follow and show grey ✓ Following three frames later. Omit any goal footer. Count 15K to the 100K goal in 1.5 seconds, then remove the card.
   - **Placement:** centre the card at y = 960 (`creatorCenterY: 960`). Blur the frame behind it by 16 px with a 20% dim and add a mouse click on the press, as [the real look](insta-look.md#people-and-the-invitation) describes.
   - **Exit:** restore the corner branding.
7. Plan a continuous action across the replay. For 3D, animate one shot through the cut and place consecutive portions at the end and start. Match the camera path, lens, light, subject pose, direction and speed. Preserve branding and caption placement. Frame zero should be the next instant after the last frame. Avoid a duplicate endpoint, static tail or fade. Test the encoded join muted and with sound.

## Captions and vignette

Use the [three reference frames from episode 52, *The Queen of Clubs*](../assets/queen-of-clubs-look.jpg). They show the stage, original footage and reveal in that order. The starter includes the same Plus Jakarta Sans font files and [vignette helper](../assets/starter/vignette.js). Measurements are for 1080 × 1920. Scale all distances together for other sizes.

### Top captions

- Center one or two lines at x=540, y=269. Use **Plus Jakarta Sans** (local family alias `Jakarta`), 72 px normally or 82 px with `hero: true` on short hooks, count beats or reveals. Use 1.33 line spacing and −0.032 em tracking. Keep both weights the same size within a beat. Wrap at a natural break before reducing size.
- Supporting words use Medium 500 in `#a7a9b2`. The spoken focus uses ExtraBold 800 in `#ffffff`. The upper-right handle uses 35 px ExtraBold 800. On a Let’s Design Reel the upper-left episode tag, such as `EP-01 TikTok`, mirrors it at x=79 from the first frame to the last. Other Reels leave that corner empty. See the Insta-Kit series defaults. In a Let’s Design Reel the [progress bar](insta-look.md#progress-bar-under-the-caption) sits under the caption, with node centres at y=404.
- Include punctuation inside the selection. Use square corners, a 3 px blue outline (`#308aff`, 3.3 px on Canvas), a faint `#348bff2b` fill and 0.16 em horizontal inset. Put 24 px blue handles (`#318bff`) with 3 px white rims at the top left and bottom right only. Never underline. See [one- and two-line examples](../assets/top-captions.png).
- Reserve final word positions before the first frame of each beat. Show the first word immediately. Other words rise 6 px and fade in over 102 ms starting 52 ms before their native speech cue. Expand one selection with a multiword focus. Keep surprises hidden until spoken.

### Data and lower thirds

See [the QR reel examples](../assets/qr-typography.jpg) for a moving count, a shared scanner result, a single erased square and the inline follow cue.

- In Insta-Kit, add no small text at all. Rahul ruled out evidence labels, credits, disclaimers, footnotes, sublines and notes after EP-02. Free text is 40 px or more, and text the viewer must read inside an object is 28 px or more. See [no small text](insta-look.md#no-small-text).
- Use plain type on the picture for every editorial annotation, including the final answer. Never use a pill, backing box, badge, rounded panel, floating button, inset strip, decorative divider, underline, checkmark or glow. Preserve authentic app controls, the approved creator profile interaction and the top caption treatment. In Insta-Kit, the system objects in [the real look](insta-look.md#front-on-technical-drawing) are part of the scene, not annotations. These are data panels, name plates, wire tokens, the Chrome source window and the progress bar.
- Give each fact a clear owner. Place counts beside the object or below it in quiet space. Keep the action and any scannable evidence clear. Omit repeated information. Use the existing full-width edge fade for contrast. Move the text or recompose a busy shot before adding more shading.
- At 1080 × 1920, start with Plus Jakarta Sans Medium 500 or Semibold 600 at 44–56 px for context and ExtraBold 800 at 60–80 px for the result. Adjust for the actual picture. Align a number and unit on one baseline, reserve room for the largest value and hold the unit still. Use mono type for real code. Reserve color for a meaningful change and express the result in words.
- For example, set **163** squares erased on one line. For matching scanner results, set “OpenCV and ZXing” in lighter type above **Decoded**. If the readers disagree, name each result. Avoid a second row of icons or a dashboard. Check the busiest moving frame and the transition at phone size.

### Soft edge shading

Place the vignette over the finished picture and under sharp text, the handle, annotations and the Follow interaction. The starter applies it automatically, including on shots with a custom caption. Set `vignette` on the object returned by `shot(s)` to choose a preset. Keep the same profile across a seamless loop. Use these strengths from the magician reel.

| Preset | Top opacity | Bottom opacity | Use |
| --- | ---: | ---: | --- |
| `footage` (default) | 0.23 | 0.87 | Bright live footage |
| `reveal` | 0.35 | 0.78 | Close-up evidence and counts |
| `stage` | 0.77 | 0.57 | 3D stadium and cinematic hooks |
| `table` | 0.67 | 0.84 | 3D tabletop action |
| `prediction` | 0.88 | 0.87 | 3D result close-up |
| `waveform` | 0.57 | 0.79 | Listening break |
| `callback` | 0.75 | 0.70 | Stacked comparison |
| `ui` | 0.16 | 0.50 | Code, screens and controls near the edges |

For custom Canvas or WebGL compositing, load `vignette.js` as a classic script. Draw the full scene into the 2D output canvas, call `rahulVignette.paint(ctx, 'stage')` once, then draw the labels, brand, captions and invitation. Both renderers accept a custom `[top, bottom]` pair from 0 to 1. For an HTML stage with a Canvas scene, set `vignette: false` only when the shared Canvas pass has already painted that frame. Use unshaded scene inputs so the finish remains verifiable.

For other renderers use these two vertical gradients in order.

1. Start with navy `#030916` at the preset top opacity. At 15% of frame height use 81% of that opacity. Fade to transparent at 31.5%, stay clear to 75%, then fade to the bottom opacity at 100%.
2. Add the caption gradient over the top 535 px only. Use `#090d19ce` at y=0, `#0c101bbb` at y=267.5 and `#090c1900` at y=535.

Keep the center sharp. Use the gradients alone for the soft edges. Keep optical depth of field specific to the 3D shot. Insta-Kit uses no bloom. Avoid global blur, except the timed blur behind an open source page (12 px) and behind the Follow card (16 px). Avoid vintage color filters, black bars and duplicate shading.

### Vignette checks

Every Reel frame needs one visible top and bottom vignette, including light backgrounds, UI close-ups, transitions, the Follow shot and the loop. Choose strength by scene. Never skip either edge based on brightness, palette or text color. Keep captions and the handle light above the navy wash. Inspect the brightest and darkest encoded shots and both sides of each palette change. A failed vignette check blocks release.

- Paint the finished scene first, then both soft fades, then the sharp labels, handle, captions and Follow card. Use the shared `table` preset for bright 3D demonstrations, `stage` for dark 3D and `ui` on the Insta-Kit cream stage. Keep the first and last frames consistent. Use a named preset or a custom pair at least as strong as `ui` on both edges.
- The standard portrait renderer installs `scripts/vignette-guard.cjs`. For custom Puppeteer renders, run `await page.evaluate(require(path.join(skillRoot, 'scripts/vignette-guard.cjs')))` once per page after the helper and `window.seekFrame` load, before the first proof or render capture. Here `skillRoot` is the absolute Speedy Rahul directory. Render via the wrapped `window.seekFrame(frame)`. The guard counts shared passes and rejects missing or duplicate gradients even on dark frames.
- The Instagram archive checks every encoded frame with `scripts/check_vignette.py`. Review the inclusive ranges in `evidence/final-vignette.json`. This measures edge brightness and can catch an overlay hidden by later compositing. Dark pixels alone cannot prove the pass ran. Always inspect the soft falloff at phone size as well. For a different rendering engine, verify both fades in its compositor and run the same encoded check.
- Repair the compositor and render again if a check fails. Avoid adding a second wash over completed captions or a previously shaded scene.

## Starter crop example

Decode edited clips into an episode-local frame cache. This example normalizes time to 30 fps. Keep the source timeline when logging original evidence. For long clips, decode only the needed time ranges and adjust offsets.

```sh
mkdir -p "$E/media/reel"
ffmpeg -v error -i "$E/media/source.mp4" -map 0:v:0 -vf fps=30 -q:v 2 -start_number 0 "$E/media/reel/%05d.jpg"
```

In the HTML starter, the portrait helper clamps a crop to source bounds and returns the projection for your marker. The following shot assumes a 1920 × 1080 source with at least 91 decoded frames. Replace sample coordinates and timings using the evidence.

```js
function shot(s) {
  const u = Math.min(1, s.elapsed / 3)
  const f = Math.max(0, Math.round(u * 90))
  const path = 'media/reel/' + String(f).padStart(5, '0') + '.jpg'
  const cx = lerp(730, 1150, ease(u))
  const view = portrait(path, {cx, cy: 540, sw: 600})
  const [x, y] = view.point(cx, 535)
  const mark = box(x-55, y-45, 110, '', 'height:90px;border:6px solid #c3ff76;border-radius:16px')
  return {ink:true, vignette:'footage', html:view.html + mark}
}
```

For stacked comparisons use separate calls, such as `portrait(a,{y:0,h:964,cx:610,cy:712,sw:1180})` and `portrait(b,{y:964,h:956,cx:1040,cy:605,sw:832})`. Each point projection accounts for crop origin and scale. Recalculate highlights every frame. Put touch effects in a masked device layer when using a phone. For native Canvas or Blender pipelines use the same source-to-screen calculation.

## Inspect the actual edit

Inspect adjacent frames around rapid moves, first evidence, maximum zoom, pause frame, two-view comparison, reveal, contact and CTA. Read captions at phone width. Check the source side by side. Run scripts/portrait.py on the encoded MP4. The report lists inclusive frame ranges for possible black bars, uniform margins, isolated flashes and very low motion. Inspect flagged frames. A frozen page can be the point of “Pause here”. A textured background can conceal a poor crop from numerical checks. Always make the final visual judgment yourself.
