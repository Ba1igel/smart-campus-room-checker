# Practice #12 — Code-based vs Low-code: Smart Campus Room Availability Checker

**Student:** Chinaliyev Baigel · **ID:** 24B032104 · **Class:** Tuesday 16:00–19:00
**AI tool:** Claude (claude.ai), model Claude Opus 5.5 (`claude-opus-5-5`)
**Live demo (code-based):** `[GitHub Pages link]` · **Live demo (low-code):** `[Appsmith deployed link]`

> Fields in `[brackets]` are filled in by the student from their own measurements and screenshots.
> **⚠ LOW-CODE LABEL:** Low-code results are only valid after they have been run in Appsmith by the student. Any item not run there is marked *NOT VERIFIED*.

---

## Task 01 — Baseline
No Smart Campus checker existed from previous practices: those assignments were not completed, and the student's repository `Ba1igel/expense-tracker` is an unrelated Python CLI. So the baseline is **v1.0.0** of this code-based checker, frozen before the low-code build. The booking rules were not changed afterwards.

- Version: `1.0.0` (package.json)
- Booking data: `src/data.js` (3 fictional bookings, room B-204)
- Baseline checks: `npm test` → 9/9 pass (`test-output.txt`)
- Screenshot: `screenshots/code-based/desktop_T1.png`

| ID | Start | End | Title |
|---|---|---|---|
| BK-1 | 2026-12-01 09:00 | 10:30 | Lecture (fictional) |
| BK-2 | 2026-12-01 12:00 | 13:00 | Club meeting (fictional) |
| BK-3 | 2026-12-01 15:00 | 16:00 | Seminar (fictional) |

## Task 02 — Shared contract (same for both solutions)
**User story:** As a student, I want to choose a future start time and a duration for Room B-204, so that I can see right away whether the room is available and why.

| AC | Criterion |
|---|---|
| AC1 | Start time must be in the future. |
| AC2 | Duration must be greater than 0 and at most 120 minutes (whole minutes). |
| AC3 | A request that overlaps an existing booking is unavailable. Intervals are half-open `[start, end)`, so touching end-to-start is not an overlap. |
| AC4 | A blocked room is unavailable. |
| AC5 | A clear decision is displayed; existing bookings are never changed. |
| AC6 | Invalid input gets understandable feedback. |

**Inputs:** `start` (local date-time), `durationMin` (integer), `blocked` (boolean), `bookings` (fixed fictional list).
**Outputs:** `available` (boolean), `reason` code, visible message.

| Reason code | Visible message |
|---|---|
| AVAILABLE | Available — the room is free for this time. |
| OVERLAP | Unavailable — this time overlaps an existing booking. Conflicts with BK-x (hh:mm–hh:mm). |
| ROOM_BLOCKED | Unavailable — the room is blocked (e.g. maintenance). |
| START_IN_PAST | Please choose a start time in the future. |
| INVALID_START | Please enter a valid start date and time. |
| INVALID_DURATION | Duration must be a whole number from 1 to 120 minutes. |

Rule order: validation (AC1, AC2, AC6), then blocked (AC4), then overlap (AC3).

## Task 03 — Code-based solution
Plain HTML/CSS/JavaScript (ES modules), no dependencies.
- `src/validation.js`: input validation only
- `src/availability.js`: pure availability calculation and messages, which never mutates bookings
- `src/ui.js`: DOM rendering only, through `textContent` (no `innerHTML`)
- Responsive layout checked at 1100 px and 375 px widths (`screenshots/code-based/`)

## Task 04 — Low-code solution (Appsmith, free cloud plan)
Built by following `lowcode/APPSMITH_GUIDE_RU.md`. The UI is made of visual widgets (Datepicker, Input, Switch, Button, Text, Table). The rules live in one JS Object (`lowcode/appsmith/JSObject_Checker.js`), because Appsmith has no visual rule builder for interval overlap.
Requirements the platform could not implement visually: `[fill in — e.g. overlap logic needed JS; Datepicker past-date behaviour]`

## Task 05 — Identical tests
"Now" for automated code tests is fixed at 2026-11-24 12:00. Manual tests use the real current time.

