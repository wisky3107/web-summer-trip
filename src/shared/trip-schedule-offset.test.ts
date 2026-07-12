import { describe, expect, it } from "vitest";
import {
  formatOffsetLabel,
  offsetFromActualDeparture,
  offsetToAlignStopStart,
} from "@/shared/trip-schedule-offset";

describe("trip schedule offset helpers", () => {
  it("computes offset from actual departure vs 05:30 plan", () => {
    const actual = new Date(2026, 6, 13, 6, 15);
    expect(offsetFromActualDeparture(actual)).toBe(45);
  });

  it("aligns a stop to start now", () => {
    const now = new Date(2026, 6, 14, 15, 0);
    expect(offsetToAlignStopStart("d2-evening", now)).toBe(60);
  });

  it("floors partial minutes so start-now enters the during phase", () => {
    // 30s after a whole-minute boundary vs planned start → floor keeps us inside the stop
    const now = new Date(2026, 6, 14, 15, 0, 30);
    expect(offsetToAlignStopStart("d2-evening", now)).toBe(60);
  });

  it("formats offset labels in Vietnamese", () => {
    expect(formatOffsetLabel(0)).toBe("Lịch gốc");
    expect(formatOffsetLabel(45)).toBe("Lịch +45 phút");
    expect(formatOffsetLabel(-60)).toBe("Lịch −1 giờ");
  });
});
