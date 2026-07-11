const CACHE_SECONDS = 60 * 60 * 24 * 7;

function satelliteMapUrl(lat, lng, key) {
  const marker = encodeURIComponent(`color:red|${lat},${lng}`);
  return `https://maps.googleapis.com/maps/api/staticmap?center=${lat},${lng}&zoom=15&size=900x400&maptype=satellite&markers=${marker}&key=${key}`;
}

function placePhotoUrl(photoReference, key) {
  const url = new URL('https://maps.googleapis.com/maps/api/place/photo');
  url.searchParams.set('maxwidth', '900');
  url.searchParams.set('photo_reference', photoReference);
  url.searchParams.set('key', key);
  return url.toString();
}

async function findPlacePhotoReference(query, lat, lng, key) {
  const findUrl = new URL('https://maps.googleapis.com/maps/api/place/findplacefromtext/json');
  findUrl.searchParams.set('input', query);
  findUrl.searchParams.set('inputtype', 'textquery');
  findUrl.searchParams.set('fields', 'photos');
  findUrl.searchParams.set('locationbias', `circle:8000@${lat},${lng}`);
  findUrl.searchParams.set('key', key);

  const response = await fetch(findUrl);
  if (!response.ok) return null;

  const data = await response.json();
  return data.candidates?.[0]?.photos?.[0]?.photo_reference || null;
}

export default async function handler(req, res) {
  const query = String(req.query.q || '').trim();
  const lat = Number(req.query.lat);
  const lng = Number(req.query.lng);

  if (!query || Number.isNaN(lat) || Number.isNaN(lng)) {
    return res.status(400).json({ error: 'Thiếu tham số q, lat hoặc lng.' });
  }

  const key = process.env.GOOGLE_MAPS_API_KEY;
  if (!key) {
    return res.status(404).json({
      error: 'Chưa cấu hình GOOGLE_MAPS_API_KEY. Web sẽ dùng embed Google Maps trên card.',
    });
  }

  try {
    const photoReference = await findPlacePhotoReference(query, lat, lng, key);
    res.setHeader('Cache-Control', `public, max-age=${CACHE_SECONDS}, stale-while-revalidate=86400`);

    if (photoReference) {
      return res.redirect(302, placePhotoUrl(photoReference, key));
    }

    return res.redirect(302, satelliteMapUrl(lat, lng, key));
  } catch {
    res.setHeader('Cache-Control', 'public, max-age=3600');
    return res.redirect(302, satelliteMapUrl(lat, lng, key));
  }
}
