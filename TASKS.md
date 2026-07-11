# TASKS — active work tracker (done / in-progress / next)

> Repo-persisted session memory. The agent reads this at session start and writes updates back at the end.

## In-Progress (one item only — finish before starting another)

| # | Task | Files | Success criterion | Status |
|---|------|-------|-------------------|--------|
| — | _(empty)_ | — | — | — |

## Next (priority order)

| Priority | Task | Why next? | Depends on |
|----------|------|-----------|------------|
| 1 | Port `api/place-image` to Next.js route handler | Place photos on cards | Catalog |
| 2 | Port Leaflet day map + point toggles | Route visualization | Catalog coords (add next) |
| 3 | Port checklist with localStorage | Prep checklist UX | Slice 1 |
| 4 | Link itinerary IDs → place/hotel anchors | Cross-nav like legacy HTML | Places browser |
| 5 | Add Vitest + Playwright smoke test for `/` | Locked testing stack | Core page stable |

## Done

| # | Date | Task | Commit |
|---|------|------|--------|
| 1 | 2026-07-11 | `/setup-project` + Slice 1 Next.js trip home | `cc72276` |
| 2 | 2026-07-11 | Slice 2: places/hotels tabs + filters | _(uncommitted)_ |
