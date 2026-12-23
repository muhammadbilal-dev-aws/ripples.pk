import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "../../../lib/prisma.js";
import { authOptions } from "../../../lib/auth.js";
import { requireAdmin } from "../../../lib/admin-auth.js";
import { validateProductInput } from "../../../lib/product-validation.js";
import { getProductsForZone, syncProductZonePrices } from "../../../lib/pricing-service.js";
import { ensureZoneTablesAndSeed, autoMigrateProductColumns } from "../../../lib/geo/db-zone-migration.js";

export const dynamic = "force-dynamic";

export async function GET(req) {
  await ensureZoneTablesAndSeed();

  try {
    const session = await getServerSession(authOptions);
    const isAdmin =
      session?.user?.role === "admin" ||
      session?.user?.name === "Eminabadi Admin";

    // Zone code from query or cookie
    const urlZone = req.nextUrl?.searchParams?.get("zone");
    const cookieZone = req.cookies?.get("eminabadi_zone")?.value;
    const requestedZone = urlZone || cookieZone || null;

    const whereClause = isAdmin ? undefined : { isAvailable: true };
    const products = await getProductsForZone(requestedZone, whereClause);

    return NextResponse.json(products, {
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
        Pragma: "no-cache",
        Expires: "0",
      },
    });
  } catch (error) {
    console.error("[api/products GET] Database request failed", error);
    return NextResponse.json(
      { error: "Product catalog is temporarily unavailable" },
      { status: 503 }
    );
  }
}

export async function POST(req) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  await ensureZoneTablesAndSeed();

  try {
    const rawData = await req.json();
    const productData = validateProductInput(rawData);
    if (!productData) {
      return NextResponse.json({ error: "Invalid product data" }, { status: 400 });
    }

    let product;
    try {
      product = await prisma.product.create({ data: productData });
    } catch (createErr) {
      if (
        createErr?.message?.includes("Unknown column") ||
        createErr?.message?.includes("packetSizes") ||
        createErr?.message?.includes("packetPrices") ||
        createErr?.message?.includes("cakeSizes") ||
        createErr?.code === "P2021" ||
        createErr?.code === "P2022"
      ) {
        console.warn("[api/products POST] Running autoMigrateProductColumns and retrying...", createErr.message);
        await autoMigrateProductColumns();
        product = await prisma.product.create({ data: productData });
      } else {
        throw createErr;
      }
    }

    // Dynamic Zone Prices handling
    try {
      await syncProductZonePrices(product.id, rawData);
    } catch (zoneErr) {
      console.warn("[api/products POST] Zone price upsert warning:", zoneErr.message);
    }

    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error("[api/products POST] Product create failed", error);
    return NextResponse.json(
      { error: error?.message || "Unable to save product" },
      { status: 500 }
    );
  }
}
