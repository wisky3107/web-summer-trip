# 03 — Place image API

## Purpose

Server-side proxy for **Place Photo** images from Google Places (with Static Maps satellite fallback). API key never reaches the browser.

## Entry

- `GET /api/place-image?q=<query>&lat=<lat>&lng=<lng>`
- Env: `GOOGLE_MAPS_API_KEY` (required for real photos)

## Behavior

1. Validate `q`, `lat`, `lng`.
2. If no API key → **404** JSON (client falls back to Maps embed).
3. Find Place photo reference → redirect to Places Photo URL.
4. Else redirect to Static Maps satellite image at the coordinates.

## Owning files

| File | Role |
|------|------|
| `src/app/api/place-image/route.ts` | Next.js App Router handler |
| `src/features/places/PlaceMedia.tsx` | Card media + embed fallback |
| `src/shared/place-coords.ts` | Coords + URL helpers |

## Legacy

Former Vercel serverless handler lives at `legacy/api/place-image.js` (kept for the old static HTML). Production uses only the Next.js route — a root `/api` file would collide with App Router on deploy.
