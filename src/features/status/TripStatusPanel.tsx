"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { LinkedItineraryText } from "@/features/itinerary/LinkedItineraryText";
import {
  findNextPlaceDestination,
  rankNearbySuggestions,
  type GeoPoint,
  type RankedPlaceSuggestion,
} from "@/shared/live-trip-geo";
import {
  googleMapsDirectionsEmbedUrl,
  googleMapsDirectionsUrl,
} from "@/shared/place-coords";
import {
  fetchDrivingRoute,
  formatDistanceKm,
  formatDuration as formatDriveDuration,
} from "@/shared/osrm-route";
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
  type TripStatus,
} from "@/shared/trip-status";
import { buildNextStopGoogleSuggest, googleSuggestLabel } from "@/shared/google-suggest-query";
import { getTrafficResourcesForDrive } from "@/shared/traffic-resources";
import type { ScheduleStop } from "@/shared/trip-schedule";

const shiftButtonClass =
  "rounded-md border border-[var(--color-line)] bg-white px-3 py-2 text-sm font-semibold text-[var(--color-ink)] hover:border-[#c5dfd0] hover:bg-[#f6fbf8]";

const LIVE_GEO_INTERVAL_MS = 10_000;

export function TripStatusPanel() {
  const offsetMinutes = useSyncExternalStore(
    subscribeScheduleOffset,
    getScheduleOffsetSnapshot,
    getScheduleOffsetServerSnapshot,
  );

  const [now, setNow] = useState(() => new Date());
  const [liveGeoActive, setLiveGeoActive] = useState(false);

  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);

  const status = getTripStatus(now, { scheduleOffsetMinutes: offsetMinutes });

  const googleSuggestNext =
    status.next && status.phase !== "after"
      ? buildNextStopGoogleSuggest(status.next)
      : null;

  const googleSuggestCurrent =
    status.current && status.phase === "during"
      ? buildNextStopGoogleSuggest(status.current)
      : null;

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
    <section id="trip-status" className="trip-section trip-section--status">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="trip-kicker text-[var(--color-forest-deep)]">
            Trạng thái chuyến đi · 13/07/2026
          </p>
          <h2 className="trip-heading">{statusHeadline(status)}</h2>
          {offsetMinutes !== 0 && (
            <p className="mt-1 text-sm font-semibold text-amber-700">
              {formatOffsetLabel(offsetMinutes)} so với kế hoạch
            </p>
          )}
        </div>
        <span className="rounded-md border border-[var(--color-forest-deep)] bg-[var(--color-forest-deep)] px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
          {phaseBadge}
        </span>
      </div>

      {status.phase !== "after" && status.next && status.msUntilNext != null && (
        <div className="trip-inset-card mt-5">
          <p className="trip-kicker text-[var(--color-ocean-deep)]">
            Địa điểm tiếp theo
          </p>
          <p className="mt-2 font-display text-lg font-semibold text-[var(--color-ink)]">
            {status.next.title}
          </p>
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
          <p className="mt-3 font-display text-3xl font-semibold tabular-nums text-[var(--color-forest-deep)]">
            {formatDuration(status.msUntilNext)}
          </p>
          <p className="text-sm text-slate-600">còn nữa là tới</p>
          {status.next.kind === "drive" && (
            <TrafficResourcesPanel title={status.next.title} scope="next" />
          )}
          {googleSuggestNext && status.next && (
            <GoogleSuggestLink
              label={googleSuggestLabel(status.next, "next")}
              suggest={googleSuggestNext}
            />
          )}
        </div>
      )}

      {status.current && status.phase === "during" && (
        <div className="trip-inset-card mt-4 text-sm leading-6 text-[var(--color-ink-muted)]">
          <p className="trip-kicker text-[var(--color-forest-deep)]">
            Địa điểm hiện tại
          </p>
          <p className="mt-2">
            <span className="font-black text-slate-950">{status.current.title}</span>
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
          </p>
          {status.current.kind === "drive" && (
            <TrafficResourcesPanel title={status.current.title} scope="current" compact />
          )}
          {googleSuggestCurrent && status.current && (
            <GoogleSuggestLink
              label={googleSuggestLabel(status.current, "current")}
              suggest={googleSuggestCurrent}
              compact
            />
          )}
        </div>
      )}

      {status.phase === "during" && (
        <LiveDuringTripPanel status={status} onLiveReadyChange={setLiveGeoActive} />
      )}

      {status.nextBackups.length > 0 && !liveGeoActive && (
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

      <details className="trip-inset-card mt-5">
        <summary className="cursor-pointer text-sm font-bold text-[var(--color-ink)]">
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
              Lịch gốc: 05:30 · 13/07/2026. Đổi giờ này sẽ dịch toàn bộ lịch 5 ngày.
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

type LiveGeoUi = {
  permission: "pending" | "ready" | "denied" | "unavailable";
  point: GeoPoint | null;
  accuracyMeters: number | null;
  destination: { placeId: string; coords: GeoPoint } | null;
  etaLabel: string | null;
  etaDetail: string | null;
  suggestions: RankedPlaceSuggestion[];
  updatedAt: Date | null;
};

function LiveDuringTripPanel({
  status,
  onLiveReadyChange,
}: {
  status: TripStatus;
  onLiveReadyChange: (ready: boolean) => void;
}) {
  const [live, setLive] = useState<LiveGeoUi>({
    permission: "pending",
    point: null,
    accuracyMeters: null,
    destination: null,
    etaLabel: null,
    etaDetail: null,
    suggestions: [],
    updatedAt: null,
  });

  const nextStopId = status.next?.id ?? null;
  const backupIdsKey = [
    ...(status.current?.backupPlaceIds ?? []),
    ...(status.next?.backupPlaceIds ?? []),
  ].join(",");

  useEffect(() => {
    let cancelled = false;
    let timer: number | undefined;
    const backupIds = backupIdsKey.length === 0 ? [] : backupIdsKey.split(",");

    async function refreshFromPoint(point: GeoPoint, accuracyMeters: number | null) {
      const destination = findNextPlaceDestination(nextStopId);
      let etaLabel: string | null = null;
      let etaDetail: string | null = null;

      if (destination) {
        const route = await fetchDrivingRoute([
          [point.lat, point.lng],
          [destination.coords.lat, destination.coords.lng],
        ]);
        if (cancelled) return;
        etaLabel = formatDriveDuration(route.durationSeconds);
        const sourceNote =
          route.source === "osrm" ? "theo đường OSRM" : "ước lượng đường chim bay";
        etaDetail = `${formatDistanceKm(route.distanceMeters)} · ${sourceNote} · tới ${destination.placeId}`;
      } else {
        etaDetail = "Chưa có tọa độ điểm tiếp theo để tính ETA";
      }

      const suggestions = rankNearbySuggestions(point, backupIds);
      if (cancelled) return;

      setLive({
        permission: "ready",
        point,
        accuracyMeters,
        destination,
        etaLabel,
        etaDetail,
        suggestions,
        updatedAt: new Date(),
      });
      onLiveReadyChange(true);
    }

    function readPosition() {
      if (!navigator.geolocation) {
        setLive((prev) => ({ ...prev, permission: "unavailable" }));
        onLiveReadyChange(false);
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          void refreshFromPoint(
            { lat: position.coords.latitude, lng: position.coords.longitude },
            position.coords.accuracy,
          );
        },
        () => {
          if (cancelled) return;
          setLive((prev) => ({
            ...prev,
            permission: "denied",
            point: null,
            destination: null,
            suggestions: [],
            etaLabel: null,
            etaDetail: null,
          }));
          onLiveReadyChange(false);
        },
        { enableHighAccuracy: true, maximumAge: 5_000, timeout: 8_000 },
      );
    }

    readPosition();
    timer = window.setInterval(readPosition, LIVE_GEO_INTERVAL_MS);

    return () => {
      cancelled = true;
      if (timer != null) window.clearInterval(timer);
      onLiveReadyChange(false);
    };
  }, [backupIdsKey, nextStopId, onLiveReadyChange]);

  const liveMapEmbed =
    live.point && live.destination
      ? googleMapsDirectionsEmbedUrl(live.point, live.destination.coords)
      : null;
  const liveMapOpen =
    live.point && live.destination
      ? googleMapsDirectionsUrl(live.point, live.destination.coords)
      : null;

  return (
    <div className="trip-inset-card mt-4" data-testid="live-trip-geo">
      <p className="trip-kicker text-[var(--color-ocean-deep)]">Live Location · cập nhật ~10s</p>

      {live.permission === "pending" && (
        <p className="mt-2 text-sm text-slate-600">Đang xin quyền định vị…</p>
      )}

      {live.permission === "unavailable" && (
        <p className="mt-2 text-sm text-amber-800">
          Trình duyệt không hỗ trợ định vị trên thiết bị này.
        </p>
      )}

      {live.permission === "denied" && (
        <p className="mt-2 text-sm text-amber-800">
          Cần bật định vị trong trình duyệt để xem ETA và gợi ý gần bạn.
        </p>
      )}

      {live.permission === "ready" && live.point && (
        <>
          <p className="mt-2 font-display text-lg font-semibold text-[var(--color-ink)]">
            {live.point.lat.toFixed(5)}, {live.point.lng.toFixed(5)}
          </p>
          <p className="text-sm text-slate-600">
            Vị trí thiết bị
            {live.accuracyMeters != null
              ? ` · sai số ~${Math.round(live.accuracyMeters)} m`
              : ""}
            {live.updatedAt
              ? ` · ${live.updatedAt.toLocaleTimeString("vi-VN", {
                  hour: "2-digit",
                  minute: "2-digit",
                  second: "2-digit",
                })}`
              : ""}
          </p>

          {liveMapEmbed && liveMapOpen && live.destination && (
            <div className="mt-4" data-testid="live-trip-map">
              <p className="text-sm font-black text-slate-950">
                Bản đồ · bạn → {live.destination.placeId}
              </p>
              <div className="mt-2 overflow-hidden rounded-xl border border-[var(--color-line)] bg-[#e8eef2]">
                <iframe
                  title={`Bản đồ từ vị trí hiện tại tới ${live.destination.placeId}`}
                  src={liveMapEmbed}
                  className="h-56 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <a
                href={liveMapOpen}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex text-sm font-semibold text-sky-800 underline underline-offset-2"
              >
                Mở trên Google Maps
              </a>
            </div>
          )}

          <div className="mt-4">
            <p className="text-sm font-black text-slate-950">ETA tới điểm tiếp theo</p>
            {live.etaLabel ? (
              <>
                <p className="mt-1 font-display text-2xl font-semibold tabular-nums text-[var(--color-forest-deep)]">
                  ~{live.etaLabel}
                </p>
                {live.etaDetail && (
                  <p className="text-sm text-slate-600">{live.etaDetail}</p>
                )}
              </>
            ) : (
              <p className="mt-1 text-sm text-slate-600">{live.etaDetail}</p>
            )}
          </div>

          {live.suggestions.length > 0 && (
            <div className="mt-4">
              <p className="text-sm font-black text-slate-950">
                Gợi ý gần bạn (check-in + dự phòng)
              </p>
              <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                {live.suggestions.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#place-${item.id}`}
                      className="flex items-baseline justify-between gap-2 rounded-xl border border-slate-100 bg-white px-3 py-2 text-sm hover:border-emerald-200"
                    >
                      <span>
                        <span className="font-black text-emerald-700">{item.id}</span>{" "}
                        <span className="text-slate-700">{item.name}</span>
                        <span className="mt-0.5 block text-xs text-slate-500">
                          {item.kind === "checkin" ? "Check-in" : "Dự phòng"}
                        </span>
                      </span>
                      <span className="shrink-0 tabular-nums text-xs font-semibold text-slate-600">
                        {formatDistanceKm(item.distanceMeters)}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}
    </div>
  );
}

function TrafficResourcesPanel({
  title,
  scope,
  compact = false,
}: {
  title: ScheduleStop["title"];
  scope: "current" | "next";
  compact?: boolean;
}) {
  const guide = getTrafficResourcesForDrive(title);

  return (
    <div
      className={
        compact
          ? "mt-3 rounded-xl border border-sky-100 bg-sky-50/80 p-3"
          : "mt-4 border-t border-emerald-100 pt-4"
      }
    >
      <p className="text-xs font-black uppercase tracking-[0.16em] text-sky-800">
        {scope === "current" ? "Giao thông trên cung đang đi" : "Giao thông cung sắp đi"}
      </p>
      <p className="mt-1 text-sm font-bold text-slate-950">{guide.routeLabel}</p>
      <p className="mt-2 text-sm leading-6 text-slate-700">{guide.intro}</p>
      <ul className="mt-3 space-y-2">
        {guide.sources.map((source) => (
          <li key={source.url}>
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-xl border border-white bg-white px-3 py-2.5 hover:border-sky-200"
            >
              <span className="text-sm font-bold text-sky-900">{source.name}</span>
              <span className="mt-1 block text-xs leading-5 text-slate-600">{source.note}</span>
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-3">
        <p className="text-xs font-black uppercase tracking-wide text-amber-800">Theo dõi thêm</p>
        <ul className="mt-1 list-disc space-y-1 pl-4 text-xs leading-5 text-slate-700">
          {guide.watchFor.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <p className="mt-3 text-xs text-slate-500">
        Liên kết tới báo/bản đồ bên ngoài — không tự cập nhật như Google AI. Bố/mẹ chọn nguồn rồi
        xem tin mới nhất.
      </p>
    </div>
  );
}

function GoogleSuggestLink({
  label,
  suggest,
  compact = false,
}: {
  label: string;
  suggest: { query: string; url: string };
  compact?: boolean;
}) {
  return (
    <div className={compact ? "mt-3" : "mt-4 border-t border-emerald-100 pt-4"}>
      <a
        href={suggest.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm font-bold text-sky-900 hover:border-sky-300 hover:bg-sky-100"
      >
        {label}
      </a>
      <p className="mt-2 text-xs leading-5 text-slate-500">
        Từ khóa: <span className="font-medium text-slate-700">{suggest.query}</span>
      </p>
    </div>
  );
}
