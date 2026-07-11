"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { googleMapsUrl } from "@/shared/catalog";
import {
  fetchDrivingRoute,
  formatDistanceKm,
  formatDuration,
  type DrivingRouteResult,
} from "@/shared/osrm-route";
import {
  dayColors,
  dayRoutes,
  getRoutePoint,
  type RoutePoint,
} from "@/shared/route-data";

type LeafletMap = {
  remove: () => void;
  fitBounds: (bounds: [number, number][], options?: object) => void;
  setView: (center: [number, number], zoom: number) => void;
  invalidateSize: () => void;
};

type LeafletModule = {
  map: (el: HTMLElement, options?: object) => LeafletMap & Record<string, unknown>;
  tileLayer: (url: string, options?: object) => { addTo: (map: unknown) => unknown };
  circleMarker: (
    latlng: [number, number],
    options?: object,
  ) => {
    addTo: (map: unknown) => { bindPopup: (html: string) => unknown };
    remove: () => void;
  };
  polyline: (
    latlngs: [number, number][],
    options?: object,
  ) => { addTo: (map: unknown) => unknown; remove: () => void };
};

declare global {
  interface Window {
    L?: LeafletModule;
  }
}

const LEAFLET_CSS = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
const LEAFLET_JS = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";

function loadLeaflet(): Promise<LeafletModule> {
  if (window.L) return Promise.resolve(window.L);

  return new Promise((resolve, reject) => {
    const existingCss = document.querySelector<HTMLLinkElement>(
      `link[href="${LEAFLET_CSS}"]`,
    );
    if (existingCss) {
      existingCss.removeAttribute("integrity");
    } else {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = LEAFLET_CSS;
      link.crossOrigin = "";
      document.head.appendChild(link);
    }

    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${LEAFLET_JS}"]`,
    );
    if (existing) {
      if (window.L) {
        resolve(window.L);
        return;
      }
      existing.addEventListener("load", () => {
        if (window.L) resolve(window.L);
        else reject(new Error("Leaflet failed to load"));
      });
      existing.addEventListener("error", () =>
        reject(new Error("Leaflet script error")),
      );
      return;
    }

    const script = document.createElement("script");
    script.src = LEAFLET_JS;
    script.crossOrigin = "";
    script.onload = () => {
      if (window.L) resolve(window.L);
      else reject(new Error("Leaflet failed to load"));
    };
    script.onerror = () => reject(new Error("Leaflet script error"));
    document.body.appendChild(script);
  });
}

function markerPopup(point: RoutePoint): string {
  const detail =
    point.anchor != null
      ? `<br/><a href="#${point.anchor}">Xem block chi tiết</a>`
      : "";
  return `<strong>${point.id} · ${point.name}</strong><br/><a href="${googleMapsUrl(point.query)}" target="_blank" rel="noopener">Mở Google Maps</a>${detail}`;
}

