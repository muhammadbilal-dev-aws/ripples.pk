import { NextResponse } from "next/server";
import { resolveLocationToZone, validateCoordinates } from "@/lib/geo/geo-resolver";
import { ensureZoneTablesAndSeed } from "@/lib/geo/db-zone-migration";

export const dynamic = "force-dynamic";

// Basic in-memory rate-limiter: max 40 requests per minute per IP
const ipRateLimit = new Map();
function isRateLimited(ip) {
  const now = Date.now();
  const windowMs = 60 * 1000;
  const maxReqs = 40;

  const record = ipRateLimit.get(ip) || { count: 0, resetTime: now + windowMs };
  if (now > record.resetTime) {
    record.count = 1;
    record.resetTime = now + windowMs;
    ipRateLimit.set(ip, record);
    return false;
  }

  record.count += 1;
  ipRateLimit.set(ip, record);
  return record.count > maxReqs;
}

export async function POST(req) {
  await ensureZoneTablesAndSeed();

  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "127.0.0.1";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many location resolution requests. Please try again in a moment." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const { latitude, longitude } = body;

    const validated = validateCoordinates(latitude, longitude);
    if (!validated) {
      return NextResponse.json(
        {
          status: "invalid_coordinates",
          zoneId: null,
          zoneName: null,
          detectedArea: null,
          requiresManualSelection: true,
          error: "Invalid latitude or longitude provided.",
        },
        { status: 400 }
      );
    }

    const result = await resolveLocationToZone(latitude, longitude);
    return NextResponse.json(result);
  } catch (error) {
    console.error("[api/zones/resolve-location POST] Failed to resolve location:", error);
    return NextResponse.json(
      {
        status: "error",
        zoneId: null,
        zoneName: null,
        detectedArea: null,
        requiresManualSelection: true,
        error: "Unable to process geolocation. Please choose your delivery city manually.",
      },
      { status: 500 }
    );
  }
}
