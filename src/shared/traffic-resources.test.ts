import { describe, expect, it } from "vitest";
import {
  detectDriveRouteId,
  getTrafficResourcesForDrive,
} from "@/shared/traffic-resources";

describe("traffic resources", () => {
  it("detects HCM to Phan Rang route", () => {
    expect(detectDriveRouteId("Lái xe TP.HCM → Phan Rang")).toBe("hcm-phanrang");
  });

  it("returns curated sources for QL27 leg", () => {
    const guide = getTrafficResourcesForDrive("Lái xe Phan Rang → Đà Lạt (đèo Ngoạn Mục)");
    expect(guide.routeLabel).toContain("QL27");
    expect(guide.sources.length).toBeGreaterThanOrEqual(3);
    expect(guide.watchFor.some((item) => item.includes("sụt lở") || item.includes("Mưa"))).toBe(
      true,
    );
  });
});
