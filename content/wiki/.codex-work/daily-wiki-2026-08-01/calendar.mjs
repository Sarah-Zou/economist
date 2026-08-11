import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { FileBlob, SpreadsheetFile } from "@oai/artifact-tool";

const workDir = "C:/Users/Sarah-PC/Documents/ROOBA/EconNova/Personal_Website_6th/content/wiki/.codex-work/daily-wiki-2026-08-01";
const inputPath = "C:/Users/Sarah-PC/Documents/ROOBA/EconNova/Personal_Website_6th/content/wiki/wiki_topic_editorial_calendar.xlsx";
const outputPath = path.join(workDir, "outputs", "wiki_topic_editorial_calendar.xlsx");
const previewDir = path.join(workDir, "previews");
await fs.mkdir(path.dirname(outputPath), { recursive: true });
await fs.mkdir(previewDir, { recursive: true });

const inputBytes = await fs.readFile(inputPath);
console.log(`INPUT_SHA256 ${crypto.createHash("sha256").update(inputBytes).digest("hex").toUpperCase()}`);

const workbook = await SpreadsheetFile.importXlsx(await FileBlob.load(inputPath));
const before = new Map();
for (const sheet of workbook.worksheets.items) {
  const used = sheet.getUsedRange();
  before.set(sheet.name, {
    values: structuredClone(used.values),
    formulas: structuredClone(used.formulas),
  });
}

const calendar = workbook.worksheets.getItem("Editorial Calendar");
const concept = calendar.getRange("G26").values[0][0];
const scheduledSerial = calendar.getRange("B26").values[0][0];
const targetBefore = calendar.getRange("K26").values[0][0];
if (concept !== "Distribution Channels" || scheduledSerial !== 46237 || targetBefore !== "Not Started") {
  throw new Error(`Unexpected target row: concept=${concept}, dateSerial=${scheduledSerial}, status=${targetBefore}`);
}

const styleBefore = await workbook.inspect({
  kind: "computedStyle",
  sheetId: "Editorial Calendar",
  range: "K26",
  maxChars: 3000,
});

calendar.getRange("K26").values = [["Draft Complete"]];

const targetCheck = await workbook.inspect({
  kind: "table",
  sheetId: "Editorial Calendar",
  range: "A23:L28",
  include: "values,formulas",
  maxChars: 8000,
  tableMaxRows: 6,
  tableMaxCols: 12,
  tableMaxCellChars: 160,
});
console.log("TARGET_CHECK");
console.log(targetCheck.ndjson);

const styleAfter = await workbook.inspect({
  kind: "computedStyle",
  sheetId: "Editorial Calendar",
  range: "K26",
  maxChars: 3000,
});
if (styleBefore.ndjson !== styleAfter.ndjson) {
  throw new Error("K26 computed style changed during the value-only edit");
}

const formulaErrors = await workbook.inspect({
  kind: "match",
  searchTerm: "#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A",
  options: { useRegex: true, maxResults: 300 },
  summary: "final formula error scan",
});
console.log("FORMULA_ERROR_SCAN");
console.log(formulaErrors.ndjson);

for (const sheet of workbook.worksheets.items) {
  const preview = await workbook.render({
    sheetName: sheet.name,
    autoCrop: "all",
    scale: 1,
    format: "png",
  });
  const safeName = sheet.name.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase();
  await fs.writeFile(path.join(previewDir, `${safeName}-after.png`), new Uint8Array(await preview.arrayBuffer()));
  console.log(`RENDERED_AFTER ${sheet.name}`);
}

const output = await SpreadsheetFile.exportXlsx(workbook);
await output.save(outputPath);

const staged = await SpreadsheetFile.importXlsx(await FileBlob.load(outputPath));
const valueDiffs = [];
const formulaDiffs = [];

function columnName(index) {
  let n = index + 1;
  let name = "";
  while (n > 0) {
    const remainder = (n - 1) % 26;
    name = String.fromCharCode(65 + remainder) + name;
    n = Math.floor((n - 1) / 26);
  }
  return name;
}

function equalCell(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}

for (const sheet of staged.worksheets.items) {
  const prior = before.get(sheet.name);
  if (!prior) throw new Error(`Unexpected staged sheet ${sheet.name}`);
  const used = sheet.getUsedRange();
  const values = used.values;
  const formulas = used.formulas;
  const rows = Math.max(prior.values.length, values.length);
  const cols = Math.max(prior.values[0]?.length ?? 0, values[0]?.length ?? 0);
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const address = `${sheet.name}!${columnName(c)}${r + 1}`;
      const oldValue = prior.values[r]?.[c] ?? null;
      const newValue = values[r]?.[c] ?? null;
      const oldFormula = prior.formulas[r]?.[c] ?? null;
      const newFormula = formulas[r]?.[c] ?? null;
      if (!equalCell(oldValue, newValue)) valueDiffs.push({ address, oldValue, newValue });
      if (!equalCell(oldFormula, newFormula)) formulaDiffs.push({ address, oldFormula, newFormula });
    }
  }
}

console.log(`VALUE_DIFFS ${JSON.stringify(valueDiffs)}`);
console.log(`FORMULA_DIFFS ${JSON.stringify(formulaDiffs)}`);
if (valueDiffs.length !== 1 || valueDiffs[0].address !== "Editorial Calendar!K26" || valueDiffs[0].oldValue !== "Not Started" || valueDiffs[0].newValue !== "Draft Complete") {
  throw new Error("Staged workbook contains unexpected value changes");
}
if (formulaDiffs.length !== 0) {
  throw new Error("Staged workbook contains unexpected formula changes");
}

const stagedTarget = await staged.inspect({
  kind: "table",
  sheetId: "Editorial Calendar",
  range: "G26:K26",
  include: "values,formulas",
  maxChars: 3000,
  tableMaxRows: 1,
  tableMaxCols: 5,
});
console.log("STAGED_TARGET");
console.log(stagedTarget.ndjson);

const outputBytes = await fs.readFile(outputPath);
console.log(`OUTPUT_PATH ${outputPath}`);
console.log(`OUTPUT_SHA256 ${crypto.createHash("sha256").update(outputBytes).digest("hex").toUpperCase()}`);
console.log("DONE");
