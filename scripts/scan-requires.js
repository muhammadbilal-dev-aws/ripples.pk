const fs = require('fs');
const path = require('path');

function searchDir(dir, results = []) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) {
      searchDir(p, results);
    } else if (p.endsWith('.js')) {
      const c = fs.readFileSync(p, 'utf8');
      // Match require("...\\...")
      const matches = c.match(/require\("([^"]*\\+[^"]*)"\)/g);
      if (matches) {
        results.push({ path: p, count: matches.length, samples: matches.slice(0, 5) });
      }
    }
  }
  return results;
}

const found = searchDir('.next/server');
console.log('Total files with backslash in require:', found.length);
found.forEach(item => {
  console.log(item.path, ':', item.count, 'matches');
  console.log('   Sample:', item.samples);
});

