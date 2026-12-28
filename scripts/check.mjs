// Fails if a built page has a broken internal link, a duplicate id, an email address or a phone number in it.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FEATURED, GROUPS } from '../src/data.mjs';

const dist = fileURLToPath(new URL('../dist', import.meta.url));
const errors = [];
let links = 0;
for (const f of readdirSync(dist, { recursive: true }).filter((n) => n.endsWith('.html'))) {
  const html = readFileSync(join(dist, f), 'utf8');
  for (const [, raw] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const ref = raw.split('?')[0];
    if (/^(https?:|#)/.test(ref)) continue;
    links++;
    let target = ref.startsWith('/') ? join(dist, ref) : resolve(dirname(join(dist, f)), ref);
    if (ref.endsWith('/')) target = join(target, 'index.html');
    if (!existsSync(target)) errors.push(`${f}: broken link ${ref}`);
  }
  if (!/style\.css\?v=[0-9a-f]{8}"/.test(html)) errors.push(`${f}: style file has no version`);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  if (new Set(ids).size !== ids.length) errors.push(`${f}: duplicate id`);
  if (/\+91|\b\d{10}\b/.test(html)) errors.push(`${f}: phone number`);
  if (/[\w.]+@[\w-]+\.\w+|undefined|\[object/.test(html)) errors.push(`${f}: email address or broken value`);
}
const slugs = GROUPS.flatMap(([, items]) => items.map(([s]) => s));
if (slugs.length !== 21 || new Set(slugs).size !== 21) errors.push(`expected 21 projects, found ${slugs.length}`);
for (const p of FEATURED) if (!slugs.includes(p.slug)) errors.push(`${p.slug} is missing from the project list`);
const gateway = readFileSync(join(dist, 'projects/guarded-llm-gateway/index.html'), 'utf8');
const n = (re) => (gateway.match(re) ?? []).length;
if (n(/<i[ >]/g) !== 736 || n(/<i class=[bd]>/g) !== 20 || n(/<i class=[bg]>/g) !== 3) errors.push('attack dots do not match the results');
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`OK: ${links} internal links, 21 projects, attack dots match`);
