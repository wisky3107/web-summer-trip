import { places } from "@/shared/catalog";
import { coordsById } from "@/shared/place-coords";
import { scheduleStops } from "@/shared/trip-schedule";

export type GeoPoint = { lat: number; lng: number };

export type SuggestionKind = "checkin" | "backup";

export type RankedPlaceSuggestion = {
  id: string;
  name: string;
  kind: SuggestionKind;
  distanceMeters: number;
};

const CHECK_IN_CATEGORIES = new Set(["Check-in", "Check-in đường"]);

export function distanceMeters(a: GeoPoint, b: GeoPoint): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLon = toRad(b.lng - a.lng);
  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * 6_371_000 * Math.asin(Math.sqrt(x));
}

export function resolvePlaceCoords(placeId: string | undefined): GeoPoint | null {
  if (!placeId) return null;
  const coords = coordsById[placeId];
  if (!coords) return null;
  return { lat: coords[0], lng: coords[1] };
}

/** Prefer the next stop's placeId; otherwise the next schedule stop that has coords. */
export function findNextPlaceDestination(
  nextStopId: string | null | undefined,
): { placeId: string; coords: GeoPoint } | null {
  if (!nextStopId) return null;
  const startIndex = scheduleStops.findIndex((stop) => stop.id === nextStopId);
  if (startIndex < 0) return null;

  for (let i = startIndex; i < scheduleStops.length; i += 1) {
    const placeId = scheduleStops[i]?.placeId;
    const coords = resolvePlaceCoords(placeId);
    if (placeId && coords) return { placeId, coords };
  }
  return null;
}

function isCheckInCategory(category: string): boolean {
  return CHECK_IN_CATEGORIES.has(category);
}

/**
 * Merge catalog Check-in / Check-in đường places with the given Backup Place ids,
 * drop missing coords, dedupe by id, sort nearest → farthest from `from`.
 */
export function rankNearbySuggestions(
  from: GeoPoint,
  backupIds: string[],
): RankedPlaceSuggestion[] {
  const byId = new Map<string, RankedPlaceSuggestion>();

  for (const place of places) {
    if (!isCheckInCategory(place.category)) continue;
    const coords = resolvePlaceCoords(place.id);
    if (!coords) continue;
    byId.set(place.id, {
      id: place.id,
      name: place.name,
      kind: "checkin",
      distanceMeters: distanceMeters(from, coords),
    });
  }

  for (const id of backupIds) {
    if (byId.has(id)) continue;
    const place = places.find((item) => item.id === id);
    const coords = resolvePlaceCoords(id);
    if (!place || !coords) continue;
    byId.set(id, {
      id,
      name: place.name,
      kind: isCheckInCategory(place.category) ? "checkin" : "backup",
      distanceMeters: distanceMeters(from, coords),
    });
  }

  return [...byId.values()].sort((a, b) => a.distanceMeters - b.distanceMeters);
}
