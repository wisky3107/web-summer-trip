# 04 — Trip map

## Purpose

Interactive **Map** for the Trip Plan: pick a Day, toggle Place/Hotel/waypoint markers, draw a colored polyline.

## User-facing behavior

1. On `/`, open **Bản đồ lịch trình**.
2. Choose Ngày 1–5 (each day has its own color).
3. Toggle points in that day to update markers and the connecting line.
4. Popup links to Google Maps and in-page place/hotel cards when available.

## Owning files

| File | Role |
|------|------|
| `src/features/map/TripMap.tsx` | Client map UI (Leaflet via CDN) |
| `src/shared/route-data.ts` | `dayRoutes`, waypoints, `getRoutePoint` |

## Dependencies

- Leaflet 1.9.4 loaded from unpkg CDN (no npm package — matches legacy HTML)
- OpenStreetMap tiles

## Failure mode

If CDN/network fails, show a fallback message; day/point controls still work for reading the list.
