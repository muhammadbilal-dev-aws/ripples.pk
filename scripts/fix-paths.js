const fs = require('fs');
const path = require('path');

function getAllFiles(dirPath, arrayOfFiles) {
  const files = fs.readdirSync(dirPath);
  arrayOfFiles = arrayOfFiles || [];

  files.forEach(function(file) {
    const fullPath = path.join(dirPath, file);
    if (fs.statSync(fullPath).isDirectory()) {
      arrayOfFiles = getAllFiles(fullPath, arrayOfFiles);
    } else {
      if (file.endsWith('.js') || file.endsWith('.json')) {
        arrayOfFiles.push(fullPath);
      }
    }
  });

  return arrayOfFiles;
}

const serverDir = path.join(__dirname, '..', '.next', 'server');
if (!fs.existsSync(serverDir)) {
  console.log("No .next/server found");
  process.exit(1);
}

const files = getAllFiles(serverDir);
console.log(`Checking ${files.length} server files in .next/server...`);

let fixedCount = 0;
let occurrences = 0;

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  // Match next/dist\... or next\\dist\... with backslashes
  // In JavaScript string literals in bundles:
  // "next/dist\\client\\components\\static-generation-async-storage.external.js"
  // or "next/dist\client..."
  
  const regex = /next[\\\/]dist(\\[a-zA-Z0-9_\-\.]+)+/g;
  if (regex.test(content)) {
    const newContent = content.replace(regex, (match) => {
      occurrences++;
      return match.replace(/\\/g, '/');
    });
    fs.writeFileSync(file, newContent, 'utf8');
    fixedCount++;
    console.log(`Fixed backslashes in: ${path.relative(serverDir, file)}`);
  }
}

console.log(`Done! Fixed ${occurrences} occurrences across ${fixedCount} files.`);

