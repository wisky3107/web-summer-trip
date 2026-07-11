# Verification Playbook — browser E2E verification methodology

How the agent verifies web app changes using browser-based E2E (Playwright) and runtime CDP checks.

## Verification gates (by change type)

### Route/page change
1. Dev server running? (`npm run dev`)
2. `tsc --noEmit` clean?
3. Page loads at the expected URL (no 404, no runtime error in console)?
4. Network tab: API calls succeeding? No CORS errors?
5. Responsive: check at mobile (375px), tablet (768px), desktop (1280px)?

### Component change (new/modified UI)
1. Component renders without console error?
2. All variants render (primary/secondary, loading/empty/error states)?
3. Interactive: click, type, submit → expected behavior?
4. Accessibility: `tab` order correct? Focus visible?
5. No layout shift on state change (CLS check)?

### Data/API change
1. API endpoint returns expected status and shape?
2. Loading state appears while fetching?
3. Error state renders when API fails (network offline or 500)?
4. Empty state renders when data is `[]` or `null`?
5. Cache invalidation works (refetch after mutation)?

### Auth change
1. Unauthenticated user redirected to login?
2. Authenticated user sees protected content?
3. Token refresh works (no silent 401)?
4. Logout clears session and redirects?

### Config/deploy change
1. `npm run build` succeeds (production build check)?
2. Environment variables loaded correctly?
3. Static assets served (CSS, JS, images, fonts)?
4. Middleware (redirects, rewrites) working?

## Regression cadence
- After ~5 commits: full smoke test (login → core flow → logout)
- After a new route group: verify navigation between groups
- Before any deploy: production build + E2E checklist pass

## Performance guardrails (no hard FPS budget — web equivalent)
- First Contentful Paint (FCP) < 1.5s on desktop
- Largest Contentful Paint (LCP) < 2.5s
- No layout shift (CLS < 0.1)
- No blocking network requests (use `async`/`defer` for scripts)
- Code splitting: dynamic `import()` for heavy features (charts, editors, maps)
- Image optimization: Next.js `<Image>` with `width`/`height` + lazy loading

## When a verification fails
1. **First failure:** Read the error. Is it a known pattern? Fix directly.
2. **Second failure on same bug:** `/diagnosing-bugs` — reproduce → minimise → hypothesise → fix → re-test.
3. **Third failure:** Revert to last good commit. Narrow scope. Re-plan.
