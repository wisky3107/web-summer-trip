import { describe, expect, it } from "vitest";
import { linkifyItineraryText } from "@/shared/linkify";

describe("linkifyItineraryText", () => {
  it("turns place and hotel ids into anchors", () => {
    const parts = linkifyItineraryText(
      "P2 Đồng cừu · H-P1 nghỉ KS · B-D4 nếu mưa",
    );

    expect(parts).toEqual([
      { type: "ref", id: "P2", href: "#place-P2" },
      { type: "text", value: " Đồng cừu · " },
      { type: "ref", id: "H-P1", href: "#hotel-H-P1" },
      { type: "text", value: " nghỉ KS · " },
      { type: "ref", id: "B-D4", href: "#place-B-D4" },
      { type: "text", value: " nếu mưa" },
    ]);
  });

  it("leaves plain text alone", () => {
    expect(linkifyItineraryText("Xuất phát sáng.")).toEqual([
      { type: "text", value: "Xuất phát sáng." },
    ]);
  });
});
