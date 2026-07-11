export type WeatherCard = {
  place: string;
  climate: string;
  temperature: string;
  note: string;
};

export type Highlight = {
  title: string;
  summary: string;
};

export type ItineraryDay = {
  day: string;
  title: string;
  morning: string;
  noon: string;
  evening: string;
};

export type PlaceSummary = {
  name: string;
  area: "Phan Rang" | "Đà Lạt";
  role: "Ưu tiên" | "Dự phòng" | "Khách sạn";
  summary: string;
};

export type Risk = {
  title: string;
  level: "Rất cao" | "Cao" | "Trung bình";
  mitigation: string;
};

export const routeOverview = [
  "TP.HCM → Phan Rang: ~320 km, 5.5-7 giờ qua cao tốc và QL1.",
  "Phan Rang → Đà Lạt: ~110-136 km, 2.5-3 giờ qua QL27 và đèo Ngoạn Mục.",
  "Đà Lạt → TP.HCM: ~300 km, 6-7 giờ qua QL20 và đèo Bảo Lộc.",
] as const;

export const weatherCards: WeatherCard[] = [
  {
    place: "Phan Rang",
    climate: "Mùa khô, nắng gắt",
    temperature: "31-36°C",
    note: "Đi biển buổi sáng hoặc chiều mát; trưa nghỉ trong nhà.",
  },
  {
    place: "Đà Lạt",
    climate: "Mùa mưa giữa mùa",
    temperature: "15-24°C",
    note: "Ưu tiên nông trại buổi sáng; chiều luôn có phương án trong nhà.",
  },
];

export const verificationHighlights: Highlight[] = [
  {
    title: "Vĩnh Hy vẫn đáng ưu tiên",
    summary: "Tháng 6-8 biển thường đẹp, nhưng cần kiểm tra gió và sóng trước khi đặt tàu.",
  },
  {
    title: "Hang Rái chỉ nên là dự phòng",
    summary: "Đá trơn và mép đá nguy hiểm cho trẻ nhỏ, không xếp làm điểm chính.",
  },
  {
    title: "ZooDoo xa hơn tưởng tượng",
    summary: "Cách Đà Lạt khoảng 34-35 km; nên đặt slot tour buổi sáng.",
  },
  {
    title: "Dalat Wonderland mạnh khi mưa",
    summary: "Có khu trong nhà, hợp để thay buổi chiều Ngày 4 nếu mưa lớn.",
  },
];

export const itinerary: ItineraryDay[] = [
  {
    day: "Ngày 1",
    title: "TP.HCM → Phan Rang",
    morning: "Xuất phát sớm, nghỉ mỗi 2 giờ để bé đỡ mệt.",
    noon: "Ăn và nghỉ trên đường.",
    evening: "Tắm biển Ninh Chữ nhẹ, ăn hải sản gần khách sạn.",
  },
  {
    day: "Ngày 2",
    title: "Phan Rang nhẹ nhàng",
    morning: "Đồng cừu An Hòa và vườn nho Thái An.",
    noon: "Về khách sạn nghỉ trưa bắt buộc.",
    evening: "Vĩnh Hy nếu biển êm; nếu không, chọn Hang Rái hoặc tháp Po Klong Garai.",
  },
  {
    day: "Ngày 3",
    title: "Phan Rang → Đà Lạt",
    morning: "Đi QL27, đèo Ngoạn Mục ban ngày.",
    noon: "Nhận phòng và nghỉ ở Đà Lạt.",
    evening: "Quảng trường Lâm Viên hoặc Hồ Xuân Hương nếu trời khô.",
  },
  {
    day: "Ngày 4",
    title: "Đà Lạt cho bé",
    morning: "ZooDoo hoặc Puppy Farm/Chika Farm, có thể ghép vườn dâu.",
    noon: "Về khách sạn nghỉ, giữ sức cho ngày về.",
    evening: "Dalat Wonderland hoặc C'KidZone nếu mưa; đi dạo trung tâm nếu trời đẹp.",
  },
  {
    day: "Ngày 5",
    title: "Đà Lạt → TP.HCM",
    morning: "Xuất phát sáng, không đi đèo Bảo Lộc khi tối.",
    noon: "Ăn ở Bảo Lộc hoặc Madagui.",
    evening: "Về nhà, giữ lịch nhẹ vì bé đã mệt tích lũy.",
  },
];

export const placeSummaries: PlaceSummary[] = [
  {
    name: "Biển Ninh Chữ",
    area: "Phan Rang",
    role: "Ưu tiên",
    summary: "Sóng êm, gần trung tâm, hợp tắm sáng hoặc chiều mát.",
  },
  {
    name: "Đồng cừu An Hòa + vườn nho Thái An",
    area: "Phan Rang",
    role: "Ưu tiên",
    summary: "Trải nghiệm ngắn, dễ hiểu với bé 4 tuổi; cần tránh nắng gắt.",
  },
  {
    name: "Vịnh Vĩnh Hy",
    area: "Phan Rang",
    role: "Ưu tiên",
    summary: "Đi tàu đáy kính nếu biển êm; hỏi giá và tình hình sóng trước.",
  },
  {
    name: "Dalat Wonderland / C'KidZone",
    area: "Đà Lạt",
    role: "Dự phòng",
    summary: "Phương án trong nhà khi mưa chiều hoặc bé đã mệt.",
  },
  {
    name: "Hoàn Mỹ hoặc TTC Resort Ninh Chữ",
    area: "Phan Rang",
    role: "Khách sạn",
    summary: "Gần biển; Hoàn Mỹ yên hơn, TTC hợp nếu bé thích hồ bơi/công viên nước.",
  },
  {
    name: "Saphir, Dalat Wonder hoặc Mơ Stay",
    area: "Đà Lạt",
    role: "Khách sạn",
    summary: "Ưu tiên chỗ có sân/khoảng chơi; Saphir cân bằng, Wonder mạnh khi mưa.",
  },
];

export const roadRisks: Risk[] = [
  {
    title: "Say xe và mệt trên chặng dài",
    level: "Rất cao",
    mitigation: "Dùng car seat, chuẩn bị túi ói/snack, nghỉ mỗi 2 giờ.",
  },
  {
    title: "Đèo Ngoạn Mục mùa mưa",
    level: "Cao",
    mitigation: "Đi ban ngày, tránh sau 16h, kiểm tra thời tiết và tin giao thông QL27.",
  },
  {
    title: "Đèo Bảo Lộc nhiều cua và xe tải",
    level: "Rất cao",
    mitigation: "Xuất phát sáng, giữ khoảng cách, dùng số thấp khi xuống đèo.",
  },
  {
    title: "Sốc nhiệt Phan Rang và lạnh Đà Lạt",
    level: "Cao",
    mitigation: "Mang kem chống nắng, nước, nón, áo khoác mỏng và tất dài cho bé.",
  },
];

export const checklistSummary = [
  "Xe: lốp, phanh, dầu, nước làm mát, ePass và tiền BOT.",
  "Bé: thuốc say xe theo tư vấn bác sĩ, khăn ướt, snack, nước, áo mưa.",
  "Đặt trước: khách sạn gần Ninh Chữ, chỗ ở Đà Lạt có sân, slot ZooDoo, tour Vĩnh Hy nếu đi.",
  "Trước ngày lên đèo: kiểm tra thời tiết QL27/đèo Ngoạn Mục và QL20/đèo Bảo Lộc.",
] as const;
