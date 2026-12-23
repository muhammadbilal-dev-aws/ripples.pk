import { NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma.js";
import { requireAdmin } from "../../../../lib/admin-auth.js";
import { validateProductInput } from "../../../../lib/product-validation.js";
import { ensureZoneTablesAndSeed, autoMigrateProductColumns } from "../../../../lib/geo/db-zone-migration.js";
import { syncProductZonePrices } from "../../../../lib/pricing-service.js";

export async function PUT(req, { params }) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    await ensureZoneTablesAndSeed();
  } catch (_) {}

  const id = Number(params.id);
  if (!Number.isInteger(id) || id < 1) {
    return NextResponse.json({ error: "Invalid product id" }, { status: 400 });
  }

  try {
    const rawData = await req.json();
    const productData = validateProductInput(rawData);
    if (!productData) {
      return NextResponse.json({ error: "Invalid product data" }, { status: 400 });
    }

    let product;
    try {
      product = await prisma.product.update({
        where: { id },
        data: productData,
      });
    } catch (updateErr) {
      if (
        updateErr?.message?.includes("Unknown column") ||
        updateErr?.message?.includes("packetSizes") ||
        updateErr?.message?.includes("packetPrices") ||
        updateErr?.message?.includes("cakeSizes") ||
        updateErr?.code === "P2021" ||
        updateErr?.code === "P2022"
      ) {
        console.warn("[api/products PUT] Running autoMigrateProductColumns and retrying...", updateErr.message);
        await autoMigrateProductColumns();
        product = await prisma.product.update({
          where: { id },
          data: productData,
        });
      } else {
        throw updateErr;
      }
    }

    // Dynamic Zone Prices handling
    try {
      await syncProductZonePrices(id, rawData);
    } catch (zoneErr) {
      console.warn("[api/products PUT] Zone price upsert warning:", zoneErr.message);
    }

    return NextResponse.json(product);
  } catch (error) {
    console.error("[api/products PUT] Product update failed", error);
    return NextResponse.json(
      { error: error?.message || "Unable to update product" },
      { status: 500 }
    );
  }
}

export async function DELETE(req, { params }) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  const id = Number(params.id);
  if (!Number.isInteger(id) || id < 1) {
    return NextResponse.json({ error: "Invalid product id" }, { status: 400 });
  }

  try {
    await prisma.product.delete({ where: { id } });
    return NextResponse.json({ message: "Deleted successfully" });
  } catch (error) {
    console.error("[api/products DELETE] Product delete failed", error);
    return NextResponse.json({ error: "Unable to delete product" }, { status: 503 });
  }
}
