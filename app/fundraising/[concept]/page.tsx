import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getCategoryBySlug, getConceptBySlug } from '@/lib/mdx'
import { FUNDRAISING_WIKI_AREA } from '@/lib/wiki-areas'
import WikiConceptArticlePage, {
  generateWikiConceptMetadata,
} from '@/components/wiki/WikiConceptArticlePage'

interface FundraisingConceptPageProps {
  params: Promise<{ concept: string }>
}

export async function generateStaticParams() {
  const category = getCategoryBySlug(FUNDRAISING_WIKI_AREA.categorySlug, {
    includeNonPublished: true,
  })

  return (category?.concepts ?? [])
    .filter((concept) => concept.id)
    .filter((concept) =>
      getConceptBySlug(FUNDRAISING_WIKI_AREA.categorySlug, concept.id!, {
        includeNonPublished: true,
      })
    )
    .map((concept) => ({ concept: concept.id! }))
}

export async function generateMetadata({
  params: routeParams,
}: FundraisingConceptPageProps): Promise<Metadata> {
  const params = await routeParams
  return generateWikiConceptMetadata({
    categorySlug: FUNDRAISING_WIKI_AREA.categorySlug,
    conceptSlug: params.concept,
    wikiArea: FUNDRAISING_WIKI_AREA,
  })
}

export default async function FundraisingConceptPage({ params: routeParams }: FundraisingConceptPageProps) {
  const params = await routeParams
  if (
    !getConceptBySlug(FUNDRAISING_WIKI_AREA.categorySlug, params.concept, {
      includeNonPublished: true,
    })
  ) {
    notFound()
  }

  return (
    <WikiConceptArticlePage
      categorySlug={FUNDRAISING_WIKI_AREA.categorySlug}
      conceptSlug={params.concept}
      wikiArea={FUNDRAISING_WIKI_AREA}
    />
  )
}
