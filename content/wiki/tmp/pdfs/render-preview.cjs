const fs = require('fs')
const path = require('path')
const { mdToPdf } = require(path.resolve(__dirname, '../../../../node_modules/md-to-pdf'))

const sourcePath = path.resolve(__dirname, '../../concepts/fundraising/convertible-notes.md')
const outputPath = path.resolve(__dirname, '../../output/pdf/convertible-notes-draft-preview.pdf')
const source = fs.readFileSync(sourcePath, 'utf8')
const body = source
  .replace(/^---[\s\S]*?---\s*/, '')
  .replace(/<!--[\s\S]*?-->\s*$/, '')

const markdown = [
  '# Convertible Notes: Conversion, Interest, and Founder Dilution',
  '',
  '<div class="draft-note">Draft preview · Edited August 30, 2026 · Dr. Sarah Zou</div>',
  '',
  body,
].join('\n')

const css = `
  :root { --text:#1f2933; --muted:#3b4652; --surface:#f6f7f9; --border:#e2e6ea; --accent:#ff5722; --link:#2563eb; }
  * { box-sizing: border-box; }
  body { color:var(--text); font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif; font-size:10.2pt; line-height:1.58; }
  h1,h2,h3,h4 { color:var(--text); font-family:"DM Sans",Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif; line-height:1.2; page-break-after:avoid; }
  h1 { font-size:24pt; margin:0 0 8mm; letter-spacing:-0.02em; }
  h2 { font-size:17pt; margin:11mm 0 4mm; padding-top:5mm; border-top:0.5pt solid var(--border); }
  h3 { font-size:13.5pt; margin:8mm 0 3mm; }
  p { margin:0 0 4mm; orphans:3; widows:3; }
  a { color:var(--link); text-decoration:none; }
  strong { font-weight:700; }
  .draft-note { color:var(--muted); background:var(--surface); border-left:3pt solid var(--accent); padding:3mm 4mm; margin:0 0 9mm; font-size:9pt; }
  code { background:var(--surface); border:0.5pt solid var(--border); border-radius:3px; padding:0.5mm 1mm; font-size:9pt; white-space:normal; }
  blockquote { margin:6mm 0; padding:4mm 5mm; background:var(--surface); border-left:3pt solid var(--accent); }
  blockquote p:last-child { margin-bottom:0; }
  table { width:100%; border-collapse:collapse; margin:5mm 0 7mm; font-size:8.1pt; line-height:1.35; page-break-inside:auto; }
  thead { display:table-header-group; }
  tr { page-break-inside:avoid; page-break-after:auto; }
  th,td { border:0.5pt solid var(--border); padding:2.2mm 2.5mm; vertical-align:top; }
  th { background:var(--surface); text-align:left; font-weight:700; }
  ul,ol { margin:0 0 5mm; padding-left:7mm; }
  li { margin:0 0 2mm; }
  hr { border:0; border-top:0.5pt solid var(--border); margin:8mm 0; }
  @page { size:Letter; margin:18mm 16mm 20mm; }
`

async function main() {
  await mdToPdf(
    { content: markdown },
    {
      dest: outputPath,
      css,
      body_class: ['draft-preview'],
      document_title: 'Convertible Notes - Draft Preview',
      pdf_options: {
        format: 'Letter',
        margin: { top: '18mm', right: '16mm', bottom: '20mm', left: '16mm' },
        printBackground: true,
        displayHeaderFooter: true,
        headerTemplate: '<span></span>',
        footerTemplate: '<div style="width:100%;font:8px Arial;color:#3b4652;text-align:center;"><span class="pageNumber"></span> / <span class="totalPages"></span></div>',
      },
    },
  )
  process.stdout.write(outputPath)
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
