# Build an audience of developers

## Purpose

Make Rahul Mirji the first creator a builder thinks of for coding, AI and vibe coding. Within two years, aim for the world's number-one position in that category. Treat that as a direction, never a ranking claim. On the installed skill read the optional local file `private/creator.json` for Rahul’s two-year and six-year personal milestones. Respect the dates. Never reset the clock when a new session starts. These are private editorial priorities. Keep private values out of episodes, production logs, archives, sponsor copy and Git.

Build trust through things the audience can reproduce. Each episode should leave a developer with something useful after the app closes, such as a working command, a test, a code diff, a repo, a measurement or a design decision. Prefer a tool builders would keep using, a recurring engineering problem and a result they can verify. An unrelated viral story has little value for this series. Keep the ambition separate from factual claims. No forecasts of earnings, audience growth or views.

## Pick the ledger first

For a product system design request use [Let's Design](product-design.md) to choose the next product and angle, even when the next general slot is different. Read the ordinary ledger to choose a fresh release ID. Keep the product episode number separate. A completed product story counts toward its own series even if it falls outside the current systems quota. Skip the general pitch replacement step for these requests.

The default commands below operate on Insta-Kit. Facebook and Instagram share one short-form episode. For explicit YouTube long-form, append `--kit youtube-kit` to every series command, including pitch, status and history. YouTube runs its own [Tech & AI grid](../kits/youtube-kit/references/channel-strategy.md). In each ten, plan three engineering and system design episodes (`systems`), four practical AI, hardware and GitHub episodes (`ai`), and three industry documentaries (`industry`). It reads its leads from [YouTube research seeds](../kits/youtube-kit/assets/topics.json) and keeps state under private/youtube/. Check [the YouTube build guide](../kits/youtube-kit/references/production.md) for long-form setup, publishing materials and release checks. Avoid treating existing untracked draft directories as posted work.

## Start from the current release

Set S to this skill directory. Run these commands locally. The tracker lives in `$S/private/series.json` by default. Set SPEEDY_RAHUL_HOME to use a different persistent private directory. Keep that location fixed across sessions, including when updating the skill. SPEEDY_RAHUL_ROOT points to the project containing videos/ and the library. A standalone install defaults to the working directory unless that variable is set.

```sh
python3 "$S/scripts/series.py" status
python3 "$S/scripts/series.py" history
```

Check last, next, slot and remaining before recommending or building. Compare recent releases with the library. If a custom export is missing, verify it against its episode before registering it. A new install starts empty. Never assume an example video or a scheduled idea shipped.

## Every ten new Insta-Kit episodes

| Key | Slots | What the audience gets | Minimum visual evidence |
| --- | ---: | --- | --- |
| dev | 4 | A developer tool or open-source alternative that saves time or money | Exact command or click, input, result, one real limitation or cost |
| vibe | 3 | A repeatable Claude Code, Codex, Cursor or skills workflow | Prompt, file or diff, then a test proving the change |
| ai | 2 | AI research, models or breakthroughs developers can try | Real input, output, baseline or constraint and a way to reproduce |
| systems | 1 | System design, defensive security or a production incident | One request, failure boundary, recovery and evidence of the result |

Count one primary lesson. An agent that writes a patch is vibe. A tool installed to cut a recurring expense is dev. A model comparison is ai. An outage investigation that explains the failing boundary is systems. Classify by what the viewer learns, even when several tools appear. Exact blocks of ten start at the first new master after setup.

The default interleaved order is **dev, vibe, ai, dev, vibe, dev, systems, ai, dev, vibe**. An explicit user topic takes priority. Use the earliest available slot of its kind and leave the other slots in order. If the category is already full, recommend the next available pillar first. If Rahul still requests a different category, record it as an extra outside the planned ten. State that exception. Never mislabel it to balance a count. If Rahul requests an off-series story, use `extra`.

## Pick the next video

For YouTube use [live discovery](../kits/youtube-kit/references/discovery.md) instead of the short-form comparison below. Compare across categories. A timely winner may take any remaining slot of its own kind using the [YouTube pitch command](../kits/youtube-kit/references/production.md). Keep the long-form 3/4/3 totals. Trending repos and open-source replacements for any product use `ai`. Check today’s evidence before recommending a stored candidate. An unresearched queue entry is internal planning only.

For Insta-Kit use the following steps.

1. Treat the stored idea as a research lead. Check at least two alternatives in the same pillar against original sources. Check recent topics and avoid repeating the previous hook, object and demo. Treat free, open source, local and offline as separate claims. Check licensing, hardware, setup, API fees and limitations.
2. Reject an unsupported payoff. Rank the rest from 0–2 each for developer pain, reproducibility, proof visible within two seconds, novelty against recent episodes and usefulness next week. Prefer a working demo over an abstract claim. Use [research](research.md) for evidence and [story](story.md) for the script.
3. Save one concrete candidate when the stronger idea is clear. Replacing a candidate changes zero counts. Never count an idea, script, voice take or approval as a finished video.
4. Give a concise pitch with a specific first line, a visible action in frame zero, the proof and a primary link. For script approval stop at the script. For a requested build, continue through production and release.

```sh
python3 "$S/scripts/series.py" pitch "A specific developer problem, tool and visible result"
```

The starter leads in [rotation.json](../assets/rotation.json) are prompts for research. Refresh a stale or exhausted list with a real candidate via pitch. Do this before handing off a release if next.idea is empty. Do not claim that the next video is approved or filmed.

## On every new master or revision

Set `plan.json` → `series` to a stable ID and primary pillar. For Insta-Kit use entries such as `{"id":"18","pillar":"dev"}`. For YouTube use `systems`, `ai` or `industry` and include `"kit":"youtube-kit"` at the plan root. Keep that same ID for alternate lengths and revisions. A leading episode number such as `18.tool-short` resolves to 18. For a fresh film use a fresh ID. A project name can serve as the ID for an unnumbered film.

- The installed render command archives and registers a new verified master. For a custom or copied renderer, use the [archive helper](production.md#save-the-finished-video) once after review. If metadata is missing, supply the proper overrides. The archive can retry an identical file safely.
- The helper locks the ledger and replaces last, next and remaining together. Revisions update the file and checksum history without consuming another slot. An older recut stays in its original history entry. Repeated hashes, rehearsal plans, mobile copies, previews and separate sound edits consume zero slots. The tenth counted release opens a fresh cycle. A generated video does not mean it was posted.
- Recheck status against the actual export filename. After a new master show progress briefly. For YouTube share a new candidate only after the current discovery pass. For Insta-Kit show the next pillar and candidate. Keep a backup of the private folder when moving machines. Use one authoritative ledger across installations. Never push the live ledger to a public repo.

```sh
python3 "$S/scripts/archive_video.py" "$E/final.mp4" --episode-id 18 --pillar dev --title "Find the broken commit"
python3 "$S/scripts/series.py" status
```

If actual Facebook data is available, compare saves and shares per reach, completion, returning viewers, developer questions and reports of people using the demo. Review by pillar after ten. Compare like-length videos on the same platform. Missing metrics are unknown. Keep the Insta-Kit 4/3/2/1 mix until Rahul changes it.
