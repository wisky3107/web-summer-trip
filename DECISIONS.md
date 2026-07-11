# DECISIONS — locked choices (do not relitigate without an ADR)

> When a question is settled, write the answer here. The agent reads this at session start and respects
> it. This prevents the AI from re-opening settled debates or silently switching approaches.

| # | Date | Decision | Why | Scope |
|---|------|----------|-----|-------|
| 1 | 2026-07-11 | React + Next.js (App Router) | Best AI support; Vercel-native; vibe-web-director default | All app code |
| 2 | 2026-07-11 | TypeScript strict, no `any` | Project rule; type safety | All source files |
| 3 | 2026-07-11 | Tailwind CSS for styling | Fast iteration; migrate from inline CSS gradually | All UI |
| 4 | 2026-07-11 | React Context + hooks for state | No extra library; sufficient for trip planner | Client state |
| 5 | 2026-07-11 | Server components + API routes for data | Port existing Vercel serverless pattern | Data fetching |
| 6 | 2026-07-11 | No authentication (deferred) | Public family trip page | Auth |
| 7 | 2026-07-11 | No database (deferred) | Static trip data for now | Persistence |
| 8 | 2026-07-11 | Vercel for deployment | Already in use | Deploy |
| 9 | 2026-07-11 | Vitest + Playwright for testing | Fast unit + browser E2E | Tests |
| 10 | 2026-07-11 | pnpm as package manager | Disk-efficient, strict | Dependencies |
| 11 | 2026-07-11 | ESLint + Prettier | Standard tooling | Lint/format |
| 12 | 2026-07-11 | GitHub Actions for CI/CD | Lint + test on push | CI |
| 13 | 2026-07-11 | Vercel Analytics + Sentry for monitoring | Page views + error tracking | Production ops |
| 14 | 2026-07-11 | GitHub Issues for work tracking | Remote on wisky3107/web-summer-trip | Issue tracker |

## How to use
- **Write it when a decision is locked.** Grill sessions, `/setup-project`, and ADRs produce decisions — record the outcome here.
- **Agent rule:** before proposing an alternative approach, check DECISIONS.md. If the proposed change
  contradicts a locked decision, flag the conflict and ask whether to open an ADR to re-litigate.
- **ADR for contested changes:** if a locked decision needs revisiting, write a new ADR in `docs/adr/`
  documenting the tradeoff, then update this file.

## Rules for agents
- Locked decisions are NOT suggestions. They are the project's current constitution.
- If you find yourself about to propose Zustand when the decision says "Context + hooks", stop.
  Either follow the decision or ask if the user wants to open an ADR to change it.
- New decisions are added at the bottom. Old decisions are never deleted — they are struck through
  with `~~strikethrough~~` and a note pointing to the replacement decision.
