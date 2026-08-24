import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import path from 'node:path';
import { FileBlob, SpreadsheetFile } from '@oai/artifact-tool';

const root = process.cwd();
const workbookPath = path.join(root, 'wiki_topic_editorial_calendar.xlsx');
const mode = process.argv[2] ?? 'inspect';
const renderDir = path.join(root, '.batch-work', `link-audit-renders-${mode === 'update' ? 'after' : 'before'}`);
const outputDir = path.join(root, '.batch-work', 'outputs', 'internal-link-audit');
const outputPath = path.join(outputDir, 'wiki_topic_editorial_calendar.updated.xlsx');

const normalizeRoute = (value) => {
  if (!value) return null;
  let route = String(value).trim().replace(/^https?:\/\/[^/]+/i, '').split(/[?#]/, 1)[0];
  if (!route.startsWith('/')) return null;
  return route.length > 1 ? route.replace(/\/+$/, '') : route;
};

const excelDate = (serial) => {
  if (typeof serial !== 'number') return null;
  return new Date(Date.UTC(1899, 11, 30) + Math.round(serial) * 86400000).toISOString().slice(0, 10);
};

const walkMarkdown = (dir) => fsSync.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
  const full = path.join(dir, entry.name);
  if (entry.isDirectory()) return walkMarkdown(full);
  return entry.isFile() && entry.name.endsWith('.md') ? [full] : [];
});

const actualBySlug = new Map();
for (const base of ['concepts', 'categories']) {
  const dir = path.join(root, base);
  if (!fsSync.existsSync(dir)) continue;
  for (const file of walkMarkdown(dir)) {
    const text = fsSync.readFileSync(file, 'utf8');
    const route = normalizeRoute(text.match(/^canonical:\s*["']?(https?:\/\/[^\s"']+)["']?\s*$/m)?.[1]);
    if (!route) continue;
    const slug = route.split('/').filter(Boolean).at(-1);
    if (!actualBySlug.has(slug)) actualBySlug.set(slug, []);
    actualBySlug.get(slug).push(route);
  }
}

const researchByDate = new Map();
for (const file of walkMarkdown(path.join(root, 'research'))) {
  const text = fsSync.readFileSync(file, 'utf8');
  const date = text.match(/^\*\*Calendar date:\*\*\s*(\d{4}-\d{2}-\d{2})\s*$/m)?.[1]
    ?? path.basename(file).match(/^(\d{4}-\d{2}-\d{2})_/)?.[1];
  const canonical = normalizeRoute(text.match(/^canonical:\s*["']?(https?:\/\/[^\s"']+)["']?\s*$/m)?.[1]);
  const slug = path.basename(file).replace(/^\d{4}-\d{2}-\d{2}_/, '').replace(/_ChatGPT\.md$/, '');
  const actualMatches = actualBySlug.get(slug) ?? [];
  const desired = canonical ?? (actualMatches.length === 1 ? actualMatches[0] : null);
  if (date) researchByDate.set(date, { desired, file: path.relative(root, file), slug });
}

const workbook = await SpreadsheetFile.importXlsx(await FileBlob.load(workbookPath));
const calendar = workbook.worksheets.getItem('Editorial Calendar');
const rows = calendar.getRange('A4:K200').values;
const beforeValues = calendar.getRange('A1:L82').values;
const beforeFormulas = calendar.getRange('A1:L82').formulas;
const differences = [];
const unresolved = [];

for (let offset = 0; offset < rows.length; offset += 1) {
  const row = rows[offset];
  const date = excelDate(row[1]);
  const concept = row[6] ? String(row[6]).trim() : '';
  if (!date || !concept) continue;
  const current = normalizeRoute(row[9]);
  const research = researchByDate.get(date);
  let desired = research?.desired ?? null;
  if (!desired) {
    const routeSlug = current?.split('/').filter(Boolean).at(-1);
    const actualMatches = routeSlug ? (actualBySlug.get(routeSlug) ?? []) : [];
    if (actualMatches.length === 1) desired = actualMatches[0];
  }
  if (!desired && current) {
    desired = current
      .replace(/^\/wiki\/fundraising(?=\/|$)/, '/fundraising')
      .replace(/^\/wiki\/foundations(?=\/|$)/, '/wiki/pricing/foundations')
      .replace(/^\/wiki\/models-and-metering(?=\/|$)/, '/wiki/pricing/models-and-metering')
      .replace(/^\/wiki\/value-and-customers(?=\/|$)/, '/wiki/pricing/value-and-customers');
  }
  if (!desired) unresolved.push({ row: offset + 4, date, concept, current, research });
  else if (desired !== current) differences.push({ row: offset + 4, date, concept, current, desired, research: research?.file ?? null });
}

