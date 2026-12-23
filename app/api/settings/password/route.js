import { NextResponse } from "next/server";
import { requireAdmin } from "../../../../lib/admin-auth";
import { prisma } from "../../../../lib/prisma";
import { ensureStoreSettingsColumns } from "../../../../lib/db-auto-migrate";

export const dynamic = "force-dynamic";

export async function POST(req) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  await ensureStoreSettingsColumns();

  try {
    const body = await req.json();
    const { currentPassword, newPassword, confirmPassword } = body;

    if (!currentPassword || typeof currentPassword !== "string") {
      return NextResponse.json(
        { error: "Current password is required." },
        { status: 400 }
      );
    }

    if (!newPassword || typeof newPassword !== "string" || newPassword.length < 6) {
      return NextResponse.json(
        { error: "New password must be at least 6 characters long." },
        { status: 400 }
      );
    }

    if (newPassword !== confirmPassword) {
      return NextResponse.json(
        { error: "New password and confirmation password do not match." },
        { status: 400 }
      );
    }

    // Verify current password against database or fallback env
    const settings = await prisma.storeSettings.findUnique({
      where: { id: 1 },
      select: { adminPassword: true },
    });

    const expectedCurrentPassword =
      settings?.adminPassword || process.env.ADMIN_PASS || "admin123";

    if (currentPassword !== expectedCurrentPassword) {
      return NextResponse.json(
        { error: "Incorrect current password." },
        { status: 400 }
      );
    }

    // Update password in database
    await prisma.storeSettings.upsert({
      where: { id: 1 },
      create: {
        id: 1,
        adminPassword: newPassword,
      },
      update: {
        adminPassword: newPassword,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Admin password updated successfully! Please remember your new password.",
    });
  } catch (err) {
    console.error("[api/settings/password POST] Error updating password:", err);
    return NextResponse.json(
      { error: "Failed to update admin password. Please try again." },
      { status: 500 }
    );
  }
}
