// Data helpers shared by pages. Everything comes from src/data (extracted word for word from the site).
import pagesJson from '../data/pages.json';
import projectsJson from '../data/projects.json';
import newsJson from '../data/news.json';
import careersJson from '../data/careers.json';
import sacJson from '../data/sac.json';
import flagsJson from '../data/flags.json';
import * as cheerio from 'cheerio';
import { BASE } from './site';

export type Page = (typeof pagesJson)[number];
export type Project = (typeof projectsJson)[number];
export const pages = pagesJson as Page[];
export const projects = projectsJson as Project[];
export const news = newsJson;
export const careers = careersJson;
export const sac = sacJson;
export const page = (path: string) => pages.find((p) => p.path === path)!;

/** Flag file for a country name as written on the site ("the European Union" -> eu). */
export function flag(name: string): string | null {
  const n = name.replace(/^the\s+/i, '').trim();
  const code = (flagsJson as Record<string, string>)[n];
  return code ? `${BASE}/flags/${code}.svg` : null;
}
export const media = (p?: string | null) => (p ? BASE + p : '');

/** Start year of a project ("Apr 01, 2026" or "Jan 01, 1998 - Feb 09, 2001"). */
export const startYear = (p: Project) => { const m = (p.dates || '').match(/(\d{4})/); return m ? +m[1] : null; };

export function yearCounts() {
  const c: Record<number, number> = {};
  for (const p of projects) { const y = startYear(p); if (y) c[y] = (c[y] || 0) + 1; }
  return Object.entries(c).map(([y, n]) => ({ y: +y, n })).sort((a, b) => a.y - b.y);
}
export const countryCounts = () => { const c: Record<string, number> = {}; for (const p of projects) for (const k of p.countries) c[k] = (c[k] || 0) + 1; return Object.entries(c).sort((a, b) => b[1] - a[1]); };
export const institutesCount = () => new Set(projects.flatMap((p) => p.institutes.map((i) => i.name))).size;
export const statusCounts = () => { const c: Record<string, number> = {}; for (const p of projects) c[p.status || ''] = (c[p.status || ''] || 0) + 1; return c; };
export const ongoing = () => projects.filter((p) => p.status === 'Ongoing').sort((a, b) => (startYear(b) || 0) - (startYear(a) || 0) || b.code!.localeCompare(a.code!));

/** Load a section's HTML for picking parts out of it. */
export const $of = (html: string) => cheerio.load(`<div id="r">${html}</div>`, null, false);
export const sp = (s = '') => s.replace(/\s+/g, ' ').trim();
/** Text of the first element matching a selector in a page's sections. */
export function pick(p: Page, sel: string): string { for (const s of p.sections) { const $ = $of(s.html); const t = sp($(sel).first().text()); if (t) return t; } return ''; }
/** All h3+following paragraphs inside articles of a section. */
export function articles(html: string) {
  const $ = $of(html);
  return $('article').toArray().map((a) => {
    const el = $(a);
    const title = sp(el.find('h2,h3').first().text());
    const ps = el.find('p').toArray().map((p) => sp($(p).text())).filter(Boolean);
    const num = ps.find((t) => /^\d{2}$/.test(t)) || null;
    const link = el.find('a[href]').first().attr('href') || null;
    const img = el.find('img').first().attr('src') || null;
    return { title, ps: ps.filter((t) => t !== num), num, link, img, html: el.html() || '' };
  });
}
/** Initials for a person without a photo (as the original shows them). */
export const initials = (name: string) => name.split(/\s+/).filter((w) => /^[A-Z]/.test(w) && !/^(Mr|Ms|Dr)\.?$/.test(w)).slice(0, 2).map((w) => w[0]).join('');
/** Embedded source HTML: internal links and images get the site base path (and a trailing slash for pages). */
export const fixHtml = (h: string) => h
  .replace(/src="\/(?!\/)/g, `src="${BASE}/`)
  .replace(/href="\/(?!\/)([^"#?]*)/g, (_m, p) => `href="${BASE}/${p}${p && !/\.[a-z0-9]{2,5}$/i.test(p) && !p.endsWith('/') ? '/' : ''}`);
