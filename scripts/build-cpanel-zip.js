const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('=== Eminabadi cPanel Production Package Builder ===\n');

// 1. Run fix-bundle-paths.js first to ensure zero backslashes
console.log('Step 1: Normalizing build bundle paths...');
execSync('node scripts/fix-bundle-paths.js', { stdio: 'inherit' });

// 2. Scan to verify 0 backslashes
console.log('\nStep 2: Verifying require paths...');
execSync('node scripts/scan-requires.js', { stdio: 'inherit' });

// 3. Staging directory setup
const stageDir = path.join(__dirname, '..', 'dist-cpanel-stage');
let zipFile = path.join(__dirname, '..', 'eminabadi-cpanel-deploy.zip');

if (fs.existsSync(stageDir)) {
  console.log(`\nRemoving previous staging dir: ${stageDir}`);
  fs.rmSync(stageDir, { recursive: true, force: true });
}

if (fs.existsSync(zipFile)) {
  console.log(`Removing previous zip: ${zipFile}`);
  try {
    fs.rmSync(zipFile, { force: true });
  } catch (e) {
    zipFile = path.join(__dirname, '..', 'eminabadi-cpanel-update.zip');
    console.log(`\n⚠️ Notice: eminabadi-cpanel-deploy.zip is currently open/in-use in Windows Explorer or cPanel upload.`);
    console.log(`Packaging into: ${zipFile}\n`);
    if (fs.existsSync(zipFile)) {
      try { fs.rmSync(zipFile, { force: true }); } catch (_) {}
    }
  }
}

fs.mkdirSync(stageDir, { recursive: true });

function copyRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'cache' && srcPath.includes('.next')) {
        continue; // skip .next/cache
      }
      copyRecursive(srcPath, destPath);
    } else {
      if (entry.name.endsWith('.dll.node') || entry.name.endsWith('.exe')) {
        continue; // Skip Windows DLLs and EXEs for Linux cPanel deployment
      }
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

// Sync latest generated prisma client files to prisma-client-prebuilt
console.log('\nStep 2.5: Synchronizing latest Prisma Client schema...');
const dotPrismaDir = path.join(__dirname, '..', 'node_modules', '.prisma', 'client');
const prebuiltDir = path.join(__dirname, '..', 'prisma-client-prebuilt');
if (fs.existsSync(dotPrismaDir) && fs.existsSync(prebuiltDir)) {
  const syncFiles = [
    'index.js',
    'index.d.ts',
    'index-browser.js',
    'schema.prisma',
    'edge.js',
    'edge.d.ts',
    'wasm.js',
    'wasm.d.ts',
    'default.js',
    'default.d.ts',
    'package.json'
  ];
  for (const f of syncFiles) {
    const s = path.join(dotPrismaDir, f);
    const d = path.join(prebuiltDir, f);
    if (fs.existsSync(s)) {
      fs.copyFileSync(s, d);
    }
  }
  console.log('  + [prisma] Synchronized latest generated Prisma Client to prisma-client-prebuilt.');
}

console.log('\nStep 3: Staging production files...');

// Copy root files
const rootFiles = [
  'server.js',
  'app.js',
  'package.json',
  'next.config.mjs',
  'database-init.sql'
];

for (const f of rootFiles) {
  const src = path.join(__dirname, '..', f);
  const dest = path.join(stageDir, f);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
    console.log(`  + [file] ${f}`);
  } else {
    console.warn(`  ! [missing] ${f}`);
  }
}

// Generate production .env directly in staging so cPanel Passenger has all credentials pre-configured
const prodEnvContent = `DATABASE_URL="mysql://eminiwbu_2026:%5DGZ72s-z8V.mXzF5@127.0.0.1:3306/eminiwbu_2026"
NEXTAUTH_SECRET="eminabadi_super_secure_secret_key_2026_production"
NEXTAUTH_URL="https://eminabadi.com"
ADMIN_USER="admin"
ADMIN_PASS="admin123"
ADMIN_EMAIL="admin@eminabadi.com"
ADMIN_PASSWORD="admin123"
NODE_ENV="production"
# Optional Cloudinary Configuration (If empty, automatic local server upload to /public/uploads/ is used)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || ''}"
CLOUDINARY_API_KEY="${process.env.CLOUDINARY_API_KEY || ''}"
CLOUDINARY_API_SECRET="${process.env.CLOUDINARY_API_SECRET || ''}"
`;
fs.writeFileSync(path.join(stageDir, '.env'), prodEnvContent, 'utf8');
console.log('  + [generated] .env (pre-configured with 127.0.0.1 MySQL connection and upload fallbacks)');

