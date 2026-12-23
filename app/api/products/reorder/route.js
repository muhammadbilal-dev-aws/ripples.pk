import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";
import { getStoreSettings } from "@/lib/store-settings";
import { saveCustomSettingsToFile } from "@/lib/store-settings-file";
import { ensureStoreSettingsColumns } from "@/lib/db-auto-migrate";

export const dynamic = "force-dynamic";

export async function POST(req) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const body = await req.json();
    const { category, orderedIds } = body;

    if (!category || !Array.isArray(orderedIds)) {
      return NextResponse.json(
        { error: "Invalid reorder payload: 'category' and 'orderedIds' are required." },
        { status: 400 }
      );
    }

    const cleanIds = orderedIds.map((id) => parseInt(id, 10)).filter(Number.isInteger);

    // If "all" category is reordered, also update sortOrder on each product in MySQL
    if (category === "all") {
      for (let i = 0; i < cleanIds.length; i++) {
        try {
          await prisma.product.update({
            where: { id: cleanIds[i] },
            data: { sortOrder: i },
          });
        } catch (err) {
          console.warn(`[reorder] Could not update sortOrder for product ${cleanIds[i]}:`, err.message);
        }
      }
    }

    // Load current store settings
    await ensureStoreSettingsColumns();
    const currentSettings = await getStoreSettings();
    const currentMap =
      typeof currentSettings?.categoryOrderMap === "object" && currentSettings?.categoryOrderMap !== null
        ? { ...currentSettings.categoryOrderMap }
        : {};

    // Update specific category sequence
    currentMap[category] = cleanIds;

    // Save to disk file fallback
    saveCustomSettingsToFile({ categoryOrderMap: currentMap });

    // Save to MySQL StoreSettings
    try {
      await prisma.storeSettings.upsert({
        where: { id: 1 },
        create: { id: 1, categoryOrderMap: currentMap },
        update: { categoryOrderMap: currentMap },
      });
    } catch (dbErr) {
      console.warn("[reorder] Prisma upsert error, trying raw SQL update:", dbErr.message);
      try {
        const { tableName } = await ensureStoreSettingsColumns();
        const candidateTables = Array.from(new Set([tableName, "StoreSettings", "storesettings"]));
        for (const t of candidateTables) {
          try {
            await prisma.$executeRawUnsafe(
              `UPDATE \`${t}\` SET \`categoryOrderMap\` = ? WHERE id = 1`,
              JSON.stringify(currentMap)
            );
            break;
          } catch (_) {}
        }
      } catch (_) {}
    }

    return NextResponse.json({
      success: true,
      category,
      orderedIds: cleanIds,
      categoryOrderMap: currentMap,
    });
  } catch (err) {
    console.error("[api/products/reorder POST] Reorder failed:", err);
    return NextResponse.json(
      { error: "Failed to update product order: " + (err.message || "Unknown error") },
      { status: 500 }
    );
  }
}
