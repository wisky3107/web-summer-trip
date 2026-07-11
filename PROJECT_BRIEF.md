# PROJECT BRIEF — describe the web app in plain words

> Fill this in everyday language. It's the compass the agent reads each session. Short is good.

## 1. What is this web app? (1–2 sentences)

A family trip planner for a summer 2026 road trip: Phan Rang (beach) → Đà Lạt (cool highlands) → back to TP.HCM. Two parents and a 4-year-old, traveling by private car.

## 2. What does the user do? (interaction & goal)

- **Key actions:** Browse the day-by-day plan; see places on a map; view place photos; check driving legs and weather tips; switch between priority and backup stops.
- **Goal:** Have a clear, kid-friendly itinerary on one page — no spreadsheets, no guessing what to do each morning.
- **Success / completion when:** The family can open the site on a phone in the car or at the hotel and know exactly what to do today, with backups if it rains.

## 3. Core flow — the repeating sequence of actions

Open trip home → pick a **Day** → read morning/afternoon blocks → tap a **Place** for details and photo → check **Map** for location → fall back to a **Backup Place** if weather or energy is off.

## 4. Desired feel (UX feel)

Warm, calm, trustworthy — like a well-organized travel notebook. Easy to scan on mobile. No clutter. Vietnamese-first copy with clear visual hierarchy (ocean green for Phan Rang, forest tones for Đà Lạt).

## 5. Visual / brand style (if any)

- Colors: ocean blue `#0ea5e9`, forest green `#059669`, sun amber `#f59e0b`, warm paper `#faf7f2`
- Typography: **Fraunces** (display headings) + **Source Sans 3** (body) via `next/font` — not Inter/system-default
- Feel: coastal travel journal — light paper background, photo/map-led, left-accent bars; avoid dark gradient heroes, glass blur, and uniform pill cards
- Map: Leaflet with place markers
- Existing reference: `phan-rang-da-lat-trip-plan.html` (inline CSS to migrate to Tailwind)

## 6. Target platform & browser

Mobile-first (phone in car/hotel), responsive to tablet/desktop. Deployed on Vercel. No offline/PWA in v1.

## 7. NOT in this version (to avoid bloat)

- User accounts / login
- Live collaborative editing
- Payment or booking integration
- Real-time weather API (static notes only for now)
- Dark mode
- Multi-trip support (only this one summer 2026 trip)
