# Rahul’s voice and edit

A facecam take is the exception to this page. Use Rahul’s own recorded voice and never synthesize, re-voice or retime it. For long-form YouTube use [YouTube facecam editing](../kits/youtube-kit/references/facecam.md). For Reels and Shorts use [facecam Reels](facecam.md).

## Cartesia only for generated speech

Rahul explicitly requests **only his saved Cartesia speaker** in every Speedy Rahul workflow. This covers all agents, both kits, custom renderers, demos, scratch tracks, retakes and revisions. Never audition, generate, clone, import or substitute another voice. Never use Sound, another speech plugin, system speech or a local model for narration, even temporarily. Retain original audio in Rahul’s own footage and requested replay excerpts.

1. Use `python3 "$S/scripts/produce.py" voice "$E"` for a planned episode. Custom edits with a prepared `script.json` use the same `produce.voice(episode_path)` helper. Only the private `$S/assets/series-voice.json` profile selects the speaker. A fresh install needs Rahul’s same private profile. Never select a substitute from an environment variable, a provider catalog, a sample, or an older project. Keep the profile and key private.
2. Record connected thoughts in English using Cartesia Sonic 3.6 at **1.20× during synthesis**, 48 kHz mono PCM, volume 1 and native word times. The series uses API version 2025-04-16. Set a deliberate emotion on every thought. Vary stress, pauses and energy at turns in the story. Never time-stretch the narration or apply speed a second time. Fit the edit to the performance.
3. If access, credentials, the saved speaker or Cartesia fails, stop the affected voice work. Report the specific blocker without secrets. Continue independent work silently. Never deliver a silent draft as a narrated master. Only reuse matching takes from this speaker or Rahul’s approved source recording.
4. Check `voice/voice-manifest.json`, `voice/segments.json` and the native marks. Listen for changes in emotion, misread emphasis, numbers, names and unnatural joins. Retake weak lines with this speaker, then rebuild the captions, picture and effects from the new timings.

## Match the performance

Listen to the opening, a transition and the ending of the gift or Astra Reel when available. Match the *change* of emotion. Start an absurd purchase with a smile or a mechanical threat low and certain. On the second line lift into real disbelief. Move quickly through familiar setup, lower the voice for the constraint, pause before the surprising object, then relax into a dry final line. Fear suits an empty street. It would spoil a joke. Urgency comes from purpose and short joins, not shouting.

On a fresh installation use the chosen Python environment with NumPy and praat-parselmouth. For example, run `python3 -m pip install numpy praat-parselmouth` in an episode virtual environment. Check dependencies before synthesis. For an approved existing voice, use align with the WAV and its matching timestamps.

## Direct each take

One chapter is one connected thought, often a sentence or two. Caption cuts belong inside the thought. Put a performance object on each chapter in plan.json. Use [Astra’s 25 chapters and 60 caption beats](../assets/example/astra-performance.json) as a complete worked example of phrasing, gap choices and actions. It uses reusable shaping presets and omits episode-specific sound files. Author new visuals and sound cues for the new story.

```json
{
  "label": "reveal",
  "performance": {
    "emotion": "surprised",
    "read": "You paid... TWICE?!",
    "gap": 0.105,
    "pause": "hold",
    "shape": "disbelief",
    "stress": "twice"
  },
  "beats": [
    {"id":"paid","say":"You paid","focus":"paid","hit":1,"action":"Bring the receipt forward."},
    {"id":"twice","say":"twice?","focus":"twice","hit":0,"hero":true,"action":"Place both bank entries on top of each other. Compare the IDs before claiming two charges."}
  ]
}
```

