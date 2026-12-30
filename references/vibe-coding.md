# Build With AI

Use for practical Insta-Kit lessons where AI helps a developer build, understand, fix or review software. Keep one person accountable for the goal, the trade-off and the final check. Use the [teaching guide](teaching.md) and the existing production workflow.

## Pick one engineering move

| Viewer problem | Give AI this job | Show the developer’s judgment |
| --- | --- | --- |
| I have no idea where to start | Break one user action into a small working slice and state the acceptance check. | Select the smallest useful scope. Run it with normal and empty input. |
| I inherited unfamiliar code | Trace a request, name the files and flag guesses before editing. | Follow one value with a breakpoint or log. Correct any unsupported claim. |
| My UI looks generic | Find the spacing, hierarchy or interaction issue in one screen. | Choose one change, compare at the same viewport and test on mobile or with a keyboard. |
| The agent keeps missing a bug | Reproduce it first and isolate the smallest failing case. | Confirm why it fails. Review the patch and replay the failure. |
| I have a huge AI-generated diff | Split it by purpose and explain risky or unrelated edits. | Keep the necessary change, inspect the affected paths and run the relevant checks. |
| It works locally | Compare development with a disposable preview using redacted configuration. | Verify one real request and show how to recover if the change fails. |

## Worked example for a debugging Reel

A cart shows two items before reload and four afterward. Treat this as an illustrative fixture until reproduced. Show the count on both sides of the refresh. Ask where the second pair came from.

**First instruction**

> Reproduce the quantity change after refresh. Start with two items. Write the smallest test that expects two after reload. Leave the implementation unchanged. Show the failing assertion and trace where the count changes.

Check that the test fails for the reported reason. A missing dependency proves nothing about the cart. If a test is impractical, capture exact steps and an observable before-and-after check. If the issue cannot be reproduced, say so and investigate a narrower condition.

**After confirming the cause**

> Explain the smallest fix and what it might break. Keep the original assertion. Show the diff, rerun the failing case and verify that adding a new item still works.

Inspect the change yourself. Watch for weakened assertions, swallowed errors and unrelated rewrites. Keep the useful reasoning in the voiceover. Show the changed line, repeat the refresh and add an item. Report what happened, including any failure.

**Transfer the skill**

Give viewers a reusable sentence. “Before you ask your agent for another fix, ask it to prove it can reproduce the bug.” For a feature build, show the acceptance criterion instead. Avoid making every story a debugging story.

## Evidence and scope

- Use a small, authorized project or isolated fixture. Keep private code, tokens, personal records and production actions out of demonstrations.
- Capture the actual input, tool version, relevant output, change and check. Label a proposed prompt or simulation honestly. A script draft may mark the outcome pending. Never write a successful test result into the final narration without seeing it.
- Keep the exact reusable prompt or command in the spoken lesson or post caption. Explain why it worked and when another approach is better. Reuse the existing Follow moment only once.
