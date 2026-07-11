"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { googleMapsUrl } from "@/shared/catalog";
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
    if (!document.querySelector(`link[href="${LEAFLET_CSS}"]`)) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = LEAFLET_CSS;
      link.integrity = "sha256-p4NxAoJBhIINfQ46jZEA6YI+ObTRR9BMY4V9epC59BQ=";
      link.crossOrigin = "";
      document.head.appendChild(link);
    }

    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${LEAFLET_JS}"]`,
    );
    if (existing) {
      existing.addEventListener("load", () => {
        if (window.L) resolve(window.L);
        else reject(new Error("Leaflet failed to load"));
      });
      return;
    }

    const script = document.createElement("script");
    script.src = LEAFLET_JS;
    script.integrity = "sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=";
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

  const route = useMemo(
    () => dayRoutes.find((item) => item.day === activeDay) ?? dayRoutes[0],
    [activeDay],
  );

  const selectedPoints = useMemo(
    () => enabledIds.map(getRoutePoint).filter((point): point is RoutePoint => point != null),
    [enabledIds],
  );

  useEffect(() => {
    let cancelled = false;
    let map: LeafletMap | null = null;
    const layers: Array<{ remove: () => void }> = [];

    async function setup() {
      try {
        const L = await loadLeaflet();
        if (cancelled) return;

        const el = document.getElementById(`trip-map-${mapDomId}`);
        if (!el) return;

        map = L.map(el, { scrollWheelZoom: false }) as unknown as LeafletMap;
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
          const line = L.polyline(
            selectedPoints.map((point) => point.coords),
            {
              color,
              weight: 5,
              opacity: 0.82,
              dashArray: activeDay === 2 || activeDay === 4 ? "8 8" : undefined,
            },
          ).addTo(map);
          layers.push(line as unknown as { remove: () => void });
        }

        if (selectedPoints.length > 0) {
          map.fitBounds(
            selectedPoints.map((point) => point.coords),
            { padding: [28, 28], maxZoom: 12 },
          );
        } else {
          map.setView([11.42, 108.1], 8);
        }
      } catch {
        if (!cancelled) setMapError(true);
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
    <section className="rounded-[2rem] border border-white/70 bg-white/85 p-5 shadow-sm shadow-slate-200/80 backdrop-blur">
      <div>
        <p className="text-sm font-black uppercase tracking-[0.2em] text-sky-700">
          Bản đồ lịch trình
        </p>
        <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
          Route theo ngày, bật/tắt từng điểm
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          {route.title}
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
