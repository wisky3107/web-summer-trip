# 04 — Trip map

## Purpose

Interactive **Map** for the Trip Plan: pick a Day, toggle Place/Hotel/waypoint markers, draw a **driving route along roads** (OSRM), not a straight line.

## User-facing behavior

1. On `/`, open **Bản đồ lịch trình**.
2. Choose Ngày 1–5 (each day has its own color).
3. Toggle points in that day to update markers and the road path.
4. See **km + drive time** for each leg and the day total (from OSRM).
5. Popup links to Google Maps and in-page place/hotel cards when available.

Ngày 3 includes `B-D11` (Ngoạn Mục) and optional `B-D9`. Ngày 4 includes `B-D8`. Ngày 5 includes `B-D13` (Tâm Châu) and `B-D12` (Madagui) around the Bảo Lộc waypoint. `B-D10` Samten Hills stays in the catalog (too far for the default Day 4 driving path).

## Owning files

| File | Role |
|------|------|
| `src/features/map/TripMap.tsx` | Client map UI (Leaflet via CDN) |
| `src/shared/route-data.ts` | `dayRoutes`, waypoints, `getRoutePoint` |
| `src/shared/osrm-route.ts` | Driving geometry + leg km/time via public OSRM |

## Dependencies

- Leaflet 1.9.4 loaded from unpkg CDN (no npm package — matches legacy HTML)
- OpenStreetMap tiles
- Public OSRM (`router.project-osrm.org`) for road geometry and per-leg distance/duration; falls back to straight-line distance (~50 km/h) if the request fails
- Do **not** pin broken SRI `integrity` hashes on the CDN CSS/JS

## Failure mode

If CDN/network fails, show a fallback message; day/point controls still work for reading the list. If OSRM fails but Leaflet loads, markers still show and the path/stats fall back to straight-line estimates (labeled as such).
