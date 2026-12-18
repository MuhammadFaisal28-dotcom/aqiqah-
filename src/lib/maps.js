function isValidHttpUrl(raw) {
  if (typeof raw !== "string") return false;
  const trimmed = raw.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Menyelesaikan konfigurasi Google Maps tanpa pernah mengarang koordinat palsu.
 * @param {object} location
 * @returns {{ isConfigured: boolean, viewUrl: string | null, directionsUrl: string | null, embedUrl: string | null }}
 */
export function resolveLocationConfig(location = {}) {
  const rawMapsUrl = isValidHttpUrl(location.googleMapsUrl)
    ? location.googleMapsUrl.trim()
    : null;
  const rawEmbedUrl = isValidHttpUrl(location.embedUrl)
    ? location.embedUrl.trim()
    : null;

  const lat = location.coordinates?.lat;
  const lng = location.coordinates?.lng;
  const hasCoords =
    typeof lat === "number" &&
    typeof lng === "number" &&
    Number.isFinite(lat) &&
    Number.isFinite(lng) &&
    lat >= -90 &&
    lat <= 90 &&
    lng >= -180 &&
    lng <= 180;

  if (!rawMapsUrl && !rawEmbedUrl && !hasCoords) {
    return {
      isConfigured: false,
      viewUrl: null,
      directionsUrl: null,
      embedUrl: null,
    };
  }

  const viewUrl =
    rawMapsUrl ||
    (hasCoords
      ? `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`
      : rawEmbedUrl);

  const directionsUrl = hasCoords
    ? `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`
    : rawMapsUrl || rawEmbedUrl;

  const embedUrl =
    rawEmbedUrl ||
    (hasCoords
      ? `https://maps.google.com/maps?q=${lat},${lng}&z=16&output=embed`
      : null);

  return {
    isConfigured: true,
    viewUrl,
    directionsUrl,
    embedUrl,
  };
}
