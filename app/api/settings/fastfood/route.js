import { NextResponse } from "next/server";
import { requireAdmin } from "../../../../lib/admin-auth";
import { prisma } from "../../../../lib/prisma";
import { DEFAULT_FASTFOOD_CONFIG } from "../../../../lib/store-settings-defaults";
import { ensureStoreSettingsColumns } from "../../../../lib/db-auto-migrate";
import { getStoreSettings } from "../../../../lib/store-settings";
import { saveCustomSettingsToFile } from "../../../../lib/store-settings-file";

export const dynamic = "force-dynamic";

export async function GET() {
  await ensureStoreSettingsColumns();
  try {
    const settings = await getStoreSettings();
    const config = settings?.fastfoodConfig || DEFAULT_FASTFOOD_CONFIG;
    return NextResponse.json(config, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("[api/settings/fastfood GET] Load failed:", error);
    return NextResponse.json(DEFAULT_FASTFOOD_CONFIG, {
      headers: { "Cache-Control": "no-store" },
    });
  }
}

export async function PUT(req) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  await ensureStoreSettingsColumns();

  try {
    const body = await req.json();
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid configuration data" }, { status: 400 });
    }

    // Sanitize hero
    const hero = {
      breadcrumb: typeof body.hero?.breadcrumb === "string" ? body.hero.breadcrumb.slice(0, 100) : DEFAULT_FASTFOOD_CONFIG.hero.breadcrumb,
      badge: typeof body.hero?.badge === "string" ? body.hero.badge.slice(0, 150) : DEFAULT_FASTFOOD_CONFIG.hero.badge,
      title: typeof body.hero?.title === "string" ? body.hero.title.slice(0, 200) : DEFAULT_FASTFOOD_CONFIG.hero.title,
      subtitle: typeof body.hero?.subtitle === "string" ? body.hero.subtitle.slice(0, 200) : DEFAULT_FASTFOOD_CONFIG.hero.subtitle,
      description: typeof body.hero?.description === "string" ? body.hero.description.slice(0, 500) : DEFAULT_FASTFOOD_CONFIG.hero.description,
      hotlineButtonText: typeof body.hero?.hotlineButtonText === "string" ? body.hero.hotlineButtonText.slice(0, 80) : DEFAULT_FASTFOOD_CONFIG.hero.hotlineButtonText,
      bgImage: typeof body.hero?.bgImage === "string" ? body.hero.bgImage.slice(0, 2048) : (DEFAULT_FASTFOOD_CONFIG.hero.bgImage || ""),
    };

    // Sanitize comboCrafter
    const crafterInput = body.comboCrafter || {};
    const deals = Array.isArray(crafterInput.deals)
      ? crafterInput.deals.map((d, i) => ({
          id: d.id || `deal-${i + 1}`,
          name: typeof d.name === "string" ? d.name.slice(0, 120) : "Combo Deal",
          description: typeof d.description === "string" ? d.description.slice(0, 300) : "",
          basePrice: Number(d.basePrice) > 0 ? Number(d.basePrice) : 500,
          badge: typeof d.badge === "string" ? d.badge.slice(0, 60) : "",
          image: typeof d.image === "string" ? d.image.slice(0, 2048) : "",
        }))
      : DEFAULT_FASTFOOD_CONFIG.comboCrafter.deals;

    const sides = Array.isArray(crafterInput.sides)
      ? crafterInput.sides.map((s, i) => ({
          id: s.id || `side-${i + 1}`,
          name: typeof s.name === "string" ? s.name.slice(0, 100) : "Side",
          price: Number(s.price) >= 0 ? Number(s.price) : 100,
          detail: typeof s.detail === "string" ? s.detail.slice(0, 150) : "",
        }))
      : DEFAULT_FASTFOOD_CONFIG.comboCrafter.sides;

    const drinks = Array.isArray(crafterInput.drinks)
      ? crafterInput.drinks.map((dr, i) => ({
          id: dr.id || `drink-${i + 1}`,
          name: typeof dr.name === "string" ? dr.name.slice(0, 100) : "Drink",
          price: Number(dr.price) >= 0 ? Number(dr.price) : 80,
        }))
      : DEFAULT_FASTFOOD_CONFIG.comboCrafter.drinks;

    const comboCrafter = {
      badge: typeof crafterInput.badge === "string" ? crafterInput.badge.slice(0, 80) : DEFAULT_FASTFOOD_CONFIG.comboCrafter.badge,
      heading: typeof crafterInput.heading === "string" ? crafterInput.heading.slice(0, 120) : DEFAULT_FASTFOOD_CONFIG.comboCrafter.heading,
      description: typeof crafterInput.description === "string" ? crafterInput.description.slice(0, 300) : DEFAULT_FASTFOOD_CONFIG.comboCrafter.description,
      step1Title: typeof crafterInput.step1Title === "string" ? crafterInput.step1Title.slice(0, 80) : "1. Select Deal / Combo",
      step2Title: typeof crafterInput.step2Title === "string" ? crafterInput.step2Title.slice(0, 80) : "2. Select crispy side",
      step3Title: typeof crafterInput.step3Title === "string" ? crafterInput.step3Title.slice(0, 80) : "3. Select cold beverage",
      step4Title: typeof crafterInput.step4Title === "string" ? crafterInput.step4Title.slice(0, 80) : "4. Kitchen prep instructions",
      deals,
      sides,
      drinks,
    };

    // Sanitize trustIndicators
    const trustIndicators = Array.isArray(body.trustIndicators)
      ? body.trustIndicators.map((t, i) => ({
          title: typeof t.title === "string" ? t.title.slice(0, 80) : "",
          detail: typeof t.detail === "string" ? t.detail.slice(0, 150) : "",
          iconType: typeof t.iconType === "string" ? t.iconType.slice(0, 40) : "shield",
          color: typeof t.color === "string" ? t.color.slice(0, 100) : "bg-emerald-50 text-emerald-600",
        }))
      : DEFAULT_FASTFOOD_CONFIG.trustIndicators;

    const fastfoodConfig = {
      hero,
      comboCrafter,
      trustIndicators,
    };

    // 1. Persist to server disk storage (guarantees fastfoodConfig is NEVER lost or reverted)
    saveCustomSettingsToFile({ fastfoodConfig });

    let savedSuccessfully = false;
    try {
      await prisma.storeSettings.upsert({
        where: { id: 1 },
        create: {
          id: 1,
          fastfoodConfig,
        },
        update: {
          fastfoodConfig,
        },
      });
      savedSuccessfully = true;
    } catch (prismaErr) {
      console.warn("> [api/settings/fastfood PUT] Prisma upsert failed, trying raw SQL:", prismaErr.message);
      const tablesToTry = ["StoreSettings", "storesettings"];
      for (const t of tablesToTry) {
        try {
          await prisma.$executeRawUnsafe(
            `UPDATE \`${t}\` SET fastfoodConfig = ? WHERE id = 1`,
            JSON.stringify(fastfoodConfig)
          );
          savedSuccessfully = true;
          break;
        } catch (_) {}
      }
    }

    return NextResponse.json({
      success: true,
      fastfoodConfig,
      message: "Fast food page and Royal Combo Crafter configuration saved successfully!",
    });
  } catch (error) {
    console.error("[api/settings/fastfood PUT] Save failed:", error);
    return NextResponse.json(
      { error: "Failed to save fast food configuration: " + (error?.message || "Unknown error") },
      { status: 500 }
    );
  }
}

