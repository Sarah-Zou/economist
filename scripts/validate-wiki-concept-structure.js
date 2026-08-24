const fs = require('fs')
const path = require('path')
const matter = require('gray-matter')

const conceptsRoot = path.join(process.cwd(), 'content', 'wiki', 'concepts')

function walkMarkdownFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(directory, entry.name)
    if (entry.isDirectory()) return walkMarkdownFiles(entryPath)
    return entry.isFile() && entry.name.endsWith('.md') ? [entryPath] : []
  })
}

function countMatches(value, pattern) {
  return Array.from(value.matchAll(pattern)).length
}

const files = walkMarkdownFiles(conceptsRoot)
const errors = []
const warnings = []

for (const file of files) {
  const relativePath = path.relative(process.cwd(), file)
  const { data, content } = matter(fs.readFileSync(file, 'utf8'))
  const title = typeof data.title === 'string' ? data.title.trim() : ''
  const displayTitle = typeof data.displayTitle === 'string' ? data.displayTitle.trim() : ''

  if (!title) errors.push(`${relativePath}: missing frontmatter title`)
  if (displayTitle.length > 48) {
    warnings.push(`${relativePath}: displayTitle is longer than 48 characters`)
  }

  const snapshotCount = countMatches(content, /^##\s+Snapshot(?:\s*\(TL;DR\))?\s*$/gim)
  if (snapshotCount !== 1) {
    errors.push(`${relativePath}: expected exactly one Snapshot section, found ${snapshotCount}`)
  }
  if (!/^\*\*What it is:\*\*/im.test(content)) {
    errors.push(`${relativePath}: Snapshot is missing a “What it is” field`)
  }

  const faqCount = countMatches(content, /^##\s+(?:FAQ|Frequently asked questions)\s*$/gim)
  if (faqCount !== 1) {
    errors.push(`${relativePath}: expected exactly one FAQ section, found ${faqCount}`)
  }
  const faqMatch = content.match(
    /(?:^|\n)##\s+(?:FAQ|Frequently asked questions)\s*\r?\n([\s\S]*?)(?=\r?\n##\s+|$)/i
  )
  if (faqMatch) {
    const normalizedFaq = faqMatch[1].replace(/^\*\*Q:\s*([^*\r\n]+?)\*\*[ \t]*$/gim, '**Q:** $1')
    const questionCount = countMatches(normalizedFaq, /^\*\*Q:\*\*/gim)
    const answerCount = countMatches(normalizedFaq, /^\*\*A:\*\*/gim)
    if (questionCount === 0 || questionCount !== answerCount) {
      errors.push(
        `${relativePath}: FAQ has ${questionCount} recognized questions and ${answerCount} answers`
      )
    }
  }

  const sourceCount = countMatches(
    content,
    /^##\s+(?:Sources|References(?:\s*(?:&|and)\s*Links)?)\s*:?\s*$/gim
  )
  if (sourceCount < 1) errors.push(`${relativePath}: missing Sources or References section`)

  const relatedCount = countMatches(content, /^##\s+Related concepts\s*$/gim)
  if (relatedCount > 1) {
    errors.push(`${relativePath}: contains more than one Related concepts section`)
  }

  if (title.length > 48 && !displayTitle && !title.includes(':')) {
    warnings.push(`${relativePath}: long title has no displayTitle and cannot be shortened safely`)
  }
}

if (warnings.length > 0) {
  console.warn(`Wiki concept structure warnings (${warnings.length}):`)
  warnings.forEach((warning) => console.warn(`- ${warning}`))
}

if (errors.length > 0) {
  console.error(`Wiki concept structure validation failed (${errors.length}):`)
  errors.forEach((error) => console.error(`- ${error}`))
  process.exit(1)
}

console.log(`Wiki concept structure validation passed: ${files.length} concept files checked.`)
