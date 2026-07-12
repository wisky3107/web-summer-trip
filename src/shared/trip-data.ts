export type WeatherCard = {
  place: string;
  climate: string;
  temperature: string;
  note: string;
};

export type ItineraryDay = {
  day: string;
  title: string;
  morning: string;
  noon: string;
  evening: string;
  /** Collapsed tips; Place/Hotel IDs become in-page links. */
  tips: string[];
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

export const itinerary: ItineraryDay[] = [
  {
    day: "Ngày 1",
    title: "TP.HCM → Phan Rang",
    morning: "Xuất phát sớm, nghỉ mỗi 2 giờ để bé đỡ mệt.",
    noon: "Ăn và nghỉ trên đường.",
    evening: "P1 Ninh Chữ tắm biển nhẹ · Ăn hải sản · Nhận phòng H-P1/H-P2",
    tips: [
      "Hai lộ trình: cao tốc (nhanh, nghỉ trạm Km47 Phan Thiết - Dầu Giây / Km205 Vĩnh Hảo - Phan Thiết) hoặc rẽ ven biển (chậm, nhiều ảnh).",
      "Giữa đường chỉ chọn tối đa 1 điểm ảnh: B-P9 Cà Ná (gần nhất trên đường vào Phan Rang) - hoặc B-P10 Bàu Trắng / B-P11 Cổ Thạch nếu chịu lệch lịch khoảng 1-2 giờ.",
      "Không nhồi Mũi Né + Bàu Trắng + Cổ Thạch cùng Ngày 1 với bé 4 tuổi; giữ sức cho P1 Ninh Chữ chiều.",
      "Đổ xăng trước khi vào cao tốc - một số trạm xăng trên tuyến chưa ổn định.",
      "Tối: tắm biển nhẹ P1; nếu còn sức đi bộ ngắn B-P7 Bờ kè Đông Hải. Ưu tiên nhận phòng sớm.",
    ],
  },
  {
    day: "Ngày 2",
    title: "Phan Rang nhẹ nhàng",
    morning: "P2 Đồng cừu An Hòa → P3 Vườn nho Thái An",
    noon: "Về khách sạn nghỉ trưa bắt buộc.",
    evening: "P4 Vĩnh Hy nếu biển êm · hoặc B-P1 Hang Rái · hoặc P5 Tháp Po Klong Garai",
    tips: [
      "P4 Vĩnh Hy vẫn đáng ưu tiên nếu gió/sóng êm - kiểm tra trước khi đặt tàu kính.",
      "B-P1 Hang Rái chỉ là dự phòng: đá trơn, mép nguy hiểm với bé 4 tuổi, không xếp làm điểm chính.",
      "Muốn check-in gần phố thay vì đi xa: B-P8 Vườn chà là (buổi sáng/chiều mát) hoặc B-P6 Điện gió Đầm Nại lúc chiều.",
      "Chiều tối nhẹ trong thành phố: B-P7 Bờ kè Đông Hải - đi bộ, hoàng hôn, cafe ven kè.",
      "Giữ tối đa 2–3 điểm cả ngày; nếu đã đi P2+P3 sáng thì chiều chỉ chọn một trong P4 / P5 / B-P6.",
    ],
  },
  {
    day: "Ngày 3",
    title: "Phan Rang → Đà Lạt",
    morning: "Đi QL27, đèo Ngoạn Mục ban ngày.",
    noon: "Nhận phòng H-D1/H-D2/H-D3 và nghỉ ở Đà Lạt.",
    evening: "D4 Quảng trường Lâm Viên / Hồ Xuân Hương nếu trời khô.",
    tips: [
      "Xuất phát ban ngày; tránh đèo Ngoạn Mục sau 16h khi mưa.",
      "Không nhồi thêm điểm Phan Rang buổi sáng - ưu tiên giữ sức cho đèo.",
      "Giữa đèo: nghỉ ngắn B-D11 Trạm dừng Ngoạn Mục (view + nước) - đậu sát lề, không đứng giữa cua.",
      "Tới Đà Lạt: nhận phòng nghỉ trước; nếu trời khô và bé còn khỏe → D4 hoặc B-D9 Thung Lũng Tình Yêu ngắn (không cả hai).",
    ],
  },
  {
    day: "Ngày 4",
    title: "Đà Lạt cho bé",
    morning: "D1 ZooDoo hoặc D2 Puppy Farm/Mongo · có thể ghép D3 Vườn dâu",
    noon: "Về khách sạn nghỉ, giữ sức cho ngày về.",
    evening: "B-D4 Dalat Wonderland nếu mưa lớn · hoặc B-D1 C'KidZone nếu cần trong nhà",
    tips: [
      "D1 ZooDoo xa (~34–35 km) - đặt slot sáng, không chạy thêm điểm xa cùng buổi.",
      "Muốn săn mây / check-in thay farm: B-D8 Cổng Trời sáng sớm (áo ấm) - hoặc B-D10 Samten Hills như một điểm chính cả sáng (xa ~30–35 km, không ghép ZooDoo).",
      "D2 Puppy Farm/Mongo Land: chọn Mongo nếu bé thích chơi; Puppy/Chika nếu muốn gần và nhẹ hơn.",
      "B-D4 Dalat Wonderland mạnh khi mưa: khu trong nhà, hợp thay chiều nếu mưa lớn.",
      "Nếu năng lượng thấp: một nông trại sáng + nghỉ trưa dài, bỏ ghép D3 và bỏ check-in thêm.",
    ],
  },
  {
    day: "Ngày 5",
    title: "Đà Lạt → TP.HCM",
    morning: "Xuất phát sáng, không đi đèo Bảo Lộc khi tối.",
    noon: "Ăn ở Bảo Lộc hoặc Madagui.",
    evening: "Về nhà, giữ lịch nhẹ vì bé đã mệt tích lũy.",
    tips: [
      "Xuất phát sớm để xuống đèo Bảo Lộc ban ngày; giữ khoảng cách với xe tải.",
      "Giữa đường chỉ chọn 1 điểm nghỉ/ảnh: B-D12 Madagui (bé chạy nhẹ) hoặc B-D13 Tâm Châu Bảo Lộc (đồi chè + trà) - không nhồi cả hai.",
      "Không dừng lung tung trên đèo Bảo Lộc (cua gắt, xe tải); chỉ pullout có chỗ đậu nếu trời khô.",
      "Không chen điểm vui chơi sáng ở Đà Lạt - ưu tiên đường về an toàn.",
      "Chuẩn bị snack / túi say xe; nghỉ ngắn nếu bé mệt.",
    ],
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
