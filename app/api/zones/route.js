import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { ensureZoneTablesAndSeed } from "@/lib/geo/db-zone-migration";
import punjabBoundaries from "@/lib/geo/punjab-boundaries.json";

export const dynamic = "force-dynamic";

export async function GET() {
  await ensureZoneTablesAndSeed();

  try {
    const zones = await prisma.pricingZone.findMany({
      where: { isActive: true },
      include: {
        areas: {
          where: { isActive: true },
          orderBy: { cityName: "asc" },
        },
      },
      orderBy: { code: "asc" },
    });

    // Extract all cities from GeoJSON dataset
    const geoCities = punjabBoundaries.features.map((f) => ({
      cityName: f.properties.cityName,
      districtName: f.properties.districtName,
      province: f.properties.province,
      center: f.properties.center,
      defaultZone: f.properties.defaultZone,
    }));

    // Find all mapped city names in DB
    const mappedCityNames = new Set(
      zones.flatMap((z) => z.areas.map((a) => a.cityName.toLowerCase()))
    );

    // Filter unassigned cities
    const unassignedCities = geoCities.filter(
      (c) => !mappedCityNames.has(c.cityName.toLowerCase())
    );

    return NextResponse.json({
      zones,
      unassignedCities,
      allAvailableCities: geoCities,
    });
  } catch (error) {
    console.error("[api/zones GET] Failed to fetch pricing zones:", error);
    return NextResponse.json(
      { error: "Unable to load pricing zones" },
      { status: 500 }
    );
  }
}
