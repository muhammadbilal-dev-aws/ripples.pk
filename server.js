// Namecheap cPanel / Phusion Passenger Node.js entry point
const { createServer } = require("http");
const { parse } = require("url");
const fs = require("fs");
const path = require("path");

// 1. Auto-load .env file from app directory (critical for cPanel Passenger where GUI env vars may not pass)
const envFile = path.join(__dirname, ".env");
if (fs.existsSync(envFile)) {
  try {
    const envContent = fs.readFileSync(envFile, "utf8");
    for (const rawLine of envContent.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line.startsWith("#")) continue;
      const eqIdx = line.indexOf("=");
      if (eqIdx > 0) {
        const key = line.slice(0, eqIdx).trim();
        let val = line.slice(eqIdx + 1).trim();
        if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
          val = val.slice(1, -1);
        }
        if (!process.env[key]) {
          process.env[key] = val;
        }
      }
    }
    console.log("> [Env] .env loaded successfully from application root.");
  } catch (err) {
    console.error("> [Env Error] Failed to read .env file:", err.message);
  }
}

// 2. Set fail-safe fallbacks for crucial variables
if (!process.env.DATABASE_URL) {
  process.env.DATABASE_URL = "mysql://eminiwbu_2026:%5DGZ72s-z8V.mXzF5@127.0.0.1:3306/eminiwbu_2026";
}
// Normalize localhost:3306 to 127.0.0.1:3306 to prevent Node.js 18+ IPv6 connection refusal on cPanel
if (process.env.DATABASE_URL.includes("@localhost:3306")) {
  process.env.DATABASE_URL = process.env.DATABASE_URL.replace("@localhost:3306", "@127.0.0.1:3306");
}
if (!process.env.NEXTAUTH_SECRET) {
  process.env.NEXTAUTH_SECRET = "eminabadi_super_secure_secret_key_2026_production";
}
if (!process.env.NEXTAUTH_URL) {
  process.env.NEXTAUTH_URL = "https://eminabadi.com";
}
if (!process.env.ADMIN_USER) {
  process.env.ADMIN_USER = "admin";
}
if (!process.env.ADMIN_PASS) {
  process.env.ADMIN_PASS = "admin123";
}

// 3. Self-healing: Ensure prebuilt Linux Prisma engines are active in node_modules/.prisma/client
const prebuiltDir = path.join(__dirname, "prisma-client-prebuilt");
const targetClientDir = path.join(__dirname, "node_modules", ".prisma", "client");

function copyDirSync(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    if (process.platform === "linux" && entry.name.endsWith(".dll.node")) {
      continue;
    }
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirSync(srcPath, destPath);
    } else {
      // Skip copying large unchanged engine binaries to keep cPanel Passenger startup fast
      if (entry.name.endsWith(".so.node") && fs.existsSync(destPath)) {
        try {
          if (fs.statSync(destPath).size === fs.statSync(srcPath).size) {
            continue;
          }
        } catch (_) {}
      }
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

if (fs.existsSync(prebuiltDir)) {
  try {
    console.log("> [Prisma Auto-Setup] Synchronizing prebuilt generated client into node_modules/.prisma/client...");
    copyDirSync(prebuiltDir, targetClientDir);
    console.log("> [Prisma Auto-Setup] Synchronized successfully.");
  } catch (err) {
    console.error("> [Prisma Auto-Setup Error]", err);
  }

  // Also patch @prisma/client default.js and index.js to prevent any throw stubs
  const pkgClientDir = path.join(__dirname, "node_modules", "@prisma", "client");
  if (fs.existsSync(pkgClientDir)) {
    try {
      if (fs.existsSync(path.join(prebuiltDir, "default.js"))) {
        fs.copyFileSync(path.join(prebuiltDir, "default.js"), path.join(pkgClientDir, "default.js"));
      }
      if (fs.existsSync(path.join(prebuiltDir, "index.js"))) {
        fs.copyFileSync(path.join(prebuiltDir, "index.js"), path.join(pkgClientDir, "index.js"));
      }
    } catch (_) {}
  }
}

// 4. Linux file permissions: ensure 0755 on directories and executables
if (process.platform === "linux") {
  function ensureReadableAndExecutable(dir) {
    if (!fs.existsSync(dir)) return;
    try {
      fs.chmodSync(dir, 0o755);
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        try {
          if (entry.isDirectory()) {
            if (entry.name === "cache") continue;
            ensureReadableAndExecutable(full);
          } else if (entry.name.endsWith(".so.node") || entry.name === "server.js") {
            fs.chmodSync(full, 0o755);
          }
        } catch (_) {}
      }
    } catch (_) {}
  }

  ensureReadableAndExecutable(path.join(__dirname, ".next"));
  ensureReadableAndExecutable(prebuiltDir);
  console.log("> [Permissions] Applied chmod 755 to .next and prisma-client-prebuilt.");

  // Self-healing: Ensure all .next/server bundles use forward slashes on Linux
  function normalizeServerBundles(dir) {
    if (!fs.existsSync(dir)) return;
    try {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          normalizeServerBundles(full);
        } else if (entry.name.endsWith(".js") || entry.name.endsWith(".json")) {
          try {
            let content = fs.readFileSync(full, "utf8");
            const requireRegex = /require\("([^"]*\\+[^"]*)"\)/g;
            if (requireRegex.test(content)) {
              content = content.replace(requireRegex, (_m, p) => `require("${p.replace(/\\+/g, "/")}")`);
              fs.writeFileSync(full, content, "utf8");
            }
          } catch (_) {}
        }
      }
    } catch (_) {}
  }
  normalizeServerBundles(path.join(__dirname, ".next", "server"));
  console.log("> [Self-Healing] Verified Linux forward slash path normalization in .next/server.");
}

