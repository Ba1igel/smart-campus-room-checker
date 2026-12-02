# Smart Campus Room Availability Checker

Small web app that tells a student whether fictional Room B-204 is free for a chosen start time and duration.
All data is fictional. There is no backend, database or secret.

## Setup

Requirements: Node.js 18+ (for tests) and any static file server (Python 3 is used below).

```bash
git clone https://github.com/Ba1igel/smart-campus-room-checker.git
cd smart-campus-room-checker
```

No `npm install` is needed: the project has no dependencies.

## Run the app

```bash
python -m http.server 8000
```

Open http://localhost:8000. The page uses ES modules, so it must be served over HTTP, not opened as a file.

## Run the tests

```bash
npm test
```

This runs `node --test tests/*.test.mjs`: acceptance tests T1–T8 for AC1–AC6, plus regression tests.

## Project layout

| Path | What it is |
|---|---|
| `index.html`, `styles.css` | UI |
| `src/validation.js` | Input validation (AC1, AC2, AC6) |
| `src/availability.js` | Availability decision and user messages (AC3–AC5) |
| `src/data.js` | Fictional room and bookings (read-only) |
| `tests/` | Node test runner tests |
| `lowcode/` | Appsmith version from Practice #12 |
| `practice13/` | Practice #13 workflow evidence: issues, PR, reviews, AI review with verification, agent plan, report |
| `AGENTS.md` | Rules for AI agents and maintainers working on this code |

## Workflow

Every change starts from an issue, goes to its own branch (`fix/...`, `feat/...`), is opened as a pull
request and is merged only after tests pass and a teammate approves it. Nobody pushes directly to `main`.
