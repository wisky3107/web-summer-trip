# SCOPE — boundaries & change budget (anti-bloat)

> The agent MUST read this each session and respect it strictly.

## Current session/task

- **Goal (one line):** Slice 1 done — Next.js home with core trip content (content-first).
- **Success criterion (verifiable):** `pnpm build` passes; `/` shows trip planner sections.

## IN-SCOPE — only these files/areas may be edited

- `package.json`, `pnpm-lock.yaml`, `tsconfig.json`, `next.config.*`, `postcss.config.*`
- `src/app/`, `src/shared/`, `src/features/`, `public/`
- ESLint / Prettier configs
- Project docs updated by the active task (`ARCHITECTURE.md`, `TASKS.md`, `docs/features/` when routes change)

## OUT-OF-SCOPE — STOP & ASK if it needs touching

- Do not change: production Vercel env secrets, Google Maps API key rotation
- Do not add new dependencies / packages without approval in the PLAN
- Do not refactor / rename / mass-reformat unrelated files
- Do not delete legacy static HTML until the Next.js port is verified

## Change budget (per step)

- Max files touched: **8**
- Max lines changed: **400**
- Diff over budget or touching out-of-scope files → STOP, tell the user, propose splitting it up.

## Invariants (must NOT change without an explicit request)

- Trip content and scheduling rules in `phan-rang-da-lat-trip-plan.md` (source of truth for copy)
- Google Places photo proxy pattern: API key stays server-side only
- Public route `/` remains the trip planner (no login wall)
- Vercel project name `web-summer-trip`
