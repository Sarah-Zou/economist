import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import WikiAreaHub from '@/components/wiki/WikiAreaHub'
import { getWikiHubConfig } from '@/lib/wiki-hub-data'

interface DynamicWikiHubPageProps {
  params: Promise<{ area: string }>
}

const DYNAMIC_HUB_SLUGS = ['strategy', 'ai-economics'] as const

function getDynamicHubConfig(slug: string) {
  if (!DYNAMIC_HUB_SLUGS.includes(slug as (typeof DYNAMIC_HUB_SLUGS)[number])) {
    return undefined
  }
  return getWikiHubConfig(slug)
}

export const dynamicParams = false

export function generateStaticParams() {
  return DYNAMIC_HUB_SLUGS.map((area) => ({ area }))
}

export async function generateMetadata({ params: routeParams }: DynamicWikiHubPageProps): Promise<Metadata> {
  const params = await routeParams
  const config = getDynamicHubConfig(params.area)
  if (!config) {
    return { title: 'Wiki Area Not Found', robots: { index: false, follow: false } }
  }

  const canonicalUrl = `https://sarahzou.com${config.basePath}`
  return {
    title: `${config.title} for Tech Founders | Sarah Zou`,
    description: config.description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: `${config.title} for Tech Founders | Sarah Zou`,
      description: config.description,
      url: canonicalUrl,
      siteName: 'Sarah Zou',
      type: 'website',
    },
  }
}

export default async function DynamicWikiHubPage({ params: routeParams }: DynamicWikiHubPageProps) {
  const params = await routeParams
  const config = getDynamicHubConfig(params.area)
  if (!config) notFound()

  return <WikiAreaHub config={config} />
}
