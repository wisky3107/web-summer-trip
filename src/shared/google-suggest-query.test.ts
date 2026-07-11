import { describe, expect, it } from "vitest";
import {
  buildGoogleSearchUrl,
  buildGoogleSuggestQuery,
  buildNextStopGoogleSuggest,
  googleSuggestLabel,
} from "@/shared/google-suggest-query";

describe("buildGoogleSuggestQuery", () => {
  it("builds a contextual place query for Phan Rang afternoon", () => {
    const query = buildGoogleSuggestQuery({
      kind: "place",
      title: "Vịnh Vĩnh Hy (tàu đáy kính)",
      placeId: "P4",
      start: { hour: 14, minute: 0 },
      dayNumber: 2,
    });

    expect(query).toContain("địa điểm biển nên chơi");
    expect(query).toContain("Phan Rang");
    expect(query).toContain("buổi chiều");
    expect(query).toContain("Vịnh Vĩnh Hy");
    expect(query).toContain("gia đình có trẻ em");
  });

  it("builds a rest query for lunch in Da Lat", () => {
    const query = buildGoogleSuggestQuery({
      kind: "rest",
      title: "Nghỉ trưa khách sạn",
      start: { hour: 11, minute: 30 },
      dayNumber: 4,
    });

    expect(query).toBe(
      "ăn uống nghỉ ngơi ở Đà Lạt buổi trưa gia đình có trẻ em",
    );
  });

  it("builds a drive query focused on road conditions for QL27", () => {
    const query = buildGoogleSuggestQuery({
      kind: "drive",
      title: "Lái xe Phan Rang → Đà Lạt (đèo Ngoạn Mục)",
      start: { hour: 7, minute: 0 },
      dayNumber: 3,
    });

    expect(query).toContain("tình trạng");
    expect(query).toContain("QL27");
    expect(query).toContain("sụt lở");
    expect(query).toContain("kẹt xe");
    expect(query).not.toContain("quán ăn");
  });

  it("builds a drive query for HCM to Phan Rang leg", () => {
    const query = buildGoogleSuggestQuery({
      kind: "drive",
      title: "Lái xe TP.HCM → Phan Rang",
      start: { hour: 5, minute: 30 },
      dayNumber: 1,
    });

    expect(query).toContain("cao tốc Long Thành");
    expect(query).toContain("kẹt xe");
    expect(query).toContain("tai nạn");
  });
});

describe("googleSuggestLabel", () => {
  it("uses road-check label when driving", () => {
    expect(
      googleSuggestLabel(
        { kind: "drive", title: "Lái xe TP.HCM → Phan Rang", start: { hour: 6, minute: 0 }, dayNumber: 1 },
        "current",
      ),
    ).toBe("Kiểm tra tình trạng đường trên Google");
  });
});

describe("buildGoogleSearchUrl", () => {
  it("encodes query for Google search", () => {
    const url = buildGoogleSearchUrl("địa điểm nên chơi ở Phan Rang buổi trưa");
    expect(url).toBe(
      "https://www.google.com/search?q=%C4%91%E1%BB%8Ba%20%C4%91i%E1%BB%83m%20n%C3%AAn%20ch%C6%A1i%20%E1%BB%9F%20Phan%20Rang%20bu%E1%BB%95i%20tr%C6%B0a",
    );
  });
});

describe("buildNextStopGoogleSuggest", () => {
  it("returns query and url together", () => {
    const result = buildNextStopGoogleSuggest({
      kind: "place",
      title: "Biển Ninh Chữ — tắm biển nhẹ",
      placeId: "P1",
      start: { hour: 16, minute: 30 },
      dayNumber: 1,
    });

    expect(result.query).toContain("Biển Ninh Chữ");
    expect(result.url).toMatch(/^https:\/\/www\.google\.com\/search\?q=/);
  });
});