if (mode === 'update') {
  if (unresolved.length) throw new Error(`Cannot update with ${unresolved.length} unresolved calendar routes.`);
  for (const item of differences) calendar.getRange(`J${item.row}`).values = [[item.desired]];
  await fs.mkdir(outputDir, { recursive: true });
  const output = await SpreadsheetFile.exportXlsx(workbook);
  await output.save(outputPath);
}

const verifiedWorkbook = mode === 'update'
  ? await SpreadsheetFile.importXlsx(await FileBlob.load(outputPath))
  : workbook;
const verifiedCalendar = verifiedWorkbook.worksheets.getItem('Editorial Calendar');
const afterValues = verifiedCalendar.getRange('A1:L82').values;
const afterFormulas = verifiedCalendar.getRange('A1:L82').formulas;
const allowedValueCells = new Set(differences.map((item) => `J${item.row}`));
const unexpectedValueChanges = [];
const formulaChanges = [];

for (let r = 0; r < beforeValues.length; r += 1) {
  for (let c = 0; c < beforeValues[r].length; c += 1) {
    const cell = `${String.fromCharCode(65 + c)}${r + 1}`;
    if (JSON.stringify(beforeValues[r][c]) !== JSON.stringify(afterValues[r][c]) && !allowedValueCells.has(cell)) {
      unexpectedValueChanges.push({ cell, before: beforeValues[r][c], after: afterValues[r][c] });
    }
    if (JSON.stringify(beforeFormulas[r][c]) !== JSON.stringify(afterFormulas[r][c])) {
      formulaChanges.push({ cell, before: beforeFormulas[r][c], after: afterFormulas[r][c] });
    }
  }
}

if (unexpectedValueChanges.length || formulaChanges.length) {
  throw new Error(`Workbook preservation check failed: ${unexpectedValueChanges.length} unexpected value changes and ${formulaChanges.length} formula changes.`);
}

await fs.mkdir(renderDir, { recursive: true });
for (const sheet of verifiedWorkbook.worksheets.items) {
  const blob = await verifiedWorkbook.render({ sheetName: sheet.name, autoCrop: 'all', scale: 1, format: 'png' });
  await fs.writeFile(
    path.join(renderDir, `${sheet.name.replaceAll(/[^a-zA-Z0-9_-]/g, '_')}.png`),
    new Uint8Array(await blob.arrayBuffer()),
  );
}

const styles = await verifiedWorkbook.inspect({
  kind: 'computedStyle',
  sheetId: 'Editorial Calendar',
  range: 'J4:K82',
  maxChars: 3000,
});
const keyRange = await verifiedWorkbook.inspect({
  kind: 'table',
  range: 'Editorial Calendar!G4:K14',
  include: 'values,formulas',
  tableMaxRows: 11,
  tableMaxCols: 5,
  maxChars: 5000,
});
const formulaErrors = await verifiedWorkbook.inspect({
  kind: 'match',
  searchTerm: '#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A',
  options: { useRegex: true, maxResults: 100 },
  summary: 'final formula error scan',
});

process.stdout.write(`${JSON.stringify({
  mode,
  differences,
  unresolved,
  outputPath: mode === 'update' ? outputPath : null,
  renderDir,
  unexpectedValueChanges,
  formulaChanges,
  keyRange: keyRange.ndjson,
  formulaErrors: formulaErrors.ndjson,
  stylePreview: styles.ndjson,
}, null, 2)}\n`);
