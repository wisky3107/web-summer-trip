---
name: smoke-test
description: Run automated state assertions against the running web dev server (localhost 3000+, port auto-discovered and title-verified) via Browser MCP CDP, catching silent failures that manual E2E checks miss. Reads check files from scripts/smoke/checks/, executes each in the browser page, compares expected vs actual, and reports PASS/FAIL with screenshots. Use before committing features/systems changes, when commit-guard gate BEHAVIOR requires it, or when the user says "smoke test", "run checks", or "verify the app state".
---

# Smoke Test

Agent-driven assertion suite against the **running dev server**. You are the runner: read each check
file, execute its snippet via `browser_cdp` → `Runtime.evaluate`, compare to `expected`, report.

Transport details, dead ends, and the canonical session flow:
`../vibe-web-director/reference/browser-cdp-playbook.md`. Follow it exactly.

## Check files

Live in `scripts/smoke/checks/`, ordered by filename (`00-boot.check.js` runs first).
Each is a plain JS file with a header comment + one IIFE snippet:

```javascript
// CHECK: login-redirects
// EXPECT: { "redirected": true, "path": "/dashboard" }
// NOTE: assumes unauthenticated session; wait 500ms after navigation
(() => { /* snippet returning a JSON-comparable value */ })()
```

- `CHECK` — id shown in the report.
- `EXPECT` — JSON the snippet's return value must deep-equal. Use `"EXPECT-MATCH"` with a partial
  object when only some keys matter (e.g. `{ "errors": 0 }` ignores other fields).
- `NOTE` — execution hints (async waits, ordering, prerequisites).

## Run protocol

```
Smoke Run:
- [ ] 1. PRE-FLIGHT  dev server running? Check `npm run dev` / `next dev` is active.
- [ ] 2. BUILD       `npm run build` or `tsc --noEmit` — no compile errors.
                     → Browser console: NO runtime errors on page load (this is
                     the ONLY step that checks compile-time errors).
- [ ] 3. PORT CHECK  port discovery: scan listening ports 3000..3010,
                     verify page title or <meta> content matches THIS project.
                     Found → cache as <PORT> for steps 4-7. Not found → ask the director ONCE
                     to start the dev server, then re-scan.
- [ ] 4. LOCK+LOAD   [Browser MCP] navigate to the page, wait for full load.
                     Sanity check: `document.readyState === 'complete'` and
                     no React error boundary triggered. If errors, wait once more, re-check.
- [ ] 5. EXECUTE     for each scripts/smoke/checks/*.check.js in filename order:
                     Runtime.evaluate (returnByValue: true) → deep-compare vs EXPECT
                     → on mutating checks, screenshot after the action
- [ ] 6. CONSOLE     [Browser MCP] check console for errors — zero 'error' entries produced by
                     the checks (runtime logs live in the browser console)
- [ ] 7. UNLOCK      [Browser MCP] close or release the tab
- [ ] 8. REPORT      table: check id · PASS/FAIL · expected vs actual (on FAIL) · screenshots
```

Rules:
- A FAIL stops the commit (`/commit-guard` gate BEHAVIOR) but NOT the run — execute remaining
  checks so the report is complete.
- Never mark a check PASS without an actual `Runtime.evaluate` round-trip. No imagined results.
- If a snippet errors (element not found, app not loaded), report ERROR with the message —
  an ERROR is a FAIL for gating purposes.
- Checks must leave the app in a resettable state; if a check mutates beyond reset
  (e.g. submits a one-time form), its NOTE must say so and it runs LAST.

## Report format

```
SMOKE  3 checks · 2 PASS · 1 FAIL                    (run 2026-06-25 15:20)
  ✓ login-redirects
  ✓ dashboard-loads
  ✗ signup-validates
      expected: { "errors": ["Email is required"] }
      actual:   { "errors": [] }
      hint: is the form's onSubmit handler returning early?
  console: 0 errors during checks · build: clean
```

Then one plain-language line for the director, e.g.
"App builds clean but sign-up form isn't showing validation errors — don't commit yet."

## Growing the suite

When a feature passes its `E2E_CHECKLIST.md` and gets committed, add ONE check that pins its core
behavior (the success criterion from the PLAN, translated to a snippet). Template checks to
copy from: `templates/` in this skill folder. Keep checks ≤ 30 lines; one behavior per check.
