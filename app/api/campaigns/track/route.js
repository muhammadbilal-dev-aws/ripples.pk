import { NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma";
import { ensureCampaignTables } from "../../../../lib/campaign-migration";

export const dynamic = "force-dynamic";

const ALLOWED_EVENTS = new Set([
  "impression",
  "unique_view",
  "cta_click",
  "add_to_cart",
]);

export async function POST(req) {
  try {
    await ensureCampaignTables();
    const body = await req.json();
    const campaignId = parseInt(body.campaignId, 10);
    const eventType = String(body.eventType || "");
    const sessionId =
      typeof body.sessionId === "string" ? body.sessionId.trim().slice(0, 120) : null;
    const zoneCode =
      typeof body.zoneCode === "string" ? body.zoneCode.trim().slice(0, 50) : null;
    const city =
      typeof body.city === "string" ? body.city.trim().slice(0, 100) : null;

    if (!Number.isInteger(campaignId) || campaignId <= 0 || !ALLOWED_EVENTS.has(eventType)) {
      return NextResponse.json({ error: "Invalid tracking event." }, { status: 400 });
    }

    // Deduplicate unique_view per campaign + sessionId
    if (eventType === "unique_view" && sessionId) {
      const alreadyTracked = await prisma.campaignAnalytics.findFirst({
        where: {
          campaignId,
          eventType: "unique_view",
          sessionId,
        },
        select: { id: true },
      });
      if (alreadyTracked) {
        return NextResponse.json({ ok: true, deduplicated: true });
      }
    }

    await prisma.campaignAnalytics.create({
      data: {
        campaignId,
        eventType,
        sessionId,
        zoneCode,
        city,
      },
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.warn("[api/campaigns/track POST]", err.message);
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}
