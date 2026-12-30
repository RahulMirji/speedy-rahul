# The Glimmer vs Qwen edit

Rahul approved this 8m57s comparison as the visual reference for long-form developer videos. Carry its structure into each new build. Pick a fresh demonstration for the subject. The timestamps and numbers below describe this edit only. Check every new claim against current primary evidence.

## Before writing a shot list

Write one sentence a viewer can act on. Then choose an action that can fail visibly. In this film the viewer had to decide whether to switch models. A beautiful castle could still have a broken switch. One more click exposed the difference.

1. Find the most exciting supported contrast. Begin the narration with [Rahul's default opening](story.md#rahuls-default-opening): “In today’s video, I’ll show you…”, followed by the task, demonstration or comparison, and practical benefit. Say the important limit in simple spoken English. Give the comparison a visible form on the first word. Skip greetings and channel stings.
2. Show a surprising failure or a useful result in the first 10–20 seconds. Leave one specific test unresolved. Promise the viewer the exact input, the test and a way to choose.
3. Break each explanation into a question, a visible change and a consequence. For every line write the object, its starting state, the action or spoken trigger, its end state and the evidence. Cut any shot that only repeats the voice.
4. Match the visual to the question. A claim about a release needs the official page. A ratio needs a shared scale. A hidden mechanism needs a model. A usability claim needs a real interaction. Use a labelled simulation for an untested walkthrough. Never pass a hand-built example off as output from the model.
5. Give the audience something useful before asking them to subscribe. Return to the first test. Close with a recommendation for each relevant use case and one specific comment prompt. Make any promised guide, prompt or score sheet available with the release.

## How the film moves

| Start | Shot and edit decision | What the viewer learns |
| --- | --- | --- |
| 00:00 | Pin the two official marks above blue and violet stacks. Sweep a line through lit rows. Keep both models on the same sides across shots. | Total size and active work answer different questions. Label schematic rows as illustrative. |
| 00:11 | Cut into a living seven-tower island. Move to Night, click, let the castle vanish. Hold the failure through the short spoken question. | A still frame can hide a bug. The viewer now has a reason to try the prompt. |
| 00:34 | Establish the official release page, then crop into the exact words. Sweep yellow across the phrase as it is read. Match the text to the lit rows. | The evidence comes first. Explain the consequence for laptop memory in plain language. |
| 01:32 | Show the denominator as 200 dots, count passes, then compare scores on a fixed axis. Keep the unit visible and name the source in the voice. Separate independent and vendor tests. | The viewer can judge the size and scope of the difference. |
| 03:01 | Show the hardware and the reported measurement. Switch to clearly labelled example races. Finish lines reveal why output length matters. | Time to a usable answer can change even at the same generation speed. |
| 04:15 | Open 52 rows. Keep 13 long and shorten the other 39. Feed the remaining history into a filling memory gauge. | A large context limit still has a memory cost. |
| 05:24 | Reveal one reproducible prompt and the scoring rules. Return to the castle, count the towers in place, then exercise the controls. | The audience can run the same challenge and score it. |
| 06:16 | Reset the scene while leaving the switch stale. Click once. Show the mismatch, fix both state variables and repeat that exact click in the same framing. | The failed action and the repair can be compared without explanation. |
| 06:54 | Tie the approved creator animation to the spoken subscribe cue. Hide the normal handle while it plays. Hand off the prompt and scoring sheet. | The invitation follows a payoff. |
| 07:00 | Crop the actual download page. Highlight one file at a time. Carry its size into a capacity meter. Keep file size and runtime headroom separate. | The viewer can choose a file and avoid an unsuitable download. |
| 08:06 | Move the reasoning dial for a trivial change and a harder repair. | The first setting to try depends on the task. |
| 08:32 | Give a conditional verdict. Ask for SETUP and hardware details when offering the guide. End on the first Night click after Reset. | The opening question gets an observable answer. |

For an installation tutorial use the same pattern with the first successful task, an obstacle, the real install screens, a repeatable check and the fix. For a launch, compare the promise on the page with an action that would prove it. Keep chapter lengths proportional to the explanation. This is a shot vocabulary, not a fixed timeline.

## Draw and time it

- Design at 1920 × 1080, 30 fps. Cache a charcoal radial gradient from `#202b2e` to `#101416`, fine stationary grain and faint dots every 36 px. Keep the stage quiet while the subject moves. Let authentic UI and the full-color demonstration take over the frame.
- Use `#91aaff` and `#c299ff` for the two subjects, `#ffdf66` for attention, `#7ee9c5` for pass, `#ff746c` for failure and `#415053` for rules. Reinforce color with labels, shapes and ticks. Use the authentic brand colors inside marks.
- Register Inter Tight ExtraBold for Display, Inter Tight Bold for Body, IBM Plex Mono Bold for Mono, IBM Plex Mono Regular for Code and Plus Jakarta Sans ExtraBold for the overlay. Keep the headline near y=187 at 73 px and the main action in the middle. Draw no source line or other micro text: name sources in the voice and the description. Check actual font metrics.
- Use the [existing overlay](../assets/youtube-overlays.js). Put the handle at the upper right near y=61 and final caption baseline near y=952. Both backgrounds stay transparent. Retain the blue active word and its handles. Use a subtle image-wide edge fade only if needed for legibility.
- Time every action from measured narration. Use absolute time for persistent movement and shot time for reveals. Start the pointer approach before the verb. Land the click, sound and change together. Typical durations in this film were 0.28 s for a stamp, 0.54 s for a highlighter and 0.98 s for a bar. Give the final value a readable hold. Avoid constant zooms.
- For an official page, keep the heading or logo visible first. Anchor the crop and yellow multiply highlight to source pixels so they move together during a small push-in. Verify the exact row at the start and end. Never redraw a source quotation or stretch a screenshot.
- Use the same camera when comparing before and after. Test pressure points such as Reset, first retry, empty output and failure recovery. Reuse a view only when its state advances. Alternate page, mechanism, experiment, decision as the story demands.
- Keep genuine captures, published results, illustrative arithmetic and local tests distinguishable. State the test conditions. Leave out any unsupported winner. Never install a large model to make a tutorial unless Rahul asks for a local run.

## Working examples

Use the [shared library](../../../references/shared-library.md) to link the reusable helpers when selected. The [comparison renderer](../assets/comparison.js) takes a Canvas 2D context and a canvas factory. The [castle renderer](../assets/seven-towers.js) is the original depth-sorted 3D teaching example. It can draw day, night, a blackout and numbered pins. Use it to study continuity or teach this particular test. Build an equivalent object for a different subject.

```sh
python3 "$S/scripts/shared_assets.py" use components/comparison.js --source "$K/assets/comparison.js" --project "$E" --as studio/comparison.js
python3 "$S/scripts/shared_assets.py" use components/seven-towers.js --source "$K/assets/seven-towers.js" --project "$E" --as studio/seven-towers.js
```

```js
const board = require('./comparison.js')(ctx, createCanvas)
const castle = require('./seven-towers.js')
// Seekable frame, seconds from the voice timeline.
board.begin(time, shotStart, shotDuration)
board.hd('Does the switch work after reset?')
ctx.save()
ctx.translate(480, 260)
castle(ctx, 960, 540, time, nightAmount, showBug, 0.032, countedTowers)
ctx.restore()
```

Call `board.proof(image, x, y, width, height, centerX, centerY, cropWidth, marks)` with marks in the form `[shotSecond, x, y, width, height]` in source pixels. Use `board.chart` for common-axis bars and `board.race` for time-to-finish. `board.foot` is retired and draws nothing, and `board.chart` no longer prints its source argument. Review `board.reports` for cramped labels. See [the drawing test](../../../tests/comparison.cjs) for examples.

## Before handoff

Watch the opening muted. Can someone name the comparison, see the failure and predict the test? Scrub every source crop, the frame before and after each click, each terminal bar and the final retry. Watch at phone size with sound. Check caption contrast, source visibility and sound timing. Confirm the prompt, score sheet, thumbnail, chapters, post text and subtitles travel with the correct cut. Save reusable improvements in this guide and the shared helpers. Keep private captures, voice, personal photos and third-party reference footage local.
