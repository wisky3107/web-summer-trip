---
name: setup-project
description: One-time bootstrap for a new web vibe-coding project. Runs setup-matt-pocock-skills itself when its config (Agent skills block + docs/agents/) is missing, then runs a grill-me interview to lock the tech stack with a recommended default for every question, and records decisions into docs/adr/, CONTEXT.md (domain language), PROJECT_BRIEF.md and ARCHITECTURE.md. Use when starting a new project, when the user says "setup project", "init project", or "choose tech stack", or before the first feature is built.
---

# Setup Project

One-time bootstrap, run before the first feature. Three phases, in order.

## Phase 1 — Verify & run skills config

Check for the **outputs** of `/setup-matt-pocock-skills` (not the skill folder):

- [ ] `## Agent skills` block in `AGENTS.md` (or `CLAUDE.md` if that's the one in use)
- [ ] `docs/agents/issue-tracker.md`
- [ ] `docs/agents/triage-labels.md`
- [ ] `docs/agents/domain.md`

If anything is missing, **run the setup yourself, now** — do not merely suggest it:

1. Read `.cursor/skills/setup-matt-pocock-skills/SKILL.md` with the Read tool and follow it
   end-to-end. (That skill is marked `disable-model-invocation`, so it never auto-loads —
   reading the file explicitly is the only way to execute it. This is mandatory, not optional.)
2. It is interactive (issue tracker / labels / domain docs): walk the user through its
   questions; never scaffold its files silently with invented answers.
3. Do not start Phase 2 until it completes or the user explicitly says "skip".

## Phase 2 — Tech stack grill (via `/grill-me`)

Run a grill-me interview about the tech stack: **one question at a time**, and ALWAYS lead
with a recommended answer plus a one-line why. Explore the repo first — never ask what the
repo can answer (framework version from `package.json`, existing folders,
`PROJECT_BRIEF.md` answers).

Cover every row; skip rows already answered by the repo or `PROJECT_BRIEF.md`:

| Topic | Recommended default (lead with this) |
|-------|--------------------------------------|
| Framework | React + Next.js (App Router) — most popular, best AI support, TypeScript-first |
| Language | TypeScript strict, no `any` (already required by `20-web.mdc`) |
| Styling | Tailwind CSS — dominant in vibe-coding, fast iteration, no CSS-file sprawl |
| State management | React Context + hooks — no extra library needed for most apps |
| Data fetching | Server components (Next.js) for initial data; SWR or TanStack Query if client-side fetching needed |
| Authentication | NextAuth.js — handles OAuth, sessions, CSRF; batteries-included |
| Database | Prisma + PostgreSQL — type-safe ORM, migrations, best AI tooling support |
| Deployment | Vercel — zero-config Next.js deploy, preview branches, CDN |
| Testing | Vitest (unit) + Playwright (E2E) — fastest in JS ecosystem, colocated `.spec.ts` files |
| Package manager | pnpm — disk-efficient, strict, fast |
| Linting/formatting | ESLint + Prettier — standard web tooling, wide AI model knowledge |
| CI/CD | GitHub Actions — free for public repos, deep Vercel/Playwright integration |
| Monitoring | Vercel Analytics (frontend) + Sentry (errors) |

Push back if the user picks something that conflicts with an existing rule
(e.g. a state library that adds complexity without a clear use case) — name the conflict, then defer.

## Phase 3 — Record decisions

- [ ] Write `docs/adr/0001-tech-stack.md` — one ADR with each decision + why
      (one extra ADR per contested decision worth its own record).
- [ ] **Create `CONTEXT.md` at the repo root** (format: `grill-with-docs/CONTEXT-FORMAT.md`).
      Seed it from the grill answers: app-specific terms only (e.g. **Dashboard**, **Invoice**,
      **Core flow**, feature names like **useTaskList**), each with a 1–2 sentence definition
      and an `_Avoid_` list. Skip generic programming terms. This file is what `/grill-with-docs`,
      `/diagnosing-bugs`, and `/tdd` read for domain language — without it they fly blind.
- [ ] **Create `DECISIONS.md`** (from `templates/DECISIONS.md`). Seed it with every locked
      decision from the grill session. This is the project's constitution — the agent reads it
      at session start and must not silently reverse settled choices.
- [ ] **Create `TASKS.md`** (from `templates/TASKS.md`). Seed the Next column with the first
      feature from `PROJECT_BRIEF.md`. This is the active work queue that survives session resets.
- [ ] Sync `PROJECT_BRIEF.md` (target platform / tech) and `ARCHITECTURE.md` (layers)
      if any answer changed them.
- [ ] Park deferred topics in `FOLLOWUPS.md` — do not leave open decisions implicit.
- [ ] Summarize to the user in plain language: decided / deferred / what happens next
      (first feature goes through `/vibe-web-director`).

## Rules

- This skill configures; it does not build features or install dependencies beyond
  what a decision explicitly requires (each install still passes `00-guardrails.mdc` rule 10).
- Re-running is safe: re-verify Phase 1, re-grill only unanswered or changed topics,
  and update the existing ADR rather than duplicating it.
