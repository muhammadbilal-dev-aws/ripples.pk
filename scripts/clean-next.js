const fs = require('fs');
const path = require('path');

const nextDir = path.join(__dirname, '..', '.next');
if (fs.existsSync(nextDir)) {
  try {
    fs.rmSync(nextDir, { recursive: true, force: true });
    console.log('[Clean] Removed existing .next build cache.');
  } catch (err) {
    console.warn('[Clean] Non-fatal cache remove warning:', err.message);
  }
}

