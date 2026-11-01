import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getCategoryBySlug, getConceptBySlug } from '@/lib/mdx'
import { EDITORIAL_WIKI_AREAS } from '@/lib/wiki-areas'
import WikiConceptArticlePage, {
  generateWikiConceptMetadata,
} from '@/components/wiki/WikiConceptArticlePage'

interface DynamicWikiConceptPageProps {
  params: Promise<{ area: string; concept: string }>
}

const DYNAMIC_HUB_SLUGS = new Set(['strategy', 'ai-economics', 'unit-economics'])

function getDynamicWikiArea(areaSlug: string) {
  if (!DYNAMIC_HUB_SLUGS.has(areaSlug)) return undefined
  return EDITORIAL_WIKI_AREAS.find((area) => area.basePath === `/wiki/${areaSlug}`)
}

function getPublishedConcept(areaSlug: string, conceptSlug: string) {
  const wikiArea = getDynamicWikiArea(areaSlug)
  if (!wikiArea) return null

  const concept = getConceptBySlug(wikiArea.categorySlug, conceptSlug, {
    includeNonPublished: true,
  })
  return concept?.status === 'published' ? concept : null
}

export const dynamicParams = false

export async function generateStaticParams() {
  return EDITORIAL_WIKI_AREAS.filter((area) => DYNAMIC_HUB_SLUGS.has(area.categorySlug)).flatMap(
    (area) => {
      const category = getCategoryBySlug(area.categorySlug, { includeNonPublished: true })
      return (category?.concepts ?? [])
        .filter((concept) => concept.id && getPublishedConcept(area.categorySlug, concept.id))
        .map((concept) => ({ area: area.categorySlug, concept: concept.id! }))
    }
  )
}

export async function generateMetadata({ params: routeParams }: DynamicWikiConceptPageProps): Promise<Metadata> {
  const params = await routeParams
  const wikiArea = getDynamicWikiArea(params.area)
  if (!wikiArea || !getPublishedConcept(params.area, params.concept)) {
    return { title: 'Wiki Concept Not Found', robots: { index: false, follow: false } }
  }

  return generateWikiConceptMetadata({
    categorySlug: wikiArea.categorySlug,
    conceptSlug: params.concept,
    wikiArea,
  })
}

export default async function DynamicWikiConceptPage({ params: routeParams }: DynamicWikiConceptPageProps) {
  const params = await routeParams
  const wikiArea = getDynamicWikiArea(params.area)
  if (!wikiArea || !getPublishedConcept(params.area, params.concept)) {
    notFound()
  }

  return (
    <WikiConceptArticlePage
      categorySlug={wikiArea.categorySlug}
      conceptSlug={params.concept}
      wikiArea={wikiArea}
    />
  )
}
