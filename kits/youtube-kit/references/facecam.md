# YouTube facecam editing

Use the Antigravity editing strategy when Rahul presents a long-form YouTube episode. The recorded performance is the timeline. Give Rahul the frame for judgments, the working screen for instructions, and a visual explanation for anything the viewer cannot see.

## Select and retain the mode

- Select this mode when Rahul says he will record himself, supplies his own on-camera take for editing, or continues a YouTube project marked `"facecam": true`. A mixed recording with long stretches of screen capture still qualifies. Respect an explicit change of format.
- Keep `"kit": "youtube-kit"` and `"facecam": true` in the working `plan.json` and any production brief. Retain the YouTube series ID and pillar. Carry the flag into each revision. Follow [YouTube production](production.md) for tracking and packaging. The default for an unmarked episode without a presenter is the existing standard YouTube edit.
- A competitor sample, a clip for analysis, interview B-roll, a portrait, a thumbnail request or a software demo alone is insufficient. Reels and YouTube Shorts keep their own workflow. Use the three-line facecam cover only when cover work is in scope.
- For an existing take check the streams and sample the beginning, middle and end. Use `python3 "$S/assets/facecam/tools/probe_take.py" "$TAKE" --json` as supporting evidence. It measures coverage and audio, not identity. Review the footage when a partial camera view, separate mic or long demo lowers the score. Follow Rahul’s identification of his footage.

## Plan the story around the performance

**Before recording.** Write in Rahul’s [natural speaking style](../../../references/facecam-script-references.md). Keep the spoken copy separate from directions. Open on a concrete object, working result or surprising test. Use a line he can genuinely demonstrate. In the first seven seconds show the subject, change and consequence. Preserve a supplied opening. Give him a short shot list for the prop, eye contact, hand gestures and any clean pauses needed for transitions. Frame him eye level with room for hands and a side crop. A few seconds of empty background help with compositing.

**Build the next question from the current result.** Carry one example through increasing difficulty. Move from payoff to how it works, setup, test, limitation and next challenge. For example, a local demo works, so disconnect Wi-Fi, check what still works, then measure the actual cost in memory. Use the real test outcome. Pay off every early promise and bring back the same visual when answering a question. A genuine viewer comment can open a longer thread. Never invent a comment or personal result.

**After recording.** Transcribe the usable take, align words to the actual audio and correct names against the UI. His delivered words win over a draft. Keep the meaning, cadence and natural reactions. Plan cuts at thought boundaries. Use recorded hooks, asides and payoffs where they occur. Never add an unsaid line to force the script template, chapter count, runtime or subscription cue.

## Keep the original voice

1. Keep the original video untouched. Identify the stream carrying Rahul’s mic, checking any recording offset. Use its original synchronized audio as the sole narration in previews, exports, revisions and cutaways. If the recording is pending, prepare the script, edit plan and visuals. If speech is absent, look for the paired original mic track and request the missing recording only if needed. Never switch to generated narration.
2. Skip Cartesia, `produce.py voice`, cloning, generated pickups, scratch narration, time stretching, speed changes and pitch changes. Never use the reference creator’s audio or a prior episode to fill a gap. Keep the full take by default. Make requested trims and selects on linked audio and picture. Keep the original timing within each retained range and regenerate alignment after edits.
3. Work in a separate episode folder. Extract the selected stream once for transcription and mixing. For a single in-sync mic track, use the example below. Adjust the stream index and preserve any measured offset. Mute duplicate camera audio, demo audio and reference audio. Keep Rahul speaking through every visual cutaway. Sync each return to his corresponding original video frame.

```sh
mkdir -p "$E/voice"
ffmpeg -nostdin -n -v error -i "$TAKE" -map 0:a:0 -vn -ar 48000 -c:a pcm_s24le "$E/voice/original.wav"
```

4. Record the source, stream, offsets and selected time ranges locally. Apply light cleanup and leveling only where needed. Keep breaths and pauses natural. Use restrained taps, sweeps and impacts on meaningful changes. A quiet original instrumental bed can support a montage if appropriate. Leave the voice clear and preserve intentional silence. Aim near −16 LUFS integrated and allow about −1.5 dBTP headroom. Listen to the actual mix.

## Edit by thought

Use a custom 1920 × 1080, 16:9, 30 fps timeline with the original take underneath. Use the recorded runtime. Keep the script and its associated camera and audio in sync across variable source frame rates. Use timestamps when converting source footage or reference timings to output frames. Avoid importing the portrait starter or rendering through a preset that forces permanent captions.

