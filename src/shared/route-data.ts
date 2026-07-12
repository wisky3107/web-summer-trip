import { hotels, places } from "@/shared/catalog";
import { coordsById } from "@/shared/place-coords";

export type RoutePoint = {
  id: string;
  name: string;
  query: string;
  coords: [number, number];
  kind: "place" | "hotel" | "waypoint";
  anchor?: string;
};

export const dayColors: Record<number, string> = {
  1: "#0ea5e9",
  2: "#f59e0b",
  3: "#059669",
  4: "#8b5cf6",
  5: "#ef4444",
};

export const dayRoutes = [
  { day: 1, title: "TP.HCM → Phan Rang", ids: ["HCM", "PT", "P1", "H-P1"] },
  {
    day: 2,
    title: "Phan Rang: cừu · nho · Vĩnh Hy/Tháp Chàm",
    ids: ["H-P1", "P2", "P3", "P4", "P5"],
  },
  {
    day: 3,
    title: "Phan Rang → Đà Lạt",
    ids: ["H-P1", "NgoanMuc", "B-D11", "H-D1", "D4", "B-D9"],
  },
  {
    day: 4,
    title: "Đà Lạt cho bé",
    ids: ["H-D1", "D1", "D2", "D3", "B-D8", "B-D4", "B-D1"],
  },
  {
    day: 5,
    title: "Đà Lạt → TP.HCM",
    ids: ["H-D1", "B-D13", "BaoLoc", "B-D12", "HCM"],
  },
] as const;

const waypoints: Record<string, Omit<RoutePoint, "kind" | "anchor">> = {
  HCM: {
    id: "HCM",
    name: "TP.HCM",
    query: "Thành phố Hồ Chí Minh",
    coords: [10.7769, 106.7009],
  },
  PT: {
    id: "PT",
    name: "Phan Thiết / trạm nghỉ",
    query: "Phan Thiết Bình Thuận",
    coords: [10.9805, 108.2615],
  },
  NgoanMuc: {
    id: "NgoanMuc",
    name: "Đèo Ngoạn Mục",
    query: "Đèo Ngoạn Mục QL27",
    coords: [11.7558, 108.6076],
  },
  BaoLoc: {
    id: "BaoLoc",
    name: "Đèo Bảo Lộc",
    query: "Đèo Bảo Lộc QL20",
    coords: [11.5234, 107.8073],
  },
};

export function getRoutePoint(id: string): RoutePoint | null {
  const waypoint = waypoints[id];
  if (waypoint) {
    return { ...waypoint, kind: "waypoint" };
  }

  const place = places.find((item) => item.id === id);
  if (place) {
    const coords = coordsById[place.id];
    if (!coords) return null;
    return {
      id: place.id,
      name: place.name,
      query: place.query,
      coords,
      kind: "place",
      anchor: `place-${place.id}`,
    };
  }

  const hotel = hotels.find((item) => item.id === id);
  if (hotel) {
    const coords = coordsById[hotel.id];
    if (!coords) return null;
    return {
      id: hotel.id,
      name: hotel.name,
      query: hotel.query,
      coords,
      kind: "hotel",
      anchor: `hotel-${hotel.id}`,
    };
  }

  return null;
}
