import { LinkedItineraryText } from "@/features/itinerary/LinkedItineraryText";

export function DayTips({ tips }: { tips: string[] }) {
  if (tips.length === 0) return null;

  return (
    <details className="group mt-4 rounded-xl border border-emerald-100 bg-emerald-50/40 open:bg-white/90">
      <summary className="cursor-pointer list-none px-3 py-2.5 text-sm font-bold text-[var(--color-forest-deep)] marker:content-none [&::-webkit-details-marker]:hidden">
        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden
            className="inline-block text-amber-600 transition group-open:rotate-90"
          >
            ›
          </span>
          Gợi ý ({tips.length})
          <span className="font-medium text-[var(--color-ink-muted)] group-open:hidden">
            - bấm để xem
          </span>
        </span>
      </summary>
      <ul className="space-y-2 border-t border-emerald-100 px-3 py-3 text-sm leading-6 text-[var(--color-ink-muted)]">
        {tips.map((tip) => (
          <li key={tip} className="flex gap-2">
            <span
              aria-hidden
              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-forest-deep)]"
            />
            <span>
              <LinkedItineraryText text={tip} />
            </span>
          </li>
        ))}
      </ul>
    </details>
  );
}
