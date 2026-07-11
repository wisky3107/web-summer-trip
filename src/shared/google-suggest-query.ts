import { places } from "@/shared/catalog";
import type { ScheduleStop, StopKind } from "@/shared/trip-schedule";

export type NextStopSuggestInput = Pick<
  ScheduleStop,
  "kind" | "title" | "placeId" | "start" | "dayNumber"
>;

function timeSlotLabel(hour: number): string {
  if (hour < 10) return "sáng";
  if (hour < 14) return "trưa";
  if (hour < 18) return "chiều";
  return "tối";
}

function regionLabel(
  stop: NextStopSuggestInput,
  placeRegion?: "phanrang" | "dalat",
): string {
  if (placeRegion === "phanrang") return "Phan Rang";
  if (placeRegion === "dalat") return "Đà Lạt";

  const title = stop.title.toLowerCase();
  if (title.includes("đà lạt") && !title.includes("phan rang")) return "Đà Lạt";
  if (title.includes("phan rang") || title.includes("ninh chữ") || title.includes("ninh thuận")) {
    return "Phan Rang";
  }
  if (title.includes("tp.hcm") || title.includes("về nhà")) return "TP.HCM";
  if (stop.dayNumber <= 2) return "Phan Rang";
  if (stop.dayNumber <= 4) return "Đà Lạt";
  return "TP.HCM";
}

function intentPhrase(kind: StopKind, category?: string): string {
  if (kind === "rest") return "ăn uống nghỉ ngơi";
  if (category) return `địa điểm ${category.toLowerCase()} nên chơi`;
  return "địa điểm nên chơi";
}

function placeKeywords(stop: NextStopSuggestInput): string {
  if (!stop.placeId) return stop.title;
  const place = places.find((item) => item.id === stop.placeId);
  if (!place) return stop.title;
  return place.query || place.name;
}

function routeHint(title: string): string {
  if (title.includes("TP.HCM") && title.includes("Phan Rang")) {
    return "cao tốc Long Thành Dầu Giày QL1";
  }
  if (title.includes("Phan Rang") && title.includes("Đà Lạt")) {
    return "QL27 đèo Ngoạn Mục";
  }
  if (title.includes("Đà Lạt") && title.includes("TP.HCM")) {
    return "QL20 đèo Bảo Lộc";
  }
  return title;
}

function driveConditionQuery(title: string): string {
  const lower = title.toLowerCase();
  if (lower.includes("tp.hcm") && lower.includes("phan rang")) {
    return "tình trạng giao thông cao tốc Long Thành Dầu Giày QL1 TP.HCM Phan Rang kẹt xe tai nạn ùn tắc hôm nay";
  }
  if (lower.includes("phan rang") && lower.includes("đà lạt")) {
    return "tình trạng QL27 đèo Ngoạn Mục Phan Rang Đà Lạt sụt lở cây đổ kẹt xe mưa tai nạn hôm nay";
  }
  if (lower.includes("đà lạt") && lower.includes("tp.hcm")) {
    return "tình trạng QL20 đèo Bảo Lộc Đà Lạt TP.HCM kẹt xe sụt lở tai nạn sương mù hôm nay";
  }
  return `tình trạng giao thông ${routeHint(title)} kẹt xe tai nạn sụt lở hôm nay`;
}

export function googleSuggestLabel(
  stop: NextStopSuggestInput,
  scope: "current" | "next",
): string {
  if (stop.kind === "drive") {
    return scope === "current"
      ? "Kiểm tra tình trạng đường trên Google"
      : "Kiểm tra cung đường sắp đi trên Google";
  }
  return scope === "current"
    ? "Gợi ý điểm hiện tại trên Google"
    : "Gợi ý điểm tiếp theo trên Google";
}

export function buildGoogleSuggestQuery(stop: NextStopSuggestInput): string {
  const place = stop.placeId
    ? places.find((item) => item.id === stop.placeId)
    : undefined;
  const region = regionLabel(stop, place?.region);
  const slot = timeSlotLabel(stop.start.hour);
  const family = "gia đình có trẻ em";

  if (stop.kind === "drive") {
    return driveConditionQuery(stop.title);
  }

  if (stop.kind === "rest") {
    return `${intentPhrase("rest")} ở ${region} buổi ${slot} ${family}`.trim();
  }

  const keywords = placeKeywords(stop);
  const intent = intentPhrase("place", place?.category);
  return `${intent} ở ${region} buổi ${slot} ${keywords} ${family}`.trim();
}

export function buildGoogleSearchUrl(query: string): string {
  return `https://www.google.com/search?q=${encodeURIComponent(query)}`;
}

export function buildNextStopGoogleSuggest(
  stop: NextStopSuggestInput,
): { query: string; url: string } {
  const query = buildGoogleSuggestQuery(stop);
  return { query, url: buildGoogleSearchUrl(query) };
}
