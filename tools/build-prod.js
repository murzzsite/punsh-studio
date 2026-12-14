// Сборка для хостинга клиентки: node tools/build-prod.js
// Репозиторий (github.io) закрыт от индексации. Эта сборка снимает noindex с главной,
// политики и согласия, подставляет боевые robots.txt и sitemap.xml и пакует zip.
const fs = require('fs'), path = require('path'), cp = require('child_process');
const root = path.resolve(__dirname, '..');
const out = path.join(root, 'dist');
const skip = new Set(['.git', '.gitignore', 'tools', 'dist', 'articles', 'blog.config.json', 'release', 'README.md', 'robots.txt']);
fs.rmSync(out, { recursive: true, force: true });
(function copy(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const n of fs.readdirSync(src)) {
    if (src === root && skip.has(n)) continue;
    if (n.startsWith('.')) continue;
    const s = path.join(src, n), d = path.join(dst, n);
    fs.statSync(s).isDirectory() ? copy(s, d) : fs.copyFileSync(s, d);
  }
})(root, out);
for (const f of ['index.html', 'privacy.html', 'consent.html']) {
  const p = path.join(out, f);
  const s = fs.readFileSync(p, 'utf8');
  const r = s.replace('<meta name="robots" content="noindex, nofollow">',
    f === 'index.html' ? '<meta name="robots" content="index, follow, max-image-preview:large">' : '<meta name="robots" content="index, follow">');
  if (r === s) throw new Error('noindex not found in ' + f);
  fs.writeFileSync(p, r);
}
fs.copyFileSync(path.join(__dirname, 'prod', 'robots.txt'), path.join(out, 'robots.txt'));
fs.copyFileSync(path.join(__dirname, 'prod', 'sitemap.xml'), path.join(out, 'sitemap.xml'));
console.log('dist ready:', out);
