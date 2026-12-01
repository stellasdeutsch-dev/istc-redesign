// Re-fetch pages that an earlier crawl skipped or missed (read-only GET, one at a time). Usage: node scripts/refetch.mjs
import fs from 'node:fs';
import * as cheerio from 'cheerio';
import { isTest, fileFor } from './crawl-lib.mjs';
const ORIGIN = 'http://194.238.43.148:3000';
const index = JSON.parse(fs.readFileSync('data/crawl-index.json', 'utf8'));
for (const e of index) {
  if (e.status !== 'skipped-test' || isTest(e.path)) continue;
  const r = await fetch(ORIGIN + e.path, { headers: { 'User-Agent': 'Mozilla/5.0 (site archive, read-only)' } });
  const html = r.ok ? await r.text() : '';
  const $ = cheerio.load(html || '<html></html>');
  if (html && isTest(e.path, $('h1').first().text())) continue;
  e.status = r.status; e.title = $('title').text().trim();
  if (html) fs.writeFileSync(fileFor(e.path), html);
  console.log(r.status, e.path);
  await new Promise(res => setTimeout(res, 400));
}
fs.writeFileSync('data/crawl-index.json', JSON.stringify(index, null, 1));
