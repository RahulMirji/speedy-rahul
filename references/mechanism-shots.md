# Directing a physical build in Insta-Kit

Use this for animated assemblies, teardowns and internal mechanisms. The physical set can fill the Reel. Keep [UI and diagrams](insta-look.md#camera) stable. Preserve the existing facecam, numbered series and YouTube workflows. Apply only the requested scope to a revision.

## Plan from the contact frame

Open on the object already doing something consequential. Give a count or a concrete challenge the viewer can verify. Pay it off with the assembled result, a working test and a useful recap. Show a likely mistake before the difficult step. Use the [story guide](story.md) for pacing and a visual callback into the opening.

Start with the hardest interaction, typically a few seconds containing a change of scale, a moving subject and an obscured joint. Test this span before building out the rest. When Rahul supplies a reference, watch the move at normal speed and step through its start, fastest travel, approach, contact and end. Record which edges separate, how much of the frame the part fills and which landmark connects the views. A still cannot show the timing of a pullback. Treat lens guesses as estimates.

For each important action, put the following in the shot notes alongside the voice cue.

| Decision | RAM example |
|---|---|
| What must a viewer see? | The fourth socket stays visible beneath the descending gold edge. The third stays empty. |
| What stays fixed? | The board and first stick establish location. Count the slots from the CPU side on this board. |
| Which way does the part move? | Lift from the mat, roll onto its edge, approach square, descend along the slot guides. |
| Where must the eye land? | Hand attention from the moving module to the empty socket just before contact. |
| What proves success? | The gap closes, the appropriate latch moves, the first module remains installed and two paths become active. |
| How long must the evidence last? | Hold the joint through the spoken slot number. Widen until the two positions and gap can be counted. |

## Choose the angle

For a new difficult action, compare at least three meaningfully different views of the **same approach, contact and result**. Hold the subject's scale, timing and lighting constant for the first comparison. Changing only the focal length gives the same viewpoint. Judge each candidate with captions hidden, then with the real caption area reserved.

| View relative to the part | Use it to show | Reject it when |
|---|---|---|
| High, near the board normal | Count, orientation, spacing and origin of travel | A floating part already looks seated |
| Oblique three-quarter | The front, keyed edge and receiver together | The near wall hides the far contact |
| Low, looking along the slot | Clearance, remaining travel and the click | Neighbouring slots merge or the front latch masks the gap |
| Across a hinge, near its axis | Rotation, leverage, stops and interference | The swing collapses to a line |
| From the receiving end, then across the approach | Pin patterns, notches, blocked holes and insertion | The plug fills the frame before alignment is clear |
| Section through the working joint | Hidden contact or the path into a controller | The cut erases the reference landmark or implies parts physically vanished |

Pick a view for each question. The best locating angle often hides the decisive motion. If all views fail, revise the model, staging or timing. A label cannot rescue an invisible fit.

### Blender angle study

Use [mechanism_camera.py](../scripts/mechanism_camera.py) with a local animated scene. This PC example uses the board’s local axes, a 112-unit horizontal span at the target plane and three frames from the 60 fps timeline. Supply a fresh output directory. The command writes only previews and camera measurements. It leaves the saved scene alone.

```sh
S="$HOME/.codex/skills/speedy-rahul"
E="$S/videos/125.pc-workbench"
blender --background --factory-startup --disable-autoexec "$E/PC-workbench.blend" \
  --python-exit-code 1 --python "$S/scripts/mechanism_camera.py" -- \
  --host '01 • ATX motherboard' --aim 55 54 20 --width 112 --lens 55 \
  --view .06 -.15 1 --view .92 -.65 1.05 --view .18 -1 .36 \
  --frames 1422 1443 1451 --out "$E/proof/ram-angles"
```

Each view vector points from the subject towards the camera. Set local up with `--up` and the desired target position with `--screen` in fractions from the upper left. Use a rigid parent or an empty at the joint. The study uses the scene's sensor fit and disables motion blur, depth of field and post effects for inspection. Compare the numbered JPEGs by row. The projections in `angles.json` verify framing only. Check occlusion, apparent scale, reflections and legibility yourself.

## Move through the space

1. **Block backwards.** Compose the decisive contact, then the start and end. Leave the destination visible ahead of the moving part. Include fixed near and far landmarks so movement has depth. Check the full 9:16 frame with the top caption, handle and phone crop.
2. **Pull back with a reason.** Widen from the last result until the next object and its destination share the frame. Let the next object start moving before following it. Avoid a wide reset that loses both objects.
3. **Track, then hand off.** Follow a feature like the gold edge. Gradually shift the aim to its socket while the object is still moving. Lower or arc the camera to expose the last sliver of space. Brake before the joint closes. Keep the receiver still during the click. Let the object finish the movement.
4. **Control perspective.** Start with a fixed lens and sensor fit. Move the camera in space to change parallax. Move farther back with a longer lens when the near end dwarfs the receiver. Keep the horizon stable and the approach direction consistent. Cross the movement axis only through a view that shows the crossing. Check clearance along the entire arc.
5. **Reveal the consequence.** Hold the result, follow an active connection to the next component, then enter a clearly staged cutaway. Match the entry landmark on the return. Keep previously installed parts in place or reveal them again as the section closes. Use a rack focus only when both endpoints remain identifiable. Stop camera travel for comparisons.

For scripted Blender shots, import `place` and `travel` from the same helper via the skill's scripts directory. Evaluate after the animated host updates. This example arcs into the second RAM slot using one fixed lens. Supply a free perspective camera. Set it as the scene camera and record the camera pose in the episode's own animation or render loop.

```python
from mechanism_camera import travel

wide = ((164, 60, 7), (.255, -.39, 1), 319)
joint = ((63, 44, 26), (.12, -1, .326), 89)
target = travel(scene, camera, board, wide, joint, (seconds-26.48)/1.36,
                up=(0, 1, .37), screen=(.5, .59), lens=53)
```

Each pose gives local aim, viewing direction and horizontal span. The helper eases to rest at both ends and updates focus distance. Use it between deliberate stops. For continuous flight, carry velocity across waypoints with a spline and use `place` on each sample. Lead the moving subject with an animated aim. Inspect the intervening frames for a clipped corner, sudden roll, direction reversal or a lens passing through geometry.

## Model for the closest moving view

- Inventory [shared components](components.md) by host, scale, interface, action and closest view. For a missing or unsuitable asset, verify the exact variant against a manual, installed photo, underside and close detail where available. Identify which latch moves and which surface seats. Keep the references with the source notes. Research the nearby tools, mounting surfaces and practical lights too.
- Build the joint first. Make the opening, key, depth stop, fasteners and hinges physically fit. Test in plain grey from the angle that exposes the gap. Check solid parts for intersections throughout the sweep. A finished-looking texture can conceal a missing cavity.
- Compare the silhouette, joint and fine detail separately. Use real blade curvature, hub depth, shrouds, fins and bevels on a hero fan. Place solder pads, traces, seams and silkscreen according to function. Instance repeated details. Reserve texture maps for details that stay flat through the closest angle. Reuse the best model in the film and cover.
- Drive dependent motion from actual engagement. Keep the edge of an inserted drive in its socket while it pivots. Couple screw rotation to travel. Give a cable slack and damping while its plug stays rigid. Let clips respond to the seated module. Check weight, acceleration, contact shadow and follow-through at normal speed.
- Make a short [Cycles lighting test](insta-3d.md#forma-and-headless-blender) at the closest angle. Sweep a broad reflection across the moving part to inspect its curvature. Separate painted metal, bare edges, polymer and printed ink. Check actual focus and motion blur with the foreground moving against the background. Keep the contact sharp. Use Eevee for fast staging tests.

## Review the moving shot

1. Compare a moving proof against the reference at real speed, aligned on the same action. Play it muted at phone size. Can a viewer point to the correct slot before insertion, see the remaining clearance and identify the changed state? Check approach, contact ±1 edit frame and the hold. If the eye has to hunt, recompose before adding text.
2. Tie narration, contact and sound to one timeline. Direct the saved [Cartesia voice](voice.md) by thought. Land a specific cue on the named action. Use a slide, a distinct snap and a quieter settling sound where physically present. Check the actual sound transient in mono. Leave space for the reveal. Keep motion effects sparse.
3. Keep top-centred Plus Jakarta Sans captions with blue focus handles, clear of the hardware. Project labels from real anchors during movement. Remove the bottom presenter. Carry one consistent colour per path. Separate illustrative signals from physical conductors. Verify numbers against the specific product. Hold a useful final map long enough to locate and read an entry on a phone.
4. Verify the [60 fps source pass](insta-3d.md#smooth-motion) and its matching projections before the 30 fps composite. Count rendered images separately from animation keys. For a five-second move with 150 edit frames and one-based `f0001.jpg` files, run the following check.

```sh
python3 "$S/scripts/check_motion_pass.py" "$E/frames60" 150 --first 1 --start-time 0
```

Use `--pattern 'frame_{:06d}.png'` for other filenames. Set `--start-time` to the first sample's time in seconds when each matching JSON contains a numeric `time`. Omit it for coverage only. Resolve missing, empty or mistimed frames before compositing. Inspect repeated files for legitimate holds. Counts alone cannot prove unique motion. Check the actual renderer evaluates seconds at 1/60 intervals, then sample every other source frame with its matching anchors. Inspect the encoded result, sound, recap and loop using the [release checks](production.md#release-checks).

## PC workbench study

Local example under `videos/125.pc-workbench`. Compare `Comparison-v2.mp4` with the master at 20.49–35.88 s. Keep the journey from cooler to mat, first module, second module, controller and back. The first module reaches its seat near 24.03 s, just before “two” at 24.045 s. Use the board manual to choose slots for any different build.

The second cut still obscures some approaches and uses fixed RAM clips. Compare the two views at 25.2–30.2 s using `proof/camera-study/compare.mp4`. In this silent camera test, the lower view separates the two modules during the second landing. This test keeps the old geometry. Build working latches before reusing that close-up. The original 60 fps editable scene produced 3,440 saved plates for 3,440 edit frames. The five-second test renders 300 source plates for 150 edit frames. From the skill root, inspect `proof/camera-study/camera_test.py` in the episode for the moving aim and `sheet.jpg` in the same directory for the three angles.

## Portrait cover

Use the design of `videos/128.headroom/thumbnail.jpg` for **every new short**, including Let’s Design and all system design episodes. Keep the muted gray-blue studio, short italic lead, bold condensed ivory headline and one warm gold accent. Place one large, recognizable object from this story behind Rahul. Keep its key detail visible above the hair or beside his face. Choose the object from what the video explains. The Headroom press belongs to the token story.

### Choose the portrait

**If Rahul is on camera in this episode**, including a brief webcam segment, pick a fresh frame from his actual take. Use the clean camera track before captions, crops, grading or overlays. Check the take and project for footage. A Follow avatar, an interview guest, older take, reference or previous cover does not count.

1. Set `S` to the installed Speedy Rahul root and `E` to the current episode. Use its existing zero-based 30 fps `media/face/NNNNN.jpg` sequence or its camera file at `media/facecam.mp4`, `media/webcam.mov` or `media/face.mp4`. If needed, link this video's take under a recognized name. The sequence takes priority, so check it belongs to this edit. For embedded webcam footage, extract Rahul's clean camera region first.
2. Run `node "$S/assets/facecam/render.cjs" "$E" poses` and view `proof/poses.jpg`. Choose the pose yourself. Look for clear open eyes, sharp hair, a natural mouth shape and a gesture or expression that fits the hook. Compare with recent grid covers to vary the expression, gaze or hands. Check that the moment appears in the edit.
3. To compare neighboring frames, run the same command with the candidate frame number after `poses`. View `proof/poses-N.jpg`. Add `"webcam": {"frame": N}` to the cover spec, replacing N with the chosen number. Both contact sheets and rendering use a 30 fps clock even for a different source frame rate. Try another frame if the first one is soft or cuts off a gesture. If a take is missing from the project, recover it from the episode sources before rendering.
4. The renderer uses local Vision masks from the selected frame. It keeps Rahul in natural color and matches the original muted studio behind him. Adjust `webcam.eyeX`, `webcam.eyeY` or `webcam.faceWidth` in master pixels if needed. Check for halos, traces of the old portrait, cut fingers, clipped props and gray patches beside the chair. Verify `webcam-vision`, the current source, frame and time in `proof/cover.json`. Never copy the saved portrait's outline onto a different pose.

**Otherwise**, omit `webcam`. The renderer uses the [verified original portrait](lets-design-cover.md#start-from-the-original-every-time) and its corrected headrest mask. Preserve the original expression, pose, chair and lighting. Verify `portrait-headrest-v2` in the proof. Keep this distinction even when only a thumbnail is requested.

### Render both paths

Use the installed [component renderer](../assets/facecam/cover.cjs), including for existing projects with an older local script. Create a transparent render of the featured object. Pin the fonts into the episode, then prepare `cover.json`. The example shows the no-webcam branch. Placement uses canvas pixels for the object's centre and width, including transparent margins. Adjust it for the new object.

```json
{
  "template": "component",
  "component": "art/component.png",
  "placement": {"x": 540, "y": 922, "width": 1660, "angle": -1},
  "lead": "92% fewer",
  "hero": "AI",
  "accent": "TOKENS?"
}
```

```sh
python3 "$S/scripts/shared_assets.py" use fonts/Anton-Regular.ttf --project "$E" --as art/Anton-Regular.ttf
python3 "$S/scripts/shared_assets.py" use fonts/Instrument-Serif-Italic.woff2 --project "$E" --as art/Instrument-Serif-Italic.woff2
python3 "$S/scripts/shared_assets.py" verify --project "$E"
node "$S/assets/facecam/render.cjs" "$E" cover
```

**Check both sides of the chair.** Compare the full-size proof to the selected source at 200%. Follow the ears down to the hoodie. For the fixed portrait only, the headrest edges are near x 320 and x 660 in the 941 × 1672 original. Keep the upholstery clean. Check the hair, grid and phone proofs too. The studio treatment belongs on the cover alone. Verify that the exported thumbnail matches the approved `cover.jpg`. Leave existing releases untouched.
