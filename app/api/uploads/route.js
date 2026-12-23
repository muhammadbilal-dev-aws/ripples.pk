import { NextResponse } from "next/server";
import { requireAdmin } from "../../../lib/admin-auth";
import fs from "fs";
import path from "path";

export async function POST(req) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!file || typeof file === "string") {
      return NextResponse.json({ error: "No image file provided" }, { status: 400 });
    }

    // Validate mime type
    const validTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/webp",
      "image/gif",
      "image/svg+xml",
      "image/avif",
    ];
    if (!validTypes.includes(file.type)) {
      return NextResponse.json(
        { error: "Invalid file type. Please upload a JPG, PNG, WebP, or GIF image." },
        { status: 400 }
      );
    }

    // Limit file size (5MB)
    const MAX_SIZE = 5 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        { error: "File too large. Maximum image size is 5MB." },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    const originalName = file.name || "product.jpg";
    const ext = path.extname(originalName) || ".jpg";
    const cleanExt = ext.toLowerCase().replace(/[^a-z0-9.]/g, "") || ".jpg";

    const productName =
      typeof formData.get("productName") === "string"
        ? formData.get("productName").trim()
        : "";

    let rawBase = path.basename(originalName, ext);
    // If the uploaded file name is generic (e.g. img_123, photo, image), use product name for SEO
    if (
      productName &&
      /^(image|img|photo|picture|file|upload|screenshot|untitled)[\d_-]*$/i.test(rawBase)
    ) {
      rawBase = productName;
    }

    // Clean SEO slug: lowercase, replace spaces/underscores with hyphens, remove special characters
    let safeBase = rawBase
      .toLowerCase()
      .trim()
      .replace(/[\s_]+/g, "-")
      .replace(/[^a-z0-9-]/g, "")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 60);

    if (!safeBase) safeBase = "product";

    // Clean SEO filename without timestamps or random hash: e.g. barfi.webp
    let fileName = `${safeBase}${cleanExt}`;
    let targetPath = path.join(uploadsDir, fileName);
    let counter = 1;

    // If file already exists with different content, append clean numbered suffix: barfi-1.webp, barfi-2.webp
    while (fs.existsSync(targetPath)) {
      try {
        const existingStat = fs.statSync(targetPath);
        // If file already exists with exact same size, safe to overwrite identical image
        if (existingStat.size === buffer.length) {
          break;
        }
      } catch (_) {}

      fileName = `${safeBase}-${counter}${cleanExt}`;
      targetPath = path.join(uploadsDir, fileName);
      counter++;
    }

    fs.writeFileSync(targetPath, buffer);

    // Determine full absolute URL (e.g. https://eminabadi.com/uploads/barfi.webp)
    const forwardedHost = req.headers.get("x-forwarded-host");
    const hostHeader = req.headers.get("host");
    const host = forwardedHost || hostHeader;
    const proto =
      req.headers.get("x-forwarded-proto") ||
      (host && host.includes("localhost") ? "http" : "https");

    let origin = "";
    if (host) {
      origin = `${proto}://${host}`;
    } else if (process.env.NEXTAUTH_URL) {
      origin = process.env.NEXTAUTH_URL.replace(/\/+$/, "");
    } else {
      origin = "https://eminabadi.com";
    }

    const fullUrl = `${origin}/uploads/${fileName}`;
    const relativeUrl = `/uploads/${fileName}`;

    return NextResponse.json({
      success: true,
      url: fullUrl,
      relativeUrl,
      secure_url: fullUrl,
      fileName,
    });
  } catch (err) {
    console.error("Local upload error:", err);
    return NextResponse.json(
      { error: "Failed to upload image to server." },
      { status: 500 }
    );
  }
}

