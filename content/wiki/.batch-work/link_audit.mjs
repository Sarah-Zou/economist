import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.name.endsWith('.md')) out.push(full);
  }
  return out;
}

const sourceFiles = ['concepts', 'categories', 'research'].flatMap((dir) => walk(path.join(root, dir)));
const routes = new Map();
for (const file of sourceFiles) {
  const body = fs.readFileSync(file, 'utf8');
  const match = body.match(/^canonical:\s*["']?https?:\/\/[^/]+([^"'\s]+)["']?\s*$/m);
  if (!match) continue;
  const route = match[1].replace(/\/$/, '');
  if (!routes.has(route)) routes.set(route, []);
  routes.get(route).push(path.relative(root, file).replaceAll('\\', '/'));
}

const slugs = new Map();
for (const route of routes.keys()) {
  const slug = route.split('/').filter(Boolean).at(-1);
  if (!slugs.has(slug)) slugs.set(slug, []);
  slugs.get(slug).push(route);
}

const researchFiles = walk(path.join(root, 'research'));
const unresolved = [];
const stale = [];
let occurrences = 0;

for (const file of researchFiles) {
  const body = fs.readFileSync(file, 'utf8');
  const seen = new Set();
  const routeRegex = /\/(?:wiki|fundraising)\/[A-Za-z0-9][A-Za-z0-9_./-]*/g;
  for (const match of body.matchAll(routeRegex)) {
    const raw = match[0].replace(/[.,;:]+$/, '');
    if (seen.has(`${match.index}:${raw}`)) continue;
    seen.add(`${match.index}:${raw}`);
    occurrences += 1;
    const normalized = raw.split(/[?#]/)[0].replace(/\/$/, '');
    if (!routes.has(normalized)) {
      const slug = normalized.split('/').filter(Boolean).at(-1);
      const candidates = slugs.get(slug) ?? [];
      const line = body.slice(0, match.index).split('\n').length;
      unresolved.push({ file: path.relative(root, file).replaceAll('\\', '/'), line, route: normalized, candidates });
    }
  }

  const lines = body.split('\n');
  lines.forEach((lineText, index) => {
    if (/forward link|after (?:the )?page (?:exists|is published)|after publication|once .*published|scheduled next|queue forward/i.test(lineText)) {
      stale.push({ file: path.relative(root, file).replaceAll('\\', '/'), line: index + 1, text: lineText.trim() });
    }
  });
}

const uniqueUnresolved = [...new Map(unresolved.map((item) => [`${item.file}:${item.line}:${item.route}`, item])).values()];
const targetSummary = [...uniqueUnresolved.reduce((map, item) => {
  if (!map.has(item.route)) map.set(item.route, { route: item.route, occurrences: 0, files: new Set(), candidates: item.candidates });
  const entry = map.get(item.route);
  entry.occurrences += 1;
  entry.files.add(item.file);
  return map;
}, new Map()).values()].map((entry) => ({ ...entry, files: [...entry.files] }));

const result = {
  sourceMarkdownFiles: sourceFiles.length,
  researchFiles: researchFiles.length,
  canonicalRoutes: routes.size,
  internalRouteOccurrences: occurrences,
  unresolvedCount: uniqueUnresolved.length,
  unresolved: uniqueUnresolved,
  staleLanguageCount: stale.length,
  stale,
};

if (process.argv.includes('--summary')) {
  console.log(JSON.stringify({
    sourceMarkdownFiles: result.sourceMarkdownFiles,
    researchFiles: result.researchFiles,
    canonicalRoutes: result.canonicalRoutes,
    internalRouteOccurrences: result.internalRouteOccurrences,
    unresolvedCount: result.unresolvedCount,
    unresolvedTargets: targetSummary,
    staleLanguageCount: result.staleLanguageCount,
  }, null, 2));
} else {
  console.log(JSON.stringify(result, null, 2));
}

if (process.argv.includes('--fail') && uniqueUnresolved.length) process.exit(1);
