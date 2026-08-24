import fs from "node:fs/promises";
import path from "node:path";
import { FileBlob, SpreadsheetFile } from "@oai/artifact-tool";

const mode = process.argv[2] ?? "inspect";
const workbookPath = "C:/Users/Sarah-PC/Documents/ROOBA/EconNova/Personal_Website_6th/content/wiki/wiki_topic_editorial_calendar.xlsx";
const workDir = "C:/Users/Sarah-PC/Documents/ROOBA/EconNova/Personal_Website_6th/content/wiki/.batch-work";
const outputPath = path.join(workDir, "outputs", "wiki_topic_editorial_calendar.updated.xlsx");

const input = await FileBlob.load(workbookPath);
const workbook = await SpreadsheetFile.importXlsx(input);

if (mode === "inspect") {
  const rows = await workbook.inspect({kind:"table", range:"Editorial Calendar!A50:L64", include:"values,formulas", tableMaxRows:15, tableMaxCols:12, maxChars:18000});
  const styles = await workbook.inspect({kind:"computedStyle", sheetId:"Editorial Calendar", range:"A52:L61", maxChars:5000});
  console.log("ROWS\n" + rows.ndjson);
  console.log("STYLES\n" + styles.ndjson);
  await fs.mkdir(path.join(workDir, "renders-before"), {recursive:true});
  for (const sheet of workbook.worksheets.items) {
    const blob = await workbook.render({sheetName:sheet.name, autoCrop:"all", scale:1, format:"png"});
    await fs.writeFile(path.join(workDir,"renders-before",`${sheet.name.replaceAll(/[^a-zA-Z0-9_-]/g,"_")}.png`), new Uint8Array(await blob.arrayBuffer()));
  }
} else if (mode === "update") {
  const calendar = workbook.worksheets.getItem("Editorial Calendar");
  for (let row = 52; row <= 61; row += 1) {
    const cell = `K${row}`;
    const current = calendar.getRange(cell).values?.[0]?.[0];
    if (current !== "Not Started") throw new Error(`${cell} expected Not Started but found ${current}`);
    calendar.getRange(cell).values = [["Draft Complete"]];
  }
  const rows = await workbook.inspect({kind:"table", range:"Editorial Calendar!A52:K62", include:"values,formulas", tableMaxRows:11, tableMaxCols:11, maxChars:14000});
  console.log("UPDATED\n" + rows.ndjson);
  const errors = await workbook.inspect({kind:"match", searchTerm:"#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A", options:{useRegex:true,maxResults:300}, summary:"formula error scan"});
  console.log("ERRORS\n" + errors.ndjson);
  await fs.mkdir(path.join(workDir, "renders-after"), {recursive:true});
  for (const sheet of workbook.worksheets.items) {
    const blob = await workbook.render({sheetName:sheet.name, autoCrop:"all", scale:1, format:"png"});
    await fs.writeFile(path.join(workDir,"renders-after",`${sheet.name.replaceAll(/[^a-zA-Z0-9_-]/g,"_")}.png`), new Uint8Array(await blob.arrayBuffer()));
  }
  await fs.mkdir(path.dirname(outputPath), {recursive:true});
  const output = await SpreadsheetFile.exportXlsx(workbook);
  await output.save(outputPath);
  console.log("EXPORTED " + outputPath);
} else if (mode === "compare") {
  const stagedInput = await FileBlob.load(outputPath);
  const staged = await SpreadsheetFile.importXlsx(stagedInput);
  const diffs = [];
  const colName = (index) => { let n=index+1,s=""; while(n>0){n-=1;s=String.fromCharCode(65+n%26)+s;n=Math.floor(n/26);} return s; };
  for (const beforeSheet of workbook.worksheets.items) {
    const afterSheet = staged.worksheets.getItem(beforeSheet.name);
    const beforeRange = beforeSheet.getUsedRange();
    const afterRange = afterSheet.getUsedRange();
    if (beforeRange.address !== afterRange.address) diffs.push({sheet:beforeSheet.name,kind:"usedRange",before:beforeRange.address,after:afterRange.address});
    const bv=beforeRange.values,av=afterRange.values,bf=beforeRange.formulas,af=afterRange.formulas;
    for(let r=0;r<bv.length;r+=1) for(let c=0;c<bv[r].length;c+=1){
      const cell=`${colName(c)}${r+1}`;
      if(JSON.stringify(bv[r][c])!==JSON.stringify(av[r][c])) diffs.push({sheet:beforeSheet.name,cell,kind:"value",before:bv[r][c],after:av[r][c]});
      if(JSON.stringify(bf[r][c])!==JSON.stringify(af[r][c])) diffs.push({sheet:beforeSheet.name,cell,kind:"formula",before:bf[r][c],after:af[r][c]});
    }
  }
  console.log("DIFFS " + JSON.stringify(diffs));
  const valid=diffs.length===10 && diffs.every((d,i)=>d.sheet==="Editorial Calendar"&&d.cell===`K${i+52}`&&d.kind==="value"&&d.before==="Not Started"&&d.after==="Draft Complete");
  if(!valid) throw new Error("Unexpected staged workbook differences");
  console.log("COMPARE_OK");
} else if (mode === "install") {
  const stagedInput=await FileBlob.load(outputPath);
  const staged=await SpreadsheetFile.importXlsx(stagedInput);
  const calendar=staged.worksheets.getItem("Editorial Calendar");
  for(let row=52;row<=61;row+=1) if(calendar.getRange(`K${row}`).values?.[0]?.[0]!=="Draft Complete") throw new Error(`K${row} verification failed`);
  const output=await SpreadsheetFile.exportXlsx(staged);
  await output.save(workbookPath);
  console.log("INSTALLED " + workbookPath);
} else if (mode === "verify") {
  const rows=await workbook.inspect({kind:"table",range:"Editorial Calendar!A52:K62",include:"values,formulas",tableMaxRows:11,tableMaxCols:11,maxChars:14000});
  const errors=await workbook.inspect({kind:"match",searchTerm:"#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A",options:{useRegex:true,maxResults:300},summary:"installed formula error scan"});
  console.log("ROWS\n"+rows.ndjson+"\nERRORS\n"+errors.ndjson);
  await fs.mkdir(path.join(workDir,"renders-installed"),{recursive:true});
  for(const sheet of workbook.worksheets.items){const blob=await workbook.render({sheetName:sheet.name,autoCrop:"all",scale:1,format:"png"});await fs.writeFile(path.join(workDir,"renders-installed",`${sheet.name.replaceAll(/[^a-zA-Z0-9_-]/g,"_")}.png`),new Uint8Array(await blob.arrayBuffer()));}
} else throw new Error(`Unknown mode ${mode}`);
