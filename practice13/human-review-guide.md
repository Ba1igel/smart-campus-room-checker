# Task #06: Human review (solo submission)

This practice was done by one student, so there is no independent second reviewer.
The author ran the review separately from writing the code: after pushing, they reread the diff on
GitHub (**Files changed**) against the Issue #1 acceptance criteria, as a reviewer would.
That self-review is **not** counted as an approval.

## Checks run in the reviewer role
1. Diff checked against Issue #1 acceptance criteria.
2. `npm test` on `fix/duration-feedback`: 15 pass, 0 fail.
3. App checked by hand with durations 121, 120 and 0 (screenshots in `evidence/`).
4. Security: output still uses `textContent`; no secrets; no new dependencies.

## Review comments to leave on the PR (GitHub → Files changed → click the line → comment)
1. `src/availability.js:51`: *"The text '(2 hours)' is hard-coded. If MAX_DURATION_MIN changes, the message will be wrong. Derive it from the constant or remove it."*
2. `src/validation.js:16`: *"For input 1e21 the message says '1e+21 minutes'. The decision is still correct (invalid), but the text looks odd. Cap the number shown?"*
3. `tests/duration-feedback.test.mjs`: *"No case with surrounding spaces, e.g. '121 '. It works (probe), but it is untested."*

Author reply under each comment: accepted as a follow-up (low severity, does not block AC6).

## Decision: NO MERGE (review gate not satisfied)
| Gate | Status |
|---|---|
| Issue clear and linked to PR | ✅ |
| Diff focused, no secrets or unrelated changes | ✅ |
| Required tests pass, evidence visible | ✅ 15/15 |
| Reviewer questions answered | ✅ |
| **Independent human approval** | ❌ no second team member; self-approval is not allowed |

The PR stays **open**. Next step: a teammate or the instructor reviews it and approves it, then it is merged
(`Merge pull request` on GitHub) and Issues #1 and #2 close automatically through "Closes #1 / #2".
