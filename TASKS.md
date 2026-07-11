# TASKS — active work tracker (done / in-progress / next)

> Repo-persisted session memory. The agent reads this at session start and writes updates back at the end.
> This survives context resets, model swaps, and tool changes. Keep it current and short.

## In-Progress (one item only — finish before starting another)

| # | Task | Files | Success criterion | Status |
|---|------|-------|-------------------|--------|
| — | _(empty)_ | — | — | — |

## Next (priority order, grab the top one when In-Progress is empty)

| Priority | Task | Why next? | Depends on |
|----------|------|-----------|------------|
| 1 | Port places/hotels tabs + filters from legacy HTML | Core browse UX | Slice 1 |
| 2 | Port `api/place-image` to Next.js route handler | Google Maps photos | Slice 1 |
| 3 | Port Leaflet day map + point toggles | Route visualization | Places data |
| 4 | Port checklist with localStorage | Prep checklist UX | Slice 1 |
| 5 | Add Vitest + Playwright smoke test for `/` | Locked testing stack | Core page stable |

## Done (this session)

| # | Date | Task | Commit |
|---|------|------|--------|
| 1 | 2026-07-11 | `/setup-project` — agent config + tech stack grill + project docs | _(uncommitted)_ |
| 2 | 2026-07-11 | Slice 1: Next.js bootstrap + mobile-first trip home | _(uncommitted)_ |

## How to use

- **One In-Progress at a time.** Finish, commit, move from In-Progress to Done, promote the top Next item.
- **Agent responsibility:** at session start, read TASKS.md and resume In-Progress or start Next.
  At session end, update statuses and commit.
- **Director responsibility:** reprioritize Next list; nothing starts without being on this list.
- **Never fold adjacent work into the current task** — park it as a new Next entry instead.
