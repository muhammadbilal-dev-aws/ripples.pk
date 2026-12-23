import fs from "fs";
import path from "path";
import { createRequire } from "module";

const esmRequire = typeof createRequire !== "undefined" ? createRequire(import.meta.url) : null;
const globalForPrisma = global;

function resolvePrismaClientClass() {
  const nodeRequire =
    typeof __non_webpack_require__ !== "undefined"
      ? __non_webpack_require__
      : typeof require !== "undefined"
      ? require
      : esmRequire;

  // 1. Try direct prebuilt client (our pre-generated Linux+Windows client)
  const prebuiltPath = path.join(process.cwd(), "prisma-client-prebuilt");
  if (fs.existsSync(path.join(prebuiltPath, "index.js"))) {
    try {
      const prebuilt = nodeRequire(prebuiltPath);
      if (prebuilt && prebuilt.PrismaClient) {
        return prebuilt.PrismaClient;
      }
    } catch (e) {
      console.warn("> [Prisma Load] Could not load from prisma-client-prebuilt:", e.message);
    }
  }

  // 2. Try node_modules/.prisma/client
  const dotPrismaPath = path.join(process.cwd(), "node_modules", ".prisma", "client");
  if (fs.existsSync(path.join(dotPrismaPath, "index.js"))) {
    try {
      const dotPrisma = nodeRequire(dotPrismaPath);
      if (dotPrisma && dotPrisma.PrismaClient) {
        return dotPrisma.PrismaClient;
      }
    } catch (e) {
      console.warn("> [Prisma Load] Could not load from .prisma/client:", e.message);
    }
  }

  // 3. Fallback to @prisma/client
  const fallback = nodeRequire("@prisma/client");
  return fallback.PrismaClient;
}

function getDbUrl() {
  let url =
    process.env.DATABASE_URL ||
    "mysql://eminiwbu_2026:%5DGZ72s-z8V.mXzF5@127.0.0.1:3306/eminiwbu_2026";
  if (url.includes("@localhost:3306")) {
    url = url.replace("@localhost:3306", "@127.0.0.1:3306");
  }
  return url;
}

function createPrismaClient() {
  const PrismaClientClass = resolvePrismaClientClass();
  const url = getDbUrl();
  return new PrismaClientClass({
    datasources: {
      db: { url },
    },
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
  });
}

function getClient() {
  if (!globalForPrisma.prisma) {
    globalForPrisma.prisma = createPrismaClient();
  }
  return globalForPrisma.prisma;
}

// Proxy for lazy initialization
export const prisma = new Proxy(
  {},
  {
    get(_target, prop) {
      const client = getClient();
      const val = client[prop];
      if (typeof val === "function") {
        return val.bind(client);
      }
      return val;
    },
  }
);
