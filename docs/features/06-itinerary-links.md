# 06 — Itinerary links & day tips

## Purpose

Turn Place/Hotel IDs inside Day schedule text into in-page links that open the matching card.
Each Day also has a collapsed **Gợi ý** block (verify notes + check-in options) that expands on click.

## User-facing behavior

1. In **Lịch trình**, IDs like `P2`, `H-P1`, `B-P6` are clickable.
2. Click jumps to `#place-…` or `#hotel-…`, switching the places/hotels tab if needed.
3. Under each day, **Gợi ý (N) — bấm để xem** stays closed until the user opens it.
4. Tip lines can include the same IDs; they link to place cards the same way.
5. The old standalone “Điểm đã kiểm tra lại” section is folded into these day tips.

## Owning files

| File | Role |
|------|------|
| `src/shared/linkify.ts` | Split text into text/ref parts |
| `src/features/itinerary/LinkedItineraryText.tsx` | Render links |
| `src/features/itinerary/DayTips.tsx` | Collapsed tips (`<details>`) |
| `src/features/places/PlacesHotelsBrowser.tsx` | Hash → tab sync |
| `src/shared/trip-data.ts` | Itinerary copy + `tips[]` |
| `src/shared/catalog.ts` | Place cards (incl. B-P6/7/8) |