| # | Input (start, duration, blocked) | Expected | Code-based observed | Low-code observed |
|---|---|---|---|---|
| T1 | 2026-12-01 13:30, 60, no | Available / AVAILABLE | ✅ Available / AVAILABLE | `[ ]` |
| T2 | 2026-12-01 09:30, 30, no | Unavailable / OVERLAP | ✅ Unavailable / OVERLAP (BK-1) | `[ ]` |
| T3 | 2026-12-01 13:30, 60, yes | Unavailable / ROOM_BLOCKED | ✅ Unavailable / ROOM_BLOCKED | `[ ]` |
| T4 | 2026-12-01 13:30, 0, no | Error / INVALID_DURATION | ✅ Invalid input / INVALID_DURATION | `[ ]` |
| T5 | 2026-12-01 13:30, 121, no | Error / INVALID_DURATION | ✅ Invalid input / INVALID_DURATION | `[ ]` |
| T6 | 2026-11-20 10:00, 60, no | Error / START_IN_PAST | ✅ Invalid input / START_IN_PAST | `[ ]` |
| T7 | 2026-12-01 10:30, 90, no | Available / AVAILABLE | ✅ Available / AVAILABLE | `[ ]` |
| T8 | bookings after T1–T7 | 3 bookings unchanged | ✅ unchanged (JSON compare) | `[ ]` |

Code-based evidence: automated `node --test` (`test-output.txt`) plus manual runs in Chromium at desktop and mobile widths, with no console errors.

## Task 06 — Engineering effort
| Phase | Code-based (min) | Low-code (min) |
|---|---|---|
| Setup | `[ ]` | `[ ]` |
| Implementation | `[ ]` | `[ ]` |
| Debugging | `[ ]` | `[ ]` |
| Testing | `[ ]` | `[ ]` |
| **Total** | `[ ]` | `[ ]` |

- Unresolved defects: code-based 0. Low-code `[ ]`.
- Review, export and versioning. Code-based: plain text files in Git, diffable and reviewable in pull requests. Low-code: changes are made in the Appsmith editor. Export is a large JSON file. Git sync exists but needs separate setup.
- **Measured vs impression.** Test counts and minutes are measured. Statements like "easier" or "faster to change" below are impressions and are marked as such.

## Comparison matrix
| Criterion | Code-based | Low-code (Appsmith) |
|---|---|---|
| Functional tests | 8 / 8 | `[ ] / 8` |
| Build and repair time | `[ ]` min | `[ ]` min |
| Customization | Full control over UI, validation and messages | Widgets are limited to their properties; custom logic still needs JS |
| Security controls | Owner controls everything: CSP, output encoding, no deps | Relies on platform auth and sharing settings; HTML in Text widgets must stay off |
| Versioning / portability | Git, runs anywhere as static files | JSON export runs only in Appsmith (cloud or self-hosted) |
| Ongoing cost | Free (GitHub Pages) | Free plan now; paid tiers for more users and features; vendor lock-in |

## Recommendation
For this small, rule-heavy feature, **code-based** is the better fit. The core of the feature is the overlap rule, and in Appsmith it still had to be written in JavaScript, so low-code saved effort only on the form UI. The code version is also fully testable automatically, diffable in Git, and portable. Low-code is reasonable for a quick internal prototype or an admin panel over an existing database. `[Adjust using your measured times.]`

## Task 07 — Security checklist
| Check | Code-based | Low-code |
|---|---|---|
| Input validation (injection) | ✅ Typed parsing; non-date and non-integer input rejected. No SQL or DB, so no SQL injection surface | `[ ]` Same JS validation; Datepicker and Number input add type limits |
| Output handling (XSS) | ✅ `textContent` only, plus a CSP meta tag with `script-src 'self'`. Test with `<script>` input → rejected as INVALID_START | `[ ]` Text widgets with HTML off; confirm by typing `<b>x</b>` into the Duration input |
| Permissions / public sharing | Public static page; no data beyond fictional bookings | `[ ]` App made public only because data is fictional; workspace roles default |
| Secrets | ✅ None in client code or repo | `[ ]` No datasources or API keys; export JSON checked for keys |
| Connector access | N/A | `[ ]` No datasources connected (least privilege) |
| SCA / dependencies | ✅ Zero runtime dependencies; Node only for tests | Platform updates are the vendor's job (Appsmith cloud); widget versions are not under our control |
| DAST (safe manual runtime) | ✅ Manual malicious-looking inputs in the browser on own local server; no errors | `[ ]` Same inputs on own deployed app only |
| Third-party scanning | Not performed: no authorization to scan Appsmith or GitHub infrastructure | Same |
| AI-generated code | Reviewed and verified by tests and browser runs | JS Object verified outside Appsmith against T1–T7 |

## AI-use reflection
`[Write 4–6 sentences in your own words. Points to cover:]` Claude (Opus 5.5) generated the code-based app, tests, Appsmith JS Object and this report skeleton. I checked them by running the tests and the 8 cases myself. The AI did not have access to Appsmith, so I built the low-code version by hand from its instructions. I filled in all times and low-code results myself. Risks I watched for: invented results, and code I did not understand. `[What did you learn / change?]`
