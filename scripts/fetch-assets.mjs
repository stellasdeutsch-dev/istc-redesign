// Downloads every image and document the extracted pages use (data/media.json) into public/media/.
// Read-only GET, one at a time; files already present are skipped.
import fs from 'node:fs';
import path from 'node:path';
const media = JSON.parse(fs.readFileSync('data/media.json', 'utf8'));
fs.mkdirSync('public/media', { recursive: true });
const failed = [];
let got = 0, have = 0;
for (const [src, local] of Object.entries(media)) {
  const dst = path.join('public', local);
  if (fs.existsSync(dst) && fs.statSync(dst).size > 0) { have++; continue; }
  try {
    const r = await fetch(src, { headers: { 'User-Agent': 'Mozilla/5.0 (site archive, read-only)' } });
    if (!r.ok) { failed.push({ src, status: r.status }); continue; }
    fs.writeFileSync(dst, Buffer.from(await r.arrayBuffer())); got++;
  } catch (e) { failed.push({ src, error: String(e) }); }
  await new Promise((res) => setTimeout(res, 150));
}
fs.writeFileSync('data/asset-failures.json', JSON.stringify(failed, null, 1));
console.log(`downloaded ${got}, already here ${have}, failed ${failed.length}`);
