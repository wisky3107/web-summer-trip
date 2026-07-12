/** Trip starts 13/07/2026 (local time, Vietnam). */
export const TRIP_START = { year: 2026, month: 7, day: 13 } as const;

export type StopKind = "drive" | "place" | "rest";

export type ScheduleStop = {
  id: string;
  dayNumber: 1 | 2 | 3 | 4 | 5;
  start: { hour: number; minute: number };
  end: { hour: number; minute: number };
  title: string;
  kind: StopKind;
  placeId?: string;
  backupPlaceIds?: string[];
  notes: string[];
};

export const scheduleStops: ScheduleStop[] = [
  {
    id: "d1-drive-am",
    dayNumber: 1,
    start: { hour: 5, minute: 30 },
    end: { hour: 12, minute: 0 },
    title: "Lái xe TP.HCM → Phan Rang",
    kind: "drive",
    notes: [
      "Nghỉ mỗi 2 giờ (Dầu Giày, Phan Thiết) để bé đỡ mệt.",
      "Ghế car seat, snack, túi ói và thuốc say xe theo liều bác sĩ.",
    ],
  },
  {
    id: "d1-lunch",
    dayNumber: 1,
    start: { hour: 12, minute: 0 },
    end: { hour: 13, minute: 0 },
    title: "Ăn trưa và nghỉ trên đường",
    kind: "rest",
    notes: ["Tránh nắng gắt trong xe; bật AC sớm cho bé."],
  },
  {
    id: "d1-drive-pm",
    dayNumber: 1,
    start: { hour: 13, minute: 0 },
    end: { hour: 16, minute: 30 },
    title: "Tiếp tục đường về Phan Rang",
    kind: "drive",
    notes: ["Giữ tốc độ cao tốc; chuẩn bị tiền BOT (~105.000đ)."],
  },
  {
    id: "d1-p1",
    dayNumber: 1,
    start: { hour: 16, minute: 30 },
    end: { hour: 18, minute: 30 },
    title: "Biển Ninh Chữ — tắm biển nhẹ",
    kind: "place",
    placeId: "P1",
    backupPlaceIds: ["B-P4", "B-P2"],
    notes: [
      "Tránh trưa nắng; kem chống nắng SPF50+ và nón cho bé.",
      "Nếu nắng quá gắt → cà phê ven biển (B-P4) thay vì tắm biển.",
    ],
  },
  {
    id: "d1-evening",
    dayNumber: 1,
    start: { hour: 18, minute: 30 },
    end: { hour: 22, minute: 0 },
    title: "Ăn hải sản · nhận phòng khách sạn Phan Rang",
    kind: "rest",
    notes: ["Hỏi giá hải sản trước; ưu tiên KS gần Ninh Chữ (H-P1/H-P2)."],
  },
  {
    id: "d2-morning",
    dayNumber: 2,
    start: { hour: 7, minute: 30 },
    end: { hour: 10, minute: 0 },
    title: "Đồng cừu An Hòa + Vườn nho Thái An",
    kind: "place",
    placeId: "P2",
    backupPlaceIds: ["B-P3", "P3"],
    notes: [
      "Đi sáng sớm tránh nắng; mang giày kín và nước cho bé.",
      "Nếu bé không thích cừu → đồi cát Nam Cương (B-P3) sáng sớm.",
    ],
  },
  {
    id: "d2-nap",
    dayNumber: 2,
    start: { hour: 10, minute: 0 },
    end: { hour: 14, minute: 0 },
    title: "Nghỉ trưa khách sạn (bắt buộc)",
    kind: "rest",
    notes: ["Block nghỉ 1.5–2 giờ — không xế thêm điểm ngoài trời lúc trưa."],
  },
  {
    id: "d2-evening",
    dayNumber: 2,
    start: { hour: 14, minute: 0 },
    end: { hour: 17, minute: 30 },
    title: "Vịnh Vĩnh Hy (tàu đáy kính)",
    kind: "place",
    placeId: "P4",
    backupPlaceIds: ["B-P1", "B-P2", "P5"],
    notes: [
      "Check gió/sóng trước khi đặt cano; bé dễ say tàu.",
      "Hang Rái (B-P1) chỉ xem cảnh — đá trơn, giữ bé sát.",
      "Nếu muốn nhẹ → tắm Ninh Chữ lại (B-P2) hoặc Tháp Po Klong Garai (P5).",
    ],
  },
  {
    id: "d2-night",
    dayNumber: 2,
    start: { hour: 17, minute: 30 },
    end: { hour: 22, minute: 0 },
    title: "Tối nghỉ ngơi tại Phan Rang",
    kind: "rest",
    notes: ["Chuẩn bị tinh thần cho chặng đèo Ngoạn Mục sáng mai."],
  },
  {
    id: "d3-drive",
    dayNumber: 3,
    start: { hour: 7, minute: 0 },
    end: { hour: 10, minute: 30 },
    title: "Lái xe Phan Rang → Đà Lạt (đèo Ngoạn Mục)",
    kind: "drive",
    notes: [
      "Chỉ đi ban ngày; tránh sau 16h.",
      "Check thời tiết QL27 — mưa lớn có rủi ro cây đổ/sạt lở.",
      "Mang áo khoác mỏng: 36°C Phan Rang → ~18°C trên đèo.",
    ],
  },
  {
    id: "d3-checkin",
    dayNumber: 3,
    start: { hour: 10, minute: 30 },
    end: { hour: 14, minute: 0 },
    title: "Nhận phòng Đà Lạt · nghỉ trưa",
    kind: "rest",
    notes: ["H-D1/H-D2/H-D3 — ưu tiên KS có sân/khoảng chơi cho bé."],
  },
  {
    id: "d3-evening",
    dayNumber: 3,
    start: { hour: 15, minute: 0 },
    end: { hour: 18, minute: 0 },
    title: "Quảng trường Lâm Viên / Hồ Xuân Hương",
    kind: "place",
    placeId: "D4",
    backupPlaceIds: ["B-D5", "B-D1"],
    notes: [
      "Chỉ đi nếu trời khô; chiều Đà Lạt hay mưa rào.",
      "Mưa → GO! Đà Lạt (B-D5) hoặc C'KidZone (B-D1) trong nhà.",
    ],
  },
  {
    id: "d3-night",
    dayNumber: 3,
    start: { hour: 18, minute: 0 },
    end: { hour: 22, minute: 0 },
    title: "Tối nghỉ tại Đà Lạt",
    kind: "rest",
    notes: ["Mang áo khoác — ban đêm có thể ~15°C."],
  },
  {
    id: "d4-morning",
    dayNumber: 4,
    start: { hour: 8, minute: 0 },
    end: { hour: 11, minute: 30 },
    title: "ZooDoo hoặc Puppy Farm + Vườn dâu",
    kind: "place",
    placeId: "D1",
    backupPlaceIds: ["D2", "B-D1", "B-D7", "B-D6"],
    notes: [
      "ZooDoo cách ~35 km — đặt slot tour 09:00–10:00 trước.",
      "Muốn ít chạy xe → Puppy Farm/Chika (D2) gần trung tâm hơn.",
      "Mưa sáng → C'KidZone (B-D1) hoặc Frenzy Farm (B-D7).",
    ],
  },
  {
    id: "d4-nap",
    dayNumber: 4,
    start: { hour: 11, minute: 30 },
    end: { hour: 14, minute: 0 },
    title: "Nghỉ trưa khách sạn",
    kind: "rest",
    notes: ["Giữ sức cho ngày về mai — bé đã mệt tích lũy."],
  },
  {
    id: "d4-evening",
    dayNumber: 4,
    start: { hour: 14, minute: 0 },
    end: { hour: 17, minute: 30 },
    title: "Dalat Wonderland hoặc chơi trong nhà",
    kind: "place",
    placeId: "B-D4",
    backupPlaceIds: ["B-D1", "B-D5"],
    notes: [
      "Backup mưa mạnh nhất — có mái che và khu trong nhà.",
      "Chỉ cần chơi gần KS → C'KidZone (B-D1) trung tâm.",
    ],
  },
  {
    id: "d4-night",
    dayNumber: 4,
    start: { hour: 17, minute: 30 },
    end: { hour: 21, minute: 0 },
    title: "Tối nghỉ — chuẩn bị ngày về",
    kind: "rest",
    notes: ["Cho bé ngủ sớm; mang gối/chăn quen cho chặng dài ngày mai."],
  },
  {
    id: "d5-drive",
    dayNumber: 5,
    start: { hour: 6, minute: 0 },
    end: { hour: 13, minute: 0 },
    title: "Lái xe Đà Lạt → TP.HCM (đèo Bảo Lộc)",
    kind: "drive",
    notes: [
      "Xuất phát sáng sớm — không đi đèo Bảo Lộc khi tối.",
      "Dùng số thấp xuống đèo; giữ khoảng cách với xe tải.",
      "Ăn trưa sớm 11h hoặc muộn 13h30 tại Bảo Lộc/Madagui tránh kẹt.",
    ],
  },
  {
    id: "d5-home",
    dayNumber: 5,
    start: { hour: 13, minute: 0 },
    end: { hour: 22, minute: 0 },
    title: "Về nhà · nghỉ ngơi",
    kind: "rest",
    notes: ["Chuyến đi kết thúc — bé cần nghỉ, không xế thêm hoạt động."],
  },
];

export function tripStartDate(): Date {
  return new Date(TRIP_START.year, TRIP_START.month - 1, TRIP_START.day);
}

export function stopInstant(
  tripStart: Date,
  stop: ScheduleStop,
  edge: "start" | "end",
): Date {
  const instant = new Date(tripStart);
  instant.setDate(instant.getDate() + (stop.dayNumber - 1));
  const time = edge === "start" ? stop.start : stop.end;
  instant.setHours(time.hour, time.minute, 0, 0);
  return instant;
}

/** Planned departure for day 1 — used to compute manual schedule shift. */
export function plannedFirstStopStart(tripStart: Date = tripStartDate()): Date {
  const first = scheduleStops[0];
  if (!first) return tripStart;
  return stopInstant(tripStart, first, "start");
}
