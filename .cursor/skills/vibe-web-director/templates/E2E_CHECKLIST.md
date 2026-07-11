# E2E CHECKLIST — verification checklist per feature

> Silent failures that "look like they run" only show when you test in the browser. Run this AFTER EACH change, before saying "done".

## For the feature just built: ____________________

### Pre-flight sync (agent does this BEFORE anyone tests)
- [ ] Dev server reloaded: `next dev` / `npm run dev` is running the latest code
- [ ] `tsc --noEmit` passed — no TypeScript errors
- [ ] `npm run lint` passed — no lint warnings
- [ ] Browser console clean — no runtime errors on page load

### Success criteria (copied from the PLAN)
- [ ] (e.g.) Click "Sign Up" → form validates, redirects to /dashboard, user name shown in header

### Happy path
- [ ] Run the main scenario; result matches the criteria
- [ ] No new errors/warnings in the browser console
- [ ] Network tab: API calls succeed (no 4xx/5xx)

### Edge cases (pick the relevant ones)
- [ ] Rapid / repeated input (double-click, fast typing)
- [ ] Empty state (no data, first visit)
- [ ] Loading state (skeleton or spinner while fetching)
- [ ] Error state (API down, validation failure, 404)
- [ ] Auth edge cases (expired token, unauthenticated access)
- [ ] Different screen sizes (mobile 375px, tablet 768px, desktop 1280px)

### Surface area (anti-bloat)
- [ ] Diff matches expectations (file count, line count, paths)
- [ ] No files touched outside `SCOPE.md`
- [ ] No dependency added outside the plan

### Architecture
- [ ] No new upward dependency or cycle (see `ARCHITECTURE.md`)
- [ ] `ARCHITECTURE.md` updated if a module/cross-dependency changed
- [ ] New props/contexts use typed interfaces (no `any`)
- [ ] No state duplicated into a second module (single source of truth held)

### Regression (replay the core flow)
> Old features break silently while you build new ones. Run this section when ANY of these is true:
> the change touched `shared/` or `services/` · ~5 commits since the last regression pass · about to push.

- [ ] Run the main core flow (`PROJECT_BRIEF.md` §3) once, start → end
- [ ] Previously built features still behave (login, navigation, data display, forms)
- [ ] No new errors/warnings in the console during the full run
- [ ] Note the commit hash of this pass (so "~5 commits" is countable next time)

### Close out
- [ ] Reported to the user in plain language (what it does / how tested / what's uncertain)
- [ ] Committed via `/commit-guard` (app still builds)
