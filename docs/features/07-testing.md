# 07 — Testing

## Purpose

Automated checks for the trip home page: unit tests for linkify, Playwright smoke for `/`.

## Commands

```bash
pnpm test        # Vitest
pnpm test:e2e    # Playwright (starts pnpm dev if needed)
```

## Owning files

| File | Role |
|------|------|
| `vitest.config.ts` | Vitest + `@/` alias |
| `playwright.config.ts` | Chromium + webServer |
| `src/shared/linkify.test.ts` | Unit tests |
| `e2e/home.spec.ts` | Home smoke + itinerary jump |
