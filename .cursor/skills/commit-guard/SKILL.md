---
name: commit-guard
description: Re-verify web app code one last time before actually committing and pushing. Runs scope, architecture, dependency-integrity, static-analysis and E2E gates, then commits with a clear message and pushes only after confirmation. Use whenever the user is about to commit, asks to commit, or asks to push changes.
---

# Commit Guard

A final verification gate that runs BEFORE `git commit` and BEFORE `git push`. It catches scope creep,
silent failures, broken module boundaries, leftover debug code, and unverified claims that slipped through.
Do not commit until every gate passes. Never push until commit succeeded and the user confirms.

## Gate workflow

Copy this checklist and work top to bottom. If any gate fails, STOP, fix it, and re-run from that gate.

```
Commit Guard:
- [ ] 1. SCOPE        diff stays inside SCOPE.md (files + change budget)
- [ ] 2. ARCHITECTURE no new cycles / upward deps; ARCHITECTURE.md updated if a module changed
- [ ] 3. DEPENDENCIES no orphaned imports; lockfile synced; no raw-edited config files
- [ ] 4. STATIC       typecheck + lint clean; no debug logs, no TODO/placeholder, no secrets
- [ ] 5. BEHAVIOR     dev server builds and the affected feature passes E2E_CHECKLIST.md
- [ ] 6. DOCS         feature/route changed → docs/features updated via /create-docs in this commit
- [ ] 7. MESSAGE      commit message describes user-facing behavior
- [ ] 8. COMMIT       commit, then show git status
- [ ] 9. PUSH         push ONLY after the commit succeeded and the user confirms
```

### 1. SCOPE
- Run `git status` and `git --no-pager diff --stat`.
- Every changed file must be inside `SCOPE.md` IN-SCOPE; reject/ revert anything out-of-scope.
- Diff must respect the change budget (max files / max lines). If it exceeds, split into smaller commits.

### 2. ARCHITECTURE
- Confirm no new cross-module dependency points UP a layer and no cycle was introduced
  (see `.cursor/skills/vibe-web-director/reference/architecture-playbook.md`).
- If a module or a cross-module dependency was added/changed, `ARCHITECTURE.md` is updated.

### 3. DEPENDENCIES (dependency integrity)
- Every import resolves to an existing file — no broken imports (check via `tsc --noEmit`).
- `package-lock.json` / `yarn.lock` / `pnpm-lock.yaml` is staged alongside any `package.json` change.
- No hand-edited config files (`package-lock.json`, lockfiles, `.next/`, build output).
- No unused placeholder components or stray generated files staged.

### 4. STATIC
- TypeScript: run `npx tsc --noEmit` (or the project's typecheck). No new errors, no new `any`.
- Lint: run the project's linter if present. Fix violations.
- Remove all `console.log` / debug statements and any `// TODO` / placeholder left from this change.
- No secrets, API keys, or large binaries staged.

### 5. BEHAVIOR
- The project builds (`npm run build` / `next build`). The feature touched in this change passes its
  `E2E_CHECKLIST.md` checklist (happy path + relevant edge cases). Do not claim it works without an actual run.
- **Smoke suite** (if `scripts/smoke/checks/` exists): run `/smoke-test`. All checks must PASS.
  Dev server not running (no listening port 3000..3010 whose page returns this project's HTML —
  see port discovery in `browser-cdp-playbook.md`) → ask the director once to start the dev server;
  if declined, record "smoke skipped — dev server not running" in the report and rely on manual E2E.
- **Regression pass** (`E2E_CHECKLIST.md` § Regression) when any of these is true: the diff touches
  `shared/` or `services/` · ~5 commits since the last pass · this run ends in a push.
  Replay the main core flow once — old features breaking silently is the failure this catches.

### 6. DOCS
- If this change adds or alters a **feature, route, API endpoint, or data flow** that
  `docs/features/` documents (or should document): run `/create-docs` NOW — refresh the affected
  feature doc(s) + `docs-index.md` — and stage them with this commit. Docs are part of the
  deliverable (`50-docs.mdc`), not follow-up work.
- Pure tweaks with no behavior/flow change (constants, copy, style swaps): state explicitly
  "no doc update needed because …" — don't skip silently.

### 7. MESSAGE
- Write a concise message focused on what the user sees / what changed and why, e.g.
  `feat(auth): add sign-up form with email validation and redirect to dashboard`.

### 8. COMMIT
- Stage only the in-scope files, commit, then run `git status` to confirm success.
- If a pre-commit hook modifies files, review them and include in a NEW commit (do not blindly amend).

### 9. PUSH
- Push only after the commit succeeded AND the user confirms they want to push.
- Never force-push to a shared branch. Never push secrets.

## Notes
- This skill VERIFIES; it does not change app logic. If a gate reveals a bug, hand back to the
  Plan → Build → Verify loop, fix, then re-run Commit Guard.
- If checks are unavailable for this project (no tsc/linter), say so explicitly and fall back to
  build + E2E check + diff review rather than skipping the gate silently.
