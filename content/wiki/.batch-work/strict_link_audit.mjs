import fs from 'node:fs';
import path from 'node:path';
import { FileBlob, SpreadsheetFile } from '@oai/artifact-tool';

const root = process.cwd();
const researchDir = path.join(root, 'research');
const workbookPath = path.join(root, 'wiki_topic_editorial_calendar.xlsx');

const normalizeRoute = (value) => {
  if (!value) return null;
  let route = String(value).trim();
  route = route.replace(/^https?:\/\/[^/]+/i, '');
  route = route.split(/[?#]/, 1)[0];
  if (!route.startsWith('/')) return null;
  if (route.length > 1) route = route.replace(/\/+$/, '');
  return route;
};

const excelDate = (serial) => {
  if (typeof serial === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(serial.trim())) return serial.trim();
  if (typeof serial !== 'number') return null;
  return new Date(Date.UTC(1899, 11, 30) + Math.round(serial) * 86400000)
    .toISOString().slice(0, 10);
};

const walkMarkdown = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
  const full = path.join(dir, entry.name);
  if (entry.isDirectory()) return walkMarkdown(full);
  return entry.isFile() && entry.name.endsWith('.md') ? [full] : [];
});

const contentFiles = [path.join(root, 'concepts'), path.join(root, 'categories')]
  .filter(fs.existsSync)
  .flatMap(walkMarkdown);

const actualRoutes = new Map();
for (const file of contentFiles) {
  const text = fs.readFileSync(file, 'utf8');
  const match = text.match(/^canonical:\s*["']?(https?:\/\/[^\s"']+)["']?\s*$/m);
  const route = normalizeRoute(match?.[1]);
  if (route) {
    if (!actualRoutes.has(route)) actualRoutes.set(route, []);
    actualRoutes.get(route).push(path.relative(root, file));
  }
}

const workbook = await SpreadsheetFile.importXlsx(await FileBlob.load(workbookPath));
const calendarSheet = workbook.worksheets.getItem('Editorial Calendar');
const rows = calendarSheet.getRange('A4:K200').values;
const calendarByDate = new Map();
for (const row of rows) {
  const date = excelDate(row[1]);
  const concept = row[6] ? String(row[6]).trim() : '';
  const route = normalizeRoute(row[9]);
  if (!date || !concept) continue;
  calendarByDate.set(date, { concept, route, status: String(row[10] ?? '').trim() });
}

const researchFiles = walkMarkdown(researchDir);
const researchRoutes = new Map();
const metadataMismatches = [];
const missingCalendarRows = [];
const calendarStatuses = new Map();

for (const file of researchFiles) {
  const text = fs.readFileSync(file, 'utf8');
  const rel = path.relative(root, file);
  const date = text.match(/^\*\*Calendar date:\*\*\s*(\d{4}-\d{2}-\d{2})\s*$/m)?.[1]
    ?? path.basename(file).match(/^(\d{4}-\d{2}-\d{2})_/)?.[1];
  const concept = text.match(/^\*\*Scheduled concept:\*\*\s*(.+?)\s*$/m)?.[1]?.trim();
  const recommended = normalizeRoute(text.match(/^\*\*Recommended URL:\*\*\s*`?([^`\s]+)`?\s*$/m)?.[1]);
  const canonical = normalizeRoute(text.match(/^canonical:\s*["']?(https?:\/\/[^\s"']+)["']?\s*$/m)?.[1]);
  const calendar = date ? calendarByDate.get(date) : null;

  if (!calendar) {
    missingCalendarRows.push({ file: rel, date: date ?? null });
  } else {
    calendarStatuses.set(calendar.status, (calendarStatuses.get(calendar.status) ?? 0) + 1);
    if (concept && concept !== calendar.concept) {
      metadataMismatches.push({ file: rel, field: 'concept', draft: concept, calendar: calendar.concept });
    }
    if (recommended !== calendar.route) {
      metadataMismatches.push({ file: rel, field: 'recommended_url', draft: recommended, calendar: calendar.route });
    }
  }

  if (!canonical) {
    metadataMismatches.push({ file: rel, field: 'canonical', draft: null, calendar: calendar?.route ?? null });
  } else {
    if (!researchRoutes.has(canonical)) researchRoutes.set(canonical, []);
    researchRoutes.get(canonical).push(rel);
  }

  if (recommended && canonical && recommended !== canonical) {
    const sameSlug = recommended.split('/').filter(Boolean).at(-1) === canonical.split('/').filter(Boolean).at(-1);
    metadataMismatches.push({
      file: rel,
      field: 'recommended_vs_canonical',
      draft: recommended,
      canonical,
      sameSlug,
    });
  }
}

const knownRoutes = new Set([...actualRoutes.keys(), ...researchRoutes.keys()]);
for (const item of calendarByDate.values()) if (item.route) knownRoutes.add(item.route);

const markdownHrefIssues = [];
const seenHrefIssues = new Set();
for (const file of researchFiles) {
  const text = fs.readFileSync(file, 'utf8');
  const rel = path.relative(root, file);
  const regex = /\[[^\]]*\]\((\/[^)\s#?]+)(?:[?#][^)]*)?\)/g;
  for (const match of text.matchAll(regex)) {
    const route = normalizeRoute(match[1]);
    if (!route || knownRoutes.has(route)) continue;
    const key = `${rel}\0${route}`;
    if (!seenHrefIssues.has(key)) {
      seenHrefIssues.add(key);
      markdownHrefIssues.push({ file: rel, route });
    }
  }
}

const duplicateActualRoutes = [...actualRoutes.entries()]
  .filter(([, files]) => files.length > 1)
  .map(([route, files]) => ({ route, files }));
const duplicateResearchCanonicals = [...researchRoutes.entries()]
  .filter(([, files]) => files.length > 1)
  .map(([route, files]) => ({ route, files }));

const existingSlugMap = new Map();
for (const [route, files] of actualRoutes) {
  const slug = route.split('/').filter(Boolean).at(-1);
  if (!existingSlugMap.has(slug)) existingSlugMap.set(slug, []);
  existingSlugMap.get(slug).push({ route, files });
}
const canonicalConflicts = [];
for (const [route, files] of researchRoutes) {
  const slug = route.split('/').filter(Boolean).at(-1);
  const alternatives = (existingSlugMap.get(slug) ?? []).filter((entry) => entry.route !== route);
  if (alternatives.length) canonicalConflicts.push({ route, files, alternatives });
}

const result = {
  researchFileCount: researchFiles.length,
  calendarRowCount: calendarByDate.size,
  actualCanonicalCount: actualRoutes.size,
  researchCanonicalCount: researchRoutes.size,
  knownRouteCount: knownRoutes.size,
  calendarStatuses: Object.fromEntries([...calendarStatuses.entries()].sort()),
  metadataMismatches,
  missingCalendarRows,
  markdownHrefIssues,
  duplicateActualRoutes,
  duplicateResearchCanonicals,
  canonicalConflicts,
};

process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
if (
  missingCalendarRows.length
  || markdownHrefIssues.length
  || duplicateResearchCanonicals.length
  || canonicalConflicts.length
) process.exitCode = 1;