// Generate tmp/restart.txt to force Phusion Passenger to automatically restart when zip is extracted
const tmpDir = path.join(stageDir, 'tmp');
if (!fs.existsSync(tmpDir)) {
  fs.mkdirSync(tmpDir, { recursive: true });
}
fs.writeFileSync(path.join(tmpDir, 'restart.txt'), String(Date.now()), 'utf8');
console.log('  + [generated] tmp/restart.txt (forces Passenger to auto-restart on zip extract)');


// Copy directories
const dirs = [
  '.next',
  'prisma-client-prebuilt',
  'app',
  'components',
  'context',
  'lib',
  'public',
  'prisma',
  'data'
];

for (const d of dirs) {
  const src = path.join(__dirname, '..', d);
  const dest = path.join(stageDir, d);
  if (fs.existsSync(src)) {
    console.log(`  + [dir]  ${d}`);
    copyRecursive(src, dest);
  } else {
    console.warn(`  ! [missing dir] ${d}`);
  }
}

// Copy node_modules/.prisma
const prismaSrc = path.join(__dirname, '..', 'node_modules', '.prisma');
const prismaDest = path.join(stageDir, 'node_modules', '.prisma');
if (fs.existsSync(prismaSrc)) {
  console.log(`  + [dir]  node_modules/.prisma (pre-generated Linux engines)`);
  copyRecursive(prismaSrc, prismaDest);
}

// Copy and patch node_modules/@prisma/client
const prismaClientPkgSrc = path.join(__dirname, '..', 'node_modules', '@prisma', 'client');
const prismaClientPkgDest = path.join(stageDir, 'node_modules', '@prisma', 'client');
if (fs.existsSync(prismaClientPkgSrc)) {
  console.log(`  + [dir]  node_modules/@prisma/client`);
  copyRecursive(prismaClientPkgSrc, prismaClientPkgDest);
  if (fs.existsSync(path.join(__dirname, '..', 'prisma-client-prebuilt', 'index.js'))) {
    fs.copyFileSync(
      path.join(__dirname, '..', 'prisma-client-prebuilt', 'index.js'),
      path.join(prismaClientPkgDest, 'index.js')
    );
    fs.copyFileSync(
      path.join(__dirname, '..', 'prisma-client-prebuilt', 'default.js'),
      path.join(prismaClientPkgDest, 'default.js')
    );
    console.log(`  + [patch] node_modules/@prisma/client patched to prevent stub errors`);
  }
}

// Copy node_modules/web-push
const webpushSrc = path.join(__dirname, '..', 'node_modules', 'web-push');
const webpushDest = path.join(stageDir, 'node_modules', 'web-push');
if (fs.existsSync(webpushSrc)) {
  console.log(`  + [dir]  node_modules/web-push`);
  copyRecursive(webpushSrc, webpushDest);
}


// 4. Compress staging dir using Python POSIX ZIP builder (guarantees 0755 directory and execution permissions)
console.log('\nStep 4: Compressing into eminabadi-cpanel-deploy.zip with Linux POSIX permissions...');
try {
  execSync(`python scripts/make_cpanel_zip.py "${stageDir}" "${zipFile}"`, { stdio: 'inherit' });
} catch (pyErr) {
  console.warn('Python packaging failed, falling back to PowerShell:', pyErr.message);
  const psCmd = `powershell -NoProfile -Command "Compress-Archive -Path '${stageDir}\\*' -DestinationPath '${zipFile}' -CompressionLevel Optimal -Force"`;
  execSync(psCmd, { stdio: 'inherit' });
}

// 5. Clean up staging directory
console.log('\nStep 5: Cleaning up staging directory...');
try {
  fs.rmSync(stageDir, { recursive: true, force: true, maxRetries: 3, retryDelay: 500 });
} catch (cleanErr) {
  // Ignored if Windows temporarily holds folder lock
}

const stats = fs.statSync(zipFile);
const sizeMb = (stats.size / (1024 * 1024)).toFixed(2);

console.log(`\n======================================================`);
console.log(`🎉 Deployment package created successfully!`);
console.log(`📦 File: eminabadi-cpanel-deploy.zip`);
console.log(`📊 Size: ${sizeMb} MB`);
console.log(`======================================================\n`);

