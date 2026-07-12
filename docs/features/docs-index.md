# Feature docs index

Discovery map for agent scope. Read this first, then the linked feature doc.

| Doc | Feature | Route / entry | Owning files |
|-----|---------|---------------|--------------|
| [00-project-overview.md](./00-project-overview.md) | Project purpose & layers | — | `PROJECT_BRIEF.md`, `ARCHITECTURE.md` |
| [01-trip-home.md](./01-trip-home.md) | Trip planner home (Slice 1) | `/` | `src/app/page.tsx`, `src/shared/trip-data.ts` |
| [02-places-hotels.md](./02-places-hotels.md) | Places/hotels tabs + filters | `/#places-hotels` | `src/features/places/PlacesHotelsBrowser.tsx`, `src/shared/catalog.ts` |
| [03-place-image.md](./03-place-image.md) | Google Places photo proxy | `/api/place-image` | `src/app/api/place-image/route.ts`, `PlaceMedia.tsx` |
| [04-trip-map.md](./04-trip-map.md) | Day-colored Leaflet map + km/time | `/` map section | `src/features/map/TripMap.tsx`, `src/shared/route-data.ts`, `src/shared/osrm-route.ts` |
| [05-checklist.md](./05-checklist.md) | Prep checklist + localStorage | `/#checklist` | `TripChecklist.tsx`, `checklist-data.ts` |
| [06-itinerary-links.md](./06-itinerary-links.md) | Itinerary ID links + collapsed day tips | `/` lịch trình | `linkify.ts`, `DayTips.tsx`, `LinkedItineraryText.tsx` |
| [07-testing.md](./07-testing.md) | Vitest + Playwright smoke | — | `vitest.config.ts`, `e2e/home.spec.ts` |
| [08-trip-status.md](./08-trip-status.md) | Live trip status + countdown | `/` status panel | `TripStatusPanel.tsx`, `trip-schedule.ts`, `trip-status.ts` |
