// Completeness check: every text block of the original page must appear on the new page (after npm run build).
// Usage: node scripts/check.mjs            (FULL=1 lists every missing block)
import fs from 'node:fs';
import path from 'node:path';
import * as cheerio from 'cheerio';

const index = JSON.parse(fs.readFileSync('data/crawl-index.json', 'utf8'));
const redirects = Object.fromEntries(JSON.parse(fs.readFileSync('src/data/redirects.json', 'utf8')).map((r) => [r.from, r.to]));
const MOVED = { '/calls': '/calls/apply-for-grants', '/about/partners-collaboration': '/partnerships', ...redirects };
const fileFor = (p) => path.join('data/raw', (p === '/' ? 'index' : p.replace(/^\/|\/$/g, '').replace(/[\/?=&]/g, '__')) + '.html');
const norm = (s) => s.replace(/­/g, '').replace(/[‘’‚′]/g, "'").replace(/[“”„″]/g, '"').replace(/[–—]/g, '-').replace(/\s+/g, ' ').replace(/\s*([,.;:!?)])/g, '$1').trim().toLowerCase();
// controls and test records on the original that the new site leaves out on purpose
const SKIP_TEXT = /^(home|read more|more|apply|clear|status|type|thematic area|countries|start year|funding|content type|all countries|all years|no active filters|showing all content|select document|all documents|annual report|audited financial report|previous|next|\d+|\d+ partners — use filters to narrow results|projects|news|explore projects|explore all projects|read full biography|follow|subscribe|back to projects|more countries|about istc|test.*|.*test_.*|nov 02, 2026|nov 01, 2026|oct 13, 2026|sep 22, 2026)$/;
const SKIP_PATH = /^\/(projects\/(page|area|domain|partner)\/|media\/newsroom\/partner\/|about\/documents-reports\/(year|type)\/)|^\/projects$|\?/;
const distText = (p) => {
  const f = path.join('dist', p, 'index.html');
  if (!fs.existsSync(f)) return null;
  const $ = cheerio.load(fs.readFileSync(f, 'utf8'));
  $('script,style,svg,header.site-header,footer.site-footer,dialog').remove();
  $('br').replaceWith(' ');
  $('option').each((_, o) => { $(o).append(' '); });
  $('*').each((_, el) => { if (el.type === 'tag') $(el).append(' '); });
  return norm($('body').text());
};
let total = 0, missing = 0, split = 0; const out = [];
for (const { path: p, status } of index) {
  if (status !== 200 || SKIP_PATH.test(p)) continue;
  const f = fileFor(p); if (!fs.existsSync(f)) continue;
  const $ = cheerio.load(fs.readFileSync(f, 'utf8'));
  const main = $('main').first();
  main.find('script,style,svg,select,option,button,nav,label,legend,input').remove();
  main.find('[class*="sr-only"]').remove();
  main.find('br').replaceWith(' ');
  const blocks = new Set();
  main.find('p,li,h1,h2,h3,h4,dt,dd,td,th,summary,span,time,a').each((_, el) => {
    if ($(el).find('p,li,h1,h2,h3,h4,dt,dd,td,span,a').length) return;
    const t = norm($(el).text());
    if (t.length >= 3 && !SKIP_TEXT.test(t)) blocks.add(t);
  });
  const target = MOVED[p] || p;
  const page = distText(target);
  const pageTight = (page || '').replace(/\s/g, '');
  const miss = [];
  for (const b of blocks) {
    total++;
    if (page && page.includes(b)) continue;
    if (page && pageTight.includes(b.replace(/\s/g, ''))) continue; // same words, spacing differs ("aim.The" vs "aim. The")
    // laid out in parts (chips, tiles, sentences in a fold): accept when every part is on the page, in any order
    const parts = b.split(/ · |(?<=[.;:!?])\s+/).map((x) => x.trim()).filter((x) => x.length >= 4);
    if (page && parts.length > 1 && parts.every((x) => page.includes(x))) { split++; continue; }
    miss.push(b); missing++;
  }
  if (miss.length || !page) out.push({ original: p, target, exists: !!page, missing: miss });
}
fs.writeFileSync('data/completeness.json', JSON.stringify(out, null, 1));
console.log(`blocks checked: ${total}, missing: ${missing}, laid out in parts: ${split}, pages with gaps: ${out.length}`);
for (const r of out.slice(0, 40)) { console.log(`- ${r.original}${r.exists ? '' : ' (PAGE MISSING)'}: ${r.missing.length}`); if (process.env.FULL) for (const m of r.missing) console.log('    ·', m.slice(0, 150)); }
