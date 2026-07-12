# 01 — Trip home

## Purpose

Single public page at `/` showing the family trip plan: hero, route overview, July weather, verification notes, 5N4Đ itinerary, place/hotel summaries, road risks, and checklist summary.

## User-facing behavior

1. Open `/`.
2. Scroll mobile-first sections in Vietnamese, or use the sticky **section nav** below the hero to jump to Trạng thái, Cung đường, Bản đồ, Lịch trình, Địa điểm, Checklist, etc.
3. Read day blocks (Sáng / Trưa / Chiều) and open **Gợi ý** under each day when needed; tap Place IDs to jump to cards.

## Entry points

- URL: `/`
- Layout: `src/app/layout.tsx` (`lang="vi"`)

## Owning files

| File | Role |
|------|------|
| `src/app/page.tsx` | Page composition |
| `src/features/nav/TripSectionNav.tsx` | Sticky anchor nav for quick section jumps |
| `src/shared/trip-data.ts` | Typed static content |
| `src/app/globals.css` | Coastal journal tokens (`.trip-section`, `.trip-hero`, Fraunces/Source Sans vars) |
| `src/app/layout.tsx` | Google fonts (Fraunces + Source Sans 3, Vietnamese subset) |

## Data ownership

Static exports from `trip-data.ts`. No client fetch in Slice 1. No Google Places images yet.

## Dependencies

- Next.js App Router, React 19, Tailwind CSS v4
- Does not import features/services yet

## Planned follow-ups

- Places/hotels tabs + filters
- `/api/place-image` Next route
- Leaflet day map
- Checklist localStorage
