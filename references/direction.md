# Director’s notes for the presenter-free series

## Design the first seven seconds

When designing a new visual opening, ask **“What am I showing right now? Why does it belong to these exact words? What happens that the viewer didn’t expect, and why would they stay for the next shot?”**

Before rendering, sketch three ideas in one sentence each. Change the action or outcome between ideas. A new angle, color or effect on the same action counts as one idea. Compare them on relevance, surprise, visible stakes and the payoff the episode can deliver. Discard anything that could open an unrelated video unchanged. If none pass, rethink the action before polishing the graphics. Record the winning idea and where it pays off in the existing shot notes.

Use these beats as a guide. Let the spoken cues set the cuts.

| Time | What the viewer should see |
| --- | --- |
| First frame | The actual subject already doing something specific. Make one focal point readable on a phone. |
| By 3 seconds | An unexpected result, reversal or conflict that changes what the viewer thought would happen. |
| By 7 seconds | A consequence for a person, a task or a decision. Leave one clear question the video answers. |

Save an analogy or establishing shot for the words that introduce it. For a tutorial, use a verified demonstration. For a fictional scenario, show a consequence that makes the premise concrete. Keep the approved narration and respect footage locks.

Review the encoded opening at phone size, muted, with the title and captions covered. Can you identify the subject, what changed and why it matters? Compare it with the previous opening. If it repeats the same trick, relies on text to explain the action or promises a payoff the film lacks, redesign the weak beat and check again. Replay with sound to confirm the reveal lands on the right word.

## Review every screen

Use this check for new productions, revisions, trims, sound edits and caption passes. Apply it to every screen, including the opening image, inserts, holds, transitions, follow cue and loop. Check adjoining moments for continuity on a partial edit.

> **What can I make better on this screen to give this video a shot at tens of millions of views? What’s the X factor I’m adding?**

1. Identify the single thing the viewer should see, feel or try. View the picture at phone size without sound. Remove competition for that point of attention.
2. Choose one concrete improvement. For an illusion, track one real piece, reveal a shape measured from the footage, then repeat the original freeze so the viewer can try again. For a backend story, let a viewer predict which debit wins and show the exact instant the other fails. Invent a choice specific to the material.
3. Play with sound. Match the word, contact and reaction. Preserve silence during a test if a hit would give the answer away. A clear hold earns its time when the audience is doing something.
4. Put the choice and the viewer-visible result in the existing shot notes. Inspect the encoded cut. Fix and recheck any screen that loses its purpose or merely repeats the last one. Respect locks and narrow edits. Never manufacture proof or promise a view count.

## Cut on action and hold the result

Use the [physical camera, joint and hold checks](physical-direction.md) for each shot. Keep a stable physical anchor as the teaching state changes. Verify cue timing at contact and compare the actual last readable frame with the next shot.

