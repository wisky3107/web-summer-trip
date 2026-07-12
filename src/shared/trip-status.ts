import { places } from "@/shared/catalog";
import {
  scheduleStops,
  stopInstant,
  tripStartDate,
  type ScheduleStop,
  type StopKind,
} from "@/shared/trip-schedule";

export type TripPhase = "before" | "during" | "after";

export type ResolvedStop = ScheduleStop & {
  startsAt: Date;
  endsAt: Date;
};

export type TripStatusOptions = {
  scheduleOffsetMinutes?: number;
};

export type TripStatus = {
  phase: TripPhase;
  now: Date;
  tripStart: Date;
  tripEnd: Date;
  scheduleOffsetMinutes: number;
  current: ResolvedStop | null;
  next: ResolvedStop | null;
  msUntilNext: number | null;
  nextBackups: { id: string; name: string }[];
  notes: string[];
};

function resolveStops(tripStart: Date, scheduleOffsetMinutes = 0): ResolvedStop[] {
  const shiftMs = scheduleOffsetMinutes * 60_000;
  return scheduleStops.map((stop) => ({
    ...stop,
    startsAt: new Date(stopInstant(tripStart, stop, "start").getTime() + shiftMs),
    endsAt: new Date(stopInstant(tripStart, stop, "end").getTime() + shiftMs),
  }));
}

export function formatDuration(ms: number): string {
  const totalMinutes = Math.max(0, Math.round(ms / 60_000));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours === 0) {
    return `${minutes} phút`;
  }
  if (minutes === 0) {
    return `${hours} giờ`;
  }
  return `${hours} giờ ${minutes} phút`;
}

function placeName(id: string): string {
  return places.find((place) => place.id === id)?.name ?? id;
}

function kindLabel(kind: StopKind): string {
  if (kind === "drive") return "Đang di chuyển";
  if (kind === "place") return "Đang tham quan / sắp tới";
  return "Nghỉ ngơi";
}

export function getTripStatus(
  now: Date = new Date(),
  options: TripStatusOptions = {},
): TripStatus {
  const scheduleOffsetMinutes = options.scheduleOffsetMinutes ?? 0;
  const tripStart = tripStartDate();
  const stops = resolveStops(tripStart, scheduleOffsetMinutes);
  const firstStart = stops[0]?.startsAt ?? tripStart;
  const lastEnd = stops[stops.length - 1]?.endsAt ?? tripStart;

  if (now < firstStart) {
    const next = stops[0] ?? null;
    return {
      phase: "before",
      now,
      tripStart,
      tripEnd: lastEnd,
      scheduleOffsetMinutes,
      current: null,
      next,
      msUntilNext: next ? next.startsAt.getTime() - now.getTime() : null,
      nextBackups: backupPlaces(next),
      notes: next?.notes ?? ["Chuyến đi bắt đầu 13/07/2026."],
    };
  }

  if (now >= lastEnd) {
    return {
      phase: "after",
      now,
      tripStart,
      tripEnd: lastEnd,
      scheduleOffsetMinutes,
      current: stops[stops.length - 1] ?? null,
      next: null,
      msUntilNext: null,
      nextBackups: [],
      notes: ["Chuyến đi đã kết thúc — nghỉ ngơi và xem lại ảnh cùng bé."],
    };
  }

  const current =
    stops.find((stop) => now >= stop.startsAt && now < stop.endsAt) ?? null;

  const next =
    stops.find((stop) => stop.startsAt > now) ??
    (current
      ? stops.find((stop) => stop.startsAt >= current.endsAt) ?? null
      : null);

  const msUntilNext = next ? next.startsAt.getTime() - now.getTime() : null;

  const notes = [
    ...(current ? [`${kindLabel(current.kind)}: ${current.title}`] : []),
    ...(next?.notes ?? current?.notes ?? []),
  ];

  return {
    phase: "during",
    now,
    tripStart,
    tripEnd: lastEnd,
    scheduleOffsetMinutes,
    current,
    next,
    msUntilNext,
    nextBackups: backupPlaces(next),
    notes: dedupeNotes(notes),
  };
}

function backupPlaces(stop: ResolvedStop | null): { id: string; name: string }[] {
  if (!stop?.backupPlaceIds?.length) return [];
  return stop.backupPlaceIds.map((id) => ({ id, name: placeName(id) }));
}

function dedupeNotes(notes: string[]): string[] {
  return [...new Set(notes)];
}

export function statusHeadline(status: TripStatus): string {
  if (status.phase === "before") {
    return "Sắp khởi hành";
  }
  if (status.phase === "after") {
    return "Đã về nhà";
  }
  if (status.current) {
    return `Ngày ${status.current.dayNumber} · ${status.current.title}`;
  }
  return "Đang trong chuyến đi";
}
