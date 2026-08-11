import fs from "node:fs/promises";
import path from "node:path";
import { FileBlob, SpreadsheetFile } from "@oai/artifact-tool";

const workbookPath = "C:/Users/Sarah-PC/Documents/ROOBA/EconNova/Personal_Website_6th/content/wiki/wiki_topic_editorial_calendar.xlsx";
const workDir = "C:/Users/Sarah-PC/Documents/ROOBA/EconNova/Personal_Website_6th/content/wiki/.codex-work/daily-wiki-2026-07-29";
const mode = process.argv[2] ?? "inspect";
const stagedPath = path.join(workDir, "outputs", "wiki_topic_editorial_calendar.xlsx");

if (mode === "compare") {
  const original = await SpreadsheetFile.importXlsx(await FileBlob.load(workbookPath));
  const staged = await SpreadsheetFile.importXlsx(await FileBlob.load(stagedPath));
  const sheetNames = ["Dashboard", "Editorial Calendar"];
  const diffs = [];
  for (const sheetName of sheetNames) {
    const originalSheet = original.worksheets.getItem(sheetName);
    const stagedSheet = staged.worksheets.getItem(sheetName);
    const originalRange = originalSheet.getUsedRange();
    const stagedRange = stagedSheet.getUsedRange();
    const originalValues = originalRange.values;
    const stagedValues = stagedRange.values;
    const originalFormulas = originalRange.formulas;
    const stagedFormulas = stagedRange.formulas;
    const rowCount = Math.max(originalValues.length, stagedValues.length);
    const colCount = Math.max(originalValues[0]?.length ?? 0, stagedValues[0]?.length ?? 0);
    for (let row = 0; row < rowCount; row += 1) {
      for (let col = 0; col < colCount; col += 1) {
        const beforeValue = originalValues[row]?.[col] ?? null;
        const afterValue = stagedValues[row]?.[col] ?? null;
        const beforeFormula = originalFormulas[row]?.[col] ?? "";
        const afterFormula = stagedFormulas[row]?.[col] ?? "";
        if (JSON.stringify(beforeValue) !== JSON.stringify(afterValue) || beforeFormula !== afterFormula) {
          diffs.push({ sheetName, row: row + 1, col: col + 1, beforeValue, afterValue, beforeFormula, afterFormula });
        }
      }
    }
  }
  const target = staged.worksheets.getItem("Editorial Calendar").getRange("A19:L23");
  const errors = await staged.inspect({
    kind: "match",
    searchTerm: "#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A",
    options: { useRegex: true, maxResults: 300 },
    summary: "staged formula error scan",
  });
  console.log(JSON.stringify({ diffs, targetValues: target.values, targetFormulas: target.formulas, errors: errors.ndjson }, null, 2));
  process.exit(0);
}

const input = await FileBlob.load(workbookPath);
const workbook = await SpreadsheetFile.importXlsx(input);

const overview = await workbook.inspect({
  kind: "workbook,sheet,table",
  maxChars: 8000,
  tableMaxRows: 8,
  tableMaxCols: 12,
  tableMaxCellChars: 100,
});

const calendar = workbook.worksheets.getItem("Editorial Calendar");

if (mode === "inspect") {
  const rows = calendar.getRange("A1:K30");
  const region = await workbook.inspect({
    kind: "region",
    sheetId: "Editorial Calendar",
    range: "A1:K30",
    maxChars: 20000,
  });
  const styles = await workbook.inspect({
    kind: "computedStyle",
    sheetId: "Editorial Calendar",
    range: "A1:K6",
    maxChars: 5000,
  });
  const formulas = await workbook.inspect({
    kind: "formula",
    sheetId: "Editorial Calendar",
    range: "A1:K30",
    maxChars: 5000,
    options: { maxResults: 100 },
  });
  await fs.mkdir(path.join(workDir, "renders-before"), { recursive: true });
  for (let i = 0; i < 2; i += 1) {
    const sheet = workbook.worksheets.getItemAt(i);
    const preview = await workbook.render({
      sheetName: sheet.name,
      autoCrop: "all",
      scale: 1,
      format: "png",
    });
    const safeName = sheet.name.replace(/[^a-z0-9]+/gi, "-").toLowerCase();
    await fs.writeFile(
      path.join(workDir, "renders-before", `${i + 1}-${safeName}.png`),
      new Uint8Array(await preview.arrayBuffer()),
    );
  }
  console.log(JSON.stringify({
    overview: overview.ndjson,
    region: region.ndjson,
    styles: styles.ndjson,
    formulas: formulas.ndjson,
    rawValues: rows.values,
    rawFormulas: rows.formulas,
  }, null, 2));
} else if (mode === "update") {
  const rowNumber = Number(process.argv[3]);
  if (!Number.isInteger(rowNumber) || rowNumber < 2) {
    throw new Error("A valid calendar row number is required for update mode.");
  }
  const statusCell = calendar.getRange(`K${rowNumber}`);
  const before = statusCell.values?.[0]?.[0];
  if (before !== "Not Started") {
    throw new Error(`Expected K${rowNumber} to be Not Started; found ${JSON.stringify(before)}.`);
  }
  statusCell.values = [["Draft Complete"]];

  const check = await workbook.inspect({
    kind: "region",
    sheetId: "Editorial Calendar",
    range: `A${Math.max(1, rowNumber - 2)}:K${rowNumber + 2}`,
    maxChars: 8000,
  });
  const errors = await workbook.inspect({
    kind: "match",
    searchTerm: "#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A",
    options: { useRegex: true, maxResults: 300 },
    summary: "final formula error scan",
  });

  await fs.mkdir(path.join(workDir, "outputs"), { recursive: true });
  await fs.mkdir(path.join(workDir, "renders-after"), { recursive: true });
  for (let i = 0; i < 2; i += 1) {
    const sheet = workbook.worksheets.getItemAt(i);
    const preview = await workbook.render({
      sheetName: sheet.name,
      autoCrop: "all",
      scale: 1,
      format: "png",
    });
    const safeName = sheet.name.replace(/[^a-z0-9]+/gi, "-").toLowerCase();
    await fs.writeFile(
      path.join(workDir, "renders-after", `${i + 1}-${safeName}.png`),
      new Uint8Array(await preview.arrayBuffer()),
    );
  }
  const output = await SpreadsheetFile.exportXlsx(workbook);
  await output.save(stagedPath);
  console.log(JSON.stringify({ before, after: statusCell.values?.[0]?.[0], check: check.ndjson, errors: errors.ndjson, stagedPath }, null, 2));
} else {
  throw new Error(`Unknown mode: ${mode}`);
}
