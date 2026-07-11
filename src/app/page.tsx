import {
  checklistSummary,
  itinerary,
  placeSummaries,
  roadRisks,
  routeOverview,
  verificationHighlights,
  weatherCards,
} from "@/shared/trip-data";

const sectionStyle =
  "rounded-[2rem] border border-white/70 bg-white/85 p-5 shadow-sm shadow-slate-200/80 backdrop-blur";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-5 px-4 py-5 sm:px-6 lg:py-10">
      <section className="overflow-hidden rounded-[2rem] bg-slate-950 text-white shadow-xl shadow-sky-900/20">
        <div className="bg-[radial-gradient(circle_at_top_right,_rgba(14,165,233,0.45),_transparent_22rem),radial-gradient(circle_at_bottom_left,_rgba(5,150,105,0.42),_transparent_18rem)] p-6 sm:p-8">
          <p className="mb-4 inline-flex rounded-full bg-white/12 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-sky-100">
            5N4Đ · gia đình 2+1 · xe riêng
          </p>
          <h1 className="max-w-3xl text-4xl font-black tracking-tight sm:text-6xl">
            Phan Rang + Đà Lạt
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg">
            Kế hoạch xe hơi cho gia đình 2 vợ chồng + bé 4 tuổi · mùa hè 2026.
            Biển Ninh Chữ, nông trại Đà Lạt, chỗ nghỉ có khoảng chơi, và phương án
            dự phòng khi nắng gắt hoặc mưa chiều.
          </p>
        </div>
      </section>

      <section className={sectionStyle}>
        <SectionHeading kicker="Cung đường" title="Tam giác TP.HCM → Phan Rang → Đà Lạt → TP.HCM" />
        <div className="mt-4 grid gap-3">
          {routeOverview.map((leg) => (
            <div key={leg} className="rounded-2xl bg-sky-50 px-4 py-3 text-sm leading-6 text-slate-700">
              {leg}
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm font-semibold text-emerald-700">
          Nguyên tắc với bé 4 tuổi: tối đa 2-3 điểm/ngày, nghỉ trưa 1.5-2 giờ,
          ưu tiên hoạt động ngoài trời buổi sáng.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        {weatherCards.map((card) => (
          <article key={card.place} className={sectionStyle}>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-600">Thời tiết tháng 7</p>
            <h2 className="mt-2 text-2xl font-black text-slate-950">{card.place}</h2>
            <p className="mt-1 text-sm font-semibold text-slate-600">
              {card.climate} · {card.temperature}
            </p>
            <p className="mt-4 leading-7 text-slate-700">{card.note}</p>
          </article>
        ))}
      </section>

      <section className={sectionStyle}>
        <SectionHeading kicker="Verify 11/07/2026" title="Điểm đã kiểm tra lại" />
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {verificationHighlights.map((item) => (
            <article key={item.title} className="rounded-2xl border border-slate-100 bg-white p-4">
              <h3 className="font-bold text-slate-950">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={sectionStyle}>
        <SectionHeading kicker="Lịch trình" title="5 ngày 4 đêm, ít chạy điểm" />
        <div className="mt-5 grid gap-4">
          {itinerary.map((day) => (
            <article key={day.day} className="rounded-3xl border border-slate-100 bg-slate-50 p-4">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <p className="text-sm font-black uppercase tracking-[0.18em] text-emerald-700">{day.day}</p>
                <h3 className="text-xl font-black text-slate-950">{day.title}</h3>
              </div>
              <dl className="mt-4 grid gap-3 text-sm leading-6 text-slate-700">
                <InfoRow label="Sáng" value={day.morning} />
                <InfoRow label="Trưa" value={day.noon} />
                <InfoRow label="Chiều/tối" value={day.evening} />
              </dl>
            </article>
          ))}
        </div>
      </section>

      <section className={sectionStyle}>
        <SectionHeading kicker="Điểm chính + dự phòng" title="Chọn ít, có đường lui" />
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {placeSummaries.map((place) => (
            <article key={place.name} className="rounded-2xl border border-slate-100 bg-white p-4">
              <div className="flex flex-wrap gap-2 text-xs font-bold uppercase tracking-[0.14em]">
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-emerald-700">{place.area}</span>
                <span className="rounded-full bg-amber-50 px-3 py-1 text-amber-700">{place.role}</span>
              </div>
              <h3 className="mt-3 text-lg font-black text-slate-950">{place.name}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{place.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={sectionStyle}>
        <SectionHeading kicker="Rủi ro + checklist" title="Những thứ cần kiểm trước khi đi" />
        <div className="mt-4 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="grid gap-3">
            {roadRisks.map((risk) => (
              <article key={risk.title} className="rounded-2xl bg-rose-50 p-4">
                <p className="text-xs font-black uppercase tracking-[0.16em] text-rose-700">{risk.level}</p>
                <h3 className="mt-1 font-black text-slate-950">{risk.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-700">{risk.mitigation}</p>
              </article>
            ))}
          </div>
          <ul className="grid gap-3 rounded-2xl bg-emerald-50 p-4 text-sm leading-6 text-slate-700">
            {checklistSummary.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}

function SectionHeading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div>
      <p className="text-sm font-black uppercase tracking-[0.2em] text-sky-700">{kicker}</p>
      <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">{title}</h2>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-1 sm:grid-cols-[5rem_1fr]">
      <dt className="font-black text-slate-950">{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}
