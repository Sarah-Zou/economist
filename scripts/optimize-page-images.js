#!/usr/bin/env node

const fs = require('fs')
const path = require('path')
const sharp = require('sharp')

const ROOT = process.cwd()
const IMAGE_DIR = path.join(ROOT, 'public', 'images')
const SOURCE_DIR = path.join(ROOT, 'source-images', 'page-heroes')
const OUTPUT_DIR = path.join(IMAGE_DIR, 'responsive')
const WIDTHS = [640, 828, 1080, 1200, 1536]
const HEROES = [
  'about-hero',
  'consulting-hero',
  'contact-hero',
  'diagnostic-note-hero',
  'free-tools-hero',
  'newsletter-hero',
]

async function writeVariant(sourcePath, baseName, width, format) {
  const outputPath = path.join(OUTPUT_DIR, `${baseName}-${width}.${format}`)
  const pipeline = sharp(sourcePath).resize({ width, withoutEnlargement: true })

  if (format === 'avif') {
    await pipeline.avif({ quality: 58, effort: 5 }).toFile(outputPath)
  } else {
    await pipeline.webp({ quality: width <= 828 ? 80 : 82, effort: 5 }).toFile(outputPath)
  }

  return fs.statSync(outputPath).size
}

async function main() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true })

  for (const baseName of HEROES) {
    const sourcePath = path.join(SOURCE_DIR, `${baseName}.png`)
    if (!fs.existsSync(sourcePath)) {
      throw new Error(`Missing source hero: ${sourcePath}`)
    }

    for (const width of WIDTHS) {
      for (const format of ['avif', 'webp']) {
        const bytes = await writeVariant(sourcePath, baseName, width, format)
        console.log(`${baseName}-${width}.${format}: ${(bytes / 1024).toFixed(1)} KiB`)
      }
    }
  }
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
