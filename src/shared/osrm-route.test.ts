import { describe, expect, it, vi, afterEach } from "vitest";
import {
  fetchDrivingRoute,
  formatDistanceKm,
  formatDuration,
} from "@/shared/osrm-route";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("fetchDrivingRoute", () => {
  it("returns OSRM road geometry plus leg metrics", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          code: "Ok",
          routes: [
            {
              distance: 320_000,
              duration: 21_600,
              legs: [
                { distance: 200_000, duration: 14_400 },
                { distance: 120_000, duration: 7_200 },
              ],
              geometry: {
                coordinates: [
                  [106.7, 10.77],
                  [106.8, 10.8],
                  [108.26, 10.98],
                ],
              },
            },
          ],
        }),
      }),
    );

    const result = await fetchDrivingRoute([
      [10.77, 106.7],
      [10.98, 108.26],
    ]);

    expect(result.source).toBe("osrm");
    expect(result.coordinates).toEqual([
      [10.77, 106.7],
      [10.8, 106.8],
      [10.98, 108.26],
    ]);
    expect(result.distanceMeters).toBe(320_000);
    expect(result.durationSeconds).toBe(21_600);
    expect(result.legs).toEqual([
      { distanceMeters: 200_000, durationSeconds: 14_400 },
      { distanceMeters: 120_000, durationSeconds: 7_200 },
    ]);
  });

  it("falls back to straight estimates when OSRM fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
      }),
    );

    const points: [number, number][] = [
      [10.77, 106.7],
      [11.59, 109.02],
    ];
    const result = await fetchDrivingRoute(points);
    expect(result.source).toBe("straight");
    expect(result.coordinates).toEqual(points);
    expect(result.legs).toHaveLength(1);
    expect(result.legs[0].distanceMeters).toBeGreaterThan(100_000);
  });
});

describe("format helpers", () => {
  it("formats km and duration in Vietnamese", () => {
    expect(formatDistanceKm(850)).toBe("850 m");
    expect(formatDistanceKm(12_400)).toBe("12 km");
    expect(formatDuration(45 * 60)).toBe("45 phút");
    expect(formatDuration(2 * 3600 + 15 * 60)).toBe("2 giờ 15 phút");
  });
});
