import { describe, expect, it } from "vitest";
import {
  distanceMeters,
  findNextPlaceDestination,
  rankNearbySuggestions,
  resolvePlaceCoords,
} from "@/shared/live-trip-geo";

describe("distanceMeters", () => {
  it("returns ~0 for the same point", () => {
    expect(distanceMeters({ lat: 11.59, lng: 109.02 }, { lat: 11.59, lng: 109.02 })).toBe(0);
  });

  it("is about 1 km for a small eastward shift near equator", () => {
    // 0.009 deg longitude ≈ 1 km at this latitude (approx)
    const meters = distanceMeters(
      { lat: 11.59, lng: 109.02 },
      { lat: 11.59, lng: 109.029 },
    );
    expect(meters).toBeGreaterThan(900);
    expect(meters).toBeLessThan(1100);
  });
});

describe("resolvePlaceCoords", () => {
  it("returns catalog coords for a known place id", () => {
    expect(resolvePlaceCoords("P1")).toEqual({ lat: 11.5908, lng: 109.0207 });
  });

  it("returns null for unknown ids", () => {
    expect(resolvePlaceCoords("NOPE")).toBeNull();
    expect(resolvePlaceCoords(undefined)).toBeNull();
  });
});

describe("rankNearbySuggestions", () => {
  it("merges check-in places and backups, dedupes, and sorts nearest first", () => {
    // Near Ninh Chữ (P1); B-P4 café is close; B-D8 Cổng Trời is far in Đà Lạt
    const from = { lat: 11.5908, lng: 109.0207 };
    const ranked = rankNearbySuggestions(from, ["B-P4", "B-D8", "B-P4"]);

    const ids = ranked.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).toContain("B-P4");
    expect(ids).toContain("B-D8");
    // All Check-in / Check-in đường catalog places appear
    expect(ids).toContain("B-D11");

    for (let i = 1; i < ranked.length; i += 1) {
      expect(ranked[i].distanceMeters).toBeGreaterThanOrEqual(ranked[i - 1].distanceMeters);
    }

    const nearCafe = ranked.find((item) => item.id === "B-P4");
    const farGate = ranked.find((item) => item.id === "B-D8");
    expect(nearCafe).toBeDefined();
    expect(farGate).toBeDefined();
    expect(nearCafe!.distanceMeters).toBeLessThan(farGate!.distanceMeters);
    expect(nearCafe!.kind).toBe("backup");
    expect(farGate!.kind).toBe("checkin");
  });

  it("skips ids without coordinates", () => {
    const ranked = rankNearbySuggestions({ lat: 11.59, lng: 109.02 }, ["MISSING"]);
    expect(ranked.every((item) => item.id !== "MISSING")).toBe(true);
  });
});

describe("findNextPlaceDestination", () => {
  it("returns the next stop place when it has coords", () => {
    expect(findNextPlaceDestination("d2-evening")).toEqual({
      placeId: "P4",
      coords: { lat: 11.7164, lng: 109.1891 },
    });
  });

  it("skips rest/drive stops until a place with coords", () => {
    expect(findNextPlaceDestination("d2-nap")).toEqual({
      placeId: "P4",
      coords: { lat: 11.7164, lng: 109.1891 },
    });
  });
});
