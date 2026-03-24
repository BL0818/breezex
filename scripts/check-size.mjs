import fs from 'node:fs';
import path from 'node:path';

const target = process.argv[2];

if (!target) {
  console.error('Usage: node scripts/check-size.mjs <web|ui|utils|types|playground>');
  process.exit(1);
}

const thresholds = {
  web: 450 * 1024,
  ui: 300 * 1024,
  utils: 80 * 1024,
  types: 20 * 1024,
  playground: 600 * 1024,
};

const distMap = {
  web: path.resolve(process.cwd(), 'dist'),
  playground: path.resolve(process.cwd(), 'storybook-static'),
  ui: path.resolve(process.cwd(), 'dist'),
  utils: path.resolve(process.cwd(), 'dist'),
  types: path.resolve(process.cwd(), 'dist'),
};

const maxBytes = thresholds[target];
const distDir = distMap[target];

if (!maxBytes || !distDir) {
  console.error(`Unknown target: ${target}`);
  process.exit(1);
}

if (!fs.existsSync(distDir)) {
  console.error(`Missing build output: ${distDir}`);
  process.exit(1);
}

function collectJsFiles(dir) {
  const results = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectJsFiles(fullPath));
      continue;
    }
    if (/\.(js|mjs|cjs)$/i.test(entry.name)) {
      results.push(fullPath);
    }
  }
  return results;
}

const jsFiles = collectJsFiles(distDir);
if (jsFiles.length === 0) {
  console.error(`No JavaScript build artifacts found in ${distDir}`);
  process.exit(1);
}

const totalBytes = jsFiles.reduce((sum, filePath) => sum + fs.statSync(filePath).size, 0);
console.log(`[size] ${target}: ${totalBytes} bytes (limit: ${maxBytes} bytes)`);

if (totalBytes > maxBytes) {
  console.error(`[size] ${target} exceeds size budget by ${totalBytes - maxBytes} bytes`);
  process.exit(1);
}

console.log(`[size] ${target} is within budget.`);
