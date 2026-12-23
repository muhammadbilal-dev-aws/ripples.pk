/**
 * Helper to cleanly format any zone code (e.g. "ZONE_1" -> "Zone 1", "ZONE_3" -> "Zone 3")
 */
export function formatZoneLabel(code, fallbackName = null) {
  if (!code) return fallbackName || "Zone 1";
  const str = String(code).trim();
  if (/^ZONE_\d+$/i.test(str)) {
    return `Zone ${str.split("_")[1]}`;
  }
  if (/^ZONE_/i.test(str)) {
    const rest = str.slice(5).replace(/_/g, " ").trim();
    return `Zone ${rest}`;
  }
  return fallbackName || str.replace(/_/g, " ");
}

