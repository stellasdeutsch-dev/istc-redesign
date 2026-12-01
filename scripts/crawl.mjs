// Read-only crawl of the public ISTC site: plain GET requests, one at a time, with a pause.
// Nothing is posted, no login, no API calls. Saves raw HTML to data/raw/ and the image list to data/assets.json.
// Test records on the live site (slug or title with "test", duplicate slugs ending in "-2") are skipped.
import fs from 'node:fs';
import path from 'node:path';
import * as cheerio from 'cheerio';

const ORIGIN = 'http://194.238.43.148:3000';
const OUT = path.resolve('data/raw');
fs.mkdirSync(OUT, { recursive: true });
const SKIP = /\.(pdf|jpe?g|png|gif|webp|svg|docx?|xlsx?|pptx?|zip|mp4|mp3|css|js|ico|webmanifest)$/i;
import { isTest, fileFor } from './crawl-lib.mjs';
const seen = new Set();
const queue = ['/'];
const assets = new Set();
const downloads = new Set();
const index = [];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const norm = (href) => {
  try {
    const u = new URL(href, ORIGIN);
    if (u.origin !== ORIGIN) return null;
    if (u.pathname.startsWith('/_next')) return null;
    if (u.pathname.startsWith('/media/download/')) { downloads.add(u.pathname); return null; }
    if (SKIP.test(u.pathname)) { assets.add(u.href); return null; }
    const p = u.pathname.replace(/\/$/, '') || '/';
    return p + (u.search || '');
  } catch { return null; }
};

// next/image wraps the real file: /_next/image?url=<encoded>&w=..
const realImage = (src) => {
  try {
    const u = new URL(src, ORIGIN);
    if (u.pathname === '/_next/image') return u.searchParams.get('url');
    return u.href;
  } catch { return null; }
};

while (queue.length) {
  const p = queue.shift();
  if (seen.has(p)) continue;
  seen.add(p);
  if (isTest(p)) { index.push({ path: p, status: 'skipped-test' }); continue; }
  let status = 0, html = '';
  for (let i = 0; i < 3 && !status; i++) {
    try {
      const r = await fetch(ORIGIN + p, { headers: { 'User-Agent': 'Mozilla/5.0 (site archive, read-only)' } });
      status = r.status; if (r.ok) html = await r.text();
    } catch { await sleep(1500); }
  }
  const $ = cheerio.load(html || '<html></html>');
  const title = $('title').text().trim();
  if (html && isTest(p, $('h1').first().text())) { index.push({ path: p, status: 'skipped-test', title }); continue; }
  index.push({ path: p, status, title });
  if (!html) continue;
  fs.writeFileSync(fileFor(p), html);
  $('a[href]').each((_, a) => { const n = norm($(a).attr('href')); if (n && !seen.has(n)) queue.push(n); });
  $('img').each((_, im) => {
    const src = $(im).attr('src'); const ss = $(im).attr('srcset');
    const r = realImage(src || (ss || '').split(' ')[0]); if (r) assets.add(r);
  });
  $('[style*="url("]').each((_, el) => { const m = /url\(["']?([^"')]+)/.exec($(el).attr('style')); if (m) { const r = realImage(m[1]); if (r) assets.add(r); } });
  console.log(status, p);
  await sleep(400);
}
fs.mkdirSync('data', { recursive: true });
fs.writeFileSync('data/crawl-index.json', JSON.stringify(index, null, 1));
fs.writeFileSync('data/assets.json', JSON.stringify([...assets].sort(), null, 1));
fs.writeFileSync('data/downloads.json', JSON.stringify([...downloads].sort(), null, 1));
console.log('done', index.filter((x) => x.status === 200).length, 'pages,', assets.size, 'images,', downloads.size, 'downloads');