Save a simple edit list beside the project. For each thought record the source in and out, timeline in and out, spoken cue, visible subject, presenter layout, focus or motion, hold, sound and any later payoff. Log the first visible presenter frame, first absent frame and reason for each return. Time from the recording, including when the face disappears.

| Situation | Edit |
| --- | --- |
| Physical hook, promise, direct question, opinion, caveat, verdict or invitation | Show Rahul full frame. Keep eye contact, gestures and props readable. A tighter crop can underline a turn. A brief selective-color treatment can connect a physical prop to graphics. |
| Actual steps, typing, reading, test or proof | Cut the camera away completely and continue his voice. Establish the device, push to the target, show the action, then hold the outcome. Keep his face off controls and results. No permanent webcam bubble. |
| Explaining a resource, comparison or difficult prompt | Ease into a tall rounded panel on the right. At 1080p start near x 1040, y 96, width 760, height 888 and radius 27. Reserve the left for evidence. Preserve gestures through the transition. Try about 0.6 seconds in and 0.24 seconds out. |
| Viewer comment or visual callback | Place the card behind the foreground subject where useful. Separate the subject with a matte and check hair, hands and mic edges. Dim the prior card as the next one becomes relevant. |
| Invisible work or a change in difficulty | Use one explanatory object, a recurring original character or a chapter progression. Return to actual UI once it can show the result. |
| End and next watch | Finish the test, explain the result and show any real CTA on its recorded cue. A left-side crop can leave the right clear for a recommendation. Hold a verified resource or end card only when useful. |

**Reference rhythm.** The study found a 1.24 s median opening beat and 4.36 s later. A presenter visit typically lasted 4.14 s. His face was visible about 18% of the film. One caveat took 1.48 s and one uninterrupted demonstration kept the presenter off screen for 67.72 s. Treat these as examples. Never force a quota, repeat the sample’s content or cut away before a result is readable.

## Visual language

- **Type.** Closest measured matches at 1080p are SF Pro Display Semibold 600 for feature titles around 124 px, questions 113 px, comments 72 px with 90 px leading and hero numbers up to 477 px. Try SF Pro or Inter 450–500 around 47 px for supporting lines. Pair with Helvetica Light 300 for short contrasting phrases around 100 px or a single emphasis word around 405 px. Match the available licensed faces by weight and visible size. Keep native app text intact.
- **Text and color.** Deliver full timed captions in `captions.srt`. Use selective questions, numbers and takeaways on screen. Omit always-on karaoke captions, focus handles, caption bands and the persistent account handle for this mode. Keep footage natural. For graphic stages try near-black #040404, deep navy #06050F, a cobalt base #193093, pale blue numbers and white type.
- **Reveals.** Start a new feature transition about 0.22 s before the relevant phrase when it feels natural, roughly 6–7 frames at 30 fps. Land the title on the spoken name. A numbered stage typically lasts about 3.24 s. A faint grid, broken ellipse, traveling bright dash and pool of light can support the actual tilted object. Straighten and expand that object into the demonstration. Match shapes across cuts. Use chapter progress only at genuine changes in difficulty.
- **Character.** For invisible actions, build an original small rounded character with simple expressive eyes, tilt, anticipation, contact shadow and a short landing settle. Waiting, approval, carrying and multiplying explain different states. Use one consistent design. Choose a direct metaphor when clearer. Keep Rahul’s own footage for the human presenter.
- **Proof.** Prefer real recordings. Use a purposeful crop, moving outline, selection or dimming to guide the eye. Keep device rails or window edges for orientation. For comparisons align inputs and labels before showing outcomes and timers. Preserve failures and retests. Separate reported claims from measured results. Hide keys, names and pairing codes before release.

## Check the exported cut

Review the encoded opening muted at phone size. Then check face entrances, exits, panel transitions, gestures, UI readability, highlights, claims and completed payoffs. Listen across the first and last lines, every audio join and long cutaways. Check lip sync on returns near the beginning, middle and end, aiming within one output frame. Verify the final mix contains one copy of Rahul’s original voice with no missing or substituted speech.

Keep the editable timeline, source map, transcript, timed SRT, chapters and QC with the episode. Use the [16:9 facecam cover](../../../references/facecam-cover.md), [YouTube packaging steps](production.md#package-either-youtube-format) and [upload checks](../../../references/shared-library.md#one-upload-folder-per-finished-cut) when delivering a finished video. Verify `UPLOAD.mp4` has the same voice and revision. Preserve previous versions. Publish only on explicit instruction.

For local shot examples, open `$S/youtube/research/antigravity-editing-study/index.html` or inspect `editing-guide.md`, `presenter.csv`, `features.csv` and `beats.csv` there. The source runs at 25 fps. The guide above remains usable without that private study.
