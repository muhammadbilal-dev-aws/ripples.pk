import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";

export async function DELETE(_req, { params }) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  const id = Number(params.id);
  if (!Number.isInteger(id) || id < 1) {
    return NextResponse.json({ error: "Invalid area ID" }, { status: 400 });
  }

  try {
    const deleted = await prisma.zoneArea.delete({
      where: { id },
    });

    return NextResponse.json({
      success: true,
      message: `"${deleted.cityName}" has been unmapped from its pricing zone.`,
    });
  } catch (error) {
    console.error("[api/admin/zones/areas/[id] DELETE] Failed to delete area:", error);
    return NextResponse.json(
      { error: "Unable to delete city mapping" },
      { status: 500 }
    );
  }
}
