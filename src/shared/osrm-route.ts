export type DrivingLeg = {
  distanceMeters: number;
  durationSeconds: number;
};

export type DrivingRouteResult = {
  coordinates: [number, number][];
  legs: DrivingLeg[];
  distanceMeters: number;
  durationSeconds: number;
  source: "osrm" | "straight";
};

function haversineMeters(a: [number, number], b: [number, number]): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const [lat1, lon1] = a;
  const [lat2, lon2] = b;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * 6_371_000 * Math.asin(Math.sqrt(x));
}

function straightFallback(points: [number, number][]): DrivingRouteResult {
  const legs: DrivingLeg[] = [];
  for (let i = 0; i < points.length - 1; i += 1) {
    const distanceMeters = haversineMeters(points[i], points[i + 1]);
    // Rough 50 km/h average when OSRM is unavailable.
    legs.push({
      distanceMeters,
      durationSeconds: (distanceMeters / 1000 / 50) * 3600,
    });
  }
  return {
    coordinates: points,
    legs,
    distanceMeters: legs.reduce((sum, leg) => sum + leg.distanceMeters, 0),
    durationSeconds: legs.reduce((sum, leg) => sum + leg.durationSeconds, 0),
    source: "straight",
  };
}

/** Fetch a driving path along roads via public OSRM. Coords are [lat, lng]. */
export async function fetchDrivingRoute(
  points: [number, number][],
): Promise<DrivingRouteResult> {
  if (points.length < 2) {
    return {
      coordinates: points,
      legs: [],
      distanceMeters: 0,
      durationSeconds: 0,
      source: "straight",
    };
  }

  const path = points.map(([lat, lng]) => `${lng},${lat}`).join(";");
  const url = `https://router.project-osrm.org/route/v1/driving/${path}?overview=full&geometries=geojson`;

  try {
    const response = await fetch(url);
    if (!response.ok) return straightFallback(points);

    const data = (await response.json()) as {
      code?: string;
      routes?: Array<{
        distance?: number;
        duration?: number;
        legs?: Array<{ distance?: number; duration?: number }>;
        geometry?: { coordinates?: [number, number][] };
      }>;
    };

    if (data.code !== "Ok") return straightFallback(points);

    const route = data.routes?.[0];
    const coordinates = route?.geometry?.coordinates;
    if (!coordinates?.length || !route) return straightFallback(points);

    const legs: DrivingLeg[] = (route.legs ?? []).map((leg) => ({
      distanceMeters: leg.distance ?? 0,
      durationSeconds: leg.duration ?? 0,
    }));

    return {
      // GeoJSON is [lng, lat]; Leaflet wants [lat, lng].
      coordinates: coordinates.map(([lng, lat]) => [lat, lng]),
      legs,
      distanceMeters: route.distance ?? legs.reduce((sum, leg) => sum + leg.distanceMeters, 0),
      durationSeconds:
        route.duration ?? legs.reduce((sum, leg) => sum + leg.durationSeconds, 0),
      source: "osrm",
    };
  } catch {
    return straightFallback(points);
  }
}

export function formatDistanceKm(meters: number): string {
  if (meters < 1000) return `${Math.round(meters)} m`;
  const km = meters / 1000;
  return `${km < 10 ? km.toFixed(1) : Math.round(km)} km`;
}

export function formatDuration(seconds: number): string {
  const totalMinutes = Math.max(1, Math.round(seconds / 60));
  if (totalMinutes < 60) return `${totalMinutes} phút`;
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (minutes === 0) return `${hours} giờ`;
  return `${hours} giờ ${minutes} phút`;
}
