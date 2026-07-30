import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getCategoryBySlug, getConceptBySlug } from '@/lib/mdx'
import { GO_TO_MARKET_WIKI_AREA } from '@/lib/wiki-areas'
import WikiConceptArticlePage, {
  generateWikiConceptMetadata,
} from '@/components/wiki/WikiConceptArticlePage'

interface GoToMarketConceptPageProps {
  params: { concept: string }
}

function getPublishedConcept(conceptSlug: string) {
  const concept = getConceptBySlug(GO_TO_MARKET_WIKI_AREA.categorySlug, conceptSlug, {
    includeNonPublished: true,
  })
  return concept?.status === 'published' ? concept : null
}

export async function generateStaticParams() {
  const category = getCategoryBySlug(GO_TO_MARKET_WIKI_AREA.categorySlug, {
    includeNonPublished: true,
  })

  return (category?.concepts ?? [])
    .filter((concept) => concept.id)
    .filter((concept) => getPublishedConcept(concept.id!))
    .map((concept) => ({ concept: concept.id! }))
}

export async function generateMetadata({
  params,
}: GoToMarketConceptPageProps): Promise<Metadata> {
  return generateWikiConceptMetadata({
    categorySlug: GO_TO_MARKET_WIKI_AREA.categorySlug,
    conceptSlug: params.concept,
    wikiArea: GO_TO_MARKET_WIKI_AREA,
  })
}

export default function GoToMarketConceptPage({ params }: GoToMarketConceptPageProps) {
  if (!getPublishedConcept(params.concept)) {
    notFound()
  }

  return (
    <WikiConceptArticlePage
      categorySlug={GO_TO_MARKET_WIKI_AREA.categorySlug}
      conceptSlug={params.concept}
      wikiArea={GO_TO_MARKET_WIKI_AREA}
    />
  )
}
