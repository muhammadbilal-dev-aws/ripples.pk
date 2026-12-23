import { NextResponse } from "next/server";
import { getActiveCampaignsForVisitor } from "../../../../lib/campaign-service";

export const dynamic = "force-dynamic";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const zone = searchParams.get("zone") || null;
    const city = searchParams.get("city") || null;

    const campaigns = await getActiveCampaignsForVisitor(zone, city);

    return NextResponse.json(
      { campaigns },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate",
        },
      }
    );
  } catch (err) {
    console.error("[api/campaigns/active GET]", err);
    return NextResponse.json({ campaigns: [] }, { status: 200 });
  }
}
