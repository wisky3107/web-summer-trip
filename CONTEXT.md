# Summer Trip Planner

A family trip planning web app for the Phan Rang + Đà Lạt summer 2026 road trip (2 parents + 4-year-old, private car). The site turns a researched itinerary into a browsable day-by-day guide with map and place photos.

## Trip structure

**Trip Plan**:
The full multi-day itinerary from TP.HCM → Phan Rang → Đà Lạt → TP.HCM, including driving legs, weather notes, and scheduling rules for a young child.
_Avoid_: Itinerary (as a product name), schedule document

**Day**:
One calendar day of the trip with a morning/afternoon/evening block layout and 2–3 places max.
_Avoid_: Session, slot

**Leg**:
A driving segment between two cities (e.g. TP.HCM → Phan Rang on QL1). Includes distance, drive time, and route notes.
_Avoid_: Segment, stretch, hop

## Places

**Place**:
A stop on the trip — beach, farm, viewpoint, hotel, etc. — with type, best time of day, and family-fit notes.
_Avoid_: POI, location, spot

**Priority Place**:
A must-visit stop ranked in the high-priority table (e.g. Ninh Chữ beach, ZooDoo).
_Avoid_: Must-visit (as a label in code), primary attraction

**Backup Place**:
A rain or energy fallback when the priority place is unsafe, closed, or too tiring for the child.
_Avoid_: Alternative, spare, secondary

**Check-in Place**:
A short photo/stop Place (catalog category “Check-in” or “Check-in đường”) — not a full morning block.
_Avoid_: POI selfie spot (as a product name), Instagram place

**Live Location**:
The family’s current GPS position from the phone browser, used only while the trip phase is “during” (Đang đi).
_Avoid_: Tracking, telemetry, continuous background GPS

**ETA**:
Estimated drive time from Live Location to the next scheduled stop, via road routing (OSRM), refreshed about every 10 seconds while GPS is available.
_Avoid_: Arrival countdown (that’s the schedule clock), straight-line-only guess when OSRM is the chosen source

**Live Map**:
A small Google Maps embed inside the Đang đi Live Location block showing Live Location and the next Place destination (not the full day Trip Map below).
_Avoid_: Trip Map (the Leaflet day planner), navigation app takeover

## Presentation

**Map**:
The interactive Leaflet map showing place markers and route context for the current day or full trip.
_Avoid_: Chart, geo view

**Place Photo**:
A hero image for a place, fetched server-side via Google Places / Static Maps (never expose API keys to the browser).
_Avoid_: Thumbnail, cover image

## Audience

**Family Trip**:
All copy and scheduling assume parents traveling with a ~4-year-old: nap blocks, morning outdoor activities, limited stops per day.
_Avoid_: Group tour, solo travel
