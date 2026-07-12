# 08 — Trip status (live)

## Purpose

Show where the family is in the 5N4Đ schedule based on the device clock, with countdown to the next stop, backup places, and notes. While **Đang đi**, also use Live Location for road ETA and nearby Check-in / Backup Place suggestions.

## User-facing behavior

1. Open `/` — panel appears below the hero.
2. See current block (drive / place / rest), or “Sắp khởi hành” before 13/07/2026 05:30.
3. See **Địa điểm tiếp theo** and schedule countdown (updates every minute).
4. Tap backup place IDs to jump to place cards.
5. Read **Cần lưu ý** bullets for the upcoming stop.
6. Expand **Chỉnh giờ thực tế** to shift the whole schedule (localStorage): actual day-1 departure, ±15/30/60 quick buttons, or “Bắt đầu … ngay bây giờ”.
7. Tap **Gợi ý điểm tiếp theo / hiện tại trên Google** (or **Kiểm tra tình trạng đường** when driving) to open a pre-filled Google search.
8. When driving, an inline **Giao thông cung sắp đi / đang đi** panel lists curated traffic sources (VnExpress, Maps, portals) — not live Google AI embed.
9. While phase is **Đang đi**, a **Live Location** block (refresh ~10s):
   - Device GPS coordinates (after browser permission)
   - **Live Map**: Google Maps embed (directions) from Live Location → next Place with coords; “Mở trên Google Maps” fallback link
   - **ETA** to the next Place with coords via OSRM road routing (straight-line fallback if OSRM fails)
   - **Gợi ý gần bạn**: Check-in / Check-in đường catalog places **plus** current/next Backup Place ids, deduped, sorted nearest → farthest
   - If GPS denied/unavailable: show a plain “Cần bật định vị…” message; keep schedule backup list; no Live Map

## Entry points

- URL: `/` (top of page)
- Trip start: **13/07/2026** local time

## Owning files

| File | Role |
|------|------|
| `src/features/status/TripStatusPanel.tsx` | Client UI (incl. Live Location panel) |
| `src/shared/trip-schedule.ts` | Day/time blocks + backup IDs |
| `src/shared/trip-status.ts` | Pure status logic |
| `src/shared/trip-schedule-offset.ts` | localStorage offset + helpers |
| `src/shared/live-trip-geo.ts` | Distance + ranked Check-in/Backup suggestions |
| `src/shared/place-coords.ts` | Directions embed URL helpers for Live Map |
| `src/shared/osrm-route.ts` | Road ETA for Live Location |
| `src/shared/google-suggest-query.ts` | Google search query builder |
| `src/shared/traffic-resources.ts` | Curated traffic check links per leg |
| `src/shared/live-trip-geo.test.ts` | Vitest |
| `src/shared/trip-status.test.ts` | Vitest |

## Data ownership

Schedule blocks derived from `phan-rang-da-lat-trip-plan.md` §6. Place names from `catalog.ts`. Coords from `place-coords.ts`. No server fetch for status clock; Live Location uses browser Geolocation + public OSRM.

## Invariants

- Trip start date 13/07/2026 unless explicitly changed in `trip-schedule.ts`
- Backup IDs must exist in `catalog.ts`
- GPS / OSRM only active when phase is `during` (Đang đi)

## Dependencies

- `LinkedItineraryText` for note links
- `catalog.places` for backup / check-in names
- `osrm-route.fetchDrivingRoute` for ETA
