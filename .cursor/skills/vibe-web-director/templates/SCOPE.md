# SCOPE — boundaries & change budget (anti-bloat)

> The agent MUST read this each session and respect it strictly.

## Current session/task
- Goal (one line):
- Success criterion (verifiable):

## IN-SCOPE — only these files/areas may be edited
- `src/...`
- (list explicitly)

## OUT-OF-SCOPE — STOP & ASK if it needs touching
- Do not change: (e.g.) auth system, database schema, project config, CI/CD
- Do not add new dependencies / packages
- Do not refactor / rename / mass-reformat

## Change budget (per step)
- Max files touched: **___** (suggested ≤ 3)
- Max lines changed: **___** (suggested ≤ 150)
- Diff over budget or touching out-of-scope files → STOP, tell the user, propose splitting it up.

## Invariants (must NOT change without an explicit request)
- (e.g.) current route structure; API response shapes; component public props; env variable names.
