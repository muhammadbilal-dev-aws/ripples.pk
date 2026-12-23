import { NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma";
import { requireAdmin } from "../../../../lib/admin-auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const count = await prisma.order.count();
    return NextResponse.json({ count });
  } catch (error) {
    console.error("[api/orders/count GET] Order count failed", error);
    return NextResponse.json({ error: "Unable to load order count" }, { status: 503 });
  }
}
