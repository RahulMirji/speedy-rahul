# Use Instagram evidence when choosing the next lesson

For Instagram recommendations, start with Rahul’s Instagram data. Keep Facebook and YouTube separate. Never use platform-wide popularity as evidence of what Rahul’s followers learned. This review informs general pitches. It cannot reorder Let’s Design, change a quota or mark an export as published.

## Before a general pitch

1. Read the latest dated Instagram audience notes in `$S/private/analysis/` when available. Keep them private. Use the date on the evidence. On another installation with no history, use the teaching rubric and mark audience fit unverified.
2. Check the newest available Edits “Popular with your followers” snapshot. Its multipliers indicate relative interest. They do not predict views or prove demand for any specific Reel. Refresh only with fresh evidence. Use an older snapshot as a hypothesis and label its dates.
3. Check which problems viewers saved, shared, asked about or tried. Choose one concrete example for the current pillar. A high-save UI tutorial might suggest a before-and-after mobile fix. A widely shared agent story might suggest a real two-agent build. Keep the engineering skill central.
4. Apply [topic selection](topic-selection.md). Avoid extrapolating from a single hit. Never identify individual followers or assume their occupation from a view.

## Every ten published Instagram Reels

Check for unreviewed published posts before the next general pitch or on an explicit performance review. This is a workflow step when the skill runs. It does not run a background job.

- Use the connected Instagram account’s published media and insights, or a dated local export. Match by media ID or permalink. Start after the last reviewed post. Sort chronologically, deduplicate and take the oldest ten unreviewed Instagram Reels. Report later posts separately. A local release, draft or revision alone never advances this count.
- For each post, note the topic, primary lesson, hook, length, age at measurement, reach, views, saves and shares when available. Also collect skip rate, watch time, attributed follows and anonymized developer questions or reports of trying the lesson when available. Handle an unsupported metric separately so it cannot suppress the others. If history is missing, use available evidence and continue. Never fill missing values with zero.
- Compare similar durations and time since publication. Prefer a consistent observation window, such as seven days after posting. Flag uneven ages and tiny samples. Report medians with sample counts and one useful counterexample. A single Reel cannot establish a category trend.
- Compute saves, shares and attributed follows per 1,000 accounts reached as `1000 × action count / reach`. Leave rates unknown when reach is missing or zero. Saves suggest reuse. Shares suggest interest in passing it on. Neither proves learning or follows. Inspect actual questions and reported use separately. Account-level follower growth cannot identify which Reel caused a follow.
- Look at skip rate to test the opening and watch time against comparable durations to test pacing. A high reach, low save result may call for a stronger reusable step. A high save, low reach lesson may deserve a new opening. Test one change at a time.
- End with one format to keep, one weakness to address and one experiment for the next eligible general slot. Preserve system design, the agreed rotation and existing visuals. For a completed planning review, save a dated private note with the last reviewed permalink, sample, missing data and the decision. Respect read-only requests.

## Optional local calculation

The [offline calculator](../scripts/instagram_review.py) accepts an Instagram-only CSV with one row per distinct Reel. For a new review, supply only unreviewed posts. Use `Reel URL`, `Reel topic`, `Published (IST)` in ISO format, `Accounts reached`, `Saves` and `Shares`. Optional columns include `Pillar`, `Views`, `Follows`, `Skip rate (%)` and `Average watch (s)`. Leave unavailable values blank. The command only reads the file and prints statistics. It never writes to a tracker.

```sh
python3 "$S/scripts/instagram_review.py" "$S/private/analysis/instagram-reels-dec-2026.csv"
```

For a fresh batch use `--next-ten` with publication timestamps in local time. Use the saved CSV above only as a historical baseline. Keep raw analytics, private goals and audience notes out of the public kit and all releases.
