import { NextResponse } from "next/server";
import { requireAdmin } from "../../../../lib/admin-auth";
import { prisma } from "../../../../lib/prisma";
import { saveCustomSettingsToFile } from "../../../../lib/store-settings-file";
import { ensureStoreSettingsColumns } from "../../../../lib/db-auto-migrate";

export const dynamic = "force-dynamic";

export async function POST(req) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const { productId } = await req.json();
    const { tableName } = await ensureStoreSettingsColumns();
    const candidateTables = Array.from(new Set([tableName, "StoreSettings", "storesettings"]));

    // If unselecting (productId === null, 0, or "")
    if (!productId) {
      // 1. Persist to server disk custom settings
      saveCustomSettingsToFile({ heroProductId: null });

      // 2. Persist via Prisma upsert
      try {
        await prisma.storeSettings.upsert({
          where: { id: 1 },
          create: { id: 1, heroProductId: null },
          update: { heroProductId: null },
        });
      } catch (prismaErr) {
        console.warn("> [hero-product unselect] Prisma upsert failed:", prismaErr.message);
      }

      // 3. Raw SQL fallback
      for (const t of candidateTables) {
        try {
          await prisma.$executeRawUnsafe(`UPDATE \`${t}\` SET \`heroProductId\` = NULL WHERE id = 1`);
        } catch (_) {}
      }

      return NextResponse.json({
        success: true,
        message: "Hero product has been unselected. You can now select a new product.",
        heroProductId: null,
      });
    }

    const targetId = parseInt(productId, 10);
    if (!Number.isInteger(targetId) || targetId <= 0) {
      return NextResponse.json(
        { error: "Invalid product ID provided" },
        { status: 400 }
      );
    }

    // Verify product exists
    const product = await prisma.product.findUnique({
      where: { id: targetId },
    });
    if (!product) {
      return NextResponse.json(
        { error: "Selected product does not exist in the database." },
        { status: 404 }
      );
    }

    // Get current hero ID to enforce single-product lock rule
    let currentHeroId = null;
    try {
      const currentSettings = await prisma.storeSettings.findUnique({
        where: { id: 1 },
      });
      currentHeroId = currentSettings?.heroProductId;
    } catch (_) {}

    if (currentHeroId && currentHeroId !== targetId) {
      const currentProduct = await prisma.product.findUnique({
        where: { id: currentHeroId },
      });
      const currentName = currentProduct ? currentProduct.name : `Product #${currentHeroId}`;
      return NextResponse.json(
        {
          error: `Another product ("${currentName}") is already active in the Hero section. Please unselect it first before setting a new Hero product.`,
          currentHeroId,
          currentHeroName: currentName,
        },
        { status: 409 }
      );
    }

    // 1. Persist to server disk
    saveCustomSettingsToFile({ heroProductId: targetId });

    // 2. Persist via Prisma
    try {
      await prisma.storeSettings.upsert({
        where: { id: 1 },
        create: { id: 1, heroProductId: targetId },
        update: { heroProductId: targetId },
      });
    } catch (prismaErr) {
      console.warn("> [hero-product select] Prisma upsert failed:", prismaErr.message);
    }

    // 3. Raw SQL fallback
    for (const t of candidateTables) {
      try {
        await prisma.$executeRawUnsafe(`UPDATE \`${t}\` SET \`heroProductId\` = ? WHERE id = 1`, targetId);
      } catch (_) {}
    }

    return NextResponse.json({
      success: true,
      message: `"${product.name}" has been set as the Hero section product!`,
      heroProductId: targetId,
      product,
    });
  } catch (error) {
    console.error("[api/settings/hero-product POST] Failed to update hero product", error);
    return NextResponse.json(
      { error: "Unable to update hero product selection: " + (error?.message || "Unknown error") },
      { status: 500 }
    );
  }
}

