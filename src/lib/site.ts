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

export type NavItem = { label: string; href: string; icon: string; children?: { label: string; href: string; icon: string }[]; photo?: string; blurb?: string };
// blurb: each section's own lead sentence from its page
export const NAV: NavItem[] = [
  { label: 'About', href: '/about/mission-mandate', icon: 'about', photo: '/media/hero_mission_mandate_26400ee4eb.jpg',
    blurb: 'Who we are, what we stand for, and the legal and strategic framework that guides our work.',
    children: [
      { label: 'Mission & Mandate', href: '/about/mission-mandate', icon: 'mission' },
      { label: 'Governance & Member States', href: '/about/governance', icon: 'governance' },
      { label: 'Documents & Reports', href: '/about/documents-reports', icon: 'reports' },
      { label: 'Partners & Collaboration', href: '/about/partners-collaboration', icon: 'handshake' },
      { label: 'Expert & Consultant Database', href: '/about/expert-database', icon: 'experts' },
    ] },
  { label: 'Projects', href: '/projects', icon: 'projects', children: [
      { label: 'Projects', href: '/projects', icon: 'projects' },
      { label: 'Thematic Areas', href: '/projects/thematic-areas', icon: 'areas' },
    ] },
  { label: 'Partnerships', href: '/partnerships', icon: 'handshake' },
  { label: 'Tenders', href: '/tenders', icon: 'tender' },
  { label: 'Calls', href: '/calls', icon: 'grant', children: [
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

export const FOOTER = {
  about: NAV[0].children!,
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