**Guide the viewer’s eye through every camera move and cut.** In the shot notes, name the starting point of attention, what leads the eye and where it lands. Let the action lead. Follow the subject along its path, brake on the result and hold long enough to read it. When focus changes, use a glance, gesture, light or moving object to lead the eye to the next subject. Match screen position and direction across the cut, including the loop. Remove any sideways drift, orbit, zoom, shake or extra angle that makes the viewer search again. Use a locked camera when the action alone carries attention. Use the [locked view](insta-look.md#camera) for Insta-Kit controls and diagrams. Choose camera movement for physical mechanisms by the joint the viewer needs to see.

Check the cut at phone size, muted and at normal speed. Follow the intended detail with one finger. If the finger has to jump without a visible cue, reframe or retime that handoff. Check again with sound. The footage should still guide the eye without the voice or effects.

Before animating, use the existing beat's `action` or shot notes to specify the object, spoken cue, change of view, sound and readable end state. A new caption alone needs no camera move. When a scene drags, shorten the approach first. Keep the moment when viewers can verify what changed.

1. **Cut through a familiar action.** Try a wide view, a tight cut at contact and the result. Keep the subject near the same screen position and moving in the same direction across the cut. A new location or actor may need a wider view first. Prefer a direct cut to a full-screen flash. Save a change of light for a meaningful event, such as power returning.
2. **Ease toward one target.** Let a press compress before release. Accelerate through the middle of a move and decelerate into the detail. A secondary part can settle a few frames later. Preserve constant speeds when comparing travel times.
   - **Insta-Kit** keeps controls and diagrams steady. For [physical mechanisms](mechanism-shots.md) follow the approach in 3D, then hold the receiver steady while the part seats.
   - **YouTube-Kit:** for 3D, move the camera or the named part so depth changes naturally. For an app, anchor the zoom on the control inside the clipped screen. Keep the shell, chrome and editorial overlay steady.
3. **Light the decision.** Shape a physical object with a broad side key, weaker fill and a narrow rim where edges merge. Ground it with a contact shadow. As the active part changes, lower the contrast of its neighbours. In real UI preserve native colours. Use framing, line weight and position to isolate the change. Test at phone size in grayscale. Keep both values equally readable during a comparison.
4. **Give sound a job.** Put the strongest contact sound on the actual change. Let a sound from the next view lead the cut (J-cut), or let the previous sound decay into it (L-cut). Keep names and numbers clear. Drop redundant whooshes and listen in mono. A silent comparison can give the viewer space to decide.

At 30 fps, try 3–4 frames of anticipation, a 12–18 frame eased move and 12–18 steady frames for a simple result. Adapt to the spoken word, distance and weight. Give code, choices and arithmetic longer. Keep the camera still while the viewer compares. Avoid overshooting numerical values or moving every layer at once.

### Two edits from the WhatsApp study

| Beat | What to keep or try | How to check it |
| --- | --- | --- |
| Send to Play | In V2 the same thumbnail travelled for 0.97 s, then rested in the incoming bubble for 0.49 s before Play. Trim the approach to Send first. Preserve the landing. | On mute, identify the sender, recipient and moment the video becomes playable. |
| Signal Protocol | V2 used pale transitions about 2.12 s apart. Try cutting directly into the lock close-up, then match the silver key to the next view. Carry the latch sound over the exit. | Step across each cut. The eye can stay on the key. The lock has closed before the next explanation. |

These are editing observations and proposed changes. They establish no watch-time effect. To test pace, compare a continuous move with matched cuts. Hold the hook, voice, captions, runtime and outcome fixed. Check both continuation past the decision and whether viewers can explain it. Avoid inferring causation from separate posts.

For background, see [related and unrelated cuts](https://journals.sagepub.com/doi/10.1177/009365093020001001), [animation principles in 3D](https://users.cs.northwestern.edu/~animation/Lasseter_1987.pdf), [Disney lighting](https://www.disneyanimation.com/process/lighting/) and [Walter Murch on sound](https://transom.org/2005/walter-murch/).

## Reference studies

These are studies of the supplied films' staging. Their product claims need independent verification for any new episode. Their pacing informs decisions. The timings below describe the originals.

When the original files are available on Rahul’s machine, inspect the actual frame samples closest to the current problem. Run the following from the production guide's environment. Use temporary study folders outside the delivered project. The optional helper requires Pillow and FFmpeg. It leaves reference footage out of the skill and the episode. When the originals are unavailable use the studies below and the target app’s own sources.

```sh
python3 "$S/scripts/study.py" supabase "$TMPDIR/rahul-supabase"
python3 "$S/scripts/study.py" stripe "$TMPDIR/rahul-stripe"
```

Inspect the sheet and the relevant full-resolution PNGs. For an action, sample neighboring frames around the point of contact. The two studies use 30 fps. A custom clip can be sampled with `python3 "$S/scripts/study.py" "$E/final.mp4" "$E/review" --times 0.5 2 4.25`. Frame numbers assume a constant frame rate. Use presentation timestamps for variable-rate sources.

## What to borrow

| Supabase reference | How the picture explains the voice | Reusable decision |
|---|---|---|
| 0:00–0:10 | A field of machines resolves into one layered assembly. A login form, table and editor make the product promise tangible. One chat app gives us a reason to explore. | Start with a product-specific visual hook. Show what it does before naming the internals. |
| 0:10–0:22 | Project dashboard, typed values, create press, provisioned machine, uncovered internals and adjoining services. | Let one real control cause the backend to appear. Open a physical object in layers, with ports, labels, scale and contact shadows. |
| 0:22–0:35 | A messages table becomes a route. The code selection disappears. Matching terms travel from URL through a service to a query. Rows return as chat bubbles. | Preserve matching tokens and color through transformations. Show the input, the operation and the returned UI state together long enough to compare. |
| 0:35–1:04 | A user identity is compared against rows. A photo and its metadata separate. A shared link gains an expiry and the image disappears. | Show filters working on real rows, two viewpoints, and the exact consequence of time passing. |
| 1:04–1:28 | Operations append in order. The same journal powers recovery, permitted fan-out and a rewind. | Reuse an established artifact as the input to the next lesson. Keep sequence numbers and sequence order consistent. |
| 1:28–1:39 | A globe, route, waiting phone and measured round trip become a shorter path with a nearby copy. | Show the long path first. Preserve endpoint, request and unit as the route changes. Say which timings are illustrative. |
| 1:39–1:53 | Notifications, payment and summary appear as distinct outputs before the runtime compartments form around them. | Use the visible result to motivate a technical abstraction. |
| 1:53–2:15 | Connections fill a capacity grid until it fails. A pool lends one highlighted numbered slot and takes that very slot back. The view widens to many clients. | Start with a limit the viewer can count. Show exhaustion. Follow one request through allocation, work and release before multiplying it. |
| 2:15–2:34 | Previously introduced layers assemble again. Follow and share have real button, selection and sent states. | Use the same timing for the profile button changing to Following. Return to the opening action after the answer. |

| Stripe reference | Direction to reuse |
|---|---|
| 0:00–0:14 | Show observable risks rapidly, then commit to a single transaction. |
| 0:15–0:32 | Hand focus from checkout to card field to request and vault. Keep the last digits recognizable as the representation changes. |
| 0:33–0:45 | Keep two attempts visible. Strip unrelated fields, vertically align identical keys, find one stored result and show the same ID twice. A counter proves one charge. |
| 0:59–1:10 | Move one amount between accounts. Leave a debit and a credit in view. Let the equation balance before moving on. |
| 1:12–1:31 | Show the mismatch between two systems. Keep failed delivery marks on the timeline when the successful acknowledgement appears. |
| 1:45–1:49 | Move numbered ranges between visibly loaded and empty racks. Show the split and remaining load. |
| 1:59–2:08 | Replay distinctive evidence from earlier chapters to assemble the big picture. |

## Compose for the missing presenter

In representative Supabase frames, the short caption is near 19% of frame height, the chapter strip around 31%, and the mechanism occupies roughly the middle third. The presenter starts near 74%. Keep the caption higher. In a Let’s Design Reel, replace the strip with the progress bar directly under the caption. Otherwise omit it. **Give the former presenter space to the demonstration.**

- Use the supplied 1080 × 1920 canvas. The template places the upper-right handle near y=80, a one- or two-line caption around y=269 and the main action around y=410–1670. Keep key text clear of the bottom fade and publishing controls. In the Insta-Kit [real look](insta-look.md), the episode tag sits upper left at y=80 and the progress bar at y=404. Every shot fits the content box x 40–1040, y 500–1650. Since EP-02 the bottom of the frame carries no evidence labels or other small text.
- Match the [Queen of Clubs captions and vignette](portrait.md#captions-and-vignette). Use Plus Jakarta Sans at 72 px or 82 px, gray Medium 500 and white ExtraBold 800. Keep the two-handle blue selection and no underline. Fade the top and bottom behind the sharp overlay. Reserve product colors for the scene itself. Use cream for the main stage. Insta-Kit keeps cream for the whole Reel, because Rahul found the dark stage annoying on EP-01. There, dark comes only from real dark objects such as racks and phones. Outside Insta-Kit, enter charcoal at meaningful boundaries such as a backend close-up, failure or new chapter. Avoid flashing themes.
- Show scene changes through the action. Keep the timeline and chapter names off screen, except the progress bar under the caption in a Let’s Design Reel. Show counts within an object only when they explain the result.
- Compose to one dominant action. Use a split view only for a consequential comparison. Remove the phone during a full-frame backend operation when it has stopped contributing. In a device shot, translate the upright device smoothly to free space. Its scale is constant. Keep browser chrome, system bars and bezel stable. In YouTube-Kit enlarge only the active subtree inside the clip and restore it before the next interaction. In Insta-Kit make the device large enough to read and never enlarge a component.
- Keep the most consequential symbols around 42–70 design pixels as a starting point. Let a technical record occupy the width. Trim fields before shrinking type. Use tabular digits and a mono face for data. Align units and decimal positions. Preserve context with labels at the edges. Use real, permitted logos for named products and distinctive working parts for generic jobs, such as queue slots, LEDs, a lock state, a file preview or an index leaf. Avoid blank generic tiles.
- When a voice says an AI reads news, show an actual newspaper layout. Use the named outlet’s verified masthead, serif headline, dated edition, article text and a relevant editorial image. Let the model's logo guide a scanning light over the headline and article. Stop on the important phrase or date, highlight it and reveal the consequence. Make a fictional story clearly a simulation. Say so in the voice, and in Insta-Kit never use a small on-screen label. Do not pass a reconstructed front page off as real reporting. For a cited source in Insta-Kit, use the [article in a Chrome tab](insta-look.md#source-pages-an-article-inside-a-chrome-tab), with the original page as its figure.
- Favor convincing surfaces. A phone needs status indicators, touch affordance, accurate product models, response latency and a return state. A console needs accurate chrome, alignment and a focused selection. A machine needs material, vents, labels, occlusion, edge detail and one purposeful active light. Never expose real credentials. Use purely illustrative records.

## Choreograph the cause

For each phrase, sketch before, contact, consequence and settled result. Reuse the exact record, image, amount or color across the cut. A trigger starts at the visible button, row or port. A path ends at the accepting slot. A response changes its recipient. Failure leaves evidence. A reversal returns the same resource. Reconcile all visible counters from the same underlying data.

At 30 fps, try 2–4 frames for a press, 5–9 for local feedback, 10–18 for a transfer, and 14–22 for a layout change. Ease in and out for camera moves. Ease out for panels settling. Use constant travel speed for comparable network paths. Launch on contact. If the verb names arrival, back-time the journey so it lands on that word. Allow the comparison to settle before the next sentence. Animate the cursor, field or relevant portion during longer explanations. Avoid perpetual floating, springy counters and filler transitions.

## Inside the backend

Follow the operation from the button press. Keep one recognizable item, amount or request ID visible as the client contacts its service, the service calls a downstream system, and the reply returns. Reveal each actor only when it sends, changes or decides something. Put a small verb on the message and the relevant state beside its owner. Show the user-visible consequence of every important reply. Distinguish a network acknowledgement from business success.

Make the key engineering decision legible. For two competing writes, keep the two IDs distinct, show the shared record before and after, which request waits, what the winner commits and why the loser fails or retries. If a rule fits in one readable condition, show it at the moment it matters. If the outcome changes when the order reverses, let viewers see that once. Use accurate traces and a short spoken explanation. A moving line between server logos alone leaves the decision invisible.

Separate verified public interfaces from a proposed database, queue or locking scheme. Use only relevant components for that system. For example, two payment routes may share an account while going through different switches. Keep the actions visible during the brief mid-story follow invitation.

### Pick the visual for the job

- **Playback:** Follow one timestamp from a play press to a segment, buffer fill and actual playback. Introduce a bandwidth dip. Change segment quality while the playhead keeps moving.
- **Dispatch:** Show pickup point, several candidates, changing travel times, a single assignment and losing candidates becoming free. Preserve identities across the map and app.
- **Search:** Track one query into highlighted terms, a small posting list, intersection and ranked results. Show a rejected candidate and the surviving match.
- **Feed or recommendation:** Preserve a few recognizable thumbnails through selection, filtering, scoring, reranking and the returned feed. Give one item a visible reason to move.
- **Offline edits:** Show two versions of one field, pending state, exchange, the actual merge rule and final equal screens. Avoid implying all conflicts resolve automatically.
- **Rate limiting or locks:** Show initial capacity, consume one visible unit per accepted operation, retain a denied request and make the refill or release observable.
- **Routing or load balancing:** Show a queue growing, the actual selection rule, changing per-worker work and the returned result. Illustrate a worker leaving only if it advances the question.

These are design options, never evidence about an app. For unfamiliar topics identify the smallest thing that changes, what can go wrong, and what the viewer could check. Design that visual from scratch.
