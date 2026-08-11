import fs from "node:fs/promises";
import { FileBlob, SpreadsheetFile } from "@oai/artifact-tool";

const workbookPath = "C:/Users/Sarah-PC/Documents/ROOBA/EconNova/Personal_Website_6th/content/wiki/wiki_topic_editorial_calendar.xlsx";
const draftPath = "C:/Users/Sarah-PC/Documents/ROOBA/EconNova/Personal_Website_6th/content/wiki/research/2026-08-05_competitive-advantage-moats_ChatGPT.md";
const outputDir = "C:/Users/Sarah-PC/Documents/ROOBA/EconNova/Personal_Website_6th/content/wiki/.codex-work/daily-wiki-2026-08-05/outputs";
const previewDir = "C:/Users/Sarah-PC/Documents/ROOBA/EconNova/Personal_Website_6th/content/wiki/.codex-work/daily-wiki-2026-08-05/previews-after";
const stagedPath = `${outputDir}/wiki_topic_editorial_calendar.xlsx`;

await fs.access(draftPath);
await fs.mkdir(outputDir, { recursive: true });
await fs.mkdir(previewDir, { recursive: true });

const original = await SpreadsheetFile.importXlsx(await FileBlob.load(workbookPath));
const editorial = original.worksheets.getItem("Editorial Calendar");
const dashboard = original.worksheets.getItem("Dashboard");

const row = editorial.getRange("A28:L28").values[0];
if (!row) throw new Error("Editorial Calendar row 28 is missing.");
const [priority, dateSerial, day, week, phase, category, concept, pageType, slug, url, status] = row;
if (
  priority !== 25 ||
  dateSerial !== 46239 ||
  day !== "Wed" ||
  week !== "Week 4" ||
  phase !== "P2" ||
  category !== "Strategy" ||
  concept !== "Competitive Advantage & Moats" ||
  pageType !== "Defined Concept" ||
  slug !== "moats" ||
  url !== "/wiki/strategy/moats" ||
  status !== "Not Started"
) {
  throw new Error(`Selection guard failed for row 28: ${JSON.stringify(row)}`);
}

const before = {
  editorialValues: editorial.getRange("A1:L82").values,
  editorialFormulas: editorial.getRange("A1:L82").formulas,
  dashboardValues: dashboard.getRange("A1:E19").values,
  dashboardFormulas: dashboard.getRange("A1:E19").formulas,
};

const styleBefore = await original.inspect({
  kind: "computedStyle",
  sheetId: "Editorial Calendar",
  range: "K27:K29",
  maxChars: 5000,
});
console.log("STYLE BEFORE");
console.log(styleBefore.ndjson);

editorial.getRange("K28").values = [["Draft Complete"]];

const keyRange = await original.inspect({
  kind: "table",
  sheetId: "Editorial Calendar",
  range: "A26:L30",
  include: "values,formulas",
  tableMaxRows: 10,
  tableMaxCols: 12,
  maxChars: 12000,
});
console.log("KEY RANGE AFTER EDIT");
console.log(keyRange.ndjson);

const exported = await SpreadsheetFile.exportXlsx(original);
await exported.save(stagedPath);

const verified = await SpreadsheetFile.importXlsx(await FileBlob.load(stagedPath));
const verifiedEditorial = verified.worksheets.getItem("Editorial Calendar");
const verifiedDashboard = verified.worksheets.getItem("Dashboard");

const after = {
  editorialValues: verifiedEditorial.getRange("A1:L82").values,
  editorialFormulas: verifiedEditorial.getRange("A1:L82").formulas,
  dashboardValues: verifiedDashboard.getRange("A1:E19").values,
  dashboardFormulas: verifiedDashboard.getRange("A1:E19").formulas,
};

const differences = [];
for (let r = 0; r < 82; r += 1) {
  for (let c = 0; c < 12; c += 1) {
    const beforeValue = before.editorialValues[r]?.[c] ?? null;
    const afterValue = after.editorialValues[r]?.[c] ?? null;
    const beforeFormula = before.editorialFormulas[r]?.[c] ?? "";
    const afterFormula = after.editorialFormulas[r]?.[c] ?? "";
    if (JSON.stringify(beforeValue) !== JSON.stringify(afterValue) || beforeFormula !== afterFormula) {
      differences.push({ sheet: "Editorial Calendar", row: r + 1, col: c + 1, beforeValue, afterValue, beforeFormula, afterFormula });
    }
  }
}
for (let r = 0; r < 19; r += 1) {
  for (let c = 0; c < 5; c += 1) {
    const beforeValue = before.dashboardValues[r]?.[c] ?? null;
    const afterValue = after.dashboardValues[r]?.[c] ?? null;
    const beforeFormula = before.dashboardFormulas[r]?.[c] ?? "";
    const afterFormula = after.dashboardFormulas[r]?.[c] ?? "";
    if (JSON.stringify(beforeValue) !== JSON.stringify(afterValue) || beforeFormula !== afterFormula) {
      differences.push({ sheet: "Dashboard", row: r + 1, col: c + 1, beforeValue, afterValue, beforeFormula, afterFormula });
    }
  }
}

const expected = differences.length === 1 &&
  differences[0].sheet === "Editorial Calendar" &&
  differences[0].row === 28 &&
  differences[0].col === 11 &&
  differences[0].beforeValue === "Not Started" &&
  differences[0].afterValue === "Draft Complete" &&
  differences[0].beforeFormula === differences[0].afterFormula;
if (!expected) throw new Error(`Unexpected workbook differences: ${JSON.stringify(differences)}`);
console.log("DIFFERENCES");
console.log(JSON.stringify(differences));

const errors = await verified.inspect({
  kind: "match",
  searchTerm: "#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A",
  options: { useRegex: true, maxResults: 300 },
  summary: "final formula error scan",
});
console.log("FORMULA ERROR SCAN");
console.log(errors.ndjson);

for (const sheetName of ["Editorial Calendar", "Dashboard"]) {
  const preview = await verified.render({ sheetName, autoCrop: "all", scale: 1, format: "png" });
  const safeName = sheetName.replaceAll(" ", "-").toLowerCase();
  await fs.writeFile(`${previewDir}/${safeName}.png`, new Uint8Array(await preview.arrayBuffer()));
}

console.log(`STAGED ${stagedPath}`);
