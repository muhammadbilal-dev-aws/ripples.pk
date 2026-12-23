/**
 * High-performance, robust Point-in-Polygon (Ray-Casting) resolver for GeoJSON.
 * Supports Polygon and MultiPolygon geometries with holes.
 * GeoJSON coordinate order: [longitude, latitude].
 */

/**
 * Checks if a point [lng, lat] is inside a polygon ring using ray-casting.
 * @param {[number, number]} point - [longitude, latitude]
 * @param {Array<[number, number]>} ring - Array of [longitude, latitude] coordinates
 * @returns {boolean}
 */
export function pointInRing(point, ring) {
  const [x, y] = point;
  let inside = false;

  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];

    const intersect =
      yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }

  return inside;
}

/**
 * Calculates bounding box [minLng, minLat, maxLng, maxLat] for a polygon ring.
 */
export function computeBoundingBox(coordinates) {
  let minLng = Infinity;
  let minLat = Infinity;
  let maxLng = -Infinity;
  let maxLat = -Infinity;

  function processCoords(coords) {
    if (typeof coords[0] === "number" && typeof coords[1] === "number") {
      const [lng, lat] = coords;
      if (lng < minLng) minLng = lng;
      if (lat < minLat) minLat = lat;
      if (lng > maxLng) maxLng = lng;
      if (lat > maxLat) maxLat = lat;
    } else if (Array.isArray(coords)) {
      for (const c of coords) processCoords(c);
    }
  }

  processCoords(coordinates);
  return [minLng, minLat, maxLng, maxLat];
}

/**
 * Checks if a point [lng, lat] is within a bounding box.
 */
export function pointInBBox(point, bbox) {
  const [lng, lat] = point;
  const [minLng, minLat, maxLng, maxLat] = bbox;
  return lng >= minLng && lng <= maxLng && lat >= minLat && lat <= maxLat;
}

/**
 * Checks if a point [lng, lat] is inside a GeoJSON Polygon geometry.
 * Polygon coordinates: [ [exteriorRing], [hole1], [hole2]... ]
 */
export function pointInPolygon(point, polygonCoordinates) {
  if (!polygonCoordinates || polygonCoordinates.length === 0) return false;

  const exteriorRing = polygonCoordinates[0];
  if (!pointInRing(point, exteriorRing)) {
    return false;
  }

  // If inside exterior ring, check if it falls inside any hole
  for (let i = 1; i < polygonCoordinates.length; i++) {
    if (pointInRing(point, polygonCoordinates[i])) {
      return false; // Point is inside a hole!
    }
  }

  return true;
}

/**
 * Checks if a point [lng, lat] is inside a GeoJSON MultiPolygon geometry.
 * MultiPolygon coordinates: [ [ [exteriorRing1], ... ], [ [exteriorRing2], ... ] ]
 */
export function pointInMultiPolygon(point, multiPolygonCoordinates) {
  if (!multiPolygonCoordinates || multiPolygonCoordinates.length === 0) return false;

  for (const polygonCoords of multiPolygonCoordinates) {
    if (pointInPolygon(point, polygonCoords)) {
      return true;
    }
  }

  return false;
}

/**
 * Evaluates a GeoJSON Feature or Geometry against a point [lng, lat].
 */
export function pointInGeoJsonGeometry(point, geometry) {
  if (!geometry) return false;

  if (geometry.type === "Polygon") {
    return pointInPolygon(point, geometry.coordinates);
  }

  if (geometry.type === "MultiPolygon") {
    return pointInMultiPolygon(point, geometry.coordinates);
  }

  return false;
}

