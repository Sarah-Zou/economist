import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.cwd());
const research = path.join(root, 'research');
const names = [
  '2026-08-29_product-led-growth_ChatGPT.md',
  '2026-08-30_sales-led-vs-product-led_ChatGPT.md',
  '2026-08-31_land-and-expand_ChatGPT.md',
  '2026-09-01_customer-success_ChatGPT.md',
  '2026-09-02_crossing-the-chasm_ChatGPT.md',
  '2026-09-03_flywheel-effects_ChatGPT.md',
  '2026-09-04_price-elasticity_ChatGPT.md',
  '2026-09-05_marginal-cost-marginal-revenue_ChatGPT.md',
  '2026-09-06_fixed-vs-variable-costs_ChatGPT.md',
  '2026-09-07_saas_ChatGPT.md',
];

const required = [
  '# Editorial handoff',
  '**Scheduled concept:**',
  '**Proposed page title:**',
  '**Primary keyword:**',
  '**Search intent:**',
  '**Suggested meta title:**',
  '**Suggested meta description:**',
  '# Complete wiki draft',
  '## Snapshot',
  '## Clear definition',
  '## Why this matters to founders',
  '## The key framework',
  '## Worked example',
  '## How founders, operators, and investors use it',
  '## Common mistakes and misinterpretations',
  '## When this breaks',
  '## Related concepts',
  '## Sources',
  '# Recommended internal links',
  '# Short source list',
];

function markdownFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? markdownFiles(full) : (entry.isFile() && entry.name.endsWith('.md') ? [full] : []);
  });
}

const knownInternalPaths = new Set();
for (const source of [...markdownFiles(path.join(root, 'categories')), ...markdownFiles(path.join(root, 'concepts')), ...markdownFiles(research)]) {
  const body = fs.readFileSync(source, 'utf8');
  const match = body.match(/^canonical:\s*["']https:\/\/sarahzou\.com(\/wiki\/[^"']+)["']/m);
  if (match) knownInternalPaths.add(match[1]);
}

const results = [];
const errors = [];
for (const name of names) {
  const file = path.join(research, name);
  if (!fs.existsSync(file)) {
    errors.push(`${name}: missing`);
    continue;
  }
  const text = fs.readFileSync(file, 'utf8');
  for (const needle of required) {
    if (!text.includes(needle)) errors.push(`${name}: missing ${needle}`);
  }
  if (/â€|Ã|�/.test(text)) errors.push(`${name}: possible encoding artifact`);
  const words = text.match(/[\p{L}\p{N}][\p{L}\p{N}’'&./-]*/gu) ?? [];
  const external = [...text.matchAll(/\]\((https:\/\/[^)]+)\)/g)].map((m) => m[1]);
  const internal = [...text.matchAll(/\]\((\/wiki\/[^)]+)\)/g)].map((m) => m[1]);
  for (const url of external) {
    try { new URL(url); } catch { errors.push(`${name}: invalid external URL ${url}`); }
  }
  if (external.length < 4) errors.push(`${name}: fewer than four primary-source links`);
  if (internal.length < 5) errors.push(`${name}: fewer than five internal links`);
  for (const url of internal) {
    if (!knownInternalPaths.has(url)) errors.push(`${name}: unknown internal URL ${url}`);
  }
  if (words.length < 1200) errors.push(`${name}: only ${words.length} words`);
  results.push({ name, words: words.length, externalLinks: external.length, internalLinks: internal.length });
}

const totalWords = results.reduce((sum, item) => sum + item.words, 0);
process.stdout.write(JSON.stringify({ files: results.length, totalWords, results, errors }, null, 2));
if (errors.length) process.exitCode = 1;
