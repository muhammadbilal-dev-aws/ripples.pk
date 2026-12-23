import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import { ensureZoneTablesAndSeed } from "@/lib/geo/db-zone-migration";
import punjabBoundaries from "@/lib/geo/punjab-boundaries.json";

export const dynamic = "force-dynamic";

export async function GET() {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  await ensureZoneTablesAndSeed();

  try {
    const zones = await prisma.pricingZone.findMany({
      include: {
        areas: {
          orderBy: { cityName: "asc" },
        },
        _count: {
          select: { prices: true },
        },
      },
      orderBy: { code: "asc" },
    });

    const totalProducts = await prisma.product.count();

    // Map of city names to zones
    const mappedCities = new Map();
    for (const z of zones) {
      for (const a of z.areas) {
        if (a.isActive) {
          mappedCities.set(a.cityName.toLowerCase(), {
            areaId: a.id,
            zoneId: z.id,
            zoneCode: z.code,
            zoneName: z.name,
            cityName: a.cityName,
            districtName: a.districtName,
          });
        }
      }
    }

    // Unassigned candidate cities from GeoJSON dataset
    const unassignedCities = punjabBoundaries.features
      .filter((f) => !mappedCities.has(f.properties.cityName.toLowerCase()))
      .map((f) => ({
        cityName: f.properties.cityName,
        districtName: f.properties.districtName,
        province: f.properties.province,
        center: f.properties.center,
        suggestedZone: f.properties.defaultZone,
      }));

    // Calculate products missing zone prices
    const zoneSummaries = zones.map((z) => ({
      id: z.id,
      code: z.code,
      name: z.name,
      description: z.description,
      isActive: z.isActive,
      cityCount: z.areas.filter((a) => a.isActive).length,
      areas: z.areas,
      configuredPricesCount: z._count.prices,
      missingPricesCount: Math.max(0, totalProducts - z._count.prices),
    }));

    return NextResponse.json({
      zones: zoneSummaries,
      totalProducts,
      unassignedCities,
    });
  } catch (error) {
    console.error("[api/admin/zones GET] Failed to fetch zone configuration:", error);
    return NextResponse.json(
      { error: "Unable to load zone configuration" },
      { status: 500 }
    );
  }
}

