# 02 — Places & hotels browser

## Purpose

Browse **Place** and lodging cards with priority/backup and region filters. Source data ported from the legacy HTML catalog.

## User-facing behavior

1. On `/`, open section **Địa điểm & khách sạn**.
2. Switch tabs: Địa điểm / Khách sạn.
3. Filter: Tất cả · Ưu tiên · Dự phòng · Phan Rang · Đà Lạt.
4. Open Google Maps or review search for each card.

## Owning files

| File | Role |
|------|------|
| `src/features/places/PlacesHotelsBrowser.tsx` | Client tabs + filters + cards |
| `src/shared/catalog.ts` | Typed `places`, `hotels`, `hotelCombos` |

## Not in this slice

- Place Photo via `/api/place-image` — see [03-place-image.md](./03-place-image.md)
- Leaflet Map
- Anchor jump from itinerary Day blocks
