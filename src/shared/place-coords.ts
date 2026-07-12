/** Lat/lng for Google Places photo + map fallback. Keys match Place/Hotel ids. */
export const coordsById: Record<string, [number, number]> = {
  P1: [11.5908, 109.0207],
  P2: [11.7224, 108.9856],
  P3: [11.7044, 109.1302],
  P4: [11.7164, 109.1891],
  P5: [11.6019, 108.9496],
  "B-P1": [11.7116, 109.1782],
  "B-P2": [11.5908, 109.0207],
  "B-P3": [11.5425, 109.0128],
  "B-P4": [11.5908, 109.0207],
  "B-P5": [11.5917, 108.9941],
  "B-P6": [11.685, 109.145],
  "B-P7": [11.568, 109.012],
  "B-P8": [11.57, 108.992],
  "B-P9": [11.342, 108.875],
  "B-P10": [11.25, 108.72],
  "B-P11": [11.36, 108.82],
  D1: [12.0828, 108.4548],
  D2: [11.9227, 108.3635],
  D3: [11.9527, 108.4376],
  D4: [11.9404, 108.4422],
  D5: [11.9434, 108.4343],
  "B-D1": [11.9404, 108.4361],
  "B-D2": [11.9391, 108.3862],
  "B-D3": [11.9468, 108.4386],
  "B-D4": [11.8957, 108.4167],
  "B-D5": [11.9388, 108.438],
  "B-D6": [11.9273, 108.3921],
  "B-D7": [11.95, 108.395],
  "B-D8": [11.994, 108.512],
  "B-D9": [11.9604, 108.4589],
  "B-D10": [11.783, 108.575],
  "B-D11": [11.76, 108.61],
  "B-D12": [11.421, 107.538],
  "B-D13": [11.547, 107.808],
  "H-P1": [11.5924, 109.02],
  "H-P2": [11.5887, 109.0182],
  "H-P3": [11.5862, 109.0195],
  "H-D1": [11.9434, 108.4343],
  "H-D2": [11.9007, 108.418],
  "H-D3": [11.8957, 108.4167],
  "H-D4": [11.944, 108.4554],
  "H-D5": [11.9318, 108.4496],
};

export function placeImageApiUrl(query: string, coords: [number, number]): string {
  const [lat, lng] = coords;
  return `/api/place-image?q=${encodeURIComponent(query)}&lat=${lat}&lng=${lng}`;
}

export function googleMapsEmbedUrl(query: string, coords?: [number, number]): string {
  if (coords) {
    const [lat, lng] = coords;
    return `https://maps.google.com/maps?q=${lat},${lng}&hl=vi&z=15&output=embed`;
  }
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&hl=vi&z=15&output=embed`;
}

type LatLng = { lat: number; lng: number };

/** Embeddable Google Maps directions (no API key) — current position → next Place. */
export function googleMapsDirectionsEmbedUrl(from: LatLng, to: LatLng): string {
  return `https://maps.google.com/maps?saddr=${from.lat},${from.lng}&daddr=${to.lat},${to.lng}&hl=vi&output=embed`;
}

/** Open-in-app / new-tab directions link (fallback when embed is blocked). */
export function googleMapsDirectionsUrl(from: LatLng, to: LatLng): string {
  return `https://maps.google.com/maps?saddr=${from.lat},${from.lng}&daddr=${to.lat},${to.lng}&hl=vi`;
}
