import { expect, test } from "@playwright/test";

test("home page shows core trip sections", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: "Phan Rang + Đà Lạt" })).toBeVisible();
  await expect(page.getByText("Trạng thái chuyến đi · 20/07/2026")).toBeVisible();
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
