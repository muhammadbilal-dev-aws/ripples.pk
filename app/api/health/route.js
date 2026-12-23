import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";
import fs from "fs";
import path from "path";

export const dynamic = "force-dynamic";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const showDiag = searchParams.get("diag") === "1";

  try {
    const startTime = Date.now();
    await prisma.$queryRaw`SELECT 1`;
    const latencyMs = Date.now() - startTime;

    const res = {
      status: "ok",
      database: "connected",
      latencyMs,
      timestamp: new Date().toISOString(),
    };

    if (showDiag) {
      res.diag = await getDiagnostics();
    }

    return NextResponse.json(res, { status: 200 });
  } catch (error) {
    console.error("[api/health GET] Database health check failed", error);

    return NextResponse.json(
      {
        status: "degraded",
        database: "unavailable",
        error: error.message,
        code: error.code || null,
        name: error.name || null,
        diag: getDiagnostics(),
        timestamp: new Date().toISOString(),
      },
      { status: 503 },
    );
  }
}

async function getDiagnostics() {
  const prismaDir = path.join(process.cwd(), "node_modules", ".prisma", "client");
  let engineFiles = [];
  try {
    if (fs.existsSync(prismaDir)) {
      engineFiles = fs
        .readdirSync(prismaDir)
        .filter((f) => f.endsWith(".so.node") || f.endsWith(".dll.node"));
    }
  } catch (e) {
    engineFiles = ["read_error: " + e.message];
  }

  const rawUrl = process.env.DATABASE_URL || "";
  const maskedUrl = rawUrl
    ? rawUrl.replace(/:[^:@]+@/, ":***@")
    : "NOT_SET_USING_FALLBACK";

  let tablesInDb = [];
  let pricingZonesCount = 0;
  let productZonePricesCount = 0;
  let zoneQueryError = null;

  try {
    const rawTables = await prisma.$queryRawUnsafe(`
      SELECT TABLE_NAME FROM information_schema.TABLES WHERE TABLE_SCHEMA = DATABASE()
    `);
    if (Array.isArray(rawTables)) {
      tablesInDb = rawTables.map((t) => t.TABLE_NAME);
    }
  } catch (tErr) {
    tablesInDb = ["error: " + tErr.message];
  }

  try {
    pricingZonesCount = await prisma.pricingZone.count();
  } catch (pzErr) {
    pricingZonesCount = "error: " + pzErr.message;
  }

  try {
    productZonePricesCount = await prisma.productZonePrice.count();
  } catch (pzpErr) {
    productZonePricesCount = "error: " + pzpErr.message;
  }

  try {
    const testProducts = await prisma.product.findMany({
      take: 1,
      include: { zonePrices: { include: { zone: true } } },
    });
  } catch (relErr) {
    zoneQueryError = relErr.message;
  }

  return {
    nodeVersion: process.version,
    platform: process.platform,
    arch: process.arch,
    cwd: process.cwd(),
    databaseUrlMasked: maskedUrl,
    enginesInPrismaClient: engineFiles,
    tablesInDatabase: tablesInDb,
    pricingZonesCount,
    productZonePricesCount,
    zoneQueryError,
  };
}