// Site-wide helpers: base path, navigation (labels exactly as on the original header and footer).
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
export const ORIGIN = 'http://194.238.43.148:3000';

/** Internal path -> URL with base and trailing slash. External, mailto and anchors pass through. */
export function url(p: string | null | undefined): string {
  if (!p) return '#';
  if (/^(https?:|mailto:|tel:|#)/.test(p)) return p;
  const [path, rest = ''] = p.split(/(?=[?#])/);
  const withSlash = path === '/' || /\.[a-z0-9]{2,5}$/i.test(path) || path.endsWith('/') ? path : path + '/';
  return BASE + withSlash + rest;
}

export type NavLink = { label: string; href: string; icon: string };
export type NavItem = { label: string; href: string; icon: string; children?: NavLink[] };
// Labels and order exactly as on the original header. Each drop-down lists the same pages as that section's tabs.
export const NAV: NavItem[] = [
  { label: 'About', href: '/about/mission-mandate', icon: 'about', children: [
      { label: 'Mission & Mandate', href: '/about/mission-mandate', icon: 'mission' },
      { label: 'Governance & Member States', href: '/about/governance', icon: 'governance' },
      { label: 'Documents & Reports', href: '/about/documents-reports', icon: 'reports' },
      { label: 'Partners & Collaboration', href: '/partnerships', icon: 'handshake' },
      { label: 'Expert & Consultant Database', href: '/about/expert-database', icon: 'experts' },
    ] },
  { label: 'Projects', href: '/projects', icon: 'projects', children: [
      { label: 'Projects', href: '/projects', icon: 'projects' },
      { label: 'Thematic Areas', href: '/projects/thematic-areas', icon: 'areas' },
    ] },
  { label: 'Partnerships', href: '/partnerships', icon: 'handshake' },
  { label: 'Tenders', href: '/tenders', icon: 'tender', children: [
      { label: 'Tenders', href: '/tenders', icon: 'tender' },
      { label: 'Consultants', href: '/tenders/consultants', icon: 'experts' },
    ] },
  { label: 'Calls', href: '/calls/apply-for-grants', icon: 'grant', children: [
      { label: 'Apply for Grants', href: '/calls/apply-for-grants', icon: 'grant' },
      { label: 'Portal', href: '/calls/portal', icon: 'portal' },
      { label: 'Expert & Consultant Database', href: '/calls/expert-database', icon: 'experts' },
      { label: 'Careers', href: '/calls/careers', icon: 'career' },
    ] },
  { label: 'Media', href: '/media/newsroom', icon: 'news', children: [
      { label: 'Newsroom', href: '/media/newsroom', icon: 'news' },
      { label: 'Communication & Visibility', href: '/media/communication-visibility', icon: 'visibility' },
    ] },
];
// Home "Start here": each audience goes straight to its pages (page names from the original menu)
export const ROLES = [
  { role: 'Researchers', icon: 'science', links: [['Apply for Grants', '/calls/apply-for-grants'], ['Portal', '/calls/portal'], ['Projects', '/projects'], ['Thematic Areas', '/projects/thematic-areas']] },
  { role: 'Partners', icon: 'handshake', links: [['Governance & Member States', '/about/governance'], ['Documents & Reports', '/about/documents-reports'], ['Partnerships', '/partnerships']] },
  { role: 'Suppliers and experts', icon: 'tender', links: [['Tenders', '/tenders'], ['Consultants', '/tenders/consultants'], ['Expert & Consultant Database', '/calls/expert-database']] },
  { role: 'Media', icon: 'news', links: [['Newsroom', '/media/newsroom'], ['Communication & Visibility', '/media/communication-visibility']] },
  { role: 'Job seekers', icon: 'career', links: [['Careers', '/calls/careers']] },
];

export const FOOTER = {
  about: NAV[0].children!.slice(0, 4),
  navigation: [
    { label: 'About', href: '/about/mission-mandate' },
    { label: 'Projects', href: '/projects' },
    { label: 'Partnerships', href: '/partnerships' },
    { label: 'Calls', href: '/calls' },
    { label: 'Tenders', href: '/tenders' },
    { label: 'Media', href: '/media/newsroom' },
  ],
  copyright: '© 2026 International Science and Technology Center',
};

/** Sentence case for headings written in capitals on the source (only the case changes, words stay). */
export function unCaps(s: string): string {
  const letters = s.replace(/[^A-Za-z]/g, '');
  if (letters.length < 4 || letters !== letters.toUpperCase()) return s;
  const keep = /^(ISTC|CBRN|WMD|SAC|EU|US|USA|UN|R&D|SMR|NPT|IAEA|GB\d+|[A-Z]{1,3}-\d+)$/;
  return s.toLowerCase().replace(/(^|[.!?:]\s+)([a-z])/g, (_, a, b) => a + b.toUpperCase())
    .split(/(\s+)/).map((w, i) => { const up = s.split(/(\s+)/)[i] || ''; return keep.test(up.replace(/[^\w&-]/g, '')) ? up : w; }).join('');
}
