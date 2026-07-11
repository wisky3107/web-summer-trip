# Guardrails — constraint catalogue + rationale (with research sources)

This document explains *why* each rule exists, based on 2026 field research of the vibe-coding community.

## Context: three recurring failures

1. **The 70% problem (Addy Osmani).** AI does 70% fast, then the final 30% is diminishing returns — each fix
   breaks something else. The demo (layout, buttons, happy path) is ~20% of real code; the other 80% is error
   handling, edge cases, and state management — exactly where AI is weakest.
2. **Silent failures (Columbia DAPLab, 15+ apps, 5 agents: Cline/Claude/Cursor/Replit/V0).** Nine repeating
   failure patterns; the worst are error handling + business logic, *dangerous because the code runs without
   errors but doesn't do what was asked*. Form validation not triggering, auth redirects broken — only caught
   by **browser testing**.
3. **Bloat & drift.** RLHF trains models to "leave it better than they found it" → scope expands without bound
   unless explicitly bounded. Past ~3,000 lines the AI forgets conventions; past ~10,000 lines vibe coding breaks.
   Much of this is really **coupling**: tangled modules are what the AI loses track of.

**Crucial consequence:** memory/rule files do **not** enforce themselves — DAPLab found agents can disregard them
("these files just add text, they are not enforced"). So the real safety layer is the **human verification loop**
(commit, browser E2E check, diff scan) plus **clean module boundaries** that keep each change local.

## A. Anti-illusion

| Rule | Why |
|------|-----|
| Ground via Browser devtools / framework CLI before editing | Prevents invented components/routes/APIs; work on the app's real state |
| Plan-first (describe before code) | Catches the most expensive mistakes early: wrong abstraction, wrong boundary, too-wide scope |
| No unverified claims | Silent failures "look like they run"; only a browser check reveals them |
| Don't trust self-summary | An agent's summary often diverges from the real diff |
| Name invariants | Agents quietly drop error handling they consider "redundant" |
| 70%-problem reality check for the user | Users also get illusions of "almost done" — set correct expectations |

## B. Anti-bloat

| Rule | Why |
|------|-----|
| One feature at a time, smallest piece that runs | Keeps size within what the AI can track; easy to review |
| Change budget (max file/line) | "Diff 10x bigger than expected → reject" costs 10 seconds, prevents disasters |
| No bonus refactor/rename/format | Scope creep disguised as "while I'm here improvements" |
| Adjacent issues → FOLLOWUPS.md | Lets the agent surface nearby issues without expanding scope |
| No new dependency unless approved | Dependency sprawl raises maintenance & upgrade risk |
| Reject too-large edits | Keeping reviews to a minute keeps your ability to spot bugs |

## C. Modular architecture (keeps the project from tangling)

| Rule | Why |
|------|-----|
| One module, one responsibility | Limits blast radius of each change |
| One-way dependency direction (`shared ← services ← features ← pages`) | Prevents upward coupling that makes everything interdependent |
| No dependency cycles | Cycles make modules impossible to change or reason about independently |
| Talk via public API / contexts / callbacks, not internals | Decoupling so a change in one module doesn't ripple everywhere |

> See `architecture-playbook.md` for patterns (context providers, callback props, interface-based inversion) and anti-patterns.

## Sources
- The 70% problem — Addy Osmani.
- Columbia DAPLab study (9 failure patterns, silent failures).
- "Vibe Coding: The Complete Guide 2026" (SurePrompts): plan-first, minimum diff, named invariants, test-after-every-change, diff scan.
- AI Tools Guidebook / Claude Lab: editable-file list, FOLLOWUPS.md, audit diff don't trust self-summary.
- StraySpark / Sorceress / GameDev AI Hub → adapted to web: 3k/10k line thresholds, commit each step, E2E verify, revert when stuck.
