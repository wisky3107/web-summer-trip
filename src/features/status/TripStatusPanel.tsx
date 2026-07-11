"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { LinkedItineraryText } from "@/features/itinerary/LinkedItineraryText";
import {
  addScheduleOffsetMinutes,
  departureFromOffset,
  formatOffsetLabel,
  getScheduleOffsetServerSnapshot,
  getScheduleOffsetSnapshot,
  offsetFromActualDeparture,
  offsetToAlignStopStart,
  resetScheduleOffset,
  setScheduleOffsetMinutes,
  subscribeScheduleOffset,
  toDatetimeLocalValue,
} from "@/shared/trip-schedule-offset";
import {
  formatDuration,
  getTripStatus,
  statusHeadline,
} from "@/shared/trip-status";

const sectionStyle =
  "rounded-[2rem] border border-white/70 bg-white/85 p-5 shadow-sm shadow-slate-200/80 backdrop-blur";

const shiftButtonClass =
  "rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 hover:border-emerald-300 hover:bg-emerald-50";

export function TripStatusPanel() {
  const offsetMinutes = useSyncExternalStore(
    subscribeScheduleOffset,
    getScheduleOffsetSnapshot,
    getScheduleOffsetServerSnapshot,
  );

  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);

  const status = getTripStatus(now, { scheduleOffsetMinutes: offsetMinutes });

  const phaseBadge =
    status.phase === "before"
      ? "Sắp đi"
      : status.phase === "after"
        ? "Đã xong"
        : "Đang đi";

  const departureValue = toDatetimeLocalValue(departureFromOffset(offsetMinutes));

  function handleDepartureChange(value: string) {
    if (!value) return;
    const actual = new Date(value);
    if (Number.isNaN(actual.getTime())) return;
    setScheduleOffsetMinutes(offsetFromActualDeparture(actual));
  }

  function handleStartNextNow() {
    if (!status.next) return;
    const aligned = offsetToAlignStopStart(status.next.id, new Date());
    if (aligned == null) return;
    setScheduleOffsetMinutes(aligned);
  }

  return (
    <section className={`${sectionStyle} border-emerald-200/80 bg-gradient-to-br from-emerald-50/90 to-sky-50/80`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.2em] text-emerald-700">
            Trạng thái chuyến đi · 20/07/2026
          </p>
          <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
            {statusHeadline(status)}
          </h2>
          {offsetMinutes !== 0 && (
            <p className="mt-1 text-sm font-semibold text-amber-700">
              {formatOffsetLabel(offsetMinutes)} so với kế hoạch
            </p>
          )}
        </div>
        <span className="rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
          {phaseBadge}
        </span>
      </div>

      {status.phase !== "after" && status.next && status.msUntilNext != null && (
        <div className="mt-5 rounded-2xl border border-emerald-100 bg-white/80 p-4">
          <p className="text-xs font-black uppercase tracking-[0.16em] text-sky-700">
            Địa điểm tiếp theo
          </p>
          <p className="mt-2 text-lg font-black text-slate-950">{status.next.title}</p>
          {status.next.placeId && (
            <p className="mt-1 text-sm text-slate-600">
              Mã:{" "}
              <a
                href={`#place-${status.next.placeId}`}
                className="font-semibold text-emerald-700 underline decoration-emerald-300 underline-offset-2"
              >
                {status.next.placeId}
              </a>
            </p>
          )}
          <p className="mt-3 text-3xl font-black tabular-nums text-emerald-700">
            {formatDuration(status.msUntilNext)}
          </p>
          <p className="text-sm text-slate-600">còn nữa là tới</p>
        </div>
      )}

      {status.current && status.phase === "during" && (
        <div className="mt-4 rounded-2xl bg-white/60 px-4 py-3 text-sm leading-6 text-slate-700">
          <span className="font-black text-slate-950">Hiện tại: </span>
          {status.current.title}
          {status.current.placeId && (
            <>
              {" "}
              (
              <a
                href={`#place-${status.current.placeId}`}
                className="font-semibold text-emerald-700 underline"
              >
                {status.current.placeId}
              </a>
              )
            </>
          )}
        </div>
      )}

      {status.nextBackups.length > 0 && (
        <div className="mt-4">
          <p className="text-sm font-black text-slate-950">Dự phòng cho điểm tiếp theo</p>
          <ul className="mt-2 grid gap-2 sm:grid-cols-2">
            {status.nextBackups.map((backup) => (
              <li key={backup.id}>
                <a
                  href={`#place-${backup.id}`}
                  className="flex items-baseline gap-2 rounded-xl border border-slate-100 bg-white px-3 py-2 text-sm hover:border-emerald-200"
                >
                  <span className="font-black text-emerald-700">{backup.id}</span>
                  <span className="text-slate-700">{backup.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {status.notes.length > 0 && (
        <div className="mt-4">
          <p className="text-sm font-black text-slate-950">Cần lưu ý</p>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700">
            {status.notes.map((note) => (
              <li key={note}>
                <LinkedItineraryText text={note} />
              </li>
            ))}
          </ul>
        </div>
      )}

      <details className="mt-5 rounded-2xl border border-slate-200 bg-white/70 p-4">
        <summary className="cursor-pointer text-sm font-black text-slate-950">
          Chỉnh giờ thực tế (trễ / sớm hơn lịch)
        </summary>
        <div className="mt-4 space-y-4">
          <div>
            <label htmlFor="actual-departure" className="text-sm font-semibold text-slate-700">
              Giờ xuất phát thực tế (ngày 1)
            </label>
            <input
              id="actual-departure"
              type="datetime-local"
              value={departureValue}
              onChange={(event) => handleDepartureChange(event.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900"
            />
            <p className="mt-1 text-xs text-slate-500">
              Lịch gốc: 05:30 · 20/07/2026. Đổi giờ này sẽ dịch toàn bộ lịch 5 ngày.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-700">Dịch nhanh cả lịch</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {[-60, -30, -15, 15, 30, 60].map((delta) => (
                <button
                  key={delta}
                  type="button"
                  onClick={() => addScheduleOffsetMinutes(delta)}
                  className={shiftButtonClass}
                >
                  {delta > 0 ? `+${delta}′` : `${delta}′`}
                </button>
              ))}
            </div>
          </div>

          {status.next && status.phase !== "after" && (
            <button
              type="button"
              onClick={handleStartNextNow}
              className="w-full rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white hover:bg-emerald-700"
            >
              Bắt đầu “{status.next.title}” ngay bây giờ
            </button>
          )}

          {offsetMinutes !== 0 && (
            <button
              type="button"
              onClick={resetScheduleOffset}
              className="text-sm font-semibold text-rose-700 underline underline-offset-2"
            >
              Đặt lại lịch gốc
            </button>
          )}
        </div>
      </details>
    </section>
  );
}
