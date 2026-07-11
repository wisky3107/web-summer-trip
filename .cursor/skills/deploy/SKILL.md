---
name: deploy
description: Deploy the web app to production or a preview environment. Supports Vercel, Netlify, and Cloudflare Pages. Runs pre-deploy checks (build, typecheck, lint), deploys via the platform CLI, runs a post-deploy health check via Browser CDP, and reports the live URL. Use when the user says "deploy," "ship it," "push to production," or when a feature is ready to go live.
---

# Deploy

One-shot deployment to a live URL. Pre-checks → deploy → health check → report.

## Platform detection

Check the project for platform config. Look in order:

1. `.vercel/` or `vercel.json` → **Vercel**
2. `netlify.toml` → **Netlify**
3. `wrangler.toml` → **Cloudflare Pages**
4. None of the above → ask the user which platform, defaulting to Vercel

## Pre-deploy gates

Run these before deploying. Any FAIL → stop and report.

```
Deploy Gates:
- [ ] 1. BUILD       `npm run build` / `next build` succeeds
- [ ] 2. TYPECHECK   `tsc --noEmit` clean
- [ ] 3. LINT        `npm run lint` clean
- [ ] 4. E2E         Playwright: `npx playwright test` — all passing
- [ ] 5. ENV         Required env vars set? (check `.env.example` vs platform)
- [ ] 6. GIT         Working tree clean? Uncommitted changes → commit or stash first
```

## Deploy (per platform)

### Vercel

```bash
# Install Vercel CLI if needed
pnpm add -D vercel

# Preview deploy (staging)
npx vercel --yes

# Production deploy
npx vercel --prod --yes
```

**Common flags:**
- `--yes` — skip confirmation prompts (CI-safe)
- `--env KEY=VALUE` — set environment variables inline
- `--build-env KEY=VALUE` — set build-time variables

### Netlify

```bash
# Install Netlify CLI if needed
pnpm add -D netlify-cli

# Deploy to draft URL
npx netlify deploy --dir=.next --build

# Deploy to production
npx netlify deploy --dir=.next --build --prod
```

**Common flags:**
- `--dir=.next` — Next.js build output directory
- `--build` — run the build command first
- `--prod` — promote to production

### Cloudflare Pages

```bash
# Deploy via wrangler
npx wrangler pages deploy .next

# Or via git integration (push to trigger)
git push origin main
```

## Post-deploy health check

After deploying, verify the live URL:

1. **Browser CDP:** navigate to the deployed URL
2. **Page load:** `document.readyState === 'complete'`, no console errors
3. **Core flow:** smoke-test the main happy path (login → dashboard → key action)
4. **Network:** no 4xx/5xx on critical API calls
5. **Env:** check a feature that depends on environment variables (e.g. auth callback URL)

```
Post-Deploy Check:
- [ ] Deployed URL loads without errors
- [ ] Core flow smoke test passes
- [ ] API calls succeeding (check Network tab)
- [ ] Environment-dependent features working
```

## Report format

```
DEPLOY  ✓ production                         (2026-06-25 19:15)
  Platform: Vercel
  URL: https://my-project.vercel.app
  Build: ✓ (next build, 23s)
  Typecheck: ✓ (tsc --noEmit)
  E2E: ✓ (12 tests, 0 failures)
  Health: ✓ (core flow green, 0 console errors)
```

Then one plain-language line for the director:
"Deployed to https://my-project.vercel.app — the app is live and the core flow works. Preview URL for this deploy: https://my-project-git-feat-abc.vercel.app."

## Notes

- **Preview deploys first, then promote.** For new features, deploy to a preview URL, verify, then promote to production.
- **Never deploy with failing E2E tests.** Gate 4 (E2E) is the safety net; skip only for emergency hotfixes with explicit user approval.
- **Rollback:** Vercel and Netlify support instant rollback via their dashboards. For Cloudflare Pages, push the previous commit.
- **Secrets:** Never log or expose env values. Use platform secret management, not hardcoded values.