export function TripMap() {
  const mapDomId = useId().replace(/:/g, "");
  const [activeDay, setActiveDay] = useState(1);
  const [enabledIds, setEnabledIds] = useState<string[]>([...dayRoutes[0].ids]);
  const [mapReady, setMapReady] = useState(false);
  const [mapError, setMapError] = useState(false);
  const [routeStats, setRouteStats] = useState<DrivingRouteResult | null>(null);

  const route = useMemo(
    () => dayRoutes.find((item) => item.day === activeDay) ?? dayRoutes[0],
    [activeDay],
  );

  const selectedPoints = useMemo(
    () =>
      route.ids
        .filter((id) => enabledIds.includes(id))
        .map(getRoutePoint)
        .filter((point): point is RoutePoint => point != null),
    [enabledIds, route.ids],
  );

  const legSummaries = useMemo(() => {
    if (!routeStats || selectedPoints.length < 2) return [];
    return routeStats.legs.map((leg, index) => {
      const from = selectedPoints[index];
      const to = selectedPoints[index + 1];
      return {
        key: `${from?.id}-${to?.id}-${index}`,
        fromLabel: from ? `${from.id} · ${from.name}` : "?",
        toLabel: to ? `${to.id} · ${to.name}` : "?",
        distance: formatDistanceKm(leg.distanceMeters),
        duration: formatDuration(leg.durationSeconds),
      };
    });
  }, [routeStats, selectedPoints]);

  useEffect(() => {
    let cancelled = false;
    let map: LeafletMap | null = null;
    const layers: Array<{ remove: () => void }> = [];

    async function setup() {
      try {
        setRouteStats(null);
        const L = await loadLeaflet();
        if (cancelled) return;

        const el = document.getElementById(`trip-map-${mapDomId}`);
        if (!el) return;

        // React Strict Mode remounts can leave Leaflet state on the container.
        el.replaceChildren();

        map = L.map(el, {
          scrollWheelZoom: false,
          zoomControl: true,
        }) as unknown as LeafletMap;
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          maxZoom: 18,
          attribution: "&copy; OpenStreetMap contributors",
        }).addTo(map);

        setMapReady(true);
        setMapError(false);

        const color = dayColors[activeDay] ?? "#0ea5e9";
        selectedPoints.forEach((point) => {
          const marker = L.circleMarker(point.coords, {
            radius: 8,
            color,
            weight: 3,
            fillColor: "#ffffff",
            fillOpacity: 0.95,
          }).addTo(map);
          marker.bindPopup(markerPopup(point));
          layers.push(marker as unknown as { remove: () => void });
        });

        if (selectedPoints.length > 1) {
          const driving = await fetchDrivingRoute(
            selectedPoints.map((point) => point.coords),
          );
          if (cancelled) return;

          setRouteStats(driving);

          const line = L.polyline(driving.coordinates, {
            color,
            weight: 5,
            opacity: 0.88,
          }).addTo(map);
          layers.push(line as unknown as { remove: () => void });

          map.fitBounds(driving.coordinates, { padding: [28, 28], maxZoom: 12 });
        } else if (selectedPoints.length === 1) {
          setRouteStats(null);
          map.setView(selectedPoints[0].coords, 11);
        } else {
          setRouteStats(null);
          map.setView([11.42, 108.1], 8);
        }

        requestAnimationFrame(() => map?.invalidateSize());
      } catch {
        if (!cancelled) {
          setMapError(true);
          setRouteStats(null);
        }
      }
    }

    void setup();

    return () => {
      cancelled = true;
      layers.forEach((layer) => layer.remove());
      map?.remove();
    };
  }, [activeDay, mapDomId, selectedPoints]);

  function selectDay(day: number) {
    const next = dayRoutes.find((item) => item.day === day) ?? dayRoutes[0];
    setActiveDay(day);
    setEnabledIds([...next.ids]);
  }

  function togglePoint(id: string) {
    setEnabledIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  return (
    <section
      id="trip-map"
      className="scroll-mt-16 rounded-[2rem] border border-white/70 bg-white/85 p-5 shadow-sm shadow-slate-200/80 backdrop-blur"
    >
      <div>
        <p className="text-sm font-black uppercase tracking-[0.2em] text-sky-700">
          Bản đồ lịch trình
        </p>
        <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
          Route theo ngày, bật/tắt từng điểm
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          {route.title}. Đường theo cung xe hơi; có km và thời gian từng đoạn.
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {dayRoutes.map((item) => {
          const active = item.day === activeDay;
          const color = dayColors[item.day];
          return (
            <button
              key={item.day}
              type="button"
              onClick={() => selectDay(item.day)}
              className="rounded-full border px-3 py-1.5 text-sm font-semibold transition"
              style={{
                background: active ? color : "white",
                borderColor: active ? color : "#e2e8f0",
                color: active ? "white" : "#334155",
              }}
            >
              Ngày {item.day}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {route.ids.map((id) => {
          const point = getRoutePoint(id);
          if (!point) return null;
          const checked = enabledIds.includes(id);
          return (
            <label
              key={id}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-sm ${
                checked
                  ? "border-sky-300 bg-sky-50 text-slate-800"
                  : "border-slate-200 bg-white text-slate-500"
              }`}
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => togglePoint(id)}
                className="accent-sky-600"
              />
              <span>
                {point.id} · {point.name}
              </span>
            </label>
          );
        })}
      </div>

      {routeStats && selectedPoints.length > 1 ? (
        <div className="mt-4 rounded-2xl border border-slate-100 bg-slate-50 p-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-sm font-black text-slate-950">
              Tổng ngày này: {formatDistanceKm(routeStats.distanceMeters)} ·{" "}
              {formatDuration(routeStats.durationSeconds)}
            </p>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
              {routeStats.source === "osrm" ? "Ước tính OSRM" : "Ước tính thẳng (fallback)"}
            </p>
          </div>
          <ul className="mt-3 space-y-2">
            {legSummaries.map((leg) => (
              <li
                key={leg.key}
                className="rounded-xl bg-white px-3 py-2 text-sm leading-6 text-slate-700"
              >
                <span className="font-semibold text-slate-950">{leg.fromLabel}</span>
                <span className="mx-2 text-slate-400">→</span>
                <span className="font-semibold text-slate-950">{leg.toLabel}</span>
                <span className="mt-1 block text-slate-600 sm:mt-0 sm:ml-2 sm:inline">
                  {leg.distance} · {leg.duration}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="relative mt-4 overflow-hidden rounded-2xl border border-slate-200">
        <div
          id={`trip-map-${mapDomId}`}
          className="h-[360px] w-full sm:h-[460px]"
          aria-label="Bản đồ cung đường Phan Rang Đà Lạt"
        />
        {mapError ? (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-50 px-6 text-center text-sm text-slate-600">
            Không tải được bản đồ (CDN Leaflet / mạng). Vẫn xem được danh sách điểm bên trên.
          </div>
        ) : null}
        {!mapReady && !mapError ? (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white/50 text-sm text-slate-500">
            Đang tải bản đồ…
          </div>
        ) : null}
      </div>
    </section>
  );
}
