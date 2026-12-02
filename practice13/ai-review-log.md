# Task #07: Simulated AI-agent review log

**Tool:** Claude Code (desktop app), model Claude Opus 5.5 (`claude-opus-5-5`)
**Mode:** read-only. The assistant read the PR diff (`practice13/evidence/pr-diff.txt`) and ran tests and probes; it did not merge, push or deploy.
**Input:** diff of `src/validation.js` and `src/availability.js` + `tests/duration-feedback.test.mjs`.

Prompt used:
> Review this diff in read-only mode as three reviewers: (1) security: permissions, secrets, input handling;
> (2) performance: unnecessary work, regressions; (3) tests: missing cases, weak assertions.
> For each finding give file:line, severity and evidence. Do not edit files.

Every finding was then checked by hand against the code or a reproducible command.
Status: **confirmed** (reproduced), **unverified** (plausible, not reproduced), **unsupported** (checked and false).

| ID | Reviewer | File:line | Finding | Severity | Evidence / how verified | Status | Decision |
|---|---|---|---|---|---|---|---|
| F1 | Tests | `src/validation.js:16` | Very large integers (`1e21`) pass `Number.isInteger` and appear as `1e+21 minutes` in the message. | Low | `node -e` probe: `"1e21" -> ... you asked for 1e+21 minutes` | Confirmed | Accept for now; cosmetic, decision is still correct (invalid). Follow-up possible. |
| F2 | Tests / maintainability | `src/availability.js:51` | "(2 hours)" is hard-coded; if `MAX_DURATION_MIN` changes, the text will be wrong. | Low | Read code: the constant is interpolated but "2 hours" is literal. | Confirmed | Follow-up: derive hours from the constant or drop the brackets. |
| F3 | Security | `src/availability.js:50`, `src/ui.js:29` | `requestedMin` is user-controlled and inserted into a message → possible XSS. | — | `requestedMin` is always a JS number (only `Number.isInteger` values reach it), and `ui.js` renders with `textContent`, never `innerHTML`. Existing XSS test passes. | Unsupported | No change needed. |
| F4 | Security | `src/validation.js` | Could the new branch let an invalid duration through as valid? | — | New branch only returns `ok:false`; the old checks still follow. Tests T4, T5, R1, R3, R4 pass. | Unsupported | No change. |
| F5 | Performance | `src/availability.js:16-20` | `Object.assign` on every validation error adds overhead. | — | One small object per click; no loops. Not measurable. | Unsupported | No change. |
| F6 | Tests | `src/ui.js` | No automated test checks the message actually shown in the browser. | Low | Repo has no DOM test runner; UI was checked manually (screenshots before/after). | Confirmed | Accept; covered by manual screenshots for this PR. |
| F7 | Tests | `tests/duration-feedback.test.mjs` | Inputs with whitespace like `"121 "` are not covered. | Info | Probe: `"121 " -> TOO_LONG`, same message. Works but untested. | Unverified (as a risk) | Optional extra test. |

## Summary
No blocking issues. Two confirmed low-severity findings (F1, F2) recorded as follow-ups.
The two AI security claims were checked and found unsupported, which is why no AI claim was accepted without verification.
