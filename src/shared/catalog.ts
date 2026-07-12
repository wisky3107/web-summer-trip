export type Region = "phanrang" | "dalat";
export type PriorityType = "priority" | "backup";

export type Place = {
  id: string;
  name: string;
  region: Region;
  type: PriorityType;
  time: string;
  category: string;
  pros: string[];
  cons: string[];
  query: string;
};

export type Hotel = {
  id: string;
  name: string;
  region: Region;
  type: PriorityType;
  nights: string;
  price: string;
  meta: string[];
  pros: string[];
  cons: string[];
  fit: string;
  signal: string;
  query: string;
};

export type HotelCombo = {
  tag: string;
  title: string;
  desc: string;
};

export const places: Place[] = [
  {
    id: "P1",
    name: "Biển Ninh Chữ",
    region: "phanrang",
    type: "priority",
    time: "Sáng + chiều mát",
    category: "Biển",
    query: "Biển Ninh Chữ Ninh Thuận",
    pros: [
      "Sóng êm, cát trắng mịn, an toàn bé tắm",
      "Gần trung tâm ~5 km",
      "Miễn phí tắm biển",
      "Nhiều resort ven biển",
    ],
    cons: [
      "Trưa nắng gắt 35°C+",
      "Mùa cao điểm T6–8 đông",
      "Hải sản giá cao nếu không hỏi trước",
      "Không có khu vui chơi trẻ em trên bãi",
    ],
  },
  {
    id: "P2",
    name: "Đồng cừu An Hòa",
    region: "phanrang",
    type: "priority",
    time: "Sáng",
    category: "Trải nghiệm",
    query: "Đồng cừu An Hòa Ninh Thuận",
    pros: [
      "Bé vuốt ve, chụp ảnh cừu",
      "Trải nghiệm độc đáo",
      "Thời gian ngắn ~1h",
      "Hot trên TikTok gia đình",
    ],
    cons: [
      "Nắng trực tiếp, ít bóng",
      "Đường đất, cần giày kín",
      "Phụ thuộc lịch chăn thả",
      "Đông cuối tuần",
    ],
  },
  {
    id: "P3",
    name: "Vườn nho Thái An",
    region: "phanrang",
    type: "priority",
    time: "Sáng",
    category: "Trải nghiệm",
    query: "Vườn nho Thái An Ninh Thuận",
    pros: [
      "Bé học cách nho mọc, nếm trái",
      "Cảnh đẹp chụp ảnh",
      "Gần cụm Phan Rang",
      "Kết hợp tốt với đồng cừu",
    ],
    cons: [
      "Không phải mùa peak nho",
      "Nắng, cần mũ/nước",
      "Một số khu thu phí cao",
      "Thời gian ngắn",
    ],
  },
  {
    id: "P4",
    name: "Vịnh Vĩnh Hy (tàu đáy kính)",
    region: "phanrang",
    type: "priority",
    time: "Sáng–trưa",
    category: "Biển",
    query: "Vịnh Vĩnh Hy Ninh Thuận tàu đáy kính",
    pros: [
      "Nước xanh ngọc, san hô đẹp",
      "Tàu kính an toàn hơn lặn cho bé",
      "Tour trọn gói tiện",
      "Di tích danh lam UNESCO",
    ],
    cons: [
      "Xa ~40 km, đèo cong",
      "Bé dễ say sóng/tàu",
      "Giá tour 300–800K/người",
      "Hủy tour khi gió mạnh",
    ],
  },
  {
    id: "P5",
    name: "Tháp Po Klong Garai",
    region: "phanrang",
    type: "priority",
    time: "Chiều mát",
    category: "Văn hóa",
    query: "Tháp Po Klong Garai Phan Rang",
    pros: [
      "Kiến trúc Chăm độc đáo",
      "Hoàng hôn đẹp",
      "Thời gian ngắn",
      "Gần trung tâm",
    ],
    cons: [
      "Ít tương tác cho bé",
      "Leo bậc thang, cần dắt tay",
      "Nắng chiều vẫn nóng",
      "Chỉ xem, không chơi",
    ],
  },
  {
    id: "B-P1",
    name: "Hang Rái",
    region: "phanrang",
    type: "backup",
    time: "Sáng–chiều",
    category: "Biển/Cảnh",
    query: "Hang Rái Ninh Thuận",
    pros: [
      "Cảnh đá + san hô độc đáo",
      "Vé rẻ ~20K",
      "Gần Vĩnh Hy",
      "Thay thế khi không đi tàu",
    ],
    cons: [
      "Đá trơn, nguy hiểm cho bé",
      "Không tắm biển",
      "Phải giữ bé sát",
      "Đông người săn ảnh",
    ],
  },
  {
    id: "B-P2",
    name: "Tắm biển Ninh Chữ (lặp)",
    region: "phanrang",
    type: "backup",
    time: "Cả ngày",
    category: "Biển",
    query: "Biển Ninh Chữ Ninh Thuận",
    pros: [
      "Nhẹ nhàng, không đi xa",
      "An toàn cho bé",
      "Miễn phí",
      "Gần khách sạn",
    ],
    cons: [
      "Ít trải nghiệm mới",
      "Nắng gắt trưa",
      "Không có hoạt động đặc biệt",
      "Có thể nhàm chán ngày 2",
    ],
  },
  {
    id: "B-P3",
    name: "Đồi cát Nam Cương",
    region: "phanrang",
    type: "backup",
    time: "Sáng sớm",
    category: "Cảnh",
    query: "Đồi cát Nam Cương Ninh Thuận",
    pros: [
      "Bé thích cát/trượt",
      "Cảnh sa mạc độc đáo",
      "Chụp ảnh đẹp",
      "Trải nghiệm khác biệt",
    ],
    cons: [
      "Nắng cực gắt 10–11h",
      "Cát nóng chân bé",
      "Xa trung tâm",
      "Không có bóng mát nhiều",
    ],
  },
  {
    id: "B-P4",
    name: "Cà phê ven biển Phan Rang",
    region: "phanrang",
    type: "backup",
    time: "Trưa / nắng gắt",
    category: "Cafe",
    query: "cà phê ven biển Ninh Chữ Phan Rang",
    pros: [
      "Có chỗ mát tránh nắng",
      "Bố mẹ nghỉ, bé hồi sức",
      "View biển thư giãn",
      "Dễ thay cho hoạt động ngoài trời",
    ],
    cons: [
      "Không phải điểm trải nghiệm chính",
      "Cần chọn quán rộng, ít khói thuốc",
      "Giờ trưa đông khách",
      "Bé dễ chán nếu ngồi lâu",
    ],
  },
  {
    id: "B-P5",
    name: "Chùa Long Sơn Cổ Tự",
    region: "phanrang",
    type: "backup",
    time: "Chiều mát",
    category: "Văn hóa",
    query: "Chùa Long Sơn Cổ Tự Phan Rang Ninh Thuận",
    pros: [
      "Yên tĩnh, ít đi bộ",
      "Thay thế Tháp Po Klong Garai",
      "Phù hợp khi muốn nhẹ nhàng",
      "Không quá xa trung tâm",
    ],
    cons: [
      "Ít hoạt động cho bé",
      "Cần giữ trật tự",
      "Không phù hợp nếu bé đang hiếu động",
      "Thời gian tham quan ngắn",
    ],
  },
  {
    id: "B-P6",
    name: "Điện gió Đầm Nại",
    region: "phanrang",
    type: "backup",
    time: "Chiều mát / hoàng hôn",
    category: "Cảnh",
    query: "Điện gió Đầm Nại Ninh Thuận",
    pros: [
      "Cảnh quạt gió rộng, chụp ảnh đẹp",
      "Gần cụm biển Ninh Chữ ~10 km",
      "Miễn phí đứng ngoài đường xem",
      "Hot check-in TikTok gần đây",
    ],
    cons: [
      "Nắng gió mạnh, ít bóng mát",
      "Không có khu vui chơi cho bé",
      "Đường vào một số góc cần hỏi dân",
      "Chỉ nên ghé ngắn, tránh trưa",
    ],
  },
  {
    id: "B-P7",
    name: "Bờ kè Đông Hải",
    region: "phanrang",
    type: "backup",
    time: "Chiều–tối",
    category: "Đi bộ",
    query: "Bờ kè Đông Hải Phan Rang Ninh Thuận",
    pros: [
      "Đi bộ nhẹ, ngắm hoàng hôn biển",
      "Gần trung tâm, ít tốn sức bé",
      "Có chỗ ngồi / cafe ven kè",
      "Check-in dễ, không cần vé",
    ],
    cons: [
      "Chiều cuối tuần đông người",
      "Ít hoạt động nếu bé muốn chạy nhảy",
      "Gió biển lạnh về tối",
      "Không thay được điểm trải nghiệm chính",
    ],
  },
  {
    id: "B-P8",
    name: "Vườn chà là Phan Rang",
    region: "phanrang",
    type: "backup",
    time: "Sáng / chiều mát",
    category: "Trải nghiệm",
    query: "Vườn chà là Phan Rang Ninh Thuận",
    pros: [
      "Check-in hot mùa hè, buồng quả đỏ rực",
      "Trong phố, không đi xa như Vĩnh Hy",
      "Bé thích nhìn cây/ trái lạ",
      "Ghép được với cafe hoặc nghỉ trưa",
    ],
    cons: [
      "Chủ yếu chụp ảnh, ít hoạt động lâu",
      "Nắng giữa trưa vẫn gắt",
      "Có thể thu phí / cần hỏi giờ mở",
      "Không thay biển hoặc nông trại chính",
    ],
  },
  {
    id: "D1",
    name: "ZooDoo",
    region: "dalat",
    type: "priority",
    time: "Sáng",
    category: "Nông trại thú",
    query: "ZooDoo Đà Lạt",
    pros: [
      "Bé cho cừu/hươu/lạc đà ăn",
      "Không gian rộng, cỏ xanh",
      "Tour 90–120 phút có zookeeper dẫn",
      "Phong cách Úc sạch sẽ",
    ],
    cons: [
      "Xa trung tâm ~34–35 km",
      "Mưa → bùn, thú ít ra",
      "Vé + thức ăn thú riêng",
      "Cuối tuần đông, nên đặt slot",
    ],
  },
  {
    id: "D2",
    name: "Puppy Farm / Mongo Land",
    region: "dalat",
    type: "priority",
    time: "Sáng",
    category: "Nông trại thú",
    query: "Puppy Farm Đà Lạt Mongo Land",
    pros: [
      "Alpaca, cừu, chó – bé thích",
      "Nhiều lựa chọn thay ZooDoo",
      "Không gian rộng",
      "Content đẹp",
    ],
    cons: [
      "Chất lượng khác nhau",
      "Một số farm xa, đèo",
      "Giá vé + combo thú",
      "Cần xe riêng",
    ],
  },
  {
    id: "D3",
    name: "Vườn dâu tây",
    region: "dalat",
    type: "priority",
    time: "Sáng",
    category: "Trải nghiệm",
    query: "vườn dâu tây Đà Lạt",
    pros: [
      "Bé tự tay hái, ăn tại vườn",
      "Giá ~100–150K/kg",
      "Kết hợp farm buổi sáng",
      'Trải nghiệm "làm nông"',
    ],
    cons: [
      "Mưa → đường đất trơn",
      'Nhiều vườn "ảo"',
      "Cần áo mưa",
      "Hết dâu tùy mùa",
    ],
  },
  {
    id: "D4",
    name: "Quảng trường Lâm Viên / Hồ Xuân Hương",
    region: "dalat",
    type: "priority",
    time: "Chiều tối",
    category: "Thư giãn",
    query: "Quảng trường Lâm Viên Hồ Xuân Hương Đà Lạt",
    pros: [
      "Miễn phí, bé chạy thoải mái",
      "Gần khách sạn trung tâm",
      "Thả diều, xe đạp",
      "Không tốn sức",
    ],
    cons: [
      "Tối CN đông, dễ lạc trẻ",
      "Mưa chiều phải dời",
      "Không có toilet sạch gần",
      "Ồn cuối tuần",
    ],
  },
  {
    id: "D5",
    name: "Khách sạn sân rộng (Saphir Dalat...)",
    region: "dalat",
    type: "priority",
    time: "Cả ngày",
    category: "Lưu trú",
    query: "Saphir Dalat Hotel sân vườn",
    pros: [
      "Bé chơi tại chỗ ở",
      "Block nghỉ trưa tiện",
      "208K views TikTok gia đình",
      "Không gian độc đáo",
    ],
    cons: [
      "Giá cao hơn homestay 30–50%",
      "Xa TT nếu resort ngoại ô",
      "Đặt trước mùa cao điểm",
      "Hết phòng T6–8",
    ],
  },
  {
    id: "B-D1",
    name: "C'KidZone",
    region: "dalat",
    type: "backup",
    time: "Mưa / chiều",
    category: "Vui chơi trong nhà",
    query: "C'KidZone Đà Lạt",
    pros: [
      "Trong nhà, an toàn mưa",
      "Ngay trung tâm",
      "Vé 50–70K",
      "Nhiều trò mới",
    ],
    cons: [
      "Không gian kín, ồn",
      "Bé chơi lâu → bố mẹ mệt",
      "Không phải thiên nhiên",
      "Giới hạn giờ",
    ],
  },
  {
    id: "B-D2",
    name: "Delight Park",
    region: "dalat",
    type: "backup",
    time: "Mưa",
    category: "Vui chơi",
    query: "Delight Park Đà Lạt",
    pros: [
      "Cả trong nhà + ngoài trời",
      "Thiết kế cho trẻ 3+",
      "Thay thế farm mưa",
      "An toàn",
    ],
    cons: [
      "Vé combo đắt",
      "Xa trung tâm",
      "Ít nổi tiếng hơn ZooDoo",
      "Cần xe",
    ],
  },
  {
    id: "B-D3",
    name: "Dang Dan Cafe & Kids House",
    region: "dalat",
    type: "backup",
    time: "Mưa nhẹ",
    category: "Cafe + chơi",
    query: "Dang Dan Cafe Kids House Đà Lạt",
    pros: [
      "Bé chơi, bố mẹ uống cà phê",
      "Không gian yên tĩnh",
      "Phù hợp mưa nhẹ",
      "Menu phong phú",
    ],
    cons: [
      "Không gian nhỏ hơn KidZone",
      "Giới hạn tuổi trò chơi",
      "Đông cuối tuần",
      "Không phải điểm tham quan chính",
    ],
  },
  {
    id: "B-D4",
    name: "Dalat Wonderland",
    region: "dalat",
    type: "backup",
    time: "Cả ngày",
    category: "Khu vui chơi",
    query: "Dalat Wonderland Hồ Tuyền Lâm",
    pros: [
      "Một nơi – nhiều trò",
      "Có mái che và khu trong nhà",
      "Backup mưa mạnh nhất",
      "Có nhà hàng/chỗ trú khi mưa",
    ],
    cons: [
      "Vé combo đắt",
      "Xa trung tâm",
      "Xếp hàng cuối tuần",
      "Một số trò ngoài trời vẫn phụ thuộc thời tiết",
    ],
  },
  {
    id: "B-D5",
    name: "GO! Đà Lạt / BigFun",
    region: "dalat",
    type: "backup",
    time: "Mưa chiều",
    category: "Vui chơi trong nhà",
    query: "GO Đà Lạt BigFun",
    pros: [
      "Ngay trung tâm",
      "Mua sắm + chơi",
      "Điều hòa, mát",
      "Không cần xe xa",
    ],
    cons: [
      "Ồn, đông",
      "Vé tính theo trò",
      "Không phải trải nghiệm thiên nhiên",
      "Bé dễ quá phấn khích",
    ],
  },
  {
    id: "B-D6",
    name: "Fresh Garden / Làng Cổ Tích",
    region: "dalat",
    type: "backup",
    time: "Mưa sáng",
    category: "Cảnh",
    query: "Fresh Garden Làng Cổ Tích Đà Lạt",
    pros: [
      "Cảnh đẹp, ít vận động mạnh",
      "Phù hợp mưa sáng",
      "Chụp ảnh gia đình",
      "Thay vườn dâu",
    ],
    cons: [
      "Bé dễ chán nếu không thích chụp ảnh",
      "Vé vào cửa",
      "Một số khu đông",
      "Không tương tác thú",
    ],
  },
  {
    id: "B-D7",
    name: "Frenzy Farm",
    region: "dalat",
    type: "backup",
    time: "Sáng",
    category: "Nông trại thú",
    query: "Frenzy Farm Đà Lạt",
    pros: [
      "Có cừu và không gian nông trại",
      "Backup khi ZooDoo đông/hết vé",
      "Hợp bé thích động vật",
      "Có thể kết hợp cafe/ảnh gia đình",
    ],
    cons: [
      "Phụ thuộc thời tiết",
      "Không nổi bật bằng ZooDoo/Puppy Farm",
      "Cần check giờ mở cửa",
      "Đường có thể trơn khi mưa",
    ],
  },
];

