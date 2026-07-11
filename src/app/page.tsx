import { TripChecklist } from "@/features/checklist/TripChecklist";
import { LinkedItineraryText } from "@/features/itinerary/LinkedItineraryText";
import { TripMap } from "@/features/map/TripMap";
import { TripSectionNav } from "@/features/nav/TripSectionNav";
import { PlacesHotelsBrowser } from "@/features/places/PlacesHotelsBrowser";
import { TripStatusPanel } from "@/features/status/TripStatusPanel";
import {
  itinerary,
  roadRisks,
  routeOverview,
  verificationHighlights,
  weatherCards,
} from "@/shared/trip-data";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-5 px-4 py-5 sm:px-6 lg:py-10">
      <section className="trip-hero">
        <div className="trip-hero-inner">
          <div>
            <p className="trip-hero-badge">5N4Đ · gia đình 2+1 · xe riêng</p>
            <h1 className="trip-hero-title">Phan Rang + Đà Lạt</h1>
            <p className="trip-hero-lede">
              Kế hoạch xe hơi cho gia đình 2 vợ chồng + bé 4 tuổi · mùa hè 2026.
              Biển Ninh Chữ, nông trại Đà Lạt, chỗ nghỉ có khoảng chơi, và phương án
              dự phòng khi nắng gắt hoặc mưa chiều.
            </p>
          </div>
          <div className="trip-hero-aside" aria-hidden="true">
            <span>Biển · 07</span>
            <span>Rừng · 07</span>
            <span>Về nhà · 07</span>
          </div>
        </div>
      </section>

      <TripSectionNav />

      <TripStatusPanel />

      <section id="route" className="trip-section">
        <SectionHeading kicker="Cung đường" title="Tam giác TP.HCM → Phan Rang → Đà Lạt → TP.HCM" />
        <div className="mt-4 grid gap-3">
          {routeOverview.map((leg) => (
            <div key={leg} className="trip-note-card">
              {leg}
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm font-semibold text-[var(--color-forest-deep)]">
          Nguyên tắc với bé 4 tuổi: tối đa 2-3 điểm/ngày, nghỉ trưa 1.5-2 giờ,
          ưu tiên hoạt động ngoài trời buổi sáng.
        </p>
      </section>

      <TripMap />

      <section id="weather" className="grid scroll-mt-16 gap-4 md:grid-cols-[1.15fr_0.85fr]">
        {weatherCards.map((card, index) => (
          <article
            key={card.place}
            className={`trip-section ${index === 0 ? "md:row-span-1" : ""}`}
          >
            <p className="trip-kicker text-[var(--color-sun)]">Thời tiết tháng 7</p>
            <h2 className="trip-heading">{card.place}</h2>
            <p className="mt-1 text-sm font-semibold text-[var(--color-ink-muted)]">
              {card.climate} · {card.temperature}
            </p>
            <p className="mt-4 leading-7 text-[var(--color-ink-muted)]">{card.note}</p>
          </article>
        ))}
      </section>

      <section className="trip-section">
        <SectionHeading kicker="Verify 11/07/2026" title="Điểm đã kiểm tra lại" />
        <div className="mt-4 grid gap-3 sm:grid-cols-[1.05fr_0.95fr]">
          {verificationHighlights.map((item) => (
            <article key={item.title} className="trip-inset-card">
              <h3 className="font-display text-lg font-semibold text-[var(--color-ink)]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[var(--color-ink-muted)]">{item.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="itinerary" className="trip-section">
        <SectionHeading kicker="Lịch trình" title="5 ngày 4 đêm, ít chạy điểm" />
        <div className="mt-5 grid gap-4">
          {itinerary.map((day) => (
            <article key={day.day} className="trip-day-card">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <p className="text-sm font-bold uppercase tracking-[0.14em] text-[var(--color-forest-deep)]">
                  {day.day}
                </p>
                <h3 className="font-display text-xl font-semibold text-[var(--color-ink)]">
                  {day.title}
                </h3>
              </div>
              <dl className="mt-4 grid gap-3 text-sm leading-6 text-[var(--color-ink-muted)]">
                <InfoRow label="Sáng" value={day.morning} />
                <InfoRow label="Trưa" value={day.noon} />
                <InfoRow label="Chiều/tối" value={day.evening} />
              </dl>
            </article>
          ))}
        </div>
      </section>

      <PlacesHotelsBrowser />

      <section id="risks" className="trip-section">
        <SectionHeading kicker="Rủi ro đường" title="Những thứ cần kiểm trước khi lái" />
        <div className="mt-4 grid gap-3 sm:grid-cols-[0.95fr_1.05fr]">
          {roadRisks.map((risk) => (
            <article
              key={risk.title}
              className="rounded-lg border border-rose-100 bg-rose-50/80 p-4"
            >
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-rose-800">
                {risk.level}
              </p>
              <h3 className="mt-1 font-display text-lg font-semibold text-[var(--color-ink)]">
                {risk.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[var(--color-ink-muted)]">
                {risk.mitigation}
              </p>
            </article>
          ))}
        </div>
      </section>

      <TripChecklist />
    </main>
  );
}

function SectionHeading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div>
      <p className="trip-kicker">{kicker}</p>
      <h2 className="trip-heading">{title}</h2>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-1 sm:grid-cols-[5rem_1fr]">
      <dt className="font-bold text-[var(--color-ink)]">{label}</dt>
      <dd>
        <LinkedItineraryText text={value} />
      </dd>
    </div>
  );
}
