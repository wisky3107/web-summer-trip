"use client";

import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "trip-status", label: "Trạng thái" },
  { id: "route", label: "Cung đường" },
  { id: "trip-map", label: "Bản đồ" },
  { id: "weather", label: "Thời tiết" },
  { id: "itinerary", label: "Lịch trình" },
  { id: "places-hotels", label: "Địa điểm" },
  { id: "risks", label: "Rủi ro" },
  { id: "checklist", label: "Checklist" },
] as const;

type SectionId = (typeof SECTIONS)[number]["id"];

const linkBase =
  "inline-flex shrink-0 items-center rounded-md border px-3.5 py-2 text-sm font-semibold transition-[color,background-color,border-color]";

export function TripSectionNav() {
  const [activeId, setActiveId] = useState<SectionId>("trip-status");

  useEffect(() => {
    const elements = SECTIONS.map(({ id }) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const top = visible[0]?.target.id;
        if (top && SECTIONS.some((section) => section.id === top)) {
          setActiveId(top as SectionId);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.25, 0.5] },
    );

    for (const element of elements) observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Mục nhanh trên trang"
      className="sticky top-0 z-40 -mx-4 border-b border-[var(--color-line)] bg-[var(--color-paper-card)] px-4 py-2.5 shadow-[0_4px_12px_rgba(28,46,42,0.04)] sm:-mx-6 sm:px-6"
    >
      <ul className="flex gap-2 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {SECTIONS.map(({ id, label }) => {
          const active = activeId === id;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active ? "true" : undefined}
                className={`${linkBase} ${
                  active
                    ? "border-[var(--color-ocean-deep)] bg-[var(--color-ocean-deep)] text-white"
                    : "border-[var(--color-line-soft)] bg-white text-[var(--color-ink-muted)] hover:border-[#cfe8f8] hover:bg-[#eef8fd] hover:text-[var(--color-ocean-deep)]"
                }`}
              >
                {label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
