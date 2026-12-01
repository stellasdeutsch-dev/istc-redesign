// Turns a page's cleaned section HTML into a visual layout at build time. Words are never changed:
// only structure and classes. Same rules on every page, so a fix here applies site-wide.
//  - section title + lead + kicker (the source's small label goes under the title, never above it)
//  - lists of articles -> card grids; numbered items -> steps on a line; Q/A -> questions that open
//  - chips -> pills; documents -> doc cards with a document icon; country lists -> flags with names
//  - standalone links -> arrow links; headings in capitals -> sentence case
import * as cheerio from 'cheerio';
import { url, unCaps } from './site';
import { iconFor } from './icons';

const sp = (s = '') => s.replace(/\s+/g, ' ').trim();
const DOC = /\.(pdf|docx?|xlsx?|pptx?|zip)$/i;

export function rewriteLinks($: cheerio.CheerioAPI, root: cheerio.Cheerio<any>) {
  root.find('a[href]').each((_, a) => { const h = $(a).attr('href')!; if (h.startsWith('/')) $(a).attr('href', url(h)); });
  root.find('img[src^="/"]').each((_, im) => { $(im).attr('src', url($(im).attr('src')!).replace(/\/$/, '')).attr('loading', 'lazy'); });
}

const icon = (id: string, cls = '') => `<svg class="icon ${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;

export function visualSection(html: string, opts: { index?: number } = {}): { html: string; tint: boolean; title: string | null } {
  const $ = cheerio.load(`<div id="v">${html}</div>`, null, false);
  const root = $('#v');
  let sec = root.children('section').first();
  if (!sec.length) sec = root;

  root.find('h1,h2,h3,h4').each((_, h) => { const t = sp($(h).text()); const u = unCaps(t); if (u !== t) $(h).text(u); });

  // ---- section head ----
  const h2 = sec.children('h2').first().length ? sec.children('h2').first() : sec.find('h2').first();
  let title: string | null = null;
  if (h2.length && !h2.hasClass('sr-only')) {
    title = sp(h2.text());
    const eyebrow = h2.prevAll('p.eyebrow').first().length ? h2.prevAll('p.eyebrow').first() : h2.parent().children('p.eyebrow').first();
    const lead = h2.nextAll('p').not('.eyebrow,.num').first();
    const head = $('<div class="sec-head"><div></div></div>');
    head.children('div').append(`<h2 class="sec-title">${h2.html()}</h2>`);
    if (eyebrow.length) { head.children('div').append(`<p class="kicker">${eyebrow.html()}</p>`); eyebrow.remove(); }
    const leadIsIntro = lead.length && lead.prev().is(h2) && sp(lead.text()).length > 20 && !lead.next().is('p.num');
    if (leadIsIntro) { head.children('div').append(`<p class="sec-lead">${lead.html()}</p>`); lead.remove(); }
    h2.replaceWith(head);
  } else if (h2.hasClass('sr-only')) {
    title = sp(h2.text());
  }
  // a lone eyebrow without a heading becomes a kicker line
  sec.find('p.eyebrow').each((_, p) => { $(p).attr('class', 'kicker'); });

  // ---- Q and A ----
  sec.find('p').filter((_, p) => sp($(p).text()) === 'Q').each((_, p) => {
    const qEl = $(p).next('p'); if (!qEl.length) return;
    const aEl = qEl.next();
    const det = $(`<details><summary><span class="q" aria-hidden="true">Q</span><span>${qEl.html()}</span>${icon('chevron')}</summary><div class="a"></div></details>`);
    if (aEl.length && !aEl.is('p') || (aEl.is('p') && sp(aEl.text()) !== 'Q')) det.find('.a').append(aEl.clone()), aEl.remove();
    $(p).replaceWith(det); qEl.remove();
  });
  const dets = sec.find('details').filter((_, d) => !!$(d).find('.q').length);
  if (dets.length) { dets.first().before('<div class="faq"></div>'); const box = sec.find('.faq').first(); dets.each((_, d) => { box.append(d); }); }

  // ---- steps: h3 + text + "01" number ----
  const nums = sec.find('p.num, span.num');
  if (nums.length >= 2) {
    const items: string[] = [];
    nums.each((_, n) => {
      const container = $(n).closest('article').length ? $(n).closest('article') : null;
      if (container) return; // numbered cards are handled with the cards below
      const h3 = $(n).prevAll('h3').first();
      const texts = h3.nextUntil(n).toArray();
      items.push(`<li class="step"><span class="step-num">${$(n).text()}</span><h3>${h3.html()}</h3>${texts.map(t => $.html(t)).join('')}</li>`);
      $(texts).remove(); h3.remove();
      $(n).replaceWith('<i data-step></i>');
    });
    if (items.length) {
      const sorted = items.sort((a, b) => (a.match(/step-num">(\d+)/)?.[1] || '').localeCompare(b.match(/step-num">(\d+)/)?.[1] || ''));
      sec.find('i[data-step]').first().replaceWith(`<ol class="steps line" style="--n:${Math.min(sorted.length, 4)}">${sorted.join('')}</ol>`);
      sec.find('i[data-step]').remove();
    }
  }

  // ---- cards ----
  const lists = sec.find('ul,ol').filter((_, ul) => { const lis = $(ul).children('li'); return lis.length > 0 && lis.toArray().every(li => $(li).children('article').length === 1); });
  // sibling lists of cards (the source splits columns into several lists) become one grid
  lists.each((_, ul) => {
    const prev = $(ul).prev();
    if (prev.is('ul.cards-merge')) { prev.append($(ul).children()); $(ul).remove(); return; }
    $(ul).addClass('cards-merge');
  });
  sec.find('ul.cards-merge').each((_, ul) => { $(ul).children('li').each((_, li) => { $(li).replaceWith($(li).children('article')); }); $(ul).replaceWith(`<div class="cards-src">${$(ul).html()}</div>`); });
  // loose articles directly in the section
  const groups: cheerio.Cheerio<any>[] = [];
  sec.find('article').each((_, a) => {
    if ($(a).parents('article').length) return;
    const parent = $(a).parent();
    if (parent.is('.cards-src')) return;
    if (!parent.hasClass('cards-src')) {
      const sib = $(a).prev();
      if (sib.is('.cards-src')) { sib.append(a); return; }
      $(a).wrap('<div class="cards-src"></div>');
    }
  });
  sec.find('.cards-src').each((_, box) => {
    const arts = $(box).children('article');
    const n = arts.length;
    const numbered = arts.toArray().some(a => $(a).find('p.num').length);
    const ordered = numbered ? arts.toArray().sort((a, b) => sp($(a).find('p.num').text()).localeCompare(sp($(b).find('p.num').text()))) : arts.toArray();
    const cards = ordered.map((a) => {
      const art = $(a);
      const num = sp(art.find('p.num').first().text()); art.find('p.num').remove();
      const imgs = art.find('img').toArray();
      const svgIcon = imgs.find(im => /\.svg$/i.test($(im).attr('src') || ''));
      const photo = imgs.find(im => !/\.svg$/i.test($(im).attr('src') || '') && !/flag/i.test($(im).attr('src') || ''));
      if (svgIcon) $(svgIcon).remove(); if (photo) $(photo).remove();
      const h = art.find('h2,h3,h4').first();
      const t = sp(h.text());
      const links = art.find('a[href]');
      const single = links.length === 1 && h.find('a').length === 1;
      const headHtml = h.length ? `<h3 class="card-title">${single ? `<a class="stretched" href="${h.find('a').attr('href')}"${h.find('a').attr('target') ? ' target="_blank" rel="noopener"' : ''}>${h.find('a').html()}</a>` : h.html()}</h3>` : '';
      h.remove();
      const role = art.children('p').first();
      const kicker = role.length && sp(role.text()).length < 40 && role.next().length && !role.next().is('p') ? '' : '';
      const ico = svgIcon ? `<span class="ico-tile ico-src"><img src="${$(svgIcon).attr('src')}" alt="" width="28" height="28" loading="lazy"></span>` : (t ? `<span class="ico-tile">${icon(iconFor(t))}</span>` : '');
      const media = photo ? `<div class="card-media"><img src="${$(photo).attr('src')}" alt="${$(photo).attr('alt') || ''}" loading="lazy"></div>` : '';
      const numHtml = num ? `<span class="card-num">${num}</span>` : '';
      return `<article class="card${photo ? ' has-media' : ''}${num ? ' numbered' : ''}">${media}<div class="card-body">${photo ? '' : `<div class="card-top">${ico}${numHtml}</div>`}${headHtml}<div class="card-text">${art.html()}</div>${kicker}</div></article>`;
    });
    const cols = n === 2 || n === 4 ? 'g2' : n >= 3 ? 'g3' : '';
    $(box).replaceWith(`<div class="grid ${cols}${n === 4 && cards.join('').length < 3000 ? ' g4' : ''}">${cards.join('')}</div>`);
  });

  // ---- chips ----
  sec.find('ul').each((_, ul) => {
    const lis = $(ul).children('li');
    if (lis.length && lis.toArray().every(li => $(li).hasClass('chip') || $(li).children('.chip').length === 1)) {
      $(ul).addClass('chips chips-block');
      lis.each((_, li) => { const c = $(li).children('.chip'); if (c.length) $(li).html(c.html() || '').addClass('chip'); $(li).find('p').each((_, p) => { $(p).replaceWith($(p).html() || ''); }); });
    }
  });
  // a row of linked area names inside a card -> pills
  sec.find('.card-text').each((_, ct) => {
    const plinks = $(ct).children('p').filter((_, p) => $(p).children('a').length === 1 && sp($(p).text()) === sp($(p).children('a').text()));
    if (plinks.length >= 2) {
      const chips = plinks.toArray().map(p => { const a = $(p).children('a'); a.addClass('chip'); return $.html(a); });
      const last = plinks.last();
      const explore = /explore|view|see/i.test(sp(last.text())) ? last : null;
      plinks.first().before(`<div class="chips">${chips.filter((_, i) => !explore || i < chips.length - 1).join('')}</div>`);
      plinks.remove();
      if (explore) $(ct).append(`<p><a class="more" href="${explore.children('a').attr('href')}">${explore.children('a').text().replace(/^.*?>/, '')} ${icon('arrow')}</a></p>`);
    }
  });

  // ---- documents ----
  sec.find('a[href]').each((_, a) => {
    const href = $(a).attr('href') || '';
    if (!DOC.test(href) && !/^\/files\//.test(href)) return;
    if ($(a).closest('.prose p').length) return;
    const name = sp($(a).text()) || href.split('/').pop();
    const ext = (href.match(DOC)?.[1] || 'file').toUpperCase();
    $(a).replaceWith(`<a class="doc" href="${href}" target="_blank" rel="noopener"><span class="ico-tile">${icon('doc')}</span><span><span class="doc-name">${name}</span><span class="doc-meta">${ext}</span></span>${icon('download', 'icon-dl')}</a>`);
  });
  sec.find('a.doc').each((_, a) => { const p = $(a).parent(); if (!p.hasClass('docs') && p.children('a.doc').length === p.children().length) p.addClass('docs'); });

  // ---- flags with names (member states, eligible countries) ----
  sec.find('img').each((_, im) => {
    const src = $(im).attr('src') || '';
    const next = $(im).next();
    const nameEl = next.is('p,span') ? next : null;
    if (!nameEl || sp(nameEl.text()).length > 40 || /\.svg$/.test(src) && !/flag/i.test(src)) return;
    if ($(im).closest('.card').length) return;
    $(im).addClass('flag-img');
    $(im).add(nameEl).wrapAll('<span class="flag-item"></span>');
  });
  sec.find('.flag-item').each((_, f) => { const p = $(f).parent(); if (!p.hasClass('flag-row') && p.children('.flag-item').length >= 2) p.addClass('flag-row'); });
  sec.find('.flag-item').each((_, f) => { if (!$(f).parent().hasClass('flag-row') && $(f).prev('.flag-item').length === 0) { const run = $(f).nextUntil(':not(.flag-item)').addBack(); if (run.length >= 2) run.wrapAll('<div class="flag-row"></div>'); } });

  // ---- standalone links -> arrow links ----
  sec.find('a[href]').each((_, a) => {
    if ($(a).is('.doc,.chip,.stretched,.more')) return;
    if ($(a).closest('.card-title').length) return;
    const parent = $(a).parent();
    const alone = (parent.is('section,div,#v') || (parent.is('p') && sp(parent.text()) === sp($(a).text()))) && sp($(a).text()).length < 60 && !$(a).find('img').length;
    if (alone && sp($(a).text())) { $(a).addClass('more').append(icon(/^mailto:/.test($(a).attr('href')!) ? 'mail' : /^https?:/.test($(a).attr('href')!) ? 'external' : 'arrow')); }
  });

  // prose for plain runs of paragraphs
  sec.children('p,ul:not(.chips):not(.grid),ol:not(.steps),h3,h4,blockquote,table').each((_, el) => { $(el).addClass('flow'); });
  rewriteLinks($, root);
  return { html: root.html() || '', tint: (opts.index ?? 0) % 2 === 1, title };
}
