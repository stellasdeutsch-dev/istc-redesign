// Full-page screenshots of pages at given widths (muted browser). Usage: node scripts/shoot.mjs <base> <outDir> <widths> <path...>
import { chromium } from 'playwright';
import fs from 'node:fs';
const [base, out, widths, ...paths] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ args: ['--mute-audio'] });
for (const w of widths.split(',').map(Number)) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  for (const p of paths) {
    await page.goto(base + p, { waitUntil: 'load' });
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 800) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 40)); } window.scrollTo(0, 0); });
    await page.waitForTimeout(300);
    const name = (p === '/' ? 'home' : p.replace(/^\/|\/$/g, '').replace(/\//g, '_')) + `-${w}.jpg`;
    await page.screenshot({ path: `${out}/${name}`, fullPage: true, type: 'jpeg', quality: 60 });
  }
  await ctx.close();
}
await browser.close();
console.log('done');
