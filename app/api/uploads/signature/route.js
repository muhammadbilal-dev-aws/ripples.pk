import { NextResponse } from "next/server";
import { requireAdmin } from "../../../../lib/admin-auth";
import cloudinary from "../../../../lib/cloudinary";

export async function POST() {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    return NextResponse.json(
      { configured: false, message: "Cloudinary not configured; local storage will be used." },
      { status: 200 },
    );
  }

  const timestamp = Math.floor(Date.now() / 1000);
  const folder = "eminabadi/products";
  const signature = cloudinary.utils.api_sign_request(
    { folder, timestamp },
    apiSecret,
  );

  return NextResponse.json({ configured: true, cloudName, apiKey, timestamp, folder, signature });
}