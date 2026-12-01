// Turns the crawled HTML (data/raw) into clean JSON in src/data. Text is kept word for word.
// - pages.json: every one-off page as hero + sections of cleaned semantic HTML
// - projects.json, news.json, careers.json, sac.json, areas.json: collection records
// - media.json: original image URL -> local file name (downloaded by scripts/fetch-assets.mjs)
import fs from 'node:fs';
import path from 'node:path';
import * as cheerio from 'cheerio';

const ORIGIN = 'http://194.238.43.148:3000';
const RAW = 'data/raw';
const OUT = 'src/data';
fs.mkdirSync(OUT, { recursive: true });
const index = JSON.parse(fs.readFileSync('data/crawl-index.json', 'utf8'));
const fileFor = (p) => path.join(RAW, (p === '/' ? 'index' : p.replace(/^\/|\/$/g, '').replace(/[\/?=&]/g, '__')) + '.html');
const isTest = (s = '') => /test/i.test(s);
const sp = (s = '') => s.replace(/\s+/g, ' ').trim();

// ---------- media ----------
const media = new Map(); // original url -> local path under /media/
const realImage = (src) => {
  if (!src) return null;
  try {
    const u = new URL(src, ORIGIN);
    if (u.pathname === '/_next/image') return new URL(u.searchParams.get('url'), ORIGIN).href;
    return u.href;
  } catch { return null; }
};
const localMedia = (src) => {
  const real = realImage(src);
  if (!real) return null;
  if (media.has(real)) return media.get(real);
  const u = new URL(real);
  let name = decodeURIComponent(u.pathname.split('/').pop()).replace(/[^\w.\-]+/g, '_');
  if (u.origin === ORIGIN) name = 'site_' + u.pathname.replace(/^\//, '').replace(/[\/]+/g, '_');
  const local = '/media/' + name;
  media.set(real, local);
  return local;
};
const imgOf = ($, el) => {
  const im = $(el).is('img') ? $(el) : $(el).find('img').first();
  if (!im.length) return null;
  const src = im.attr('src') || (im.attr('srcset') || '').split(' ')[0];
  const local = localMedia(src);
  return local ? { src: local, alt: im.attr('alt') || '' } : null;
};

// ---------- links ----------
// test records are not on the new site, so links to them are dropped
const skipped = new Set(index.filter((x) => x.status === 'skipped-test').map((x) => x.path));
const mapHref = (href) => {
  if (!href) return null;
  if (href.startsWith('mailto:') || href.startsWith('tel:')) return href;
  try {
    const u = new URL(href, ORIGIN);
    if (u.origin === 'http://194.238.43.148:1337') return localMedia(u.href); // documents in Strapi uploads
    if (u.origin !== ORIGIN) return u.href;
    if (u.pathname.startsWith('/media/download/')) return '/files/' + u.pathname.split('/').pop() + '.pdf';
    const p = u.pathname.replace(/\/$/, '') || '/';
    if (skipped.has(p)) return null;
    return p + u.search;
  } catch { return null; }
};

// ---------- cleaning ----------
const KEEP = new Set(['section', 'article', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'ul', 'ol', 'li', 'dl', 'dt', 'dd', 'a', 'img', 'time',
  'strong', 'em', 'b', 'i', 'br', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'blockquote', 'figure', 'figcaption', 'span', 'details', 'summary', 'sup', 'sub', 'hr']);
const BLOCK = new Set(['section', 'article', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'ul', 'ol', 'li', 'dl', 'dt', 'dd', 'table', 'blockquote', 'figure', 'details', 'div']);

function cleanTree($, root) {
  root.find('script,style,noscript,svg,select,option,input,iframe').remove();
  // buttons: pure controls go, buttons that wrap content (expandable cards, tabs) keep their text
  root.find('button').each((_, b) => { const t = sp($(b).text()); if (!t || /^(clear|apply|search|close|menu|open menu|previous|next|show more|show less|\+\d+)$/i.test(t)) $(b).remove(); else $(b).replaceWith($(b).contents()); });
  // filter forms are rebuilt on the new site; their legends and labels are controls, not content
  root.find('form, fieldset').each((_, el) => { if ($(el).find('h1,h2,h3,p,article').length === 0) $(el).remove(); else $(el).replaceWith($(el).contents()); });
  root.find('label,legend').remove();
  // sr-only helper text such as "(opens in a new tab)" is not content
  root.find('[class*="sr-only"]').each((_, el) => { const t = sp($(el).text()); if (/^\(?opens in a new tab\)?$/i.test(t) || t === '') $(el).remove(); });
  // responsive duplicates: the same block rendered twice for phone and desktop
  root.find('*').each((_, el) => {
    const kids = $(el).children().toArray();
    const seen = new Set();
    for (const k of kids) {
      const t = sp($(k).text());
      if (t.length < 40) continue;
      if (seen.has(t)) $(k).remove(); else seen.add(t);
    }
  });
  const walk = (el) => {
    $(el).contents().toArray().forEach((c) => {
      if (c.type === 'comment') { $(c).remove(); return; }
      if (c.type !== 'tag') return;
      walk(c);
      const tag = c.tagName;
      const cls = $(c).attr('class') || '';
      if (tag === 'img') {
        const local = localMedia($(c).attr('src') || ($(c).attr('srcset') || '').split(' ')[0]);
        if (!local) { $(c).remove(); return; }
        const alt = $(c).attr('alt') || '';
        for (const a of Object.keys(c.attribs)) $(c).removeAttr(a);
        $(c).attr('src', local).attr('alt', alt);
        return;
      }
      if (tag === 'a') {
        const href = mapHref($(c).attr('href'));
        const ext = /^https?:/.test(href || '');
        for (const a of Object.keys(c.attribs)) $(c).removeAttr(a);
        if (!href) { $(c).replaceWith($(c).contents()); return; }
        $(c).attr('href', href);
        if (ext) $(c).attr('rel', 'noopener').attr('target', '_blank');
        return;
      }
      if (tag === 'time') { const dt = $(c).attr('datetime'); for (const a of Object.keys(c.attribs)) $(c).removeAttr(a); if (dt) $(c).attr('datetime', dt); return; }
      if (!KEEP.has(tag)) {
        // a div holding only text becomes a paragraph, other wrappers go away
        const onlyText = $(c).children().toArray().every((k) => !BLOCK.has(k.tagName)) && sp($(c).text());
        // a row of separate words (chips) must stay separate: div > span, span, span with no loose text -> list
        const kidsAll = $(c).children().toArray();
        const looseText = $(c).contents().toArray().some((k) => k.type === 'text' && k.data.trim());
        if (tag === 'div' && kidsAll.length >= 2 && !looseText && kidsAll.every((k) => k.tagName === 'span' && sp($(k).text()).length > 0 && sp($(k).text()).length < 70)) {
          c.tagName = 'ul'; for (const a of Object.keys(c.attribs)) $(c).removeAttr(a); $(c).attr('class', 'chips');
          kidsAll.forEach((k) => { k.tagName = 'li'; for (const a of Object.keys(k.attribs || {})) $(k).removeAttr(a); $(k).attr('class', 'chip'); });
          return;
        }
        if (tag === 'div' && onlyText && $(c).children('img').length === 0) { c.tagName = 'p'; for (const a of Object.keys(c.attribs)) $(c).removeAttr(a); return; }
        $(c).replaceWith($(c).contents());
        return;
      }
      // class hints from the source layout
      const text = sp($(c).text());
      let hint = '';
      if (tag === 'p' && /uppercase/.test(cls) && text.length < 60) hint = 'eyebrow';
      if ((tag === 'p' || tag === 'span') && /^\d{2}$/.test(text)) hint = 'num';
      if (tag === 'span' && /rounded-(full|pill)/.test(cls)) hint = 'chip';
      if (tag === 'li' && /rounded-(full|pill)/.test(cls)) hint = 'chip';
      if (/sr-only/.test(cls) && !/not-sr-only/.test(cls)) hint = 'sr-only';
      for (const a of Object.keys(c.attribs)) if (a !== 'datetime' && a !== 'colspan' && a !== 'rowspan') $(c).removeAttr(a);
      if (hint) $(c).attr('class', hint);
      // a span that stands as its own block (not inside a sentence) reads as a line
      if (tag === 'span' && !hint) {
        const parentTag = c.parent?.tagName;
        const inline = ['p', 'a', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'li', 'dd', 'dt', 'strong', 'em', 'summary', 'time', 'figcaption', 'td', 'th'].includes(parentTag);
        if (!inline) c.tagName = 'p';
      }
    });
  };
  walk(root[0]);
  // drop empty shells
  for (let i = 0; i < 4; i++) root.find('section,article,ul,ol,li,p,span,dl,dd,figure').each((_, el) => { if (!sp($(el).text()) && !$(el).find('img').length) $(el).remove(); });
  return root;
}

// hero: the first section with an h1 or the eyebrow block
function heroOf($, main) {
  const h1 = main.find('h1').first();
  let sec = h1.closest('section');
  if (!sec.length) sec = main.find('section').first();
  const eyebrow = sp(sec.find('p[class*="rounded-pill"], p[class*="inline-flex"]').first().text()) || null;
  const lead = sp(h1.nextAll('p').first().text()) || sp(sec.find('p').not('[class*="rounded-pill"]').last().text()) || null;
  const image = imgOf($, sec.find('img').first());
  return { sec, eyebrow, title: sp(h1.text()), lead: lead && lead !== eyebrow ? lead : null, image };
}

const subnavOf = ($, main) => {
  const out = [];
  // section tabs sit above the page title
  const all = main.find('*').toArray();
  const h1Pos = all.indexOf(main.find('h1').first()[0]);
  const ul = main.find('ul').filter((_, u) => all.indexOf(u) < h1Pos && !$(u).closest('nav ol').length && $(u).find('a').length >= 2).first();
  ul.find('a').each((_, a) => { out.push({ label: sp($(a).text()), href: mapHref($(a).attr('href')) }); });
  // otherwise: a tab bar under the page header (Governance, Documentation, Tenders)
  if (!out.length) main.find('nav ul').filter((_, u) => $(u).find('a').length >= 2).first().find('a').each((_, a) => { const t = sp($(a).text()); if (t) out.push({ label: t, href: mapHref($(a).attr('href')) }); });
  return out.length >= 2 && out.length <= 8 ? out : [];
};
const crumbsOf = ($, main) => {
  const ol = main.find('nav ol').first();
  return ol.find('li').toArray().map((li) => { const a = $(li).find('a'); return { label: sp($(li).text().replace(/^\s*\/\s*/, '')), href: a.length ? mapHref(a.attr('href')) : null }; });
};

function load(p) {
  const f = fileFor(p);
  if (!fs.existsSync(f)) return null;
  const $ = cheerio.load(fs.readFileSync(f, 'utf8'));
  return { $, main: $('main').first(), title: sp($('title').text()), description: $('meta[name="description"]').attr('content') || '' };
}

// ---------- collections ----------
const projects = [], news = [], careers = [], sac = [], areas = [], pages = [];
const pairs = ($, dl) => {
  const out = [];
  dl.find('dt').each((_, dt) => {
    const dd = $(dt).next('dd').length ? $(dt).next('dd') : $(dt).next();
    out.push({ label: sp($(dt).text()).replace(/:$/, ''), value: sp(dd.find('span.min-w-0, span.truncate').length ? '' : dd.text()), el: dd });
  });
  return out;
};

function parseProject(p, L) {
  const { $, main } = L;
  const hero = heroOf($, main);
  const rec = { path: p, slug: p.split('/').pop(), title: hero.title, image: hero.image, sections: [], passport: [], countries: [], fields: [], institutes: [] };
  const dl = main.find('dl').first();
  dl.find('dt').each((_, dt) => {
    const label = sp($(dt).text()).replace(/:$/, '');
    const dd = $(dt).next();
    if (/countries|location/i.test(label)) {
      const names = new Set();
      dd.find('span').each((_, s) => { const t = sp($(s).text()); if (t && !/^\+\d+$/.test(t) && !/more countries/i.test(t) && $(s).children().length === 0) names.add(t); });
      rec.countries = [...names];
      rec.passport.push({ label, value: rec.countries.join(', ') });
    } else rec.passport.push({ label, value: sp(dd.text()) });
  });
  const get = (re) => rec.passport.find((x) => re.test(x.label))?.value || null;
  rec.code = get(/project number/i);
  rec.status = get(/status/i);
  rec.dates = get(/date/i);
  rec.partner = get(/partner/i);
  main.find('h2').each((_, h) => {
    const label = sp($(h).text());
    if (/project passport/i.test(label)) return;
    const box = $(h).parent();
    const body = box.clone(); body.find('h2').first().remove();
    if (/institutes/i.test(label)) {
      box.find('li').each((_, li) => { const s = $(li).find('span'); rec.institutes.push({ name: sp(s.eq(0).text()), role: sp(s.eq(1).text()) }); });
      return;
    }
    if (/scientific fields/i.test(label)) { box.find('li').each((_, li) => rec.fields.push(sp($(li).text()))); return; }
    const cleaned = cleanTree($, body);
    rec.sections.push({ title: label, html: cleaned.html().trim() });
  });
  rec.summary = sp(rec.sections.find((s) => /overview/i.test(s.title))?.html.replace(/<[^>]+>/g, ' ') || '').slice(0, 400);
  return rec;
}

function parseNews(p, L) {
  const { $, main } = L;
  const hero = heroOf($, main);
  const art = main.find('article').first().clone();
  const date = sp(art.find('time').first().text());
  const img = imgOf($, art.find('img').first()) || hero.image;
  art.find('dl').first().remove();
  const html = cleanTree($, art).html().trim();
  return { path: p, slug: p.split('/').pop(), title: hero.title, lead: hero.lead, date, image: img, html };
}

function parseCareer(p, L) {
  const { $, main } = L;
  const art = main.find('article').first().clone();
  const title = sp(art.find('h1').text());
  const facts = [];
  art.find('dl').first().find('dt').each((_, dt) => facts.push({ label: sp($(dt).text()).replace(/:$/, ''), value: sp($(dt).next().text()) }));
  art.find('h1').remove(); art.find('dl').first().remove();
  return { path: p, slug: p.split('/').pop(), title, facts, html: cleanTree($, art).html().trim() };
}

function parseSac(p, L) {
  const { $, main } = L;
  const h1 = main.find('h1').first();
  const box = main.clone();
  box.find('nav').remove();
  const photo = imgOf($, main.find('img').not(main.find('section').first().find('img').first()).first());
  return { path: p, slug: p.split('/').pop(), name: sp(h1.text()), photo, html: cleanTree($, box).html().trim() };
}

// ---------- run ----------
const ok = index.filter((x) => x.status === 200);
const isCollection = (p) => /^\/projects\/(?!thematic-areas|page|area|domain)[^/]+$/.test(p) || /^\/media\/newsroom\/(?!partner)[^/]+$/.test(p) || /^\/calls\/careers\/[^/]+$/.test(p) || /^\/about\/governance\/sac\/[^/]+$/.test(p);
for (const { path: p0 } of ok) {
  const p = p0.split('?')[0];
  if (p0.includes('?')) continue; // filter views are rebuilt as client-side filters
  if (/^\/projects\/(page|area|domain|partner)\//.test(p) || /^\/media\/newsroom\/partner\//.test(p) || /^\/about\/documents-reports\/(year|type)\//.test(p)) continue;
  const L = load(p0); if (!L || !L.main.length) continue;
  if (/^\/projects\//.test(p) && isCollection(p)) { projects.push(parseProject(p, L)); continue; }
  if (/^\/media\/newsroom\//.test(p) && isCollection(p)) { const n = parseNews(p, L); if (!isTest(n.title)) news.push(n); continue; }
  if (/^\/calls\/careers\//.test(p) && isCollection(p)) { careers.push(parseCareer(p, L)); continue; }
  if (/^\/about\/governance\/sac\//.test(p) && isCollection(p)) { sac.push(parseSac(p, L)); continue; }
  const { $, main } = L;
  const hero = heroOf($, main);
  const subnav = subnavOf($, main);
  const crumbs = crumbsOf($, main);
  const body = main.clone();
  body.find('nav').remove();
  // remove the section tabs list only (the first list whose links are exactly the tabs)
  if (subnav.length) {
    const want = subnav.map((x) => x.href).join('|');
    body.find('ul').filter((_, ul) => $(ul).find('a').toArray().map((a) => mapHref($(a).attr('href'))).join('|') === want).first().remove();
  }
  // remove the hero block (it is rendered by the page header)
  const h1 = body.find('h1').first();
  const heroSec = h1.closest('section');
  if (heroSec.length) heroSec.remove(); else { h1.remove(); }
  cleanTree($, body);
  // top-level sections become the page's sections
  const sections = [];
  const tops = body.find('section').filter((_, s) => !$(s).parents('section').length).toArray();
  if (tops.length) {
    // text outside sections (e.g. an intro paragraph) is kept in order
    let buf = '';
    body.contents().toArray();
    const flat = cheerio.load('<div id="r"></div>');
    for (const s of tops) sections.push({ html: $.html(s).trim() });
    const loose = body.clone(); loose.find('section').filter((_, s) => !$(s).parents('section').length).remove();
    const rest = sp(loose.text());
    if (rest) sections.unshift({ html: loose.html().trim(), loose: true });
  } else sections.push({ html: body.html().trim() });
  pages.push({ path: p, title: L.title.replace(/ \| ISTC$/, ''), description: L.description, crumbs, subnav, hero: { eyebrow: hero.eyebrow, title: hero.title, lead: hero.lead, image: hero.image }, sections });
}

// thematic areas: one record per area page, with the domain it belongs to
for (const pg of pages.filter((x) => /^\/projects\/thematic-areas\/[^/]+$/.test(x.path))) areas.push({ slug: pg.path.split('/').pop(), title: pg.hero.title, path: pg.path });

const write = (name, data) => fs.writeFileSync(path.join(OUT, name), JSON.stringify(data, null, 1));
projects.sort((a, b) => (a.code || '').localeCompare(b.code || '', 'en', { numeric: true }));
// duplicate records: a "-2" slug whose page repeats another project word for word (code, title, text, institutes, passport)
const dupes = [];
for (let i = projects.length - 1; i >= 0; i--) {
  const p = projects[i];
  if (!/-2$/.test(p.slug)) continue;
  const same = (a, b) => JSON.stringify([a.sections, a.institutes, a.fields, a.passport]) === JSON.stringify([b.sections, b.institutes, b.fields, b.passport]);
  const twin = projects.find((q) => q !== p && q.slug === p.slug.replace(/-2$/, '') && q.code === p.code && q.title === p.title && same(p, q));
  if (twin) { dupes.push({ removed: p.path, kept: twin.path }); projects.splice(i, 1); }
}
fs.writeFileSync('data/duplicates.json', JSON.stringify(dupes, null, 1));
fs.writeFileSync('src/data/redirects.json', JSON.stringify(dupes.map((d) => ({ from: d.removed, to: d.kept })), null, 1));
write('pages.json', pages);
write('projects.json', projects);
write('news.json', news);
write('careers.json', careers);
write('sac.json', sac);
write('areas.json', areas);
fs.writeFileSync('data/media.json', JSON.stringify(Object.fromEntries(media), null, 1));
console.log(`pages ${pages.length}, projects ${projects.length}, news ${news.length}, careers ${careers.length}, sac ${sac.length}, areas ${areas.length}, media ${media.size}`);