export const hotelCombos: HotelCombo[] = [
  {
    tag: "Khuyên dùng",
    title: "Hoàn Mỹ + Saphir",
    desc: "Cân bằng giá/chất lượng: biển yên Ninh Chữ + KS trung tâm ĐL sân rộng (208K views TikTok). Gần P1, D4.",
  },
  {
    tag: "Bé thích nước",
    title: "TTC + Dalat Wonder",
    desc: "Công viên nước Phan Rang + resort tích hợp Wonderland (backup mưa mạnh). All-in-one, ít chạy xe chiều mưa.",
  },
  {
    tag: "Bé thích sân rộng",
    title: "Hoàn Mỹ + Mơ Stay",
    desc: "Family room biển + Rừng Thông Mơ/Mơ Park. Chấp nhận xa trung tâm, cần xe mỗi ngày.",
  },
];

export const hotels: Hotel[] = [
  {
    id: "H-P1",
    name: "Hoàn Mỹ Resort Ninh Chữ",
    region: "phanrang",
    type: "priority",
    nights: "1 đêm",
    price: "~1,5–2,5 tr/đêm",
    meta: ["Beachfront Yên Ninh", "Family 2PN ~69m²", "Hồ bơi trẻ em", "Free parking"],
    pros: [
      "Sát biển Ninh Chữ, đi bộ vài phút",
      "Deluxe Family 4 NL + 2 trẻ <6",
      "Khu vui chơi trẻ em + sân vườn",
      "Yên, sạch hơn TTC",
    ],
    cons: [
      "Giá cao hơn KS 3 sao trung tâm",
      "Villa/hồ bơi riêng đắt",
      "Spa/gym ít review social",
      "Cần đặt sớm T6–8",
    ],
    fit: "Ngày 1 chiều tắm biển · Ngày 2 sáng P2/P3, trưa nghỉ KS",
    signal: "Booking/OTA · web gia đình",
    query: "Hoàn Mỹ Resort Ninh Chữ",
  },
  {
    id: "H-P2",
    name: "TTC Resort Ninh Thuận",
    region: "phanrang",
    type: "priority",
    nights: "1 đêm",
    price: "~1,2–2 tr/đêm",
    meta: ["Biển riêng Ninh Chữ", "Công viên nước", "Xe đạp free", "Bãi tắm lưới an toàn"],
    pros: [
      "Bé thích công viên nước + hồ bơi",
      "Review OTA: phù hợp gia đình",
      "Sát biển, không cần xe ra bãi",
      "Combo 2 NL + 1 trẻ <6",
    ],
    cons: [
      "Phòng hơi cũ theo một số review",
      "Công viên nước đóng ~18h",
      "Buffet sáng đông, ít món",
      "Mùi cống cục bộ",
    ],
    fit: "Bé hiếu động, muốn chơi nước ngay tại KS",
    signal: "OTA review gia đình",
    query: "TTC Resort Ninh Thuận Ninh Chữ",
  },
  {
    id: "H-P3",
    name: "Saigon Ninh Chu Hotel & Resort",
    region: "phanrang",
    type: "backup",
    nights: "1 đêm",
    price: "~2–3 tr/đêm",
    meta: ["4 sao", "Sân chơi + trông trẻ", "Hồ bơi trẻ em", "Bãi biển riêng"],
    pros: [
      "Tiện ích gia đình đầy đủ",
      "1 bé <6 tuổi miễn phí giường",
      "Gần Ninh Chữ ~5 km",
      "Nhà hàng view biển",
    ],
    cons: [
      "Không có extra bed/giường phụ",
      "Giá cao segment 4 sao",
      "Rating OTA ~7,4/10",
      "Bé 4 tuổi ngủ chung giường",
    ],
    fit: "Backup nếu Hoàn Mỹ/TTC hết phòng",
    signal: "Expedia · web resort",
    query: "Saigon Ninh Chu Hotel Resort",
  },
  {
    id: "H-D1",
    name: "Saphir Dalat Hotel",
    region: "dalat",
    type: "priority",
    nights: "2 đêm",
    price: "~800K–1,5 tr/đêm",
    meta: ["Trung tâm Phan Như Thạch", "Sân vườn + cỏ", "Free parking", "Kid zone"],
    pros: [
      "208K views TikTok gia đình có bé",
      "Sân rộng – bé chơi tại chỗ",
      "Gần D4 Quảng trường Lâm Viên",
      "Đồ cổ thú vị cho bé khám phá",
    ],
    cons: [
      "Không rộng bằng resort ngoại ô",
      "Phòng vintage – không phải gu mọi người",
      "Đông cuối tuần",
      "Kid zone nhỏ hơn MerPerle",
    ],
    fit: "Combo cân bằng nhất cho plan 5N4Đ · Ngày 3–4",
    signal: "TikTok @dulich.amthuc · Booking",
    query: "Saphir Dalat Hotel Phan Như Thạch",
  },
  {
    id: "H-D2",
    name: "Mơ Stay / Rừng Thông Mơ",
    region: "dalat",
    type: "priority",
    nights: "2 đêm",
    price: "~1,5–3 tr/đêm",
    meta: ["Hồ Tuyền Lâm ~8 km", "Mơ Park sân cát", "Nôi/cũi có", "Club trẻ em"],
    pros: [
      "Mơ Park: cầu trượt, làm bánh/pizza",
      "Sân vườn rộng giữa rừng thông",
      "Parking free – hợp xe hơi",
      "Coi KS như điểm chơi buổi sáng",
    ],
    cons: [
      "Xa trung tâm & ZooDoo (~35 km)",
      "Cần xe mỗi ngày",
      "Giá villa cao",
      "Không viral TikTok bằng Saphir",
    ],
    fit: "Ưu tiên bé chơi ngoài trời tại KS hơn đi chợ đêm",
    signal: "Web chính thức · Booking",
    query: "Mơ Stay Rừng Thông Mơ Đà Lạt Hồ Tuyền Lâm",
  },
  {
    id: "H-D3",
    name: "Dalat Wonder Resort",
    region: "dalat",
    type: "priority",
    nights: "2 đêm",
    price: "~1,5–2,8 tr/đêm",
    meta: ["Hồ Tuyền Lâm", "Wonderland trong KS", "Hồ bơi trẻ em", "Family room"],
    pros: [
      "Gom Dalat Wonderland – backup mưa",
      "Family room 4–5 người",
      "Bé <6 miễn phí giường phụ",
      "Resort 5 sao view hồ",
    ],
    cons: [
      "Xa trung tâm (~7 km Lâm Viên)",
      "Giá T7/CN cao",
      "Một số trò ngoài trời phụ thuộc mưa",
      "Cần xe hoặc shuttle",
    ],
    fit: "Dự báo mưa chiều nhiều · thay B-D4 không cần chạy xa",
    signal: "TikTok voucher · Traveloka",
    query: "Dalat Wonder Resort Hồ Tuyền Lâm",
  },
  {
    id: "H-D4",
    name: "MerPerle Dalat Hotel",
    region: "dalat",
    type: "backup",
    nights: "2 đêm",
    price: "~1,2–2 tr/đêm",
    meta: ["Kid Club tầng B1", "Hồ bơi nước ấm", "Gần trung tâm hơn Mơ Stay", "VR + nhà banh"],
    pros: [
      "Chơi trong nhà khi mưa tốt",
      "Nhà banh, Jump, Lego",
      "Hồ bơi ấm cho bé",
      "Gần trung tâm hơn resort hồ",
    ],
    cons: [
      "Sân ngoài trời không rộng bằng Saphir",
      "Game Center tính phí",
      "Ồn cuối tuần",
      "Ít signal TikTok gia đình",
    ],
    fit: "Backup mưa: thay C'KidZone nếu ở trung tâm",
    signal: "Web chính thức MerPerle",
    query: "MerPerle Dalat Hotel",
  },
  {
    id: "H-D5",
    name: "Grand Mercure Dalat",
    region: "dalat",
    type: "backup",
    nights: "2 đêm",
    price: "~2–3,5 tr/đêm",
    meta: ["Family Deluxe 50m²", "Gần sân chơi trẻ", "Hồ bơi + vườn hoa", "5 sao"],
    pros: [
      "Phòng family gần khu trẻ em",
      "Vườn rộng, e-bike trong KS",
      "Chất lượng 5 sao ổn định",
      "Block nghỉ trưa bé tiện",
    ],
    cons: [
      "Giá cao nhất nhóm gợi ý",
      "Xa ZooDoo/Puppy Farm",
      "Ít content TikTok VN",
      "Overkill nếu chỉ ngủ + đi chơi",
    ],
    fit: "Ngân sách cao, muốn resort cao cấp có sân chơi",
    signal: "Web Grand Mercure · OTA",
    query: "Grand Mercure Dalat",
  },
];

export function googleMapsUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function googleReviewUrl(query: string): string {
  return `https://www.google.com/search?q=${encodeURIComponent(`${query} review`)}`;
}

export function regionLabel(region: Region): string {
  return region === "phanrang" ? "Phan Rang" : "Đà Lạt";
}
