# TASKS — active work tracker (done / in-progress / next)

> Repo-persisted session memory. The agent reads this at session start and writes updates back at the end.
> This survives context resets, model swaps, and tool changes. Keep it current and short.

## In-Progress (one item only — finish before starting another)

| # | Task | Files | Success criterion | Status |
|---|------|-------|-------------------|--------|
| 1 | (e.g.) Add sign-up form | `src/app/(auth)/signup/` | form validates → redirects to /dashboard | started, 2/4 files done |

## Next (priority order, grab the top one when In-Progress is empty)

| Priority | Task | Why next? | Depends on |
|----------|------|-----------|------------|
| 1 | (e.g.) User settings page | Blocks dashboard feature | sign-up form |
| 2 | (e.g.) Dark mode toggle | Quick win, requested | — |

## Done (this session)

| # | Date | Task | Commit |
|---|------|------|--------|
| 1 | 2026-06-25 | Setup project + install deps | `abc1234` |

## How to use
- **One In-Progress at a time.** Finish, commit, move from In-Progress to Done, promote the top Next item.
- **Agent responsibility:** at session start, read TASKS.md and resume In-Progress or start Next.
  At session end, update statuses and commit.
- **Director responsibility:** reprioritize Next list; nothing starts without being on this list.
- **Never fold adjacent work into the current task** — park it as a new Next entry instead.