// 5. Self-healing: Ensure Next.js required-server-files.json matches current server directory
const reqServerFilesPath = path.join(__dirname, ".next", "required-server-files.json");
if (fs.existsSync(reqServerFilesPath)) {
  try {
    const data = JSON.parse(fs.readFileSync(reqServerFilesPath, "utf8"));
    let modified = false;
    if (data.appDir !== __dirname) {
      data.appDir = __dirname;
      if (data.config && data.config.experimental) {
        data.config.experimental.outputFileTracingRoot = __dirname;
      }
      modified = true;
    }
    if (Array.isArray(data.files)) {
      const fixedFiles = data.files.map((f) => f.replace(/\\/g, "/"));
      if (JSON.stringify(fixedFiles) !== JSON.stringify(data.files)) {
        data.files = fixedFiles;
        modified = true;
      }
    }
    if (Array.isArray(data.ignore)) {
      const fixedIgnore = data.ignore.map((f) => f.replace(/\\/g, "/"));
      if (JSON.stringify(fixedIgnore) !== JSON.stringify(data.ignore)) {
        data.ignore = fixedIgnore;
        modified = true;
      }
    }
    if (modified) {
      fs.writeFileSync(reqServerFilesPath, JSON.stringify(data), "utf8");
      console.log("> [Config Auto-Fix] Updated .next/required-server-files.json for current environment.");
    }
  } catch (err) {
    console.error("> [Config Auto-Fix Error]", err);
  }
}

// 6. Launch Next.js production server
const next = require("next");

// Enforce production mode for cPanel deployment
process.env.NODE_ENV = "production";
const dev = false;
const hostname = process.env.HOSTNAME || "localhost";
const port = parseInt(process.env.PORT, 10) || 3000;

function logServerError(context, err) {
  const line = `[${new Date().toISOString()}] ${context}: ${err?.stack || err?.message || err}\n`;
  console.error(line);
  try {
    fs.appendFileSync(path.join(__dirname, "server-error.log"), line, "utf8");
  } catch (_) {}
}

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

app
  .prepare()
  .then(() => {
    createServer(async (req, res) => {
      try {
        const parsedUrl = parse(req.url, true);
        const pathname = parsedUrl.pathname || "";

        // Directly serve /uploads/* static files from public/uploads/
        if (pathname.startsWith("/uploads/")) {
          const safePath = path.normalize(pathname).replace(/^(\.\.[\/\\])+/, "");
          const filePath = path.join(__dirname, "public", safePath);
          if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
            const ext = path.extname(filePath).toLowerCase();
            const mimeTypes = {
              ".jpg": "image/jpeg",
              ".jpeg": "image/jpeg",
              ".png": "image/png",
              ".webp": "image/webp",
              ".gif": "image/gif",
              ".svg": "image/svg+xml",
              ".avif": "image/avif",
            };
            res.setHeader("Content-Type", mimeTypes[ext] || "application/octet-stream");
            res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
            fs.createReadStream(filePath).pipe(res);
            return;
          }
        }

        await handle(req, res, parsedUrl);
      } catch (err) {
        logServerError(`Request Error on ${req.url}`, err);
        res.statusCode = 500;
        res.setHeader("Content-Type", "text/plain; charset=utf-8");
        res.end("Internal Server Error (Check server-error.log for details)");
      }
    }).listen(port, () => {
      console.log(`> Ready on http://${hostname}:${port}`);
    });
  })
  .catch((fatalErr) => {
    logServerError("FATAL app.prepare() failure", fatalErr);
    // Fallback listener so Passenger does not hard-crash
    createServer((_req, res) => {
      res.statusCode = 500;
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.end(`<html><body><h2>Eminabadi Production Server Startup Notice</h2><p>Application is starting or initializing. Please check server-error.log in cPanel File Manager.</p></body></html>`);
    }).listen(port, () => {
      console.log(`> Fallback diagnostics listener active on port ${port}`);
    });
  });
