import type { Metadata } from 'next'
import WikiAreaHub from '@/components/wiki/WikiAreaHub'
import { ECONOMICS_FOR_FOUNDERS_HUB } from '@/lib/wiki-hub-data'

export const metadata: Metadata = {
  title: 'Economics for Founders Wiki | Sarah Zou',
  description: ECONOMICS_FOR_FOUNDERS_HUB.description,
  alternates: { canonical: 'https://sarahzou.com/wiki/economics-for-founders' },
  openGraph: {
    title: 'Economics for Founders Wiki | Sarah Zou',
    description: ECONOMICS_FOR_FOUNDERS_HUB.description,
    url: 'https://sarahzou.com/wiki/economics-for-founders',
    siteName: 'Sarah Zou',
    type: 'website',
  },
}

export default function EconomicsForFoundersHubPage() {
  return <WikiAreaHub config={ECONOMICS_FOR_FOUNDERS_HUB} />
}
