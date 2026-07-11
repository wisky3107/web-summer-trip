"use client";

import { useState } from "react";
import {
  googleMapsEmbedUrl,
  placeImageApiUrl,
} from "@/shared/place-coords";
import { googleMapsUrl } from "@/shared/catalog";

type PlaceMediaProps = {
  id: string;
  name: string;
  query: string;
  coords?: [number, number];
};

export function PlaceMedia({ id, name, query, coords }: PlaceMediaProps) {
  const [useEmbed, setUseEmbed] = useState(!coords);
  const mapsLink = googleMapsUrl(query);
  const embedUrl = googleMapsEmbedUrl(query, coords);
  const imageUrl = coords ? placeImageApiUrl(query, coords) : "";

  return (
    <a
      href={mapsLink}
      target="_blank"
      rel="noopener noreferrer"
      className="relative mb-4 block aspect-[16/9] overflow-hidden rounded-2xl bg-slate-100"
      title={`Google Maps: ${name}`}
      data-place-id={id}
    >
      {!useEmbed && imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element -- API redirects to Google photo/static map
        <img
          src={imageUrl}
          alt={name}
          loading="lazy"
          className="h-full w-full object-cover"
          onError={() => setUseEmbed(true)}
        />
      ) : (
        <iframe
          className="pointer-events-none h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src={embedUrl}
          title={`Google Maps: ${name}`}
          tabIndex={-1}
        />
      )}
      <span className="absolute bottom-2 right-2 rounded-full bg-black/55 px-2.5 py-1 text-xs font-semibold text-white">
        Google Maps
      </span>
    </a>
  );
}
