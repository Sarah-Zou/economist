import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getCategoryBySlug, getConceptBySlug } from '@/lib/mdx'
import { BUSINESS_MODELS_WIKI_AREA } from '@/lib/wiki-areas'
import WikiConceptArticlePage, {
  generateWikiConceptMetadata,
} from '@/components/wiki/WikiConceptArticlePage'

interface BusinessModelConceptPageProps {
  params: Promise<{ concept: string }>
}

function getPublishedConcept(conceptSlug: string) {
  const concept = getConceptBySlug(BUSINESS_MODELS_WIKI_AREA.categorySlug, conceptSlug, {
    includeNonPublished: true,
  })
  return concept?.status === 'published' ? concept : null
}

export async function generateStaticParams() {
  const category = getCategoryBySlug(BUSINESS_MODELS_WIKI_AREA.categorySlug, {
    includeNonPublished: true,
  })

  return (category?.concepts ?? [])
    .filter((concept) => concept.id && getPublishedConcept(concept.id))
    .map((concept) => ({ concept: concept.id! }))
}

export async function generateMetadata({
  params: routeParams,
}: BusinessModelConceptPageProps): Promise<Metadata> {
  const params = await routeParams
  return generateWikiConceptMetadata({
    categorySlug: BUSINESS_MODELS_WIKI_AREA.categorySlug,
    conceptSlug: params.concept,
    wikiArea: BUSINESS_MODELS_WIKI_AREA,
  })
}

export default async function BusinessModelConceptPage({ params: routeParams }: BusinessModelConceptPageProps) {
  const params = await routeParams
  if (!getPublishedConcept(params.concept)) {
    notFound()
  }

  return (
    <WikiConceptArticlePage
      categorySlug={BUSINESS_MODELS_WIKI_AREA.categorySlug}
      conceptSlug={params.concept}
      wikiArea={BUSINESS_MODELS_WIKI_AREA}
    />
  )
}
