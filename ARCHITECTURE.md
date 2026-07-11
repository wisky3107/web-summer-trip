# ARCHITECTURE — project module map

> Keep this short and current. The agent reads it to respect module boundaries and dependency direction.
> Update it whenever a module or a cross-module dependency is added.

## Layers (dependencies point downward only)

```
pages        → features, services, shared
features     → services, shared
services     → shared
shared       → (nothing)
```

## Modules

| Module | Layer | Responsibility | Public API (methods/exports) | May depend on |
|--------|-------|----------------|------------------------------|---------------|
| TripPlanPage | pages | Main trip planner route (`/`) | `src/app/page.tsx` | features, shared |
| PlacesHotelsBrowser | features | Tabs + filters for places/hotels | `PlacesHotelsBrowser` | shared |
| tripData | shared | Static overview content (route, weather, itinerary, risks) | `routeOverview`, `itinerary`, … | — |
| catalog | shared | Full Place/Hotel catalog + Maps link helpers | `places`, `hotels`, `googleMapsUrl` | — |
| TripMap | features | _(planned)_ Leaflet map by day | `TripMap` | shared |
| placeImage | services | _(planned)_ Google Places photo proxy | `GET /api/place-image` | shared |

## Cross-module communication

- Trip day selection: React Context (`TripDayProvider`) in `src/providers/`.
- Place photos: server route handler; client never sees Google API key.
- Props for parent→child; callbacks for day/place selection.

## Route registry

| Route | Page component | Auth required? | Layout group |
|-------|---------------|----------------|--------------|
| `/` | `src/app/page.tsx` | no | (marketing) |
| `/api/place-image` | `src/app/api/place-image/route.ts` | no | API |

## State ownership (single source of truth)

| State | Owned by | Others access via |
|-------|----------|-------------------|
| Selected day | `TripDayProvider` (providers) | `useTripDay()` hook |
| Trip plan data | `tripData` (shared) | import types + static JSON |

## Rules of this project

- No upward dependencies (lower layer never imports a higher one).
- No dependency cycles. If two modules need each other, extract shared logic to `shared`.
- Cross-module calls use public API or context/callbacks only — never another module's internals.
