# Task #08: Background-agent task design (hypothetical) for Issue #2

## Task given to the agent
> Add a regression test for a 121-minute request in Smart Campus Room Availability Checker (Issue #2).
> Work on a new branch `agent/issue-2-regression-121`. Use only the fictional data in `src/data.js`.
> Return: the branch, a diff, the full `npm test` output and a pull-request description. Do not merge.

## Boundaries
| Item | Allowed | Forbidden |
|---|---|---|
| Files it may **read** | whole repository | anything outside the repo, home folder, `.env*` |
| Files it may **edit/create** | `tests/**` only | `src/**`, `src/data.js`, `index.html`, CI config, `.gitignore`, `package.json` |
| Commands | `git checkout -b`, `git add tests/`, `git commit`, `git push origin agent/*`, `npm test`, `node --test` | `git push origin main`, `git push --force`, `npm install`/new packages, `curl`/network calls, deploy scripts |
| Runtime / sandbox | Isolated cloud sandbox or container, Node 18+, fresh clone, no network except GitHub for push | Access to production, real booking data, other repositories |
| Secrets | none needed, none given | reading or printing tokens, keys, `.env` |
| GitHub permissions | token scoped to this repo: contents write on `agent/*` branches, open PR | merge, admin, branch-protection changes, workflow edits |
| Time / size limit | 30 min, diff ≤ 100 lines | — |

## Required output
1. Branch `agent/issue-2-regression-121`
2. Diff (tests only)
3. `npm test` log showing all tests pass, plus the new test failing on the old code if reverted
4. PR into `main` with "Closes #2", what was tested, and risks

## Human approval gate
1. Reviewer checks that the diff touches only `tests/`.
2. Reviewer runs `npm test` locally on the branch and compares with the agent's log.
3. Reviewer confirms the test asserts the message text, not only the reason code.
4. At least one human approval on the PR; branch protection blocks merge without it.
5. Only a human clicks **Merge**. The agent never deploys.

## Rollback
- Before merge: close the PR and delete the `agent/*` branch. `main` is untouched.
- After merge: `git revert <merge-commit>` in a new PR, reviewed the same way. No force-push to `main`.
- If the agent touched forbidden files or leaked anything: revoke its token, delete the branch, record the incident in the issue.
