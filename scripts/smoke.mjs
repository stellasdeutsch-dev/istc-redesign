// Smoke test of the built site at 390 / 834 / 1440: sideways scroll, console errors, broken images, exactly one h1.
// Usage: node scripts/smoke.mjs <baseUrl>
import { chromium } from 'playwright';
import fs from 'node:fs';
const base = process.argv[2] || 'http://localhost:4330/istc-redesign';
const pages = JSON.parse(fs.readFileSync('src/data/pages.json', 'utf8')).map(p => p.path).filter(p => !/^\/(calls|about\/partners-collaboration)$/.test(p));
const projects = JSON.parse(fs.readFileSync('src/data/projects.json', 'utf8')).filter((_, i) => i % 50 === 0).map(p => p.path);
const news = JSON.parse(fs.readFileSync('src/data/news.json', 'utf8')).map(n => n.path);
const careers = JSON.parse(fs.readFileSync('src/data/careers.json', 'utf8')).map(n => n.path);
const sac = JSON.parse(fs.readFileSync('src/data/sac.json', 'utf8')).map(n => n.path);
const urls = [...new Set([...pages, '/projects/page/2', ...projects, ...news, ...careers, ...sac])].map(u => (u === '/' ? '/' : u + '/'));
const browser = await chromium.launch({ args: ['--mute-audio'] });
const problems = [];
for (const w of (process.env.WIDTHS || '390,834,1440').split(',').map(Number)) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
  const page = await ctx.newPage();
  let errs = [];
  page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  page.on('pageerror', e => errs.push(String(e)));
  for (const u of urls) {
    errs = [];
    const r = await page.goto(base + u, { waitUntil: 'load' }).catch(() => null);
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 900) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 25)); } });
    await page.waitForTimeout(120);
    const res = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, broken: [...document.images].filter(i => i.complete && i.naturalWidth === 0).map(i => i.getAttribute('src')).slice(0, 3), h1: document.querySelectorAll('h1').length, over: [...document.querySelectorAll('main *')].filter(el => { const b = el.getBoundingClientRect(); return b.right > document.documentElement.clientWidth + 1 && b.width > 0 && getComputedStyle(el).position !== 'fixed'; }).slice(0, 2).map(el => el.tagName + '.' + el.className) }));
    const real = errs.filter(e => !/favicon|pagefind|ERR_BLOCKED/.test(e));
    if (!r || r.status() >= 400 || res.sw > res.cw || res.broken.length || real.length || res.h1 !== 1) problems.push({ w, u, status: r && r.status(), hscroll: res.sw > res.cw ? res.sw : 0, over: res.sw > res.cw ? res.over : [], broken: res.broken, errs: real.slice(0, 2), h1: res.h1 });
  }
  await ctx.close();
}
await browser.close();
console.log(`checked ${urls.length} pages x ${(process.env.WIDTHS || '390,834,1440').split(',').length} widths, problems: ${problems.length}`);
for (const p of problems.slice(0, 40)) console.log(JSON.stringify(p));
