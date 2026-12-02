# Practice #13: issues (paste into GitHub → Issues → New issue)

Labels used (GitHub defaults): `bug`, `enhancement`, `good first issue`.

---

## Issue #1: Improve feedback for invalid duration > 120 minutes

**Labels:** `bug`, `enhancement` · **Assignee:** Baigel Chinaliyev (author) · **Linked:** #2

### Current behavior
Start `2026-12-05 10:00`, duration `121`, click **Check availability**. The app shows:

> Invalid input — Duration must be a whole number from 1 to 120 minutes.

That is the same message as for `0`, `abc` or `90.5`. It does not say what was wrong with *this* value.

### Expected behavior
For a whole number above 120, the message names the requested value and the limit, for example:

> Duration is too long: you asked for 121 minutes, but a booking can be at most 120 minutes (2 hours). Choose 120 minutes or less.

### Acceptance criteria
- [ ] Duration 121 (and any whole number > 120) shows a message with the requested value and the 120-minute limit (AC6).
- [ ] Reason code stays `INVALID_DURATION`; the decision is still "Invalid input" (AC2).
- [ ] Duration 120 is still accepted; 0, empty, `abc` and `90.5` keep the current message.
- [ ] Booking logic and fictional booking data are unchanged (AC5).

### Out of scope
Changing the 120-minute limit, overlap rules, blocked-room rules or the UI layout.

---

## Issue #2: Add a regression test for a 121-minute request

**Labels:** `enhancement`, `good first issue` · **Assignee:** Baigel Chinaliyev (solo: author and reviewer) · **Linked:** #1

### Problem
`T5` only checks the reason code for 121 minutes. Nothing protects the improved message from Issue #1, and the 120-minute upper boundary has no test.

### Acceptance criteria
- [ ] Test for 121 minutes: reason `INVALID_DURATION`, detail `TOO_LONG`, message contains `121 minutes` and `at most 120 minutes`.
- [ ] Test that 120 minutes is still `AVAILABLE` on a free slot.
- [ ] Test that 0 / empty / non-integer durations keep the general message.
- [ ] Test that bookings are unchanged after these checks.
- [ ] `npm test` passes with no failures.
