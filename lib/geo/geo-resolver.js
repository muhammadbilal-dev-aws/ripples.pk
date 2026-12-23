import fs from "fs";
import path from "path";
import { pointInGeoJsonGeometry, computeBoundingBox, pointInBBox } from "./point-in-polygon.js";
import { prisma } from "../prisma.js";

function loadBoundaries() {
  try {
    const filePath = path.join(process.cwd(), "lib", "geo", "punjab-boundaries.json");
    if (fs.existsSync(filePath)) {
      return JSON.parse(fs.readFileSync(filePath, "utf8"));
    }
  } catch (_) {}

  try {
    const dir = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, "$1"));
    const localPath = path.join(dir, "punjab-boundaries.json");
    return JSON.parse(fs.readFileSync(localPath, "utf8"));
  } catch (_) {}

  return { features: [] };
}

const punjabBoundaries = loadBoundaries();

// Pre-compute bounding boxes for O(1) pre-filtering
const featuresWithBBox = punjabBoundaries.features.map((feature) => ({
  ...feature,
  bbox: computeBoundingBox(feature.geometry.coordinates),
}));

/**
 * Validates GPS coordinates.
 */
export function validateCoordinates(lat, lng) {
  const latitude = Number(lat);
  const longitude = Number(lng);

  if (
    !Number.isFinite(latitude) ||
    !Number.isFinite(longitude) ||
    latitude < -90 ||
    latitude > 90 ||
    longitude < -180 ||
    longitude > 180
  ) {
    return null;
  }

  return [longitude, latitude];
}

/**
 * Resolves GPS coordinates [longitude, latitude] to a matching city/area.
 * @param {[number, number]} point - [longitude, latitude]
 * @returns {Array<object>} Matching GeoJSON features
 */
export function findMatchingFeatures(point) {
  const matches = [];

  for (const feature of featuresWithBBox) {
    // 1. Fast bounding box check
    if (pointInBBox(point, feature.bbox)) {
      // 2. Exact ray-casting check
      if (pointInGeoJsonGeometry(point, feature.geometry)) {
        matches.push(feature);
      }
    }
  }

  return matches;
}

/**
 * Resolves GPS coordinates to an administrative area and zone assignment.
 * Priority:
 * 1. Match coordinates against local GeoJSON boundaries.
 * 2. Check database ZoneArea table for active administrator-approved zone mappings.
 * 3. Fallback to default GeoJSON zone mapping if DB mapping is not present.
 * 4. If no match or conflicting active zone matches, return UNASSIGNED.
 *
 * @param {number} latitude
 * @param {number} longitude
 * @returns {Promise<object>} Resolution result
 */
export async function resolveLocationToZone(latitude, longitude) {
  const point = validateCoordinates(latitude, longitude);
  if (!point) {
    return {
      status: "invalid_coordinates",
      zoneId: null,
      zoneName: null,
      detectedArea: null,
      requiresManualSelection: true,
      error: "Invalid latitude or longitude provided.",
    };
  }

  const matchingFeatures = findMatchingFeatures(point);

  if (matchingFeatures.length === 0) {
    return {
      status: "unassigned",
      zoneId: null,
      zoneName: null,
      detectedArea: null,
      source: "gps",
      requiresManualSelection: true,
      message: "Your location does not fall within our automated delivery boundary. Please select your delivery city manually.",
    };
  }

  // Get active DB zone areas for matched cities
  const cityNames = matchingFeatures.map((f) => f.properties.cityName);
  let dbAreas = [];
  try {
    dbAreas = await prisma.zoneArea.findMany({
      where: {
        cityName: { in: cityNames },
        isActive: true,
      },
      include: {
        zone: true,
      },
    });
  } catch (err) {
    console.warn("> [GeoResolver] Database zone check failed, using fallback:", err.message);
  }

  const dbAreaMap = new Map(dbAreas.map((a) => [a.cityName.toLowerCase(), a]));

  // Check resolved zones for all matching features
  const candidateResolutions = [];

  for (const feature of matchingFeatures) {
    const cityName = feature.properties.cityName;
    const dbArea = dbAreaMap.get(cityName.toLowerCase());

    if (dbArea && dbArea.zone && dbArea.zone.isActive) {
      candidateResolutions.push({
        cityName: dbArea.cityName,
        districtName: dbArea.districtName || feature.properties.districtName,
        zoneCode: dbArea.zone.code,
        zoneName: dbArea.zone.name,
      });
    } else if (feature.properties.defaultZone) {
      // Fallback to static approved candidate list if DB area not yet customized
      const zoneCode = feature.properties.defaultZone;
      const zoneName = zoneCode === "ZONE_1" ? "North Zone (Gujranwala - Islamabad)" : "South Zone (Lahore - Multan)";
      candidateResolutions.push({
        cityName,
        districtName: feature.properties.districtName,
        zoneCode,
        zoneName,
      });
    } else {
      // Intermediate / unassigned city without active zone
      candidateResolutions.push({
        cityName,
        districtName: feature.properties.districtName,
        zoneCode: null,
        zoneName: null,
      });
    }
  }

  // Check for conflicts: if multiple overlapping boundaries resolve to DIFFERENT active zones, treat as UNASSIGNED!
  const activeZoneCodes = new Set(
    candidateResolutions.map((r) => r.zoneCode).filter(Boolean)
  );

  if (activeZoneCodes.size > 1) {
    return {
      status: "conflict",
      zoneId: null,
      zoneName: null,
      detectedArea: candidateResolutions.map((r) => r.cityName).join(" / "),
      source: "gps",
      requiresManualSelection: true,
      message: "Multiple delivery zones detected for this location. Please confirm your delivery city manually.",
    };
  }

  if (activeZoneCodes.size === 0) {
    // Matches an intermediate city (e.g. Kamoke, Muridke, Sheikhupura) that has no active zone mapping yet!
    const detectedCity = candidateResolutions[0]?.cityName || "Intermediate Area";
    return {
      status: "unassigned",
      zoneId: null,
      zoneName: null,
      detectedArea: detectedCity,
      source: "gps",
      requiresManualSelection: true,
      message: `We detected your location near ${detectedCity}, which currently requires manual delivery city confirmation.`,
    };
  }

  // Successfully resolved single authoritative zone
  const resolution = candidateResolutions.find((r) => r.zoneCode != null);
  return {
    status: "resolved",
    zoneId: resolution.zoneCode,
    zoneName: resolution.zoneName,
    detectedArea: resolution.cityName,
    districtName: resolution.districtName,
    source: "gps",
    requiresConfirmation: true,
  };
}
