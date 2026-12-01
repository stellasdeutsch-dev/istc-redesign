// Compact index for the Projects filters and search (code, title, status, countries, start year, path).
import { projects, startYear } from '../../lib/data';
export const GET = () => new Response(JSON.stringify(projects.map(p => [p.code, p.title, p.status, p.countries, startYear(p), p.slug, p.dates])), { headers: { 'Content-Type': 'application/json' } });
