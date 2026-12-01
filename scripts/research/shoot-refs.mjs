// Screenshots of reference sites: first screen at 1440x900 and a full-page strip (capped), muted, cookie banners dismissed if possible.
import { chromium } from 'playwright';
const out = process.argv[2];
const SITES2 = [
  ['spacex','https://www.spacex.com/'],['blueorigin','https://www.blueorigin.com/'],['oceanx','https://oceanx.org/'],['oceancleanup','https://theoceancleanup.com/'],['nobel','https://www.nobelprize.org/'],['climateclock','https://climateclock.world/'],['pudding','https://pudding.cool/'],['deepmind','https://deepmind.google/'],['isomorphic','https://www.isomorphiclabs.com/'],['lusion','https://lusion.co/'],['activetheory','https://activetheory.net/'],['igloo','https://www.igloo.inc/'],['apple-env','https://www.apple.com/environment/'],['rivian','https://rivian.com/'],['kurzgesagt','https://kurzgesagt.org/'],['wellcomecoll','https://wellcomecollection.org/'],['planetary','https://www.planetary.org/'],['arcteryx','https://arcteryx.com/'],
];
const SITES1 = [
  ['cern', 'https://home.cern/'], ['iaea', 'https://www.iaea.org/'], ['iter', 'https://www.iter.org/'], ['nti', 'https://www.nti.org/'],
  ['wellcome', 'https://wellcome.org/'], ['erc', 'https://erc.europa.eu/homepage'], ['mpg', 'https://www.mpg.de/en'], ['gates', 'https://www.gatesfoundation.org/'],
  ['owid', 'https://ourworldindata.org/'], ['stripe', 'https://stripe.com/'], ['linear', 'https://linear.app/'], ['esa', 'https://www.esa.int/'],
  ['nasa-science', 'https://science.nasa.gov/'], ['ellenmacarthur', 'https://www.ellenmacarthurfoundation.org/'], ['ethz', 'https://ethz.ch/en.html'], ['opcw', 'https://www.opcw.org/'],
  ['novo', 'https://novonordiskfonden.dk/en/'], ['rockefeller', 'https://www.rockefellerfoundation.org/'], ['undp', 'https://www.undp.org/'], ['ukri', 'https://www.ukri.org/'],
];
const only = process.argv[3] ? process.argv[3].split(',') : null;
const browser = await chromium.launch({ args: ['--mute-audio'] });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36' });
const SITES = process.env.SET === '2' ? SITES2 : SITES1;
for (const [id, url] of SITES) {
  if (only && !only.includes(id)) continue;
  const page = await ctx.newPage();
  try {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForTimeout(3500);
    // decline non-essential cookies where a button says so; otherwise close
    for (const re of [/reject|decline|only necessary|necessary only|refuse/i, /accept only essential/i]) { const b = page.getByRole('button', { name: re }).first(); if (await b.count()) { await b.click({ timeout: 2000 }).catch(() => {}); break; } }
    await page.waitForTimeout(800);
    await page.screenshot({ path: `${out}/${id}-hero.jpg`, type: 'jpeg', quality: 70 });
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < Math.min(h, 7000); y += 700) { await page.evaluate(yy => window.scrollTo(0, yy), y); await page.waitForTimeout(250); }
    await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(500);
    await page.screenshot({ path: `${out}/${id}-full.jpg`, type: 'jpeg', quality: 55, fullPage: true, clip: { x: 0, y: 0, width: 1440, height: Math.min(h, 7000) } });
    console.log('ok', id, h);
  } catch (e) { console.log('fail', id, String(e).slice(0, 120)); }
  await page.close();
}
await browser.close();
