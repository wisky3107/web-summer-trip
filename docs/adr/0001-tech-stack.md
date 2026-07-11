# ADR-0001: Tech stack

**Status:** Accepted  
**Date:** 2026-07-11  
**Context:** One-time `/setup-project` grill. Repo was static HTML on Vercel; migrating to the vibe-web-director Next.js stack.

## Decisions

| Area | Choice | Rationale |
|------|--------|-----------|
| Framework | React + Next.js (App Router) | Best AI tooling; matches vibe-web-director template; Vercel-native |
| Language | TypeScript (strict, no `any`) | Project rule; type safety for AI-generated code |
| Styling | Tailwind CSS | Fast iteration; migrate from existing inline CSS gradually |
| State | React Context + hooks | Lean; sufficient for trip planner UI state |
| Data fetching | Server components + API routes | Port existing `api/place-image.js` to Next.js route handlers |
| Authentication | None (deferred) | Public family trip page; no login needed yet |
| Database | None (deferred) | Trip data in static files/JSON for now |
| Deployment | Vercel | Already deployed; zero-config Next.js |
| Testing | Vitest + Playwright | Fast unit tests; browser E2E for trip page |
| Package manager | pnpm | Disk-efficient, strict resolution |
| Lint / format | ESLint + Prettier | Standard web tooling |
| CI/CD | GitHub Actions | Lint + test on push; integrates with Vercel previews |
| Monitoring | Vercel Analytics + Sentry | Page views + production error tracking |

## Consequences

- Requires a one-time migration from static HTML to Next.js (not a greenfield scaffold).
- Auth and database are explicitly out of scope until a follow-up ADR.
- Google Maps place-photo API stays server-side (route handler), not exposed to the client.

## Deferred (see `FOLLOWUPS.md`)

- NextAuth.js if private editing or accounts are needed
- Prisma + PostgreSQL if live collaborative editing is needed
- Sentry DSN setup and Vercel Analytics enablement during first deploy slice
