# 06 — Itinerary links

## Purpose

Turn Place/Hotel IDs inside Day schedule text into in-page links that open the matching card.

## User-facing behavior

1. In **Lịch trình**, IDs like `P2`, `H-P1`, `B-D4` are clickable.
2. Click jumps to `#place-…` or `#hotel-…`, switching the places/hotels tab if needed.

## Owning files

| File | Role |
|------|------|
| `src/shared/linkify.ts` | Split text into text/ref parts |
| `src/features/itinerary/LinkedItineraryText.tsx` | Render links |
| `src/features/places/PlacesHotelsBrowser.tsx` | Hash → tab sync |
| `src/shared/trip-data.ts` | Itinerary copy with IDs |
