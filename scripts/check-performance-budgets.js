#!/usr/bin/env node

const fs = require('fs')
const path = require('path')

const ROOT = process.cwd()
const PUBLIC_DIR = path.join(ROOT, 'public')
const OUT_DIR = path.join(ROOT, 'out')
const HERO_BASES = [
  'about-hero',
  'consulting-hero',
  'contact-hero',
  'diagnostic-note-hero',
  'free-tools-hero',
  'newsletter-hero',
]
const WIDTH_BUDGETS_KIB = {
  640: { avif: 20, webp: 30 },
  828: { avif: 36, webp: 46 },
  1080: { avif: 62, webp: 92 },
  1200: { avif: 76, webp: 110 },
  1536: { avif: 112, webp: 172 },
}
const PAGE_BUDGETS_KIB = {
  'index.html': 900,
  'consulting.html': 900,
  'about.html': 900,
  'newsletter.html': 900,
  'newsletter/ai-infrastructure-not-ai-app.html': 1000,
  'wiki/pricing/foundations/value-based-pricing.html': 1100,
}
const MAX_PUBLIC_IMAGE_KIB = 500
const IMAGE_EXTENSIONS = new Set(['.avif', '.gif', '.jpeg', '.jpg', '.png', '.svg', '.webp'])

const failures = []

function assertFile(filePath, message) {
  if (!fs.existsSync(filePath)) failures.push(message)
}

function kib(bytes) {
  return bytes / 1024
}

function getAttribute(tag, name) {
  return tag.match(new RegExp(`\\b${name}=["']([^"']+)["']`, 'i'))?.[1]
}

function localOutputPath(url) {
  if (!url || /^(?:data:|https?:|\/\/)/i.test(url)) return null
  const cleanPath = decodeURIComponent(url.split('?')[0].split('#')[0]).replace(/^\//, '')
  return path.join(OUT_DIR, ...cleanPath.split('/'))
}

function collectCriticalAssets(html) {
  const urls = new Set()

  for (const tag of html.match(/<script\b[^>]*>/gi) || []) {
    // All supported browsers (see browserslist) implement ES modules and skip
    // nomodule scripts. Next emits a legacy polyfill bundle for older browsers;
    // it is not part of the critical transfer for the browsers we support.
    if (/\bnomodule(?:\s|=|>)/i.test(tag)) continue
    const src = getAttribute(tag, 'src')
    if (src) urls.add(src)
  }

  for (const tag of html.match(/<link\b[^>]*>/gi) || []) {
    const rel = getAttribute(tag, 'rel') || ''
    if (!/(?:stylesheet|preload|modulepreload)/i.test(rel)) continue
    const href = getAttribute(tag, 'href')
    if (href) urls.add(href)
  }

  for (const tag of html.match(/<img\b[^>]*>/gi) || []) {
    const priority = getAttribute(tag, 'fetchpriority')
    if (priority?.toLowerCase() !== 'high') continue
    const src = getAttribute(tag, 'src')
    if (src) urls.add(src)
  }

  return [...urls]
}

function checkPublicImages(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const entryPath = path.join(directory, entry.name)
    if (entry.isDirectory()) {
      checkPublicImages(entryPath)
      continue
    }
    if (!IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) continue

    const sizeKiB = kib(fs.statSync(entryPath).size)
    if (sizeKiB > MAX_PUBLIC_IMAGE_KIB) {
      failures.push(
        `${path.relative(ROOT, entryPath)} is ${sizeKiB.toFixed(1)} KiB; public image limit is ${MAX_PUBLIC_IMAGE_KIB} KiB`
      )
    }
  }
}

for (const baseName of HERO_BASES) {
  const legacyPng = path.join(PUBLIC_DIR, 'images', `${baseName}.png`)
  if (fs.existsSync(legacyPng)) {
    failures.push(`Legacy hero must not ship: ${path.relative(ROOT, legacyPng)}`)
  }

  for (const [width, formats] of Object.entries(WIDTH_BUDGETS_KIB)) {
    for (const [format, maxKiB] of Object.entries(formats)) {
      const assetPath = path.join(
        PUBLIC_DIR,
        'images',
        'responsive',
        `${baseName}-${width}.${format}`
      )
      assertFile(assetPath, `Missing responsive hero: ${path.relative(ROOT, assetPath)}`)
      if (!fs.existsSync(assetPath)) continue

      const sizeKiB = kib(fs.statSync(assetPath).size)
      if (sizeKiB > maxKiB) {
        failures.push(
          `${path.relative(ROOT, assetPath)} is ${sizeKiB.toFixed(1)} KiB; budget is ${maxKiB} KiB`
        )
      }
    }
  }
}

assertFile(path.join(PUBLIC_DIR, 'CNAME'), 'public/CNAME is required for the custom domain')
assertFile(path.join(PUBLIC_DIR, '.nojekyll'), 'public/.nojekyll is required for GitHub Pages')
checkPublicImages(PUBLIC_DIR)

for (const [pagePath, maxKiB] of Object.entries(PAGE_BUDGETS_KIB)) {
  const htmlPath = path.join(OUT_DIR, ...pagePath.split('/'))
  assertFile(htmlPath, `Missing representative page: out/${pagePath}`)
  if (!fs.existsSync(htmlPath)) continue

  const html = fs.readFileSync(htmlPath, 'utf8')
  const assets = collectCriticalAssets(html)
  let totalBytes = fs.statSync(htmlPath).size

  for (const url of assets) {
    const assetPath = localOutputPath(url)
    if (!assetPath || !fs.existsSync(assetPath)) continue
    totalBytes += fs.statSync(assetPath).size
  }

  const totalKiB = kib(totalBytes)
  console.log(`${pagePath}: ${totalKiB.toFixed(1)} KiB critical raw payload`)
  if (totalKiB > maxKiB) {
    failures.push(`${pagePath} is ${totalKiB.toFixed(1)} KiB; budget is ${maxKiB} KiB`)
  }
}

if (failures.length > 0) {
  console.error('\nPerformance budget failures:')
  failures.forEach((failure) => console.error(`- ${failure}`))
  process.exit(1)
}

console.log('\nPerformance budgets passed.')
