export type ChecklistGroup = {
  id: string;
  title: string;
  items: string[];
};

export const checklistGroups: ChecklistGroup[] = [
  {
    id: "xe",
    title: "Xe",
    items: [
      "Kiểm tra lốp, phanh, dầu, nước làm mát",
      "Ghế car seat cho bé 4 tuổi",
      "Bơm lốp đủ áp suất",
      "Bộ sửa lốp / cái kích",
      "ePass / tiền BOT ~200K",
    ],
  },
  {
    id: "be",
    title: "Bé",
    items: [
      "Thuốc say xe, hạ sốt (liều bác sĩ)",
      "Túi ói, khăn ướt",
      "Đồ chơi, tablet + tai nghe",
      "Snack, nước, sữa",
      "Kem chống nắng SPF50+, nón",
      "Áo mưa + áo khoác Đà Lạt",
    ],
  },
  {
    id: "dat-truoc",
    title: "Đặt trước",
    items: [
      "KS Phan Rang 1 đêm – Hoàn Mỹ hoặc TTC (Ninh Chữ)",
      "KS Đà Lạt 2 đêm – Saphir / Mơ Stay / Wonder",
      "Hỏi chính sách bé 4 tuổi + parking",
      "Tour Vĩnh Hy (nếu đi)",
      "Check mở cửa ZooDoo, Wonderland",
      "Đặt slot ZooDoo 09:00–10:00",
      "Check thời tiết QL27/đèo Ngoạn Mục trong 24h trước khi đi",
    ],
  },
];

export function checklistStorageKey(groupId: string, index: number): string {
  return `summer-trip-check_${groupId}_${index}`;
}
