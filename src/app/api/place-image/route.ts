import { NextResponse } from "next/server";

export const runtime = "nodejs";

const CACHE_SECONDS = 60 * 60 * 24 * 7;

function satelliteMapUrl(lat: number, lng: number, key: string): string {
  const marker = encodeURIComponent(`color:red|${lat},${lng}`);
  return `https://maps.googleapis.com/maps/api/staticmap?center=${lat},${lng}&zoom=15&size=900x400&maptype=satellite&markers=${marker}&key=${key}`;
}

function placePhotoUrl(photoReference: string, key: string): string {
  const url = new URL("https://maps.googleapis.com/maps/api/place/photo");
  url.searchParams.set("maxwidth", "900");
  url.searchParams.set("photo_reference", photoReference);
  url.searchParams.set("key", key);
  return url.toString();
}

async function findPlacePhotoReference(
  query: string,
  lat: number,
  lng: number,
  key: string,
): Promise<string | null> {
  const findUrl = new URL(
    "https://maps.googleapis.com/maps/api/place/findplacefromtext/json",
  );
  findUrl.searchParams.set("input", query);
  findUrl.searchParams.set("inputtype", "textquery");
  findUrl.searchParams.set("fields", "photos");
  findUrl.searchParams.set("locationbias", `circle:8000@${lat},${lng}`);
  findUrl.searchParams.set("key", key);

  const response = await fetch(findUrl);
  if (!response.ok) return null;

  const data = (await response.json()) as {
    candidates?: Array<{ photos?: Array<{ photo_reference?: string }> }>;
  };
  return data.candidates?.[0]?.photos?.[0]?.photo_reference ?? null;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = String(searchParams.get("q") ?? "").trim();
  const lat = Number(searchParams.get("lat"));
  const lng = Number(searchParams.get("lng"));

  if (!query || Number.isNaN(lat) || Number.isNaN(lng)) {
    return NextResponse.json(
      { error: "Thiếu tham số q, lat hoặc lng." },
      { status: 400 },
    );
  }

  const key = process.env.GOOGLE_MAPS_API_KEY;
  if (!key) {
    return NextResponse.json(
      {
        error:
          "Chưa cấu hình GOOGLE_MAPS_API_KEY. Web sẽ dùng embed Google Maps trên card.",
      },
      { status: 404 },
    );
  }

  try {
    const photoReference = await findPlacePhotoReference(query, lat, lng, key);
    const headers = {
      "Cache-Control": `public, max-age=${CACHE_SECONDS}, stale-while-revalidate=86400`,
    };

    if (photoReference) {
      return NextResponse.redirect(placePhotoUrl(photoReference, key), {
        status: 302,
        headers,
      });
    }

    return NextResponse.redirect(satelliteMapUrl(lat, lng, key), {
      status: 302,
      headers,
    });
  } catch {
    return NextResponse.redirect(satelliteMapUrl(lat, lng, key), {
      status: 302,
      headers: {
        "Cache-Control": "public, max-age=3600",
      },
    });
  }
}
