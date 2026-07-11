# DECISIONS — locked choices (do not relitigate without an ADR)

> When a question is settled, write the answer here. The agent reads this at session start and respects
> it. This prevents the AI from re-opening settled debates or silently switching approaches.

| # | Date | Decision | Why | Scope |
|---|------|----------|-----|-------|
| 1 | (e.g.) 2026-06-25 | Auth via NextAuth.js (OAuth + sessions) | Batteries-included, handles CSRF, most AI models know it well | All auth flows |
| 2 | (e.g.) 2026-06-25 | pnpm as package manager | Disk-efficient, strict, fast; selected in tech-stack grill | All dependency management |
| 3 | (e.g.) 2026-06-25 | Tailwind for styling | Dominant in vibe-coding, no CSS-file sprawl, AI models generate it cleanly | All UI |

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
