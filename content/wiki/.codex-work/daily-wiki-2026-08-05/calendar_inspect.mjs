import fs from "node:fs/promises";
import { FileBlob, SpreadsheetFile } from "@oai/artifact-tool";

const workbookPath = "C:/Users/Sarah-PC/Documents/ROOBA/EconNova/Personal_Website_6th/content/wiki/wiki_topic_editorial_calendar.xlsx";
const outputDir = "C:/Users/Sarah-PC/Documents/ROOBA/EconNova/Personal_Website_6th/content/wiki/.codex-work/daily-wiki-2026-08-05/previews-before";

await fs.mkdir(outputDir, { recursive: true });
const workbook = await SpreadsheetFile.importXlsx(await FileBlob.load(workbookPath));

const overview = await workbook.inspect({
  kind: "workbook,sheet,table",
  maxChars: 8000,
  tableMaxRows: 8,
  tableMaxCols: 12,
  tableMaxCellChars: 100,
});
console.log("OVERVIEW");
console.log(overview.ndjson);

const sheetInfo = await workbook.inspect({ kind: "sheet", include: "id,name", maxChars: 4000 });
console.log("SHEETS");
console.log(sheetInfo.ndjson);

for (const sheetName of ["Editorial Calendar", "Dashboard"]) {
  const detail = await workbook.inspect({
    kind: "table",
    sheetId: sheetName,
    range: sheetName === "Editorial Calendar" ? "A1:K45" : undefined,
    include: "values,formulas",
    maxChars: 30000,
    tableMaxRows: 50,
    tableMaxCols: 12,
    tableMaxCellChars: 140,
  });
  console.log(`TABLE ${sheetName}`);
  console.log(detail.ndjson);

  const preview = await workbook.render({ sheetName, autoCrop: "all", scale: 1, format: "png" });
  const safeName = sheetName.replaceAll(" ", "-").toLowerCase();
  await fs.writeFile(`${outputDir}/${safeName}.png`, new Uint8Array(await preview.arrayBuffer()));
}
