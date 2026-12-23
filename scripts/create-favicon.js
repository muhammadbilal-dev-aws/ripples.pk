const fs = require('fs');
const path = require('path');

const pngPath = path.join(__dirname, '..', 'public', 'images', 'Logo-02.png');
const icoPath = path.join(__dirname, '..', 'public', 'favicon.ico');
const appIcoPath = path.join(__dirname, '..', 'app', 'favicon.ico');

const pngBuffer = fs.readFileSync(pngPath);

// Create 22-byte ICO header for a PNG image
const icoHeader = Buffer.alloc(22);
// Header
icoHeader.writeUInt16LE(0, 0); // Reserved
icoHeader.writeUInt16LE(1, 2); // Type 1 = Icon
icoHeader.writeUInt16LE(1, 4); // Count = 1 image

// Entry
icoHeader.writeUInt8(0, 6); // Width (0 = 256 or custom)
icoHeader.writeUInt8(0, 7); // Height
icoHeader.writeUInt8(0, 8); // Color palette
icoHeader.writeUInt8(0, 9); // Reserved
icoHeader.writeUInt16LE(1, 10); // Color planes
icoHeader.writeUInt16LE(32, 12); // Bits per pixel
icoHeader.writeUInt32LE(pngBuffer.length, 14); // Image size in bytes
icoHeader.writeUInt32LE(22, 18); // Offset of image data

const icoFile = Buffer.concat([icoHeader, pngBuffer]);
fs.writeFileSync(icoPath, icoFile);
fs.writeFileSync(appIcoPath, icoFile);

console.log(`Generated favicon.ico: ${icoFile.length} bytes at ${icoPath} and ${appIcoPath}`);

