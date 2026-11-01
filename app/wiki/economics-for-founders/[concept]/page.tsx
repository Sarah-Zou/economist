import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getCategoryBySlug, getConceptBySlug } from '@/lib/mdx'
import { ECONOMICS_FOR_FOUNDERS_WIKI_AREA } from '@/lib/wiki-areas'
import WikiConceptArticlePage, {
  generateWikiConceptMetadata,
} from '@/components/wiki/WikiConceptArticlePage'

interface EconomicsConceptPageProps {
  params: Promise<{ concept: string }>
}

function getPublishedConcept(conceptSlug: string) {
  const concept = getConceptBySlug(ECONOMICS_FOR_FOUNDERS_WIKI_AREA.categorySlug, conceptSlug, {
    includeNonPublished: true,
  })
  return concept?.status === 'published' ? concept : null
}

export async function generateStaticParams() {
  const category = getCategoryBySlug(ECONOMICS_FOR_FOUNDERS_WIKI_AREA.categorySlug, {
    includeNonPublished: true,
  })

  return (category?.concepts ?? [])
    .filter((concept) => concept.id && getPublishedConcept(concept.id))
    .map((concept) => ({ concept: concept.id! }))
}

export async function generateMetadata({
  params: routeParams,
}: EconomicsConceptPageProps): Promise<Metadata> {
  const params = await routeParams
  return generateWikiConceptMetadata({
    categorySlug: ECONOMICS_FOR_FOUNDERS_WIKI_AREA.categorySlug,
    conceptSlug: params.concept,
    wikiArea: ECONOMICS_FOR_FOUNDERS_WIKI_AREA,
  })
}

export default async function EconomicsConceptPage({ params: routeParams }: EconomicsConceptPageProps) {
  const params = await routeParams
  if (!getPublishedConcept(params.concept)) {
    notFound()
  }

  return (
    <WikiConceptArticlePage
      categorySlug={ECONOMICS_FOR_FOUNDERS_WIKI_AREA.categorySlug}
      conceptSlug={params.concept}
      wikiArea={ECONOMICS_FOR_FOUNDERS_WIKI_AREA}
    />
  )
}
