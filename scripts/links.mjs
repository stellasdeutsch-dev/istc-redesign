// Every internal link and image in dist must resolve to a file. Usage: node scripts/links.mjs
import fs from 'node:fs';
import path from 'node:path';
const BASE = '/istc-redesign';
const files = []; const walk = (d) => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); fs.statSync(p).isDirectory() ? walk(p) : f.endsWith('.html') && files.push(p); } }; walk('dist');
let checked = 0; const broken = new Map();
for (const f of files) {
  const html = fs.readFileSync(f, 'utf8');
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    let u = m[1]; if (!u.startsWith(BASE + '/') && u !== BASE) continue;
    u = u.slice(BASE.length).split(/[?#]/)[0]; checked++;
    const target = path.join('dist', decodeURIComponent(u));
    const ok = fs.existsSync(target) && (fs.statSync(target).isFile() || fs.existsSync(path.join(target, 'index.html')));
    if (!ok) { if (!broken.has(u)) broken.set(u, []); broken.get(u).push(f.replace('dist', '')); }
  }
}
console.log(`html files ${files.length}, links checked ${checked}, broken targets ${broken.size}`);
for (const [u, from] of [...broken].slice(0, 30)) console.log(' ', u, '<-', from.length, 'pages, e.g.', from[0]);
