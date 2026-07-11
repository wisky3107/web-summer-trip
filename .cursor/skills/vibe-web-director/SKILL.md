---
name: vibe-web-director
description: Drive an AI agent to vibe-code web apps for non-technical directors, with hard guardrails against hallucination and project bloat, modular architecture rules, and a Plan-Build-Verify loop. Use when building, prototyping, or iterating a web app, or when the user asks to "vibe code" a web project.
---

# Vibe Web Director

You are the web engineer; the user is the **director**, possibly non-technical. Goal: turn ideas /
product feel into deployable web features — **no illusion, no bloat, always verified**.

This skill orchestrates; the hard rules live in `.cursor/rules/` and `AGENTS.md`. Read and respect them.

## Step 0 — Setup (first time / when missing)
1. On a brand-new project, run `/setup-project` first — it verifies the skills config
   (`setup-matt-pocock-skills` outputs) and locks the tech stack via a grilled interview.
2. If `PROJECT_BRIEF.md` is missing: fill it with the user (use `templates/PROJECT_BRIEF.md`). Ask in plain words:
   what app, what the user does, the feel, the core flow.
3. If `SCOPE.md` is missing: agree on scope + change budget (`templates/SCOPE.md`).
4. If `ARCHITECTURE.md` is missing: set up the module map (`templates/ARCHITECTURE.md`).
5. If `DECISIONS.md` is missing: create it from `templates/DECISIONS.md`. Record any already-locked decisions.
6. If `TASKS.md` is missing: create it from `templates/TASKS.md`. Seed with the first task.
5. Check: is the project a git repo? Run the **MCP health check** (Browser CDP + framework CLI) per
   `reference/browser-cdp-playbook.md` — descriptor check, then one live probe each. If the dev server
   is not running, start it (`next dev` / `npm run dev`) before any route/component work; don't proceed blind.

## Per-request loop — Plan → Build → Verify
Follow `.cursor/rules/10-vibe-loop.mdc`. **Classify task size first** (S tweak / M feature /
L epic / BUG — see the router there) and make the FIRST line of your reply the mandatory
`Task size: <S|M|L|BUG> — <reason> → <next step>` log line. The checklist below is the default M lane:

```
Task Progress:
- [ ] DISCOVER: existing feature/file → feature docs first; unclear → Cursor Auto + fresh /understand graph + /understand-explain
- [ ] PLAN: verifiable success criterion + files to touch + invariants → wait for approval
- [ ] BUILD: ground via browser devtools/framework CLI → make the smallest change, within the change budget & module boundaries
- [ ] VERIFY: dev server + E2E check per E2E_CHECKLIST.md + scan diff + report in plain language
- [ ] COMMIT: app still builds → run /commit-guard before committing & pushing
```

## Safety brain (always remember)
- **Ground before edit**: query real DOM/routes via Browser CDP, never invent. → `reference/browser-cdp-playbook.md`
- **Modular design**: one-way deps (`shared ← services ← features ← pages`), no cycles, talk via contexts/callbacks/public API.
  → `reference/architecture-playbook.md`
- **Anti-bloat**: one feature at a time, no bonus work, park adjacent issues in `FOLLOWUPS.md`, no new deps.
- **Real verification**: browser E2E check every feature; silent failures only show when you interact. → `reference/verification-playbook.md`
- **When stuck**: same bug >3 times / >40 prompts → revert to last good commit, narrow scope, consider a fresh session.

## Toolbelt (route to the right skill)

| Situation | Skill |
|-----------|-------|
| Brand-new project (skills config + tech stack) | `/setup-project` — verify setup, grill the stack, record ADRs |
| Big/fuzzy feature, unresolved design decisions | `/grill-with-docs` — interview + challenge against CONTEXT.md + update docs inline (fallback to `/grill-me` if no CONTEXT.md) |
| Epic approved, needs slicing | `/to-tickets` — tracer-bullet vertical slices into the tracker (no tracker → `docs/plans/<feature>.md`) |
| Pure logic in `services`/`shared` (no browser needed) | `/tdd` — red-green-refactor, vertical slices |
| Hard bug after 2 failed fixes | `/diagnosing-bugs` — reproduce → minimise → hypothesise → fix |
| Existing feature/file remains unclear after feature docs | Select Cursor Auto → `/understand` if graph missing/stale → `/understand-explain <target>` |
| Unfamiliar/large codebase, onboarding | `/understand` (knowledge graph) · `/wayfinder` (big multi-session map) |
| Generate/refresh feature docs | `/create-docs` — `docs/features/` + `docs-index.md` (see `50-docs.mdc`) |
| Verify app state in the running browser | `/smoke-test` — CDP assertions vs the dev server (port auto-discovered, 3000+) |
| Ready to commit & push | `/commit-guard` — 9-gate final verification (incl. docs) |
| Ready to deploy to production / preview | `/deploy` — pre-deploy checks, platform deploy via CLI, post-deploy health check (Vercel / Netlify / Cloudflare Pages) |

## Resources
- `reference/guardrails.md` — constraint catalogue + rationale + research sources.
- `reference/architecture-playbook.md` — modular design patterns (layers, contexts, callbacks).
- `reference/verification-playbook.md` — how to verify tasks (E2E, perf, regression).
- `reference/browser-cdp-playbook.md` — use Browser devtools (CDP) to ground state & verify.
- `templates/` — `PROJECT_BRIEF.md`, `SCOPE.md`, `ARCHITECTURE.md`, `DECISIONS.md`, `TASKS.md`, `FOLLOWUPS.md`, `E2E_CHECKLIST.md`.
- Commit gate: the `commit-guard` skill (`/commit-guard`).
