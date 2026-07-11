# 05 — Trip checklist

## Purpose

Interactive prep checklist (Xe / Bé / Đặt trước) so the family can tick items before the trip. Progress persists in `localStorage`.

## User-facing behavior

1. Open `/#checklist`.
2. Tick items in three groups.
3. Reload the page — ticks remain; counter shows `done/total`.

## Owning files

| File | Role |
|------|------|
| `src/features/checklist/TripChecklist.tsx` | Client UI + storage sync |
| `src/shared/checklist-data.ts` | Groups and storage key helper |

## Storage keys

`summer-trip-check_<groupId>_<index>` = `"true"` / absent.
