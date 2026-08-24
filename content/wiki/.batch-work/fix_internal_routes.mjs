import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const researchDir = path.join(root, 'research');
const replacements = [
  ['/wiki/economics-and-metrics/net-revenue-retention', '/wiki/unit-economics/net-revenue-retention'],
  ['/wiki/economics-and-metrics/recurring-revenue-arr', '/wiki/unit-economics/arr-mrr'],
  ['/wiki/economics-and-metrics/churn', '/wiki/unit-economics/churn-rate'],
  ['/wiki/economics-for-founders/marketplace-liquidity', '/wiki/business-models/marketplace-model'],
  ['/wiki/finance/runway', '/wiki/unit-economics/burn-rate-runway'],
  ['/wiki/fundraising', '/fundraising'],
  ['/wiki/foundations/', '/wiki/pricing/foundations/'],
  ['/wiki/models-and-metering/', '/wiki/pricing/models-and-metering/'],
  ['/wiki/value-and-customers/', '/wiki/pricing/value-and-customers/'],
];

const changed = [];
for (const name of fs.readdirSync(researchDir).filter((file) => file.endsWith('.md'))) {
  const full = path.join(researchDir, name);
  const original = fs.readFileSync(full, 'utf8');
  let body = original;
  let replacementsMade = 0;
  for (const [from, to] of replacements) {
    const pieces = body.split(from);
    if (pieces.length > 1) {
      replacementsMade += pieces.length - 1;
      body = pieces.join(to);
    }
  }
  if (body !== original) {
    fs.writeFileSync(full, body, 'utf8');
    changed.push({ file: `research/${name}`, replacements: replacementsMade });
  }
}

console.log(JSON.stringify({ changedFiles: changed.length, replacements: changed.reduce((sum, item) => sum + item.replacements, 0), changed }, null, 2));
