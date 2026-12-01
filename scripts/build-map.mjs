// Builds the site's dot map (Natural Earth via world-atlas, public domain): a grid of dots over land,
// the whole world centred so Central Asia and the Caucasus sit in the middle.
// Writes src/data/map.json: dots, the 39 project countries with project counts and a position, and the offices.
import fs from 'node:fs';
import { feature } from 'topojson-client';
import { geoEquirectangular, geoCentroid, geoContains } from 'd3-geo';

const topo = JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json', 'utf8'));
const countries = feature(topo, topo.objects.countries).features;
const projects = JSON.parse(fs.readFileSync('src/data/projects.json', 'utf8'));

// project counts per country (from the archive)
const counts = {};
for (const p of projects) for (const c of p.countries) counts[c] = (counts[c] || 0) + 1;
// site names -> Natural Earth names where they differ
const NE = { 'United States': 'United States of America', 'Republic of Korea': 'South Korea', 'Russia': 'Russia', 'Czechia': 'Czechia', 'United Kingdom': 'United Kingdom', 'Kyrgyzstan': 'Kyrgyzstan' };

const W = 1440, H = 372;
// whole world, centred on 65°E so Central Asia and the Caucasus sit in the middle; latitude 78..-15
const proj = geoEquirectangular().scale(W / (2 * Math.PI)).rotate([-65, 0]).translate([W / 2, 0]);
const [, yTop] = proj([65, 78]);
proj.translate([W / 2, -yTop]);

const STEP = 8; // px between dots
const land = countries.filter((f) => f.properties.name !== 'Antarctica');
const dots = [];
for (let y = STEP / 2; y < H; y += STEP) for (let x = STEP / 2; x < W; x += STEP) {
  const ll = proj.invert([x, y]);
  if (!ll) continue;
  const c = land.find((f) => geoContains(f, ll));
  // Alaska and the far Russian east wrap to the other edge: keep the dot as plain land
  const name = c && ((c.properties.name === 'United States of America' && (ll[0] < -140 || x > W * 0.85)) ? 'Alaska' : c.properties.name);
  if (c) dots.push([Math.round(x), Math.round(y), name]);
}
// EU-27: the European Union is a Member State of ISTC
const EU27 = ['Austria', 'Belgium', 'Bulgaria', 'Croatia', 'Cyprus', 'Czechia', 'Denmark', 'Estonia', 'Finland', 'France', 'Germany', 'Greece', 'Hungary', 'Ireland', 'Italy', 'Latvia', 'Lithuania', 'Luxembourg', 'Malta', 'Netherlands', 'Poland', 'Portugal', 'Romania', 'Slovakia', 'Slovenia', 'Spain', 'Sweden'];
const memberStates = ['Armenia', 'Georgia', 'Japan', 'Kazakhstan', 'Kyrgyzstan', 'Norway', 'Republic of Korea', 'Tajikistan', 'United States'];
const eu = ['Austria', 'Belgium', 'Bulgaria', 'Czechia', 'Denmark', 'Finland', 'France', 'Germany', 'Greece', 'Hungary', 'Ireland', 'Italy', 'Lithuania', 'Luxembourg', 'Netherlands', 'Poland', 'Portugal', 'Romania', 'Slovakia', 'Spain', 'Sweden'];
const pts = Object.entries(counts).map(([name, n]) => {
  const f = countries.find((c) => c.properties.name === (NE[name] || name));
  const [x, y] = f ? proj(geoCentroid(f)) : [null, null];
  return { name, n, x: x && Math.round(x), y: y && Math.round(y), member: memberStates.includes(name), eu: eu.includes(name) };
}).sort((a, b) => b.n - a.n);
// corrections where the centroid sits badly for a label (USA mainland, Norway, France mainland)
const fix = { 'United States': [-98, 39], Norway: [9, 61], France: [2.4, 46.6], Russia: [60, 57] };
for (const p of pts) if (fix[p.name]) { const [x, y] = proj(fix[p.name]); p.x = Math.round(x); p.y = Math.round(y); }
// offices from "Organisation structure" on the Member States page
const offices = [['ISTC Headquarters', 'Astana, Kazakhstan', 71.45, 51.17, true], ['Branch Office Dushanbe', 'Dushanbe', 68.78, 38.56], ['Branch Office Bishkek', 'Bishkek', 74.59, 42.87], ['Branch Office Yerevan', 'Yerevan', 44.51, 40.18], ['Branch Office Tbilisi', 'Tbilisi', 44.79, 41.72]]
  .map(([name, city, lon, lat, hq]) => { const [x, y] = proj([lon, lat]); return { name, city, x: Math.round(x), y: Math.round(y), hq: !!hq }; });
const missing = pts.filter((p) => p.x == null).map((p) => p.name);
// zoomed region: the Caucasus and Central Asia (lon 36..82, lat 56..34) for the offices diagram
const RW = 920, RH = 520, RSTEP = 10;
const rp = geoEquirectangular().scale(RW / ((46 / 360) * 2 * Math.PI)).rotate([-59, 0]).translate([RW / 2, 0]);
const [, ry] = rp([59, 56]); rp.translate([RW / 2, -ry]);
const region = [];
for (let y = RSTEP / 2; y < RH; y += RSTEP) for (let x = RSTEP / 2; x < RW; x += RSTEP) {
  const ll = rp.invert([x, y]); const c = ll && land.find((f) => geoContains(f, ll));
  if (c) region.push([Math.round(x), Math.round(y), c.properties.name]);
}
const regionOffices = offices.map((o, i) => { const src = [[71.45, 51.17], [68.78, 38.56], [74.59, 42.87], [44.51, 40.18], [44.79, 41.72]][i]; const [x, y] = rp(src); return { ...o, x: Math.round(x), y: Math.round(y) }; });
fs.writeFileSync('src/data/map.json', JSON.stringify({ w: W, h: H, step: STEP, eu27: EU27, dots: dots.map(([x, y, c]) => [x, y, c]), countries: pts, offices, region: { w: RW, h: RH, step: RSTEP, dots: region, offices: regionOffices } }));
console.log(`dots ${dots.length}, countries ${pts.length}, missing ${missing.join(', ') || 'none'}`);
