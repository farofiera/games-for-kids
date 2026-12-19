import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dist = path.join(root, 'dist');
const entries = ['index.html', 'css', 'js', 'assets'];

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

for (const item of entries) {
  const src = path.join(root, item);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing static asset entry: ${item}`);
  }
  fs.cpSync(src, path.join(dist, item), { recursive: true });
}

console.log(`Built clean Cloudflare Pages output in dist/ (${entries.join(', ')})`);
