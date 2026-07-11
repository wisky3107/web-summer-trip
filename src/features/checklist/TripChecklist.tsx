"use client";

import { useMemo, useSyncExternalStore } from "react";
import {
  checklistGroups,
  checklistStorageKey,
} from "@/shared/checklist-data";

type CheckedMap = Record<string, boolean>;

const EMPTY: CheckedMap = {};
let cached: CheckedMap | null = null;
const listeners = new Set<() => void>();

function readStored(): CheckedMap {
  if (typeof window === "undefined") return EMPTY;
  const next: CheckedMap = {};
  for (const group of checklistGroups) {
    group.items.forEach((_, index) => {
      const key = checklistStorageKey(group.id, index);
      next[key] = window.localStorage.getItem(key) === "true";
    });
  }
  return next;
}

function getSnapshot(): CheckedMap {
  cached ??= readStored();
  return cached;
}

function getServerSnapshot(): CheckedMap {
  return EMPTY;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function emit() {
  for (const listener of listeners) listener();
}

function toggleStored(groupId: string, index: number) {
  const key = checklistStorageKey(groupId, index);
  const current = getSnapshot();
  const nextValue = !current[key];
  window.localStorage.setItem(key, String(nextValue));
  cached = { ...current, [key]: nextValue };
  emit();
}

export function TripChecklist() {
  const checked = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const total = useMemo(
    () => checklistGroups.reduce((sum, group) => sum + group.items.length, 0),
    [],
  );
  const done = useMemo(
    () => Object.values(checked).filter(Boolean).length,
    [checked],
  );

  return (
    <section
      id="checklist"
      className="scroll-mt-16 rounded-[2rem] border border-white/70 bg-white/85 p-5 shadow-sm shadow-slate-200/80 backdrop-blur"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.2em] text-sky-700">
            Checklist trước khi đi
          </p>
          <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
            Xe · Bé · Đặt trước
          </h2>
        </div>
        <p className="rounded-full bg-emerald-50 px-3 py-1.5 text-sm font-semibold text-emerald-800">
          {done}/{total} đã xong
        </p>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {checklistGroups.map((group) => (
          <article
            key={group.id}
            className="rounded-3xl border border-slate-100 bg-white p-4"
          >
            <h3 className="text-lg font-black text-slate-950">{group.title}</h3>
            <ul className="mt-3 space-y-2">
              {group.items.map((item, index) => {
                const key = checklistStorageKey(group.id, index);
                const isChecked = Boolean(checked[key]);
                return (
                  <li key={key}>
                    <label
                      className={`flex cursor-pointer items-start gap-3 rounded-2xl px-2 py-2 text-sm leading-6 transition ${
                        isChecked
                          ? "bg-emerald-50 text-slate-500 line-through"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <input
                        type="checkbox"
                        className="mt-1 accent-emerald-600"
                        checked={isChecked}
                        onChange={() => toggleStored(group.id, index)}
                      />
                      <span>{item}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
