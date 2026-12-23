import { NextResponse } from "next/server";
import { prisma } from "../../../../../lib/prisma";
import { requireAdmin } from "../../../../../lib/admin-auth";
import { ensureCampaignTables } from "../../../../../lib/campaign-migration";
import { validateCampaignPayload } from "../../../../../lib/campaign-service";

export const dynamic = "force-dynamic";

export async function PUT(req, { params }) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    await ensureCampaignTables();
    const id = parseInt(params.id, 10);
    if (!Number.isInteger(id) || id <= 0) {
      return NextResponse.json({ error: "Invalid campaign ID." }, { status: 400 });
    }

    const existing = await prisma.promotionalCampaign.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "Campaign not found." }, { status: 404 });
    }

    const body = await req.json();

    // Quick status toggle (activate / pause)
    if (body.toggleOnly === true && typeof body.isActive === "boolean") {
      const updated = await prisma.promotionalCampaign.update({
        where: { id },
        data: { isActive: body.isActive },
      });
      return NextResponse.json({ campaign: updated });
    }

    const parsed = validateCampaignPayload(body);
    if (parsed.error) {
      return NextResponse.json({ error: parsed.error }, { status: 400 });
    }

    const { productIds, ...campaignData } = parsed.value;

    // Replace product links cleanly in a transaction
    const updated = await prisma.$transaction(async (tx) => {
      await tx.campaignProduct.deleteMany({ where: { campaignId: id } });
      return tx.promotionalCampaign.update({
        where: { id },
        data: {
          ...campaignData,
          products: {
            create: productIds.map((pid, idx) => ({
              productId: pid,
              sortOrder: idx,
            })),
          },
        },
        include: {
          products: {
            orderBy: { sortOrder: "asc" },
            include: { product: true },
          },
        },
      });
    });

    return NextResponse.json({ campaign: updated });
  } catch (err) {
    console.error("[api/admin/campaigns/[id] PUT]", err);
    return NextResponse.json(
      { error: "Failed to update campaign: " + err.message },
      { status: 500 }
    );
  }
}

export async function DELETE(_req, { params }) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    await ensureCampaignTables();
    const id = parseInt(params.id, 10);
    if (!Number.isInteger(id) || id <= 0) {
      return NextResponse.json({ error: "Invalid campaign ID." }, { status: 400 });
    }

    await prisma.promotionalCampaign.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[api/admin/campaigns/[id] DELETE]", err);
    return NextResponse.json(
      { error: "Failed to delete campaign: " + err.message },
      { status: 500 }
    );
  }
}
