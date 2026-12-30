# Let's Design · Product system design

## Series prompt

Tell an original story about one action in a product used at scale. Open with the product and a specific promise. Let the viewer follow an identifiable object from their screen through the system and back. Reveal the hard engineering choice through its effect on that object. Use natural English, short spoken transitions, real evidence and visible cause and effect. Keep the selected kit’s visual identity, captions, voice, effects, framing and CTA.

### Choose the episode

The old “Day” course is retired. This series has **eight priority tiers of 20 products** and two leads per product in [products.tsv](../assets/products.tsv). Tier 1 starts with Instagram, WhatsApp and Google Maps. Priorities reflect recognisability for Indian and global viewers, shareable everyday surprises, developer relevance and clear visual evidence. Treat them as editorial choices. Never promise views or claim they are a measured popularity ranking.

Resolve S to the installed Speedy Rahul root. For explicit long-form work append `--kit youtube-kit` to both scripts. Ordinary product requests default to Insta-Kit.

Use the [Headroom portrait cover](mechanism-shots.md#portrait-cover) for every new system design short. Choose a fresh frame from this episode if Rahul appears on camera. Otherwise use his saved photo. Feature one recognizable part of the system. For specifically numbered artwork use the [Let’s Design cover](lets-design-cover.md). A cover-only request skips script and film steps. The in-video `EP-NN` tag and release ID are separate from the cover copy.

```sh
python3 "$S/scripts/products.py"
python3 "$S/scripts/products.py" --tier 1
python3 "$S/scripts/products.py" --all
python3 "$S/scripts/products.py" --html
python3 "$S/scripts/series.py" status
```

- For a progress check, report covered products, generated videos, tier and next episode. For a list, provide the requested tier(s) and link the refreshed local index. Stop at the requested scope. A list, pitch, script or reference study never starts a render.
- “First video” starts at **Tier 1, Episode 01, Instagram**. Follow one Reel from Share to playback on a different connection. Give the same clip to two phones, change one network and follow the visible difference back to the upload. Investigate [Meta’s encoding account](https://engineering.fb.com/2022/11/04/video-engineering/instagram-video-processing-encoding-reduction/) and [its Reels engineering work](https://engineering.fb.com/2023/02/21/video-engineering/av1-codec-facebook-instagram-reels/). Look for newer sources. Save feed ranking for a separate angle.
- Default to the next uncovered product in tier order. The first master for either angle covers the product. Keep the other angle open for a distinct follow-up. After every product has a master, return to the remaining angles in tier order. Honour an explicit subject, angle or continuation. Check for earlier work that already taught the same lesson. Prior uploads outside this series never count automatically.
- The catalogue is a set of questions. Search and test the premise. Correct or reframe an unsupported lead before using it. For a product outside the catalogue, follow Rahul's subject and keep ordinary tracking without assigning another product's tag.

### Before any script

Apply the [mandatory search rules](research.md#mandatory-search-for-each-new-video). Investigate the product’s actual surface and technical constraints separately. Build a short evidence map from the action to the owner of each state change, the response, a failure and recovery. Open source diagrams, test the observable steps when possible, and independently verify the pivotal claim. Distinguish documented implementation, observed behaviour, proposed design and sample values in the notes and the film.

Prepare `sources.md` for the specific episode with the real search date and at least two distinct supporting URLs, including a primary source. Track the claim, evidence section, date, platform, scope, visual and allowed wording for each beat. Seek independent corroboration for surprising numbers, failures and causal claims. Test a small model when proposing a mechanism. If material evidence conflicts, resolve it or drop the claim. The script checks the presence of dated links. The author must actually search, read and verify them.

### Technical explanation check for Insta-Kit

Before drafting, list the mechanisms a developer needs to explain the result. Include any important step the initial brief skipped. For each one, pair a source with a spoken explanation and a visible change in the shot notes. Keep that preparation separate from the voice track.

1. **Start with a concrete problem.** Show the exact request, file, value or version. What would the viewer expect to happen? Where could that expectation fail?
2. **Name and explain the mechanism.** Speak its established name, expand unfamiliar abbreviations and explain the job in everyday language. Identify who owns the data, what arrives, which rule runs, what changes or stays put, and what leaves. Show one actual value before and after.
3. **Trace both outcomes.** Follow the same item through success and a relevant alternative such as a miss, a duplicate, a stale result, a race or an outage. Show what waits, retries or fails, how recovery works and what reaches the original screen. Explain which bottleneck the design relieves and the cost it adds.
4. **Respect the evidence.** Keep public product behaviour, dated engineering accounts, local tests and proposed internals distinct. A generic design may behave differently from the named product. Verify the difference or say in the voice that it is a model. Give unrelated components their own episode.
5. **Check both tracks.** With the screen hidden, can a developer name and explain every essential mechanism and predict the outcome if one input changes? Muted, can they follow the same item and see why the outcome changed? Rework any missing step before recording or release. Tighten repetition first. Keep the explanation even if the stack needs fewer layers.

**Streaming example.** Separate the request to start playback from delivery of the movie bytes. Say “content delivery network” and “CDN”. Show who places a copy, how the player finds it, a cache hit, the path when a copy is missing and which traffic the copy saves. For Netflix, verify [Open Connect source selection](https://openconnect.zendesk.com/hc/en-us/articles/360035533071-Network-configuration) and [advance fills](https://openconnect.zendesk.com/hc/en-us/articles/360035618071-Fill-patterns). Show another eligible source when needed. Avoid assuming every miss fetches the movie from the origin.

**GitHub example.** Two passing checks can refer to different commits. Keep each result attached to the commit tested. Show the code combined in the temporary branch, the test that fails, the protected branch staying safe and the corrected version passing. Explain the extra test work.

### The opening for Let’s Design Reels

Use this recurring opening for the product series. The reveal starts the explanation. Design the first shot from the researched architecture and storyboard it alongside the spoken line “Let’s design [product].” Keep the rhythm across episodes and change the object to suit each product.

| Stripe reference at 30 fps | Direction for an original opening |
| --- | --- |
| 0.00–0.40s | Start on the official product mark, dimensional, on the cream stage under neutral studio light. Stripe uses a dark scene, which Rahul rejected for Insta-Kit on EP-01. Give the background a connection to the product, such as the EP-01 wall of feed thumbnails at 9% opacity. As “Let’s” starts, tilt the object into perspective and let it settle on a surface. |
| 0.40–1.00s | On “design”, separate the object vertically into an exploded 3D view. Make each layer a lit, detailed miniature of the job its label names. Stripe shows a caged card vault, a screen with the real idempotency key, lit Radar score blocks, a `-$20.00 \| +$20.00` ledger, red Redis nodes and MongoDB server blades. Bring in 40 px left and right labels on short leaders as each part arrives. Each label carries the official logo of its owner (AWS, Radar, Redis, MongoDB), or a pictogram for a generic job. Set a smaller icon and wordmark below the stack while it opens. Keep the full-size object free to transform. See [each layer is a working miniature](insta-look.md#3d-shots-the-opening-and-the-loop). |
| 1.00–2.50s | By the spoken product name, have the labels readable and the wordmark centred under the lowest layer. Keep captions above, with the name in blue focus. Hold the composition steady enough to scan while the next sentence starts. |
| From 2.53s | Replace the centre with the first proof of scale or a working product screen. Carry the small mark across the transition, then clear it when the action takes over. Follow one concrete item into the first layer. |

These are measured reference beats. Align the actual motion to the new voice cues. In Stripe the wordmark centre sits around 78% of frame height during the reveal. Keep it clear of platform controls. Check the intact mark, halfway split, readable stack and first handoff at phone size, muted. Use real depth, separate geometry, light and contact shadows. Keep text facing the viewer. For Insta-Kit, build this opening in 3D as [3D shots](insta-3d.md) describes, then tell the story in front-on shots in [the real look](insta-look.md). Aim for seven meaningful layers when supported. Alternate leaders, shorten labels and adjust camera spacing before reducing the count. Never invent a service for visual density. Verify each named technology. Use functional labels for a clearly identified proposed design. Revisit the opening layers as the story resolves their jobs.

The four openings share a composition with different starting shapes. GitHub opens a medallion into discs. Vercel splits a pyramid with the wordmark already underneath. Supabase gathers database cylinders into a tower. Stripe tips a purple tile down and lifts components out of it. Let the product decide the silhouette. For Instagram, consider separating a camera tile into lens, image planes and a playback screen. Keep one Reel thumbnail recognisable through upload and playback.

### Follow the action and show the named layer working

Apply [the cut and lighting guide](direction.md#cut-on-action-and-hold-the-result) to the opening handoff, each layer and the return to the app. Mark what the eye follows into the next shot and what stays still to prove the result.

**When a layer is named**, give it its own front-on shot and show the part doing its job. The part appears on the cue, its wires draw on and a token carries the request. Keep the camera locked. On EP-01 Rahul rejected easing a component toward the camera and settling back. The progress bar under the caption names the chapter. In EP-01 the ranking layer became a ranked list in which the diversity rule visibly moves a video from rank 2 to rank 5. Keep the opening overview and final recap easy to scan.

**When the narration describes a journey**, mark the initiating gesture, the item to follow, its arrival and the resulting action in the shot notes. Preserve the item’s identity across views. Choose a path that fits the product. A map can keep the same destination pin in view as traffic changes the route.

For “from the moment I hit Send to the moment you press Play,” use the WhatsApp sequence below.

1. Show the friend’s name in the sender’s chat. Keep the iPhone 18 Pro Max frames steady and each control inside its own display.
2. Tap Send on the spoken word. Open a path between the phones and carry the same video thumbnail along it. In the real look the path is a right-angle wire and the thumbnail is its token.
3. Show the sender’s name in the friend’s chat. Let the incoming bubble settle with the thumbnail visible before tapping Play.
4. Tap Play on the spoken word and start the actual clip on the friend’s screen. The pipe illustrates the journey. Explain storage, delivery and download separately in the technical sequence.

Review the encoded shot muted at phone size. Can a viewer identify the active layer, tell whose screen is whose and track the item without a jump? Replay with sound to check the gesture, arrival and playback order. If the action feels rushed, simplify the path and preserve the pause at arrival.

For a local reference, inspect `exports/Instagram/74.whatsapp-v2/74.whatsapp-v2.mp4` around 19–24 seconds for the two chats and Device Discovery, then 46–48 seconds for Signal Protocol. That cut predates the real look. Borrow its handoff timing, not its 3D lift-forward. For the current look inspect `exports/Instagram/99.tiktok-v3 - v4/99.tiktok-v3 - v4.mp4`. Match new shots to their own narration.

### Write and stage the story

**Shazam V2 is Rahul’s story reference for new Insta-Kit episodes.** After “Let’s design [product]”, put the viewer in a familiar moment. Give them a reason to care, a snag and a specific action on the real interface. Let them see the surprising result. Ask the question that result raises. Bring in scale, the engineering terms and the experiment when they help answer it.

In Shazam the viewer wants the song for the ride home. There are no lyrics to search yet. The grinder starts as they tap, and the phone still gets the title. How can it hear one song in that noise? Follow the sound to the mic, turn that same audio into a spectrogram, then let the viewer predict the second 37-second offset. The separate voiceover test breaks the match and restores it. On the ride home the viewer finds the same artwork and presses play.

Carry that cause and effect into the next topic. Change the setting and obstacle to suit the product. Use a [physical scene](insta-3d.md#physical-scenes) when it makes the puzzle clearer. For a screen-only problem, the real gesture and changed state can tell the whole story. Keep the original item identifiable across the cut. Give the audience a moment to guess, then show the decision, a failure or recovery when relevant, and what the result lets them do.

[Renew the stakes every 10–20 seconds](story.md#renew-the-stakes-every-1020-seconds) through the system itself. Use bandwidth, latency, offline devices, fan-out, failure or recovery. Keep the app and the request in the foreground. Leave fictional subplots, personal drama and unrelated deadlines out unless Rahul asks. Keep timing and direction separate from the clean narration.

1. **Start at the product.** “Let’s design [product].” Show the action or a distinctive moving product object immediately. Give a plain-language promise, a verified scale fact if useful and a question someone can answer by watching. Skip a definition or an intro to the series.
2. **Choose one thread.** A commit, a chat message or one uploaded Reel has an identity. Mark it once. Follow it across screens and servers. Give a short spoken preview of its journey only if that helps the viewer follow.
3. **Create a need before naming the tool.** Start a chapter with a concrete problem. Let the viewer see what would break. Name the mechanism and use short sentences to explain each step through the result. For Insta-Kit, apply the [technical explanation check](#technical-explanation-check-for-insta-kit). Cut any service that changes nothing on screen.
4. **Make each line drawable.** Pair each important verb with a change at the spoken cue. Keep a receipt, row, file, thumbnail or request visible while the camera reveals the next layer. Use authentic UI, readable code, physical hardware, animated state and maps where useful. Keep an overview of the mechanism built so far. Reuse its layout and light only the active part. Show the reply changing the original screen. Preserve Insta-Kit’s clean type and real UI. Leave out the reference avatar. Replace its chapter strip with the [progress bar under the caption](insta-look.md#progress-bar-under-the-caption).
5. **Return to an earlier detail under pressure.** Let the ordinary flow succeed first. Then add distance, contention, a failed machine or many simultaneous users. Show the queue, wrong version, blocked write or other consequence. Explain the cost of the fix. Use a dated real event only with evidence. Otherwise identify the example clearly.
6. **Pay off the opening.** Collapse the view into the few actions that made the result possible. Let the changed original object prove the answer. Keep the kit’s single invitation and Reel loop. The four references run roughly 126–154 seconds. Borrow their pacing and causal structure. Let the evidence determine duration under the selected kit and Rahul’s instructions.

For script review, deliver the clean spoken copy first and keep the visual beats and source notes separate. For production, check each shot muted, then listen through the final encode. Confirm the identity, timing and outcome of each branch against the evidence.

### How the supplied narrations work

These timestamps describe the supplied edits. Their architecture claims require independent research for a new film.

| Reference | How the story unfolds | Useful writing choice |
| --- | --- | --- |
| Stripe · Video-85815 | 0–3s opens the tile into labelled layers and a globe. 3–11s moves from worldwide volume to five ways a payment could go wrong. 11–15s picks one $20 coffee order. 15–90s follows the card, retry, fraud check, bookkeeping and merchant notification. 90–119s stresses the system with holiday traffic. 119–129s recaps the protections. 129s onward introduces a different kind of payer. | Turn the labels into questions with consequences. The retry asks whether the customer pays twice. The ledger asks where the same $20 went. Return to the merchant’s screen to prove the outcome. |
| GitHub · Video-81476 | 0–13s sets scale and follows one push. 13–30s checks access. 30–50s introduces storage, voting and a lock. 50–88s shows downstream work and isolated jobs. 88–95s sounds like a conclusion. 95–121s returns to the lock under load before the closing invitation. | Plant a small constraint early. Return to the same object when the audience thinks the problem is solved. Show which operations were waiting and which can now overlap. |
| Supabase · Video-58504 | 0–23s builds a chat project. 23–64s connects tables to requests, access checks and files. 64–100s uses one log to explain live messages, recovery and replicas. 100–113s adds custom actions. 113–136s shows the connection shortage and reuse. 136s onward returns to the original promise. | Reuse one visual object for several consequences. Switch between the sender’s screen, a specific stored row and receiving devices. Make a limited resource physically countable. |
| Vercel · Video-99366 | 0–13s shows a push becoming a live site. 13–53s separates building, deployment and rollback. 53–75s changes viewpoint to a distant visitor. 75–107s uses a changing price and waiting requests. 107–125s stresses one expired page. 125s onward rebuilds the overview and returns to the visitor. | Change viewpoint halfway through. Demonstrate a mechanism on a normal request, then ask what happens if many people make the same request together. |

### Record only a finished master

The regular release ID is separate from the on-screen episode number. Use the next unused general ID, keep it stable for revisions and never reuse an old Day ID. Set the pillar to `systems` even when the ordinary quota is full. Use `next.design` from the product queue, or the selected product key and angle. For example, use `"design": "instagram:A"` and `"pillar": "systems"` at the top level of a Studio brief. In a freeform or custom project put both fields inside `plan.json` under `series` alongside its unique `id`. For a second story use a new release ID and the unused angle.

The on-screen `EP-NN Product` tag belongs to these Reels alone, from Tier 2 on. Take it from the product queue’s `next.tag`, for example `"tag": "EP-04 Swiggy"`. EP-01 is TikTok, release 99. No other Reel takes an EP number. See [the episode tag](../kits/insta-kit/SKILL.md#series-defaults).

Use [the standard archive workflow](production.md#save-the-finished-video). For a custom render keep the tagged plan and research file alongside the verified master. Never submit a draft, proof, silent test or teaser as a master. A verified export updates the private ledger and refreshes the HTML index automatically. A revision must retain the original ID and design tag. A duplicate, preview, mobile copy or sound edit never advances progress. If the index is missing, rebuild with `products.py --html` for the selected kit.

Recheck the product queue after generation. Report the completed product, tier progress and next story. “Generated” is distinct from “published”. Do not upload, post or share a video without explicit direction.
