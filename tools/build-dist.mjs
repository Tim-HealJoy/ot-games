// 遊戲站上線前整理：把要公開的檔案複製到 dist/，並把超過 Cloudflare 單檔上限的網頁裡內嵌的圖片拆成獨立檔案。
// GitHub 與 iCloud 正本都不會被改動；只有 dist/（上線用）是拆過的版本。
// 由 wrangler.jsonc 的 build.command 自動執行（本機 wrangler deploy 與 Cloudflare 自動上線都會跑）。
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const LIMIT = 24 * 1024 * 1024; // Cloudflare 免費版單檔上限 25 MiB，留一點餘裕
const SKIP_TOP = new Set(['.git', '.github', '.claude', '.wrangler', 'dist', 'tools', 'node_modules',
  'CNAME', 'README.md', '_待抄回正本.md', 'wrangler.jsonc', '.assetsignore', '.gitignore', 'package.json']);

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST);
const skipInside = (src) => {
  const parts = path.relative(ROOT, src).split(path.sep);
  return !(parts.includes('test') || parts.includes('.DS_Store'));
};
for (const name of fs.readdirSync(ROOT)) {
  if (SKIP_TOP.has(name) || name.startsWith('.')) continue;
  fs.cpSync(path.join(ROOT, name), path.join(DIST, name), { recursive: true, filter: skipInside });
}

const EXT = { jpeg: 'jpg', jpg: 'jpg', png: 'png', webp: 'webp', gif: 'gif', 'svg+xml': 'svg' };
let split = 0;
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { walk(p); continue; }
    if (!e.name.endsWith('.html') || fs.statSync(p).size <= LIMIT) continue;
    let html = fs.readFileSync(p, 'utf8');
    const outDir = path.join(path.dirname(p), 'inline-img');
    fs.mkdirSync(outDir, { recursive: true });
    let n = 0;
    html = html.replace(/data:image\/(jpeg|jpg|png|webp|gif|svg\+xml);base64,([A-Za-z0-9+/=]+)/g, (_, type, b64) => {
      const buf = Buffer.from(b64, 'base64');
      const name = crypto.createHash('sha1').update(buf).digest('hex').slice(0, 16) + '.' + EXT[type];
      fs.writeFileSync(path.join(outDir, name), buf);
      n++;
      return 'inline-img/' + name;
    });
    fs.writeFileSync(p, html);
    const mb = (fs.statSync(p).size / 1048576).toFixed(1);
    console.log(`拆圖：${path.relative(DIST, p)} → ${n} 張圖，主頁剩 ${mb} MB`);
    if (fs.statSync(p).size > LIMIT) { console.error('仍超過上限：' + p); process.exit(1); }
    split++;
  }
};
walk(DIST);
console.log(`dist/ 完成（拆了 ${split} 個大網頁）`);
