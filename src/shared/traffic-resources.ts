export type TrafficSource = {
  name: string;
  url: string;
  note: string;
};

export type TrafficResourceGuide = {
  routeLabel: string;
  intro: string;
  sources: TrafficSource[];
  watchFor: string[];
};

type DriveRouteId = "hcm-phanrang" | "phanrang-dalat" | "dalat-hcm" | "generic";

export function detectDriveRouteId(title: string): DriveRouteId {
  const lower = title.toLowerCase();
  if (lower.includes("tp.hcm") && lower.includes("phan rang")) return "hcm-phanrang";
  if (lower.includes("phan rang") && lower.includes("đà lạt")) return "phanrang-dalat";
  if (lower.includes("đà lạt") && lower.includes("tp.hcm")) return "dalat-hcm";
  return "generic";
}

const guides: Record<DriveRouteId, TrafficResourceGuide> = {
  "hcm-phanrang": {
    routeLabel: "TP.HCM → Phan Rang (cao tốc LT–DG, QL1)",
    intro:
      "Để cập nhật nhanh ùn tắc, tai nạn và điểm kẹt trên chặng này, ưu tiên các nguồn sau (cập nhật thủ công — không tự động như Google AI).",
    sources: [
      {
        name: "Cổng thông tin giao thông TP.HCM",
        url: "https://giaothong.hochiminhcity.gov.vn/",
        note: "Mật độ xe, ùn tắc và sự cố trên địa bàn TP.HCM.",
      },
      {
        name: "VnExpress · Giao thông",
        url: "https://vnexpress.net/giao-thong",
        note: "Tin ùn tắc QL1, cao tốc Long Thành – Dầu Giày, Bình Thuận – Ninh Thuận.",
      },
      {
        name: "Google Maps · giao thông",
        url: "https://www.google.com/maps/dir/H%C3%93+Ch%C3%AD+Minh/Phan+Rang/data=!4m2!4m1!3e0",
        note: "Bật lớp giao thông (traffic) trên tuyến đang chạy.",
      },
      {
        name: "Facebook · Otox Sai Gon",
        url: "https://www.facebook.com/groups/otoxsaigon/",
        note: "Cộng đồng báo tai nạn, chốt chặn trên cao tốc về miền Đông.",
      },
    ],
    watchFor: [
      "Kẹt xe cao tốc LT–DG cuối tuần 8–10h sáng",
      "Xe tải/container trên QL1 đoạn Bình Thuận – Ninh Thuận",
      "Camera phạt nguội — giữ tốc độ cao tốc",
    ],
  },
  "phanrang-dalat": {
    routeLabel: "Phan Rang → Đà Lạt (QL27, đèo Ngoạn Mục)",
    intro:
      "Chặng đèo dễ thay đổi theo mưa: kiểm tra sụt lở, cây đổ và tạm ngưng lưu thông trước khi lên QL27.",
    sources: [
      {
        name: "VnExpress · Giao thông",
        url: "https://vnexpress.net/giao-thong",
        note: "Tin QL27, đèo Ngoạn Mục, sạt lở và cây đổ.",
      },
      {
        name: "VOV · Giao thông",
        url: "https://vov.vn/giao-thong",
        note: "Thông tin tạm ngưng / mở lại tuyến đèo.",
      },
      {
        name: "Google Maps · giao thông",
        url: "https://www.google.com/maps/dir/Phan+Rang/%C4%90%C3%A0+L%E1%BA%A1t/data=!4m2!4m1!3e0",
        note: "Xem tắc điểm trên QL27 và thời gian đi dự kiến.",
      },
      {
        name: "Tìm tin QL27 hôm nay",
        url: "https://www.google.com/search?q=QL27+%C4%91%C3%A8o+Ngo%E1%BA%A1n+M%E1%BB%A5c+s%E1%BB%A5t+l%E1%BB%9F+k%E1%BA%B9t+xe+h%C3%B4m+nay",
        note: "Tìm nhanh báo mới nhất về sụt lở / kẹt xe trên cung này.",
      },
    ],
    watchFor: [
      "Mưa lớn → cây đổ, nước tràn, tầm nhìn kém",
      "Say xe / bé ói — nghỉ giữa đèo",
      "Chênh nhiệt 36°C → ~18°C — mang áo khoác cho bé",
    ],
  },
  "dalat-hcm": {
    routeLabel: "Đà Lạt → TP.HCM (QL20, đèo Bảo Lộc)",
    intro:
      "Đèo Bảo Lộc nhiều cua, xe tải và sương mù sáng sớm — kiểm tra trước khi xuống đèo.",
    sources: [
      {
        name: "VnExpress · Giao thông",
        url: "https://vnexpress.net/giao-thong",
        note: "Tin đèo Bảo Lộc, QL20, kẹt Madagui / Đức Trọng.",
      },
      {
        name: "Thanh Niên · Giao thông",
        url: "https://thanhnien.vn/giao-thong/",
        note: "Tin sạt lở, tai nạn và ùn tắc trên tuyến về TP.HCM.",
      },
      {
        name: "Google Maps · giao thông",
        url: "https://www.google.com/maps/dir/%C4%90%C3%A0+L%E1%BA%A1t/H%C3%93+Ch%C3%AD+Minh/data=!4m2!4m1!3e0",
        note: "Lớp traffic trên QL20 và thời gian về nhà.",
      },
      {
        name: "Tìm tin đèo Bảo Lộc hôm nay",
        url: "https://www.google.com/search?q=%C4%91%C3%A8o+B%E1%BA%A3o+L%E1%BB%99c+k%E1%BA%B9t+xe+s%E1%BB%A5t+l%E1%BB%9F+h%C3%B4m+nay",
        note: "Tìm nhanh tình trạng đèo và sự cố mới nhất.",
      },
    ],
    watchFor: [
      "Sương mù 5–8h — cân nhắc xuất phát sau 8h",
      "Đèo dốc — dùng số thấp, tránh rà phanh liên tục",
      "Bé mệt ngày về — nghỉ sớm, không chạy thêm điểm",
    ],
  },
  generic: {
    routeLabel: "Cung đường đang di chuyển",
    intro: "Kiểm tra giao thông thời gian thực trước khi tiếp tục lái.",
    sources: [
      {
        name: "VnExpress · Giao thông",
        url: "https://vnexpress.net/giao-thong",
        note: "Tin ùn tắc và tai nạn trên toàn quốc.",
      },
      {
        name: "Google Maps · giao thông",
        url: "https://www.google.com/maps",
        note: "Bật lớp traffic trên tuyến đang đi.",
      },
    ],
    watchFor: ["Nghỉ mỗi 2 giờ nếu bé mệt", "Không lái đèo ban đêm khi mưa"],
  },
};

export function getTrafficResourcesForDrive(title: string): TrafficResourceGuide {
  return guides[detectDriveRouteId(title)];
}
