import { expect, test } from "@playwright/test";

test("home page shows core trip sections", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: "Phan Rang + Đà Lạt" })).toBeVisible();
  await expect(page.getByText("Trạng thái chuyến đi · 13/07/2026")).toBeVisible();
  await expect(page.getByText("Chỉnh giờ thực tế (trễ / sớm hơn lịch)")).toBeVisible();
  await expect(page.getByRole("link", { name: "Kiểm tra cung đường sắp đi trên Google" })).toBeVisible();
  await expect(page.getByText("Cổng thông tin giao thông TP.HCM")).toBeVisible();
  await expect(page.getByText("Bản đồ lịch trình")).toBeVisible();
  await expect(page.getByRole("heading", { name: "5 ngày 4 đêm, ít chạy điểm" })).toBeVisible();
  await expect(page.getByText("Địa điểm & khách sạn")).toBeVisible();
  await expect(page.getByText("Checklist trước khi đi")).toBeVisible();
});

test("section nav jumps to itinerary", async ({ page }) => {
  await page.goto("/");

  const nav = page.getByRole("navigation", { name: "Mục nhanh trên trang" });
  await expect(nav.getByRole("link", { name: "Lịch trình" })).toBeVisible();

  await nav.getByRole("link", { name: "Lịch trình" }).click();
  await expect(page.locator("#itinerary")).toBeInViewport();
  await expect(page.getByRole("heading", { name: "5 ngày 4 đêm, ít chạy điểm" })).toBeVisible();
});

test("itinerary place id jumps to place card", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("link", { name: "P2", exact: true }).first().click();
  await expect(page.locator("#place-P2")).toBeVisible();
  await expect(page.locator("#place-P2")).toContainText("Đồng cừu An Hòa");
});

test("day tips stay collapsed until opened, then link to new place cards", async ({
  page,
}) => {
  await page.goto("/");

  const day2 = page.locator("#itinerary article").filter({ hasText: "Ngày 2" });
  const tips = day2.locator("details");
  await expect(tips).toBeVisible();
  await expect(tips).not.toHaveAttribute("open", "");
  await expect(day2.getByText("Hang Rái chỉ là dự phòng")).toBeHidden();

  await tips.locator("summary").click();
  await expect(tips).toHaveAttribute("open", "");
  await expect(day2.getByText("Hang Rái chỉ là dự phòng")).toBeVisible();

  await day2.getByRole("link", { name: "B-P6", exact: true }).first().click();
  await expect(page.locator("#place-B-P6")).toBeVisible();
  await expect(page.locator("#place-B-P6")).toContainText("Điện gió Đầm Nại");
});

test("day 1 tips link to mid-route stop Cà Ná", async ({ page }) => {
  await page.goto("/");

  const day1 = page.locator("#itinerary article").filter({ hasText: "Ngày 1" });
  await day1.locator("details summary").click();
  await day1.getByRole("link", { name: "B-P9", exact: true }).first().click();
  await expect(page.locator("#place-B-P9")).toBeVisible();
  await expect(page.locator("#place-B-P9")).toContainText("Cà Ná");
});

test("during trip shows live location ETA and nearby suggestions", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["geolocation"]);
  await context.setGeolocation({ latitude: 11.5908, longitude: 109.0207 });

  await page.goto("/");

  await page.getByText("Chỉnh giờ thực tế (trễ / sớm hơn lịch)").click();
  await page.getByRole("button", { name: /Bắt đầu/ }).click();
  await expect(page.getByText("Đang đi", { exact: true })).toBeVisible();

  const live = page.getByTestId("live-trip-geo");
  await expect(live).toBeVisible();
  await expect(live.getByText("Vị trí thiết bị")).toBeVisible({ timeout: 15_000 });
  const liveMap = page.getByTestId("live-trip-map");
  await expect(liveMap).toBeVisible();
  await expect(liveMap.getByTitle(/Bản đồ từ vị trí hiện tại/)).toBeVisible();
  await expect(liveMap.getByRole("link", { name: "Mở trên Google Maps" })).toBeVisible();
  await expect(live.getByText("ETA tới điểm tiếp theo")).toBeVisible();
  await expect(live.getByText("Gợi ý gần bạn (check-in + dự phòng)")).toBeVisible();
  await expect(live.getByText("B-D11")).toBeVisible();
});
