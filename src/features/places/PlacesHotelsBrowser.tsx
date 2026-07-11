"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  googleMapsUrl,
  googleReviewUrl,
  hotelCombos,
  hotels,
  places,
  regionLabel,
  type Hotel,
  type Place,
  type PriorityType,
  type Region,
} from "@/shared/catalog";
import { coordsById } from "@/shared/place-coords";
import { PlaceMedia } from "./PlaceMedia";

type Tab = "places" | "hotels";
type Filter = "all" | PriorityType | Region;

const sectionStyle =
  "rounded-[2rem] border border-white/70 bg-white/85 p-5 shadow-sm shadow-slate-200/80 backdrop-blur";

function matchesFilter(
  item: { type: PriorityType; region: Region },
  filter: Filter,
): boolean {
  if (filter === "all") return true;
  if (filter === "priority" || filter === "backup") return item.type === filter;
  return item.region === filter;
}

function tabFromHash(hash: string): Tab | null {
  if (hash.startsWith("#hotel-")) return "hotels";
  if (hash.startsWith("#place-")) return "places";
  return null;
}

export function PlacesHotelsBrowser() {
  const [tab, setTab] = useState<Tab>("places");
  const [filter, setFilter] = useState<Filter>("all");

  useEffect(() => {
    function syncFromHash() {
      const nextTab = tabFromHash(window.location.hash);
      if (!nextTab) return;
      setTab(nextTab);
      setFilter("all");
      const targetId = window.location.hash.slice(1);
      requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
    }

    const run = () => {
      queueMicrotask(syncFromHash);
    };

    run();
    window.addEventListener("hashchange", run);
    return () => window.removeEventListener("hashchange", run);
  }, []);

  const filteredPlaces = useMemo(
    () => places.filter((place) => matchesFilter(place, filter)),
    [filter],
  );
  const filteredHotels = useMemo(
    () => hotels.filter((hotel) => matchesFilter(hotel, filter)),
    [filter],
  );

  return (
    <section className={`${sectionStyle} scroll-mt-16`} id="places-hotels">
      <div>
        <p className="text-sm font-black uppercase tracking-[0.2em] text-sky-700">
          Địa điểm & khách sạn
        </p>
        <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
          Ưu tiên, dự phòng, chỗ ngủ cho bé
        </h2>
      </div>

      <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Chọn mục">
        <TabButton active={tab === "places"} onClick={() => { setTab("places"); setFilter("all"); }}>
          Địa điểm ({places.length})
        </TabButton>
        <TabButton active={tab === "hotels"} onClick={() => { setTab("hotels"); setFilter("all"); }}>
          Khách sạn ({hotels.length})
        </TabButton>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {(
          [
            ["all", "Tất cả"],
            ["priority", "Ưu tiên"],
            ["backup", "Dự phòng"],
            ["phanrang", "Phan Rang"],
            ["dalat", "Đà Lạt"],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            onClick={() => setFilter(value)}
            className={`rounded-full border px-3 py-1.5 text-sm font-semibold transition ${
              filter === value
                ? "border-sky-600 bg-sky-600 text-white"
                : "border-slate-200 bg-white text-slate-700 hover:border-sky-300"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "hotels" ? (
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {hotelCombos.map((combo, index) => (
            <article
              key={combo.title}
              className={`rounded-2xl border p-4 ${
                index === 0
                  ? "border-emerald-200 bg-emerald-50"
                  : "border-slate-100 bg-white"
              }`}
            >
              <p className="text-xs font-black uppercase tracking-[0.16em] text-emerald-700">
                {combo.tag}
              </p>
              <h3 className="mt-2 font-black text-slate-950">{combo.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{combo.desc}</p>
            </article>
          ))}
        </div>
      ) : null}

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {tab === "places"
          ? filteredPlaces.map((place) => <PlaceCard key={place.id} place={place} />)
          : filteredHotels.map((hotel) => <HotelCard key={hotel.id} hotel={hotel} />)}
      </div>

      {(tab === "places" ? filteredPlaces : filteredHotels).length === 0 ? (
        <p className="mt-4 text-sm text-slate-500">Không có mục nào khớp bộ lọc này.</p>
      ) : null}
    </section>
  );
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-sm font-bold transition ${
        active ? "bg-slate-950 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
      }`}
    >
      {children}
    </button>
  );
}

function PlaceCard({ place }: { place: Place }) {
  return (
    <article
      id={`place-${place.id}`}
      className="scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-4 shadow-sm"
    >
      <PlaceMedia
        id={place.id}
        name={place.name}
        query={place.query}
        coords={coordsById[place.id]}
      />
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-black text-slate-950">
            {place.id} · {place.name}
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            {place.category} · {regionLabel(place.region)} · {place.time}
          </p>
        </div>
        <Badge type={place.type} />
      </div>
      <ProsCons pros={place.pros} cons={place.cons} />
      <ActionLinks query={place.query} reviewLabel="Tìm review" />
    </article>
  );
}

function HotelCard({ hotel }: { hotel: Hotel }) {
  return (
    <article
      id={`hotel-${hotel.id}`}
      className="scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-4 shadow-sm"
    >
      <PlaceMedia
        id={hotel.id}
        name={hotel.name}
        query={hotel.query}
        coords={coordsById[hotel.id]}
      />
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-black text-slate-950">
            {hotel.id} · {hotel.name}
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            {hotel.nights} · {hotel.price} · {regionLabel(hotel.region)}
          </p>
        </div>
        <Badge type={hotel.type} />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {hotel.meta.map((item) => (
          <span
            key={item}
            className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600"
          >
            {item}
          </span>
        ))}
      </div>
      <ProsCons pros={hotel.pros} cons={hotel.cons} />
      <p className="mt-3 rounded-2xl bg-sky-50 px-3 py-2 text-sm leading-6 text-slate-700">
        <strong>Khớp plan:</strong> {hotel.fit}
      </p>
      <ActionLinks query={hotel.query} reviewLabel="Review / giá phòng" />
    </article>
  );
}

function Badge({ type }: { type: PriorityType }) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-bold ${
        type === "priority"
          ? "bg-amber-50 text-amber-700"
          : "bg-violet-50 text-violet-700"
      }`}
    >
      {type === "priority" ? "Ưu tiên" : "Dự phòng"}
    </span>
  );
}

function ProsCons({ pros, cons }: { pros: string[]; cons: string[] }) {
  return (
    <div className="mt-4 grid gap-3 sm:grid-cols-2">
      <div>
        <p className="text-xs font-black uppercase tracking-[0.14em] text-emerald-700">Ưu điểm</p>
        <ul className="mt-2 space-y-1.5 text-sm leading-6 text-slate-700">
          {pros.map((item) => (
            <li key={item}>• {item}</li>
          ))}
        </ul>
      </div>
      <div>
        <p className="text-xs font-black uppercase tracking-[0.14em] text-rose-700">Nhược điểm</p>
        <ul className="mt-2 space-y-1.5 text-sm leading-6 text-slate-700">
          {cons.map((item) => (
            <li key={item}>• {item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function ActionLinks({
  query,
  reviewLabel,
}: {
  query: string;
  reviewLabel: string;
}) {
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      <a
        href={googleMapsUrl(query)}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full border border-slate-200 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:border-sky-300 hover:text-sky-700"
      >
        Google Maps
      </a>
      <a
        href={googleReviewUrl(query)}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full border border-slate-200 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:border-sky-300 hover:text-sky-700"
      >
        {reviewLabel}
      </a>
    </div>
  );
}
