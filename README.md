# web-summer-trip

Kế hoạch du lịch xe hơi **Phan Rang + Đà Lạt** cho gia đình 2 vợ chồng + bé 4 tuổi (mùa hè 2026).

**Live:** [https://web-summer-trip.vercel.app](https://web-summer-trip.vercel.app)  
**Repo:** [https://github.com/wisky3107/web-summer-trip](https://github.com/wisky3107/web-summer-trip)

## Chạy local

```bash
pnpm install
pnpm dev
```

Mở [http://localhost:3000](http://localhost:3000).

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS
- Deploy trên Vercel
- Nguồn nội dung: `phan-rang-da-lat-trip-plan.md`
- HTML cũ (tham chiếu): `index.html`, `phan-rang-da-lat-trip-plan.html`

## Ảnh Google Maps (tùy chọn)

Trên Vercel, thêm `GOOGLE_MAPS_API_KEY` và bật Places API + Maps Static API. Endpoint hiện tại: `api/place-image.js` (sẽ port sang Next.js route handler).

## Agent workflow

Dự án dùng vibe-web-director. Xem `AGENTS.md`, `PROJECT_BRIEF.md`, `TASKS.md`.
