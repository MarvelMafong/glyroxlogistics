// src/components/map/geocode.js
// Free geocoding via OpenStreetMap Nominatim (no key).
// Note: for production, add rate-limiting / caching.

export async function geocodeQuery(query, { limit = 6 } = {}) {
  const q = (query || "").trim();
  if (!q) return [];

  const url =
    "https://nominatim.openstreetmap.org/search?" +
    new URLSearchParams({
      q,
      format: "json",
      addressdetails: "1",
      limit: String(limit),
    }).toString();

  const res = await fetch(url, {
    headers: {
      // Nominatim likes a UA header. Browser will set default, but we add anyway.
      "Accept": "application/json",
    },
  });

  if (!res.ok) return [];
  const data = await res.json();

  return (data || []).map((x) => ({
    label: x.display_name,
    lat: Number(x.lat),
    lng: Number(x.lon),
    raw: x,
  }));
}
