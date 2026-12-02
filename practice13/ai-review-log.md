# Task #07: AI review log for PR #3

| Item | Value |
|---|---|
| Reviewed change | [PR #3](https://github.com/Ba1igel/smart-campus-room-checker/pull/3), branch `fix/duration-feedback`, base `main` @ `e8509f2` |
| Linked issues | [#1](https://github.com/Ba1igel/smart-campus-room-checker/issues/1) message for duration > 120 · [#2](https://github.com/Ba1igel/smart-campus-room-checker/issues/2) regression test for 121 |
| AI assistant | Claude Code (Claude desktop app), model Claude Opus 5.5 (`claude-opus-5-5`) |
| Mode | Read-only: read the diff, ran `npm test` and a node probe. No edits, commits or pushes during the review. |
| Prompt | [`ai-review/prompt.txt`](ai-review/prompt.txt) |
| Verification outputs | [`ai-review/verification/`](ai-review/verification/) |
| Limitation | The same assistant helped write the change, so it is not an independent reviewer. That is why every claim was re-checked with a command, and why the AI review does not replace the human approval. |

Status: **confirmed** = reproduced, **unverified** = plausible but not shown to be a problem, **unsupported** = checked and false.

## Findings

| ID | Role | File:line | Claim (short) | AI severity | Status | Final severity | Evidence |
|---|---|---|---|---|---|---|---|
| F1 | Tests | `src/validation.js:16` | `1e21` passes `Number.isInteger` and is shown as "1e+21 minutes" | Low | **confirmed** | Low | `verification/F1_F4_F7_probe.txt` |
| F2 | Tests / maintainability | `src/availability.js:51` | "(2 hours)" is hard-coded next to `MAX_DURATION_MIN` | Low | **confirmed** | Low | code reading, line 51 |
| F3 | Security | `src/availability.js:50`, `src/ui.js:29` | `requestedMin` in the message → XSS | Medium | **unsupported** | none | `verification/F3_output_encoding.txt`: UI writes only via `textContent`; `requestedMin` is always a number. `"<b>121</b>"` gives the general message (probe) |
| F4 | Security | `src/validation.js:16-22` | the new branch could let an invalid duration through | Medium | **unsupported** | none | probe: every bad input returns `INVALID_DURATION`; `verification/T_all_tests_branch.txt` 15/15 |
| F5 | Performance | `src/availability.js:16-20` | `Object.assign` on each validation error adds overhead | Low | **unsupported** | none | one small object per click, no loop; not measurable |
| F6 | Tests | `src/ui.js` | no automated test of the message shown in the browser | Low | **confirmed** | Low | repo has no DOM test runner; covered by before/after screenshots (desktop + mobile) |
| F7 | Tests | `tests/duration-feedback.test.mjs` | inputs with spaces (`"121 "`) are not tested | Info | **unverified** as a risk | Info | probe: `"121 "` and `" 121"` give the correct TOO_LONG message; works but untested |
| R | Tests | `tests/duration-feedback.test.mjs` | do the new tests actually catch the old bug? | — | **confirmed** | — | `verification/R_new_tests_on_old_code.txt`: on old `main` R1 **fails** (14/15), on the branch 15/15 |

## Summary
- No blocking issue. Confirmed low findings F1, F2 and F6 are accepted as follow-ups; they do not affect AC1–AC6.
- Three AI claims (F3, F4, F5) were false when checked. Taken on trust, they would have caused needless changes.
- The regression test R1 fails on the old code and passes on the new code, so it really protects Issue #1.