// Add or update city area mapping, OR create a new pricing zone
export async function POST(req) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  await ensureZoneTablesAndSeed();

  try {
    const body = await req.json();

    // 1. Create a brand new Pricing Zone
    if (body.action === "create_zone" || (body.name && !body.cityName)) {
      const trimmedName = typeof body.name === "string" ? body.name.trim() : "";
      if (!trimmedName) {
        return NextResponse.json({ error: "Zone name is required." }, { status: 400 });
      }

      // Auto-generate unique code if omitted (e.g. ZONE_3, ZONE_4...)
      let formattedCode = typeof body.code === "string" ? body.code.trim().toUpperCase() : "";
      if (!formattedCode) {
        const existing = await prisma.pricingZone.findMany({ select: { code: true } });
        let nextIndex = existing.length + 1;
        while (existing.some((z) => z.code === `ZONE_${nextIndex}`)) {
          nextIndex++;
        }
        formattedCode = `ZONE_${nextIndex}`;
      } else {
        formattedCode = formattedCode.replace(/\s+/g, "_");
      }

      const existingCode = await prisma.pricingZone.findUnique({ where: { code: formattedCode } });
      if (existingCode) {
        return NextResponse.json(
          { error: `Zone code "${formattedCode}" already exists. Please choose another code.` },
          { status: 409 }
        );
      }

      const newZone = await prisma.pricingZone.create({
        data: {
          name: trimmedName,
          code: formattedCode,
          description: typeof body.description === "string" ? body.description.trim() : null,
          isActive: true,
        },
      });

      // Automatically initialize ProductZonePrice entries for all products using basePrice
      try {
        const products = await prisma.product.findMany();
        for (const p of products) {
          await prisma.productZonePrice.upsert({
            where: { productId_zoneId: { productId: p.id, zoneId: newZone.id } },
            create: {
              productId: p.id,
              zoneId: newZone.id,
              sellingPrice: p.basePrice,
              isActive: true,
            },
            update: {},
          });
        }
      } catch (seedErr) {
        console.warn("> [create_zone] Auto price seed warning:", seedErr.message);
      }

      return NextResponse.json(
        {
          success: true,
          message: `New Zone "${newZone.name}" (${newZone.code}) added successfully!`,
          zone: newZone,
        },
        { status: 201 }
      );
    }

    // 2. Add or update city area mapping
    const { zoneId, cityName, districtName, province } = body;

    const trimmedCity = typeof cityName === "string" ? cityName.trim() : "";
    const parsedZoneId = parseInt(zoneId, 10);

    if (!trimmedCity || !Number.isInteger(parsedZoneId) || parsedZoneId <= 0) {
      return NextResponse.json(
        { error: "Valid city name and zone ID are required." },
        { status: 400 }
      );
    }

    // Verify zone exists
    const zone = await prisma.pricingZone.findUnique({
      where: { id: parsedZoneId },
    });
    if (!zone) {
      return NextResponse.json(
        { error: "Target pricing zone does not exist." },
        { status: 404 }
      );
    }

    // Upsert zone area mapping (cityName is unique to avoid conflicting active assignments)
    const area = await prisma.zoneArea.upsert({
      where: { cityName: trimmedCity },
      create: {
        zoneId: parsedZoneId,
        cityName: trimmedCity,
        districtName: typeof districtName === "string" ? districtName.trim() : null,
        province: typeof province === "string" ? province.trim() : "Punjab",
        isActive: true,
      },
      update: {
        zoneId: parsedZoneId,
        districtName: typeof districtName === "string" ? districtName.trim() : undefined,
        province: typeof province === "string" ? province.trim() : undefined,
        isActive: true,
      },
      include: { zone: true },
    });

    return NextResponse.json({
      success: true,
      message: `"${trimmedCity}" successfully mapped to ${zone.name}.`,
      area,
    });
  } catch (error) {
    console.error("[api/admin/zones POST] Failed to process request:", error);
    return NextResponse.json(
      { error: "Unable to process zone request: " + error.message },
      { status: 500 }
    );
  }
}

// Delete custom zone
export async function DELETE(req) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const { searchParams } = new URL(req.url);
    const zoneId = parseInt(searchParams.get("zoneId") || "", 10);

    if (!Number.isInteger(zoneId) || zoneId <= 0) {
      return NextResponse.json({ error: "Valid zone ID is required." }, { status: 400 });
    }

    const zone = await prisma.pricingZone.findUnique({ where: { id: zoneId } });
    if (!zone) {
      return NextResponse.json({ error: "Zone not found." }, { status: 404 });
    }

    await prisma.pricingZone.delete({ where: { id: zoneId } });

    return NextResponse.json({
      success: true,
      message: `Zone "${zone.name}" (${zone.code}) has been deleted successfully.`,
    });
  } catch (error) {
    console.error("[api/admin/zones DELETE] Failed to delete zone:", error);
    return NextResponse.json({ error: "Failed to delete zone: " + error.message }, { status: 500 });
  }
}

// Toggle or update zone details
export async function PUT(req) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  await ensureZoneTablesAndSeed();

  try {
    const body = await req.json();
    const { zoneId, name, description, isActive } = body;

    const parsedId = parseInt(zoneId, 10);
    if (!Number.isInteger(parsedId) || parsedId <= 0) {
      return NextResponse.json({ error: "Invalid zone ID" }, { status: 400 });
    }

    const updated = await prisma.pricingZone.update({
      where: { id: parsedId },
      data: {
        name: typeof name === "string" ? name.trim() : undefined,
        description: typeof description === "string" ? description.trim() : undefined,
        isActive: typeof isActive === "boolean" ? isActive : undefined,
      },
    });

    return NextResponse.json({
      success: true,
      message: `Zone "${updated.name}" updated successfully.`,
      zone: updated,
    });
  } catch (error) {
    console.error("[api/admin/zones PUT] Failed to update zone:", error);
    return NextResponse.json(
      { error: "Unable to update zone settings" },
      { status: 500 }
    );
  }
}