- **emotion** is required for each new take. Use a fitting choice from the successful takes, such as determined, excited, surprised, curious, confident, skeptical, happy, enthusiastic, anticipation or amazed.
- **read** changes punctuation and emphasis only. The same words in the same order must survive normalization. Use a single emphasized word or one audible hesitation where the thought changes. Keep display copy in cap. A number can be written as “seven four seven” in say and “747” in cap. Use capWords when several raw words map to one caption token.
- **gap** is silence added *after* the processed take, in seconds. Start around 0.02–0.06 for a continuous thought, 0.07–0.12 for a question or comparison and 0.15–0.25 for a rare reveal. Adjust by ear in small increments. The helper defaults to 0.045 between chapters and zero after the final take unless specified. Natural head and tail room also contribute. Start with both the last gap and plan tail at zero for a continuous replay.
- **pause** controls internal quiet stretches. Use flow for exposition, hold for the opening, punchline, names or numbers, and keep to preserve the entire original take when a breath or a soft consonant matters.
- **shape** is optional local pitch and level direction. threat, playful, disbelief, explain, aside, smile, question, read, reveal and quiet are calibrated presets. **stress** lists spoken words separated by spaces. Choose a few. Use off to keep raw prosody. The helper prechecks NumPy and, for shaping, praat-parselmouth before calling Cartesia.

## What the edit does

At 48 kHz, inspect 240-sample windows, each lasting 5 ms. Preserve about 25 ms before and 40 ms after the audible edges. For flow, an interior quiet run of at least 125 ms can shrink to 80 ms. For hold, the threshold is 160 ms and the retained pause is 130 ms. Remove only the middle of the quiet region, keep both sides and use up to 5 ms fades. No fixed cut from every word. A low-energy sound can still be speech. Listen to joins, switch an affected take to keep and adjust its external gap if needed.

Preserve the cached raw WAV and raw marks. The helper subtracts exactly the removed samples from both ends of each affected word, adds each take’s new offset and writes voice/words.json and voice/segments.json. The latter records source duration, edited duration, emotion, speed, shape, gap and number of shortened pauses. Synthesis settings affect the take cache. Local timing, stress or pitch changes reuse the recording. Recompile the score and all dependent picture, subtitle and sound cues after edits. Changing just the SRT will drift.

The optional pitch pass follows the voice’s own pitch contour, nudges selected words and fits the original sample count. It limits pitch adjustment to −1.2 through +1.92 semitones and adds up to 1.12 dB on a stressed word before level control. If it sounds metallic, compare with shape off. Prefer a good performance to heavy processing.

## Measured reference points

- Claude gift had 23 takes, 13 shortened pauses, a median added gap of 45 ms and a 197 ms beat before the contents were revealed. Total film length was 78.93 s.
- Astra had 25 takes, 236 timed words and 20 shortened internal pauses. Its 77.2 s of raw takes became 69.71 s of processed speech plus 2.042 s of inserted gaps. A 0.62 s tail and frame rounding yielded 72.4 s. Median added gap was 73 ms. After “monster” the gap was 227 ms. Just before “Twice” it was 243 ms. These are examples of contrast, never mandatory lengths.
- Rebuild a changed take selectively. Listen to the final phrase before it and the first phrase after it. Check every name, number, clipped S, T or F, breath and stressed word. Review a phone speaker mix and an uninterrupted final listen when playback is available. Disclose what could not be checked.

## Voice across the replay

Deliver the single mid-story follow line like a quick friendly aside. Keep the same mic tone and pace going into the next discovery. Put the tap on the spoken invitation.

Direct the last phrase into the opening syllable. A final downward pitch, extra breath or blank tail can give the restart away. If separate takes sound disconnected, record the bridge and opening together, split once between words and put the two halves on opposite ends. Preserve the consonants and keep one natural pause. Remap both halves’ word times into playback order before alignment. Carry a continuing action sound across the same cut without doubling it. Keep the resulting first frame and first word independently clear. Check the actual encode for extra silence or a click.

## Sound as evidence

Start with one meaningful sound under the first syllable. In Astra the click at 0.026 s, servo, joint snap, crunch about 18 ms before “monster” and tiny metal fragments describe one physical action. Let the next question breathe. Cut to a dry rustle on the shreds. For a parcel use a desk impact, paper and a rattle while the contents are hidden. Derive bounces from actual contacts. A short switch or marker can clarify where to look. Do not add an effect to every word.

Use isolated, cleared source sounds when useful. Remove the uploaded soundtrack, room bed, old voice and any quiet music. For a request to remove only music, rebuild from dry voice and event stems. Keep the separately recorded voice, sfx.wav and mix.wav. Inspect the encoded mix around −16 LUFS with true peak below −1 dBTP. Reduce any transient masking a syllable before mastering.
