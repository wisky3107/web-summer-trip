import { describe, expect, it } from "vitest";
import { formatDuration, getTripStatus } from "@/shared/trip-status";

describe("getTripStatus", () => {
  it("reports before trip with countdown to first stop", () => {
    const status = getTripStatus(new Date(2026, 6, 12, 20, 0));

    expect(status.phase).toBe("before");
    expect(status.next?.id).toBe("d1-drive-am");
    expect(status.msUntilNext).toBeGreaterThan(0);
    expect(status.nextBackups).toEqual([]);
  });

  it("reports during trip on day 2 nap block", () => {
    const status = getTripStatus(new Date(2026, 6, 14, 11, 0));

    expect(status.phase).toBe("during");
    expect(status.current?.id).toBe("d2-nap");
    expect(status.next?.placeId).toBe("P4");
    expect(status.nextBackups.map((b) => b.id)).toEqual(["B-P1", "B-P2", "P5"]);
  });

  it("reports after trip when past final block", () => {
    const status = getTripStatus(new Date(2026, 6, 18, 8, 0));

    expect(status.phase).toBe("after");
    expect(status.next).toBeNull();
  });

  it("shifts schedule when offset minutes are applied", () => {
    const duringPlanned = getTripStatus(new Date(2026, 6, 14, 10, 30));
    expect(duringPlanned.current?.id).toBe("d2-nap");

    const duringLate = getTripStatus(new Date(2026, 6, 14, 10, 30), {
      scheduleOffsetMinutes: 60,
    });
    expect(duringLate.current?.id).toBe("d2-morning");
  });
});

describe("formatDuration", () => {
  it("formats hours and minutes in Vietnamese", () => {
    expect(formatDuration(90 * 60_000)).toBe("1 giờ 30 phút");
    expect(formatDuration(45 * 60_000)).toBe("45 phút");
    expect(formatDuration(2 * 60 * 60_000)).toBe("2 giờ");
  });
});
