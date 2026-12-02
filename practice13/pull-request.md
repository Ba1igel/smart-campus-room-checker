# PR: Clear feedback for durations above 120 minutes

**Branch:** `fix/duration-feedback` → `main`
**Closes** #1 · **Closes** #2

## Problem
A 121-minute request showed the generic message "Duration must be a whole number from 1 to 120 minutes."
The user could not tell that the value was too long rather than malformed (AC6).

## Change
| File | What changed |
|---|---|
| `src/validation.js` | Whole numbers above 120 return `INVALID_DURATION` (unchanged) plus `detail: 'TOO_LONG'` and `requestedMin`. |
| `src/availability.js` | `checkAvailability` passes `detail`/`requestedMin` through on validation errors; `messageFor` builds a specific message for `TOO_LONG`. |
| `tests/duration-feedback.test.mjs` | New regression tests R1–R6 (121, 120 boundary, 0/empty/non-integer, decision order, bookings unchanged). |

Not changed: booking rules, overlap logic, blocked-room logic, `src/data.js`, UI layout.

## Test evidence
Command: `npm test` (Node 24.13.1)

| | Tests | Pass | Fail |
|---|---|---|---|
| Before (`main`) | 9 | 9 | 0 |
| After (this branch) | 15 | 15 | 0 |

Full output: `practice13/evidence/test-before.txt`, `practice13/evidence/test-after.txt`.

## Screenshots
Before: `practice13/evidence/before_121.jpg`. After: `practice13/evidence/after_121.jpg`.
(Drag both images into this PR description on GitHub so they show inline.)

## Risks
- Low. The reason code is unchanged, so existing callers and T5 still work.
- Very large inputs such as `1e21` are shown as `1e+21 minutes` (cosmetic, see AI review finding F1).
- The text "(2 hours)" is hard-coded next to `MAX_DURATION_MIN` (finding F2).

## Review checklist
- [ ] Change satisfies Issue #1 acceptance criteria (solo submission: no independent approver, see human-review-guide.md)
- [ ] `npm test` passes
- [ ] No secrets, no new dependencies, output still uses `textContent`
- [ ] Booking data and decisions unchanged
