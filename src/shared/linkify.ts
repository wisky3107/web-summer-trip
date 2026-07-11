import { hotels, places } from "@/shared/catalog";

const catalogIds = [...places.map((place) => place.id), ...hotels.map((hotel) => hotel.id)].sort(
  (a, b) => b.length - a.length,
);

export type LinkedPart =
  | { type: "text"; value: string }
  | { type: "ref"; id: string; href: string };

export function linkifyItineraryText(text: string): LinkedPart[] {
  if (!text) return [];

  const pattern = new RegExp(
    `(^|[^A-Z0-9-])(${catalogIds.map(escapeRegExp).join("|")})(?![A-Z0-9-])`,
    "g",
  );

  const parts: LinkedPart[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(pattern)) {
    const full = match[0];
    const prefix = match[1] ?? "";
    const id = match[2] ?? "";
    const start = match.index ?? 0;

    if (start > lastIndex) {
      pushText(parts, text.slice(lastIndex, start));
    }
    if (prefix) {
      pushText(parts, prefix);
    }

    const href = id.startsWith("H-") ? `#hotel-${id}` : `#place-${id}`;
    parts.push({ type: "ref", id, href });
    lastIndex = start + full.length;
  }

  if (lastIndex < text.length) {
    pushText(parts, text.slice(lastIndex));
  }

  return parts.length > 0 ? parts : [{ type: "text", value: text }];
}

function pushText(parts: LinkedPart[], value: string) {
  if (!value) return;
  const last = parts[parts.length - 1];
  if (last?.type === "text") {
    last.value += value;
    return;
  }
  parts.push({ type: "text", value });
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
