import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";

const orderStatuses = new Set([
  "Pending",
  "Confirmed",
  "Preparing",
  "Ready",
  "Delivered",
  "Cancelled",
]);

export async function PATCH(req, { params }) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  const id = Number(params.id);
  if (!Number.isInteger(id) || id < 1) {
    return NextResponse.json({ error: "Invalid order id" }, { status: 400 });
  }

  try {
    const { status } = await req.json();
    if (!orderStatuses.has(status)) {
      return NextResponse.json({ error: "Invalid order status" }, { status: 400 });
    }
    const updated = await prisma.order.update({
      where: { id },
      data: { status },
    });
    return NextResponse.json(updated);
  } catch (error) {
    console.error("[api/orders PATCH] Status update failed", error);
    return NextResponse.json({ error: "Unable to update order" }, { status: 503 });
  }
}

export async function DELETE(req, { params }) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  const id = Number(params.id);
  if (!Number.isInteger(id) || id < 1) {
    return NextResponse.json({ error: "Invalid order id" }, { status: 400 });
  }

  try {
    await prisma.order.delete({
      where: { id },
    });
    return NextResponse.json({ success: true, id });
  } catch (error) {
    console.error("[api/orders DELETE] Order deletion failed", error);
    return NextResponse.json({ error: "Unable to delete order" }, { status: 503 });
  }
}

