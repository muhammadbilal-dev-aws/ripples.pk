import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import { ensureZoneTablesAndSeed } from "@/lib/geo/db-zone-migration";

export async function POST() {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  await ensureZoneTablesAndSeed();

  try {
    const zones = await prisma.pricingZone.findMany({ where: { isActive: true } });
    const products = await prisma.product.findMany();

    let createdCount = 0;
    let existingCount = 0;

    for (const p of products) {
      for (const z of zones) {
        const existing = await prisma.productZonePrice.findUnique({
          where: { productId_zoneId: { productId: p.id, zoneId: z.id } },
        });

        if (!existing) {
          await prisma.productZonePrice.create({
            data: {
              productId: p.id,
              zoneId: z.id,
              sellingPrice: p.basePrice,
              isActive: true,
            },
          });
          createdCount++;
        } else {
          existingCount++;
        }
      }
    }

    return NextResponse.json({
      success: true,
      message: `Initialized ${createdCount} missing zone prices from product base prices. ${existingCount} prices were already configured.`,
      createdCount,
      existingCount,
    });
  } catch (error) {
    console.error("[api/admin/zones/initialize-prices POST] Error:", error);
    return NextResponse.json(
      { error: "Failed to initialize zone prices" },
      { status: 500 }
    );
  }
}
