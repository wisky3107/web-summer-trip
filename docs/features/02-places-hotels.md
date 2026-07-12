# 02 — Places & hotels browser

## Purpose

Browse **Place** and lodging cards with priority/backup and region filters. Source data ported from the legacy HTML catalog.

## User-facing behavior

1. On `/`, open section **Địa điểm & khách sạn**.
2. Switch tabs: Địa điểm / Khách sạn.
3. Filter: Tất cả · Ưu tiên · Dự phòng · Phan Rang · Đà Lạt.
4. Open Google Maps or review search for each card.

Đà Lạt backup check-in (mùa mưa / hot gần đây): `B-D8` Cổng Trời, `B-D9` Thung Lũng Tình Yêu, `B-D10` Samten Hills.
Check-in trên cung đường: `B-D11` Ngoạn Mục (Ngày 3), `B-D12` Madagui + `B-D13` Tâm Châu (Ngày 5).

## Owning files

| File | Role |
|------|------|
| `src/features/places/PlacesHotelsBrowser.tsx` | Client tabs + filters + cards |
| `src/shared/catalog.ts` | Typed `places`, `hotels`, `hotelCombos` |
| `src/shared/place-coords.ts` | Lat/lng for photos + map |

## Not in this slice

- Place Photo via `/api/place-image` — see [03-place-image.md](./03-place-image.md)
- Leaflet Map
- Anchor jump from itinerary Day blocks
