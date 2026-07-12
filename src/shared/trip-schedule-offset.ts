import {
  plannedFirstStopStart,
  scheduleStops,
  stopInstant,
  tripStartDate,
} from "@/shared/trip-schedule";

export const SCHEDULE_OFFSET_STORAGE_KEY = "summer-trip-schedule-offset-minutes";

const listeners = new Set<() => void>();
let cachedOffset: number | null = null;

function readOffsetFromStorage(): number {
  if (typeof window === "undefined") return 0;
  const raw = window.localStorage.getItem(SCHEDULE_OFFSET_STORAGE_KEY);
  if (raw == null) return 0;
  const parsed = Number.parseInt(raw, 10);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function getScheduleOffsetSnapshot(): number {
  cachedOffset ??= readOffsetFromStorage();
  return cachedOffset;
}

export function getScheduleOffsetServerSnapshot(): number {
  return 0;
}

export function subscribeScheduleOffset(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function emitScheduleOffset() {
  for (const listener of listeners) listener();
}

export function setScheduleOffsetMinutes(minutes: number): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(SCHEDULE_OFFSET_STORAGE_KEY, String(minutes));
  cachedOffset = minutes;
  emitScheduleOffset();
}

export function addScheduleOffsetMinutes(delta: number): void {
  setScheduleOffsetMinutes(getScheduleOffsetSnapshot() + delta);
}

export function resetScheduleOffset(): void {
  setScheduleOffsetMinutes(0);
}

export function offsetFromActualDeparture(actual: Date): number {
  const planned = plannedFirstStopStart();
  return Math.round((actual.getTime() - planned.getTime()) / 60_000);
}

export function offsetToAlignStopStart(stopId: string, now: Date): number | null {
  const tripStart = tripStartDate();
  const stop = scheduleStops.find((item) => item.id === stopId);
  if (!stop) return null;
  const plannedStart = stopInstant(tripStart, stop, "start");
  // Floor so the shifted start is at or before `now` (avoids staying in "before" by a few seconds).
  return Math.floor((now.getTime() - plannedStart.getTime()) / 60_000);
}

export function formatOffsetLabel(minutes: number): string {
  if (minutes === 0) return "Lịch gốc";
  const sign = minutes > 0 ? "+" : "−";
  const abs = Math.abs(minutes);
  if (abs % 60 === 0) {
    return `Lịch ${sign}${abs / 60} giờ`;
  }
  return `Lịch ${sign}${abs} phút`;
}

/** datetime-local value (local timezone) for a Date. */
export function toDatetimeLocalValue(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function departureFromOffset(offsetMinutes: number): Date {
  const planned = plannedFirstStopStart();
  return new Date(planned.getTime() + offsetMinutes * 60_000);
}
