const fs = require('fs');
const path = require('path');

function fixDir(dir, stats = { files: 0, replacements: 0 }) {
  for (const file of fs.readdirSync(dir)) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      fixDir(fullPath, stats);
    } else if (file.endsWith('.js') || file.endsWith('.json')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let changed = false;

      // 1. Universally replace all backslashes in any require("...") call
      const requireRegex = /require\("([^"]*\\+[^"]*)"\)/g;
      if (requireRegex.test(content)) {
        content = content.replace(requireRegex, (_match, reqPath) => {
          stats.replacements++;
          changed = true;
          return `require("${reqPath.replace(/\\+/g, '/')}")`;
        });
      }

      // 2. Also handle double-escaped next/dist paths if any remain
      const doubleSlashRegex = /next\/dist\\\\([a-zA-Z0-9_\-\.\/\\\\]+)/g;
      if (doubleSlashRegex.test(content)) {
        content = content.replace(doubleSlashRegex, (match) => {
          stats.replacements++;
          changed = true;
          return 'next/dist/' + match.slice('next/dist\\\\'.length).split('\\\\').join('/');
        });
      }

      if (changed) {
        fs.writeFileSync(fullPath, content, 'utf8');
        stats.files++;
        console.log(`Normalized: ${path.relative('.', fullPath)}`);
      }
    }
  }
  return stats;
}

const stats = fixDir('.next/server');

// Also normalize .next/required-server-files.json
const reqServerFilesPath = path.join('.next', 'required-server-files.json');
if (fs.existsSync(reqServerFilesPath)) {
  try {
    const data = JSON.parse(fs.readFileSync(reqServerFilesPath, 'utf8'));
    if (Array.isArray(data.files)) {
      data.files = data.files.map(f => f.replace(/\\/g, '/'));
    }
    if (Array.isArray(data.ignore)) {
      data.ignore = data.ignore.map(f => f.replace(/\\/g, '/'));
    }
    // Clean out Windows drive paths so cPanel Linux never crashes on startup
    if (data.appDir && data.appDir.includes(':')) {
      data.appDir = '';
    }
    if (data.config && data.config.experimental && data.config.experimental.outputFileTracingRoot) {
      if (typeof data.config.experimental.outputFileTracingRoot === 'string' && data.config.experimental.outputFileTracingRoot.includes(':')) {
        data.config.experimental.outputFileTracingRoot = '';
      }
    }
    fs.writeFileSync(reqServerFilesPath, JSON.stringify(data), 'utf8');
    console.log('Normalized: .next/required-server-files.json (manifest paths converted to forward slashes & Windows drive cleaned)');
  } catch (err) {
    console.error('Error normalizing required-server-files.json:', err);
  }
}

console.log(`\n🎉 Success! Normalized ${stats.replacements} paths across ${stats.files} files to Linux forward slashes.`);
